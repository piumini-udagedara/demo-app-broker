// API Response Types
export interface PipelineBorrower {
  id: string;
  name: string;
  loan_type: string;
  amount: number;
  status: string;
}

export interface BorrowerPipelineResponse {
  new: PipelineBorrower[];
  in_review: PipelineBorrower[];
  approved: PipelineBorrower[];
}

export interface BorrowerDetailResponse {
  id: string;
  name: string;
  email: string;
  phone: string;
  loan_amount: number;
  status: string;
  employment: string;
  income: number;
  existing_loan: number;
  credit_score: number;
  source_of_funds: string;
  risk_signal: string;
  ai_flags: string[];
}

export interface BrokerInfoResponse {
  name: string;
  deals: number;
  approval_rate: string;
  pending: number;
}

export interface OnboardingWorkflowResponse {
  steps: string[];
}

export interface ApiActionResponse {
  success: boolean;
  message: string;
}

// API Error Type
export interface ApiError {
  message: string;
  status?: number;
}