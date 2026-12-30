"use client";

import { useCallback, useEffect } from 'react';
import { create } from 'zustand';
import { getSubscriptionStatus } from '@/lib/api';
import { useAuthStore } from '@/store/auth-store';

export interface Plan {
  subscription: {
    status: string;
    billing_cycle: 'monthly' | 'yearly';
    amount: number;
    currency: string;
    current_period_end: string;
    cancelled_at?: string | null;
  } | null;
  usage: { type: 'monthly' | 'daily'; current: number; limit: number; resetTime: string };
}

interface PlanStore {
  token: string | null;
  plan: Plan | null;
  failed: boolean;
  load: (token: string, again?: boolean) => Promise<void>;
}

// Shared, so the menu, the board and the pricing page ask the server only once.
const usePlanStore = create<PlanStore>((set, get) => ({
  token: null,
  plan: null,
  failed: false,
  load: async (token, again = false) => {
    if (get().token === token && !again) return;
    set(get().token === token ? { failed: false } : { token, plan: null, failed: false });
    try {
      const { data } = await getSubscriptionStatus(token);
      if (get().token === token) set({ plan: data as Plan });
    } catch {
      if (get().token === token) set({ failed: true });
    }
  },
}));

/** Plan of the signed-in person. `plan` is null while loading and for visitors. */
export function usePlan() {
  const { token, isLoggedIn } = useAuthStore();
  const store = usePlanStore();
  const { load } = store;

  useEffect(() => {
    if (token) load(token);
  }, [token, load]);

  const refresh = useCallback(() => (token ? load(token, true) : Promise.resolve()), [token, load]);
  const plan = isLoggedIn && store.token === token ? store.plan : null;
  return {
    isLoggedIn,
    token,
    plan,
    isPro: !!plan?.subscription,
    left: plan ? Math.max(0, plan.usage.limit - plan.usage.current) : 0,
    failed: store.failed,
    refresh,
  };
}
