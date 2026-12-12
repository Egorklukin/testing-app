export type User = "student" | "admin";

export type TestStatus = "available" | "retry" | "completed";

export type TestItem = {
  id: number;
  title: string;
  description: string;
  organization: string;
  direction: string;
  course: string;
  tags: string[];
  deadline: string;
  durationMinutes: number;
  status: TestStatus;
  score: number | null;
  maxScore: number;
};
export type QuestionType = "single" | "multiple" | "text";

export type QuestionOption = {
  id: string;
  text: string;
};

export type Question = {
  id: string;
  type: QuestionType;
  title: string;
  description?: string;
  points: number;
  options?: QuestionOption[];
  correctAnswers: string[];
};

export type TestRun = {
  id: number;
  title: string;
  description: string;
  questions: Question[];
};

export type TestHeaderProps = {
  title: string;
  description: string;
};

export type TestFormProps = { questions: Question[] };
export type QuestionListProps = { questions: Question[] };
export type QuestionCardProps = {
  question: Question;
  number: number;
};
