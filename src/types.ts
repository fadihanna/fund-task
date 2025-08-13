export interface Application {
  id: number;
  borrowerName?: string;
  fundAmount: number;
}

export interface FinalResponse {
  totalApplications: number;
  flaggedApplications: number;
  averageAmount: number;
}
