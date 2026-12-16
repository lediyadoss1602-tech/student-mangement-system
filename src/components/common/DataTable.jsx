import { useMemo, useState } from 'react';
import { Search, ArrowUpDown, RotateCcw } from 'lucide-react';

export function DataTable({
  title,
  subtitle,
  columns = [],
  data = [],
  searchPlaceholder = 'Search records...',
  searchFields = [],
  filterConfig = null,
  loading = false,
  emptyTitle = 'No matching records found',
  emptyDescription = 'Try adjusting your search query or clearing active filters.',
  headerAction = null,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterValue, setFilterValue] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const filteredData = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let rows = data.filter((row) => {
      if (filterConfig && filterValue !== 'all') {
        if (String(row[filterConfig.field]) !== filterValue) {
          return false;
        }
      }

      if (!query) return true;

      const keysToSearch = searchFields.length > 0 ? searchFields : columns.map((c) => c.key);
      return keysToSearch.some((key) => {
        const val = row[key];
        return val !== undefined && val !== null && String(val).toLowerCase().includes(query);
      });
    });

    if (sortConfig.key) {
      rows = [...rows].sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        if (aVal === bVal) return 0;
        if (aVal === undefined || aVal === null) return 1;
        if (bVal === undefined || bVal === null) return -1;

        const comparison =
          typeof aVal === 'number' && typeof bVal === 'number'
            ? aVal - bVal
            : String(aVal).localeCompare(String(bVal));

        return sortConfig.direction === 'asc' ? comparison : -comparison;
      });
    }

    return rows;
  }, [data, searchQuery, filterValue, filterConfig, searchFields, columns, sortConfig]);

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFilterValue('all');
    setSortConfig({ key: null, direction: 'asc' });
  };

  return (
    <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {(title || searchFields.length > 0 || filterConfig || headerAction) ? (
        <div className="px-5 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div>
            {title ? <h2 className="text-base font-semibold text-[#172B4D]">{title}</h2> : null}
            {subtitle ? <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p> : null}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-initial min-w-[210px]">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="w-full pl-9 pr-3 py-2 text-sm bg-[#F5F7FA] border border-slate-200 rounded-lg text-[#172B4D] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#4A90E2]"
              />
            </div>

            {filterConfig ? (
              <div className="flex items-center gap-1 p-1 bg-[#F5F7FA] border border-slate-200 rounded-lg overflow-x-auto">
                <button
                  type="button"
                  onClick={() => setFilterValue('all')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filterValue === 'all'
                      ? 'bg-white text-[#172B4D] shadow-xs'
                      : 'text-slate-600 hover:text-[#172B4D]'
                  }`}
                >
                  All
                </button>
                {filterConfig.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setFilterValue(opt)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filterValue === opt
                        ? 'bg-white text-[#172B4D] shadow-xs'
                        : 'text-slate-600 hover:text-[#172B4D]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : null}

            {headerAction}
          </div>
        </div>
      ) : null}

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-[#F5F7FA]/70">
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={`py-3 px-4 text-xs font-semibold text-slate-600 whitespace-nowrap ${
                    col.align === 'right' ? 'text-right' : 'text-left'
                  }`}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => handleSort(col.key)}
                      className="inline-flex items-center gap-1 hover:text-[#172B4D] cursor-pointer"
                    >
                      <span>{col.label}</span>
                      <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-sm">
            {loading ? (
              Array.from({ length: 4 }).map((_, idx) => (
                <tr key={idx}>
                  {columns.map((col) => (
                    <td key={col.key} className="py-3.5 px-4">
                      <div className="h-4 bg-slate-100 rounded animate-pulse w-3/4" />
                    </td>
                  ))}
                </tr>
              ))
            ) : filteredData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="py-10 px-4 text-center">
                  <p className="text-sm font-medium text-[#172B4D]">{emptyTitle}</p>
                  <p className="text-xs text-slate-500 mt-1">{emptyDescription}</p>
                  {(searchQuery || filterValue !== 'all') ? (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#172B4D] bg-[#F5F7FA] hover:bg-slate-200/70 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset Filters</span>
                    </button>
                  ) : null}
                </td>
              </tr>
            ) : (
              filteredData.map((row, rowIndex) => (
                <tr
                  key={row.id || row.registerNumber || row.ticket || row.code || rowIndex}
                  className="hover:bg-[#F5F7FA]/60 transition-colors"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`py-3 px-4 text-[#172B4D] ${
                        col.align === 'right' ? 'text-right tabular-nums' : 'text-left'
                      } ${col.mono ? 'font-mono text-xs tabular-nums' : ''}`}
                    >
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {!loading && filteredData.length > 0 ? (
        <div className="px-5 py-2.5 border-t border-slate-100 bg-[#F5F7FA]/40 flex items-center justify-between text-xs text-slate-500 tabular-nums">
          <span>
            Showing {filteredData.length} of {data.length} records
          </span>
          {(searchQuery || filterValue !== 'all') ? (
            <button
              type="button"
              onClick={resetFilters}
              className="text-[#4A90E2] hover:underline font-medium cursor-pointer"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
