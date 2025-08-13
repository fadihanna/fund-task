import { Application, FinalResponse } from './types';

export function processApplications(apps: Application[]): FinalResponse {
  let totalApplications = 0;
  let flaggedApplications = 0;
  let totalAmount = 0;

  for (const app of apps) {
    totalApplications++;

    if (!app.borrowerName || app.borrowerName.trim() === "" || app.fundAmount > 50000) {
      flaggedApplications++;
    }

    totalAmount += app.fundAmount;
  }

  const averageAmount = totalApplications > 0 ? totalAmount / totalApplications : 0;

  return {
    totalApplications,
    flaggedApplications,
    averageAmount
  };
}

