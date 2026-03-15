import dynamic from "next/dynamic";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import {
  Box,
  Button,
  Container,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Tag,
  Text,
} from "@chakra-ui/react";

import {
  getCategories,
  getCategoryPage,
  getGameDetail,
  getRouteManifest,
  getStaticLocales,
} from "@/actions";
import Footer from "@/components/footer";
import GameItem from "@/components/game-item";
import Header from "@/components/header";
import Info from "@/components/info";
import SectionShell from "@/components/section-shell";
import { ADSENSE_CLIENT, ADSENSE_SLOTS, getCategoryTheme } from "@/configs";
import { Locale } from "@/i18n/routing";
import { getTargetHref, sanitizeGameDescription } from "@/utils";

const ElTemplate = dynamic(() => import("@/components/el-temlplate"), { ssr: false });

interface Props {
  params: {
    locale: Locale;
    slug: string;
  };
}

export async function generateStaticParams() {
  const locales = getStaticLocales();
  const params = await Promise.all(
    locales.map(async (locale) => {
      const routes = await getRouteManifest(locale);

      return routes.detailIds.map((id) => ({
        locale,
        slug: id,
      }));
    })
  );

  return params.flat();
}

const getLeadDescription = (description: string) => {
  if (description.length <= 200) {
    return description;
  }

  return `${description.slice(0, 197).trimEnd()}...`;
};

export default async function Page({
  params: { locale, slug },
}: Props) {
  const commonT = await getTranslations({ locale, namespace: "Common" });
  const pageT = await getTranslations({ locale, namespace: "DetailPage" });
  const storyT = await getTranslations({ locale, namespace: "CategoryStories" });
  const [categories, game] = await Promise.all([
    getCategories(locale),
    getGameDetail(locale, slug),
  ]);

  const category = categories.find((item) => item.id === game.categoryId);
  if (!category) {
    return null;
  }

  const theme = getCategoryTheme(category.alias);
  const description = sanitizeGameDescription(game.description);
  const leadDescription = getLeadDescription(description);
  const recommendationPage = await getCategoryPage(locale, category.alias, 1);
  const typeGames = (recommendationPage?.items ?? [])
    .filter((item) => item.id !== slug)
    .slice(0, 18);
  const hasStory = storyT.has(`${category.alias}.kicker`) && storyT.has(`${category.alias}.summary`);
  const story = {
    kicker: hasStory ? storyT(`${category.alias}.kicker`) : storyT("fallbackKicker"),
    summary: hasStory
      ? storyT(`${category.alias}.summary`)
      : storyT("fallbackSummary", { category: category.name }),
  };

  return (
    <>
      <Suspense fallback={null}>
        <Header categories={categories} />
      </Suspense>
      <Container maxWidth="container.xl" px={{ base: 4, md: 6 }} py={{ base: 5, md: 7, lg: 8 }}>
        <Stack spacing={{ base: 5, md: 6 }}>
          <Box
            position="relative"
            overflow="hidden"
            rounded={{ base: "32px", md: "40px" }}
            border="1px solid"
            borderColor={theme.border}
            bg={theme.hero}
            boxShadow={`0 20px 60px ${theme.glow}`}
          >
            <Box
              position="absolute"
              inset={0}
              bgImage={`linear-gradient(135deg, rgba(248, 243, 233, 0.12), rgba(248, 243, 233, 0.02)), url(${game.image})`}
              bgSize="cover"
              bgPosition="center"
              opacity={0.22}
              filter="saturate(1.02)"
            />
            <SimpleGrid columns={{ base: 1, lg: 12 }} gap={{ base: 0, lg: 8 }} position="relative" zIndex={1}>
              <Box
                gridColumn={{ lg: "span 4" }}
                px={{ base: 5, md: 7 }}
                py={{ base: 5, md: 7, lg: 8 }}
                display="flex"
                justifyContent={{ base: "center", lg: "flex-start" }}
                alignItems="center"
              >
                <Box
                  rounded={{ base: "28px", md: "30px" }}
                  overflow="hidden"
                  border="1px solid"
                  borderColor="rgba(255, 255, 255, 0.08)"
                  boxShadow="0 22px 48px rgba(19, 29, 39, 0.18)"
                  maxW={{ base: "260px", md: "320px", lg: "360px" }}
                  w="full"
                  bg="linear-gradient(180deg, rgba(12, 24, 35, 0.98), rgba(18, 34, 49, 0.96))"
                >
                  <Image
                    alt={game.name}
                    width={640}
                    height={640}
                    src={game.image}
                    priority={false}
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </Box>
              </Box>

              <Stack
                gridColumn={{ lg: "span 8" }}
                spacing={5}
                px={{ base: 5, md: 7 }}
                py={{ base: 5, md: 6, lg: 8 }}
              >
                <Stack spacing={3}>
                  <Text
                    fontSize="10px"
                    fontWeight={700}
                    textTransform="uppercase"
                    letterSpacing="0.28em"
                    color={theme.accent}
                  >
                    {pageT("eyebrow")}
                  </Text>
                  <Heading
                    as="h1"
                    fontSize={{ base: "4xl", md: "5xl", lg: "6xl" }}
                    lineHeight={0.96}
                    color={theme.text}
                    maxW="11ch"
                  >
                    {game.name}
                  </Heading>
                </Stack>

                <HStack spacing={3} flexWrap="wrap" align="center">
                  <Tag
                    px={3}
                    py={1.5}
                    rounded="full"
                    bg="rgba(255, 255, 255, 0.6)"
                    border="1px solid"
                    borderColor={theme.border}
                    color={theme.text}
                    fontSize="xs"
                    fontWeight={700}
                  >
                    {category.name}
                  </Tag>
                  <Tag
                    px={3}
                    py={1.5}
                    rounded="full"
                    bg={theme.accentSoft}
                    border="1px solid"
                    borderColor={theme.border}
                    color={theme.text}
                    fontSize="xs"
                    fontWeight={700}
                  >
                    {pageT("instantPlay")}
                  </Tag>
                </HStack>

                <Text maxW="3xl" lineHeight={1.9} color={theme.muted}>
                  {leadDescription}
                </Text>

                <HStack spacing={3} flexWrap="wrap">
                  <Button
                    bg="canvas.900"
                    color="rgba(250, 244, 235, 0.98)"
                    size="lg"
                    minW={{ base: "100%", sm: "260px" }}
                    rounded="full"
                    as="a"
                    rel="noopener noreferrer"
                    href={getTargetHref(locale, `/play/${slug}`)}
                    _hover={{
                      transform: "translateY(-2px)",
                      bg: "brand.700",
                    }}
                  >
                    {commonT("Play")}
                  </Button>
                  <Button
                    as="a"
                    href={getTargetHref(locale, `/category/${category.alias}`)}
                    variant="outline"
                    borderColor={theme.border}
                    bg="rgba(255, 255, 255, 0.56)"
                    color={theme.text}
                    _hover={{ bg: theme.accentSoft, borderColor: theme.accent }}
                  >
                    {commonT("BrowseCategory", { category: category.name })}
                  </Button>
                </HStack>
              </Stack>
            </SimpleGrid>
          </Box>

          <SectionShell
            eyebrow={pageT("storyEyebrow")}
            title={pageT("storyTitle")}
            accent={theme.accent}
            description={pageT("storyDescription")}
          >
            <SimpleGrid columns={{ base: 1, lg: 12 }} gap={{ base: 4, md: 5 }} mb={{ base: 4, md: 5 }}>
              <Box
                gridColumn={{ lg: "span 7" }}
                rounded="28px"
                border="1px solid"
                borderColor="rgba(18, 29, 41, 0.08)"
                bg="rgba(255, 255, 255, 0.72)"
                p={{ base: 4, md: 5 }}
                id="description"
              >
                <Stack spacing={3.5}>
                  <Text
                    fontSize="10px"
                    fontWeight={700}
                    textTransform="uppercase"
                    letterSpacing="0.24em"
                    color={theme.accent}
                  >
                    {story.kicker}
                  </Text>
                  <Text color="rgba(18, 29, 41, 0.72)" lineHeight={1.95}>
                    {description}
                  </Text>
                </Stack>
              </Box>
              <Box
                gridColumn={{ lg: "span 5" }}
                rounded="28px"
                border="1px solid"
                borderColor="rgba(18, 29, 41, 0.08)"
                bg="rgba(255, 255, 255, 0.72)"
                p={{ base: 4, md: 5 }}
              >
                <Stack spacing={3}>
                  <Text
                    fontSize="10px"
                    fontWeight={700}
                    textTransform="uppercase"
                    letterSpacing="0.24em"
                    color="brand.600"
                  >
                    {commonT("Sponsored")}
                  </Text>
                  <Text color="rgba(18, 29, 41, 0.7)" lineHeight={1.8}>
                    {pageT("recommendDescription")}
                  </Text>
                  <Box
                    rounded="24px"
                    border="1px solid"
                    borderColor="rgba(18, 29, 41, 0.06)"
                    bg="rgba(18, 29, 41, 0.04)"
                    px={{ base: 3, md: 4 }}
                    py={{ base: 2, md: 3 }}
                  >
                    <ElTemplate
                      id={`topworldspots-detail-recommend-${slug}`}
                      className="adsbygoogle"
                      data-ad-client={ADSENSE_CLIENT}
                      data-ad-slot={ADSENSE_SLOTS.detailRecommend}
                      data-ad-format="autorelaxed"
                      style={{ display: "block" }}
                    />
                  </Box>
                </Stack>
              </Box>
            </SimpleGrid>

            <SimpleGrid gap={{ base: 3, md: 4, lg: 5 }} columns={{ base: 2, sm: 3, md: 4, lg: 5, xl: 6 }}>
              {typeGames.map((item) => (
                <GameItem
                  key={item.id}
                  data={item}
                  locale={locale}
                  accent={theme.accent}
                />
              ))}
            </SimpleGrid>
          </SectionShell>

          <Info locale={locale} />
        </Stack>
      </Container>
      <Footer locale={locale} />
    </>
  );
}
