import { create } from 'zustand';

interface Report {
  id: number;
  title: string;
  videoUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

interface ReportState {
  reports: Report[];
  currentReport: Report | null;
  reportContent: string | null;
  reportStyles: string | null;
  isLoading: boolean;
  error: string | null;
  fetchReports: () => Promise<void>;
  fetchReportContent: (id: number) => Promise<void>;
  setCurrentReport: (report: Report | null) => void;
}

const API_BASE = '/api';

export const useReportStore = create<ReportState>((set, get) => ({
  reports: [],
  currentReport: null,
  reportContent: null,
  reportStyles: null,
  isLoading: false,
  error: null,

  fetchReports: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${API_BASE}/reports`);
      const data = await response.json();

      if (data.success) {
        set({ reports: data.data, isLoading: false });
        if (data.data.length > 0 && !get().currentReport) {
          get().setCurrentReport(data.data[0]);
        }
      } else {
        set({ error: data.error, isLoading: false });
      }
    } catch (err) {
      set({ error: '获取专报列表失败', isLoading: false });
    }
  },

  fetchReportContent: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${API_BASE}/reports/${id}/content`);
      const data = await response.json();

      if (data.success) {
        set({ 
          reportContent: data.data.content, 
          reportStyles: data.data.styles || null,
          isLoading: false 
        });
        const currentReport = get().reports.find(r => r.id === id);
        if (currentReport) {
          set({ currentReport: { ...currentReport, videoUrl: data.data.videoUrl } });
        }
      } else {
        set({ error: data.error, isLoading: false });
      }
    } catch (err) {
      set({ error: '获取专报内容失败', isLoading: false });
    }
  },

  setCurrentReport: (report) => {
    set({ currentReport: report });
    if (report) {
      get().fetchReportContent(report.id);
    } else {
      set({ reportContent: null, reportStyles: null });
    }
  },
}));