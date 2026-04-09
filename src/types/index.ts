export interface Step {
  number: number;
  title: string;
  description: string;
  tips?: string[];
}

export interface TeamRole {
  role: string;
  responsibilities: string[];
  icon: string;
}

export interface BudgetItem {
  category: string;
  items: string[];
  percentage: number;
  color: string;
}

export interface Risk {
  risk: string;
  solution: string;
  level: 'low' | 'medium' | 'high';
}

export interface ChecklistSection {
  title: string;
  items: string[];
}

export interface TemplateField {
  label: string;
  placeholder: string;
}
