import dynamic from "next/dynamic";

// Lazy load demo components
const SudoLike = dynamic(() => import("@/sudeFeatures/sudoLike"), {
  loading: () => <div className="text-muted-foreground">Loading demo...</div>,
});

const SudoFollow = dynamic(() => import("@/sudeFeatures/sudoFollow"), {
  loading: () => <div className="text-muted-foreground">Loading demo...</div>,
});

// Component registry
const demoComponents: Record<string, React.ComponentType> = {
  like: SudoLike,
  follow: SudoFollow,
  // Add more feature slugs here
};

// Wrapper component to render demos
export function DemoRenderer({ slug }: { slug: string }) {
  const Component = demoComponents[slug];

  if (!Component) {
    return null;
  }

  return <Component />;
}

export function hasDemoComponent(slug: string): boolean {
  return slug in demoComponents;
}
