export interface AdminUser {
  id: number;
  full_name: string;
  email: string;
  role_slug: string;
  role_name: string;
  permissions: string[];
  totp_enabled: boolean;
}

export interface ClientRow {
  id: number;
  client_code: string;
  full_name: string;
  phone: string;
  email: string | null;
  area: string | null;
  lead_source: string;
  pipeline_stage: string;
  next_follow_up_at: string | null;
  created_at: string;
  project_name: string | null;
  assigned_name: string | null;
}

export interface ProjectSummary {
  id: number;
  slug: string;
  name: string;
  location: string;
  landmark: string | null;
  plot_area: string;
  facing: string | null;
  building_plan: string | null;
  unit_size_sqft: number | null;
  road_access: string | null;
  total_shares: number;
  share_price_bdt: string;
  lifecycle_stage: string;
  available_count: number;
  booked_count: number;
  sold_count: number;
}

export interface ProjectUnit {
  id: number;
  project_id: number;
  unit_code: string;
  unit_type: "land_share" | "flat";
  floor_no: number | null;
  size_sqft: number | null;
  price_bdt: string;
  status: "available" | "booked" | "sold_saf_kabla" | "reserved" | "cancelled";
  client_id: number | null;
  client_name: string | null;
  client_code: string | null;
  saf_kabla_no: string | null;
}

export interface LegalChecklistItem {
  id: number;
  doc_name: string;
  doc_code: string;
  status: "verified" | "in_review" | "pending";
  notes: string | null;
}

export interface PaymentRow {
  id: number;
  receipt_no: string;
  client_id: number;
  client_name: string;
  client_code: string;
  unit_code: string;
  amount_bdt: string;
  method: "bank_transfer" | "cheque" | "bkash_nagad" | "cash";
  reference_no: string | null;
  paid_at: string;
}

export interface AnalyticsOverview {
  kpis: {
    total_clients: number;
    new_clients_30d: number;
    converted_clients: number;
    available_units: number;
    total_units: number;
    total_collected_bdt: number;
    month_collected_bdt: number;
    overdue_bdt: number;
    overdue_count: number;
  };
  monthly_collections: { month: string; collected_bdt: string | number }[];
  lead_sources: { source: string; total: number }[];
}

export interface AuditLogRow {
  id: number;
  actor_name: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  ip_address: string;
  created_at: string;
}
