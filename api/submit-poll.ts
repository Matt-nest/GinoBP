import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Client } from '@notionhq/client';

// Notion property types for the existing database schema
interface PollPayload {
  name: string;
  email: string;
  phone: string;
  status: string;
  weekends: string[];
  format: string;
  budget: string;
  transport: string;
  activities: string[];
  setup: string[];
  saturdayNight: string;
  strippers: string;
  depositTiming: string;
  depositAmount: string;
  anythingElse: string;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Validate env vars
  const token = process.env.NOTION_ACCESS_TOKEN;
  const databaseId = process.env.NOTION_DATABASE_ID;

  if (!token || !databaseId) {
    return res.status(500).json({ error: 'Server configuration error' });
  }

  const body = req.body as PollPayload;

  // Lightweight validation
  if (!body.name || !body.name.trim()) {
    return res.status(400).json({ error: 'Name is required' });
  }
  if (!body.status || !body.status.trim()) {
    return res.status(400).json({ error: 'Status is required' });
  }

  const notion = new Client({ auth: token });

  try {
    await notion.pages.create({
      parent: { database_id: databaseId },
      properties: {
        // Title property
        'Name': {
          title: [{ text: { content: body.name.trim() } }],
        },
        // Contact properties
        ...(body.email?.trim() ? { 'Email': { email: body.email.trim() } } : {}),
        ...(body.phone?.trim() ? { 'Phone number': { phone_number: body.phone.trim() } } : {}),
        // Select properties
        'Status': {
          select: body.status ? { name: body.status } : null,
        },
        'Trip length': {
          select: body.format ? { name: body.format } : null,
        },
        'Budget': {
          select: body.budget ? { name: body.budget } : null,
        },
        'Travel': {
          select: body.transport ? { name: body.transport } : null,
        },
        'Saturday night': {
          select: body.saturdayNight ? { name: body.saturdayNight } : null,
        },
        'Strippers': {
          select: body.strippers ? { name: body.strippers } : null,
        },
        'Deposit timing': {
          select: body.depositTiming ? { name: body.depositTiming } : null,
        },
        'Deposit amount': {
          select: body.depositAmount ? { name: body.depositAmount } : null,
        },
        // Multi-select properties
        'Weekends': {
          multi_select: (body.weekends || []).map((w: string) => ({ name: w })),
        },
        'Activities': {
          multi_select: (body.activities || []).map((a: string) => ({ name: a })),
        },
        'Must-haves': {
          multi_select: (body.setup || []).map((s: string) => ({ name: s })),
        },
        // Rich text
        'Notes': {
          rich_text: body.anythingElse
            ? [{ text: { content: body.anythingElse.trim() } }]
            : [],
        },
        // Date
        'Submitted at': {
          date: { start: new Date().toISOString() },
        },
      } as any,
    });

    return res.status(200).json({ success: true });
  } catch (err: any) {
    console.error('Notion API error:', err?.message || err);
    return res.status(500).json({
      error: 'Failed to save response. Please try again.',
    });
  }
}
