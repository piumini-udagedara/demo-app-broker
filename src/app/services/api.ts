import { 
  BorrowerPipelineResponse, 
  BorrowerDetailResponse, 
  BrokerInfoResponse, 
  OnboardingWorkflowResponse,
  ApiActionResponse,
  ApiError 
} from '../types/api';

// Mock API service that simulates real API calls
class ApiService {
  private baseUrl = '/api';
  private mockDelay = 800; // Simulate network delay

  private async mockFetch<T>(data: T): Promise<T> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, this.mockDelay));
    
    // Simulate occasional network errors (5% chance)
    if (Math.random() < 0.05) {
      throw new Error('Network error occurred');
    }
    
    return data;
  }

  async getBorrowerPipeline(): Promise<BorrowerPipelineResponse> {
    try {
      const mockData: BorrowerPipelineResponse = {
        new: [
          {
            id: "1",
            name: "Sarah Dunn",
            loan_type: "Home Loan",
            amount: 300001,
            status: "New"
          },
          {
            id: "3",
            name: "Lisa Carter",
            loan_type: "Home Loan",
            amount: 450000,
            status: "New"
          }
        ],
        in_review: [
          {
            id: "2",
            name: "Alan Matthews",
            loan_type: "Personal Loan",
            amount: 20000,
            status: "In Review"
          }
        ],
        approved: [
          {
            id: "4",
            name: "Michael Brown",
            loan_type: "Refinance",
            amount: 280000,
            status: "Approved"
          }
        ]
      };

      return await this.mockFetch(mockData);
    } catch (error) {
      throw new ApiError({
        message: 'Failed to fetch borrower pipeline',
        status: 500
      });
    }
  }

  async getBorrowerDetail(id: string): Promise<BorrowerDetailResponse> {
    try {
      // Mock different responses based on ID
      const mockResponses: Record<string, BorrowerDetailResponse> = {
        "1": {
          id: "1",
          name: "Sarah Dunn",
          email: "sarah.dunn@example.com",
          phone: "(355)123-4557",
          loan_amount: 300000,
          status: "New",
          employment: "At Tech Company",
          income: 120000,
          existing_loan: 240000,
          credit_score: 720,
          source_of_funds: "Declared",
          risk_signal: "Missing Source of Funds declaration",
          ai_flags: [
            "Income Inconsistent with Bank statements",
            "High Debt-to-Income Ratio detected"
          ]
        },
        "2": {
          id: "2",
          name: "Alan Matthews",
          email: "alan.matthews@example.com",
          phone: "(555)987-6543",
          loan_amount: 20000,
          status: "In Review",
          employment: "Marketing Solutions LLC",
          income: 78000,
          existing_loan: 0,
          credit_score: 680,
          source_of_funds: "Investment Portfolio",
          risk_signal: "",
          ai_flags: []
        },
        "3": {
          id: "3",
          name: "Lisa Carter",
          email: "lisa.carter@example.com",
          phone: "(555)555-1234",
          loan_amount: 450000,
          status: "New",
          employment: "Davis Architecture",
          income: 120000,
          existing_loan: 0,
          credit_score: 780,
          source_of_funds: "Business Revenue",
          risk_signal: "",
          ai_flags: []
        },
        "4": {
          id: "4",
          name: "Michael Brown",
          email: "michael.brown@example.com",
          phone: "(555)555-1234",
          loan_amount: 280000,
          status: "Approved",
          employment: "Healthcare Systems",
          income: 65000,
          existing_loan: 0,
          credit_score: 720,
          source_of_funds: "Salary",
          risk_signal: "",
          ai_flags: []
        }
      };

      const mockData = mockResponses[id] || mockResponses["1"];
      return await this.mockFetch(mockData);
    } catch (error) {
      throw new ApiError({
        message: `Failed to fetch borrower details for ID: ${id}`,
        status: 404
      });
    }
  }

  async getBrokerInfo(id: string): Promise<BrokerInfoResponse> {
    try {
      const mockData: BrokerInfoResponse = {
        name: "Robert Turner",
        deals: 16,
        approval_rate: "75%",
        pending: 7660
      };

      return await this.mockFetch(mockData);
    } catch (error) {
      throw new ApiError({
        message: 'Failed to fetch broker information',
        status: 500
      });
    }
  }

  async getOnboardingWorkflow(): Promise<OnboardingWorkflowResponse> {
    try {
      const mockData: OnboardingWorkflowResponse = {
        steps: [
          "Deal Intake",
          "IDV & Credit Check", 
          "Document Upload",
          "AI Validation",
          "Credit Committee",
          "Approval & Docs",
          "Funder Syndication"
        ]
      };

      return await this.mockFetch(mockData);
    } catch (error) {
      throw new ApiError({
        message: 'Failed to fetch onboarding workflow',
        status: 500
      });
    }
  }

  async requestDocuments(id: string): Promise<ApiActionResponse> {
    try {
      const mockData: ApiActionResponse = {
        success: true,
        message: "Documents requested."
      };

      return await this.mockFetch(mockData);
    } catch (error) {
      throw new ApiError({
        message: 'Failed to request documents',
        status: 500
      });
    }
  }

  async sendToValuer(id: string): Promise<ApiActionResponse> {
    try {
      const mockData: ApiActionResponse = {
        success: true,
        message: "Valuer notified."
      };

      return await this.mockFetch(mockData);
    } catch (error) {
      throw new ApiError({
        message: 'Failed to send to valuer',
        status: 500
      });
    }
  }

  async approveLoan(id: string): Promise<ApiActionResponse> {
    try {
      const mockData: ApiActionResponse = {
        success: true,
        message: "Loan approved."
      };

      return await this.mockFetch(mockData);
    } catch (error) {
      throw new ApiError({
        message: 'Failed to approve loan',
        status: 500
      });
    }
  }

  async escalateToCommittee(id: string): Promise<ApiActionResponse> {
    try {
      const mockData: ApiActionResponse = {
        success: true,
        message: "Escalated to Credit Committee."
      };

      return await this.mockFetch(mockData);
    } catch (error) {
      throw new ApiError({
        message: 'Failed to escalate to committee',
        status: 500
      });
    }
  }
}

// Create singleton instance
export const apiService = new ApiService();

// Custom error class
class ApiError extends Error {
  status?: number;

  constructor({ message, status }: { message: string; status?: number }) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}