/**
 * The browser's theme color (the bar a phone paints around the page): the
 * theme's primary color, read from `src/theme/theme.css` as the site is built,
 * so it follows the theme and is never a color written out (which the validator
 * refuses outside the theme).
 */
import theme from "../theme/theme.css?raw";

const PRIMARY = /--color-primary:\s*([^;]+);/;

export const themeColor: string | undefined = PRIMARY.exec(theme)?.[1]?.trim();
