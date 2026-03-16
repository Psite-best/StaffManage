import { useState, useMemo } from 'react';
import { loadStaff, StaffRecord } from '../data/staffStore';
import { AlertCircle, Clock, CheckCircle } from 'lucide-react';

export default function AttestationPage() {
  const [staff] = useState<StaffRecord[]>(() => loadStaff());
  const currentYear = new Date().getFullYear();

  const { danger, warning, soon, ok } = useMemo(() => {
    const danger: StaffRecord[] = [];
    const warning: StaffRecord[] = [];
    const soon: StaffRecord[] = [];
    const ok: StaffRecord[] = [];

    staff.forEach((s) => {
      if (!s.nextAttestation) {
        ok.push(s);
        return;
      }

      const match = s.nextAttestation.match(/\d{4}/);
      if (!match) {
        ok.push(s);
        return;
      }

      const year = parseInt(match[0], 10);
      if (year < currentYear) {
        danger.push(s);
      } else if (year === currentYear) {
        warning.push(s);
      } else if (year === currentYear + 1) {
        soon.push(s);
      } else {
        ok.push(s);
      }
    });

    return { danger, warning, soon, ok };
  }, [staff, currentYear]);

  const Column = ({ title, icon, data, colorClass, bgClass }: any) => (
    <div className={`flex flex-col rounded-xl border border-border p-4 ${bgClass}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="font-semibold text-gray-900">{title}</h3>
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
          {data.length}
        </span>
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto max-h-[600px] pr-2 scrollbar-thin">
        {data.map((s: StaffRecord, idx: number) => (
          <div key={idx} className="bg-white p-3 rounded-lg border border-border shadow-sm">
            <h4 className="font-medium text-sm text-gray-900">{s.fullName}</h4>
            <div className="mt-2 text-xs text-gray-500 flex justify-between">
              <span>{s.category || 'Без категории'}</span>
              <span className="font-medium text-gray-700">{s.nextAttestation}</span>
            </div>
            <div className="mt-1 text-xs text-gray-500">
              {s.subject || s.position || 'Должность не указана'}
            </div>
          </div>
        ))}
        {data.length === 0 && (
          <div className="text-center text-sm text-gray-500 py-4">Нет сотрудников</div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Аттестация сотрудников</h2>
          <p className="text-gray-600 mt-1">Доска контроля сроков аттестации персонала</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Column
          title="Просрочено"
          icon={<AlertCircle className="w-5 h-5 text-red-500" />}
          data={danger}
          colorClass="bg-red-100 text-red-700 border border-red-200"
          bgClass="bg-red-50/30"
        />
        <Column
          title={`В этом году (${currentYear})`}
          icon={<Clock className="w-5 h-5 text-orange-500" />}
          data={warning}
          colorClass="bg-orange-100 text-orange-700 border border-orange-200"
          bgClass="bg-orange-50/30"
        />
        <Column
          title={`В следующем (${currentYear + 1})`}
          icon={<Clock className="w-5 h-5 text-blue-500" />}
          data={soon}
          colorClass="bg-blue-100 text-blue-700 border border-blue-200"
          bgClass="bg-blue-50/30"
        />
        <Column
          title="В порядке"
          icon={<CheckCircle className="w-5 h-5 text-green-500" />}
          data={ok}
          colorClass="bg-green-100 text-green-700 border border-green-200"
          bgClass="bg-green-50/30"
        />
      </div>
    </div>
  );
}
