import dynamic from "next/dynamic";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import {
  Box,
  Button,
  Container,
  Flex,
  Grid,
  GridItem,
  Heading,
  HStack,
  Link as ChakraLink,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";

import { getCategories, getGameDetail, getHomeData } from "@/actions";
import Footer from "@/components/footer";
import GameItem from "@/components/game-item";
import GameList from "@/components/game-list";
import Header from "@/components/header";
import Info from "@/components/info";
import SectionShell from "@/components/section-shell";
import { ADSENSE_CLIENT, ADSENSE_SLOTS, LOCALE_OPTIONS, getCategoryTheme } from "@/configs";
import { Locale } from "@/i18n/routing";
import { getTargetHref, getTargetHrefWithHash, splitGames } from "@/utils";
import { getBrandContext } from "@/utils/brand";

const ElTemplate = dynamic(() => import("@/components/el-temlplate"), { ssr: false });

interface Props {
  params: {
    locale: Locale;
  };
}

export default async function Page({
  params: { locale },
}: Props) {
  const commonT = await getTranslations({ locale, namespace: "Common" });
  const pageT = await getTranslations({ locale, namespace: "HomePage" });
  const storyT = await getTranslations({ locale, namespace: "CategoryStories" });
  const { brandName, brandWordmark } = getBrandContext();
  const [categories, homeData] = await Promise.all([
    getCategories(locale),
    getHomeData(locale),
  ]);
  const heroGames = await Promise.all(
    homeData.heroGameIds.map((id) => getGameDetail(locale, id))
  );

  const featuredSections = homeData.featuredCategories.flatMap((section) => {
    const category = categories.find((item) => item.alias === section.alias);

    if (!category || section.items.length === 0) {
      return [];
    }

    return [{ category, items: section.items }];
  });

  const getCategoryStory = (alias: string, categoryName: string) => {
    const hasStory = storyT.has(`${alias}.kicker`) && storyT.has(`${alias}.summary`);

    return {
      kicker: hasStory ? storyT(`${alias}.kicker`) : storyT("fallbackKicker"),
      summary: hasStory
        ? storyT(`${alias}.summary`)
        : storyT("fallbackSummary", { category: categoryName }),
    };
  };

  const teaserSections = [
    {
      id: "new-games",
      accent: "#6D9AAE",
      title: pageT("newTeaserTitle"),
      description: pageT("newTeaserDescription"),
      items: homeData.newGameCards.slice(0, 3),
      href: getTargetHrefWithHash(locale, "/", "new-games"),
      cta: pageT("primaryCta"),
    },
    {
      id: "top-games",
      accent: "#B86454",
      title: pageT("topTeaserTitle"),
      description: pageT("topTeaserDescription"),
      items: homeData.topGameCards.slice(0, 3),
      href: getTargetHrefWithHash(locale, "/", "top-games"),
      cta: pageT("secondaryCta"),
    },
  ];

  const quickStats = [
    { label: pageT("statsRoutesLabel"), value: categories.length },
    { label: pageT("statsLanguagesLabel"), value: LOCALE_OPTIONS.length },
    { label: pageT("statsInstantLabel"), value: "24/7" },
  ];

  return (
    <>
      <Suspense fallback={null}>
        <Header categories={categories} />
      </Suspense>
      <Container maxWidth="container.xl" px={{ base: 4, md: 6 }} py={{ base: 5, md: 7, lg: 8 }}>
        <Stack spacing={{ base: 5, md: 6, lg: 7 }}>
          <Box
            position="relative"
            overflow="hidden"
            rounded={{ base: "32px", md: "40px" }}
            border="1px solid"
            borderColor="rgba(18, 29, 41, 0.08)"
            bg="rgba(255, 252, 247, 0.84)"
            px={{ base: 5, md: 7, lg: 9 }}
            py={{ base: 5, md: 7, lg: 9 }}
            boxShadow="0 24px 64px rgba(19, 29, 39, 0.08)"
          >
            <Box
              position="absolute"
              top="-80px"
              right="-40px"
              w="220px"
              h="220px"
              rounded="full"
              bg="rgba(111, 151, 173, 0.16)"
              filter="blur(90px)"
            />
            <Box
              position="absolute"
              bottom="-120px"
              left="-20px"
              w="220px"
              h="220px"
              rounded="full"
              bg="rgba(194, 138, 88, 0.14)"
              filter="blur(110px)"
            />
            <SimpleGrid columns={{ base: 1, lg: 12 }} gap={{ base: 6, lg: 8 }} position="relative" zIndex={1}>
              <Stack spacing={{ base: 5, md: 6 }} gridColumn={{ lg: "span 7" }}>
                <Stack spacing={3}>
                  <Text
                    fontSize="10px"
                    fontWeight={700}
                    textTransform="uppercase"
                    letterSpacing="0.28em"
                    color="brand.600"
                  >
                    {pageT("eyebrow")}
                  </Text>
                  <Text
                    fontSize={{ base: "lg", md: "xl" }}
                    fontFamily="heading"
                    color="brand.700"
                  >
                    {brandWordmark}
                  </Text>
                  <Heading
                    as="h1"
                    fontSize={{ base: "4xl", md: "6xl", lg: "7xl" }}
                    lineHeight={0.94}
                    letterSpacing="-0.02em"
                    color="canvas.900"
                    maxW="11ch"
                  >
                    {pageT("title")}
                  </Heading>
                  <Text maxW="2xl" color="rgba(18, 29, 41, 0.72)" lineHeight={1.9}>
                    {pageT("summary", { brandName })}
                  </Text>
                </Stack>

                <HStack spacing={3} flexWrap="wrap">
                  <Button
                    as="a"
                    href={getTargetHrefWithHash(locale, "/", "new-games")}
                    bg="canvas.900"
                    color="rgba(250, 244, 235, 0.98)"
                    _hover={{ bg: "brand.700", transform: "translateY(-2px)" }}
                  >
                    {pageT("primaryCta")}
                  </Button>
                  <Button
                    as="a"
                    href={getTargetHrefWithHash(locale, "/", "top-games")}
                    variant="outline"
                    borderColor="rgba(18, 29, 41, 0.14)"
                    color="canvas.900"
                    bg="rgba(255, 255, 255, 0.68)"
                    _hover={{ bg: "rgba(18, 29, 41, 0.05)", borderColor: "rgba(18, 29, 41, 0.2)" }}
                  >
                    {pageT("secondaryCta")}
                  </Button>
                </HStack>

                <SimpleGrid columns={{ base: 1, sm: 3 }} gap={3}>
                  {quickStats.map((stat) => (
                    <Box
                      key={stat.label}
                      rounded="24px"
                      border="1px solid"
                      borderColor="rgba(18, 29, 41, 0.08)"
                      bg="rgba(255, 255, 255, 0.66)"
                      px={4}
                      py={4}
                    >
                      <Text fontSize={{ base: "2xl", md: "3xl" }} fontWeight={700} color="canvas.900">
                        {stat.value}
                      </Text>
                      <Text
                        mt={1}
                        fontSize="10px"
                        textTransform="uppercase"
                        letterSpacing="0.24em"
                        color="rgba(18, 29, 41, 0.54)"
                      >
                        {stat.label}
                      </Text>
                    </Box>
                  ))}
                </SimpleGrid>
              </Stack>

              <Grid
                gridColumn={{ lg: "span 5" }}
                templateColumns="repeat(2, minmax(0, 1fr))"
                gap={4}
                alignSelf="stretch"
              >
                {heroGames[0] ? (
                  <GridItem colSpan={2}>
                    <GameItem
                      data={heroGames[0]}
                      locale={locale}
                      variant="featured"
                      accent="#6D9AAE"
                    />
                  </GridItem>
                ) : null}
                {heroGames[1] ? (
                  <GridItem>
                    <GameItem
                      data={heroGames[1]}
                      locale={locale}
                      accent="#87986D"
                    />
                  </GridItem>
                ) : null}
                {heroGames[2] ? (
                  <GridItem>
                    <GameItem
                      data={heroGames[2]}
                      locale={locale}
                      accent="#C28A58"
                    />
                  </GridItem>
                ) : null}
              </Grid>
            </SimpleGrid>
          </Box>

          <Box
            rounded={{ base: "28px", md: "32px" }}
            border="1px solid"
            borderColor="rgba(18, 29, 41, 0.08)"
            bg="rgba(255, 252, 247, 0.82)"
            px={{ base: 4, md: 5 }}
            py={{ base: 4, md: 5 }}
            boxShadow="0 18px 52px rgba(19, 29, 39, 0.06)"
          >
            <Flex
              justify="space-between"
              align={{ base: "flex-start", md: "center" }}
              direction={{ base: "column", md: "row" }}
              gap={3}
              mb={3}
            >
              <Text
                fontSize="10px"
                fontWeight={700}
                textTransform="uppercase"
                letterSpacing="0.28em"
                color="brand.600"
              >
                {commonT("Sponsored")}
              </Text>
              <Text fontSize="sm" color="rgba(18, 29, 41, 0.62)" maxW="2xl">
                {pageT("adCaption")}
              </Text>
            </Flex>
            <Box
              rounded="24px"
              border="1px solid"
              borderColor="rgba(18, 29, 41, 0.06)"
              bg="rgba(18, 29, 41, 0.04)"
              px={{ base: 3, md: 4 }}
              py={{ base: 2, md: 3 }}
            >
              <ElTemplate
                id="topworldspots-home-banner"
                className="adsbygoogle"
                data-ad-client={ADSENSE_CLIENT}
                data-ad-slot={ADSENSE_SLOTS.homeBanner}
                data-ad-format="auto"
                data-full-width-responsive="true"
                style={{ display: "block" }}
              />
            </Box>
          </Box>

          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 4, md: 5 }}>
            {teaserSections.map((section) => (
              <Box
                key={section.id}
                rounded={{ base: "28px", md: "32px" }}
                border="1px solid"
                borderColor="rgba(18, 29, 41, 0.08)"
                bg="rgba(255, 252, 247, 0.82)"
                px={{ base: 4, md: 5 }}
                py={{ base: 4, md: 5 }}
                boxShadow="0 18px 48px rgba(19, 29, 39, 0.06)"
              >
                <SimpleGrid columns={{ base: 1, sm: 12 }} gap={4} alignItems="center">
                  <Stack spacing={3} gridColumn={{ sm: "span 6" }}>
                    <Text
                      fontSize="10px"
                      fontWeight={700}
                      textTransform="uppercase"
                      letterSpacing="0.26em"
                      color={section.accent}
                    >
                      {commonT("Spotlight")}
                    </Text>
                    <Heading fontSize={{ base: "2xl", md: "3xl" }} color="canvas.900" lineHeight={1}>
                      {section.title}
                    </Heading>
                    <Text color="rgba(18, 29, 41, 0.68)" lineHeight={1.8}>
                      {section.description}
                    </Text>
                    <Box>
                      <Button
                        as="a"
                        href={section.href}
                        bg="canvas.900"
                        color="rgba(250, 244, 235, 0.98)"
                        _hover={{ bg: section.accent, color: "canvas.900" }}
                      >
                        {section.cta}
                      </Button>
                    </Box>
                  </Stack>
                  <SimpleGrid columns={3} gap={3} gridColumn={{ sm: "span 6" }}>
                    {section.items.map((item, index) => (
                      <Box
                        key={item.id}
                        rounded="22px"
                        overflow="hidden"
                        border="1px solid"
                        borderColor="rgba(18, 29, 41, 0.06)"
                        bg={index === 0 ? "rgba(255, 255, 255, 0.74)" : "rgba(18, 29, 41, 0.04)"}
                      >
                        <GameItem
                          data={item}
                          locale={locale}
                          variant={index === 0 ? "featured" : "default"}
                          accent={section.accent}
                        />
                      </Box>
                    ))}
                  </SimpleGrid>
                </SimpleGrid>
              </Box>
            ))}
          </SimpleGrid>

          <SectionShell
            eyebrow={pageT("categoriesEyebrow")}
            title={pageT("categoriesTitle")}
            description={pageT("categoriesDescription")}
            accent="#6F97AD"
          >
            <Box
              as="nav"
              mb={{ base: 4, md: 5 }}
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
              <HStack spacing={3} wrap="nowrap" minW="max-content" pb={1}>
                {categories.map((category) => {
                  const theme = getCategoryTheme(category.alias);

                  return (
                    <ChakraLink
                      key={`rail-${category.id}`}
                      href={getTargetHref(locale, `/category/${category.alias}`)}
                      display="inline-flex"
                      alignItems="center"
                      gap={2}
                      minH="42px"
                      px={4}
                      borderRadius="full"
                      border="1px solid"
                      borderColor={theme.border}
                      bg="rgba(255, 255, 255, 0.72)"
                      color="canvas.900"
                      fontSize="sm"
                      fontWeight={600}
                      lineHeight={1.2}
                      textDecoration="none"
                      whiteSpace="nowrap"
                      boxShadow="0 10px 24px rgba(18, 29, 41, 0.05)"
                      _hover={{
                        textDecoration: "none",
                        bg: theme.accentSoft,
                        borderColor: theme.accent,
                      }}
                    >
                      <Box
                        w="8px"
                        h="8px"
                        rounded="full"
                        bg={theme.accent}
                        flexShrink={0}
                      />
                      <Text as="span">{category.name}</Text>
                    </ChakraLink>
                  );
                })}
              </HStack>
            </Box>
            <SimpleGrid columns={{ base: 1, sm: 2, xl: 5 }} gap={{ base: 4, md: 5 }}>
              {categories.map((category) => {
                const theme = getCategoryTheme(category.alias);
                const story = getCategoryStory(category.alias, category.name);
                const isEmpty = category.count === 0;

                return (
                  <Box
                    key={category.id}
                    rounded="28px"
                    border="1px solid"
                    borderColor={theme.border}
                    bg="linear-gradient(180deg, rgba(255,255,255,0.8), rgba(246,240,230,0.9))"
                    p={4}
                    boxShadow="0 16px 36px rgba(19, 29, 39, 0.06)"
                  >
                    <Stack spacing={3.5}>
                      <Flex justify="space-between" align="center">
                        <Text
                          fontSize="10px"
                          fontWeight={700}
                          textTransform="uppercase"
                          letterSpacing="0.22em"
                          color={theme.accent}
                        >
                          {story.kicker}
                        </Text>
                        <Text fontSize="sm" color="rgba(18, 29, 41, 0.56)">
                          {category.count}
                        </Text>
                      </Flex>
                      <Heading fontSize="2xl" color="canvas.900">
                        {category.name}
                      </Heading>
                      <Text color="rgba(18, 29, 41, 0.68)" lineHeight={1.8} minH="86px">
                        {isEmpty
                          ? pageT("categoryFallback", { category: category.name })
                          : story.summary}
                      </Text>
                      <Button
                        as="a"
                        href={getTargetHref(locale, `/category/${category.alias}`)}
                        variant="outline"
                        borderColor={theme.border}
                        bg={theme.accentSoft}
                        color="canvas.900"
                        _hover={{ bg: theme.accentSoft, borderColor: theme.accent }}
                      >
                        {commonT("BrowseCategory", { category: category.name })}
                      </Button>
                    </Stack>
                  </Box>
                );
              })}
            </SimpleGrid>
          </SectionShell>

          <SectionShell
            id="new-games"
            eyebrow={pageT("newSectionEyebrow")}
            title={commonT("Games", { category: commonT("New") })}
            description={pageT("newGridDescription")}
            accent="#6D9AAE"
          >
            <SimpleGrid columns={{ base: 1, md: 3 }} gap={{ base: 3, md: 4, lg: 5 }}>
              {splitGames(homeData.newGameCards).map((sliceGames, sliceIndex) => {
                const spans = [0, 3, 1];

                return (
                  <GameList
                    key={`new-${sliceIndex}`}
                    data={sliceGames}
                    locale={locale}
                    spanIndex={spans[sliceIndex]}
                    accent="#6D9AAE"
                  />
                );
              })}
            </SimpleGrid>
          </SectionShell>

          <SectionShell
            id="top-games"
            eyebrow={pageT("topSectionEyebrow")}
            title={commonT("Games", { category: commonT("Top") })}
            description={pageT("topGridDescription")}
            accent="#B86454"
          >
            <SimpleGrid columns={{ base: 1, md: 3 }} gap={{ base: 3, md: 4, lg: 5 }}>
              {splitGames(homeData.topGameCards).map((sliceGames, sliceIndex) => {
                const spans = [0, 3, 1];

                return (
                  <GameList
                    key={`top-${sliceIndex}`}
                    data={sliceGames}
                    locale={locale}
                    spanIndex={spans[sliceIndex]}
                    accent="#B86454"
                  />
                );
              })}
            </SimpleGrid>
          </SectionShell>

          <SectionShell
            eyebrow={commonT("Spotlight")}
            title={pageT("featuredRoutesTitle")}
            description={pageT("featuredRoutesDescription")}
            accent="#52798F"
          >
            <Stack spacing={{ base: 5, md: 6 }}>
              {featuredSections.map((section, categoryIndex) => {
                const theme = getCategoryTheme(section.category.alias);
                const story = getCategoryStory(section.category.alias, section.category.name);
                let spans = [0, 1, 3];

                if (categoryIndex % 2) {
                  spans = [1, 3, 4];
                }

                return (
                  <Box
                    key={section.category.alias}
                    rounded="28px"
                    border="1px solid"
                    borderColor={theme.border}
                    bg="rgba(255, 255, 255, 0.58)"
                    p={{ base: 4, md: 5 }}
                  >
                    <Stack spacing={{ base: 4, md: 5 }}>
                      <Flex
                        justify="space-between"
                        align={{ base: "flex-start", md: "center" }}
                        direction={{ base: "column", md: "row" }}
                        gap={3}
                      >
                        <Stack spacing={2}>
                          <Text
                            fontSize="10px"
                            fontWeight={700}
                            textTransform="uppercase"
                            letterSpacing="0.24em"
                            color={theme.accent}
                          >
                            {story.kicker}
                          </Text>
                          <Heading fontSize={{ base: "2xl", md: "3xl" }} color="canvas.900">
                            {commonT("Games", { category: section.category.name })}
                          </Heading>
                          <Text color="rgba(18, 29, 41, 0.68)" lineHeight={1.8}>
                            {story.summary}
                          </Text>
                        </Stack>
                        <Button
                          as="a"
                          href={getTargetHref(locale, `/category/${section.category.alias}`)}
                          variant="outline"
                          borderColor={theme.border}
                          bg={theme.accentSoft}
                          color="canvas.900"
                          _hover={{ bg: theme.accentSoft, borderColor: theme.accent }}
                        >
                          {commonT("More")}
                        </Button>
                      </Flex>
                      <SimpleGrid columns={{ base: 1, md: 3 }} gap={{ base: 3, md: 4, lg: 5 }}>
                        {splitGames(section.items.slice(0, 18)).map((sliceGames, sliceIndex) => (
                          <GameList
                            key={`${section.category.alias}-${sliceIndex}`}
                            data={sliceGames}
                            locale={locale}
                            spanIndex={spans[sliceIndex] ?? 0}
                            accent={theme.accent}
                          />
                        ))}
                      </SimpleGrid>
                    </Stack>
                  </Box>
                );
              })}
            </Stack>
          </SectionShell>

          <Info locale={locale} />
        </Stack>
      </Container>
      <Footer locale={locale} />
    </>
  );
}
