# Content Management API Reference

## Overview

The Optimizely Content Management API (CMA) provides full CRUD operations for content in Visual Builder. Unlike the read-only GraphQL Content Graph API, the CMA supports creating, updating, and deleting content.

## Base URL

```
https://api.cms.optimizely.com/preview3
```

Note: The `preview3` version includes experimental endpoints for content management.

## Authentication

### OAuth 2.0 Client Credentials Flow

**Token Endpoint:**
```
POST https://api.cms.optimizely.com/oauth/token
```

**Request:**
```http
POST /oauth/token HTTP/1.1
Host: api.cms.optimizely.com
Content-Type: application/x-www-form-urlencoded

grant_type=client_credentials&client_id={CLIENT_ID}&client_secret={CLIENT_SECRET}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 300
}
```

**Token Lifetime:** 300 seconds (5 minutes). Request new tokens as needed.

### Using the Token

All API requests require the Authorization header:
```http
Authorization: Bearer {access_token}
```

## CRITICAL: Endpoint Types

There are **two different PATCH endpoints** with **different response types**:

| Endpoint | Response Type | Has Composition? |
|----------|---------------|------------------|
| `PATCH /experimental/content/{key}` | `ContentMetadata` | **NO** |
| `PATCH /experimental/content/{key}/versions/{version}` | `ContentItem` | **YES** |

**IMPORTANT:** To update composition (Visual Builder structure), you MUST use the versioned endpoint!

## Content Endpoints

### Read Content (Metadata Only)

```http
GET /preview3/experimental/content/{contentKey}
```

Returns metadata only, no composition.

### Read Content Version (With Composition)

```http
GET /preview3/experimental/content/{contentKey}/versions/{version}
```

Returns full `ContentItem` including composition.

### List Versions

```http
GET /preview3/experimental/content/{contentKey}/versions?locales=en&statuses=draft
```

**Query Parameters:**
- `locales` - Filter by locales (comma-separated)
- `statuses` - Filter by status (`draft`, `published`, `scheduled`)

**Use this to get the version number for PATCH operations.**

### Update Metadata Only (NO Composition)

```http
PATCH /preview3/experimental/content/{contentKey}?locale=en
```

Updates only `ContentMetadata` - displayName, routeSegment, etc. **Cannot update composition!**

### Update Content Version (WITH Composition)

```http
PATCH /preview3/experimental/content/{contentKey}/versions/{version}?locale=en
```

Updates `ContentItem` - **this is the only endpoint that can update composition!**

**Headers:**
```http
Authorization: Bearer {token}
Content-Type: application/merge-patch+json
Accept: application/json
```

**Required Steps:**
1. Get the draft version number via List Versions
2. PATCH the versioned endpoint with composition

```typescript
// Step 1: Get draft version
const versionsResponse = await fetch(
  `${CMS_API_URL}/preview3/experimental/content/${key}/versions?locales=en&statuses=draft`,
  { headers: { Authorization: authHeader } }
);
const { items } = await versionsResponse.json();
const version = items[0].version;

// Step 2: PATCH versioned endpoint
const response = await fetch(
  `${CMS_API_URL}/preview3/experimental/content/${key}/versions/${version}?locale=en`,
  {
    method: 'PATCH',
    headers: {
      Authorization: authHeader,
      'Content-Type': 'application/merge-patch+json'
    },
    body: JSON.stringify({
      composition: {
        nodeType: 'experience',
        layoutType: 'outline',
        nodes: [/* Section nodes */]
      }
    })
  }
);
```

### Create Content

```http
POST /preview3/experimental/content
```

**Headers:**
```http
Authorization: Bearer {token}
Content-Type: application/json
Accept: application/json
```

**Body:**
```json
{
  "contentType": "BlankExperience",
  "displayName": "New Page",
  "locale": "en",
  "container": "{PARENT_CONTAINER_KEY}",
  "routeSegment": "new-page"
}
```

**Note:** Create page first, then PATCH the versioned endpoint to add composition.

### Delete Content

```http
DELETE /preview3/experimental/content/{contentKey}
```

## JSON Merge Patch

The API uses [JSON Merge Patch (RFC 7396)](https://datatracker.ietf.org/doc/html/rfc7396) for updates:

- **Set a field:** Include it with the new value
- **Remove a field:** Set it to `null`
- **Leave unchanged:** Omit the field

**Important:** Arrays are replaced entirely, not merged. Include the full array when updating.

## Content Structure

### ContentMetadata (from /content/{key})

```typescript
{
  key: string;              // Content GUID (no dashes)
  contentType: string;      // e.g., "BlankExperience"
  displayName: string;
  locale: string;
  status: string;           // draft | published
  container: string;        // Parent container key
  routeSegment: string;     // URL slug
  // NO composition field!
}
```

### ContentItem (from /content/{key}/versions/{version})

```typescript
{
  key: string;
  contentType: string;
  displayName: string;
  locale: string;
  version: string;
  status: string;
  composition: {            // ONLY in ContentItem!
    id: string;             // UUID with dashes
    displayName: string;
    nodeType: "experience";
    layoutType: "outline";
    nodes: SectionNode[];
  };
  properties: {};
}
```

### Composition Node Types

See `composition-structure.md` for detailed node structures.

| Node Type | Has displaySettings | Has component |
|-----------|---------------------|---------------|
| Section | No | Yes (BlankSection) |
| Row | Yes | No |
| Column | Yes | No |
| Component | Yes | Yes |

## HTTP Status Codes

| Code | Meaning | Common Cause |
|------|---------|--------------|
| 200 | Success | Request completed |
| 201 | Created | Content created |
| 400 | Bad Request | Invalid JSON or payload structure |
| 401 | Unauthorized | Invalid or expired token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Content key doesn't exist |
| 409 | Conflict | Concurrent edit collision |
| 422 | Unprocessable | Validation error |
| 500 | Server Error | Internal CMS error |

### Common 400 Error Messages

| Error Message | Cause | Fix |
|---------------|-------|-----|
| "NodeType is required for composition nodes" | Missing `nodeType` | Add `nodeType: 'component'` to component nodes |
| "Composition node is of type 'component' but does not have the required 'component' property" | Section missing component | Add `component: { contentType: 'BlankSection', properties: {} }` |
| "The DisplayTemplate field is required" | Row/Column/Component missing template | Add `displaySettings.displayTemplate` |
| "The value did not match the expected type" | Wrong displaySettings format | Use object format, not array |

## Rate Limiting

The API has rate limits. If you receive 429 responses:
- Wait and retry with exponential backoff
- Batch operations where possible
- Cache access tokens (valid for 5 minutes)

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `OPTIMIZELY_CMS_CLIENT_ID` | Yes | OAuth client ID |
| `OPTIMIZELY_CMS_CLIENT_SECRET` | Yes | OAuth client secret |
| `OPTIMIZELY_CMS_API_URL` | No | Override base URL |
| `OPTIMIZELY_GRAPH_SINGLE_KEY` | For path lookup | GraphQL read access |

## Getting API Credentials

1. Log into Optimizely CMS
2. Go to **Settings > API Keys**
3. Click **Create API Key**
4. Copy the Client ID and Client Secret
5. Add to your `.env` file

## Additional Resources

- [Optimizely CMS Content API Docs](https://docs.developers.optimizely.com/content-management-system/v1.0.0-CMS-SaaS/docs/manage-content-using-the-rest-api)
- [Authentication Guide](https://docs.developers.optimizely.com/content-management-system/v1.0.0-CMS-SaaS/reference/authentication-and-authorization)
