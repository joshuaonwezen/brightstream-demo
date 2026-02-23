/**
 * Display Settings Helpers - Story 2.2/2.3
 * Transforms CMS display settings array to dictionary format
 */

export interface DisplaySetting {
  key: string;
  value: string;
}

/**
 * Convert displaySettings array to dictionary for easy lookup
 */
export function getDictionaryFromDisplaySettings(
  displaySettings: DisplaySetting[] | undefined | null
): Record<string, string> {
  if (!displaySettings || !Array.isArray(displaySettings)) {
    return {};
  }
  return displaySettings.reduce((acc, setting) => {
    if (setting?.key && setting?.value !== undefined) {
      acc[setting.key] = setting.value;
    }
    return acc;
  }, {} as Record<string, string>);
}

/**
 * Get a single display setting value with fallback
 */
export function getDisplaySetting(
  displaySettings: DisplaySetting[] | undefined | null,
  key: string,
  defaultValue: string = ''
): string {
  const dict = getDictionaryFromDisplaySettings(displaySettings);
  return dict[key] ?? defaultValue;
}
