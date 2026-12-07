import { useMemo } from 'react';
import { useMediaQuery } from '@mantine/hooks';

export const MOBILE_QUERY = '(max-width: 48em)';

/**
 * Narrow-screen column set for a table.
 *
 * On phones, drops the columns listed in `hide` (matched on `id` or
 * `accessorKey`) and applies per-column `overrides` (e.g. make the name column
 * flexible). Above the breakpoint the original columns are returned untouched,
 * so desktop is unaffected.
 */
const useMobileColumns = (columns, { hide = [], overrides = {} } = {}) => {
  const isMobile = useMediaQuery(MOBILE_QUERY, false, {
    getInitialValueInEffect: false,
  });
  const visibleColumns = useMemo(() => {
    if (!isMobile) return columns;
    const keyOf = (c) => c.id ?? c.accessorKey;
    return columns
      .filter((c) => !hide.includes(keyOf(c)))
      .map((c) => ({ ...c, ...(overrides[keyOf(c)] || {}) }));
    // hide/overrides are static per table
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [columns, isMobile]);
  return { columns: visibleColumns, isMobile };
};

export default useMobileColumns;
