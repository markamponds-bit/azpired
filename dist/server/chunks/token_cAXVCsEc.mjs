import { AccessToken } from 'livekit-server-sdk';

const prerender = false;
const GET = async ({ request }) => {
  const apiKey = "APIHvFwEWWfsEij";
  const apiSecret = "hfhI6kCCUPuAmZMAuj6GXQr178eeMtLfoQW9UmHEafzH";
  const url = new URL(request.url);
  const requestedRoom = url.searchParams.get("room")?.trim();
  const roomName = requestedRoom || "azpired-ops";
  const identity = `user-${Date.now()}-${Math.floor(Math.random() * 1e4)}`;
  const at = new AccessToken(apiKey, apiSecret, { identity });
  at.addGrant({ roomJoin: true, room: roomName });
  return new Response(JSON.stringify({ token: await at.toJwt(), room: roomName }), {
    headers: { "Content-Type": "application/json" }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    GET,
    prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
