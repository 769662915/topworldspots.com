import { Box, Button, Container, Heading, Stack, Text } from "@chakra-ui/react";

import { Locale } from "@/i18n/routing";
import { getBrandContext } from "@/utils/brand";
import { getTargetHref } from "@/utils";

export default function NotFoundView({
  locale,
  title,
}: {
  locale: Locale;
  title: string;
}) {
  const { brandName } = getBrandContext();

  return (
    <Container maxW="container.lg" px={{ base: 4, md: 6 }} py={{ base: 16, md: 24 }}>
      <Box
        position="relative"
        overflow="hidden"
        rounded={{ base: "28px", md: "36px" }}
        border="1px solid"
        borderColor="rgba(18, 29, 41, 0.08)"
        bg="rgba(255, 252, 247, 0.84)"
        boxShadow="0 24px 64px rgba(19, 29, 39, 0.08)"
        px={{ base: 6, md: 10 }}
        py={{ base: 10, md: 14 }}
      >
        <Box
          position="absolute"
          inset="auto auto -80px -40px"
          w="240px"
          h="240px"
          rounded="full"
          bg="brand.300"
          filter="blur(90px)"
          opacity={0.1}
        />
        <Stack spacing={5} position="relative" zIndex={1}>
          <Text
            fontSize="xs"
            fontWeight={700}
            textTransform="uppercase"
            letterSpacing="0.36em"
            color="brand.600"
          >
            404
          </Text>
          <Heading
            fontSize={{ base: "4xl", md: "6xl" }}
            lineHeight={0.96}
            color="canvas.900"
          >
            {title}
          </Heading>
          <Text maxW="2xl" color="rgba(18, 29, 41, 0.68)">
            {brandName}
          </Text>
          <Box>
            <Button
              as="a"
              href={getTargetHref(locale, "/")}
              bg="canvas.900"
              color="rgba(250, 244, 235, 0.96)"
              _hover={{
                bg: "brand.700",
                transform: "translateY(-2px)",
              }}
            >
              {brandName}
            </Button>
          </Box>
        </Stack>
      </Box>
    </Container>
  );
}
