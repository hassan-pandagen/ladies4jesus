import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CommentForm } from "./comment-form";
import { ReportButton } from "./report-button";

describe("submission accessibility", () => {
  it("gives every visible comment field an accessible label", () => {
    render(<CommentForm postId="story-1" />);
    expect(screen.getByLabelText("Your name")).toBeRequired();
    expect(screen.getByLabelText(/Email/)).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Encouraging word")).toHaveAttribute("maxlength", "2000");
  });

  it("moves focus into and back out of the report form", async () => {
    render(<ReportButton targetType="story" storyId="story-1" targetLabel="Story" />);
    const trigger = screen.getByRole("button", { name: "Report this" });
    fireEvent.click(trigger);
    const reason = screen.getByLabelText(/Reason/);
    await waitFor(() => expect(reason).toHaveFocus());
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Report this" })).toHaveFocus());
  });
});
