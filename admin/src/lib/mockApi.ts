import type {
  AdminUser,
  AnalyticsOverview,
  AuditLogRow,
  ClientRow,
  LegalChecklistItem,
  PaymentRow,
  ProjectSummary,
  ProjectUnit,
} from "@/types";

const demoUser: AdminUser = {
  id: 1,
  full_name: "Bin Zaman Demo Admin",
  email: "admin@binzamangroup.com",
  role_slug: "super_admin",
  role_name: "Super Admin / Director (Preview)",
  permissions: ["*"],
  totp_enabled: false,
};

const demoProjects: ProjectSummary[] = [
  {
    id: 1,
    slug: "al-qamar-palace",
    name: "Al Qamar Palace",
    location: "Zam Zam City, Dhaka",
    landmark: "Only 3km away from Bosila Bridge",
    description:
      "5.5 Katha North/South-facing residential plot in Zam Zam City, Dhaka with planned 10-storey building (3 flats/floor, 1,200 sq ft each).",
    plot_area: "5.5 Katha",
    facing: "North / South Facing",
    building_plan: "10-Storey · 3 Flats/Floor",
    unit_size_sqft: 1200,
    road_access: "25 ft & 30 ft Roads",
    product_label: "Land Shares",
    total_shares: 30,
    share_price_bdt: "470000.00",
    lifecycle_stage: "land_share_open",
    available_count: 4,
    booked_count: 2,
    sold_count: 24,
  },
];

const demoUnitsByProject: Record<number, ProjectUnit[]> = {
  1: Array.from({ length: 30 }, (_, idx) => {
    const num = idx + 1;
    const status: ProjectUnit["status"] =
      num <= 24 ? "sold_saf_kabla" : num <= 26 ? "booked" : "available";
    return {
      id: num,
      project_id: 1,
      unit_code: `AQP-S${String(num).padStart(2, "0")}`,
      unit_type: "land_share",
      floor_no: null,
      size_sqft: 1200,
      price_bdt: "470000.00",
      status,
      client_id: status === "available" ? null : 102,
      client_name: status === "available" ? null : "Shareholder",
      client_code: status === "available" ? null : "BZG-2612-7E12",
      saf_kabla_no: status === "sold_saf_kabla" ? `SK-2026-${100 + num}` : null,
    };
  }),
};

const demoClients: ClientRow[] = [
  {
    id: 104,
    client_code: "BZG-2612-A91F",
    full_name: "Md. Tariqul Islam",
    phone: "+880 1711-482910",
    email: "tariqul.dhaka@example.com",
    address: "House 14, Road 6, Mohammadpur, Dhaka-1207",
    nid_number: "1988261094821",
    referred_by: "Rafiqul Hasan (Senior Advisor)",
    area: "Mohammadpur",
    lead_source: "website",
    pipeline_stage: "booked",
    primary_project_id: 1,
    next_follow_up_at: null,
    created_at: "2026-12-26 11:20:00",
    project_name: "Al Qamar Palace",
    assigned_name: "Bin Zaman Demo Admin",
  },
  {
    id: 103,
    client_code: "BZG-2612-C40B",
    full_name: "Farhana Yasmin",
    phone: "+880 1819-330142",
    email: "farhana.y@example.com",
    address: "Flat 4B, Road 9A, Dhanmondi, Dhaka",
    nid_number: "1992261088412",
    referred_by: "Facebook Campaign",
    area: "Dhanmondi",
    lead_source: "facebook",
    pipeline_stage: "visit_scheduled",
    primary_project_id: 1,
    next_follow_up_at: "2026-12-30 15:00:00",
    created_at: "2026-12-24 16:05:00",
    project_name: "Al Qamar Palace",
    assigned_name: "Bin Zaman Demo Admin",
  },
  {
    id: 102,
    client_code: "BZG-2612-7E12",
    full_name: "Engr. Kamrul Hasan",
    phone: "+880 1912-774519",
    email: "kamrul.eng@example.com",
    address: "Sector 7, Uttara, Dhaka-1230",
    nid_number: "1984261077104",
    referred_by: "Existing Shareholder (Mr. Alam)",
    area: "Bosila",
    lead_source: "referral",
    pipeline_stage: "converted",
    primary_project_id: 1,
    next_follow_up_at: null,
    created_at: "2026-12-19 10:40:00",
    project_name: "Al Qamar Palace",
    assigned_name: "Bin Zaman Demo Admin",
  },
];

const demoLegal: LegalChecklistItem[] = [
  { id: 1, doc_name: "CS, SA, RS, and BS / BRSA Khatian Chain", doc_code: "KHATIAN_CHAIN", status: "verified", notes: "Verified" },
  { id: 2, doc_name: "Mutation (Namjari) & DCR Receipt", doc_code: "MUTATION_DCR", status: "verified", notes: "Verified" },
  { id: 3, doc_name: "Bia Deed (Linked Transfer Chain)", doc_code: "BIA_DEED", status: "verified", notes: "Verified" },
  { id: 4, doc_name: "Mouza Map & Physical Demarcation", doc_code: "MOUZA_MAP", status: "verified", notes: "Verified" },
  { id: 5, doc_name: "Khajna Receipt (Up-to-date Land Tax)", doc_code: "KHAJNA", status: "verified", notes: "Verified" },
  { id: 6, doc_name: "Non-Encumbrance Certificate (NEC)", doc_code: "NEC", status: "verified", notes: "Verified" },
];

const demoPayments: PaymentRow[] = [
  {
    id: 1,
    receipt_no: "BZ-20261226-9F1A",
    client_id: 104,
    client_name: "Md. Tariqul Islam",
    client_code: "BZG-2612-A91F",
    client_phone: "+880 1711-482910",
    client_address: "House 14, Road 6, Mohammadpur, Dhaka-1207",
    client_nid: "1988261094821",
    referred_by: "Rafiqul Hasan (Senior Advisor)",
    project_name: "Al Qamar Palace",
    unit_id: 25,
    unit_code: "AQP-S25",
    share_count: 1,
    share_total_bdt: "470000.00",
    amount_bdt: "250000.00",
    total_paid_snapshot_bdt: "250000.00",
    total_due_snapshot_bdt: "220000.00",
    method: "bank_transfer",
    reference_no: "DBBL-884192",
    paid_at: "2026-12-26 15:12:00",
  },
  {
    id: 2,
    receipt_no: "BZ-20261219-4C02",
    client_id: 102,
    client_name: "Engr. Kamrul Hasan",
    client_code: "BZG-2612-7E12",
    client_phone: "+880 1912-774519",
    client_address: "Sector 7, Uttara, Dhaka-1230",
    client_nid: "1984261077104",
    referred_by: "Existing Shareholder (Mr. Alam)",
    project_name: "Al Qamar Palace",
    unit_id: 24,
    unit_code: "AQP-S24",
    share_count: 1,
    share_total_bdt: "470000.00",
    amount_bdt: "470000.00",
    total_paid_snapshot_bdt: "470000.00",
    total_due_snapshot_bdt: "0.00",
    method: "cheque",
    reference_no: "IBBL-CHQ-40291",
    paid_at: "2026-12-19 12:40:00",
  },
];

const demoAuditLogs: AuditLogRow[] = [
  { id: 10, actor_name: "Bin Zaman Demo Admin", action: "payment_recorded", entity_type: "payment", entity_id: "1", ip_address: "103.145.x.x", created_at: "2026-12-26 15:12:00" },
  { id: 9, actor_name: "Bin Zaman Demo Admin", action: "unit_booked", entity_type: "project_unit", entity_id: "25", ip_address: "103.145.x.x", created_at: "2026-12-26 15:08:00" },
  { id: 8, actor_name: "Bin Zaman Demo Admin", action: "client_created", entity_type: "client", entity_id: "104", ip_address: "103.145.x.x", created_at: "2026-12-26 11:20:00" },
];

const demoOverview: AnalyticsOverview = {
  kpis: {
    total_clients: 1428,
    new_clients_30d: 184,
    converted_clients: 26,
    available_units: 4,
    total_units: 30,
    total_collected_bdt: 12220000,
    month_collected_bdt: 1880000,
    overdue_bdt: 340000,
    overdue_count: 2,
  },
  monthly_collections: [
    { month: "2026-07", collected_bdt: 1410000 },
    { month: "2026-08", collected_bdt: 1880000 },
    { month: "2026-09", collected_bdt: 2350000 },
    { month: "2026-10", collected_bdt: 1410000 },
    { month: "2026-11", collected_bdt: 3290000 },
    { month: "2026-12", collected_bdt: 1880000 },
  ],
  lead_sources: [
    { source: "facebook", total: 612 },
    { source: "website", total: 394 },
    { source: "whatsapp", total: 221 },
    { source: "google", total: 128 },
    { source: "referral", total: 73 },
  ],
};

let demoSignedIn = false;

export async function handleMockRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const method = (options.method || "GET").toUpperCase();

  if (path === "/auth/login" && method === "POST") {
    demoSignedIn = true;
    return { user: demoUser, csrf_token: "demo-csrf-token" } as T;
  }
  if (path === "/auth/logout" && method === "POST") {
    demoSignedIn = false;
    return { ok: true } as T;
  }
  if (path === "/auth/me") {
    if (!demoSignedIn) throw new Error("Not signed in (Demo Preview)");
    return { user: demoUser, csrf_token: "demo-csrf-token" } as T;
  }
  if (path === "/analytics/overview") {
    return demoOverview as T;
  }
  if (path.startsWith("/clients") && method === "GET") {
    const qs = new URLSearchParams(path.split("?")[1] || "");
    const search = (qs.get("search") || "").toLowerCase();
    const stage = qs.get("stage") || "";
    const filtered = demoClients.filter((c) => {
      const matchSearch =
        !search ||
        c.full_name.toLowerCase().includes(search) ||
        c.phone.toLowerCase().includes(search) ||
        c.client_code.toLowerCase().includes(search) ||
        (c.nid_number || "").includes(search);
      const matchStage = !stage || c.pipeline_stage === stage;
      return matchSearch && matchStage;
    });
    return { items: filtered, next_cursor: null, has_more: false } as T;
  }
  if (path === "/clients" && method === "POST") {
    const body = JSON.parse(String(options.body || "{}"));
    const id = demoClients.length + 101;
    const code = `BZG-2612-${String(id).padStart(4, "0")}`;
    const proj = demoProjects.find((p) => p.id === Number(body.primary_project_id)) || demoProjects[0];
    demoClients.unshift({
      id,
      client_code: code,
      full_name: body.full_name,
      phone: body.phone,
      email: body.email || null,
      address: body.address || null,
      nid_number: body.nid_number || null,
      referred_by: body.referred_by || null,
      area: body.area || "Dhaka",
      lead_source: "website",
      pipeline_stage: body.pipeline_stage || "booked",
      primary_project_id: proj?.id ?? null,
      next_follow_up_at: null,
      created_at: new Date().toISOString().slice(0, 19).replace("T", " "),
      project_name: proj?.name ?? null,
      assigned_name: demoUser.full_name,
    });
    return { id, client_code: code } as T;
  }
  if (path === "/projects" && method === "GET") {
    return { items: demoProjects } as T;
  }
  if (path === "/projects" && method === "POST") {
    const body = JSON.parse(String(options.body || "{}"));
    const id = demoProjects.length + 1;
    const qty = Math.max(1, Number(body.total_shares || 30));
    const price = Number(body.share_price_bdt || 470000);
    const prefix = String(body.name || "BZP").replace(/[^a-zA-Z0-9]/g, "").slice(0, 3).toUpperCase() || "BZP";
    const newProj: ProjectSummary = {
      id,
      slug: `project-${id}`,
      name: body.name,
      location: body.location,
      landmark: null,
      description: body.description || null,
      plot_area: body.plot_area || "TBD",
      facing: null,
      building_plan: null,
      unit_size_sqft: null,
      road_access: null,
      product_label: body.product_label || "Land Shares",
      total_shares: qty,
      share_price_bdt: price.toFixed(2),
      lifecycle_stage: "land_share_open",
      available_count: qty,
      booked_count: 0,
      sold_count: 0,
    };
    demoProjects.push(newProj);
    demoUnitsByProject[id] = Array.from({ length: qty }, (_, idx) => ({
      id: id * 1000 + idx + 1,
      project_id: id,
      unit_code: `${prefix}-${String(idx + 1).padStart(2, "0")}`,
      unit_type: String(body.product_label || "").toLowerCase().includes("flat") ? "flat" : "land_share",
      floor_no: null,
      size_sqft: null,
      price_bdt: price.toFixed(2),
      status: "available",
      client_id: null,
      client_name: null,
      client_code: null,
      saf_kabla_no: null,
    }));
    return { id, slug: newProj.slug } as T;
  }
  if (path.startsWith("/projects/") && path.endsWith("/matrix")) {
    const pid = Number(path.split("/")[2]);
    const project = demoProjects.find((p) => p.id === pid) || demoProjects[0];
    return {
      project,
      units: demoUnitsByProject[pid] || [],
      legal_checklist: demoLegal,
      milestones: [],
    } as T;
  }
  if (path.startsWith("/units/") && path.endsWith("/book") && method === "POST") {
    const unitId = Number(path.split("/")[2]);
    const body = JSON.parse(String(options.body || "{}"));
    for (const units of Object.values(demoUnitsByProject)) {
      const unit = units.find((u) => u.id === unitId);
      if (unit) {
        unit.status = body.status || "booked";
      }
    }
    return { ok: true, unit_id: unitId, status: body.status } as T;
  }
  if (path.startsWith("/payments") && method === "GET") {
    return { items: demoPayments, next_cursor: null, has_more: false } as T;
  }
  if (path === "/payments" && method === "POST") {
    const body = JSON.parse(String(options.body || "{}"));
    const client = demoClients.find((c) => c.id === Number(body.client_id)) || demoClients[0];
    const shareCount = Math.max(1, Number(body.share_count || 1));
    const shareTotal = Number(body.share_total_bdt || 470000 * shareCount);
    const paidAmount = Number(body.amount_bdt || 0);
    const prevPaid = demoPayments
      .filter((p) => p.client_id === client.id)
      .reduce((acc, p) => acc + Number(p.amount_bdt), 0);
    const totalPaid = prevPaid + paidAmount;
    const totalDue = Math.max(0, shareTotal - totalPaid);
    const receiptNo = `BZ-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${String(demoPayments.length + 101)}`;
    demoPayments.unshift({
      id: demoPayments.length + 1,
      receipt_no: receiptNo,
      client_id: client.id,
      client_name: client.full_name,
      client_code: client.client_code,
      client_phone: client.phone,
      client_address: client.address,
      client_nid: client.nid_number,
      referred_by: client.referred_by,
      project_name: body.project_name || client.project_name || "Al Qamar Palace",
      unit_id: Number(body.unit_id || 27),
      unit_code: body.unit_code || "AQP-S27",
      share_count: shareCount,
      share_total_bdt: shareTotal.toFixed(2),
      amount_bdt: paidAmount.toFixed(2),
      total_paid_snapshot_bdt: totalPaid.toFixed(2),
      total_due_snapshot_bdt: totalDue.toFixed(2),
      method: body.method || "bank_transfer",
      reference_no: body.reference_no || null,
      paid_at: new Date().toISOString().slice(0, 19).replace("T", " "),
    });
    return {
      id: demoPayments.length,
      receipt_no: receiptNo,
      total_paid_snapshot_bdt: totalPaid,
      total_due_snapshot_bdt: totalDue,
    } as T;
  }
  if (path === "/audit-logs") {
    return { items: demoAuditLogs } as T;
  }

  return {} as T;
}
