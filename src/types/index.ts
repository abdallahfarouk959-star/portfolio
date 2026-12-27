import type { ReactNode } from 'react';

export interface Project {
  id: string;
  title: string;
  desc: string;
  fullDesc: string;
  tech: string[];
  link: string;
  image: string;
  clip: string;
  preview: string;
  color: string;
  ink: string;
  kind: string;
  credit?: { name: string; url: string };
  imageSize?: [number, number];
}

export interface Certificate {
  title: string;
  issuer: string;
  link?: string;
  image: string;
  preview: string;
}

export interface Social {
  icon: ReactNode;
  link: string;
  label: string;
}
