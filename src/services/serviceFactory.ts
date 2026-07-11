// Central service factory.
// Returns FirebasePortfolioService if Firebase is configured, otherwise falls back to MockPortfolioService.

import { isFirebaseConfigured } from '@/firebase/config';
import { MockPortfolioService } from '@/services/portfolioService';
import { FirebasePortfolioService } from '@/services/firebasePortfolioService';
import type { IPortfolioService } from '@/services/portfolioService';

let _instance: IPortfolioService | null = null;

export function getPortfolioService(): IPortfolioService {
  if (_instance) return _instance;
  _instance = isFirebaseConfigured
    ? new FirebasePortfolioService()
    : new MockPortfolioService();
  return _instance;
}
