import { formatCsvCell } from './validation';

export interface StoredLead {
  id: string;
  leadCode: string;
  leadType: 'consultation' | 'contact' | 'assessment';
  firstName: string;
  lastName: string;
  companyName: string;
  phone: string;
  email: string;
  website: string;
  industry: string;
  interestedServices: string[];
  primaryChallenge: string;
  preferredContactMethod: 'phone' | 'email' | 'text' | 'either';
  preferredDate: string;
  preferredTime: string;
  additionalInfo: string;
  serviceInquiryConsent: boolean;
  marketingConsent: boolean;
  consentTimestamp: string;
  sourcePage: string;
  status: 'new' | 'contacted' | 'qualified' | 'proposal_sent' | 'converted' | 'archived';
  temperature: 'unclassified' | 'hot' | 'warm' | 'cold';
  appointmentStatus: 'none' | 'pending' | 'confirmed' | 'rescheduled' | 'completed' | 'cancelled';
  followUpDate: string;
  internalNotes: string;
  createdAtIso?: string;
}

export interface DashboardLeadMetrics {
  totalLeads: number;
  newLeads: number;
  hotLeads: number;
  warmLeads: number;
  coldLeads: number;
  pendingAppointments: number;
  confirmedAppointments: number;
  convertedCustomers: number;
}

export function computeLeadMetrics(leads: StoredLead[]): DashboardLeadMetrics {
  return leads.reduce<DashboardLeadMetrics>(
    (acc, lead) => {
      acc.totalLeads += 1;
      if (lead.status === 'new') acc.newLeads += 1;
      if (lead.temperature === 'hot') acc.hotLeads += 1;
      if (lead.temperature === 'warm') acc.warmLeads += 1;
      if (lead.temperature === 'cold') acc.coldLeads += 1;
      if (lead.appointmentStatus === 'pending') acc.pendingAppointments += 1;
      if (lead.appointmentStatus === 'confirmed') acc.confirmedAppointments += 1;
      if (lead.status === 'converted') acc.convertedCustomers += 1;
      return acc;
    },
    {
      totalLeads: 0,
      newLeads: 0,
      hotLeads: 0,
      warmLeads: 0,
      coldLeads: 0,
      pendingAppointments: 0,
      confirmedAppointments: 0,
      convertedCustomers: 0,
    }
  );
}

export function exportLeadsToCsv(leads: StoredLead[]): string {
  const headers = [
    'Lead Code',
    'Type',
    'First Name',
    'Last Name',
    'Company',
    'Phone',
    'Email',
    'Website',
    'Industry',
    'Interested Services',
    'Status',
    'Temperature',
    'Appointment Status',
    'Preferred Date',
    'Preferred Time',
    'Follow-Up Date',
    'Preferred Contact',
    'Service Inquiry Consent',
    'Marketing Consent',
    'Consent Timestamp',
    'Source Page',
    'Primary Challenge',
    'Internal Notes',
  ];

  const rows = leads.map((lead) =>
    [
      lead.leadCode,
      lead.leadType,
      lead.firstName,
      lead.lastName,
      lead.companyName,
      lead.phone,
      lead.email,
      lead.website,
      lead.industry,
      lead.interestedServices.join('; '),
      lead.status,
      lead.temperature,
      lead.appointmentStatus,
      lead.preferredDate,
      lead.preferredTime,
      lead.followUpDate,
      lead.preferredContactMethod,
      lead.serviceInquiryConsent ? 'Yes' : 'No',
      lead.marketingConsent ? 'Yes' : 'No',
      lead.consentTimestamp,
      lead.sourcePage,
      lead.primaryChallenge,
      lead.internalNotes,
    ]
      .map(formatCsvCell)
      .join(',')
  );

  return [headers.map(formatCsvCell).join(','), ...rows].join('\n');
}
