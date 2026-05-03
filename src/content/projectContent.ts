import lensArchiveScreenshot from '../assets/projects/lens-archive.svg'
import orbitStudioScreenshot from '../assets/projects/orbit-studio.svg'
import pulseCommerceScreenshot from '../assets/projects/pulse-commerce.svg'
import signalBoardScreenshot from '../assets/projects/signal-board.svg'

export type ProjectItem = {
  id: string
  imageAlt: string
  imageSrc?: string
  insight: string
  githubUrl: string
  name: string
}

export const PROJECT_SECTION_CONTENT = {
  eyebrow: 'Projects',
  title: '精选项目展示',
  description:
    '这里展示一组可替换的占位项目数据，用来验证卡片布局、截图加载、GitHub 外链和整体浏览节奏。',
  helper: '当前项目内容可直接替换为你的真实作品资料与截图资源。',
} as const

export const PROJECTS: ProjectItem[] = [
  {
    id: 'signal-board',
    imageAlt: 'Signal Board 项目截图占位',
    imageSrc: signalBoardScreenshot,
    insight: '围绕实时数据面板设计的信息架构练习，重点验证高密度指标在单页中的层级组织方式。',
    githubUrl: 'https://github.com/placeholder/signal-board',
    name: 'Signal Board',
  },
  {
    id: 'pulse-commerce',
    imageAlt: 'Pulse Commerce 项目截图占位',
    imageSrc: pulseCommerceScreenshot,
    insight: '面向转化效率的电商前台改版概念稿，关注商品流、行动入口和首屏视觉抓手的平衡。',
    githubUrl: 'https://github.com/placeholder/pulse-commerce',
    name: 'Pulse Commerce',
  },
  {
    id: 'orbit-studio',
    imageAlt: 'Orbit Studio 项目截图占位',
    imageSrc: orbitStudioScreenshot,
    insight: '为创意工作流构建的运营后台原型，主要探索复杂模块在深浅主题中的稳定展示。',
    githubUrl: 'https://github.com/placeholder/orbit-studio',
    name: 'Orbit Studio',
  },
  {
    id: 'lens-archive',
    imageAlt: 'Lens Archive 项目截图占位',
    imageSrc: lensArchiveScreenshot,
    insight: '内容型资料库界面实验，重点演练媒体预览、说明文字与外链操作在卡片中的协同关系。',
    githubUrl: 'https://github.com/placeholder/lens-archive',
    name: 'Lens Archive',
  },
]
