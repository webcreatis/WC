"use client";

import { MoveRight } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  const cursorPosition = useCallback((e: MouseEvent) => {
    const x = e.clientX;
    const y = e.clientY;
    const cursor = cursorRef.current;

    if (cursor) {
      cursor.style.top = `${y}px`;
      cursor.style.left = `${x}px`;
    }
  }, []);

  useEffect(() => {
    const boxes = document.querySelectorAll(".box");
    const cursorIcon = cursorRef.current?.querySelector(".arrow-cursor");
    const cursor = cursorRef.current;

    const showCursorIcon = () => {
      if (cursorIcon) cursorIcon.classList.add("visible");
      if (cursor) cursor.classList.add("cursor-hover");
    };

    const hideCursorIcon = () => {
      if (cursorIcon) cursorIcon.classList.remove("visible");
      if (cursor) cursor.classList.remove("cursor-hover");
    };

    const handleMouseOver = (e: Event) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "a[href], button, .buttonAction, [role='button']"
      );
      if (interactive) showCursorIcon();
    };

    const handleMouseOut = (e: Event) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "a[href], button, .buttonAction, [role='button']"
      );
      if (interactive) hideCursorIcon();
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    boxes.forEach((elem) => {
      elem.addEventListener("mouseenter", function () {
        const att = elem.getAttribute("data-image");
        if (cursor) {
          cursor.classList.add("cursorGrow");
          cursor.style.background = `url(${att})`;
          cursor.style.backgroundPosition = "center";
          cursor.style.backgroundSize = "contain";
          cursor.style.backgroundRepeat = "no-repeat";
          cursor.classList.remove("border-2", "border-solid", "border-corail");
        }
      });

      elem.addEventListener("mouseout", function () {
        if (cursor) {
          cursor.classList.remove("cursorGrow");
          cursor.style.background = "#18181B";
          cursor.classList.add("border-2", "border-solid", "border-corail");
        }
      });
    });

    window.addEventListener("mousemove", cursorPosition);

    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      boxes.forEach((elem) => {
        elem.removeEventListener("mouseenter", () => {});
        elem.removeEventListener("mouseout", () => {});
      });
      window.removeEventListener("mousemove", cursorPosition);
    };
  }, [cursorPosition]);

  return (
    <div
      ref={cursorRef}
      className="cursor flex justify-center items-center w-[30px] h-[30px] rounded-full bg-black border-2 border-solid border-corail fixed pointer-events-none bg-contain bg-center z-[9999] transition-transform duration-500 ease-in-out"
    >
      <p className="arrow-cursor">
        <MoveRight color="#7BE0AD" size={16} />
      </p>
    </div>
  );
}
