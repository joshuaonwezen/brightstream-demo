# Visual Builder Composition Structure

## Overview

Visual Builder organizes content in a hierarchical tree structure:

```
Experience (Page)
└── composition
    ├── id: UUID with dashes
    ├── nodeType: "experience"
    ├── layoutType: "outline"
    └── nodes[] (Sections)
        └── Section
            ├── id: UUID with dashes
            ├── nodeType: "section"
            ├── layoutType: "grid"
            ├── component: { contentType: "BlankSection", properties: {} }
            └── nodes[] (Rows)
                └── Row
                    ├── id: UUID with dashes
                    ├── nodeType: "row"
                    ├── displaySettings: { displayTemplate, settings: {...} }
                    └── nodes[] (Columns)
                        └── Column
                            ├── id: UUID with dashes
                            ├── nodeType: "column"
                            ├── displaySettings: { displayTemplate, settings: {...} }
                            └── nodes[] (Components)
                                └── Component
                                    ├── id: UUID with dashes
                                    ├── nodeType: "component"
                                    ├── displaySettings: { displayTemplate, settings: {...} }
                                    └── component: { contentType, properties: {...} }
```

## CRITICAL: API Endpoints for Composition

There are TWO different endpoints with DIFFERENT behaviors:

| Endpoint | Response Type | Has Composition? |
|----------|---------------|------------------|
| `PATCH /experimental/content/{key}` | `ContentMetadata` | **NO** |
| `PATCH /experimental/content/{key}/versions/{version}` | `ContentItem` | **YES** |

**Always use the versioned endpoint for composition updates!**

```typescript
// 1. Get the draft version number
const versionsResponse = await fetch(
  `${CMS_API_URL}/preview3/experimental/content/${contentKey}/versions?locales=en&statuses=draft`,
  { headers: { Authorization: authHeader } }
);
const versionsData = await versionsResponse.json();
const version = versionsData.items[0].version;

// 2. PATCH the versioned endpoint with composition
const response = await fetch(
  `${CMS_API_URL}/preview3/experimental/content/${contentKey}/versions/${version}?locale=en`,
  {
    method: 'PATCH',
    headers: {
      Authorization: authHeader,
      'Content-Type': 'application/merge-patch+json',
      Accept: 'application/json'
    },
    body: JSON.stringify(patchPayload)
  }
);
```

## Node ID Format

Node IDs use **UUID format with dashes**:
- Example: `97a80a2c-a9a4-4f83-b43a-e07ab6650db5`
- Generate with: `crypto.randomUUID()`

## Node Types

### Section Node

Top-level container for page content. **Sections require a `component` property.**

```json
{
  "id": "97a80a2c-a9a4-4f83-b43a-e07ab6650db5",
  "displayName": "Hero Section",
  "nodeType": "section",
  "layoutType": "grid",
  "component": {
    "contentType": "BlankSection",
    "properties": {}
  },
  "nodes": [ /* Row nodes */ ]
}
```

**Note:** Sections use `component.contentType: "BlankSection"`, NOT `displaySettings`.

### Row Node

Horizontal container within a section. Controls column layout.

```json
{
  "id": "b6845315-b359-4536-bf9c-6297c56b1f64",
  "displayName": "Row",
  "nodeType": "row",
  "displaySettings": {
    "displayTemplate": "DefaultRow",
    "settings": {
      "contentSpacing": "large",
      "justifyContent": "start",
      "alignItems": "center",
      "backgroundColor": "transparent",
      "showAsRowFrom": "lg"
    }
  },
  "nodes": [ /* Column nodes */ ]
}
```

**Display Settings:**
| Setting | Values | Effect |
|---------|--------|--------|
| `contentSpacing` | `none`, `small`, `medium`, `large` | Gap between columns |
| `justifyContent` | `start`, `center`, `end`, `between` | Horizontal alignment |
| `alignItems` | `start`, `center`, `end`, `stretch` | Vertical alignment |
| `backgroundColor` | `transparent`, `primary`, etc. | Row background |
| `showAsRowFrom` | `sm`, `md`, `lg`, `xl` | Responsive breakpoint |

### Column Node

Vertical container within a row. Holds components.

```json
{
  "id": "e0efa611-cf61-4137-97c4-9ae1f27c5bc4",
  "displayName": "Column",
  "nodeType": "column",
  "displaySettings": {
    "displayTemplate": "DefaultColumn",
    "settings": {
      "gridSpan": "span6",
      "contentSpacing": "medium",
      "justifyContent": "start",
      "backgroundColor": "transparent",
      "flexDirection": "column"
    }
  },
  "nodes": [ /* Component nodes */ ]
}
```

**Display Settings:**
| Setting | Values | Effect |
|---------|--------|--------|
| `gridSpan` | `auto`, `span1`-`span12` | Width in 12-column grid |
| `contentSpacing` | `none`, `small`, `medium`, `large` | Gap between components |
| `justifyContent` | `start`, `center`, `end` | Vertical alignment |
| `flexDirection` | `column`, `row` | Stack direction |
| `backgroundColor` | `transparent`, `primary`, etc. | Column background |

### Component Node

Leaf node containing actual content.

```json
{
  "id": "24b7bd2d-b788-4819-9b0f-1853a2f9c1cd",
  "displayName": "Text",
  "nodeType": "component",
  "displaySettings": {
    "displayTemplate": "DefaultText",
    "settings": {
      "variant": "display1",
      "align": "left"
    }
  },
  "component": {
    "contentType": "Text",
    "properties": {
      "Content": "Welcome to Prism Bank"
    }
  }
}
```

## Display Settings Format

**IMPORTANT:** Display settings use a nested object structure:

```json
"displaySettings": {
  "displayTemplate": "DefaultRow",
  "settings": {
    "settingName": "settingValue",
    "anotherSetting": "anotherValue"
  }
}
```

**NOT** as an array (this is outdated):
```json
// WRONG - Old format, do not use
"displaySettings": [
  { "key": "settingName", "value": "settingValue" }
]
```

## Complete Example: Creating a Text Section

```typescript
const composition = {
  nodeType: 'experience',
  layoutType: 'outline',
  nodes: [
    {
      id: crypto.randomUUID(),
      displayName: 'Hero Section',
      nodeType: 'section',
      layoutType: 'grid',
      component: {
        contentType: 'BlankSection',
        properties: {}
      },
      nodes: [
        {
          id: crypto.randomUUID(),
          displayName: 'Row',
          nodeType: 'row',
          displaySettings: {
            displayTemplate: 'DefaultRow',
            settings: {
              contentSpacing: 'large',
              justifyContent: 'start',
              alignItems: 'center',
              backgroundColor: 'transparent',
              showAsRowFrom: 'lg'
            }
          },
          nodes: [
            {
              id: crypto.randomUUID(),
              displayName: 'Column',
              nodeType: 'column',
              displaySettings: {
                displayTemplate: 'DefaultColumn',
                settings: {
                  gridSpan: 'span12',
                  contentSpacing: 'medium',
                  justifyContent: 'start',
                  backgroundColor: 'transparent',
                  flexDirection: 'column'
                }
              },
              nodes: [
                {
                  id: crypto.randomUUID(),
                  displayName: 'Title Text',
                  nodeType: 'component',
                  displaySettings: {
                    displayTemplate: 'DefaultText',
                    settings: {
                      variant: 'display1',
                      align: 'left'
                    }
                  },
                  component: {
                    contentType: 'Text',
                    properties: {
                      Content: 'Welcome to Prism Bank'
                    }
                  }
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
```

## Common Component Types

| Type | Properties | Display Template |
|------|------------|------------------|
| `Text` | `Content` | `DefaultText` |
| `Card` | `Heading`, `SubHeading` | `DefaultCard` |
| `Image` | `AltText`, `Image` | `DefaultImage` |
| `ButtonGroup` | `Button1`, `Button2` | `DefaultButtonGroup` |
| `Stats` | `Stat1Value`, `Stat1Label`, etc. | `DefaultStats` |
| `Hero` | `Heading`, `SubHeading`, `Body`, `Image` | `DefaultHero` |
| `CallToAction` | `Heading`, `Body`, `Links` | `DefaultCallToAction` |

## Content Reference Format

References to images and other content use `cms://content/{key}`:

```json
{
  "Image": "cms://content/cf5f4bb9452f4bbdad9e2d076ca59a69"
}
```

## Link Format (for ButtonGroup, etc.)

```json
{
  "Button1": {
    "url": "cms://content/ddfbe1c1769a4f11bf7e03f6dd152506",
    "target": "",
    "title": "",
    "text": "Get started"
  }
}
```

## Navigating the Tree

To update a specific component, provide the full path through the tree:

```
composition
  └── nodes[0] (section)
      └── nodes[0] (row)
          └── nodes[0] (column)
              └── nodes[0] (component)
                  └── component.properties.PropertyName
```

The PATCH payload mirrors this structure with only the IDs and the change.
