const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { URL } = require("node:url");

const PORT = Number(process.env.PORT || 8787);
const ENV_PATH = path.join(__dirname, ".env");
const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml"
};

function loadEnvKey(name) {
  if (process.env[name]) return process.env[name];
  if (!fs.existsSync(ENV_PATH)) return "";
  const line = fs.readFileSync(ENV_PATH, "utf8").split(/\r?\n/).find((entry) => entry.trim().startsWith(`${name}=`));
  return line ? line.split("=").slice(1).join("=").trim().replace(/^["']|["']$/g, "") : "";
}

const RIOT_API_KEY = loadEnvKey("RIOT_API_KEY");

class RiotApiError extends Error {
  constructor(status, message, code = "RIOT_API_ERROR") {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET, OPTIONS",
    "access-control-allow-headers": "content-type"
  });
  res.end(JSON.stringify(payload));
}

async function riotFetch(url) {
  const response = await fetch(url, { headers: { "X-Riot-Token": RIOT_API_KEY } });
  if (!response.ok) {
    const text = await response.text();
    let code = "RIOT_API_ERROR";
    if (response.status === 404) code = "ACCOUNT_NOT_FOUND";
    if (response.status === 401 || response.status === 403) code = "RIOT_KEY_INVALID";
    if (response.status === 429) code = "RIOT_RATE_LIMITED";
    throw new RiotApiError(response.status, text || response.statusText, code);
  }
  return response.json();
}

async function handleSummoner(req, res, url) {
  if (!RIOT_API_KEY) {
    sendJson(res, 503, { error: "RIOT_API_KEY is not set" });
    return;
  }

  const gameName = url.searchParams.get("gameName");
  const tagLine = url.searchParams.get("tagLine");
  const platform = url.searchParams.get("platform") || "kr";
  const routing = url.searchParams.get("routing") || "asia";
  if (!gameName || !tagLine) {
    sendJson(res, 400, { error: "gameName and tagLine are required" });
    return;
  }

  const account = await riotFetch(`https://${routing}.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`);
  const summoner = await riotFetch(`https://${platform}.api.riotgames.com/lol/summoner/v4/summoners/by-puuid/${encodeURIComponent(account.puuid)}`);
  let ranked = null;
  try {
    const entries = await riotFetch(`https://${platform}.api.riotgames.com/lol/league/v4/entries/by-puuid/${encodeURIComponent(account.puuid)}`);
    ranked = entries.find((entry) => entry.queueType === "RANKED_SOLO_5x5") || entries[0] || null;
  } catch {
    ranked = null;
  }

  let recentChampionNames = [];
  let recentLanes = [];
  try {
    const matchIds = await riotFetch(`https://${routing}.api.riotgames.com/lol/match/v5/matches/by-puuid/${encodeURIComponent(account.puuid)}/ids?start=0&count=8`);
    const matches = await Promise.all(matchIds.slice(0, 4).map((matchId) => riotFetch(`https://${routing}.api.riotgames.com/lol/match/v5/matches/${matchId}`)));
    const recentParticipants = matches
      .map((match) => match.info.participants.find((participant) => participant.puuid === account.puuid))
      .filter(Boolean);
    recentChampionNames = recentParticipants.map((participant) => participant.championName).filter(Boolean);
    recentLanes = recentParticipants.map((participant) => {
      const position = participant.teamPosition || participant.individualPosition || "";
      if (position === "BOTTOM") return "ADC";
      if (position === "UTILITY") return "SUP";
      return position;
    }).filter(Boolean);
  } catch {
    recentChampionNames = [];
    recentLanes = [];
  }

  sendJson(res, 200, {
    riotId: `${account.gameName}#${account.tagLine}`,
    puuid: account.puuid,
    platform,
    profileIconId: summoner.profileIconId,
    level: summoner.summonerLevel,
    ranked,
    recentChampionNames,
    recentLanes,
    source: "riot"
  });
}

function serveStatic(res, pathname) {
  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.resolve(__dirname, `.${decodeURIComponent(requestedPath)}`);
  if (!filePath.startsWith(__dirname)) {
    sendJson(res, 403, { error: "Forbidden" });
    return;
  }
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    sendJson(res, 404, { error: "Not found" });
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    "content-type": MIME_TYPES[ext] || "application/octet-stream",
    "access-control-allow-origin": "*"
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host}`);
  if (req.method === "OPTIONS") {
    sendJson(res, 204, {});
    return;
  }
  try {
    if (url.pathname === "/api/status") {
      sendJson(res, 200, { hasRiotApiKey: Boolean(RIOT_API_KEY) });
      return;
    }
    if (url.pathname === "/api/summoner") {
      await handleSummoner(req, res, url);
      return;
    }
    if (url.pathname === "/favicon.ico") {
      res.writeHead(204, { "access-control-allow-origin": "*" });
      res.end();
      return;
    }
    serveStatic(res, url.pathname);
  } catch (error) {
    if (error instanceof RiotApiError) {
      sendJson(res, error.status, { error: error.message, code: error.code });
      return;
    }
    sendJson(res, 500, { error: error.message, code: "SERVER_ERROR" });
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Dammo site and Riot proxy listening on port ${PORT}`);
});
