import { afterEach, describe, expect, it, vi } from "vitest";
import { submitContact } from "@/lib/contact.submit";

const input = {
  name: "Portfolio Test",
  email: "portfolio-test@example.com",
  subject: "Contact delivery test",
  message: "Testing the contact form connection.",
  website: "",
};

afterEach(() => vi.unstubAllGlobals());

describe("Formspree contact delivery", () => {
  it("sends contact fields to the owner-provided endpoint", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true })));
    vi.stubGlobal("fetch", fetchMock);
    await expect(submitContact(input)).resolves.toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledWith("https://formspree.io/f/mzegbkgd", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: input.name,
        email: input.email,
        subject: input.subject,
        message: input.message,
      }),
    });
  });

  it("does not report success when Formspree rejects a message", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          new Response(JSON.stringify({ errors: [{ message: "Form inactive" }] }), { status: 403 }),
        ),
    );
    await expect(submitContact(input)).rejects.toThrow();
  });

  it("requires explicit acceptance even with a successful HTTP status", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({}))));
    await expect(submitContact(input)).rejects.toThrow();
  });

  it("rejects invalid input before sending", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(submitContact({ ...input, email: "invalid" })).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
