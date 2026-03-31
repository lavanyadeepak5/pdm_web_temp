// Authentication and Login Types
export interface LoginRequest {
  companyId: string;
  emailAddress: string;
  password: string;
}

export interface GridSettings {
  [gridName: string]: {
    columns: Array<{ id: string; width?: number; hidden?: boolean }>;
    storeState: {
      sorters: Array<{ property: string; direction: string }>;
      filters: Array<{ operator: string; value: any; id: string; property: string }>;
    };
  };
}

export interface SessionState {
  [key: string]: {
    value: string;
    name: string;
  };
}

export interface DecodedSessionState {
  [gridName: string]: any;
}

export interface LoginResponse {
  code: number;
  details: string | null;
  pdm: boolean;
  companyName: string | null;
  emailAddress: string | null;
  contactNumber: string | null;
  addressLine1: string | null;
  addressLine2: string | null;
  addressCity: string | null;
  addressCounty: string | null;
  addressPostCode: string | null;
  companyTypeId: number;
  adminUserId: number;
  userName: string | null;
  firstName: string | null;
  lastName: string | null;
  companyId: number;
  token: string | null;
  sessionState: string | null;
  appServerPool: string | null;
  dateFormat: string | null;
  expiresDateTime: string | null;
  releaseTrackId: number | null;
  subdomainSuffix: string | null;
}

export interface UserInfo {
  companyId: number;
  companyName: string;
  firstName: string;
  lastName: string;
  emailAddress: string;
  contactNumber: string;
  userName: string;
  adminUserId: number;
  token: string;
}

export interface AuthContextType {
  user: UserInfo | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (companyId: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateCompanyId: (companyId: string) => void;
}

export interface MetroTile {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  action?: () => void;
  subLinks?: SubLink[];
  count?: number | string;
}

export interface SubLink {
  title: string;
  path: string;
  icon?: React.ReactNode;
}

export interface DashboardStats {
  ordersOnHold: number;
  ordersRunningLate: number;
  myTasksDueToday: number;
  overdueTasks: number;
  allTasksDueToday: number;
  allOverdueTasks: number;
}
