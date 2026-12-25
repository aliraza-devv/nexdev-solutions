import { beforeEach, describe, expect, it, vi } from "vitest";
import { HONEYPOT } from "@/lib/brief-input";
import { sendOwnerEmail } from "@/lib/followup/mail";
import { POST } from "./route";

// No email leaves the computer in these tests.
vi.mock("@/lib/followup/mail", () => ({ sendOwnerEmail: vi.fn() }));
const send = vi.mocked(sendOwnerEmail);

const brief = {
  name: "Sam Lee",
  email: "info@nexdevsolutions.net",
  website: "myagency.com",
  need: "A landing page.",
};
const post = (body: object) =>
  POST(
    new Request("http://localhost/api/brief", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );

describe("POST /api/brief", () => {
  beforeEach(() => {
    send.mockReset().mockResolvedValue("email-id");
    vi.spyOn(console, "info").mockImplementation(() => {});
  });

  it("emails the brief, with the agency as the reply address", async () => {
    expect((await post(brief)).status).toBe(200);
    expect(send).toHaveBeenCalledTimes(1);
    const [email, , replyTo] = send.mock.calls[0];
    expect(email.subject).toBe("New partner brief: myagency.com");
    expect(email.text).toContain("A landing page.");
    expect(replyTo).toBe(brief.email);
  });

  // Autofill can fill the hidden box. That brief used to vanish while the
  // sender was told it had arrived.
  it("still emails a brief with the hidden box filled, marked as possible spam", async () => {
    expect((await post({ ...brief, [HONEYPOT]: "x" })).status).toBe(200);
    expect(send).toHaveBeenCalledTimes(1);
    expect(send.mock.calls[0][0].subject).toBe("Possible spam. New partner brief: myagency.com");
  });

  it("never says it was sent when the email service refused it", async () => {
    send.mockResolvedValue(null);
    expect((await post(brief)).status).toBe(502);
  });

  it("sends nothing when a field is missing", async () => {
    expect((await post({ ...brief, need: "" })).status).toBe(400);
    expect(send).not.toHaveBeenCalled();
  });

  it("logs nothing about the sender", async () => {
    await post(brief);
    const logged = JSON.stringify(vi.mocked(console.info).mock.calls);
    for (const answer of Object.values(brief)) expect(logged).not.toContain(answer);
  });
});
