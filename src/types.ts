/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  projectType: string;
  content: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "layanan" | "biaya" | "waktu";
}

export interface ProjectData {
  id: string;
  title: string;
  location: string;
  timeline: string;
  challenges: string;
  solutions: string;
  beforeImg: string;
  afterImg: string;
  gallery: string[];
}

export interface ServiceData {
  id: string;
  title: string;
  description: string;
  image: string;
  iconName: string; // lucide icon name representation
  features: string[];
}
