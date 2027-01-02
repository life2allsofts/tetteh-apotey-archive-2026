export type ThemeId = 'paper' | 'midnight' | 'emerald' | 'crimson' | 'amber';

export type VerificationTier =
  | 'implemented'
  | 'demonstrated'
  | 'experimentally-validated'
  | 'under-development';

export type TimelineCategory =
  | 'all'
  | 'research'
  | 'ai'
  | 'build'
  | 'credential'
  | 'licence';

export type TimelineQuarter = 'all' | 'pre-2026' | 'Q1' | 'Q2' | 'Q3' | 'Q4';

export interface TimelineEvent {
  id: string;
  date: string;
  displayDate: string;
  quarter: Exclude<TimelineQuarter, 'all'>;
  title: string;
  summary: string;
  details: string;
  category: Exclude<TimelineCategory, 'all'>;
  statusLabel: string;
  sourceId: string;
  link?: {
    label: string;
    url: string;
  };
}

export interface ProjectItem {
  id: string;
  name: string;
  formerName?: string;
  category: 'Geospatial' | 'RAG & AI' | 'Classical ML' | 'Coursework' | 'Mobile & Data';
  period: string;
  summary: string;
  details: string;
  techStack: string[];
  tier: VerificationTier;
  metrics: string[];
  lessons: string;
  liveUrl?: string;
  repoUrl?: string;
  sourceId: string;
}

export interface SpaceItem {
  index: number;
  name: string;
  date: string;
  tag: string;
  notes: string;
  url: string;
}

export interface ResearchPaper {
  id: string;
  order: string;
  title: string;
  subtitle: string;
  date: string;
  venue: string;
  version?: string;
  doi?: string;
  doiUrl?: string;
  previousDoi?: string;
  license?: string;
  archiveNote: string;
  abstract: string;
  findings: string[];
  limitations: string;
  tier: VerificationTier;
  sourceId: string;
  pdfPlaceholder: string;
  pdfUrl?: string;
  pdfLabel?: string;
  secondaryPdfUrl?: string;
  secondaryPdfLabel?: string;
}

export interface ChatNode {
  id: string;
  label: string;
  role: string;
  focus: string;
}

export interface ToolSplitItem {
  tool: string;
  percent: number;
  function: string;
}

export interface MethodologyRun {
  id: string;
  project: string;
  date: string;
  topologyLabel: string;
  summary: string;
  chats: ChatNode[];
  toolSplit: ToolSplitItem[];
  outcome: string;
  keyLesson: string;
  effortNote?: string;
  sourceId: string;
}

export interface CorpusChunk {
  id: string;
  source: string;
  sectionAnchor: string;
  text: string;
}

export interface AssistantCitation {
  sourceId: string;
  label: string;
  sectionAnchor: string;
}

export interface AssistantResponse {
  answer: string;
  citations: string[];
  confidence: 'high' | 'medium' | 'low';
  retrievedSources: AssistantCitation[];
  cached?: boolean;
  degraded?: boolean;
  elapsedMs?: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  citations?: string[];
  retrievedSources?: AssistantCitation[];
  confidence?: 'high' | 'medium' | 'low';
  cached?: boolean;
  degraded?: boolean;
  elapsedMs?: number;
  error?: string;
  timestamp: string;
}
