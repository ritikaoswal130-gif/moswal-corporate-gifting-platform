"use client";

import { createElement, forwardRef, type ElementType } from "react";

/**
 * Drop-in replacement for framer-motion's `motion.*` that renders plain elements.
 * Entrance, hover and tap animations are deliberately switched off site-wide for a calmer,
 * more professional feel. Swap the import back to "framer-motion" to re-enable them.
 */
const ANIMATION_PROPS = new Set([
  "initial", "animate", "exit", "whileInView", "whileHover", "whileTap", "whileFocus", "whileDrag",
  "viewport", "transition", "variants", "custom", "layout", "layoutId",
]);

const cache = new Map<string, ElementType>();

function make(tag: string) {
  const Comp = forwardRef<HTMLElement, Record<string, unknown>>(function StaticMotion(props, ref) {
    const clean: Record<string, unknown> = {};
    for (const k in props) if (!ANIMATION_PROPS.has(k)) clean[k] = props[k];
    return createElement(tag, { ...clean, ref });
  });
  return Comp;
}

export const motion = new Proxy({} as Record<string, ElementType>, {
  get(_t, tag: string) {
    if (!cache.has(tag)) cache.set(tag, make(tag));
    return cache.get(tag)!;
  },
});
