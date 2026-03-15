import {
  Box,
  Link,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { getTranslations } from "next-intl/server";
import { ReactNode } from "react";

import { Locale } from "@/i18n/routing";
import { getBrandContext } from "@/utils/brand";

export default async function Info({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Info" });
  const { brandName } = getBrandContext();

  const renderLink = (_text: string | ReactNode) => (
    <Link
      fontSize="inherit"
      href="/"
      color="brand.300"
      fontWeight={700}
      textDecoration="underline"
      textUnderlineOffset="4px"
    >
      {brandName}
    </Link>
  );

  const sections = [
    {
      key: "section1",
      kicker: t("section1.kicker"),
      title: t.rich("section1.title", {
        hostname: brandName,
        brandName,
        tagname: renderLink,
      }),
      body: t.rich("section1.body", {
        brandName,
        hostname: brandName,
        tagname: renderLink,
      }),
    },
    {
      key: "section2",
      kicker: t("section2.kicker"),
      title: t.rich("section2.title", {
        hostname: brandName,
        tagname: renderLink,
      }),
      body: t.rich("section2.body", {
        hostname: brandName,
        tagname: renderLink,
      }),
    },
    {
      key: "section3",
      kicker: t("section3.kicker"),
      title: t.rich("section3.title", {
        hostname: brandName,
        tagname: renderLink,
      }),
      body: t.rich("section3.body", {
        hostname: brandName,
        tagname: renderLink,
      }),
    },
  ];

  return (
    <Box py={{ base: 2, md: 4, lg: 5 }}>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={{ base: 4, lg: 5 }}>
        {sections.map((section) => (
          <Box
            key={section.key}
            rounded="28px"
            border="1px solid"
            borderColor="rgba(18, 29, 41, 0.08)"
            bg="rgba(255, 252, 247, 0.82)"
            p={{ base: 4, md: 5 }}
            boxShadow="0 18px 44px rgba(19, 29, 39, 0.07)"
          >
            <Stack spacing={3}>
              <Text
                fontSize="10px"
                fontWeight={700}
                textTransform="uppercase"
                letterSpacing="0.28em"
                color="brand.500"
              >
                {section.kicker}
              </Text>
              <Box
                color="canvas.900"
                fontWeight={700}
                fontSize={{ base: "lg", md: "xl" }}
                lineHeight={1.2}
              >
                {section.title}
              </Box>
              <Text fontSize="sm" lineHeight={1.9} color="rgba(18, 29, 41, 0.72)">
                {section.body}
              </Text>
            </Stack>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}
