import { FeatureConfig } from "../types";

export const upload: FeatureConfig = {
  slug: "upload",
  name: "Upload",
  premium: true,
  isNew: true,
  description:
    "Drag-and-drop file uploads with per-user storage quotas and ownership-enforced access. Powered by UploadThing and React Dropzone.",
  descriptionLinks: {
    UploadThing: "https://uploadthing.com",
    "React Dropzone": "https://react-dropzone.js.org",
  },
  category: "media",
  dependencies: [
    "@prisma/client",
    "@prisma/adapter-pg",
    "pg",
    "dotenv",
    "zustand",
    "uploadthing",
    "@uploadthing/react",
    "react-dropzone",
  ],
  devDependencies: ["prisma", "@types/pg"],
  shadcnComponents: ["button", "skeleton", "dialog"],
  previewType: "live",
  props: [
    {
      name: "maxFiles",
      type: "number",
      required: false,
      default: "10",
      description: "Max files accepted per drop/select.",
    },
    {
      name: "className",
      type: "string",
      required: false,
      description: "Custom CSS classes for FileUploader.",
    },
    {
      name: "onUploadComplete",
      type: "(file: FileAsset) => void",
      required: false,
      description:
        "Callback fired with real server result once a file finishes uploading and is persisted. Never fires on optimistic add or rollback.",
    },
    {
      name: "emptyState",
      type: "ReactNode",
      required: false,
      description:
        "Custom subtext shown under the dropzone heading when the user has no files yet.",
    },
  ],
  previewImage: {
    light: "/previews/upload-light3.png",
    dark: "/previews/upload-dark3.png",
  },
  postInstall: [
    "Ensure DATABASE_URL and UPLOADTHING_TOKEN are set in your .env file",
    "Replace the stub in lib/get-current-user.ts with your real auth provider",
    "Optionally set UPLOAD_MAX_BYTES_PER_USER to override the 100MB default quota",
    "Import: import { FileUploader } from '@/features/upload'",
    "Usage: <FileUploader onUploadComplete={(file) => console.log(file)} />",
  ],
  envVars: [
    {
      key: "DATABASE_URL",
      description: "PostgreSQL connection string.",
      example: "postgresql://user:pass@localhost:5432/mydb",
      required: true,
    },
    {
      key: "UPLOADTHING_TOKEN",
      description: "UploadThing API token from your dashboard.",
      example: "sk_live_...",
      required: true,
    },
    {
      key: "UPLOAD_MAX_BYTES_PER_USER",
      description:
        "Optional per-user storage cap in bytes. Defaults to 100MB (104857600).",
      example: "104857600",
      required: false,
    },
  ],
};
