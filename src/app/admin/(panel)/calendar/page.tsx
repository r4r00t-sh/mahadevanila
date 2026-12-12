 "use client";
import Link from "next/link";
import { DemoAction } from "@/components/demo/demo-action";
import { adminPath } from "@/config/admin-path";
import { formatINR } from "@/lib/utils";
import { mockRooms } from "@/mock";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Availability calendar</h1>
      <p className="mt-2 text-sm text-forest-900/60">Sample data for the design preview. Buttons are UI-only.</p>
      
      <div className="mt-8 overflow-x-auto rounded-2xl border border-forest-900/10">
        <table className="min-w-[640px] w-full text-left text-sm">
          <thead className="sticky top-0 bg-sage-100">
            <tr>
              <th className="p-3">Hut</th>
              {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d) => (
                <th key={d} className="p-3">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mockRooms.map((r) => (
              <tr key={r.id} className="border-t border-forest-900/10">
                <td className="p-3 font-medium">{r.name}</td>
                {Array.from({ length: 7 }).map((_, i) => (
                  <td key={i} className={`p-3 ${i === 3 || i === 4 ? 'bg-clay-500/15' : 'bg-white'}`}>
                    {i === 3 || i === 4 ? 'Hold' : 'Open'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      
      
      
    </div>
  );
}
