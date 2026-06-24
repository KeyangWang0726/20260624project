import { NextRequest, NextResponse } from 'next/server';
import { getReportById, updateReport, deleteReport, validateWeekFormat } from '@/lib/db';
import { UpdateReportInput } from '@/lib/types';

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const report = getReportById(params.id);
  if (!report) {
    return NextResponse.json({ error: '周报不存在' }, { status: 404 });
  }
  return NextResponse.json(report);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = (await request.json()) as UpdateReportInput;

  if (body.week !== undefined && !validateWeekFormat(body.week)) {
    return NextResponse.json({ error: 'week 格式必须为 YYYY-Www，如 2026-W26' }, { status: 400 });
  }

  if (body.author !== undefined && !body.author) {
    return NextResponse.json({ error: 'author 不能为空' }, { status: 400 });
  }

  const report = updateReport(params.id, body);
  if (!report) {
    return NextResponse.json({ error: '周报不存在' }, { status: 404 });
  }
  return NextResponse.json(report);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const deleted = deleteReport(params.id);
  if (!deleted) {
    return NextResponse.json({ error: '周报不存在' }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
