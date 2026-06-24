'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Report {
  id: string;
  author: string;
  week: string;
  done: string;
  nextPlan: string;
  risk: string;
  createdAt: string;
}

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [filterAuthor, setFilterAuthor] = useState('');
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchReports = async (author?: string) => {
    setLoading(true);
    const url = author ? `/api/reports?author=${encodeURIComponent(author)}` : '/api/reports';
    const res = await fetch(url);
    if (!res.ok) {
      setReports([]);
      setLoading(false);
      return;
    }
    const data = await res.json();
    setReports(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleFilter = () => {
    fetchReports(filterAuthor || undefined);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确认删除这条周报？')) return;
    await fetch(`/api/reports/${id}`, { method: 'DELETE' });
    fetchReports(filterAuthor || undefined);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      <h1>团队周报</h1>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="按作者筛选"
          value={filterAuthor}
          onChange={(e) => setFilterAuthor(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleFilter()}
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', flex: 1 }}
        />
        <button onClick={handleFilter} style={{ padding: '8px 16px' }}>筛选</button>
        <button
          onClick={() => router.push('/reports/new')}
          style={{ padding: '8px 16px', background: '#0070f3', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          新建周报
        </button>
      </div>

      {loading ? (
        <p>加载中...</p>
      ) : reports.length === 0 ? (
        <p>暂无周报</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #eee' }}>
              <th style={{ padding: '10px', textAlign: 'left' }}>作者</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>周次</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>本周完成</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>下周计划</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>风险</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>操作</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>{r.author}</td>
                <td style={{ padding: '10px' }}>{r.week}</td>
                <td style={{ padding: '10px' }}>{r.done}</td>
                <td style={{ padding: '10px' }}>{r.nextPlan}</td>
                <td style={{ padding: '10px' }}>{r.risk || '-'}</td>
                <td style={{ padding: '10px' }}>
                  <button
                    onClick={() => router.push(`/reports/${r.id}`)}
                    style={{ marginRight: '8px', padding: '4px 10px', cursor: 'pointer' }}
                  >
                    编辑
                  </button>
                  <button
                    onClick={() => handleDelete(r.id)}
                    style={{ padding: '4px 10px', color: 'red', cursor: 'pointer', background: 'none', border: '1px solid red', borderRadius: '4px' }}
                  >
                    删除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
