import { useTable } from '@tanstack/react-table';
import {
    createColumnHelper,
    coreFeatures,
    rowPaginationFeature,
    tableFeatures,
} from '@tanstack/table-core';
import { cn } from '@/lib/utils';

interface Client {
    id: number;
    name: string;
    email: string;
    company: string;
    status: 'Active' | 'Inactive';
    lastActivity: string;
}

const features = tableFeatures({
    ...coreFeatures,
    rowPaginationFeature,
});

const columnHelper = createColumnHelper<typeof features, Client>();

const columns = columnHelper.columns([
    columnHelper.accessor('id', {
        header: '#',
        cell: (info: any) => info.getValue(),
    }),
    columnHelper.accessor('name', {
        header: 'Client Name',
        cell: (info: any) => {
            const value = info.getValue() as string;
            return (
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-teal-500 text-xs font-bold text-white">
                        {value.split(' ')[0][0]}
                        {value.split(' ')[1]?.[0] || ''}
                    </div>
                    <span>{value}</span>
                </div>
            );
        },
    }),
    columnHelper.accessor('email', {
        header: 'Email',
        cell: (info: any) => info.getValue(),
    }),
    columnHelper.accessor('company', {
        header: 'Company',
        cell: (info: any) => info.getValue(),
    }),
    columnHelper.accessor('status', {
        header: 'Status',
        cell: (info: any) => {
            const value = info.getValue() as 'Active' | 'Inactive';
            return (
                <span
                    className={cn(
                        'rounded px-2 py-1 text-xs font-medium',
                        value === 'Active'
                            ? 'bg-teal-100 text-teal-800'
                            : 'bg-red-100 text-red-800',
                    )}
                >
                    {value}
                </span>
            );
        },
    }),
    columnHelper.accessor('lastActivity', {
        header: 'Last Activity',
        cell: (info: any) => info.getValue(),
    }),
]);

const initialData: Client[] = [
    {
        id: 1,
        name: 'Acme Corp',
        email: 'contact@acme.com',
        company: 'Acme Industries',
        status: 'Active',
        lastActivity: '2 min ago',
    },
    {
        id: 2,
        name: 'Beta LLC',
        email: 'hello@beta.com',
        company: 'Beta Solutions',
        status: 'Inactive',
        lastActivity: '15 min ago',
    },
    {
        id: 3,
        name: 'Gamma Ltd',
        email: 'info@gamma.com',
        company: 'Gamma Corp',
        status: 'Active',
        lastActivity: '1 hour ago',
    },
    {
        id: 4,
        name: 'Delta Co',
        email: 'sales@delta.com',
        company: 'Delta Inc',
        status: 'Active',
        lastActivity: '3 hours ago',
    },
    {
        id: 5,
        name: 'Echo Corp',
        email: 'support@echo.com',
        company: 'Echo Systems',
        status: 'Inactive',
        lastActivity: 'Yesterday',
    },
];

export function DataTable() {
    const table = useTable({
        columns,
        data: initialData,
        features,
        initialState: {
            pagination: {
                pageIndex: 0,
                pageSize: 10,
            },
        },
    });

    return (
        <div className="w-full overflow-hidden rounded-lg bg-white shadow-sm dark:bg-neutral-900">
            <thead className="border-medium-gray/30 border-b bg-neutral-50 dark:bg-neutral-900">
                <tr>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <th
                            key={headerGroup.id}
                            className={cn(
                                'text-dark-gray dark:text-light-gray p-3 text-left text-xs font-medium',
                                'bg-neutral-50 dark:bg-neutral-900',
                            )}
                        >
                            {headerGroup.headers.map((header) => (
                                <div
                                    key={header.id}
                                    className={cn(
                                        'p-2',
                                        header.isPlaceholder && 'invisible',
                                    )}
                                >
                                    {header.isPlaceholder ? null : (
                                        <span>
                                            {typeof header.column.columnDef
                                                .header === 'function'
                                                ? header.column.columnDef.header(
                                                      header.getContext(),
                                                  )
                                                : header.column.columnDef
                                                      .header}
                                        </span>
                                    )}
                                </div>
                            ))}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
                {table.getRowModel().rows.length === 0 ? (
                    <tr>
                        <td
                            colSpan={6}
                            className="py-8 text-center text-neutral-500"
                        >
                            No data available
                        </td>
                    </tr>
                ) : (
                    table.getRowModel().rows.map((row) => (
                        <tr
                            key={row.id}
                            className={cn(
                                'hover:bg-teal-50 dark:hover:bg-teal-900/50',
                                'cursor-pointer transition-colors',
                            )}
                        >
                            {row.getAllCells().map((cell) => (
                                <td key={cell.id} className="p-3">
                                    {typeof cell.column.columnDef.cell ===
                                    'function'
                                        ? cell.column.columnDef.cell(
                                              cell.getContext(),
                                          )
                                        : cell.getValue()}
                                </td>
                            ))}
                        </tr>
                    ))
                )}
            </tbody>
        </div>
    );
}
