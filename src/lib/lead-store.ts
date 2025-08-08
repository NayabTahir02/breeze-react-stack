import { create } from 'zustand';
import { supabase } from '@/integrations/supabase/client';

type Lead = {
  name: string;
  email: string;
  industry: string;
  submitted_at: string;
};

type LeadStore = {
  leads: Lead[];
  isLoading: boolean;
  error: string | null;
  addLead: (lead: Lead) => Promise<void>;
  clearError: () => void;
};

export const useLeadStore = create<LeadStore>((set) => ({
  leads: [],
  isLoading: false,
  error: null,

  addLead: async (lead) => {
    set({ isLoading: true, error: null });

    try {
      const response = await supabase.from('leads').insert([lead]).select();
      if (response.error) throw response.error;

      set((state) => ({
        leads: [...state.leads, ...(response.data || [lead])],
        isLoading: false,
      }));
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'Failed to add lead',
        isLoading: false,
      });
    }
  },

  clearError: () => set({ error: null }),
}));
