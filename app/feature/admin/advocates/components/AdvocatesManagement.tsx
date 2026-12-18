'use client';

import { useState } from 'react';
import { Bell, Menu, Users, CircleCheck, Clock, UserRoundX, Ban, ArrowRight, Search, RefreshCw, Filter, MoreVertical, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { toast } from 'sonner';
import AdminSideNavbar from '../../components/AdminSideNavbar';
import { useAdvocates } from '../hooks/useAdvocates';
import type { Advocate } from '../types/advocate.types';

const control = 'h-9 rounded-md border border-[#ededf0] bg-white px-3 text-[12px] shadow-sm';
const badge = {
  Verified: 'bg-[#e9f6ef] text-[#16834d]',
  Pending: 'bg-[#fff3e4] text-[#dc851a]',
  Rejected: 'bg-[#fceced] text-[#dc2626]',
  Active: 'bg-[#e9f6ef] text-[#16834d]',
  Blocked: 'bg-[#fceced] text-[#dc2626]',
};

export default function AdvocatesManagement() {
  const a = useAdvocates();
  const [sidebar, setSidebar] = useState(true);
  const [menu, setMenu] = useState<string | null>(null);
  const [detail, setDetail] = useState<Advocate | null>(null);
  const [filters, setFilters] = useState(false);
  const verifiedPercent = a.statsCounts.total
    ? `${((a.statsCounts.verified / a.statsCounts.total) * 100).toFixed(1)}% of total`
    : '0% of total';

  const stats = [
    { count: a.statsCounts.total, title: 'Total Advocates', note: 'View all', Icon: Users, color: '#1264dc', bg: '#e8f1fd', action: a.reset },
    { count: a.statsCounts.verified, title: 'Verified Advocates', note: verifiedPercent, Icon: CircleCheck, color: '#16834d', bg: '#e4f4eb' },
    { count: a.statsCounts.pending, title: 'Pending Verification', note: 'Requires attention', Icon: Clock, color: '#ed8b19', bg: '#fff1e4' },
    { count: a.statsCounts.rejected, title: 'Rejected Advocates', note: 'View rejected', Icon: UserRoundX, color: '#6940b8', bg: '#f0eafb', action: () => { a.reset(); a.setVerification('Rejected'); } },
    { count: a.statsCounts.blocked, title: 'Blocked Advocates', note: 'View blocked', Icon: Ban, color: '#dc2626', bg: '#fceeee', action: () => { a.reset(); a.setStatus('Blocked'); } },
  ];

  return (
    <div className="flex min-h-screen bg-white font-[Arial,sans-serif] text-[#11151c]">
      <AdminSideNavbar isOpen={sidebar} onClose={() => setSidebar(false)} />
      <div className="min-w-0 flex-1">
        <header className="flex h-22.75 items-center justify-between border-b border-black px-6">
          <div className="flex items-center gap-6">
            <button aria-label="Toggle sidebar" className="cursor-pointer" onClick={() => setSidebar(!sidebar)}><Menu size={30} /></button>
            <div>
              <h1 className="font-serif text-[30px] font-bold leading-tight">Welcome Back, Client</h1>
              <p className="mt-1 text-[13px] text-[#777]">Stay on top of your Cases, deadlines and client matters.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 pr-4">
            <Bell size={27} />
            <span className="relative grid size-9.5 place-items-center rounded-full bg-black text-[27px] text-white">C<span className="absolute bottom-0 right-0 size-[9px] rounded-full border border-white bg-green-600" /></span>
          </div>
        </header>
        <main className="px-6.25 pb-10 pt-4">
          <h2 className="text-[21px] font-semibold">Advocates</h2>
          <p className="mt-1 text-[13px] text-[#4b5563]">View and manage all advocates on the platform.</p>
          <div className="mb-5 mt-4.25 grid grid-cols-1 gap-4.5 sm:grid-cols-2 xl:grid-cols-5">
            {stats.map(({ count, title, note, Icon, color, bg, action }) => (
              <div key={title} className="flex min-h-26.5 gap-4 rounded-lg border border-[#f0f0f0] p-4.25 shadow-sm">
                <span className="grid size-10.5 shrink-0 place-items-center rounded-lg" style={{ color, background: bg }}><Icon size={27} /></span>
                <div>
                  <p className="text-[21px] font-semibold leading-6">{count}</p>
                  <p className="mt-1 text-[12px]">{title}</p>
                  {action ? (
                    <button onClick={action} className="mt-3 flex items-center gap-3 text-[11px] text-[#1264dc]">{note}<ArrowRight size={14} /></button>
                  ) : <p className="mt-3 text-[11px] text-[#4b5563]">{note}</p>}
                </div>
              </div>
            ))}
          </div>
          <section className="rounded-lg border border-[#f0f0f0] shadow-sm">
            <div className="space-y-3 px-[21px] py-5">
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative w-[660px] max-w-full">
                  <input value={a.search} onChange={e => a.setSearch(e.target.value)} placeholder="Search by name, email, phone, or bar council number..." className={`${control} w-full pr-10`} />
                  <Search size={18} className="absolute right-3 top-2 text-gray-600" />
                </div>
                <div className="flex gap-1 xl:ml-[13%]">
                  <button aria-label="Refresh advocates" onClick={() => void a.refetch()} className={`${control} grid w-[78px] place-items-center`}><RefreshCw size={15} /></button>
                  <button onClick={a.exportCsv} className={`${control} w-[78px]`}>Export</button>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <select aria-label="Account status" value={a.status} onChange={e => a.setStatus(e.target.value)} className={`${control} w-[157px]`}>
                  {['All Status', 'Active', 'Blocked'].map(v => <option key={v}>{v}</option>)}
                </select>
                <select aria-label="Verification status" value={a.verification} onChange={e => a.setVerification(e.target.value)} className={`${control} w-[175px]`}>
                  {['All Verification Status', 'Verified', 'Pending', 'Rejected'].map(v => <option key={v}>{v}</option>)}
                </select>
                <select aria-label="Specialization" value={a.specialization} onChange={e => a.setSpecialization(e.target.value)} className={`${control} w-[178px]`}>
                  {['All Specializations', 'Civil', 'Corporate', 'Family', 'Criminal', 'IP Law', 'Arbitration', 'NCLT', 'Taxation'].map(v => <option key={v}>{v}</option>)}
                </select>
                <button onClick={() => setFilters(!filters)} className={`${control} flex items-center gap-2`}><Filter size={15} /> Filters</button>
                {filters && <button onClick={() => { a.reset(); setFilters(false); }} className={control}>Clear filters</button>}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-275 table-fixed text-left text-[12px] text-[#374151]">
                <colgroup>
                  {[4.5, 19, 11, 11.5, 9, 11.5, 10.5, 12, 11].map((w, i) => <col key={i} style={{ width: `${w}%` }} />)}
                </colgroup>
                <thead className="h-10 bg-[#f7f7f9] text-[10px]">
                  <tr>
                    <th className="pl-[21px] font-medium">#</th>
                    {['ADVOCATE', 'BAR COUNCIL NO.', 'SPECIALIZATION', 'EXPERIENCE', 'VERIFICATION STATUS', 'ACCOUNT STATUS', 'JOINED ON', 'ACTIONS'].map((v) => <th key={v} className="font-medium">{v}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {a.rows.map((row, index) => (
                    <tr key={row.id} className="h-[71px] border-b border-[#f2f2f2]">
                      <td className="pl-[21px] font-medium text-gray-500">{index + 1}</td>
                      <td>
                        <div className="flex items-center gap-[18px]">
                          <span className="grid size-[39px] shrink-0 place-items-center rounded-full text-[14px] font-semibold" style={{ color: row.color, background: `${row.color}0d` }}>{row.name.split(' ').map(n => n[0]).join('')}</span>
                          <div className="leading-[17px]">
                            <p className="font-semibold text-black">{row.name}</p>
                            <p className="text-[11px]">{row.email}</p>
                            <p className="text-[11px]">{row.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td>{row.bar}</td>
                      <td>{row.specialization}</td>
                      <td>{row.experience}+ years</td>
                      <td><span className={`rounded px-2 py-1 text-[11px] ${badge[row.verification]}`}>● &nbsp;{row.verification}</span></td>
                      <td><span className={`rounded px-3 py-1 text-[11px] ${badge[row.status]}`}>{row.status}</span></td>
                      <td>{row.joined}</td>
                      <td className="relative">
                        <div className="flex items-center justify-between pr-7">
                          <button
                            disabled={a.updatingId === row.id}
                            onClick={() => row.status === 'Blocked' ? void a.toggleAccountStatus(row) : setDetail(row)}
                            className={`h-6.75 w-15.75 rounded border text-[11px] disabled:opacity-50 ${row.status === 'Blocked' ? 'border-red-300 text-red-600' : 'border-[#e9e9ec]'}`}
                          >
                            {row.status === 'Blocked' ? 'Unblock' : row.verification === 'Pending' ? 'Review' : 'View'}
                          </button>
                          <button aria-label={`Actions for ${row.name}`} onClick={() => setMenu(menu === row.id ? null : row.id)}><MoreVertical size={18} /></button>
                        </div>
                        {menu === row.id && (
                          <div className="absolute right-5 top-12 z-20 w-32 rounded border bg-white p-2 shadow-lg">
                            <button className="block w-full p-2 text-left" onClick={() => { setDetail(row); setMenu(null); }}>View details</button>
                            <button
                              disabled={a.updatingId === row.id}
                              className="block w-full p-2 text-left disabled:opacity-50"
                              onClick={() => { void a.toggleAccountStatus(row); setMenu(null); }}
                            >
                              {row.status === 'Active' ? 'Block' : 'Unblock'}
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {a.isLoading && <p className="p-10 text-center text-gray-500">Loading advocates...</p>}
              {!a.isLoading && a.error && (
                <div className="p-10 text-center text-red-600">
                  <p>{a.error}</p>
                  <button onClick={() => void a.refetch()} className="mt-2 underline">Retry</button>
                </div>
              )}
              {!a.isLoading && !a.error && !a.rows.length && <p className="p-10 text-center text-gray-500">No advocates found.</p>}
            </div>
            <footer className="flex min-h-15.75 items-center justify-between px-4.75 text-[12px] text-[#374151]">
              <span>Showing {a.rows.length ? 1 : 0} to {a.rows.length} of {a.rows.length} advocates</span>
              <div className="flex gap-3">
                <button disabled aria-label="Previous page" className="grid size-8 place-items-center rounded border border-gray-100 text-gray-400"><ChevronLeft size={16} /></button>
                <span className="grid size-8 place-items-center rounded-md bg-[#795000] text-white">1</span>
                <button disabled aria-label="Next page" className="grid size-8 place-items-center rounded border border-gray-100 text-gray-400"><ChevronRight size={16} /></button>
              </div>
            </footer>
          </section>
        </main>
      </div>
      {detail && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={() => setDetail(null)}>
          <div role="dialog" aria-modal="true" aria-label="Advocate details" className="w-full max-w-md space-y-3 rounded-lg bg-white p-6" onClick={e => e.stopPropagation()}>
            <button aria-label="Close" className="float-right" onClick={() => setDetail(null)}><X size={20} /></button>
            <h2 className="text-xl font-semibold">{detail.name}</h2>
            <p>{detail.email}</p><p>{detail.phone}</p><p>{detail.bar}</p><p>{detail.specialization}</p>
            {detail.verification === 'Pending' && (
              <div className="flex gap-3">
                <button className="rounded bg-green-700 px-4 py-2 text-white" onClick={() => { toast.info('Advocate verification API is not available yet.'); setDetail(null); }}>Approve</button>
                <button className="rounded bg-red-700 px-4 py-2 text-white" onClick={() => { toast.info('Advocate verification API is not available yet.'); setDetail(null); }}>Reject</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
