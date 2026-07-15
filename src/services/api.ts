/**
 * Centralized API service for CrackNet frontend.
 * Holds base URL and shared request helpers.
 */

const BASE_URL = "http://127.0.0.1:5000";

export const api = {
  get: async <T>(path: string): Promise<T> => {
    const response = await fetch(`${BASE_URL}${path}`);
    if (!response.ok) {
      throw new Error(`GET ${path} failed: ${response.status}`);
    }
    return response.json() as Promise<T>;
  },
  delete: async (path: string): Promise<void> => {
    const response = await fetch(`${BASE_URL}${path}`, { method: "DELETE" });
    if (!response.ok) {
      throw new Error(`DELETE ${path} failed: ${response.status}`);
    }
  },
};

export interface HealthResponse {
  status: string;
  message: string;
}

export const healthService = {
  check: (): Promise<HealthResponse> => api.get<HealthResponse>("/api/health"),
};

// ---------------------------------------------------------------------------
// History / Classification Results
// ---------------------------------------------------------------------------
export interface ClassificationResult {
  id: number;
  image_path: string;
  predicted_class: string;
  confidence_hairline: number;
  confidence_moderate: number;
  confidence_small: number;
  model_name: string;
  created_at: string;
}

export const historyService = {
  getAll: (): Promise<ClassificationResult[]> =>
    api.get<ClassificationResult[]>("/api/classifications"),
  delete: (id: number): Promise<void> =>
    api.delete(`/api/classifications/${id}`),
};

// ---------------------------------------------------------------------------
// Classification / Inference
// ---------------------------------------------------------------------------
export interface ClassifyResponse {
  predicted_class: string;
  confidence: {
    Hairline: number;
    Moderate: number;
    Small: number;
  };
}

// Maps backend snake_case → frontend camelCase
export interface ClassifyResult {
  predictedClass: 'Hairline Crack' | 'Small Crack' | 'Moderate Crack';
  confidence: number;
  distribution: {
    label: string;
    value: number;
    isPredicted: boolean;
  }[];
  model_name: string;
}

function mapLabel(label: string): string {
  const map: Record<string, string> = {
    Hairline: 'Hairline Crack',
    Small: 'Small Crack',
    Moderate: 'Moderate Crack',
  };
  return map[label] ?? label;
}

export const classifyService = {
  classify: async (file: File): Promise<ClassifyResult> => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${BASE_URL}/api/classify`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      throw new Error((body as { error?: string }).error ?? `Request failed: ${response.status}`);
    }

    const data: ClassifyResponse = await response.json();
    const pred = data.predicted_class;
    const confidenceValues = data.confidence;

    const distEntries = [
      { label: 'Hairline Crack', key: 'Hairline' as const },
      { label: 'Small Crack',     key: 'Small'     as const },
      { label: 'Moderate Crack',  key: 'Moderate'  as const },
    ];

    // Extract abbreviated key from full label so confidence lookup works
    const labelToKey: Record<string, string> = {
      'Hairline Crack': 'Hairline',
      'Small Crack':    'Small',
      'Moderate Crack': 'Moderate',
    };
    const abbreviatedKey = labelToKey[pred] ?? pred;
    const confidence = Math.round(confidenceValues[abbreviatedKey as keyof typeof confidenceValues] * 100);

    const predictedLabel = mapLabel(pred);
    const distribution = distEntries.map(({ label, key }) => ({
      label,
      value: Math.round(confidenceValues[key] * 100),
      isPredicted: predictedLabel === label,
    }));

    return {
      predictedClass: predictedLabel as ClassifyResult['predictedClass'],
      confidence,
      distribution,
      model_name: 'Swin Transformer',
    };
  },
};
