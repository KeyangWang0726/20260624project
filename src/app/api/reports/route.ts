import { NextRequest, NextResponse } from 'next/server';
import { getReports, createReport, validateWeekFormat } from '@/lib/db';
import { CreateReportInput } from '@/lib/types';

export async function GET(request: NextRequest) {
  const author = request.nextUrl.searchParams.get('author') || undefined;
  const reports = getReports(author);
  return NextResponse.json(reports);
}

export async function POST(request: NextRequest) {
  let body: Partial<CreateReportInput>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: '请求体必须是合法 JSON' }, { status: 400 });
  }

  if (!body.author || !body.week) {
    return NextResponse.json({ error: 'author 和 week 必填' }, { status: 400 });
  }

  if (!validateWeekFormat(body.week)) {
    return NextResponse.json({ error: 'week 格式必须为 YYYY-Www，如 2026-W26' }, { status: 400 });
  }

  if (!body.done || !body.nextPlan) {
    return NextResponse.json({ error: 'done 和 nextPlan 必填' }, { status: 400 });
  }

  const report = createReport(body as CreateReportInput);
  return NextResponse.json(report, { status: 201 });
}
