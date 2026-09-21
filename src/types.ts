export interface DossierEntry {
  id: string;
  title: string;
  subtitle: string;
  content: string[];
  evidenceManifest?: string[];
  imageUrl: string;
  timestamp: string;
  status: 'CLASSIFIED' | 'UNEARTHED' | 'AUTHENTICATED' | 'TRANSITIONED';
}
