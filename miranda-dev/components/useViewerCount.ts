"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

const HEARTBEAT_MS = 2000;
const STALE_MS = 6000;

/**
 * Number of places this page is open right now.
 *
 * - Same browser: every tab announces itself on a BroadcastChannel and sends a heartbeat,
 *   so tabs are counted with no backend at all.
 * - Across browsers/devices: Supabase Realtime presence, when the project is reachable.
 *
 * The larger of the two is shown (presence already includes this browser's tabs).
 */
export function useViewerCount(): number {
  const [localCount, setLocalCount] = useState(1);
  const [presenceCount, setPresenceCount] = useState(0);

  /* Tabs in this browser */
  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const id = crypto.randomUUID();
    const peers = new Map<string, number>();
    const channel = new BroadcastChannel("portfolio-viewers");

    const recount = () => {
      const now = Date.now();
      for (const [peer, seen] of peers) if (now - seen > STALE_MS) peers.delete(peer);
      setLocalCount(peers.size + 1);
    };

    channel.onmessage = (e: MessageEvent<{ type: string; id: string }>) => {
      const { type, id: peer } = e.data ?? {};
      if (!peer || peer === id) return;
      if (type === "bye") peers.delete(peer);
      else {
        peers.set(peer, Date.now());
        // Answer from the message handler: background tabs throttle their own timers,
        // but still receive messages, so they stay counted while a visible tab pings.
        if (type === "hello" || type === "ping") channel.postMessage({ type: "here", id });
      }
      recount();
    };

    channel.postMessage({ type: "hello", id });
    const beat = setInterval(() => {
      channel.postMessage({ type: "ping", id });
      recount();
    }, HEARTBEAT_MS);

    const bye = () => channel.postMessage({ type: "bye", id });
    window.addEventListener("pagehide", bye);

    return () => {
      bye();
      clearInterval(beat);
      window.removeEventListener("pagehide", bye);
      channel.close();
    };
  }, []);

  /* Every browser, via Supabase presence */
  useEffect(() => {
    let supabase: ReturnType<typeof createClient>;
    try {
      supabase = createClient();
    } catch {
      return; // missing env vars: local count only
    }
    const sessionId = crypto.randomUUID();
    const channel = supabase.channel("site-viewers", {
      config: { presence: { key: sessionId } },
    });

    const sync = () => setPresenceCount(Object.keys(channel.presenceState()).length);

    channel
      .on("presence", { event: "sync" }, sync)
      .on("presence", { event: "join" }, sync)
      .on("presence", { event: "leave" }, sync)
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          await channel.track({ id: sessionId, joined_at: Date.now() });
        } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          // Project unreachable: stop retrying and fall back to the local count.
          supabase.removeChannel(channel);
          setPresenceCount(0);
        }
      });

    return () => {
      channel.untrack();
      supabase.removeChannel(channel);
    };
  }, []);

  return Math.max(localCount, presenceCount, 1);
}
