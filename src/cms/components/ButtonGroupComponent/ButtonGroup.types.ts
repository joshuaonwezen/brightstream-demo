import { contentType, displayTemplate } from '@optimizely/cms-sdk';

/**
 * ButtonGroup Content Type
 *
 * Best Practice: Uses link type's built-in text field for button labels
 * instead of separate text properties. This avoids field duplication
 * in the CMS editor where both a "Text" property and link's "Link name/text"
 * would appear.
 *
 * The link type includes: text, title, target, url
 * - text: Used as the button label (required)
 * - url: The button destination
 * - target: Open behavior (_blank, etc.)
 */
export const ButtonGroupContentType = contentType({
  key: 'ButtonGroup',
  displayName: 'Button Group',
  description: 'Two buttons displayed side-by-side. Button text is set in the link field.',
  baseType: '_component',
  sortOrder: 75,
  compositionBehaviors: ['elementEnabled'],
  properties: {
    // Button 1 (Primary) - text comes from link.text
    Button1: {
      type: 'link',
      displayName: 'Button 1',
      localized: true,
      group: 'content',
      sortOrder: 10,
    },
    // Button 2 (Secondary) - text comes from link.text
    Button2: {
      type: 'link',
      displayName: 'Button 2',
      localized: true,
      group: 'content',
      sortOrder: 20,
    },
  },
});

export const DefaultButtonGroupTemplate = displayTemplate({
  key: 'DefaultButtonGroup',
  displayName: 'Button Group - Default',
  contentType: 'ButtonGroup',
  isDefault: true,
  settings: {
    button1Style: {
      displayName: 'Button 1 Style',
      editor: 'select',
      sortOrder: 10,
      choices: {
        primary: { displayName: 'Primary (Dark)', sortOrder: 10 },
        secondary: { displayName: 'Secondary (Outline)', sortOrder: 20 },
        ghost: { displayName: 'Ghost', sortOrder: 30 },
        prism: { displayName: 'Prism (Gradient)', sortOrder: 40 },
      },
    },
    button2Style: {
      displayName: 'Button 2 Style',
      editor: 'select',
      sortOrder: 20,
      choices: {
        primary: { displayName: 'Primary (Dark)', sortOrder: 10 },
        secondary: { displayName: 'Secondary (Outline)', sortOrder: 20 },
        ghost: { displayName: 'Ghost', sortOrder: 30 },
        prism: { displayName: 'Prism (Gradient)', sortOrder: 40 },
      },
    },
    size: {
      displayName: 'Button Size',
      editor: 'select',
      sortOrder: 30,
      choices: {
        sm: { displayName: 'Small', sortOrder: 10 },
        md: { displayName: 'Medium', sortOrder: 20 },
        lg: { displayName: 'Large', sortOrder: 30 },
      },
    },
    layout: {
      displayName: 'Layout',
      editor: 'select',
      sortOrder: 40,
      choices: {
        horizontal: { displayName: 'Horizontal', sortOrder: 10 },
        vertical: { displayName: 'Vertical', sortOrder: 20 },
      },
    },
  },
});
