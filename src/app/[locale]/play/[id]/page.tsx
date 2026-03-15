import { getTranslations } from "next-intl/server";
import { Box, Button, Container, Heading, Stack, Text } from "@chakra-ui/react";

import { Locale } from "@/i18n/routing";
import { getGameDetail, getRouteManifest, getStaticLocales } from "@/actions";
import BrandLockup from "@/components/brand-lockup";
import { getTargetHref } from "@/utils";

interface Props {
  params: {
    locale: Locale;
    id: string;
  };
  searchParams: Record<string, string>;
}

export async function generateStaticParams() {
  const locales = getStaticLocales();
  const params = await Promise.all(
    locales.map(async (locale) => {
      const routes = await getRouteManifest(locale);

      return routes.playIds.map((id) => ({
        locale,
        id,
      }));
    })
  );

  return params.flat();
}

export default async function Page({
  params: { id, locale },
}: Props) {
  const t = await getTranslations({ locale, namespace: "PlayPage" });
  const { gameUrl } = await getGameDetail(locale, id);

  return (
    <main>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace(${JSON.stringify(gameUrl)});`,
        }}
      />
      <Container maxW="container.md" px={{ base: 4, md: 6 }} py={{ base: 16, md: 24 }}>
        <Box
          rounded={{ base: "28px", md: "36px" }}
          border="1px solid"
          borderColor="rgba(18, 29, 41, 0.08)"
          bg="rgba(255, 252, 247, 0.84)"
          p={{ base: 5, md: 8 }}
          boxShadow="0 24px 64px rgba(19, 29, 39, 0.08)"
        >
          <Stack spacing={5}>
            <BrandLockup />
            <Text
              fontSize="10px"
              fontWeight={700}
              textTransform="uppercase"
              letterSpacing="0.28em"
              color="brand.600"
            >
              {t("eyebrow")}
            </Text>
            <Heading fontSize={{ base: "3xl", md: "5xl" }} lineHeight={0.96} color="canvas.900">
              {t("title")}
            </Heading>
            <Text color="rgba(18, 29, 41, 0.7)" lineHeight={1.9}>
              {t("summary")}
            </Text>
            <Stack direction={{ base: "column", sm: "row" }} spacing={3}>
              <Button
                as="a"
                href={gameUrl}
                rel="noopener noreferrer"
                bg="canvas.900"
                color="rgba(250, 244, 235, 0.98)"
                _hover={{ bg: "brand.700" }}
              >
                {t("continue")}
              </Button>
              <Button
                as="a"
                href={getTargetHref(locale, "/")}
                variant="outline"
                borderColor="rgba(18, 29, 41, 0.14)"
                bg="rgba(255, 255, 255, 0.72)"
                color="canvas.900"
                _hover={{ bg: "rgba(18, 29, 41, 0.05)" }}
              >
                {t("backHome")}
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Container>
    </main>
  );
}
