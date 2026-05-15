import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Types
export type UserRole = 'super_admin' | 'owner' | 'sales_manager' | 'sales_agent' | 'support_manager' | 'support_agent' | 'finance' | 'viewer' | 'customer';
export type PlanType = 'free' | 'standard' | 'pro';
export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'proposal' | 'negotiation' | 'won' | 'lost';
export type DealStage = 'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';
export type AppointmentStatus = 'scheduled' | 'completed' | 'cancelled' | 'no_show';
export type TicketStatus = 'open' | 'in_progress' | 'waiting' | 'resolved' | 'closed';
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';
export type RelationshipType = 'prospect' | 'client' | 'partner' | 'vendor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  tenantId?: string; // businessId for multi-tenancy
  avatar?: string;
  status: 'active' | 'suspended';
  createdAt: string;
  notificationPreferences?: {
    email: boolean;
    inApp: boolean;
    tasks: boolean;
    leads: boolean;
    tickets: boolean;
  };
}

export interface UserBusiness {
  id: string;
  userId: string;
  businessId: string;
  role: UserRole;
  joinedAt: string;
  isActive: boolean;
}

export interface Tenant {
  id: string;
  name: string;
  plan: PlanType;
  status: 'active' | 'suspended' | 'cancelled';
  userLimit: number;
  leadLimit: number;
  storageLimit: number;
  currentUsers: number;
  currentLeads: number;
  currentStorage: number;
  subscriptionStart: string;
  subscriptionEnd: string;
  billingAmount: number;
  branding?: {
    logo?: string;
    primaryColor?: string;
    secondaryColor?: string;
  };
  industry?: string;
  address?: string;
  description?: string;
  ownerId?: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  type: PlanType;
  monthlyPrice: number;
  features: string[];
  userLimit: number;
  leadLimit: number;
  storageLimit: number;
}

export interface BusinessSubscription {
  id: string;
  businessId: string;
  planId: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'cancelled' | 'expired';
  paymentMethod?: string;
  lastPaymentDate?: string;
}

export interface Customer {
  id: string;
  tenantId: string; // businessId
  name: string;
  email: string;
  phone: string;
  company?: string;
  address?: string;
  status: 'active' | 'inactive';
  tags: string[];
  preferences: string;
  interests: string[];
  source?: string;
  segmentation?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  deletedAt?: string; // Soft delete support
}

export interface CustomerBusinessMatch {
  id: string;
  customerId: string;
  tenantId: string; // businessId
  relationshipType: RelationshipType;
  matchScore: number;
  reasoning: string;
  createdAt: string;
}

export interface Lead {
  id: string;
  tenantId: string; // businessId
  customerId?: string;
  title: string;
  name: string;
  email: string;
  phone: string;
  description: string;
  status: LeadStatus;
  score: number;
  value: number;
  source: string;
  assignedTo: string;
  tags: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LeadActivity {
  id: string;
  leadId: string;
  userId: string;
  activityType: 'call' | 'email' | 'meeting' | 'note' | 'status_change';
  description: string;
  attachments?: string[];
  createdAt: string;
}

export interface Deal {
  id: string;
  tenantId: string; // businessId
  customerId?: string;
  leadId?: string;
  title: string;
  description: string;
  stage: DealStage;
  amount: number;
  probability: number;
  expectedCloseDate: string;
  assignedTo: string;
  tags: string[];
  linkedProducts?: string[]; // Product IDs
  createdAt: string;
  updatedAt: string;
  closedAt?: string;
}

export interface DealActivity {
  id: string;
  dealId: string;
  userId: string;
  activityType: 'call' | 'email' | 'meeting' | 'note' | 'stage_change';
  description: string;
  attachments?: string[];
  createdAt: string;
}

export interface Task {
  id: string;
  tenantId: string; // businessId
  title: string;
  description: string;
  type: 'call' | 'follow_up' | 'meeting' | 'email';
  status: TaskStatus;
  assignedTo: string;
  createdBy: string;
  relatedTo?: { type: 'customer' | 'lead' | 'deal'; id: string };
  dueDate: string;
  createdAt: string;
  completedAt?: string;
  reminder?: boolean;
}

export interface Appointment {
  id: string;
  tenantId: string; // businessId
  title: string;
  customerId?: string;
  leadId?: string;
  assignedTo: string;
  startTime: string;
  endTime: string;
  status: AppointmentStatus;
  location: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  tenantId: string; // businessId
  name: string;
  description: string;
  price: number;
  category: string;
  tags: string[];
  active: boolean;
  createdAt: string;
}

export interface BusinessService {
  id: string;
  tenantId: string; // businessId
  name: string;
  description: string;
  price: number;
  active: boolean;
  tags: string[];
  createdAt: string;
}

export interface Interaction {
  id: string;
  tenantId: string; // businessId
  customerId?: string;
  leadId?: string;
  dealId?: string;
  userId: string;
  type: 'call' | 'meeting' | 'email' | 'chat';
  summary: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  keywords: string[];
  notes: string;
  attachments?: string[];
  createdAt: string;
}

export interface Ticket {
  id: string;
  tenantId: string; // businessId
  customerId: string;
  title: string;
  description: string;
  category: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignedTo?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  slaId?: string;
  slaDeadline?: string;
  slaBreached?: boolean;
}

export interface TicketComment {
  id: string;
  ticketId: string;
  userId: string;
  comment: string;
  isInternal: boolean;
  attachments?: string[];
  createdAt: string;
}

export interface TicketHistory {
  id: string;
  ticketId: string;
  userId: string;
  fieldChanged: string;
  oldValue: string;
  newValue: string;
  timestamp: string;
}

export interface SLA {
  id: string;
  tenantId: string; // businessId
  name: string;
  description: string;
  priority: TicketPriority;
  responseTimeMinutes: number;
  resolutionTimeMinutes: number;
  active: boolean;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'task' | 'lead' | 'ticket' | 'deal' | 'appointment' | 'system';
  read: boolean;
  relatedId?: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  tenantId?: string; // businessId for business-level actions
  action: string;
  entityType: string;
  entityId: string;
  changes?: any;
  ipAddress?: string;
  timestamp: string;
}

export interface AIRecommendation {
  id: string;
  tenantId: string; // businessId
  type: 'lead_match' | 'customer_suggestion' | 'deal_insight' | 'upsell_opportunity' | 'churn_risk';
  title: string;
  description: string;
  score: number;
  reasoning: string;
  relatedEntityId?: string;
  relatedEntityType?: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
  actionedAt?: string;
  actionedBy?: string;
}

interface CRMContextType {
  currentUser: User | null;
  currentView: string;
  tenants: Tenant[];
  users: User[];
  customers: Customer[];
  customerMatches: CustomerBusinessMatch[];
  leads: Lead[];
  leadActivities: LeadActivity[];
  deals: Deal[];
  dealActivities: DealActivity[];
  tasks: Task[];
  appointments: Appointment[];
  products: Product[];
  services: BusinessService[];
  interactions: Interaction[];
  tickets: Ticket[];
  ticketComments: TicketComment[];
  ticketHistory: TicketHistory[];
  slas: SLA[];
  subscriptionPlans: SubscriptionPlan[];
  businessSubscriptions: BusinessSubscription[];
  notifications: Notification[];
  auditLogs: AuditLog[];
  aiRecommendations: AIRecommendation[];
  login: (email: string, password: string) => boolean;
  register: (userData: { name: string; email: string; password: string; role: UserRole }) => boolean;
  logout: () => void;
  switchView: (view: string) => void;
  addCustomer: (customer: Omit<Customer, 'id' | 'createdAt'>) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;
  addLead: (lead: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  convertLeadToCustomer: (leadId: string) => void;
  addLeadActivity: (activity: Omit<LeadActivity, 'id' | 'createdAt'>) => void;
  addDeal: (deal: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateDeal: (id: string, updates: Partial<Deal>) => void;
  deleteDeal: (id: string) => void;
  addDealActivity: (activity: Omit<DealActivity, 'id' | 'createdAt'>) => void;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  addAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt'>) => void;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  deleteAppointment: (id: string) => void;
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addService: (service: Omit<BusinessService, 'id' | 'createdAt'>) => void;
  updateService: (id: string, updates: Partial<BusinessService>) => void;
  deleteService: (id: string) => void;
  addInteraction: (interaction: Omit<Interaction, 'id' | 'createdAt'>) => void;
  addTicket: (ticket: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTicket: (id: string, updates: Partial<Ticket>) => void;
  deleteTicket: (id: string) => void;
  addTicketComment: (comment: Omit<TicketComment, 'id' | 'createdAt'>) => void;
  addSLA: (sla: Omit<SLA, 'id' | 'createdAt'>) => void;
  updateSLA: (id: string, updates: Partial<SLA>) => void;
  markNotificationRead: (id: string) => void;
  addUser: (user: Omit<User, 'id' | 'createdAt'>) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;
  addTenant: (tenant: Omit<Tenant, 'id'>) => void;
  updateTenant: (id: string, updates: Partial<Tenant>) => void;
  addCustomerMatch: (match: Omit<CustomerBusinessMatch, 'id' | 'createdAt'>) => void;
  addAIRecommendation: (recommendation: Omit<AIRecommendation, 'id' | 'createdAt'>) => void;
  updateAIRecommendation: (id: string, updates: Partial<AIRecommendation>) => void;
}

const CRMContext = createContext<CRMContextType | undefined>(undefined);

// Mock data
const mockTenants: Tenant[] = [
  {
    id: 't1',
    name: 'Acme Corporation',
    plan: 'pro',
    status: 'active',
    userLimit: 50,
    leadLimit: 10000,
    storageLimit: 100,
    currentUsers: 15,
    currentLeads: 450,
    currentStorage: 25,
    subscriptionStart: '2024-01-01',
    subscriptionEnd: '2025-01-01',
    billingAmount: 299
  },
  {
    id: 't2',
    name: 'TechStart Inc',
    plan: 'standard',
    status: 'active',
    userLimit: 10,
    leadLimit: 1000,
    storageLimit: 20,
    currentUsers: 5,
    currentLeads: 125,
    currentStorage: 8,
    subscriptionStart: '2024-06-01',
    subscriptionEnd: '2025-06-01',
    billingAmount: 99
  },
  {
    id: 't3',
    name: 'Small Biz LLC',
    plan: 'free',
    status: 'active',
    userLimit: 3,
    leadLimit: 100,
    storageLimit: 5,
    currentUsers: 2,
    currentLeads: 45,
    currentStorage: 2,
    subscriptionStart: '2024-11-01',
    subscriptionEnd: '2025-11-01',
    billingAmount: 0
  }
];

const mockUsers: User[] = [
  { id: 'u0', name: 'Super Admin', email: 'admin@platform.com', role: 'super_admin', status: 'active', createdAt: '2024-01-01' },
  { id: 'u1', name: 'John Owner', email: 'john@acme.com', role: 'owner', tenantId: 't1', status: 'active', createdAt: '2024-01-15' },
  { id: 'u2', name: 'Sarah Sales', email: 'sarah@acme.com', role: 'sales_manager', tenantId: 't1', status: 'active', createdAt: '2024-01-20' },
  { id: 'u3', name: 'Mike Agent', email: 'mike@acme.com', role: 'sales_agent', tenantId: 't1', status: 'active', createdAt: '2024-02-01' },
  { id: 'u4', name: 'Emma Support', email: 'emma@acme.com', role: 'support_agent', tenantId: 't1', status: 'active', createdAt: '2024-02-05' },
  { id: 'u5', name: 'Tom Manager', email: 'tom@techstart.com', role: 'owner', tenantId: 't2', status: 'active', createdAt: '2024-06-10' },
  { id: 'u6', name: 'Lisa Support Manager', email: 'lisa@acme.com', role: 'support_manager', tenantId: 't1', status: 'active', createdAt: '2024-02-10' },
  { id: 'u7', name: 'David Finance', email: 'david@acme.com', role: 'finance', tenantId: 't1', status: 'active', createdAt: '2024-02-15' },
  { id: 'u8', name: 'Rachel Viewer', email: 'rachel@acme.com', role: 'viewer', tenantId: 't1', status: 'active', createdAt: '2024-03-01' },
  { id: 'u9', name: 'Customer User', email: 'customer@example.com', role: 'customer', tenantId: 't1', status: 'active', createdAt: '2024-03-10' },
];

const mockCustomers: Customer[] = [
  {
    id: 'c1',
    tenantId: 't1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    phone: '+1-555-0101',
    company: 'Johnson & Co',
    status: 'active',
    tags: ['vip', 'enterprise'],
    preferences: 'Prefers email communication',
    interests: ['Cloud Services', 'AI Solutions'],
    createdAt: '2024-03-15',
    assignedTo: 'u2'
  },
  {
    id: 'c2',
    tenantId: 't1',
    name: 'Bob Smith',
    email: 'bob@example.com',
    phone: '+1-555-0102',
    company: 'Smith Industries',
    status: 'active',
    tags: ['medium'],
    preferences: 'Phone calls preferred',
    interests: ['CRM Solutions', 'Automation'],
    createdAt: '2024-04-20',
    assignedTo: 'u3'
  },
  {
    id: 'c3',
    tenantId: 't2',
    name: 'Carol Williams',
    email: 'carol@example.com',
    phone: '+1-555-0103',
    status: 'active',
    tags: ['startup'],
    preferences: 'Flexible',
    interests: ['Marketing Tools'],
    createdAt: '2024-07-10',
    assignedTo: 'u5'
  }
];

const mockLeads: Lead[] = [
  {
    id: 'l1',
    tenantId: 't1',
    title: 'Enterprise Software Deal',
    description: 'Potential 500-user license deal',
    status: 'qualified',
    score: 85,
    value: 50000,
    source: 'Website',
    assignedTo: 'u2',
    tags: ['high-value', 'enterprise'],
    createdAt: '2024-11-15',
    updatedAt: '2024-12-01'
  },
  {
    id: 'l2',
    tenantId: 't1',
    title: 'SMB Package Interest',
    description: 'Small business interested in starter package',
    status: 'contacted',
    score: 60,
    value: 5000,
    source: 'Referral',
    assignedTo: 'u3',
    tags: ['smb'],
    createdAt: '2024-11-20',
    updatedAt: '2024-11-25'
  },
  {
    id: 'l3',
    tenantId: 't1',
    title: 'Consulting Services',
    description: 'Need implementation consulting',
    status: 'new',
    score: 45,
    value: 15000,
    source: 'Cold Outreach',
    assignedTo: 'u3',
    tags: ['consulting'],
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01'
  },
  {
    id: 'l4',
    tenantId: 't2',
    title: 'Marketing Automation',
    description: 'Looking for marketing automation tools',
    status: 'proposal',
    score: 70,
    value: 8000,
    source: 'LinkedIn',
    assignedTo: 'u5',
    tags: ['marketing'],
    createdAt: '2024-11-01',
    updatedAt: '2024-11-28'
  }
];

const mockTasks: Task[] = [
  {
    id: 'tk1',
    tenantId: 't1',
    title: 'Follow up with Alice Johnson',
    description: 'Discuss contract renewal',
    type: 'call',
    status: 'pending',
    assignedTo: 'u2',
    createdBy: 'u2',
    relatedTo: { type: 'customer', id: 'c1' },
    dueDate: '2024-12-05',
    createdAt: '2024-12-01'
  },
  {
    id: 'tk2',
    tenantId: 't1',
    title: 'Send proposal to Enterprise lead',
    description: 'Prepare and send detailed proposal',
    type: 'email',
    status: 'in_progress',
    assignedTo: 'u2',
    createdBy: 'u2',
    relatedTo: { type: 'lead', id: 'l1' },
    dueDate: '2024-12-04',
    createdAt: '2024-11-30'
  },
  {
    id: 'tk3',
    tenantId: 't1',
    title: 'Schedule demo meeting',
    description: 'Book product demo with Bob Smith',
    type: 'meeting',
    status: 'pending',
    assignedTo: 'u3',
    createdBy: 'u2',
    relatedTo: { type: 'customer', id: 'c2' },
    dueDate: '2024-12-06',
    createdAt: '2024-12-02'
  }
];

const mockAppointments: Appointment[] = [
  {
    id: 'a1',
    tenantId: 't1',
    title: 'Quarterly Business Review',
    customerId: 'c1',
    assignedTo: 'u2',
    startTime: '2024-12-10T10:00:00',
    endTime: '2024-12-10T11:00:00',
    status: 'scheduled',
    location: 'Zoom',
    notes: 'Review Q4 performance and discuss 2025 plans',
    createdAt: '2024-11-25'
  },
  {
    id: 'a2',
    tenantId: 't1',
    title: 'Product Demo',
    customerId: 'c2',
    assignedTo: 'u3',
    startTime: '2024-12-08T14:00:00',
    endTime: '2024-12-08T15:00:00',
    status: 'scheduled',
    location: 'Office - Conference Room A',
    notes: 'Demonstrate new features',
    createdAt: '2024-12-01'
  }
];

const mockProducts: Product[] = [
  {
    id: 'p1',
    tenantId: 't1',
    name: 'CRM Pro License',
    description: 'Full-featured CRM with unlimited users',
    price: 299,
    category: 'Software',
    tags: ['subscription', 'monthly'],
    active: true,
    createdAt: '2024-01-15'
  },
  {
    id: 'p2',
    tenantId: 't1',
    name: 'Implementation Service',
    description: 'Professional implementation and training',
    price: 5000,
    category: 'Service',
    tags: ['one-time', 'professional-services'],
    active: true,
    createdAt: '2024-01-15'
  },
  {
    id: 'p3',
    tenantId: 't1',
    name: 'Support Package - Premium',
    description: '24/7 premium support with dedicated account manager',
    price: 499,
    category: 'Service',
    tags: ['subscription', 'monthly', 'support'],
    active: true,
    createdAt: '2024-01-15'
  }
];

const mockInteractions: Interaction[] = [
  {
    id: 'i1',
    tenantId: 't1',
    customerId: 'c1',
    userId: 'u2',
    type: 'call',
    summary: 'Discussed renewal options and pricing',
    sentiment: 'positive',
    keywords: ['renewal', 'pricing', 'discount'],
    notes: 'Customer is happy with the service. Interested in upgrading to Pro plan.',
    createdAt: '2024-11-28T10:30:00'
  },
  {
    id: 'i2',
    tenantId: 't1',
    customerId: 'c2',
    userId: 'u3',
    type: 'email',
    summary: 'Sent product information and case studies',
    sentiment: 'neutral',
    keywords: ['product-info', 'case-study'],
    notes: 'Awaiting response',
    createdAt: '2024-11-29T14:15:00'
  }
];

const mockTickets: Ticket[] = [
  {
    id: 'ticket1',
    tenantId: 't1',
    customerId: 'c1',
    title: 'Login issues on mobile app',
    description: 'Unable to login using mobile app. Getting error "Invalid credentials" even with correct password.',
    category: 'Technical',
    priority: 'high',
    status: 'in_progress',
    assignedTo: 'u4',
    createdAt: '2024-12-01T09:00:00',
    updatedAt: '2024-12-01T10:30:00'
  },
  {
    id: 'ticket2',
    tenantId: 't1',
    customerId: 'c2',
    title: 'Feature request: Export to Excel',
    description: 'Would like ability to export customer data to Excel format',
    category: 'Feature Request',
    priority: 'medium',
    status: 'open',
    createdAt: '2024-11-30T15:00:00',
    updatedAt: '2024-11-30T15:00:00'
  },
  {
    id: 'ticket3',
    tenantId: 't2',
    customerId: 'c3',
    title: 'Billing question',
    description: 'Need clarification on last month\'s invoice',
    category: 'Billing',
    priority: 'low',
    status: 'resolved',
    assignedTo: 'u5',
    createdAt: '2024-11-25T11:00:00',
    updatedAt: '2024-11-26T14:00:00',
    resolvedAt: '2024-11-26T14:00:00'
  }
];

export function CRMProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<string>('company-dashboard');
  const [tenants, setTenants] = useState<Tenant[]>(mockTenants);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [customerMatches, setCustomerMatches] = useState<CustomerBusinessMatch[]>([]);
  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const [leadActivities, setLeadActivities] = useState<LeadActivity[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [dealActivities, setDealActivities] = useState<DealActivity[]>([]);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [services, setServices] = useState<BusinessService[]>([]);
  const [interactions, setInteractions] = useState<Interaction[]>(mockInteractions);
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [ticketComments, setTicketComments] = useState<TicketComment[]>([]);
  const [ticketHistory, setTicketHistory] = useState<TicketHistory[]>([]);
  const [slas, setSLAs] = useState<SLA[]>([]);
  const [subscriptionPlans, setSubscriptionPlans] = useState<SubscriptionPlan[]>([]);
  const [businessSubscriptions, setBusinessSubscriptions] = useState<BusinessSubscription[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [aiRecommendations, setAIRecommendations] = useState<AIRecommendation[]>([]);

  const login = (email: string, password: string): boolean => {
    const user = users.find(u => u.email === email);
    if (user) {
      setCurrentUser(user);
      if (user.role === 'super_admin') {
        setCurrentView('super-admin-dashboard');
      } else {
        setCurrentView('company-dashboard');
      }
      return true;
    }
    return false;
  };

  const register = (userData: { name: string; email: string; password: string; role: UserRole }): boolean => {
    const newUser: User = {
      ...userData,
      id: `u${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'active',
      notificationPreferences: {
        email: true,
        inApp: true,
        tasks: true,
        leads: true,
        tickets: true
      }
    };
    setUsers([...users, newUser]);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentView('company-dashboard');
  };

  const switchView = (view: string) => {
    setCurrentView(view);
  };

  // Customer operations
  const addCustomer = (customer: Omit<Customer, 'id' | 'createdAt'>) => {
    const newCustomer: Customer = {
      ...customer,
      id: `c${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setCustomers([...customers, newCustomer]);
  };

  const updateCustomer = (id: string, updates: Partial<Customer>) => {
    setCustomers(customers.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const deleteCustomer = (id: string) => {
    setCustomers(customers.filter(c => c.id !== id));
  };

  // Lead operations
  const addLead = (lead: Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newLead: Lead = {
      ...lead,
      id: `l${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setLeads([...leads, newLead]);
  };

  const updateLead = (id: string, updates: Partial<Lead>) => {
    setLeads(leads.map(l => l.id === id ? { ...l, ...updates, updatedAt: new Date().toISOString() } : l));
  };

  const deleteLead = (id: string) => {
    setLeads(leads.filter(l => l.id !== id));
  };

  const convertLeadToCustomer = (leadId: string) => {
    const lead = leads.find(l => l.id === leadId);
    if (lead && currentUser) {
      const newCustomer: Customer = {
        id: `c${Date.now()}`,
        tenantId: lead.tenantId,
        name: lead.title,
        email: '',
        phone: '',
        status: 'active',
        tags: lead.tags,
        preferences: '',
        interests: [],
        createdAt: new Date().toISOString(),
        assignedTo: lead.assignedTo
      };
      setCustomers([...customers, newCustomer]);
      updateLead(leadId, { status: 'won', customerId: newCustomer.id });
    }
  };

  const addLeadActivity = (activity: Omit<LeadActivity, 'id' | 'createdAt'>) => {
    const newActivity: LeadActivity = {
      ...activity,
      id: `la${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setLeadActivities([...leadActivities, newActivity]);
  };

  // Deal operations
  const addDeal = (deal: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newDeal: Deal = {
      ...deal,
      id: `d${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setDeals([...deals, newDeal]);
  };

  const updateDeal = (id: string, updates: Partial<Deal>) => {
    setDeals(deals.map(d => d.id === id ? { ...d, ...updates, updatedAt: new Date().toISOString() } : d));
  };

  const deleteDeal = (id: string) => {
    setDeals(deals.filter(d => d.id !== id));
  };

  const addDealActivity = (activity: Omit<DealActivity, 'id' | 'createdAt'>) => {
    const newActivity: DealActivity = {
      ...activity,
      id: `da${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setDealActivities([...dealActivities, newActivity]);
  };

  // Task operations
  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: `tk${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Appointment operations
  const addAppointment = (appointment: Omit<Appointment, 'id' | 'createdAt'>) => {
    const newAppointment: Appointment = {
      ...appointment,
      id: `a${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setAppointments([...appointments, newAppointment]);
  };

  const updateAppointment = (id: string, updates: Partial<Appointment>) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, ...updates } : a));
  };

  const deleteAppointment = (id: string) => {
    setAppointments(appointments.filter(a => a.id !== id));
  };

  // Product operations
  const addProduct = (product: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...product,
      id: `p${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setProducts([...products, newProduct]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // Service operations
  const addService = (service: Omit<BusinessService, 'id' | 'createdAt'>) => {
    const newService: BusinessService = {
      ...service,
      id: `s${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setServices([...services, newService]);
  };

  const updateService = (id: string, updates: Partial<BusinessService>) => {
    setServices(services.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteService = (id: string) => {
    setServices(services.filter(s => s.id !== id));
  };

  // Interaction operations
  const addInteraction = (interaction: Omit<Interaction, 'id' | 'createdAt'>) => {
    const newInteraction: Interaction = {
      ...interaction,
      id: `i${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setInteractions([...interactions, newInteraction]);
  };

  // Ticket operations
  const addTicket = (ticket: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTicket: Ticket = {
      ...ticket,
      id: `ticket${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setTickets([...tickets, newTicket]);
  };

  const updateTicket = (id: string, updates: Partial<Ticket>) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t));
  };

  const deleteTicket = (id: string) => {
    setTickets(tickets.filter(t => t.id !== id));
  };

  const addTicketComment = (comment: Omit<TicketComment, 'id' | 'createdAt'>) => {
    const newComment: TicketComment = {
      ...comment,
      id: `tc${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setTicketComments([...ticketComments, newComment]);
  };

  const addSLA = (sla: Omit<SLA, 'id' | 'createdAt'>) => {
    const newSLA: SLA = {
      ...sla,
      id: `sla${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setSLAs([...slas, newSLA]);
  };

  const updateSLA = (id: string, updates: Partial<SLA>) => {
    setSLAs(slas.map(sla => sla.id === id ? { ...sla, ...updates } : sla));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  // User operations
  const addUser = (user: Omit<User, 'id' | 'createdAt'>) => {
    const newUser: User = {
      ...user,
      id: `u${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setUsers([...users, newUser]);
  };

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers(users.map(u => u.id === id ? { ...u, ...updates } : u));
  };

  const deleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  // Tenant operations
  const addTenant = (tenant: Omit<Tenant, 'id'>) => {
    const newTenant: Tenant = {
      ...tenant,
      id: `t${Date.now()}`
    };
    setTenants([...tenants, newTenant]);
  };

  const updateTenant = (id: string, updates: Partial<Tenant>) => {
    setTenants(tenants.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const addCustomerMatch = (match: Omit<CustomerBusinessMatch, 'id' | 'createdAt'>) => {
    const newMatch: CustomerBusinessMatch = {
      ...match,
      id: `cbm${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setCustomerMatches([...customerMatches, newMatch]);
  };

  const addAIRecommendation = (recommendation: Omit<AIRecommendation, 'id' | 'createdAt'>) => {
    const newRecommendation: AIRecommendation = {
      ...recommendation,
      id: `air${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setAIRecommendations([...aiRecommendations, newRecommendation]);
  };

  const updateAIRecommendation = (id: string, updates: Partial<AIRecommendation>) => {
    setAIRecommendations(aiRecommendations.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const value: CRMContextType = {
    currentUser,
    currentView,
    tenants,
    users,
    customers,
    customerMatches,
    leads,
    leadActivities,
    deals,
    dealActivities,
    tasks,
    appointments,
    products,
    services,
    interactions,
    tickets,
    ticketComments,
    ticketHistory,
    slas,
    subscriptionPlans,
    businessSubscriptions,
    notifications,
    auditLogs,
    aiRecommendations,
    login,
    register,
    logout,
    switchView,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    addLead,
    updateLead,
    deleteLead,
    convertLeadToCustomer,
    addLeadActivity,
    addDeal,
    updateDeal,
    deleteDeal,
    addDealActivity,
    addTask,
    updateTask,
    deleteTask,
    addAppointment,
    updateAppointment,
    deleteAppointment,
    addProduct,
    updateProduct,
    deleteProduct,
    addService,
    updateService,
    deleteService,
    addInteraction,
    addTicket,
    updateTicket,
    deleteTicket,
    addTicketComment,
    addSLA,
    updateSLA,
    markNotificationRead,
    addUser,
    updateUser,
    deleteUser,
    addTenant,
    updateTenant,
    addCustomerMatch,
    addAIRecommendation,
    updateAIRecommendation
  };

  return <CRMContext.Provider value={value}>{children}</CRMContext.Provider>;
}

export function useCRM() {
  const context = useContext(CRMContext);
  if (!context) {
    throw new Error('useCRM must be used within CRMProvider');
  }
  return context;
}