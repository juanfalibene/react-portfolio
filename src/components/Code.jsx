import React, { useState, useRef } from "react";
import { about } from "../data";
import { about_es } from "../data_es";
import { useLanguage } from "../LanguageContext";

/** Returns full years since a start date */
const yearsSince = (startYear, startMonth = 11) => {
  const now = new Date();
  const start = new Date(startYear, startMonth - 1, 1);
  const diff = now.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
};

const Code = () => {
  const { language } = useLanguage();
  const currentAbout = language === "en" ? about : about_es;
  const years = yearsSince(2018, 11);

  // Draggable & resizable window state
  const modalRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragStartRef = useRef({ startX: 0, startY: 0 });
  const resizeStartRef = useRef({
    startX: 0,
    startY: 0,
    startWidth: 0,
    startHeight: 0,
  });

  // Reset position & size when resizing into mobile view
  React.useEffect(() => {
    const handleResize = () => {
      if (typeof window !== "undefined" && window.innerWidth <= 809) {
        setPosition({ x: 0, y: 0 });
        setSize(null);
        setIsDragging(false);
        setIsResizing(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePointerDown = (e) => {
    // Disable drag on mobile devices / small viewports (fixed modal)
    if (typeof window !== "undefined" && window.innerWidth <= 809) {
      return;
    }
    // Prevent drag if clicking close/reset buttons or links
    if (e.target.closest(".code-nav-button, a, button")) {
      return;
    }
    if (e.target.closest(".code-nav")) {
      setIsDragging(true);
      dragStartRef.current = {
        startX: e.clientX - position.x,
        startY: e.clientY - position.y,
      };
      if (e.currentTarget.setPointerCapture) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch (err) { }
      }
    }
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    if (typeof window !== "undefined" && window.innerWidth <= 809) {
      setIsDragging(false);
      return;
    }
    // Responsive dynamic bounds allowing free movement across viewports
    const maxDragX =
      typeof window !== "undefined"
        ? Math.max(320, window.innerWidth * 0.45)
        : 350;
    const maxDragY =
      typeof window !== "undefined"
        ? Math.max(220, window.innerHeight * 0.35)
        : 250;
    const newX = Math.max(
      -maxDragX,
      Math.min(maxDragX, e.clientX - dragStartRef.current.startX)
    );
    const newY = Math.max(
      -maxDragY,
      Math.min(maxDragY, e.clientY - dragStartRef.current.startY)
    );
    setPosition({ x: newX, y: newY });
  };

  const handlePointerUp = (e) => {
    if (isDragging) {
      setIsDragging(false);
      if (
        e &&
        e.currentTarget &&
        e.currentTarget.releasePointerCapture &&
        e.pointerId !== undefined
      ) {
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch (err) { }
      }
    }
  };

  const handleResetPosition = (e) => {
    if (e) e.stopPropagation();
    setPosition({ x: 0, y: 0 });
    setSize(null);
  };

  const handleResizePointerDown = (e) => {
    if (typeof window !== "undefined" && window.innerWidth <= 809) {
      return;
    }
    e.stopPropagation();
    e.preventDefault();
    if (!modalRef.current) return;

    const rect = modalRef.current.getBoundingClientRect();
    resizeStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startWidth: rect.width,
      startHeight: rect.height,
    };
    setIsResizing(true);

    const onPointerMove = (moveEvent) => {
      const maxWidth =
        typeof window !== "undefined"
          ? Math.min(820, window.innerWidth - 40)
          : 820;
      const maxHeight =
        typeof window !== "undefined"
          ? Math.min(680, window.innerHeight - 80)
          : 680;
      const nextWidth = Math.max(
        320,
        Math.min(
          maxWidth,
          resizeStartRef.current.startWidth +
            (moveEvent.clientX - resizeStartRef.current.startX)
        )
      );
      const nextHeight = Math.max(
        240,
        Math.min(
          maxHeight,
          resizeStartRef.current.startHeight +
            (moveEvent.clientY - resizeStartRef.current.startY)
        )
      );
      setSize({ width: nextWidth, height: nextHeight });
    };

    const onPointerUp = () => {
      setIsResizing(false);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
  };

  return (
    <div className='hero-data' id='update'>
      <div
        ref={modalRef}
        className={`hero-update-modal hero-update-modal--draggable ${
          isDragging ? "is-dragging" : ""
        } ${isResizing ? "is-resizing" : ""}`}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          ...(size
            ? {
                width: `${size.width}px`,
                maxWidth: `${size.width}px`,
                height: `${size.height}px`,
              }
            : {}),
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* Titlebar with window buttons (left), centered avatar, and interaction badge (right) */}
        <div
          className='code-nav'
          title='Drag window • Double click to center'
          onDoubleClick={handleResetPosition}
        >
          <div className='code-nav-buttons' aria-label='Window controls'>
            <button
              type='button'
              className='code-nav-button'
              onClick={handleResetPosition}
              aria-label='Reset position'
              title='Reset position'
            ></button>
            <span className='code-nav-button' aria-hidden='true'></span>
            <span className='code-nav-button' aria-hidden='true'></span>
          </div>

          <div className='code-avatar-center'>
            {currentAbout.map((info) => (
              <img
                key={info.name}
                src='./img/juanfalibene_avatar_memoji.webp'
                alt={info.name}
                className='hero-profile-img-pic'
                width='500'
                height='500'
                loading='eager'
              />
            ))}
          </div>

          <span className='code-nav-badge'>
            ✥ Drag • ⤡ Resize
          </span>
        </div>

        <div className='code-text'>
          <pre className='code-about'>
            <span className='operator'>{`{`}</span>
            <span className='prop'>
              name: <mark className='next-value'>"react-portfolio"</mark>
            </span>
            <span className='prop'>
              version: <mark className='next-value'>"1.0.3"</mark>
            </span>
            <span className='prop'>
              role:{" "}
              <mark className='next-value'>
                "Front-End &amp; Web Dev • UI/UX, Marketing &amp; WP"
              </mark>
            </span>
            {/* Focus areas array */}
            <span className='prop'>
              focus:{" "}
              <mark className='next-value'>
                {`["Front-End & Landings (Astro/React)", "Marketing & Brand Web", "WordPress & WooCommerce", "AI-Augmented Workflows", "WPO & Technical SEO"]`}
              </mark>
            </span>
            <span className='prop'>
              openToFullTime:{" "}
              <mark className='boolean-mark next-value'>true</mark>
            </span>
            <span className='prop'>
              targetTeams:{" "}
              <mark className='next-value'>
                "Marketing, Brand &amp; Digital Product"
              </mark>
            </span>
            <span className='prop'>
              worksDelivered:{" "}
              <a
                href='https://juanfalibene.com/writing/#/archive'
                target='_blank'
                rel='noreferrer noopener'
                className='next-value number-archive'
              >
                <mark className='number-mark'>76</mark>
              </a>
            </span>
            <span className='prop'>
              yearsOfExperience:{" "}
              <mark className='number-mark next-value'>{years}</mark>
            </span>
            <span className='prop'>
              location:{" "}
              <mark className='next-value'>
                "Barcelona, ES (Hybrid / Remote EU)"
              </mark>
            </span>
            <span className='prop'>
              lastUpdate:{" "}
              <mark className='date-mark next-value'>"08-12-2026"</mark>
            </span>
            <span className='operator'>{`}`}</span>
          </pre>
        </div>

        {/* Corner resize handle */}
        <div
          className='code-resize-handle'
          aria-hidden='true'
          title='Drag to resize'
          onPointerDown={handleResizePointerDown}
        ></div>
      </div>
    </div>
  );
};

export default Code;
