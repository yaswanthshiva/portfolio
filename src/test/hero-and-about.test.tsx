import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { About } from "@/components/portfolio/About";
import { Hero } from "@/components/portfolio/Hero";
import { TypewriterName } from "@/components/portfolio/TypewriterName";

class StubIntersectionObserver {
  observe() {}
  disconnect() {}
  unobserve() {}
}

describe("Hero and About layout", () => {
  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", StubIntersectionObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("renders the profile photo only in Hero and not in About", () => {
    render(
      <>
        <Hero />
        <About />
      </>,
    );

    const portraits = screen.getAllByAltText("Portrait of Varanasi Yaswanth Shiva");
    expect(portraits).toHaveLength(1);
  });

  it("types out the name progressively in TypewriterName", () => {
    vi.useFakeTimers();
    const { container } = render(
      <TypewriterName prefix="Varanasi " highlight="Yaswanth Shiva" typeSpeedMs={50} />,
    );

    expect(screen.getByText("Varanasi Yaswanth Shiva")).toHaveClass("sr-only");

    for (let i = 0; i < 9; i += 1) {
      act(() => {
        vi.advanceTimersByTime(50);
      });
    }
    const visibleLayer = container.querySelector('[aria-hidden="true"].absolute');
    expect(visibleLayer?.textContent).toBe("Varanasi ");

    for (let i = 0; i < 14; i += 1) {
      act(() => {
        vi.advanceTimersByTime(50);
      });
    }
    expect(visibleLayer?.textContent).toBe("Varanasi Yaswanth Shiva");
  });
});
