import dynamic from "next/dynamic";

const SudoTasks = dynamic(() => import("@/demos/sudoTasks"), {
  loading: () => <div className="text-muted-foreground">Loading demo...</div>,
});

const liveDemoComponents: Record<string, React.ComponentType> = {
  tasks: SudoTasks,
  // add more live demos here
};

export function LiveDemoRenderer({ slug }: { slug: string }) {
  const Component = liveDemoComponents[slug];
  if (!Component) return null;
  return <Component />;
}

export function hasLiveDemoComponent(slug: string): boolean {
  return slug in liveDemoComponents;
}
