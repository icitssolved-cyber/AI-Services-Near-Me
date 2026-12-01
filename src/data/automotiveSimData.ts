export interface SimulatedDealershipLead {
  id: string;
  fictionalCustomerName: string;
  scenarioLabel: string;
  vehicleInterest: string;
  channel: string;
  daysSinceLastContact: number;
  lastInteractionSummary: string;
  simulatedClassification: 'Hot' | 'Warm' | 'Cold';
  classificationReason: string;
  recommendedAction: string;
  followUpCadence: string;
  suggestedMessage: string;
  approvalChecklist: string[];
}

export const AUTOMOTIVE_SIMULATION_LEADS: SimulatedDealershipLead[] = [
  {
    id: 'sim-01',
    fictionalCustomerName: 'Marcus Holloway (Fictional Record)',
    scenarioLabel: 'Unanswered Text Message',
    vehicleInterest: '2024 Honda CR-V EX-L AWD (Pre-Owned)',
    channel: 'Dealership SMS Thread',
    daysSinceLastContact: 1,
    lastInteractionSummary:
      'Asked yesterday at 4:40 PM whether the 2024 CR-V EX-L is still on the lot and if Saturday morning test drives are open. No reply sent yet.',
    simulatedClassification: 'Hot',
    classificationReason:
      'Direct availability question paired with a specific near-term test-drive timeframe (Saturday morning) and zero staff response.',
    recommendedAction:
      'Immediate salesperson-approved text confirmation with two Saturday time slots plus a brief courtesy call if no reply within 2 hours.',
    followUpCadence: 'Immediate approved SMS -> +2h courtesy call -> +24h confirmation reminder',
    suggestedMessage:
      'Hi Marcus, this is [Salesperson Name] at [Dealership Name]. Apologies for the delay—the 2024 CR-V EX-L AWD you asked about is currently available to view. Would 9:30 AM or 11:00 AM this Saturday work better for a quick test drive?',
    approvalChecklist: [
      'Confirm vehicle stock availability in dealership inventory',
      'Verify customer SMS opt-in status before sending',
      'Assign specific salesperson name and direct callback number',
    ],
  },
  {
    id: 'sim-02',
    fictionalCustomerName: 'Elena Vasquez (Fictional Record)',
    scenarioLabel: 'Missed Inbound Sales Call',
    vehicleInterest: '2025 Ford F-150 XLT Crew Cab',
    channel: 'Missed Showroom Phone Call',
    daysSinceLastContact: 0,
    lastInteractionSummary:
      'Called the sales desk at 12:18 PM during lunch rush; call rang out without a voicemail left. Phone number matches an internet inquiry from 3 days ago regarding towing capacity.',
    simulatedClassification: 'Hot',
    classificationReason:
      'Inbound phone call from a recent web lead indicates active shopping intent and high likelihood of calling competing dealerships if unreturned.',
    recommendedAction:
      'Flag on today’s priority call list for immediate callback and send an approved brief follow-up email with towing specs.',
    followUpCadence: 'Priority human callback now -> Approved summary email -> Day 2 check-in',
    suggestedMessage:
      'Hi Elena, I saw we missed your call a few minutes ago here at [Dealership Name]. I pulled the towing package specs for the 2025 F-150 XLT you asked about earlier this week—let me know a good time to connect or reply here with any questions.',
    approvalChecklist: [
      'Verify exact trim and towing equipment sheet',
      'Confirm missed call was not already returned by another rep',
      'Approve outbound email/text copy before dispatch',
    ],
  },
  {
    id: 'sim-03',
    fictionalCustomerName: 'David Park (Fictional Record)',
    scenarioLabel: '60-Day Lead Reactivation',
    vehicleInterest: 'Midsize 3-Row SUV (Lease or Finance)',
    channel: 'CRM Internet Lead (62 Days Old)',
    daysSinceLastContact: 62,
    lastInteractionSummary:
      'Visited showroom two months ago comparing three-row SUVs; mentioned waiting until current vehicle inspection expired in late autumn. Last BDC touch was 48 days ago.',
    simulatedClassification: 'Warm',
    classificationReason:
      'Explicit future buying window aligns with the current month; prospect engaged constructively during prior showroom visit.',
    recommendedAction:
      'Send a low-pressure 60-day reactivation email referencing the prior conversation and offering a fresh inventory overview.',
    followUpCadence: 'Day 60 check-in email -> Day 65 gentle follow-up -> Pause if unengaged',
    suggestedMessage:
      'Hi David, hope your fall is going well. You mentioned back in September that you might revisit 3-row SUV options around this time—if you are still exploring, I would be happy to share a quick list of our current arrivals with no pressure. Just reply if helpful.',
    approvalChecklist: [
      'Confirm customer has not already purchased or opted out',
      'Verify salesperson ownership in CRM',
      'Review wording for natural, non-pushy tone',
    ],
  },
  {
    id: 'sim-04',
    fictionalCustomerName: 'Rachel & Tom Bennett (Fictional Record)',
    scenarioLabel: '30-Day Trade-In Follow-Up',
    vehicleInterest: 'Certified Pre-Owned Subaru Outback',
    channel: 'Website Trade Appraisal Form',
    daysSinceLastContact: 31,
    lastInteractionSummary:
      'Submitted an online trade-in estimate request 31 days ago and opened two dealership emails, but never scheduled an in-person appraisal.',
    simulatedClassification: 'Warm',
    classificationReason:
      'Repeated email opens suggest ongoing interest, though the prospect has not yet committed to a showroom visit.',
    recommendedAction:
      'Send an approved brief check-in offering a quick 15-minute appraisal appointment or answering any questions about their current vehicle.',
    followUpCadence: 'Day 30 tailored note -> Day 37 single follow-up -> Move to 90-day nurture',
    suggestedMessage:
      'Hi Rachel and Tom, checking back in from [Dealership Name] regarding your Outback search and trade-in inquiry last month. If you still want a straightforward in-person appraisal or have questions on current certified inventory, we can set aside 15 minutes whenever convenient.',
    approvalChecklist: [
      'Avoid quoting binding trade values without inspection',
      'Verify communication consent preferences',
      'Confirm assigned BDC or sales consultant signature',
    ],
  },
  {
    id: 'sim-05',
    fictionalCustomerName: 'kevin.m.sample (Fictional Record)',
    scenarioLabel: '180-Day Dormant Inquiry',
    vehicleInterest: 'Compact Commuter Sedan',
    channel: 'Online Marketplace Inquiry (184 Days Old)',
    daysSinceLastContact: 184,
    lastInteractionSummary:
      'Sent a single "Is this available?" message six months ago and never replied to two initial responses.',
    simulatedClassification: 'Cold',
    classificationReason:
      'Extended inactivity (180+ days) with zero prior two-way engagement; low probability unless buying plans changed recently.',
    recommendedAction:
      'Queue for a single polite, opt-out-friendly 180-day status check—only if customer consent allows—and archive cleanly if no response.',
    followUpCadence: 'Single courtesy check-in -> Auto-archive after 7 days if no reply',
    suggestedMessage:
      'Hi Kevin, quick check-in from [Dealership Name]—we noticed you reached out earlier this year about a commuter sedan. If you already found the right car, no need to reply (or let us know and we will close your file). If you are still looking, we are happy to help.',
    approvalChecklist: [
      'Verify original channel permits follow-up and opt-out is clear',
      'Keep to a single touch to respect customer inbox',
      'Do not request financing or sensitive personal data',
    ],
  },
];
