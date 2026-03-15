import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Box, Button, Container, Flex, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";

import CategoryPagination from "@/components/category-pagination";
import Footer from "@/components/footer";
import GameItem from "@/components/game-item";
import GameList from "@/components/game-list";
import Header from "@/components/header";
import Info from "@/components/info";
import SectionShell from "@/components/section-shell";
import { getCategoryTheme } from "@/configs";
import { Locale } from "@/i18n/routing";
import { CategoryPageRecord, CategoryRecord } from "@/services/data";
import { getTargetHref, splitGames } from "@/utils";

interface CategoryPageViewProps {
  categories: CategoryRecord[];
  locale: Locale;
  pageData: CategoryPageRecord;
}

export default async function CategoryPageView({
  categories,
  locale,
  pageData,
}: CategoryPageViewProps) {
  const commonT = await getTranslations({ locale, namespace: "Common" });
  const storyT = await getTranslations({ locale, namespace: "CategoryStories" });
  const theme = getCategoryTheme(pageData.category.alias);
  const hasStory = storyT.has(`${pageData.category.alias}.kicker`) && storyT.has(`${pageData.category.alias}.summary`);
  const story = {
    kicker: hasStory ? storyT(`${pageData.category.alias}.kicker`) : storyT("fallbackKicker"),
    summary: hasStory
      ? storyT(`${pageData.category.alias}.summary`)
      : storyT("fallbackSummary", { category: pageData.category.name }),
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
            px={{ base: 5, md: 7, lg: 9 }}
            py={{ base: 5, md: 7, lg: 8 }}
            boxShadow={`0 20px 60px ${theme.glow}`}
          >
            <Box
              position="absolute"
              top="-60px"
              right="-30px"
              w="220px"
              h="220px"
              rounded="full"
              bg={theme.accent}
              filter="blur(86px)"
              opacity={0.14}
            />
            <Stack spacing={4} position="relative" zIndex={1} maxW="4xl">
              <Text
                fontSize="10px"
                fontWeight={700}
                textTransform="uppercase"
                letterSpacing="0.28em"
                color={theme.accent}
              >
                {story.kicker}
              </Text>
              <Heading
                as="h1"
                fontSize={{ base: "4xl", md: "6xl" }}
                lineHeight={0.96}
                color={theme.text}
                maxW="10ch"
              >
                {pageData.category.name}
              </Heading>
              <Text color={theme.muted} lineHeight={1.9} maxW="3xl">
                {story.summary}
              </Text>
              <Flex gap={3} flexWrap="wrap" align="center">
                <Box
                  px={4}
                  py={2}
                  rounded="full"
                  bg="rgba(255, 255, 255, 0.58)"
                  border="1px solid"
                  borderColor={theme.border}
                  color={theme.text}
                  fontWeight={700}
                >
                  {pageData.totalItems}
                </Box>
                <Text color={theme.muted}>{commonT("Games", { category: pageData.category.name })}</Text>
                <Text color={theme.muted}>/</Text>
                <Text color={theme.muted}>
                  {commonT("PageOf", { page: pageData.page, total: pageData.totalPages })}
                </Text>
              </Flex>
              <Box>
                <Button
                  as="a"
                  href={getTargetHref(locale, "/")}
                  variant="outline"
                  borderColor={theme.border}
                  bg={theme.accentSoft}
                  color={theme.text}
                  _hover={{ bg: theme.accentSoft, borderColor: theme.accent }}
                >
                  {commonT("Home")}
                </Button>
              </Box>
            </Stack>
          </Box>

          <SectionShell
            eyebrow={story.kicker}
            title={commonT("Games", { category: pageData.category.name })}
            accent={theme.accent}
            description={story.summary}
            action={(
              <CategoryPagination
                alias={pageData.category.alias}
                currentPage={pageData.page}
                totalPages={pageData.totalPages}
                locale={locale}
              />
            )}
          >
            <Stack spacing={{ base: 5, md: 6 }}>
              <SimpleGrid columns={{ base: 1, md: 3 }} gap={{ base: 3, md: 4, lg: 5 }}>
                {splitGames(pageData.items.slice(0, 18)).map((sliceGames, sliceIndex) => {
                  const spans = [0, 1, 3];

                  return (
                    <GameList
                      key={`${pageData.category.alias}-${pageData.page}-${sliceIndex}`}
                      data={sliceGames}
                      locale={locale}
                      spanIndex={spans[sliceIndex] ?? 0}
                      accent={theme.accent}
                    />
                  );
                })}
              </SimpleGrid>

              <SimpleGrid
                gap={{ base: 3, md: 4, lg: 5 }}
                columns={{ base: 2, sm: 3, md: 4, lg: 5, xl: 6 }}
              >
                {pageData.items.slice(18).map((item) => (
                  <GameItem
                    key={item.id}
                    data={item}
                    locale={locale}
                    accent={theme.accent}
                  />
                ))}
              </SimpleGrid>

              <CategoryPagination
                alias={pageData.category.alias}
                currentPage={pageData.page}
                totalPages={pageData.totalPages}
                locale={locale}
              />
            </Stack>
          </SectionShell>

          <Info locale={locale} />
        </Stack>
      </Container>
      <Footer locale={locale} />
    </>
  );
}
