export const BRAND_NAME = "TopWorldSpots";
export const BRAND_WORDMARK = "TopWorldSpots";
export const BRAND_DOMAIN = "topworldspots.com";
export const BRAND_EMAIL = "topworldspots@gmail.com";
export const BRAND_TAGLINE = "Discover top browser games around the world";
export const BRAND_DESCRIPTION =
  `${BRAND_NAME} curates standout browser games, trending picks, and instant-play spots on ${BRAND_DOMAIN}.`;

export const getBrandContext = () => {
  return {
    brandName: BRAND_NAME,
    brandWordmark: BRAND_WORDMARK,
    brandDomain: BRAND_DOMAIN,
    brandEmail: BRAND_EMAIL,
    brandTagline: BRAND_TAGLINE,
    brandDescription: BRAND_DESCRIPTION,
  };
};
