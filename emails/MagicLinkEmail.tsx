import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Tailwind,
  pixelBasedPreset,
  Text,
} from "react-email";

interface MagicLinkEmailProps {
  url: string;
}

export function MagicLinkEmail({ url }: MagicLinkEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Your sign-in link for feature101</Preview>
      <Tailwind config={{ presets: [pixelBasedPreset] }}>
        <Body className="bg-stone-100 font-sans">
          <Container className="mx-auto my-10 max-w-md rounded-lg bg-white p-8">
            <Heading className="text-xl font-bold text-stone-900">
              Sign in to feature101
            </Heading>
            <Text className="text-stone-600">
              Click the link below to sign in. This link expires in 5 minutes.
            </Text>
            <Text className="mt-4">
              <a
                href={url}
                className="inline-block rounded-lg bg-stone-900 px-5 py-3 text-sm font-medium text-white no-underline"
              >
                Sign in
              </a>
            </Text>
            <Text className="mt-6 text-xs text-stone-400">
              If the button doesn&apos;t work, copy and paste this link into
              your browser:
            </Text>
            <Text className="text-xs text-stone-500 break-all">
              <a href={url} className="text-stone-500 underline">
                {url}
              </a>
            </Text>
            <Text className="mt-6 text-xs text-stone-400">
              Didn&apos;t request this? You can safely ignore this email.
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
