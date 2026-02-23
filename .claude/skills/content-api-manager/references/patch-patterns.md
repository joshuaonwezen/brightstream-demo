# JSON Merge Patch Patterns

## Overview

The Content Management API uses [JSON Merge Patch (RFC 7396)](https://datatracker.ietf.org/doc/html/rfc7396) for updates. This document provides copy-paste examples for common operations.

## CRITICAL: Use Versioned Endpoint

**IMPORTANT:** To update composition, you MUST use the versioned endpoint:

```
PATCH /preview3/experimental/content/{key}/versions/{version}?locale=en
```

The non-versioned endpoint (`PATCH /preview3/experimental/content/{key}`) only updates metadata, NOT composition!

## Important Notes

1. **Use `id` not `key`**: Node IDs use UUID format with dashes (e.g., `97a80a2c-a9a4-4f83-b43a-e07ab6650db5`)
2. **Arrays replace**: Arrays are replaced entirely, not merged
3. **Null removes**: Setting a field to `null` removes it
4. **Omit to keep**: Omit fields you don't want to change
5. **Sections need `component`**: Sections require `component: { contentType: 'BlankSection', properties: {} }`
6. **displaySettings is an object**: NOT an array of key-value pairs

## Basic Structure

All composition patches follow this structure:

```json
{
  "composition": {
    "nodeType": "experience",
    "layoutType": "outline",
    "nodes": [
      {
        "id": "section-uuid",
        "nodeType": "section",
        "layoutType": "grid",
        "component": { "contentType": "BlankSection", "properties": {} },
        "nodes": [
          {
            "id": "row-uuid",
            "nodeType": "row",
            "displaySettings": {
              "displayTemplate": "DefaultRow",
              "settings": { /* row settings */ }
            },
            "nodes": [
              {
                "id": "column-uuid",
                "nodeType": "column",
                "displaySettings": {
                  "displayTemplate": "DefaultColumn",
                  "settings": { /* column settings */ }
                },
                "nodes": [
                  {
                    "id": "component-uuid",
                    "nodeType": "component",
                    "displaySettings": {
                      "displayTemplate": "DefaultText",
                      "settings": { /* component settings */ }
                    },
                    "component": {
                      "contentType": "Text",
                      "properties": { /* component data */ }
                    }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
}
```

---

## Component Property Updates

### Update Text Component

```json
{
  "composition": {
    "nodeType": "experience",
    "layoutType": "outline",
    "nodes": [{
      "id": "SECTION_ID",
      "nodeType": "section",
      "layoutType": "grid",
      "component": { "contentType": "BlankSection", "properties": {} },
      "nodes": [{
        "id": "ROW_ID",
        "nodeType": "row",
        "displaySettings": {
          "displayTemplate": "DefaultRow",
          "settings": { "contentSpacing": "large" }
        },
        "nodes": [{
          "id": "COLUMN_ID",
          "nodeType": "column",
          "displaySettings": {
            "displayTemplate": "DefaultColumn",
            "settings": { "gridSpan": "span12" }
          },
          "nodes": [{
            "id": "TEXT_ID",
            "nodeType": "component",
            "displaySettings": {
              "displayTemplate": "DefaultText",
              "settings": { "variant": "display1", "align": "left" }
            },
            "component": {
              "contentType": "Text",
              "properties": {
                "Content": "New Heading Text"
              }
            }
          }]
        }]
      }]
    }]
  }
}
```

### Update Card Component

```json
{
  "id": "CARD_ID",
  "nodeType": "component",
  "displaySettings": {
    "displayTemplate": "DefaultCard",
    "settings": {
      "icon": "globe",
      "layout": "textBelow",
      "hoverEffect": "subtle"
    }
  },
  "component": {
    "contentType": "Card",
    "properties": {
      "Heading": "Feature Title",
      "SubHeading": "Feature description goes here"
    }
  }
}
```

### Update ButtonGroup Component

```json
{
  "id": "BUTTON_GROUP_ID",
  "nodeType": "component",
  "displaySettings": {
    "displayTemplate": "DefaultButtonGroup",
    "settings": {
      "button1Style": "primary",
      "button2Style": "secondary",
      "size": "sm",
      "layout": "horizontal"
    }
  },
  "component": {
    "contentType": "ButtonGroup",
    "properties": {
      "Button1": {
        "url": "cms://content/ddfbe1c1769a4f11bf7e03f6dd152506",
        "target": "",
        "title": "",
        "text": "Get started"
      },
      "Button2": {
        "url": "cms://content/ddfbe1c1769a4f11bf7e03f6dd152506",
        "target": "",
        "title": "",
        "text": "Learn more"
      }
    }
  }
}
```

### Update Image Component

```json
{
  "id": "IMAGE_ID",
  "nodeType": "component",
  "displaySettings": {
    "displayTemplate": "DefaultImage",
    "settings": {
      "aspectRatio": "auto",
      "loading": "eager",
      "maxWidth": "phone"
    }
  },
  "component": {
    "contentType": "Image",
    "properties": {
      "AltText": "Image description",
      "Image": "cms://content/cf5f4bb9452f4bbdad9e2d076ca59a69"
    }
  }
}
```

---

## Display Settings Updates

### Update Row Layout

```json
{
  "id": "ROW_ID",
  "nodeType": "row",
  "displaySettings": {
    "displayTemplate": "DefaultRow",
    "settings": {
      "contentSpacing": "large",
      "justifyContent": "center",
      "alignItems": "center",
      "backgroundColor": "primary",
      "showAsRowFrom": "lg"
    }
  },
  "nodes": [/* columns */]
}
```

### Update Column Width

```json
{
  "id": "COLUMN_ID",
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
  "nodes": [/* components */]
}
```

### Update Component Display Settings

```json
{
  "id": "TEXT_ID",
  "nodeType": "component",
  "displaySettings": {
    "displayTemplate": "DefaultText",
    "settings": {
      "variant": "display2",
      "align": "center"
    }
  },
  "component": {
    "contentType": "Text",
    "properties": { "Content": "..." }
  }
}
```

---

## Complete Page Example

### Create a Hero Section with Text and Button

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
                  gridSpan: 'span6',
                  contentSpacing: 'medium',
                  justifyContent: 'start',
                  backgroundColor: 'transparent',
                  flexDirection: 'column'
                }
              },
              nodes: [
                {
                  id: crypto.randomUUID(),
                  displayName: 'Title',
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
                },
                {
                  id: crypto.randomUUID(),
                  displayName: 'Subtitle',
                  nodeType: 'component',
                  displaySettings: {
                    displayTemplate: 'DefaultText',
                    settings: {
                      variant: 'bodyLg',
                      align: 'left'
                    }
                  },
                  component: {
                    contentType: 'Text',
                    properties: {
                      Content: 'Modern banking for modern life'
                    }
                  }
                },
                {
                  id: crypto.randomUUID(),
                  displayName: 'CTA Buttons',
                  nodeType: 'component',
                  displaySettings: {
                    displayTemplate: 'DefaultButtonGroup',
                    settings: {
                      button1Style: 'primary',
                      button2Style: 'secondary',
                      size: 'sm',
                      layout: 'horizontal'
                    }
                  },
                  component: {
                    contentType: 'ButtonGroup',
                    properties: {
                      Button1: {
                        url: '/',
                        text: 'Get Started'
                      },
                      Button2: {
                        url: '/about',
                        text: 'Learn More'
                      }
                    }
                  }
                }
              ]
            },
            {
              id: crypto.randomUUID(),
              displayName: 'Image Column',
              nodeType: 'column',
              displaySettings: {
                displayTemplate: 'DefaultColumn',
                settings: {
                  gridSpan: 'span6',
                  contentSpacing: 'none',
                  justifyContent: 'center',
                  backgroundColor: 'transparent'
                }
              },
              nodes: [
                {
                  id: crypto.randomUUID(),
                  displayName: 'Hero Image',
                  nodeType: 'component',
                  displaySettings: {
                    displayTemplate: 'DefaultImage',
                    settings: {
                      aspectRatio: 'auto',
                      loading: 'eager',
                      maxWidth: 'phone'
                    }
                  },
                  component: {
                    contentType: 'Image',
                    properties: {
                      AltText: 'Banking app',
                      Image: 'cms://content/IMAGE_KEY_HERE'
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

---

## Tips

1. **Get the structure first**: Always run `content-read.ts` to see current IDs and structure
2. **Generate UUIDs**: Use `crypto.randomUUID()` for new node IDs
3. **Validate JSON**: Use a JSON validator before sending
4. **Dry-run first**: Always test with `--dry-run` before `--confirm`
5. **Sections are special**: They use `component` not `displaySettings`
6. **Use versioned endpoint**: Always PATCH to `/content/{key}/versions/{version}`
