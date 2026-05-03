export const SITE_PROFILE = {
  brandName: '张三',
  siteLabel: 'Personal Website',
  role: 'Frontend Engineer',
  summary: '我专注于构建高性能、注重体验的现代 Web 产品。',
  projectCtaLabel: '查看 Projects',
  techStack: 'React + Vite + TypeScript + Tailwind CSS v4',
} as const

export const NAV_ITEMS = [
  { href: '#home', label: '首页' },
  { href: '#projects', label: '项目' },
  { href: '#contact', label: '联系我' },
] as const

export const CONTENT_SECTIONS = [
  {
    id: 'contact',
    eyebrow: 'Contact',
    title: '联系我区域占位',
    description: '这里将放置邮箱、社交链接和合作方式，先确保导航目标完整可达。',
    content: '联系方式稍后补充',
  },
] as const
