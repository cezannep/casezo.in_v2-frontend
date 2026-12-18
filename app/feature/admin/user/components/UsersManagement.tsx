'use client';
import { useState } from 'react';
import { Menu, Bell, Users, Search, Download, MoreVertical, ChevronLeft, ChevronRight, ArrowUpDown, X } from 'lucide-react';
import AdminSideNavbar from '../../components/AdminSideNavbar';
import { useUsers } from '../hooks/useUsers';
import type { User } from '../types/user.types';
const control = 'h-10 rounded-[5px] border border-[#e5e7eb] bg-white px-3 text-[13px] text-[#374151] shadow-sm';
const statusStyle = { Active: 'bg-[#e5f7ec] text-[#16834d]', Inactive: 'bg-[#f3f4f6] text-[#626975]', Blocked: 'bg-[#fce8e8] text-[#d53030]' };


export default function UsersManagement() {
    const u = useUsers();
    const [sidebar, setSidebar] = useState(true);
    const [menu, setMenu] = useState<string | null>(null), [detail, setDetail] = useState<User | null>(null), [filters, setFilters] = useState(false);
    return <div className="min-h-screen bg-white text-[#101318] font-[Arial,sans-serif] flex">
        <AdminSideNavbar isOpen={sidebar} onClose={() => setSidebar(false)} />
        <div className="min-w-0 flex-1">
            <header className="flex h-[91px] items-center justify-between border-b border-black px-6">
                <div className="flex items-center gap-6">
                    <button
                        aria-label="Toggle sidebar"
                        onClick={() => setSidebar(!sidebar)}
                    >
                        <Menu size={30} />
                    </button>
                    <div>
                        <h1 className="font-serif text-[30px] font-bold leading-tight text-black">Welcome Back, Client</h1>
                        <p className="mt-1 text-[13px] text-[#777]">Stay on top of your Cases, deadlines and client matters.</p>
                    </div>
                </div>
                <div className="flex items-center gap-6 pr-4">
                    <Bell size={27} />
                    <div className="relative grid h-[38px] w-[38px] place-items-center rounded-full bg-black text-[27px] text-white">C
                        <span className="absolute bottom-0 right-0 h-[9px] w-[9px] rounded-full border border-white bg-green-600" />
                    </div>
                </div>
            </header>
            <main
                className="px-[25px] pt-[20px] pb-[26px] 2xl:pr-[68px]"
                style={{ maxWidth: 1600 }}
            >
                <div className="flex items-center gap-[17px]">
                    <span className="grid h-[48px] w-[48px] place-items-center rounded-full bg-[#edf3fd] text-[#174bcc]">
                        <Users size={25} />
                    </span>
                    <div>
                        <h2 className="text-[21px] font-semibold">Users</h2>
                        <p className="text-[13px] text-[#4b5563]">View and manage all registered users on the platform.</p>
                    </div>
                </div>
                <div className="mt-[22px] flex gap-[16px] border-b border-[#ededed]">
                    {['All Users', 'Active', 'Inactive', 'Blocked'].map(t => <button
                        key={t}
                        onClick={() => { u.setStatus(t); u.setPage(1) }}
                        className={`h-[48px] px-[13px] text-[14px] ${u.status === t ? 'border-b-2 border-[#2555dc] font-medium text-[#1647c5]' : 'text-[#374151]'}`}
                    >{t}</button>)}
                </div>
                <div className="relative my-[21px] flex flex-wrap items-end justify-between gap-4">
                    <div className="relative w-[410px] max-w-full">
                        <input
                            value={u.search}
                            onChange={e => { u.setSearch(e.target.value); u.setPage(1) }}
                            placeholder="Search by name, email or phone number..."
                            className={`${control} w-full pr-10`}
                        />
                        <Search
                            size={18}
                            className="absolute right-4 top-3 text-gray-500"
                        />
                    </div>
                    <div className="flex flex-wrap gap-[45px] max-xl:gap-3">
                        {[{ label: 'Role', value: u.role, options: ['All Roles', 'Client'], change: u.setRole }, 
                        { label: 'Status', value: u.status === 'All Users' ? 'All Status' : u.status, options: ['All Status', 'Active', 'Inactive', 'Blocked'], change: (v: string) => u.setStatus(v === 'All Status' ? 'All Users' : v) }, 
                        { label: 'Joined', value: u.joined, options: ['All Time', '2025', '2026'], change: u.setJoined }].map(f => <label
                            key={f.label}
                            className="flex flex-col gap-1 text-[11px] text-gray-600"
                        >
                            {f.label}
                            <select
                                className={`${control} min-w-[96px] !h-[34px]`}
                                value={f.value}
                                onChange={e => { f.change(e.target.value); u.setPage(1) }}
                            >
                                {f.options.map(o => <option key={o}>{o}</option>)}
                            </select>
                        </label>)}
                    </div>
                    <button
                        onClick={() => setFilters(!filters)}
                        className={`${control} flex items-center gap-3 px-4`}
                    >
                        <Download size={16} />Filters
                    </button>
                    {filters && <div className="absolute right-0 top-full z-20 mt-2 rounded border bg-white p-3 shadow-lg">
                        <button onClick={() => { u.reset(); setFilters(false) }}>Clear all filters</button>
                    </div>}
                </div>
                <section className="rounded-[5px] border border-[#f0f0f0] shadow-[0_1px_4px_#00000005]">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[1000px] table-fixed text-left text-[12px]">
                            <colgroup>
                                {[5, 21, 11.5, 14.5, 18.5, 11.5, 12, 6].map((w, i) => <col
                                    key={i}
                                    style={{ width: `${w}%` }}
                                />)}
                            </colgroup>
                            <thead className="h-[44px] bg-[#f7f7f9] text-[10px] font-medium text-[#374151]">
                                <tr>
                                    <th className="pl-4 font-medium">#</th>
                                    {([{ label: 'USER', key: 'name' }, { label: 'ROLE', key: 'role' }, { label: 'PHONE', key: 'phone' }, { label: 'EMAIL', key: 'email' }, { label: 'STATUS', key: 'status' }, { label: 'JOINED ON', key: 'joined' }] as { label: string; key: keyof User }[]).map(c => <th
                                        key={c.key}
                                        className="font-medium"
                                    >
                                        <button
                                            className="flex items-center gap-1"
                                            onClick={() => u.sortBy(c.key)}
                                        >
                                            {c.label}
                                            <ArrowUpDown size={11} />
                                        </button>
                                    </th>)}
                                    <th className="font-medium">ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {u.rows.map((r, index) => <tr
                                    key={r.id}
                                    className="h-[62px] border-b border-[#f1f1f1] text-[#374151]"
                                >
                                    <td className="pl-4 font-medium text-gray-500">
                                        {(u.page - 1) * u.size + index + 1}
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-[15px]">
                                            <span
                                                style={{ background: r.color }}
                                                className="grid h-[25px] w-[25px] shrink-0 place-items-center rounded-full text-[13px] text-white"
                                            >
                                                {r.name[0]}
                                            </span>
                                            <div className="font-semibold text-black">
                                                {r.name}
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="rounded bg-[#eaf2fd] px-2 py-1 text-[11px] text-[#1764c5]">
                                            {r.role}
                                        </span>
                                    </td>
                                    <td>
                                        {r.phone}
                                    </td>
                                    <td>
                                        {r.email}
                                    </td>
                                    <td>
                                        <span className={`rounded-md px-2 py-1 text-[11px] ${statusStyle[r.status]}`}>
                                            {r.status}
                                        </span>
                                    </td>
                                    <td>
                                        {r.joined}
                                    </td>
                                    <td className="relative">
                                        <button
                                            aria-label={`Actions for ${r.name}`}
                                            onClick={() => setMenu(menu === r.id ? null : r.id)}
                                            className="grid h-[31px] w-[30px] place-items-center rounded border border-[#e5e7eb]"
                                        >
                                            <MoreVertical size={16} />
                                        </button>
                                        {menu === r.id && <div className="absolute right-4 top-12 z-20 w-36 rounded border bg-white p-1 shadow-lg">
                                            {['View details', r.status === 'Blocked' ? 'Unblock' : 'Block'].map(a => <button
                                                key={a}
                                                className="block w-full px-3 py-2 text-left"
                                                onClick={() => { if (a === 'View details') setDetail(r); else u.update(r.id, a === 'Block' ? 'Blocked' : 'Active'); setMenu(null) }}
                                            >{a}</button>)}
                                        </div>}
                                    </td>
                                </tr>)}
                                <tr>
                                    <td colSpan={8} className="p-0">
                                        {u.isLoading && <p className="p-10 text-center text-gray-500">Loading users...</p>}
                                        {!u.isLoading && u.error && (
                                            <div className="p-10 text-center text-red-600">
                                                <p>{u.error}</p>
                                                <button onClick={() => void u.refetch()} className="mt-2 underline">Retry</button>
                                            </div>
                                        )}
                                        {!u.isLoading && !u.error && !u.rows.length && (
                                            <p className="p-10 text-center text-gray-500">No users found.</p>
                                        )}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <footer className="flex min-h-[95px] flex-wrap items-center justify-between gap-4 px-4 text-[13px] text-[#374151]">
                        <span>Showing
                            {u.total ? (u.page - 1) * u.size + 1 : 0} to
                            {Math.min(u.page * u.size, u.total)} of
                            {u.total} users
                        </span>
                        <div className="flex items-center gap-2">
                            <select
                                className={`${control} mr-2 !h-[34px]`}
                                value={u.size}
                                onChange={e => { u.setSize(Number(e.target.value)); u.setPage(1) }}
                            >
                                {[5, 10, 20, 50].map(n => <option
                                    key={n}
                                    value={n}
                                >{n} per page</option>)}
                            </select>
                            <button
                                aria-label="Previous page"
                                disabled={u.page === 1}
                                onClick={() => u.setPage(u.page - 1)}
                                className="grid h-[34px] w-[33px] place-items-center rounded border border-gray-200 disabled:opacity-40"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            {Array.from({ length: u.pages }, (_, i) => i + 1).map(p => <button
                                key={p}
                                onClick={() => u.setPage(p)}
                                className={`h-[34px] w-[33px] rounded border ${p === u.page ? 'border-[#1648c9] bg-[#1648c9] text-white' : 'border-gray-200'}`}
                            >{p}</button>)}
                            <button
                                aria-label="Next page"
                                disabled={u.page === u.pages}
                                onClick={() => u.setPage(u.page + 1)}
                                className="grid h-[34px] w-[33px] place-items-center rounded border border-gray-200 disabled:opacity-40"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </footer>
                </section>
            </main>
        </div>
        {detail && <div
            className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
            onClick={() => setDetail(null)}
        >
            <div
                role="dialog"
                aria-modal="true"
                className="w-full max-w-md rounded-lg bg-white p-6"
                onClick={e => e.stopPropagation()}
            >
                <button
                    aria-label="Close"
                    className="float-right"
                    onClick={() => setDetail(null)}
                >
                    <X />
                </button>
                <h2 className="text-xl font-semibold">
                    {detail.name}
                </h2>
                <div className="mt-4 space-y-2 text-sm">
                    {[detail.id, detail.email, detail.phone, detail.status, detail.joined].map(v => <p key={v}>{v}</p>)}
                </div>
            </div>
        </div>}
    </div>;
}
