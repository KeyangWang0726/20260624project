'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface ReportFormProps {
  initialData?: {
    author: string;
    week: string;
    done: string;
    nextPlan: string;
    risk: string;
  };
  reportId?: string;
}

export default function ReportForm({ initialData, reportId }: ReportFormProps) {
  const [author, setAuthor] = useState(initialData?.author || '');
  const [week, setWeek] = useState(initialData?.week || '');
  const [done, setDone] = useState(initialData?.done || '');
  const [nextPlan, setNextPlan] = useState(initialData?.nextPlan || '');
  const [risk, setRisk] = useState(initialData?.risk || '');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!author || !week) {
      setError('作者和周次必填');
      return;
    }

    if (!/^\d{4}-W(0[1-9]|[1-4]\d|5[0-3])$/.test(week)) {
      setError('周次格式必须为 YYYY-Www（W01-W53），如 2026-W26');
      return;
    }

    if (!done || !nextPlan) {
      setError('本周完成和下周计划必填');
      return;
    }

    setSaving(true);

    try {
      const url = reportId ? `/api/reports/${reportId}` : '/api/reports';
      const method = reportId ? 'PUT' : 'POST';
      const body = { author, week, done, nextPlan, risk };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || '保存失败');
        return;
      }

      router.push('/reports');
      router.refresh();
    } catch {
      setError('网络错误');
    } finally {
      setSaving(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '8px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    boxSizing: 'border-box',
    marginBottom: '12px',
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>{reportId ? '编辑周报' : '新建周报'}</h1>

      {error && (
        <div style={{ color: 'red', marginBottom: '12px', padding: '8px', background: '#ffe0e0', borderRadius: '4px' }}>
          {error}
        </div>
      )}

      <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>作者 *</label>
      <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} style={inputStyle} required />

      <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>周次 *（格式 YYYY-Www）</label>
      <input type="text" value={week} onChange={(e) => setWeek(e.target.value)} placeholder="2026-W26" style={inputStyle} required />

      <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>本周完成 *</label>
      <textarea value={done} onChange={(e) => setDone(e.target.value)} style={{ ...inputStyle, minHeight: '80px' }} required />

      <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>下周计划 *</label>
      <textarea value={nextPlan} onChange={(e) => setNextPlan(e.target.value)} style={{ ...inputStyle, minHeight: '80px' }} required />

      <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>风险（可选）</label>
      <textarea value={risk} onChange={(e) => setRisk(e.target.value)} style={{ ...inputStyle, minHeight: '60px' }} />

      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          type="submit"
          disabled={saving}
          style={{
            padding: '10px 20px',
            background: '#0070f3',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: saving ? 'not-allowed' : 'pointer',
            opacity: saving ? 0.6 : 1,
          }}
        >
          {saving ? '保存中...' : '保存'}
        </button>
        <button
          type="button"
          onClick={() => router.push('/reports')}
          style={{ padding: '10px 20px', background: '#eee', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          取消
        </button>
      </div>
    </form>
  );
}
