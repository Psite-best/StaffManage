import { useState } from 'react';
import { loadStaff, StaffRecord } from '../data/staffStore';
import { Search, Calculator, Calendar } from 'lucide-react';
import { Input } from '../components/ui/input';

export default function TariffPage() {
  const [staff] = useState<StaffRecord[]>(() => loadStaff());
  const [search, setSearch] = useState('');

  // Local state to simulate mock tariff data (hours)
  const [hoursGrid, setHoursGrid] = useState<Record<string, { sep: string; jan: string }>>({});

  const handleHourChange = (name: string, type: 'sep' | 'jan', val: string) => {
    setHoursGrid(prev => ({
      ...prev,
      [name]: {
        ...(prev[name] || { sep: '18', jan: '18' }),
        [type]: val
      }
    }));
  };

  const filteredStaff = staff.filter(s =>
    s.fullName.toLowerCase().includes(search.toLowerCase()) ||
    (s.subject || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 border-b-2 border-primary pb-1 inline-block">Тарификация</h2>
          <p className="text-gray-600 mt-2">Расчет педагогической нагрузки (часов) по состоянию на 1 сентября и 5 января</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-primary/10 text-primary p-3 rounded-xl flex items-center gap-2">
            <Calculator className="w-5 h-5" />
            <span className="font-semibold text-sm">Тарифная сетка</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-border p-4">
        <div className="flex items-center">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Поиск по ФИО или предмету..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-border text-gray-700">
                <th className="py-4 px-6 font-medium">Сотрудник</th>
                <th className="py-4 px-6 font-medium">Должность / Предмет</th>
                <th className="py-4 px-6 font-medium text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    Часы (1 Сентября)
                  </div>
                </th>
                <th className="py-4 px-6 font-medium text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Calendar className="w-4 h-4 text-orange-500" />
                    Часы (5 Января)
                  </div>
                </th>
                <th className="py-4 px-6 font-medium text-center">Ставка</th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.map((s, idx) => {
                const sep = hoursGrid[s.fullName]?.sep || '18';
                const jan = hoursGrid[s.fullName]?.jan || '18';
                
                // Assuming 18 hours is 1 full rate (ставка)
                const rateSep = (parseFloat(sep) || 0) / 18;
                const rateJan = (parseFloat(jan) || 0) / 18;
                const avgRate = ((rateSep + rateJan) / 2).toFixed(2);

                return (
                  <tr key={idx} className="border-b border-border hover:bg-gray-50">
                    <td className="py-4 px-6 font-medium text-gray-900">{s.fullName}</td>
                    <td className="py-4 px-6 text-gray-600">
                      {s.position && <div className="text-xs font-semibold">{s.position}</div>}
                      {s.subject && <div>{s.subject}</div>}
                      {!s.position && !s.subject && '-'}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <Input
                        type="number"
                        className="w-20 mx-auto text-center"
                        value={sep}
                        onChange={(e) => handleHourChange(s.fullName, 'sep', e.target.value)}
                      />
                    </td>
                    <td className="py-4 px-6 text-center">
                      <Input
                        type="number"
                        className="w-20 mx-auto text-center"
                        value={jan}
                        onChange={(e) => handleHourChange(s.fullName, 'jan', e.target.value)}
                      />
                    </td>
                    <td className="py-4 px-6 text-center border-l border-border bg-gray-50/50">
                      <span className="font-semibold text-primary">{avgRate} {avgRate === '1.00' && '★'}</span>
                    </td>
                  </tr>
                );
              })}
              {filteredStaff.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-500">Сотрудники не найдены</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
