
import React from 'react';
import { Cpu, Palette, ShoppingCart, Code, TrendingUp } from 'lucide-react';
import { Service, Course, Project } from './types';

export const SERVICES: Service[] = [
  {
    id: 'ai-automation',
    title: 'AI Automation',
    description: 'Streamline your workflows with custom AI agents and intelligent process automation.',
    icon: 'cpu'
  },
  {
    id: 'branding',
    title: 'Graphics Design & Branding',
    description: 'High-end visual identities that resonate with your target audience and build trust.',
    icon: 'palette'
  },
  {
    id: 'ecommerce',
    title: 'Ecommerce Development',
    description: 'Conversion-optimized online stores built on Shopify, WooCommerce, or custom stacks.',
    icon: 'shopping-cart'
  },
  {
    id: 'web-dev',
    title: 'Web & App Programming',
    description: 'Scalable, fast, and responsive digital products tailored to your business goals.',
    icon: 'code'
  },
  {
    id: 'seo-growth',
    title: 'SEO & Growth Marketing',
    description: 'Data-driven strategies to dominate search results and scale your revenue.',
    icon: 'trending-up'
  }
];

export const COURSES: Course[] = [
  {
    id: 'course-ai',
    title: 'AI Automation Course',
    skillLevel: 'Beginner',
    outcome: 'Build & sell AI agents for businesses.',
    duration: '8 Weeks',
    image: 'https://picsum.photos/seed/ai-course/600/400',
    price: '$499'
  },
  {
    id: 'course-design',
    title: 'Graphics Design Mastery',
    skillLevel: 'Beginner',
    outcome: 'Master visual branding and high-ticket design.',
    duration: '6 Weeks',
    image: 'https://picsum.photos/seed/design-course/600/400',
    price: '$299'
  },
  {
    id: 'course-ecommerce',
    title: 'Ecommerce Business Blueprint',
    skillLevel: 'Intermediate',
    outcome: 'Launch a profitable online store from scratch.',
    duration: '10 Weeks',
    image: 'https://picsum.photos/seed/ecom-course/600/400',
    price: '$599'
  },
  {
    id: 'course-seo',
    title: 'SEO & Freelancing Mastery',
    skillLevel: 'Beginner',
    outcome: 'Rank sites and close high-ticket SEO clients.',
    duration: '6 Weeks',
    image: 'https://picsum.photos/seed/seo-course/600/400',
    price: '$349'
  }
];

export const PORTFOLIO: Project[] = [
  {
    id: 'p1',
    title: 'SaaS AI Integration',
    category: 'AI Automation',
    problem: 'Manual customer support was draining resources and increasing response times.',
    solution: 'Implemented a custom RAG-based AI chatbot that handles 80% of routine queries.',
    result: '45% reduction in support costs and 99% faster response times.',
    image: 'https://picsum.photos/seed/port1/800/600'
  },
  {
    id: 'p2',
    title: 'Luxura Branding',
    category: 'Branding',
    problem: 'An established brand felt outdated and was losing market share to younger competitors.',
    solution: 'A complete visual overhaul including a premium logo system and minimalist design language.',
    result: '30% increase in brand sentiment and 15% growth in premium sales.',
    image: 'https://picsum.photos/seed/port2/800/600'
  }
];

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Courses', path: '/courses' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' }
];
