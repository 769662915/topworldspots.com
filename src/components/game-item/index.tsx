import { Locale } from "@/i18n/routing";
import { GameCardRecord } from "@/services/data";
import { getTargetHref } from "@/utils";
import { AspectRatio, Box, Heading, LinkBox, LinkOverlay, Text } from "@chakra-ui/react";
import Image from "next/image";

const GameItem = ({
  data,
  locale,
  channel,
  variant = "default",
  accent = "#4CF3FF",
}: {
  data: GameCardRecord;
  locale: Locale;
  channel?: string;
  variant?: "default" | "featured";
  accent?: string;
}) => {
  if (!data) {
    return null;
  }

  const featured = variant === "featured";

  return (
    <LinkBox
      role="group"
      h="full"
      rounded={{ base: "24px", md: "28px" }}
      overflow="hidden"
      position="relative"
      border="1px solid"
      borderColor={featured ? `${accent}66` : "rgba(255, 255, 255, 0.12)"}
      bg="linear-gradient(180deg, rgba(12, 24, 35, 0.98), rgba(18, 34, 49, 0.96))"
      boxShadow={featured ? `0 0 0 1px ${accent} inset, 0 20px 40px rgba(19, 29, 39, 0.22)` : "0 16px 36px rgba(19, 29, 39, 0.12)"}
      _hover={{
        transform: "translateY(-4px)",
        borderColor: `${accent}88`,
        boxShadow: `0 0 0 1px ${accent} inset, 0 24px 48px rgba(19, 29, 39, 0.18)`,
      }}
      transition="all .22s ease"
    >
      <AspectRatio ratio={1} bg="canvas.800">
        <Image
          alt={data.name}
          width={420}
          height={420}
          src={data.image}
          priority={false}
          style={{ objectFit: "cover" }}
        />
      </AspectRatio>
      <Box
        position="absolute"
        inset={0}
        bgGradient={
          featured
            ? "linear(to-t, rgba(9, 18, 28, 0.96), rgba(9, 18, 28, 0.16) 44%, transparent)"
            : "linear(to-t, rgba(9, 18, 28, 0.95), rgba(9, 18, 28, 0.08) 52%, transparent)"
        }
      />
      <Box
        position="absolute"
        top={3}
        left={3}
        h="4px"
        w={featured ? "64px" : "34px"}
        rounded="full"
        bg={accent}
        boxShadow={`0 0 12px ${accent}`}
      />
      <LinkOverlay
        href={getTargetHref(locale, `/detail/${data.id}`, channel)}
        display="block"
        h="full"
      >
        <Box position="absolute" left={0} right={0} bottom={0} zIndex={2} px={{ base: 3, md: 4 }} py={{ base: 3, md: 4 }}>
          {featured ? (
            <Text
              mb={1.5}
              fontSize="10px"
              fontWeight={700}
              textTransform="uppercase"
              letterSpacing="0.2em"
              color="rgba(246, 238, 225, 0.72)"
            >
              Spotlight
            </Text>
          ) : null}
          <Heading
            width="full"
            noOfLines={featured ? 2 : 1}
            as="h5"
            lineHeight={featured ? 1.15 : 1.35}
            fontSize={featured ? { base: "sm", md: "lg" } : "sm"}
            color="rgba(250, 244, 235, 0.98)"
            textShadow="0 8px 18px rgba(0, 0, 0, 0.45)"
          >
            {data.name}
          </Heading>
        </Box>
      </LinkOverlay>
    </LinkBox>
  );
};

export default GameItem;
