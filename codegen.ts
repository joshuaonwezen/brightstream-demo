import type { CodegenConfig } from '@graphql-codegen/cli';
import 'dotenv/config';

const OPTIMIZELY_GRAPH_GATEWAY = process.env.OPTIMIZELY_GRAPH_GATEWAY || 'https://cg.optimizely.com';
const OPTIMIZELY_GRAPH_SINGLE_KEY = process.env.OPTIMIZELY_GRAPH_SINGLE_KEY;

if (!OPTIMIZELY_GRAPH_SINGLE_KEY) {
    console.error('Error: OPTIMIZELY_GRAPH_SINGLE_KEY environment variable is required');
    process.exit(1);
}

// Check if we should generate SDK (requires CMS types to be synced)
// Set CODEGEN_SDK=true after running cms:sync
const generateSdk = process.env.CODEGEN_SDK === 'true';

const config: CodegenConfig = {
    overwrite: true,
    schema: `${OPTIMIZELY_GRAPH_GATEWAY}/content/v2?auth=${OPTIMIZELY_GRAPH_SINGLE_KEY}`,
    generates: {
        './__generated/graphql.schema.json': {
            plugins: ['introspection'],
        },
        './__generated/graphql.schema.graphql': {
            plugins: ['schema-ast'],
        },
        // SDK generation is conditional - only when CMS types are synced
        ...(generateSdk && {
            './__generated/sdk.ts': {
                documents: [
                    './src/graphql/**/*.graphql',
                    './src/cms/components/allComponents.graphql',
                ],
                plugins: [
                    'typescript',
                    'typescript-operations',
                    'typescript-generic-sdk',
                ],
                config: {
                    rawRequest: false,
                    inlineFragmentTypes: 'combine',
                    skipTypename: false,
                    exportFragmentSpreadSubTypes: true,
                    dedupeFragments: true,
                    preResolveTypes: true,
                },
            },
        }),
    },
};

export default config;
