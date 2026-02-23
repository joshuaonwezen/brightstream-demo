/**
 * Component Registry - Story 2.6
 * Maps CMS content type names to component info
 *
 * Note: The actual component resolution happens in _Components.astro
 * This module provides utility functions for registry inspection
 */

// Registry of all registered component types
const registeredTypes = [
  'HeroComponent',
  'HeroElement',
  'CardComponent',
  'CardElement',
  'GridComponent',
  'GridElement',
  'CarouselComponent',
  'CarouselElement',
  'CollapseComponent',
  'CollapseElement',
  'CallToActionComponent',
  'CallToActionElement',
  'CTAComponent',
  'CTAElement',
  'ButtonComponent',
  'ButtonElement',
  'ImageComponent',
  'ImageElement',
  'TextComponent',
  'TextElement',
  'ParagraphComponent',
  'ParagraphElement',
  'DividerComponent',
  'DividerElement',
  'TestimonialComponent',
  'TestimonialElement',
  'StatsComponent',
  'StatsElement',
  'MyAccountDashboardComponent',
  'MyAccountDashboardElement',
] as const;

export type RegisteredComponentType = typeof registeredTypes[number];

/**
 * Check if a content type is registered
 */
export function hasComponent(typeName: string): boolean {
  return registeredTypes.includes(typeName as RegisteredComponentType);
}

/**
 * Get all registered component type names
 */
export function getRegisteredTypes(): readonly string[] {
  return registeredTypes;
}

/**
 * Get the canonical type name (remove Element/Component suffix variations)
 */
export function getCanonicalType(typeName: string): string {
  return typeName
    .replace(/Element$/, '')
    .replace(/Component$/, '');
}

/**
 * Check if two type names refer to the same component
 */
export function isSameComponent(typeA: string, typeB: string): boolean {
  return getCanonicalType(typeA) === getCanonicalType(typeB);
}
