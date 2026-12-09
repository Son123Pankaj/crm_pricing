/**
 * Product screenshots that are safe to publish. Counts in the showcase are
 * derived from these records so an empty category never implies fake views.
 */
export const crmSnapshotCategories = [
  { id: 'bpa', name: 'BPA', description: 'Process Automation', icon: 'workflow' },
  { id: 'crm', name: 'CRM', description: 'Customer Platform', icon: 'customers' },
  { id: 'command-center', name: 'Command Center', description: 'Operations & Monitoring', icon: 'monitor' },
  { id: 'sales', name: 'Sales', description: 'Pipeline & Deals', icon: 'pipeline' }
];

export const crmSnapshots = [
  {
    id: 'omnichannel-workspace',
    categoryId: 'crm',
    title: 'Omnichannel workspace and work queue',
    src: '/images/crm/crm-omnichannel-workspace.jpg',
    width: 1360,
    height: 330,
    alt: 'Avyukta CRM workspace showing communication channels and task, ticket, proposal, invoice and project shortcuts',
    insight: 'The workspace brings call, dialer, WhatsApp, email and social-channel shortcuts together with task, ticket, document, proposal, invoice, payment and project queues.'
  }
];
