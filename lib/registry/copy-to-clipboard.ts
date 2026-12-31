import { FeatureConfig } from "../types";

export const copyToClipboard: FeatureConfig = {
  slug: "copy-to-clipboard",
  name: "Copy to Clipboard",
  premium: false,
  description: "Copy any text to the clipboard with visual feedback.",
  category: "utility",
  dependencies: ["lucide-react"],
  devDependencies: [],
  shadcnComponents: ["button"],
  previewType: "inline",
  props: [
    {
      name: "value",
      type: "string",
      required: true,
      description: "Text copied to the clipboard.",
    },
    {
      name: "className",
      type: "string",
      required: false,
      description: "Custom CSS classes for styling.",
    },
  ],
  postInstall: [
    "Import: import { CopyButton } from '@/features/copy-to-clipboard'",
    'Usage: <CopyButton value="npm i feature101" />',
  ],
  envVars: [],
};
