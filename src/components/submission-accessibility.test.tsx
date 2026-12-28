import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CommentForm } from "./comment-form";
import { ReportButton } from "./report-button";
import { ContactForm } from "./contact-form";

describe("submission accessibility", () => {
  it("gives every visible comment field an accessible label", () => {
    render(<CommentForm postId="story-1" />);
    expect(screen.getByLabelText("Your name")).toBeRequired();
    expect(screen.getByLabelText(/Email/)).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Encouraging word")).toHaveAttribute("maxlength", "2000");
  });

  it("moves focus into and back out of the report form", async () => {
    render(<ReportButton targetType="story" storyId="story-1" targetLabel="Story" />);
    const trigger = screen.getByRole("button", { name: "Report this story" });
    fireEvent.click(trigger);
    const reason = screen.getByLabelText(/Reason/);
    await waitFor(() => expect(reason).toHaveFocus());
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Report this story" })).toHaveFocus());
  });

  afterEach(() => vi.unstubAllGlobals());

  it("marks the field a server error is about and moves focus to it", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({
        ok: false,
        json: async () => ({ ok: false, error: "Please enter a valid email address.", field: "email" }),
      }))
    );
    render(<ContactForm />);
    fireEvent.submit(screen.getByRole("button", { name: "Send Message" }).closest("form")!);
    const alert = await screen.findByRole("alert");
    const email = screen.getByLabelText("Email Address");
    await waitFor(() => expect(email).toHaveFocus());
    expect(email).toHaveAttribute("aria-invalid", "true");
    expect(email.getAttribute("aria-describedby")).toContain(alert.id);
    expect(screen.getByLabelText("Message")).not.toHaveAttribute("aria-invalid");
  });
});
