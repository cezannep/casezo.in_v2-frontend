'use client';

import { useState } from 'react';
import { cases } from '../data/cases.data';
import type { CaseFilter } from '../types/case.types';

export function useCases() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<CaseFilter>('All Cases');
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const filtered = cases.filter((item) =>
    (filter === 'All Cases' || item.status === filter) &&
    `${item.title} ${item.lawyer} ${item.id}`.toLowerCase().includes(search.trim().toLowerCase())
  );
  const pages = Math.max(1, Math.ceil(filtered.length / size));
  return {
    search, filter, page, size, pages, total: filtered.length,
    rows: filtered.slice((page - 1) * size, page * size),
    setPage,
    changeSearch(value: string) { setSearch(value); setPage(1); },
    changeFilter(value: CaseFilter) { setFilter(value); setPage(1); },
    changeSize(value: number) { setSize(value); setPage(1); },
    count(value: CaseFilter) { return value === 'All Cases' ? cases.length : cases.filter(item => item.status === value).length; },
  };
}
