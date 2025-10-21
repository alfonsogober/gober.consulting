// Generic types for the application

export interface Link {
  name: string;
  url: string;
  logo?: string;
  active: boolean;
}

export interface PageProps {
  title?: string;
  description?: string;
}

export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}
