import type {
  LearningArticle,
  LearningCategoryId,
  LearningSectionData,
} from '@/types'

type LearningFolder =
  | 'AI-ML'
  | 'Backend'
  | 'Computer-networking'
  | 'DSA'
  | 'Java-cheat-sheet'
  | 'JavaScript'
  | 'Web-networking'

interface NoteInput {
  id: string
  slug: string
  title: string
  category: Exclude<LearningCategoryId, 'all'>
  folder: LearningFolder
  file: string
  readTime: string
  tags: string[]
  summary: string
  featured?: boolean
  date?: string
}

function buildMarkdownUrl(folder: LearningFolder, file: string): string {
  return `/learning/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`
}

function createNote(input: NoteInput): LearningArticle {
  return {
    id: input.id,
    slug: input.slug,
    title: input.title,
    date: input.date ?? 'Dec 2026',
    readTime: input.readTime,
    category: input.category,
    tags: input.tags,
    summary: input.summary,
    markdownUrl: buildMarkdownUrl(input.folder, input.file),
    content: [input.summary],
    featured: input.featured ?? false,
  }
}

export const learningData: LearningSectionData = {
  sectionTitle: 'Learning',
  viewAllLabel: 'All writings',
  viewAllPath: '/learning',
  homeLimit: 3,
  pageSize: 9,
  pageTitle: 'Learning & Technical Notes',
  pageSubtitle:
    'Visual engineering notes and guides covering AI/ML, Backend, DSA, Web & Computer Networking, Java, and JavaScript.',
  searchLabel: 'Search learning notes',
  searchPlaceholder: 'Search notes by title, topic, or tag...',
  loadMoreLabel: 'Load more',
  noResultsMessage: 'No matching notes found. Try another keyword or section.',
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
    // AI/ML
    createNote({
      id: 'learn-aiml-mcp',
      slug: 'model-context-protocol-mcp',
      title: 'Model Context Protocol (MCP) Architecture',
      category: 'AI/ML',
      folder: 'AI-ML',
      file: 'MCP.md',
      readTime: '11 min read',
      tags: ['AI/ML', 'MCP', 'LLM Tools', 'Agents'],
      summary:
        'How MCP standardizes LLM tool integration compared to standalone LLMs and custom function calling, complete with workflow diagrams and architecture.',
      featured: true,
    }),
    createNote({
      id: 'learn-aiml-data-collection',
      slug: 'aiml-data-collection-techniques',
      title: 'Data Collection Techniques (Web Scraping & Datasets)',
      category: 'AI/ML',
      folder: 'AI-ML',
      file: 'Data collection.md',
      readTime: '1 min read',
      tags: ['AI/ML', 'Data Collection', 'Web Scraping'],
      summary:
        'Quick overview of sourcing ML datasets using public repositories like Kaggle/UCI and web scraping techniques.',
    }),
    createNote({
      id: 'learn-aiml-data-cleaning-order',
      slug: 'aiml-data-cleaning-order',
      title: 'Data Cleaning Order & Preprocessing Checklist',
      category: 'AI/ML',
      folder: 'AI-ML',
      file: 'Data_cleaning_order.md',
      readTime: '1 min read',
      tags: ['AI/ML', 'Data Cleaning', 'Preprocessing'],
      summary:
        'Recommended step-by-step order for cleaning datasets—from deduplication and missing values to outliers and feature scaling.',
    }),

    // Computer Networking
    createNote({
      id: 'learn-cn-how-internet-works',
      slug: 'how-the-internet-works-networking-guide',
      title: 'How the Internet Works: Complete Networking Guide',
      category: 'Computer Networking',
      folder: 'Computer-networking',
      file: 'How the Internet Works Complete Networking-Guide.md',
      readTime: '30 min read',
      tags: ['Networking', 'OSI Model', 'TCP/IP', 'DNS & HTTPS'],
      summary:
        'End-to-end breakdown from device to web server covering LAN/WAN, OSI layers, IP/MAC/Ports, ARP, DHCP, DNS, TCP/UDP, and HTTPS security.',
      featured: true,
    }),
    createNote({
      id: 'learn-cn-datalink-physical-mac',
      slug: 'datalink-physical-layer-mac-addressing',
      title: 'Data Link Layer, Physical Layer & MAC Addressing',
      category: 'Computer Networking',
      folder: 'Computer-networking',
      file: 'DataLink Layer & Physical Layer & MAC addr.md',
      readTime: '11 min read',
      tags: ['Networking', 'Data Link Layer', 'MAC Address', 'OSI'],
      summary:
        'Deep dive into Layer 1 & Layer 2 roles, Ethernet frames, MAC addressing, switching, and physical signal transmission.',
    }),

    // DSA
    createNote({
      id: 'learn-dsa-binary-tree-recursion',
      slug: 'binary-tree-recursion-handbook',
      title: 'Binary Tree & Recursion Handbook (Java)',
      category: 'DSA',
      folder: 'DSA',
      file: 'Binary Tree.md',
      readTime: '15 min read',
      tags: ['DSA', 'Java', 'Binary Tree', 'Recursion & DFS'],
      summary:
        'Complete Java guide to Binary Tree DFS recursion patterns—Shared State vs Return Value—with tree diagrams, templates, and problem breakdowns.',
      featured: true,
    }),
    createNote({
      id: 'learn-dsa-recursion-identification',
      slug: 'recursion-problem-identification-guide',
      title: 'How to Identify & Solve Recursion Problems',
      category: 'DSA',
      folder: 'DSA',
      file: 'Reccursion problem identification in any que..md',
      readTime: '7 min read',
      tags: ['DSA', 'Recursion', 'Problem Solving'],
      summary:
        'Mental models for recognizing recursive structure across trees, linked lists, graphs, and backtracking problems.',
    }),
    createNote({
      id: 'learn-dsa-recursion-viz',
      slug: 'recursion-visualization-notes',
      title: 'Recursion Visualization & Call Stack Notes',
      category: 'DSA',
      folder: 'DSA',
      file: 'Reccursion.md',
      readTime: '4 min read',
      tags: ['DSA', 'Recursion', 'Call Stack'],
      summary:
        'Visual walkthrough of recursive call stacks, base cases, and execution flow.',
    }),
    createNote({
      id: 'learn-dsa-backtracking',
      slug: 'recursion-and-backtracking-notes',
      title: 'Recursion & Backtracking Patterns',
      category: 'DSA',
      folder: 'DSA',
      file: 'Backtracking.md',
      readTime: '5 min read',
      tags: ['DSA', 'Backtracking', 'Recursion'],
      summary:
        'When to use direct recursion vs backtracking with choose-explore-unchoose templates.',
    }),
    createNote({
      id: 'learn-dsa-binary-search',
      slug: 'binary-search-templates-complete-notes',
      title: 'Binary Search Templates & Bounds',
      category: 'DSA',
      folder: 'DSA',
      file: 'Binary Search.md',
      readTime: '4 min read',
      tags: ['DSA', 'Binary Search', 'Templates'],
      summary:
        'Reusable binary search templates for exact match, lower/upper bounds, and search on answer.',
    }),
    createNote({
      id: 'learn-dsa-greedy',
      slug: 'greedy-algorithm-complete-notes',
      title: 'Greedy Algorithm Patterns & Notes',
      category: 'DSA',
      folder: 'DSA',
      file: 'Greedy Technique.md',
      readTime: '12 min read',
      tags: ['DSA', 'Greedy', 'Algorithms'],
      summary:
        'Core greedy intuition, interval scheduling, sorting strategies, and classic problem patterns.',
    }),
    createNote({
      id: 'learn-dsa-linked-list',
      slug: 'linked-list-traversal-notes',
      title: 'Linked List Traversal & Pointer Rules',
      category: 'DSA',
      folder: 'DSA',
      file: 'Linked-List.md',
      readTime: '6 min read',
      tags: ['DSA', 'Linked List', 'Pointers'],
      summary:
        'Pointer manipulation rules, dummy nodes, fast/slow pointers, and reversal patterns.',
    }),
    createNote({
      id: 'learn-dsa-permutation-combination',
      slug: 'permutation-and-combination-recursion',
      title: 'Permutations & Combinations with Recursion',
      category: 'DSA',
      folder: 'DSA',
      file: 'Permutation&Combination.md',
      readTime: '6 min read',
      tags: ['DSA', 'Permutations', 'Combinations'],
      summary:
        'Mathematical intuition and recursive decision trees for subsets, combinations, and permutations.',
    }),
    createNote({
      id: 'learn-dsa-time-space-complexity',
      slug: 'time-and-space-complexity-notes',
      title: 'Time & Space Complexity Analysis (DSA)',
      category: 'DSA',
      folder: 'DSA',
      file: 'Time & Space complexity.md',
      readTime: '10 min read',
      tags: ['DSA', 'Big-O', 'Complexity'],
      summary:
        'How to evaluate Big-O time and auxiliary space complexity across loops, recursion, and data structures.',
    }),
    createNote({
      id: 'learn-dsa-conversion-cheat-sheet',
      slug: 'java-data-structure-conversions-cheat-sheet',
      title: 'Java Data Structure Conversions Cheat Sheet',
      category: 'DSA',
      folder: 'DSA',
      file: 'CONVERSION CHEAT SHEET.md',
      readTime: '7 min read',
      tags: ['DSA', 'Java', 'Conversions'],
      summary:
        'Quick Java reference for converting between arrays, Lists, Sets, Strings, and primitive collections.',
    }),
    createNote({
      id: 'learn-dsa-built-in-methods',
      slug: 'java-built-in-methods-stringbuilder',
      title: 'Java Built-in Methods & StringBuilder Reference',
      category: 'DSA',
      folder: 'DSA',
      file: 'built-in methods.md',
      readTime: '4 min read',
      tags: ['DSA', 'Java', 'StringBuilder'],
      summary:
        'Essential Java String, StringBuilder, Character, and Collections utility methods for coding interviews.',
    }),
    createNote({
      id: 'learn-dsa-oop',
      slug: 'java-oop-complete-notes',
      title: 'Java Object-Oriented Programming (OOP) Notes',
      category: 'DSA',
      folder: 'DSA',
      file: 'OOP.md',
      readTime: '6 min read',
      tags: ['Java', 'OOP', 'Fundamentals'],
      summary:
        'Complete notes on classes, encapsulation, inheritance, polymorphism, abstraction, and interfaces in Java.',
    }),

    // Web Networking
    createNote({
      id: 'learn-webnet-00-index',
      slug: 'web-and-backend-networking-index',
      title: '00 · Web & Backend Networking Index',
      category: 'Web Networking',
      folder: 'Web-networking',
      file: '00 - Web and Backend Networking Index.md',
      readTime: '3 min read',
      tags: ['Web Networking', 'Architecture', 'Index'],
      summary:
        'Roadmap and index covering proxies, CDNs, HTTP/DNS, RPC/gRPC, WebSockets, CORS, and WebRTC.',
    }),
    createNote({
      id: 'learn-webnet-01-proxy',
      slug: 'forward-and-reverse-proxy',
      title: '01 · Forward Proxy & Reverse Proxy',
      category: 'Web Networking',
      folder: 'Web-networking',
      file: '01 - Forward and Reverse Proxy.md',
      readTime: '6 min read',
      tags: ['Web Networking', 'Proxy', 'Nginx'],
      summary:
        'Differences, request flow diagrams, TLS termination, caching, and security roles of forward vs reverse proxies.',
    }),
    createNote({
      id: 'learn-webnet-02-lb-cdn',
      slug: 'load-balancer-and-cdn',
      title: '02 · Load Balancer & CDN',
      category: 'Web Networking',
      folder: 'Web-networking',
      file: '02 - Load Balancer and CDN.md',
      readTime: '7 min read',
      tags: ['Web Networking', 'Load Balancing', 'CDN'],
      summary:
        'Scaling backend services with L4/L7 load balancing algorithms, health checks, and edge CDN caching.',
    }),
    createNote({
      id: 'learn-webnet-03-http-dns',
      slug: 'http-versions-and-dns-records',
      title: '03 · HTTP Versions & DNS Records',
      category: 'Web Networking',
      folder: 'Web-networking',
      file: '03 - HTTP Versions and DNS Records.md',
      readTime: '8 min read',
      tags: ['Web Networking', 'HTTP/2', 'HTTP/3', 'DNS'],
      summary:
        'Evolution from HTTP/1.1 to HTTP/2 multiplexing and HTTP/3 QUIC alongside A, AAAA, CNAME, MX, and TXT records.',
    }),
    createNote({
      id: 'learn-webnet-04-rest-rpc-grpc-sse',
      slug: 'rest-rpc-grpc-and-sse',
      title: '04 · REST, RPC, gRPC & Server-Sent Events',
      category: 'Web Networking',
      folder: 'Web-networking',
      file: '04 - REST RPC gRPC and Server Sent Events.md',
      readTime: '7 min read',
      tags: ['Web Networking', 'REST', 'gRPC', 'SSE'],
      summary:
        'Comparing REST, JSON-RPC, Protobuf-backed gRPC, and one-way real-time Server-Sent Events (SSE).',
    }),
    createNote({
      id: 'learn-webnet-05-sockets-websockets',
      slug: 'sockets-and-websockets',
      title: '05 · Sockets & WebSockets',
      category: 'Web Networking',
      folder: 'Web-networking',
      file: '05 - Sockets and WebSockets.md',
      readTime: '8 min read',
      tags: ['Web Networking', 'WebSockets', 'Real-Time'],
      summary:
        'Full-duplex browser communication from TCP sockets and HTTP upgrade handshakes to WebSocket scaling.',
    }),
    createNote({
      id: 'learn-webnet-06-cors',
      slug: 'cors-and-connection-management',
      title: '06 · CORS & Connection Management',
      category: 'Web Networking',
      folder: 'Web-networking',
      file: '06 - CORS and Connection Management.md',
      readTime: '8 min read',
      tags: ['Web Networking', 'CORS', 'Security'],
      summary:
        'How browser Same-Origin Policy, preflight OPTIONS requests, credentials, and keep-alive connections work.',
    }),
    createNote({
      id: 'learn-webnet-07-stun-turn-ice',
      slug: 'stun-turn-and-ice',
      title: '07 · STUN, TURN & ICE (NAT Traversal)',
      category: 'Web Networking',
      folder: 'Web-networking',
      file: '07 - STUN TURN and ICE.md',
      readTime: '8 min read',
      tags: ['Web Networking', 'STUN', 'TURN', 'ICE'],
      summary:
        'How peer-to-peer applications discover public endpoints and traverse symmetric NATs and firewalls.',
    }),
    createNote({
      id: 'learn-webnet-08-webrtc',
      slug: 'webrtc-complete-guide',
      title: '08 · WebRTC Complete Real-Time Communication Guide',
      category: 'Web Networking',
      folder: 'Web-networking',
      file: '08 - WebRTC Complete Guide.md',
      readTime: '24 min read',
      tags: ['Web Networking', 'WebRTC', 'SFU/MCU'],
      summary:
        'Complete guide from signaling, SDP, and DTLS/SRTP encryption to P2P, SFU, and MCU media architectures.',
    }),

    // Backend
    createNote({
      id: 'learn-backend-nodejs',
      slug: 'nodejs-runtime-and-modules',
      title: 'Node.js Runtime, Modules & Event Loop',
      category: 'Backend',
      folder: 'Backend',
      file: 'Node.js.md',
      readTime: '11 min read',
      tags: ['Backend', 'Node.js', 'npm'],
      summary:
        'Core Node.js REPL, module system, npm packages, and server-side JavaScript fundamentals.',
    }),
    createNote({
      id: 'learn-backend-expressjs',
      slug: 'expressjs-routing-and-middleware',
      title: 'Express.js Routing & Middleware Notes',
      category: 'Backend',
      folder: 'Backend',
      file: 'Express.js.md',
      readTime: '11 min read',
      tags: ['Backend', 'Express.js', 'Middleware'],
      summary:
        'Handling requests, path/query parameters, routing, and building Express server pipelines.',
    }),
    createNote({
      id: 'learn-backend-rest-api',
      slug: 'rest-api-crud-routes-reference',
      title: 'REST API CRUD Routes Reference',
      category: 'Backend',
      folder: 'Backend',
      file: 'REST API.md',
      readTime: '1 min read',
      tags: ['Backend', 'REST API', 'CRUD'],
      summary:
        'Quick Express REST API snippet covering resource endpoints and DELETE route handling.',
    }),
    createNote({
      id: 'learn-backend-ejs',
      slug: 'ejs-embedded-javascript-templates',
      title: 'EJS (Embedded JavaScript Templates) Guide',
      category: 'Backend',
      folder: 'Backend',
      file: 'EJS.md',
      readTime: '11 min read',
      tags: ['Backend', 'EJS', 'Templating'],
      summary:
        'Server-side rendering with Express and EJS views, interpolation tags, partials, and passing data.',
    }),

    // Java Cheat Sheet
    createNote({
      id: 'learn-java-00-readme',
      slug: 'java-dsa-cheat-sheet-overview',
      title: 'Java DSA Cheat Sheet: Overview & Index',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: 'README.md',
      readTime: '2 min read',
      tags: ['Java', 'DSA', 'Cheat Sheet'],
      summary:
        'Master index of copy-paste Java syntax and LeetCode templates distilled from 400+ accepted Java solutions.',
    }),
    createNote({
      id: 'learn-java-01-fundamentals',
      slug: 'java-cheat-sheet-01-fundamentals',
      title: '01 · Java Fundamentals',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '01-Java-Fundamentals.md',
      readTime: '7 min read',
      tags: ['Java', 'Fundamentals', 'Syntax'],
      summary:
        'Primitives, wrappers, Math utilities, bitwise operators, fast I/O, and core Java syntax for DSA.',
    }),
    createNote({
      id: 'learn-java-02-arrays',
      slug: 'java-cheat-sheet-02-arrays',
      title: '02 · Arrays Cheat Sheet',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '02-Arrays.md',
      readTime: '6 min read',
      tags: ['Java', 'Arrays', 'Prefix Sum'],
      summary:
        '1D/2D array patterns, ArrayList operations, prefix sums, matrix traversal, and in-place tricks.',
    }),
    createNote({
      id: 'learn-java-03-strings',
      slug: 'java-cheat-sheet-03-strings-stringbuilder',
      title: '03 · Strings & StringBuilder',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '03-Strings-StringBuilder.md',
      readTime: '5 min read',
      tags: ['Java', 'Strings', 'StringBuilder'],
      summary:
        'Character math, frequency arrays, palindrome helpers, and efficient StringBuilder manipulation.',
    }),
    createNote({
      id: 'learn-java-04-sorting',
      slug: 'java-cheat-sheet-04-sorting',
      title: '04 · Sorting & Comparators',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '04-Sorting.md',
      readTime: '6 min read',
      tags: ['Java', 'Sorting', 'Comparators'],
      summary:
        'Arrays.sort, Collections.sort, lambda comparators, custom objects, and interval sorting templates.',
    }),
    createNote({
      id: 'learn-java-05-hashmap-hashset',
      slug: 'java-cheat-sheet-05-hashmap-hashset',
      title: '05 · HashMap & HashSet',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '05-HashMap-HashSet.md',
      readTime: '6 min read',
      tags: ['Java', 'HashMap', 'HashSet'],
      summary:
        'Frequency maps, getOrDefault, computeIfAbsent, entrySet iteration, and O(1) lookup patterns.',
    }),
    createNote({
      id: 'learn-java-06-stack-queue-deque',
      slug: 'java-cheat-sheet-06-stack-queue-deque',
      title: '06 · Stack, Queue & Deque',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '06-Stack-Queue-Deque.md',
      readTime: '5 min read',
      tags: ['Java', 'Stack', 'Queue', 'Monotonic Stack'],
      summary:
        'ArrayDeque usage, monotonic stack/queue templates, BFS queues, and expression parsing.',
    }),
    createNote({
      id: 'learn-java-07-priorityqueue-heap',
      slug: 'java-cheat-sheet-07-priorityqueue-heap',
      title: '07 · PriorityQueue & Heap',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '07-PriorityQueue-Heap.md',
      readTime: '3 min read',
      tags: ['Java', 'Heap', 'PriorityQueue'],
      summary:
        'Min-heap, max-heap, custom pair comparators, Top-K elements, and two-heaps median pattern.',
    }),
    createNote({
      id: 'learn-java-08-linkedlists',
      slug: 'java-cheat-sheet-08-linked-lists',
      title: '08 · Linked Lists Templates',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '08-LinkedLists.md',
      readTime: '7 min read',
      tags: ['Java', 'Linked List', 'Two Pointers'],
      summary:
        'Dummy head, slow/fast cycle detection, reversal, merge sorted lists, and LRU-style node patterns.',
    }),
    createNote({
      id: 'learn-java-09-trees-bst',
      slug: 'java-cheat-sheet-09-trees-bst',
      title: '09 · Trees & Binary Search Trees',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '09-Trees-BST.md',
      readTime: '8 min read',
      tags: ['Java', 'Trees', 'BST'],
      summary:
        'DFS/BFS traversals, level-order queues, LCA, diameter, serialization, and BST validation templates.',
    }),
    createNote({
      id: 'learn-java-10-graphs',
      slug: 'java-cheat-sheet-10-graphs',
      title: '10 · Graphs, BFS, DFS & Shortest Paths',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '10-Graphs.md',
      readTime: '10 min read',
      tags: ['Java', 'Graphs', 'Dijkstra', 'Union-Find'],
      summary:
        'Adjacency lists, grid BFS/DFS, topological sort (Kahn), Disjoint Set Union, and Dijkstra templates.',
    }),
    createNote({
      id: 'learn-java-11-recursion-backtracking',
      slug: 'java-cheat-sheet-11-recursion-backtracking',
      title: '11 · Recursion & Backtracking',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '11-Recursion-Backtracking.md',
      readTime: '7 min read',
      tags: ['Java', 'Backtracking', 'Subsets'],
      summary:
        'Subsets, permutations, combination sum, pruning duplicates, and 2D grid backtracking templates.',
    }),
    createNote({
      id: 'learn-java-12-bs-tp-sw',
      slug: 'java-cheat-sheet-12-binary-search-two-pointers-sliding-window',
      title: '12 · Binary Search, Two Pointers & Sliding Window',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '12-BinarySearch-TwoPointers-SlidingWindow.md',
      readTime: '9 min read',
      tags: ['Java', 'Sliding Window', 'Two Pointers'],
      summary:
        'Fixed and variable sliding window templates, two-sum sorted pointers, and monotonic binary search.',
    }),
    createNote({
      id: 'learn-java-13-dp',
      slug: 'java-cheat-sheet-13-dynamic-programming',
      title: '13 · Dynamic Programming Templates',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '13-Dynamic-Programming.md',
      readTime: '7 min read',
      tags: ['Java', 'Dynamic Programming', 'DP'],
      summary:
        '1D/2D DP, 0/1 & unbounded knapsack, LCS/LIS, and memoization-to-tabulation conversion snippets.',
    }),
    createNote({
      id: 'learn-java-14-leetcode-templates',
      slug: 'java-cheat-sheet-14-leetcode-java-templates',
      title: '14 · LeetCode Java Templates',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '14-LeetCode-Java-Templates.md',
      readTime: '3 min read',
      tags: ['Java', 'LeetCode', 'Templates'],
      summary:
        'Ready-to-paste boilerplate skeletons for common LeetCode contest and interview patterns.',
    }),
    createNote({
      id: 'learn-java-15-master-quick-ref',
      slug: 'java-cheat-sheet-15-master-quick-reference',
      title: '15 · Master Quick Reference',
      category: 'Java Cheat Sheet',
      folder: 'Java-cheat-sheet',
      file: '15-Master-Quick-Reference.md',
      readTime: '12 min read',
      tags: ['Java', 'Quick Reference', 'Interview Prep'],
      summary:
        'Consolidated single-page Java DSA syntax, complexity, and API quick reference.',
    }),

    // JavaScript
    createNote({
      id: 'learn-js-basics',
      slug: 'basics-of-javascript',
      title: 'Basics of JavaScript (Variables, Scope & Types)',
      category: 'JavaScript',
      folder: 'JavaScript',
      file: 'Basic Of JavaScript.md',
      readTime: '8 min read',
      tags: ['JavaScript', 'Fundamentals', 'ES6'],
      summary:
        'Core JavaScript fundamentals covering variables, data types, operators, functions, arrays, and objects.',
    }),
    createNote({
      id: 'learn-js-promise-async',
      slug: 'promises-call-stack-and-async-javascript',
      title: 'Promises, Call Stack & Async JavaScript',
      category: 'JavaScript',
      folder: 'JavaScript',
      file: 'Promise & Async Js.md',
      readTime: '26 min read',
      tags: ['JavaScript', 'Async/Await', 'Promises', 'Event Loop'],
      summary:
        'In-depth guide to the JS call stack, callback queue, microtasks, Promises, chaining, and async/await.',
    }),
    createNote({
      id: 'learn-js-strings',
      slug: 'javascript-strings-and-methods',
      title: 'JavaScript Strings & Methods',
      category: 'JavaScript',
      folder: 'JavaScript',
      file: 'Strings.md',
      readTime: '1 min read',
      tags: ['JavaScript', 'Strings'],
      summary:
        'Concise notes on JavaScript string types, template literals, and essential string methods.',
    }),
  ],
}
