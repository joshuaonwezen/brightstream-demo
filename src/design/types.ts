// Base types for design components - NO GraphQL types

export interface LinkProps {
  text: string;
  href: string;
  style?: 'btn-dark' | 'btn-outline-dark' | 'btn-prism' | 'btn-ghost';
  external?: boolean;
}

export interface HeroProps {
  heading: string;
  subHeading?: string;
  body?: string;
  backgroundImage?: string;
  backgroundVideo?: string;
  links?: LinkProps[];
  height?: 'small' | 'medium' | 'large';
  textPlacement?: 'left' | 'center' | 'right';
  overlayOpacity?: number;
}

export interface CardProps {
  heading: string;
  subHeading?: string;
  body?: string;
  image?: string;
  imageAlt?: string;
  links?: LinkProps[];
  layout?: 'text-below' | 'text-above' | 'text-left' | 'text-right' | 'overlay';
  hoverEffect?: 'none' | 'zoom' | 'subtle';
}

export interface GridProps {
  items: unknown[];
  columns?: 1 | 2 | 3 | 4 | 6;
  gap?: 'small' | 'medium' | 'large';
  variant?: 'standard' | 'bento';
}

export interface CarouselProps {
  items: CarouselItem[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
}

export interface CarouselItem {
  content: string;
  author?: string;
  role?: string;
  image?: string;
}

export interface CollapseProps {
  items: CollapseItem[];
  allowMultiple?: boolean;
  defaultOpen?: number[];
}

export interface CollapseItem {
  title: string;
  content: string;
}

export interface CallToActionProps {
  heading: string;
  body?: string;
  links?: LinkProps[];
  background?: 'default' | 'primary' | 'secondary' | 'accent';
}

export interface ButtonProps {
  text: string;
  href?: string;
  style?: 'btn-dark' | 'btn-outline-dark' | 'btn-prism' | 'btn-ghost';
  size?: 'sm' | 'md' | 'lg';
  external?: boolean;
}

export interface ImageProps {
  src: string;
  alt: string;
  aspectRatio?: '16:9' | '4:3' | '1:1' | '3:2';
  objectFit?: 'cover' | 'contain';
  lazy?: boolean;
}

export interface TextProps {
  content: string;
  variant?: 'display-1' | 'display-2' | 'heading-1' | 'heading-2' | 'heading-3' | 'body-lg' | 'body' | 'body-sm';
  align?: 'left' | 'center' | 'right';
}

export interface ParagraphProps {
  html: string;
}

export interface DividerProps {
  style?: 'solid' | 'dashed' | 'gradient';
  spacing?: 'small' | 'medium' | 'large';
}

export interface StatItem {
  value: string;
  label: string;
}

export interface StatsProps {
  items: StatItem[];
  alignment?: 'left' | 'center';
  size?: 'default' | 'large';
}
