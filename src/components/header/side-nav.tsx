"use client";

import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import {
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  HStack,
  SimpleGrid,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import { usePathname, useRouter as useNextRouter, useSearchParams } from "next/navigation";

import BrandLockup from "@/components/brand-lockup";
import { getCategoryTheme, LOCALE_OPTIONS } from "@/configs";
import { Locale, usePathname as useLocalePathname, useRouter } from "@/i18n/routing";
import { CategoryRecord } from "@/services/data";
import { getTargetHref, getTargetHrefWithHash } from "@/utils";

const SideNav = ({
  categories,
}: {
  categories: CategoryRecord[];
}) => {
  const { isOpen, onClose, onOpen } = useDisclosure();
  const locale = useLocale() as Locale;
  const pathname = usePathname() ?? "";
  const nextRouter = useNextRouter();
  const localePathname = useLocalePathname();
  const router = useRouter();
  const t = useTranslations("Common");
  const searchParams = useSearchParams();
  const activeCategory = pathname.match(/\/category\/([^/?#]+)/)?.[1];
  const channel = searchParams.get("channel");
  const primaryLinks = [
    {
      label: t("Home"),
      href: getTargetHref(locale, "/", channel),
    },
    {
      label: t("JumpTo", { label: t("New") }),
      href: getTargetHrefWithHash(locale, "/", "new-games", channel),
    },
    {
      label: t("JumpTo", { label: t("Top") }),
      href: getTargetHrefWithHash(locale, "/", "top-games", channel),
    },
  ];

  const onChange = (nextLocale: Locale) => {
    const search = searchParams.toString();
    const href = search ? `${localePathname}?${search}` : localePathname;
    router.replace(href, { locale: nextLocale });
    if (isOpen) {
      onClose();
    }
  };

  const handleNavigate = (href: string) => {
    if (isOpen) {
      onClose();
    }

    requestAnimationFrame(() => {
      nextRouter.push(href);
    });
  };

  return (
    <>
      <Button
        as={motion.button}
        initial={false}
        animate={isOpen ? "open" : "closed"}
        size="md"
        variant="ghost"
        p={0}
        w="44px"
        h="44px"
        rounded="full"
        border="1px solid"
        borderColor="rgba(18, 29, 41, 0.14)"
        bg="rgba(255, 255, 255, 0.74)"
        color="canvas.900"
        boxShadow="0 10px 24px rgba(18, 29, 41, 0.08)"
        onClick={isOpen ? onClose : onOpen}
      >
        <Box w={6} h={6} pos="relative">
          <Box
            as={motion.span}
            variants={{
              open: {
                top: "0.6875rem",
                transform: "rotate(45deg)",
              },
            }}
            pos="absolute"
            w="1.125rem"
            h="0.125rem"
            top="0.4375rem"
            left="0.1875rem"
            rounded="full"
            bg="currentcolor"
            transition="all .12s"
          />
          <Box
            as={motion.span}
            variants={{
              open: {
                bottom: "0.6875rem",
                transform: "rotate(-45deg)",
              },
            }}
            pos="absolute"
            w="1.125rem"
            h="0.125rem"
            bottom="0.4375rem"
            left="0.1875rem"
            rounded="full"
            bg="currentcolor"
            transition="all .12s"
          />
        </Box>
      </Button>
      <Drawer
        placement="right"
        isOpen={isOpen}
        onClose={onClose}
      >
        <DrawerOverlay bg="rgba(18, 29, 41, 0.28)" backdropFilter="blur(10px)" />
        <DrawerContent maxW="340px">
          <DrawerHeader px={5} pt={5}>
            <DrawerCloseButton size="lg" top={4} right={4} color="canvas.900" />
            <VStack align="stretch" spacing={2}>
              <BrandLockup size="sm" />
              <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.28em" color="rgba(18, 29, 41, 0.52)">
                {t("Play")} · {t("Category")}
              </Text>
            </VStack>
          </DrawerHeader>
          <DrawerBody px={5} pb={8}>
            <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.28em" color="rgba(18, 29, 41, 0.52)">
              {t("Explore")}
            </Text>
            <SimpleGrid columns={1} gap={3} my={4}>
              {primaryLinks.map((link) => (
                <Button
                  key={link.label}
                  justifyContent="space-between"
                  variant="ghost"
                  rounded="2xl"
                  h="56px"
                  px={4}
                  border="1px solid"
                  borderColor="rgba(18, 29, 41, 0.12)"
                  bg="rgba(255, 255, 255, 0.66)"
                  color="canvas.900"
                  boxShadow="0 10px 24px rgba(18, 29, 41, 0.06)"
                  onClick={() => {
                    handleNavigate(link.href);
                  }}
                >
                  <Text color="inherit" fontWeight={600}>
                    {link.label}
                  </Text>
                  <Box w={2} h={2} rounded="full" bg="brand.400" />
                </Button>
              ))}
            </SimpleGrid>
            <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.28em" color="rgba(18, 29, 41, 0.52)">
              {t("Category")}
            </Text>
            <VStack gap={3} align="stretch" my={4}>
              {categories.map(({ id, name, alias }) => {
                const theme = getCategoryTheme(alias);
                const active = activeCategory === alias;

                return (
                  <Button
                    key={id}
                    justifyContent="space-between"
                    variant="ghost"
                    rounded="2xl"
                    h="60px"
                    px={4}
                    border="1px solid"
                    borderColor={active ? theme.border : "rgba(18, 29, 41, 0.12)"}
                    bg={active ? theme.accentSoft : "rgba(255, 255, 255, 0.66)"}
                    color="canvas.900"
                    boxShadow={active ? `0 0 0 1px ${theme.accent} inset` : "0 10px 24px rgba(18, 29, 41, 0.06)"}
                    _hover={{
                      bg: theme.accentSoft,
                      color: "canvas.900",
                    }}
                    onClick={() => {
                      handleNavigate(getTargetHref(locale, `/category/${alias}`, channel));
                    }}
                  >
                    <Text color="inherit" fontWeight={active ? 700 : 600}>
                      {name}
                    </Text>
                    <HStack spacing={2}>
                      <Box
                        w={2}
                        h={2}
                        rounded="full"
                        bg={theme.accent}
                        boxShadow={`0 0 14px ${theme.glow}`}
                      />
                    </HStack>
                  </Button>
                );
              })}
            </VStack>
            <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.28em" color="rgba(18, 29, 41, 0.52)">
              {t("Locales")}
            </Text>
            <VStack gap={3} align="stretch" my={4}>
              {LOCALE_OPTIONS.map(({ value, label }) => (
                <Button
                  key={value}
                  justifyContent="start"
                  variant="ghost"
                  rounded="2xl"
                  h="52px"
                  px={4}
                  border="1px solid"
                  borderColor={value === locale ? "brand.400" : "rgba(18, 29, 41, 0.12)"}
                  bg={value === locale ? "rgba(111, 151, 173, 0.12)" : "rgba(255, 255, 255, 0.66)"}
                  color="canvas.900"
                  fontWeight={value === locale ? 700 : 500}
                  cursor={value === locale ? "default" : "pointer"}
                  _hover={{
                    bg: value === locale ? "rgba(111, 151, 173, 0.12)" : "rgba(18, 29, 41, 0.05)",
                  }}
                  onClick={() => {
                    if (value !== locale) {
                      onChange(value);
                    }
                  }}
                >
                  {label}
                </Button>
              ))}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default SideNav;
