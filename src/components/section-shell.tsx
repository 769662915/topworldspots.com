import { ReactNode } from "react";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";

interface SectionShellProps {
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  accent?: string;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}

export default function SectionShell({
  id,
  eyebrow,
  title,
  accent = "#6F97AD",
  description,
  action,
  children,
}: SectionShellProps) {
  return (
    <Box
      id={id}
      position="relative"
      overflow="hidden"
      rounded={{ base: "28px", md: "32px" }}
      border="1px solid"
      borderColor="rgba(18, 29, 41, 0.08)"
      bg="rgba(255, 252, 247, 0.82)"
      boxShadow="0 18px 56px rgba(19, 29, 39, 0.08)"
      backdropFilter="blur(14px)"
      _before={{
        content: '""',
        position: "absolute",
        insetX: 0,
        top: 0,
        h: "2px",
        bgGradient: `linear(to-r, transparent, ${accent}, transparent)`,
        opacity: 0.95,
      }}
    >
      <Box
        position="absolute"
        top="-60px"
        right="-40px"
        w="180px"
        h="180px"
        rounded="full"
        bg={accent}
        filter="blur(72px)"
        opacity={0.08}
        pointerEvents="none"
      />
      <Box p={{ base: 4, md: 6, lg: 7 }}>
        <Flex
          gap={4}
          align={{ base: "flex-start", md: "center" }}
          justify="space-between"
          direction={{ base: "column", md: "row" }}
          mb={{ base: 4, md: 5 }}
        >
          <Box>
            {eyebrow ? (
              <Text
                mb={2}
                fontSize="10px"
                fontWeight={700}
                textTransform="uppercase"
                letterSpacing="0.26em"
                color={accent}
              >
                {eyebrow}
              </Text>
            ) : null}
            <Heading
              fontSize={{ base: "xl", md: "2xl" }}
              lineHeight={1.1}
              letterSpacing="0.01em"
              color="canvas.900"
            >
              {title}
            </Heading>
            {description ? (
              <Text mt={2} maxW="3xl" color="rgba(18, 29, 41, 0.7)" fontSize="sm" lineHeight={1.8}>
                {description}
              </Text>
            ) : null}
          </Box>
          {action}
        </Flex>
        {children}
      </Box>
    </Box>
  );
}
