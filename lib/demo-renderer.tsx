"use client";

import dynamic from "next/dynamic";

const SudoLike = dynamic(() => import("@/demos/sudoLike"), {
  loading: () => <div className="text-muted-foreground">Loading demo...</div>,
});
const SudoFollow = dynamic(() => import("@/demos/sudoFollow"), {
  loading: () => <div className="text-muted-foreground">Loading demo...</div>,
});
const SudoCounter = dynamic(() => import("@/demos/sudoCounter"), {
  loading: () => <div className="text-muted-foreground">Loading demo...</div>,
});
const SudoTasks = dynamic(() => import("@/demos/sudoTasks"), {
  loading: () => (
    <div className="text-muted-foreground">Loading preview...</div>
  ),
});
const SudoAuth = dynamic(() => import("@/demos/sudoAuth"), {
  loading: () => (
    <div className="text-muted-foreground">Loading preview...</div>
  ),
});
const SudoPayments = dynamic(() => import("@/demos/sudoPayments"), {
  loading: () => (
    <div className="text-muted-foreground">Loading preview...</div>
  ),
});
const SudoAi = dynamic(() => import("@/demos/sudoAi"), {
  loading: () => (
    <div className="text-muted-foreground">Loading preview...</div>
  ),
});
const SudoBooking = dynamic(() => import("@/demos/sudoBooking"), {
  loading: () => (
    <div className="text-muted-foreground">Loading preview...</div>
  ),
});

const demoComponents: Record<string, React.ComponentType> = {
  like: SudoLike,
  follow: SudoFollow,
  counter: SudoCounter,
};

const livePreviewComponents: Record<string, React.ComponentType> = {
  tasks: SudoTasks,
  auth: SudoAuth,
  payments: SudoPayments,
  ai: SudoAi,
  booking: SudoBooking,
};

export function DemoRenderer({ slug }: { slug: string }) {
  const Component = demoComponents[slug];
  if (!Component) return null;
  return <Component />;
}

export function LivePreviewRenderer({ slug }: { slug: string }) {
  const Component = livePreviewComponents[slug];
  if (!Component) return null;
  return <Component />;
}
