import { getReportById } from '@/lib/db';
import ReportForm from '../form';
import { notFound } from 'next/navigation';

export default function EditReportPage({ params }: { params: { id: string } }) {
  const report = getReportById(params.id);
  if (!report) {
    notFound();
  }

  return (
    <ReportForm
      reportId={report.id}
      initialData={{
        author: report.author,
        week: report.week,
        done: report.done,
        nextPlan: report.nextPlan,
        risk: report.risk,
      }}
    />
  );
}
