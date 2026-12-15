import { test, expect } from "@playwright/test";
import { createMailAgentQa } from "@mailagent/qa";

test("resend selects a new verification email", async () => {
  test.setTimeout(60_000);
  const mail = createMailAgentQa();
  const inbox = await mail.createInbox({ ttlMinutes: 15 });
  const subject = "Verify your email";
  const matching = () => mail.listMessages(inbox.id, { subjectContains: subject });

  try {
    await mail.simulateMessage(inbox.id, { subject, otp: "142536" });
    const seen = new Set((await matching()).map(m => m.id));
    expect(seen.size).toBe(1);

    await mail.simulateMessage(inbox.id, { subject, otp: "807419" });
    await mail.simulateMessage(inbox.id, { subject: "Welcome", otp: "999999" });

    const readNewCode = async () => {
      const fresh = (await matching()).find(m => m.id && !seen.has(m.id));
      return fresh?.otp;
    };
    await expect.poll(readNewCode, { timeout: 20_000 }).toBe("807419");
  } finally {
    await mail.deleteInbox(inbox.id);
  }
});
