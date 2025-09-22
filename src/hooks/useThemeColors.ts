import { useTheme } from '@/contexts/ThemeContext';
import { themeColors, type ColorTheme } from '@/config/theme';

export function useThemeColors() {
  const { theme, isHydrated } = useTheme();
  
  const colors: ColorTheme = themeColors[theme];
  
  return {
    colors,
    theme,
    isHydrated,
  };
}
