export interface Student {
  id?: string; // Optional - will be auto-generated if not provided
  name: string;
  year: number;
  url: string;
}

export interface GraphNode extends Student {
  x?: number;
  y?: number;
  fx?: number | null;
  fy?: number | null;
  vx?: number;
  vy?: number;
}

export interface GraphLink {
  source: string | GraphNode;
  target: string | GraphNode;
}

