"use client";

import { PropsWithChildren } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Box, Flex, HStack, Stack, Text } from "@chakra-ui/react";
import { usePathname, useSearchParams } from "next/navigation";

import BrandLockup from "@/components/brand-lockup";
import { getCategoryTheme } from "@/configs";
import { Locale } from "@/i18n/routing";
import { CategoryRecord } from "@/services/data";
import { getTargetHref, getTargetHrefWithHash } from "@/utils";

import LocaleSwitcher from "./locale-switcher";
import SideNav from "./side-nav";

function DesktopNavlink({
  href,
  children,
  active,
  accent,
}: PropsWithChildren<{
  href: string;
  active?: boolean;
  accent?: string;
}>) {
  return (
    <Box
      as="a"
      href={href}
      display="inline-flex"
      alignItems="center"
      justifyContent="center"
      minH="38px"
      px={4}
      borderRadius="full"
      border="1px solid"
      borderColor={active ? accent : "rgba(18, 29, 41, 0.12)"}
      bg={active ? "rgba(18, 29, 41, 0.06)" : "rgba(255, 255, 255, 0.64)"}
      color="canvas.900"
      fontSize="sm"
      fontWeight={500}
      lineHeight={1.2}
      whiteSpace="nowrap"
      textDecoration="none"
      boxShadow={active ? `0 0 0 1px ${accent} inset` : "0 8px 20px rgba(18, 29, 41, 0.05)"}
      _hover={{
        bg: "rgba(18, 29, 41, 0.06)",
        borderColor: accent ?? "brand.400",
        textDecoration: "none",
      }}
    >
      {children}
    </Box>
  );
}

export default function Header({
  categories,
}: {
  categories: CategoryRecord[];
}) {
  const t = useTranslations("Common");
  const locale = useLocale() as Locale;
  const pathname = usePathname() ?? "";
  const searchParams = useSearchParams();
  const channel = searchParams.get("channel");
  const activeCategory = pathname.match(/\/category\/([^/?#]+)/)?.[1];
  const homeHref = getTargetHref(locale, "/", channel);
  const newHref = getTargetHrefWithHash(locale, "/", "new-games", channel);
  const topHref = getTargetHrefWithHash(locale, "/", "top-games", channel);
  const isHome = /^\/[^/]+\/?$/.test(pathname);

  return (
    <Box
      as="header"
      position="sticky"
      top={0}
      zIndex="sticky"
      backdropFilter="blur(20px)"
      bg="rgba(250, 245, 236, 0.82)"
      borderBottom="1px solid"
      borderColor="rgba(18, 29, 41, 0.08)"
      boxShadow="0 16px 44px rgba(19, 29, 39, 0.08)"
    >
      <Flex
        maxW="container.xl"
        mx="auto"
        px={{ base: 4, md: 6 }}
        py={{ base: 3, xl: 4 }}
        align="center"
        gap={{ base: 3, md: 5 }}
      >
        <Box
          as="a"
          href={homeHref}
          minW={0}
          maxW="calc(100vw - 112px)"
          px={1}
          py={1}
        >
          <BrandLockup />
        </Box>

        <Flex flex={1} hideBelow="xl" justify="space-between" align="center" gap={6}>
          <Stack spacing={2} minW={0}>
            <HStack spacing={2.5} wrap="nowrap">
              <DesktopNavlink href={homeHref} active={isHome} accent="#6F97AD">
                {t("Home")}
              </DesktopNavlink>
              <DesktopNavlink href={newHref} accent="#6F97AD">
                {t("JumpTo", { label: t("New") })}
              </DesktopNavlink>
              <DesktopNavlink href={topHref} accent="#B86454">
                {t("JumpTo", { label: t("Top") })}
              </DesktopNavlink>
            </HStack>
            <Box
              overflowX="auto"
              overscrollBehaviorX="contain"
              css={{
                WebkitOverflowScrolling: "touch",
                scrollbarWidth: "none",
              }}
              sx={{
                touchAction: "pan-x",
                "&::-webkit-scrollbar": {
                  display: "none",
                },
              }}
            >
              <HStack spacing={2} wrap="nowrap" minW="max-content" pb={1}>
              {categories.map((category) => {
                const theme = getCategoryTheme(category.alias);

                return (
                  <DesktopNavlink
                    href={getTargetHref(locale, `/category/${category.alias}`, channel)}
                    key={category.id}
                    active={activeCategory === category.alias}
                    accent={theme.accent}
                  >
                    {category.name}
                  </DesktopNavlink>
                );
              })}
              </HStack>
            </Box>
          </Stack>
          <Stack spacing={1.5} align="flex-end">
            <LocaleSwitcher />
            <Text fontSize="xs" letterSpacing="0.22em" textTransform="uppercase" color="rgba(18, 29, 41, 0.48)">
              {t("Spotlight")}
            </Text>
          </Stack>
        </Flex>

        <Flex hideFrom="xl" justifyContent="flex-end" flex={1}>
          <SideNav categories={categories} />
        </Flex>
      </Flex>
    </Box>
  );
}
