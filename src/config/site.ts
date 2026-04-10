import {
  BarChart3,
  Calculator,
  Home,
  Search,
  Star,
  Activity,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
}

export const siteConfig = {
  name: 'Volaire',
  tagline: 'Inteligência de mercado para todos',
  description:
    'Acompanhe, analise e entenda o mercado de criptoativos de forma simples, clara e em tempo real.',
  nav: [
    {
      label: 'Início',
      href: '/',
      icon: Home,
      description: 'Visão geral do mercado',
    },
    {
      label: 'Explorar',
      href: '/explorer',
      icon: Search,
      description: 'Pesquise qualquer criptoativo',
    },
    {
      label: 'Comparar',
      href: '/compare',
      icon: BarChart3,
      description: 'Compare ativos lado a lado',
    },
    {
      label: 'Simulador',
      href: '/simulator',
      icon: Calculator,
      description: 'Simule investimentos com dados reais',
    },
    {
      label: 'Minha Lista',
      href: '/watchlist',
      icon: Star,
      description: 'Ativos que você está acompanhando',
    },
    {
      label: 'Sistema',
      href: '/status',
      icon: Activity,
      description: 'Status e disponibilidade',
    },
  ] satisfies NavItem[],
};
