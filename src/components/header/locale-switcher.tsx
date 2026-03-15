"use client";

import { useLocale } from "next-intl";
import { GrLanguage } from "react-icons/gr";
import { Button, Menu, MenuButton, MenuItem, MenuList } from "@chakra-ui/react";
import { useSearchParams } from "next/navigation";

import { LOCALE_OPTIONS } from "@/configs";
import { Locale, usePathname, useRouter } from "@/i18n/routing";

const LocaleSwitcher = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentLocale =
    LOCALE_OPTIONS.find((item) => item.value === locale)?.label ?? locale;

  const onChange = (nextLocale: Locale) => {
    const search = searchParams.toString();
    const href = search ? `${pathname}?${search}` : pathname;
    router.replace(href, { locale: nextLocale });
  };
  return (
    <Menu placement="bottom-end">
      <MenuButton
        as={Button}
        aria-label="Options"
        leftIcon={<GrLanguage color="#52798f" size="15px" />}
        size="sm"
        h="40px"
        px={4}
        minW="150px"
        border="1px solid"
        borderColor="rgba(18, 29, 41, 0.12)"
        bg="rgba(255, 255, 255, 0.72)"
        color="canvas.900"
        boxShadow="0 12px 24px rgba(18, 29, 41, 0.06)"
        backdropFilter="blur(14px)"
        fontSize="sm"
        fontWeight={600}
        iconSpacing={3}
        _hover={{
          bg: "rgba(255, 255, 255, 0.94)",
          borderColor: "brand.400",
          transform: "translateY(-1px)",
          boxShadow: "0 18px 34px rgba(18, 29, 41, 0.08)",
        }}
        _expanded={{
          bg: "rgba(255, 255, 255, 0.96)",
          borderColor: "brand.400",
          color: "canvas.900",
          boxShadow: "0 18px 36px rgba(18, 29, 41, 0.08)",
        }}
        _active={{
          bg: "rgba(255, 255, 255, 0.96)",
        }}
      >
        {currentLocale}
      </MenuButton>
      <MenuList
        minW="176px"
        border="1px solid"
        borderColor="rgba(18, 29, 41, 0.12)"
        bg="rgba(250, 245, 236, 0.98)"
        backdropFilter="blur(16px)"
        p={2}
      >
        {LOCALE_OPTIONS.map(({ value, label }) => (
          <MenuItem
            isDisabled={locale === value}
            key={value}
            value={value}
            color="canvas.900"
            bg={locale === value ? "rgba(111, 151, 173, 0.12)" : "transparent"}
            fontWeight={locale === value ? 700 : 600}
            borderRadius="16px"
            px={4}
            py={3}
            mb={1}
            _hover={{
              bg: "rgba(18, 29, 41, 0.05)",
              color: "canvas.900",
            }}
            _focus={{
              bg: "rgba(18, 29, 41, 0.05)",
              color: "canvas.900",
            }}
            _disabled={{
              opacity: 1,
              color: "rgba(18, 29, 41, 0.56)",
              cursor: "default",
            }}
            onClick={() => {
              onChange(value);
            }}
          >
            {label}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};
export default LocaleSwitcher;
