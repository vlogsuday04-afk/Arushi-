import type { PolicyDocument } from '../data/privacyContent';

interface PermissionMatrixProps {
  doc: PolicyDocument;
}

export function PermissionMatrix({ doc }: PermissionMatrixProps) {
  return (
    <div className="mt-8 pt-6 border-t border-[var(--color-hairline)]">
      <h3 className="font-editorial-serif text-base font-semibold text-[var(--color-ink)] mb-4">
        {doc.permissionSummaryTitle}
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-[var(--color-ink)]/20 text-[var(--color-ink-muted)]">
              <th scope="col" className="py-2.5 pr-4 font-medium whitespace-nowrap">
                {doc.permissionHeaders.permission}
              </th>
              <th scope="col" className="py-2.5 px-4 font-medium">
                {doc.permissionHeaders.purpose}
              </th>
              <th scope="col" className="py-2.5 pl-4 font-medium">
                {doc.permissionHeaders.control}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-hairline)]">
            {doc.permissionRows.map((row) => (
              <tr key={row.permission} className="align-top">
                <td className="py-3.5 pr-4 font-medium text-[var(--color-ink)] whitespace-nowrap">
                  {row.permission}
                </td>
                <td className="py-3.5 px-4 text-[var(--color-ink-secondary)] leading-relaxed">
                  {row.purpose}
                </td>
                <td className="py-3.5 pl-4 text-[var(--color-ink-secondary)] leading-relaxed">
                  {row.control}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
