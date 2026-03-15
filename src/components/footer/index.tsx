import dayjs from "dayjs";
import { getTranslations } from "next-intl/server";

import { Box, Container, Flex, Link as ChakraLink, Stack, Text } from "@chakra-ui/react";

import { Locale } from "@/i18n/routing";
import { getPathname } from "@/i18n/routing";
import { getBrandContext } from "@/utils/brand";

export default async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Common" });
  const { brandDomain, brandEmail, brandName, brandTagline } = getBrandContext();
  const privacyHref = getPathname({ locale, href: "/privacy-policy" });

  return (
    <Box
      as="footer"
      w="full"
      pt={{ base: 4, md: 6 }}
      pb={{ base: 8, md: 10 }}
    >
      <Container maxW="container.xl" px={{ base: 4, md: 6 }}>
        <Flex
          rounded="32px"
          border="1px solid rgba(255, 255, 255, 0.06)"
          bg="linear-gradient(145deg, rgba(12, 24, 34, 0.98), rgba(22, 37, 50, 0.94))"
          px={{ base: 5, md: 8 }}
          py={{ base: 5, md: 6 }}
          align={{ base: "flex-start", md: "center" }}
          justify="space-between"
          direction={{ base: "column", md: "row" }}
          gap={4}
          boxShadow="0 24px 60px rgba(19, 29, 39, 0.18)"
        >
          <Stack spacing={2} align={{ base: "flex-start", md: "flex-start" }}>
            <Text
              fontSize="10px"
              textTransform="uppercase"
              letterSpacing="0.28em"
              color="rgba(233, 219, 195, 0.7)"
            >
              {brandDomain}
            </Text>
            <Text color="rgba(250, 244, 235, 0.96)" fontWeight={700} fontSize={{ base: "xl", md: "2xl" }} fontFamily="heading">
              {brandName}
            </Text>
            <Text maxW="lg" color="rgba(233, 225, 210, 0.74)" lineHeight={1.7}>
              {brandTagline}
            </Text>
            <Flex
              direction={{ base: "column", sm: "row" }}
              align={{ base: "flex-start", sm: "center" }}
              gap={{ base: 1.5, sm: 3 }}
            >
              <ChakraLink
                href={privacyHref}
                color="rgba(250, 244, 235, 0.92)"
                fontSize="sm"
                fontWeight={600}
                textDecoration="underline"
                textUnderlineOffset="4px"
              >
                {t("PrivacyPolicy")}
              </ChakraLink>
              <ChakraLink
                href={`mailto:${brandEmail}`}
                color="rgba(233, 225, 210, 0.74)"
                fontSize="sm"
                _hover={{ color: "rgba(250, 244, 235, 0.96)" }}
              >
                {brandEmail}
              </ChakraLink>
            </Flex>
          </Stack>
          <Text textAlign={{ base: "left", md: "right" }} color="rgba(233, 225, 210, 0.7)">
            © {dayjs().format("YYYY")} {brandName}. {brandTagline}.
          </Text>
        </Flex>
      </Container>
    </Box>
  );
}
