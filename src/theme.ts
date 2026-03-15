import { defineStyle, extendTheme, type ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "dark",
  useSystemColorMode: false,
};

export default extendTheme({
  config,
  fonts: {
    heading:
      '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, serif',
    body: '"Avenir Next", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
  },
  semanticTokens: {
    colors: {
      brand: {
        50: "#eef5f6",
        100: "#d9e7eb",
        200: "#bfd5dc",
        300: "#90b6c5",
        400: "#6f97ad",
        500: "#52798f",
        600: "#3a6076",
        700: "#29495b",
        800: "#183241",
        900: "#0d1d29",
      },
      canvas: {
        50: "#faf4ea",
        100: "#f2e8d8",
        200: "#e5d7c0",
        300: "#d7c3a4",
        600: "#445162",
        700: "#2f3c4c",
        800: "#1d2b38",
        900: "#121d29",
      },
      accent: {
        lime: "#87986d",
        orange: "#c28a58",
        coral: "#b86454",
        violet: "#7e7aa8",
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 600,
        letterSpacing: "0.01em",
        borderRadius: "full",
      },
    },
    Card: {
      baseStyle: {
        container: {
          borderRadius: "28px",
          border: "1px solid",
          borderColor: "rgba(18, 29, 41, 0.08)",
          bg: "rgba(255, 252, 247, 0.88)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 20px 60px rgba(19, 29, 39, 0.08)",
        },
      },
    },
    Menu: {
      baseStyle: {
        list: {
          bg: "rgba(250, 245, 236, 0.96)",
          borderColor: "rgba(18, 29, 41, 0.12)",
          borderRadius: "20px",
          boxShadow: "0 24px 60px rgba(19, 29, 39, 0.14)",
          p: 2,
        },
        item: {
          borderRadius: "14px",
          _hover: {
            bg: "rgba(18, 29, 41, 0.05)",
          },
          _focus: {
            bg: "rgba(18, 29, 41, 0.05)",
          },
        },
      },
    },
    Drawer: {
      baseStyle: {
        dialog: {
          bg: "rgba(250, 245, 236, 0.98)",
          borderLeft: "1px solid rgba(18, 29, 41, 0.12)",
          boxShadow: "0 24px 80px rgba(19, 29, 39, 0.16)",
        },
      },
    },
    Accordion: {
      baseStyle: {
        container: {
          border: "none",
        },
      },
    },
  },
  styles: {
    global: defineStyle({
      "html, body": {
        minHeight: "100%",
        scrollBehavior: "smooth",
        bg: "canvas.50",
        overflowX: "clip",
      },
      body: {
        minW: "320px",
        bg: "radial-gradient(circle at top left, rgba(111, 151, 173, 0.12), transparent 30%), radial-gradient(circle at top right, rgba(194, 138, 88, 0.14), transparent 28%), linear-gradient(180deg, #fbf6ee 0%, #f6efe3 50%, #efe6d7 100%)",
        color: "canvas.900",
        position: "relative",
        fontFeatureSettings: '"ss01" on, "cv01" on',
      },
      "body::before": {
        content: '""',
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        bgImage:
          "linear-gradient(rgba(18, 29, 41, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(18, 29, 41, 0.03) 1px, transparent 1px)",
        bgSize: "44px 44px",
        maskImage: "linear-gradient(180deg, rgba(0,0,0,0.22), rgba(0,0,0,0.85))",
        opacity: 0.35,
      },
      "body::after": {
        content: '""',
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        backgroundImage:
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.44), transparent 22%), radial-gradient(circle at 80% 10%, rgba(255,255,255,0.3), transparent 18%)",
        opacity: 0.4,
      },
      "::selection": {
        bg: "rgba(111, 151, 173, 0.22)",
        color: "#121d29",
      },
      a: {
        transition: "all .2s ease",
      },
      ".star": {
        "&.full": {
          background: "url(/static/images/star/star.png) no-repeat",
          backgroundSize: "auto 100%",
        },
        "&.empty": {
          background: "url(/static/images/star/empty-star.png) no-repeat",
          backgroundSize: "auto 100%",
        },
        "&.half": {
          background: "url('/static/images/star/half-star.png') no-repeat, url('/static/images/star/empty-star.png') no-repeat",
          backgroundSize: "auto 100%, auto 100%",
        },
      },
      ".ad-placeholder": {
        width: "100%",
        maxWidth: "100%",
        overflow: "hidden",
      },
      ".ad-placeholder > ins": {
        display: "block",
        maxWidth: "100% !important",
      },
      ".ad-placeholder iframe": {
        maxWidth: "100% !important",
      },
      ".ad-placeholder > ins[data-ad-status='unfilled']": {
        display: "none !important",
      },
      ".ad-placeholder > ins[data-ad-status='unfilled'] + script + *": {
        display: "none !important",
      },
      "#description a": {
        color: "brand.600",
      },
    }),
  },
});
