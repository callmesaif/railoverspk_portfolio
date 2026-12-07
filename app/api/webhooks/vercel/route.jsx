import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase-admin';

export async function POST(req) {
  const secret = process.env.VERCEL_WEBHOOK_SECRET;
  const signature = req.headers.get('x-vercel-signature');
  if (!secret || !signature) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  // Verify the exact raw body before parsing or trusting payload fields.
  const rawBody = await req.text();
  const expected = createHmac('sha1', secret).update(rawBody).digest();
  const received = Buffer.from(signature, 'hex');
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  try {
    const body = JSON.parse(rawBody);
    const { type, payload } = body || {};
    const deployment = payload?.deployment;
    if (!deployment?.id || typeof deployment.id !== 'string') {
      return NextResponse.json({ message: 'Ignored non-deployment event' }, { status: 200 });
    }
    const depData = {
      id: deployment.id,
      state: deployment.state || type || 'UNKNOWN',
      commitMessage: deployment.meta?.githubCommitMessage || 'Manual / Auto Deployment',
      branch: deployment.meta?.githubCommitRef || 'main',
      url: deployment.url ? `https://${String(deployment.url).replace(/^https?:\/\//i, '')}` : '',
      createdAt: deployment.created || Date.now(),
      updatedAt: new Date(),
    };
    await adminDb.collection('deployments').doc(deployment.id).set(depData, { merge: true });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Vercel webhook processing failed:', error.message);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 400 });
  }
}
