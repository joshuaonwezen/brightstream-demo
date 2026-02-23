---
id: story-3.9
epic: 3
title: Text and Paragraph Components
status: draft
priority: high
points: 3
assignee: ''
tags: [component, text, paragraph, cms, visual-builder]
created: 2025-12-11
---

# Story 3.9: Text and Paragraph Components

## User Story

As a **content editor**,
I want **text components for headings and rich content**,
So that **I can add textual content to pages with proper formatting**.

## Requirements Covered

- **FR18**: Text and Paragraph render basic and rich text/HTML content
- **NFR9**: Rich text sanitized for XSS protection
- **ADR-004**: Component Registry Pattern
- **ADR-011**: Content Type Definitions
- **UX**: Section 4.2 (Typography System)

## CMS Content Type Definitions

### Text.opti-type.json

```json
{
    "key": "Text",
    "displayName": "Text",
    "description": "Plain text content with typography variants",
    "baseType": "component",
    "sortOrder": 60,
    "compositionBehaviors": ["sectionEnabled", "elementEnabled"],
    "properties": {
        "Text": {
            "type": "string",
            "format": "shortString",
            "displayName": "Text",
            "localized": true,
            "required": true,
            "group": "Content",
            "sortOrder": 10,
            "indexingType": "searchable"
        }
    }
}
```

### Paragraph.opti-type.json

```json
{
    "key": "Paragraph",
    "displayName": "Paragraph",
    "description": "Rich text content with HTML formatting",
    "baseType": "component",
    "sortOrder": 65,
    "compositionBehaviors": ["sectionEnabled", "elementEnabled"],
    "properties": {
        "Body": {
            "type": "string",
            "format": "html",
            "displayName": "Body",
            "localized": true,
            "required": true,
            "group": "Content",
            "sortOrder": 10,
            "indexingType": "searchable"
        }
    }
}
```

### DefaultText.opti-style.json

```json
{
    "key": "DefaultText",
    "displayName": "Text - Default",
    "contentType": "Text",
    "isDefault": true,
    "settings": {
        "variant": {
            "displayName": "Typography Variant",
            "editor": "DropDown",
            "sortOrder": 10,
            "choices": {
                "display-1": { "displayName": "Display 1 (64px)", "sortOrder": 10 },
                "display-2": { "displayName": "Display 2 (48px)", "sortOrder": 20 },
                "heading-1": { "displayName": "Heading 1 (36px)", "sortOrder": 30 },
                "heading-2": { "displayName": "Heading 2 (28px)", "sortOrder": 40 },
                "heading-3": { "displayName": "Heading 3 (20px)", "sortOrder": 50 },
                "body-lg": { "displayName": "Body Large (18px)", "sortOrder": 60 },
                "body": { "displayName": "Body (16px)", "sortOrder": 70 },
                "body-sm": { "displayName": "Body Small (14px)", "sortOrder": 80 }
            }
        },
        "align": {
            "displayName": "Alignment",
            "editor": "DropDown",
            "sortOrder": 20,
            "choices": {
                "left": { "displayName": "Left", "sortOrder": 10 },
                "center": { "displayName": "Center", "sortOrder": 20 },
                "right": { "displayName": "Right", "sortOrder": 30 }
            }
        }
    }
}
```

## CMS Property Reference

### Text Component

| Property | Type | Description | Required |
|----------|------|-------------|----------|
| `Text` | `string` | Plain text content | Yes |

**Display Settings:**
- `variant`: `display-1`, `display-2`, `heading-1`, `heading-2`, `heading-3`, `body-lg`, `body` (default), `body-sm`
- `align`: `left` (default), `center`, `right`

### Paragraph Component

| Property | Type | Description | Required |
|----------|------|-------------|----------|
| `Body` | `string` (html) | Rich text content | Yes |

**Note:** Text is used on Homepage for section titles (e.g., "Why Choose Mosaic Bank") and trust stats. Paragraph is for longer rich text content.

## Acceptance Criteria

### AC 3.9.1: Text Basic Rendering

**Given** Text content from the CMS
**When** the Text component renders
**Then** the text displays with the specified content

### AC 3.9.2: Display-1 Variant

**Given** variant setting of "display-1"
**When** the Text renders
**Then** the text uses 64px font size with heading font family

### AC 3.9.3: Display-2 Variant

**Given** variant setting of "display-2"
**When** the Text renders
**Then** the text uses 48px font size with heading font family

### AC 3.9.4: Heading Variants

**Given** variant setting of "heading-1", "heading-2", or "heading-3"
**When** the Text renders
**Then** the text uses the corresponding heading size (36px, 28px, 20px)

### AC 3.9.5: Body Variants

**Given** variant setting of "body-lg", "body" (default), or "body-sm"
**When** the Text renders
**Then** the text uses the corresponding body size (18px, 16px, 14px)

### AC 3.9.6: Text Alignment

**Given** align setting of "left", "center", or "right"
**When** the Text renders
**Then** the text is aligned accordingly

### AC 3.9.7: Paragraph Rich Text

**Given** Paragraph content with HTML/rich text from the CMS
**When** the Paragraph component renders
**Then** the HTML is rendered with proper prose styling

### AC 3.9.8: Paragraph Link Styling

**Given** Paragraph content with links
**When** the Paragraph renders
**Then** links are styled with navy color and underline on hover

### AC 3.9.9: Paragraph List Styling

**Given** Paragraph content with lists
**When** the Paragraph renders
**Then** lists have proper indentation and markers

### AC 3.9.10: XSS Sanitization

**Given** Paragraph content with potentially malicious HTML
**When** the Paragraph renders
**Then** the HTML is sanitized to prevent XSS attacks
**And** script tags and event handlers are removed

## Technical Notes

### Text Design Component (src/design/components/Text.astro)

```astro
---
import type { TextProps } from '../types';

const {
  content,
  variant = 'body',
  align = 'left',
} = Astro.props as TextProps;

// Variant to HTML element mapping
const elementMap: Record<string, string> = {
  'display-1': 'h1',
  'display-2': 'h1',
  'heading-1': 'h2',
  'heading-2': 'h3',
  'heading-3': 'h4',
  'body-lg': 'p',
  'body': 'p',
  'body-sm': 'p',
};

// Variant to class mapping
const variantClasses: Record<string, string> = {
  'display-1': 'text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight',
  'display-2': 'text-4xl md:text-5xl font-heading font-bold leading-tight',
  'heading-1': 'text-3xl md:text-4xl font-heading font-semibold leading-snug',
  'heading-2': 'text-2xl md:text-3xl font-heading font-semibold leading-snug',
  'heading-3': 'text-xl md:text-2xl font-heading font-semibold leading-snug',
  'body-lg': 'text-lg leading-relaxed',
  'body': 'text-base leading-relaxed',
  'body-sm': 'text-sm leading-relaxed',
};

// Alignment classes
const alignClasses: Record<string, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const Element = elementMap[variant] || 'p';
const classes = [
  variantClasses[variant] || variantClasses.body,
  alignClasses[align] || alignClasses.left,
  variant.startsWith('display') || variant.startsWith('heading') ? 'text-primary' : 'text-neutral-700',
].join(' ');
---

<Element class={classes}>
  {content}
</Element>
```

### Paragraph Design Component (src/design/components/Paragraph.astro)

```astro
---
import type { ParagraphProps } from '../types';
import DOMPurify from 'isomorphic-dompurify';

const { html } = Astro.props as ParagraphProps;

// Sanitize HTML to prevent XSS
const sanitizedHtml = DOMPurify.sanitize(html, {
  ALLOWED_TAGS: [
    'p', 'br', 'strong', 'b', 'em', 'i', 'u', 's',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'ul', 'ol', 'li',
    'a', 'blockquote', 'code', 'pre',
    'table', 'thead', 'tbody', 'tr', 'th', 'td',
    'img', 'figure', 'figcaption',
    'hr', 'span', 'div',
  ],
  ALLOWED_ATTR: [
    'href', 'target', 'rel', 'title', 'alt', 'src',
    'class', 'id', 'style',
  ],
  // Force safe links
  ADD_ATTR: ['target'],
  FORBID_TAGS: ['script', 'style', 'iframe', 'form', 'input'],
  FORBID_ATTR: ['onerror', 'onclick', 'onload', 'onmouseover'],
});
---

<div class="prose prose-neutral max-w-none">
  <Fragment set:html={sanitizedHtml} />
</div>

<style is:global>
  /* Prose styling for rich text */
  .prose {
    @apply text-neutral-700 leading-relaxed;
  }

  .prose p {
    @apply mb-4;
  }

  .prose h1, .prose h2, .prose h3, .prose h4 {
    @apply font-heading font-semibold text-primary mt-8 mb-4;
  }

  .prose h2 {
    @apply text-2xl;
  }

  .prose h3 {
    @apply text-xl;
  }

  .prose h4 {
    @apply text-lg;
  }

  .prose a {
    @apply text-primary underline-offset-2 hover:underline;
  }

  .prose strong, .prose b {
    @apply font-semibold;
  }

  .prose em, .prose i {
    @apply italic;
  }

  .prose ul {
    @apply list-disc list-inside mb-4 space-y-1;
  }

  .prose ol {
    @apply list-decimal list-inside mb-4 space-y-1;
  }

  .prose li {
    @apply pl-2;
  }

  .prose blockquote {
    @apply border-l-4 border-secondary pl-4 italic text-neutral-600 my-4;
  }

  .prose code {
    @apply bg-base-200 px-1.5 py-0.5 rounded text-sm font-mono;
  }

  .prose pre {
    @apply bg-neutral-800 text-neutral-100 p-4 rounded-lg overflow-x-auto my-4;
  }

  .prose pre code {
    @apply bg-transparent p-0;
  }

  .prose hr {
    @apply border-base-300 my-8;
  }

  .prose img {
    @apply rounded-lg my-4;
  }

  .prose table {
    @apply w-full border-collapse my-4;
  }

  .prose th, .prose td {
    @apply border border-base-300 px-4 py-2 text-left;
  }

  .prose th {
    @apply bg-base-200 font-semibold;
  }
</style>
```

### CMS Wrappers

**Text (src/components/cms/Text.astro):**

```astro
---
import TextDesign from '../../design/components/Text.astro';

interface Props {
  content: any;
  locale?: string;
}

const { content, locale = 'en' } = Astro.props;

const props = {
  content: content.text || content.content || '',
  variant: content.displaySettings?.variant || content.variant || 'body',
  align: content.displaySettings?.align || content.align || 'left',
};
---

<TextDesign {...props} />
```

**Paragraph (src/components/cms/Paragraph.astro):**

```astro
---
import ParagraphDesign from '../../design/components/Paragraph.astro';

interface Props {
  content: any;
  locale?: string;
}

const { content, locale = 'en' } = Astro.props;

const props = {
  html: content.body?.html || content.html || content.content || '',
};
---

<ParagraphDesign {...props} />
```

### Typography Scale Reference

| Variant | Size (Desktop) | Weight | Line Height |
|---------|---------------|--------|-------------|
| display-1 | 64px | 700 | 1.1 |
| display-2 | 48px | 700 | 1.15 |
| heading-1 | 36px | 600 | 1.2 |
| heading-2 | 28px | 600 | 1.25 |
| heading-3 | 20px | 600 | 1.3 |
| body-lg | 18px | 400 | 1.6 |
| body | 16px | 400 | 1.6 |
| body-sm | 14px | 400 | 1.5 |

### DOMPurify Installation

```bash
npm install isomorphic-dompurify
```

## Tasks/Subtasks

### Task 1: Create Text Content Type Definition
- [ ] Create `src/cms/components/TextComponent/Text.opti-type.json`
- [ ] Define Text property (string)
- [ ] Set compositionBehaviors: ["sectionEnabled", "elementEnabled"]
- [ ] Push to CMS: `yarn type:push Text`

### Task 2: Create Text Style Definition
- [ ] Create `src/cms/components/TextComponent/DefaultText.opti-style.json`
- [ ] Define variant setting (8 typography options)
- [ ] Define align setting (left, center, right)
- [ ] Push to CMS: `yarn style:push DefaultText`

### Task 3: Create Paragraph Content Type Definition
- [ ] Create `src/cms/components/ParagraphComponent/Paragraph.opti-type.json`
- [ ] Define Body property (html)
- [ ] Set compositionBehaviors: ["sectionEnabled", "elementEnabled"]
- [ ] Push to CMS: `yarn type:push Paragraph`

### Task 4: Create GraphQL Fragments
- [ ] Create `text.graphql` and `paragraph.graphql`
- [ ] Add Text and Paragraph to AllComponentsExceptGrid
- [ ] Run codegen: `yarn codegen`

### Task 5: Create Design Components
- [ ] Create `src/design/components/Text.astro` with 8 variants
- [ ] Create `src/design/components/Paragraph.astro` with prose styling
- [ ] Implement XSS sanitization with DOMPurify

### Task 6: Create CMS Components
- [ ] Create `src/cms/components/TextComponent/Text.astro`
- [ ] Create `src/cms/components/ParagraphComponent/Paragraph.astro`
- [ ] Map display settings to variant and align
- [ ] Add `data-epi-block-id` for CMS editing

### Task 7: Add to Component Registry
- [ ] Import Text and Paragraph in `_Components.astro`
- [ ] Add cases to switcher

### Task 8: Add to Design Gallery
- [ ] Show all 8 text variants
- [ ] Show paragraph with rich text sample

### Task 9: Validation
- [ ] Test Text renders in Visual Builder
- [ ] Test Paragraph renders in Visual Builder
- [ ] Test all variant display settings
- [ ] Test alignment display settings
- [ ] Test XSS protection

## Dev Notes

### Architecture Context
- Text: Used for section titles and trust stats on Homepage
- Paragraph: Rich HTML content with prose styling
- Both are used throughout for content display

### File Structure
```
src/cms/components/TextComponent/
├── Text.astro
├── Text.opti-type.json
├── DefaultText.opti-style.json
└── text.graphql

src/cms/components/ParagraphComponent/
├── Paragraph.astro
├── Paragraph.opti-type.json
├── DefaultParagraph.opti-style.json
└── paragraph.graphql
```

### CLI Sync Workflow
```bash
yarn type:push Text
yarn type:push Paragraph
yarn style:push DefaultText
# Wait 10-15 seconds
yarn codegen
```

### Typography Scale
| Variant | Desktop | Mobile |
|---------|---------|--------|
| display-1 | 64px | 48px |
| display-2 | 48px | 36px |
| heading-1 | 36px | 28px |
| heading-2 | 28px | 24px |
| heading-3 | 20px | 18px |
| body-lg | 18px | 18px |
| body | 16px | 16px |
| body-sm | 14px | 14px |

### Security: XSS Protection
```typescript
import DOMPurify from 'isomorphic-dompurify';
const sanitized = DOMPurify.sanitize(html, {
  FORBID_TAGS: ['script', 'style', 'iframe'],
  FORBID_ATTR: ['onerror', 'onclick']
});
```

## Dependencies

- **Blocked by**: Story 2.2 (Visual Builder Compositions), Story 1.2 (Theme)
- **Blocks**: Story 4.1 (Homepage uses Text for titles/stats)
- **Can parallel with**: Other Epic 3 components

## Definition of Done

- [ ] `Text.opti-type.json` created and pushed to CMS
- [ ] `Paragraph.opti-type.json` created and pushed to CMS
- [ ] `DefaultText.opti-style.json` created and pushed to CMS
- [ ] GraphQL fragments created for both
- [ ] `src/cms/components/TextComponent/Text.astro` created
- [ ] `src/cms/components/ParagraphComponent/Paragraph.astro` created
- [ ] `src/design/components/Text.astro` created with all variants
- [ ] `src/design/components/Paragraph.astro` created with prose styling
- [ ] Text and Paragraph added to `_Components.astro` registry
- [ ] Eight variant display settings work
- [ ] Three alignment options work
- [ ] Rich text renders with proper styling
- [ ] DOMPurify sanitizes HTML
- [ ] Components displayed in `/design` gallery

---

## Dev Agent Record

### Implementation Plan
<!-- Dev agent will document approach here -->

### Debug Log
<!-- Dev agent will log issues/solutions here -->

### Completion Notes
<!-- Dev agent will summarize implementation here -->

---

## File List
<!-- Files created/modified during implementation -->
- src/cms/components/TextComponent/Text.astro
- src/cms/components/TextComponent/Text.opti-type.json
- src/cms/components/TextComponent/DefaultText.opti-style.json
- src/cms/components/TextComponent/text.graphql
- src/cms/components/ParagraphComponent/Paragraph.astro
- src/cms/components/ParagraphComponent/Paragraph.opti-type.json
- src/cms/components/ParagraphComponent/paragraph.graphql
- src/design/components/Text.astro
- src/design/components/Paragraph.astro

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-11 | Updated story to specify CMS content type, style definition, and Visual Builder integration | Winston (Architect) |
