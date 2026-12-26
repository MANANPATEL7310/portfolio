import type { LearningSectionData } from '@/types'

export const learningData: LearningSectionData = {
  sectionTitle: 'Learning',
  viewAllLabel: 'All writings',
  viewAllPath: '/learning',
  homeLimit: 3,
  pageTitle: 'Learning & Technical Notes',
  pageSubtitle:
    'Visual engineering notes and guides covering AI/ML, Backend, DSA, Web & Computer Networking, Java, and JavaScript.',
  categories: [
    { id: 'all', label: 'All' },
    { id: 'AI/ML', label: 'AI/ML' },
    { id: 'Backend', label: 'Backend' },
    { id: 'DSA', label: 'DSA' },
    { id: 'Web Networking', label: 'Web Networking' },
    { id: 'Computer Networking', label: 'Computer Networking' },
    { id: 'Java Cheat Sheet', label: 'Java Cheat Sheet' },
    { id: 'JavaScript', label: 'JavaScript' },
  ],
  emptyCategoryMessage: 'Learning notes for this section will be added soon.',
  backToLearningLabel: 'Back to all writings',
  backToHomeLabel: 'Back to home',
  loadingMarkdownLabel: 'Loading article...',
  missingMarkdownLabel:
    'Full markdown file not uploaded yet (place .md files inside public/learning/<section>/). Showing summary notes below.',
  notFoundTitle: 'Article Not Found',
  notFoundSubtitle: 'The writing you requested does not exist in the centralized store.',
  items: [
    {
      id: 'learn-aiml-mcp',
      slug: 'model-context-protocol-mcp',
      title: 'Model Context Protocol (MCP) Architecture',
      date: 'Dec 2026',
      readTime: '8 min read',
      category: 'AI/ML',
      tags: ['AI/ML', 'MCP', 'LLM Tools', 'Agents'],
      summary:
        'How MCP standardizes LLM tool integration compared to standalone LLMs and custom function calling, complete with workflow diagrams and architecture.',
      markdownUrl: '/learning/AI-ML/MCP.md',
      content: [
        'Compares standalone LLMs, manual function-calling tool integration, and the standardized Model Context Protocol (MCP) architecture.',
      ],
      featured: true,
    },
    {
      id: 'learn-cn-how-internet-works',
      slug: 'how-the-internet-works-networking-guide',
      title: 'How the Internet Works: Complete Networking Guide',
      date: 'Dec 2026',
      readTime: '12 min read',
      category: 'Computer Networking',
      tags: ['Networking', 'OSI Model', 'TCP/IP', 'DNS & HTTPS'],
      summary:
        'End-to-end breakdown from device to web server covering LAN/WAN, OSI layers, IP/MAC/Ports, ARP, DHCP, DNS, TCP/UDP, and HTTPS security.',
      markdownUrl:
        '/learning/Computer-networking/How%20the%20Internet%20Works%20Complete%20Networking-Guide.md',
      content: [
        'Traces how data travels from a client device through local networks, ISPs, routers, DNS, TCP/UDP, and HTTPS to reach a web server.',
      ],
      featured: true,
    },
    {
      id: 'learn-dsa-binary-tree-recursion',
      slug: 'binary-tree-recursion-handbook',
      title: 'Binary Tree & Recursion Handbook (Java)',
      date: 'Dec 2026',
      readTime: '15 min read',
      category: 'DSA',
      tags: ['DSA', 'Java', 'Binary Tree', 'Recursion & DFS'],
      summary:
        'Complete Java guide to Binary Tree DFS recursion patterns—Shared State vs Return Value—with tree diagrams, templates, and problem breakdowns.',
      markdownUrl: '/learning/DSA/Binary%20Tree.md',
      content: [
        'Covers the two core DFS recursion patterns for Binary Trees and Graphs in Java: shared-state traversal vs bottom-up return-value aggregation.',
      ],
      featured: true,
    },
  ],
}
