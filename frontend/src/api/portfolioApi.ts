import type { ProjectSample, ServiceItem } from '../data/portfolioData';

export interface InquiryRequestPayload {
  name: string;
  email: string;
  company: string;
  service: string;
  timeline: string;
  message: string;
}

export interface InquiryResponse {
  persisted: boolean;
  source: 'mongodb' | 'unconfigured-db';
  message?: string;
  data: {
    id: string;
    service: string;
    timeline: string;
    status: string;
  };
}

interface ApiListResponse<T> {
  source: 'mongodb' | 'seed-fallback';
  count: number;
  data: T[];
}

export async function fetchProjects(): Promise<ProjectSample[]> {
  const res = await fetch('/api/projects');
  if (!res.ok) {
    throw new Error(`Failed to fetch projects (${res.status})`);
  }
  const payload = (await res.json()) as ApiListResponse<ProjectSample>;
  return Array.isArray(payload.data) ? payload.data : [];
}

export async function fetchServices(): Promise<ServiceItem[]> {
  const res = await fetch('/api/services');
  if (!res.ok) {
    throw new Error(`Failed to fetch services (${res.status})`);
  }
  const payload = (await res.json()) as ApiListResponse<ServiceItem>;
  return Array.isArray(payload.data) ? payload.data : [];
}

export async function submitInquiry(
  payload: InquiryRequestPayload
): Promise<InquiryResponse> {
  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    let message = 'Unable to submit your inquiry right now.';
    try {
      const errorBody = (await res.json()) as {
        error?: string;
        fields?: Record<string, string>;
      };
      if (errorBody.fields) {
        const firstFieldError = Object.values(errorBody.fields)[0];
        if (firstFieldError) message = firstFieldError;
      } else if (errorBody.error) {
        message = errorBody.error;
      }
    } catch {
      // Keep generic error message
    }
    throw new Error(message);
  }

  return (await res.json()) as InquiryResponse;
}
