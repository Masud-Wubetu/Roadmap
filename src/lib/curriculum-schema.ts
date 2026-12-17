export interface QuizQuestionDef {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topicTag: string;
}

export interface MicroTaskDef {
  title: string;
  description: string;
  acceptanceCriteria: string;
  isRequired?: boolean;
}

export interface CommitmentTaskDef {
  title: string;
  description: string;
  acceptanceCriteria: string;
}

export interface SpacedRepetitionPromptDef {
  id: string;
  topic: string;
  prompt: string;
  expectedKeyPoints: string;
}

export interface ModuleContentDef {
  slug: string;
  code: string;
  title: string;
  description: string;
  estimatedHours: number;
  isCapstone?: boolean;
  prerequisiteSlug?: string;
  learningOutcomes: string[];
  tutorial: {
    contentMarkdown: string;
    gateSummary: string;
    quizTitle: string;
    questions: QuizQuestionDef[];
  };
  microTasks: {
    contentMarkdown: string;
    gateSummary: string;
    tasks: MicroTaskDef[];
  };
  commitment: {
    contentMarkdown: string;
    gateSummary: string;
    task: CommitmentTaskDef;
  };
  project: {
    contentMarkdown: string;
    gateSummary: string;
    rubricItems: string[];
  };
  spacedRepetitionPrompts: SpacedRepetitionPromptDef[];
}

export interface TierContentDef {
  slug: string;
  name: string;
  order: number;
  weeksLabel: string;
  goal: string;
  modules: ModuleContentDef[];
}

export interface TrackContentDef {
  slug: string;
  name: string;
  description: string;
  stackBadge: string;
  isDefault?: boolean;
  tiers: TierContentDef[];
}

