import { AccessToken } from 'livekit-server-sdk';
import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
    const apiKey = import.meta.env.LIVEKIT_API_KEY;
    const apiSecret = import.meta.env.LIVEKIT_API_SECRET;

    if (!apiKey || !apiSecret) {
        return new Response(JSON.stringify({ error: 'Server keys missing' }), { status: 500 });
    }

    const url = new URL(request.url);
    const requestedRoom = url.searchParams.get('room')?.trim();
    const roomName = requestedRoom || 'azpired-ops';

    // Give each client join a distinct identity so reconnects never collide.
    const identity = `user-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    const at = new AccessToken(apiKey, apiSecret, { identity });

    // The agent should dispatch into the specific room this client session requested.
    at.addGrant({ roomJoin: true, room: roomName });

    return new Response(JSON.stringify({ token: await at.toJwt(), room: roomName }), {
        headers: { 'Content-Type': 'application/json' }
    });
};
