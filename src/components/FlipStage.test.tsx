import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { FlipStage } from "@/components/FlipStage";

afterEach(cleanup);

function renderStage(flipped: boolean) {
    return render(
        <FlipStage
            flipped={flipped}
            id="notes"
            front={<div>Cover plate</div>}
            back={<div>Notes job sheet</div>}
        />,
    );
}

function faces(container: HTMLElement) {
    const front = container.querySelector(".stage-face-front");
    const back = container.querySelector(".stage-face-back");
    if (!front || !back) throw new Error("stage faces not rendered");
    return { front, back };
}

describe("FlipStage", () => {
    it("keeps the cover in flow and the notes inert + hidden when not flipped", () => {
        const { container } = renderStage(false);
        const { front, back } = faces(container);

        expect(front.className).toContain("relative flex-1");
        expect(front.hasAttribute("inert")).toBe(false);
        expect(front.getAttribute("aria-hidden")).toBe("false");

        expect(back.className).toContain("absolute");
        expect(back.hasAttribute("inert")).toBe(true);
        expect(back.getAttribute("aria-hidden")).toBe("true");
    });

    it("keeps the notes in flow and the cover inert + hidden when flipped", () => {
        const { container } = renderStage(true);
        const { front, back } = faces(container);

        expect(back.className).toContain("relative flex-1");
        expect(back.hasAttribute("inert")).toBe(false);
        expect(back.getAttribute("aria-hidden")).toBe("false");

        expect(front.className).toContain("absolute");
        expect(front.hasAttribute("inert")).toBe(true);
        expect(front.getAttribute("aria-hidden")).toBe("true");
    });

    it("applies is-flipped to the stage card iff flipped", () => {
        const closed = renderStage(false);
        expect(
            closed.container.querySelector(".stage-card")?.className,
        ).not.toContain("is-flipped");
        cleanup();

        const open = renderStage(true);
        expect(
            open.container.querySelector(".stage-card")?.className,
        ).toContain("is-flipped");
    });

    it("puts the id on the back face only", () => {
        const { container } = renderStage(false);
        const { front, back } = faces(container);

        expect(back.id).toBe("notes");
        expect(front.id).toBe("");
    });

    it("keeps both faces mounted in both states", () => {
        const closed = renderStage(false);
        expect(closed.getByText("Cover plate")).toBeTruthy();
        expect(closed.getByText("Notes job sheet")).toBeTruthy();
        cleanup();

        const open = renderStage(true);
        expect(open.getByText("Cover plate")).toBeTruthy();
        expect(open.getByText("Notes job sheet")).toBeTruthy();
    });
});