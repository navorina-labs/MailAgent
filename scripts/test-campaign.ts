import assert from "node:assert/strict";
import { keySignupRoutes } from "../src/routes/key-signup";

const store = new Map<string, string>();
const env = {
  RATE_LIMIT: {
    get: async (k: string) => store.get(k) ?? null,
    put: async (k: string, v: string) => store.set(k, v),
    delete: async (k: string) => store.delete(k),
  },
  DATABASE_URL: "postgresql://test:test@db.example.com/demo",
  OUTBOUND_FROM: "test@acme.dev", RESEND_API_KEY: "re_test",
};
const tasks: Promise<unknown>[] = [];
const ctx = { waitUntil: (p: Promise<unknown>) => tasks.push(p) };
let token = "";
const events: string[][] = [];
globalThis.fetch = async (input, init) => {
  const url = new URL(input instanceof Request ? input.url : String(input));
  if (url.hostname.includes("dns")) return Response.json({ Status: 0, Answer: [{ type: 15, data: "1 mx.acme.dev." }] });
  const body = JSON.parse(String(init?.body));
  if (url.hostname === "api.resend.com") {
    token = body.text.match(/#t=([\w-]+)/)[1];
    return Response.json({ id: "mock" });
  }
  assert.match(url.hostname, /example\.com$/);
  if (body.query.includes("INSERT INTO audit_events")) events.push(body.params);
  return Response.json({ rows: [], fields: [], rowCount: 1, command: "INSERT" });
};
async function post(path: string, data: object, status: number) {
  const res = await keySignupRoutes.request(path, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data),
  }, env, ctx);
  await Promise.all(tasks);
  if (res.status !== status) throw Error(path + " " + res.status + " " + await res.text());
}
for (const [email, campaign] of [
  ["tester@acme.dev", "sejal_trial"], ["tester@acme.dev", "sejal_trial"], ["other@acme.dev", "untrusted"],
]) {
  token = "";
  await post("/request", { email, campaign }, 202);
  assert.ok(token);
  await post("/confirm", { token }, 201);
  assert.equal(events.length, 1);
  assert.equal(events[0].at(-1), '{"campaign":"sejal_trial"}');
  assert.ok(!JSON.stringify(events).includes("@acme.dev"));
}
console.log("campaign signup: ok");
