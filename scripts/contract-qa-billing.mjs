#!/usr/bin/env node
/** Contract: billing shape; checkout 503 when Stripe off; skip live payment */
import "./load-env.mjs";
import { contractApi, contractBase, contractHeaders } from "./lib/contract-api.mjs";

const base = contractBase();
const headers = contractHeaders();
if (!headers) {
  console.error("contract-qa-billing: set MAILAGENT_API_KEY");
  process.exit(1);
}

async function main() {
  console.log("contract-qa-billing →", base);

  const me = await contractApi(base, headers, "/v1/me");
  if (!me.ok) {
    console.error("GET /v1/me failed", me.status, me.json);
    process.exit(1);
  }

  const b = me.json.billing;
  if (
    b?.checkoutPath !== "/v1/billing/checkout" ||
    b?.portalPath !== "/v1/billing/portal" ||
    typeof b.stripeEnabled !== "boolean" ||
    typeof b.canUpgrade !== "boolean" ||
    typeof b.canManagePortal !== "boolean"
  ) {
    console.error("billing shape invalid", b);
    process.exit(1);
  }

  // /v1/me reports eligibility for this key. The host can be live with a legacy CI key.
  const cfg = await contractApi(base, headers, "/v1/upgrade/config");
  if (!cfg.ok || typeof cfg.json?.billing !== "boolean") {
    throw new Error("Invalid /v1/upgrade/config response");
  }
  const enabled = cfg.json.billing;
  if (b.stripeEnabled !== (enabled && Boolean(me.json.teamId))) {
    throw new Error("Billing status inconsistent with host config and team membership");
  }

  if (!b.stripeEnabled) {
    const checkout = await contractApi(base, headers, "/v1/billing/checkout", {
      method: "POST",
      body: {},
    });
    const status = enabled ? 400 : 503;
    const error = enabled ? "billing_requires_registered_key" : "stripe_not_configured";
    if (checkout.status !== status || checkout.json?.error !== error) {
      console.error("expected", error, status, "received", checkout.status, checkout.json?.error);
      process.exit(1);
    }
    console.log("contract-qa-billing OK", error, status);
    console.log("billing shape OK", {
      plan: me.json.plan,
      stripeEnabled: b.stripeEnabled,
      canUpgrade: b.canUpgrade,
    });
    return;
  }

  if (me.json.plan === "pro") {
    const portal = await contractApi(base, headers, "/v1/billing/portal", {
      method: "POST",
      body: {},
    });
    if (portal.status === 400 && portal.json?.error === "no_stripe_customer") {
      console.log("contract-qa-billing OK (pro without customer yet — manual plan?)");
      return;
    }
    if (!portal.ok || !portal.json?.url?.startsWith("https://")) {
      console.error("portal failed", portal.status, portal.json);
      process.exit(1);
    }
    console.log("contract-qa-billing OK (portal URL returned, checkout not run)");
    return;
  }

  console.log("contract-qa-billing OK (stripe enabled; use dashboard for paid checkout E2E)");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
