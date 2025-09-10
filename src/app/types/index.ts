export interface Borrower {
  id: string;
  name: string;
  email: string;
  phone: string;
  loanType: string;
  amount: number;
  status: 'New' | 'In Review' | 'Approved';
  employmentDetails: {
    employer: string;
    position: string;
    income: number;
  };
  creditScore: number;
  existingLoan?: {
    amount: number;
    monthly: number;
  };
  sourceOfFunds: string;
  riskSignals: string[];
  aiWarnings: {
    incomeInconsistency: boolean;
    highDebtToIncome: boolean;
  };
}

export interface Broker {
  id: string;
  name: string;
  photo: string;
  stats: {
    deals: number;
    approvalRate: number;
    pending: number;
  };
  contact: {
    phone: string;
    email: string;
  };
}

export interface OnboardingStep {
  id: number;
  title: string;
  completed: boolean;
  current: boolean;
}

export type TabValue = 'new' | 'in-review' | 'approved';