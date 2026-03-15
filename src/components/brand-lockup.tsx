import { Box, HStack, Stack, Text } from "@chakra-ui/react";

import { BRAND_TAGLINE, BRAND_WORDMARK } from "@/utils/brand";

interface BrandLockupProps {
  size?: "sm" | "md";
}

const sizes = {
  sm: {
    badge: "42px",
    title: "md",
    subtitle: "9px",
    gap: 2.5,
    spacing: 0.5,
  },
  md: {
    badge: "50px",
    title: "xl",
    subtitle: "10px",
    gap: 3.5,
    spacing: 0.5,
  },
} as const;

export default function BrandLockup({ size = "md" }: BrandLockupProps) {
  const current = sizes[size];

  return (
    <HStack spacing={current.gap} align="center">
      <Box
        as="svg"
        viewBox="0 0 64 64"
        w={current.badge}
        h={current.badge}
        flexShrink={0}
        overflow="visible"
        filter="drop-shadow(0 10px 24px rgba(19, 29, 39, 0.14))"
      >
        <defs>
          <linearGradient id={`brand-bg-${size}`} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F9F4EB" />
            <stop offset="1" stopColor="#E8DCC7" />
          </linearGradient>
          <linearGradient id={`brand-ring-${size}`} x1="12" y1="10" x2="49" y2="52" gradientUnits="userSpaceOnUse">
            <stop stopColor="#78A0B2" />
            <stop offset="1" stopColor="#B97B53" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="56" height="56" rx="28" fill="#0E2231" />
        <circle
          cx="32"
          cy="32"
          r="24"
          fill={`url(#brand-bg-${size})`}
          fillOpacity="0.08"
          stroke={`url(#brand-ring-${size})`}
          strokeWidth="1.5"
        />
        <path d="M18 25C24 20 34 19 45 23" stroke="#78A0B2" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 40C25 45 36 46 46 41" stroke="#B97B53" strokeWidth="2" strokeLinecap="round" />
        <path d="M29 23L41 31.5L29 40V23Z" fill="#F6EEE1" fillOpacity="0.9" />
        <circle cx="22" cy="24" r="3.5" fill="#78A0B2" />
        <circle cx="40" cy="43" r="3.5" fill="#B97B53" />
        <circle cx="24" cy="24" r="7" stroke="#F6EEE1" strokeOpacity="0.25" />
      </Box>

      <Stack spacing={current.spacing} minW={0}>
        <Text
          fontFamily="heading"
          fontSize={{ base: size === "sm" ? "sm" : "md", md: current.title }}
          lineHeight={0.96}
          letterSpacing={{ base: "0.01em", md: "0.02em" }}
          color="canvas.900"
          whiteSpace="nowrap"
        >
          {BRAND_WORDMARK}
        </Text>
        <Text
          display={{ base: "none", md: size === "sm" ? "none" : "block" }}
          fontSize={current.subtitle}
          lineHeight={1.2}
          textTransform="uppercase"
          letterSpacing={{ base: "0.16em", md: "0.22em" }}
          color="rgba(18, 29, 41, 0.56)"
          whiteSpace="nowrap"
        >
          {BRAND_TAGLINE}
        </Text>
      </Stack>
    </HStack>
  );
}
