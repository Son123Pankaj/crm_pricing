import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

export default function ImageLightbox({ items, activeIndex, categoryTitle, isOpen, onClose, onSelectIndex }) {
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);
  const imageBodyRef = useRef(null);
  const gestureRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const activeIndexRef = useRef(activeIndex);
  const itemsRef = useRef(items);
  const closeHandlerRef = useRef(onClose);
  const selectHandlerRef = useRef(onSelectIndex);
  useLayoutEffect(() => {
    activeIndexRef.current = activeIndex;
    itemsRef.current = items;
    closeHandlerRef.current = onClose;
    selectHandlerRef.current = onSelectIndex;
  }, [activeIndex, items, onClose, onSelectIndex]);

  const selectImage = (index) => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    selectHandlerRef.current(index);
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    const trigger = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      const currentItems = itemsRef.current || [];
      if (event.key === 'Escape') {
        closeHandlerRef.current();
      } else if (event.key === 'ArrowRight' && currentItems.length > 1) {
        selectImage((activeIndexRef.current + 1) % currentItems.length);
      } else if (event.key === 'ArrowLeft' && currentItems.length > 1) {
        selectImage((activeIndexRef.current - 1 + currentItems.length) % currentItems.length);
      } else if (event.key === '+' || event.key === '=') {
        setZoom((current) => Math.min(3, current + 0.25));
      } else if (event.key === '-') {
        setZoom((current) => Math.max(1, current - 0.25));
      } else if (event.key === '0') {
        setZoom(1);
        setPan({ x: 0, y: 0 });
      } else if (event.key === 'Tab') {
        const controls = [...(dialogRef.current?.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])') || [])];
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (trigger instanceof HTMLElement && trigger.isConnected) window.requestAnimationFrame(() => trigger.focus());
    };
  }, [isOpen]);

  if (!isOpen || !items?.length) return null;

  const current = items[activeIndex] || items[0];
  const adjustZoom = (amount) => {
    const next = Math.max(1, Math.min(3, zoom + amount));
    setZoom(next);
    if (next === 1) setPan({ x: 0, y: 0 });
  };
  const handlePointerDown = (event) => {
    if (zoom > 1) {
      event.currentTarget.setPointerCapture(event.pointerId);
      gestureRef.current = { kind: 'pan', x: event.clientX, y: event.clientY, panX: pan.x, panY: pan.y };
    } else if (event.pointerType === 'touch') {
      gestureRef.current = { kind: 'swipe', x: event.clientX, y: event.clientY };
    }
  };
  const handlePointerMove = (event) => {
    if (gestureRef.current?.kind !== 'pan') return;
    setPan({ x: gestureRef.current.panX + event.clientX - gestureRef.current.x, y: gestureRef.current.panY + event.clientY - gestureRef.current.y });
  };
  const handlePointerUp = (event) => {
    const gesture = gestureRef.current;
    gestureRef.current = null;
    if (gesture?.kind !== 'swipe' || items.length < 2) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      selectImage((activeIndexRef.current + (dx < 0 ? 1 : -1) + itemsRef.current.length) % itemsRef.current.length);
    }
  };

  return (
    <div
      className="snapshot-lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || current.label}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={dialogRef} className="snapshot-lightbox-dialog">
        <div className="snapshot-lightbox-header">
          <div className="snapshot-lightbox-title-wrap">
            <span className="lightbox-category-tag">{categoryTitle || current.tag}</span>
            <h3 className="lightbox-title">{current.label}</h3>
          </div>
          <div className="snapshot-lightbox-controls">
            {items.length > 1 && (
              <div className="lightbox-nav-group">
                <button
                  type="button"
                  className="lightbox-nav-btn"
                  onClick={() => selectImage((activeIndex - 1 + items.length) % items.length)}
                  aria-label="Previous image"
                >
                  ←
                </button>
                <span className="lightbox-counter">{activeIndex + 1} / {items.length}</span>
                <button
                  type="button"
                  className="lightbox-nav-btn"
                  onClick={() => selectImage((activeIndex + 1) % items.length)}
                  aria-label="Next image"
                >
                  →
                </button>
              </div>
            )}
            <div className="lightbox-zoom-controls" role="group" aria-label="Image zoom controls">
              <button type="button" onClick={() => adjustZoom(-0.25)} disabled={zoom <= 1} aria-label="Zoom out">−</button>
              <output aria-live="polite">{Math.round(zoom * 100)}%</output>
              <button type="button" onClick={() => adjustZoom(0.25)} disabled={zoom >= 3} aria-label="Zoom in">+</button>
              <button type="button" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }} disabled={zoom === 1} aria-label="Reset zoom">Reset</button>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              className="lightbox-close-btn"
              onClick={onClose}
              aria-label="Close fullscreen snapshot view"
            >
              ×
            </button>
          </div>
        </div>

        <div
          ref={imageBodyRef}
          className={`snapshot-lightbox-body${zoom > 1 ? ' is-zoomed' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { gestureRef.current = null; }}
          onWheel={(event) => {
            if (event.ctrlKey || event.metaKey) {
              event.preventDefault();
              adjustZoom(event.deltaY < 0 ? 0.25 : -0.25);
            }
          }}
        >
          <img src={current.src} alt={current.alt} className="snapshot-lightbox-img" draggable="false" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }} />
        </div>

        {current.caption && (
          <div className="snapshot-caption-bar lightbox-caption-bar">
            <span className="caption-tag">FEATURE INSIGHT:</span>
            <span className="caption-text">{current.caption}</span>
          </div>
        )}
      </div>
    </div>
  );
}
