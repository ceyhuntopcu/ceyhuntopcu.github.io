/** The latest track from Last.fm. Needs LASTFM_API_KEY and LASTFM_USER; 204 until they're set. */
export async function GET(): Promise<Response> {
  const key = process.env.LASTFM_API_KEY;
  const user = process.env.LASTFM_USER;
  if (!key || !user) return new Response(null, { status: 204 });

  const url = new URL("https://ws.audioscrobbler.com/2.0/");
  url.search = new URLSearchParams({ method: "user.getrecenttracks", user, api_key: key, format: "json", limit: "1" }).toString();

  const res = await fetch(url, { signal: AbortSignal.timeout(4000) }).catch(() => null);
  if (!res?.ok) return new Response(null, { status: 204 });

  const data = (await res.json()) as {
    recenttracks?: { track?: { name: string; artist: { "#text": string }; "@attr"?: { nowplaying?: string } }[] };
  };
  const track = data.recenttracks?.track?.[0];
  if (!track) return new Response(null, { status: 204 });

  return Response.json(
    { title: track.name, artist: track.artist["#text"], playing: track["@attr"]?.nowplaying === "true" },
    { headers: { "cache-control": "public, s-maxage=60, stale-while-revalidate=300" } },
  );
}
