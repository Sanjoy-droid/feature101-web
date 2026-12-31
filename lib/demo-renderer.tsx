"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

function DemoLoading({ label = "Loading demo..." }: { label?: string }) {
  return (
    <div className="flex min-h-[240px] w-full flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
      <Loader2 className="h-4 w-4 animate-spin text-brand/70" />
      <span>{label}</span>
    </div>
  );
}

const SudoLike = dynamic(() => import("@/demos/sudoLike"), {
  loading: () => <DemoLoading />,
});
const SudoFollow = dynamic(() => import("@/demos/sudoFollow"), {
  loading: () => <DemoLoading />,
});
const SudoCounter = dynamic(() => import("@/demos/sudoCounter"), {
  loading: () => <DemoLoading />,
});
const SudoTasks = dynamic(() => import("@/demos/sudoTasks"), {
  loading: () => <DemoLoading label="Loading preview..." />,
});
const SudoAuth = dynamic(() => import("@/demos/sudoAuth"), {
  loading: () => <DemoLoading label="Loading preview..." />,
});
const SudoPayments = dynamic(() => import("@/demos/sudoPayments"), {
  loading: () => <DemoLoading label="Loading preview..." />,
});
const SudoAi = dynamic(() => import("@/demos/sudoAi"), {
  loading: () => <DemoLoading label="Loading preview..." />,
});
const SudoBooking = dynamic(() => import("@/demos/sudoBooking"), {
  loading: () => <DemoLoading label="Loading preview..." />,
});

const SudoSubscribe = dynamic(() => import("@/demos/sudoSubscribe"), {
  loading: () => <DemoLoading label="Loading preview..." />,
});

const SudoUpload = dynamic(() => import("@/demos/sudoUpload"), {
  loading: () => <DemoLoading label="Loading preview..." />,
});

const SudoCopyToClipboard = dynamic(
  () => import("@/demos/sudoCopyToClipboard"),
  { loading: () => <DemoLoading /> },
);

const demoComponents: Record<string, React.ComponentType> = {
  like: SudoLike,
  follow: SudoFollow,
  counter: SudoCounter,
  "copy-to-clipboard": SudoCopyToClipboard,
};

const livePreviewComponents: Record<string, React.ComponentType> = {
  tasks: SudoTasks,
  auth: SudoAuth,
  payments: SudoPayments,
  ai: SudoAi,
  booking: SudoBooking,
  subscribe: SudoSubscribe,
  upload: SudoUpload,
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
