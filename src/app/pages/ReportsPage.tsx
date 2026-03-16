import { useMemo } from 'react';
import { loadStaff } from '../data/staffStore';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from 'recharts';
import { Users, BookOpen, GraduationCap, Award } from 'lucide-react';

export default function ReportsPage() {
  const staff = useMemo(() => loadStaff(), []);

  const stats = useMemo(() => {
    const total = staff.length;
    let categories: Record<string, number> = {};
    let subjects: Record<string, number> = {};
    let highestCat = 0;
    
    staff.forEach(s => {
      // Category Stats
      let cat = s.category?.toLowerCase() || '';
      let catKey = 'Без категории';
      if (cat.includes('высшая') || cat.includes('педагог-исследователь') || cat.includes('шебер')) {
        catKey = 'Высшая / Исследователь';
        highestCat++;
      } else if (cat.includes('первая') || cat.includes('сарапшы')) {
        catKey = 'Первая / Эксперт';
      } else if (cat.includes('вторая') || cat.includes('модератор')) {
        catKey = 'Вторая / Модератор';
      } else if (cat.includes('педагог')) {
        catKey = 'Педагог';
      }
      categories[catKey] = (categories[catKey] || 0) + 1;

      // Subject Stats (exclude empty)
      if (s.subject && s.subject.length > 2) {
        let sub = s.subject.split(',')[0].trim();
        subjects[sub] = (subjects[sub] || 0) + 1;
      }
    });

    const categoryData = Object.entries(categories).map(([name, value]) => ({ name, value }));
    const subjectData = Object.entries(subjects)
      .sort((a, b) => b[1] - a[1]) // Sort desc
      .slice(0, 7) // Top 7 subjects
      .map(([name, value]) => ({ name, value }));

    return { total, categoryData, subjectData, highestCat };
  }, [staff]);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#a855f7'];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Аналитика и Отчеты</h2>
        <p className="text-gray-600 mt-1">Визуализация статистики по персоналу школы</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl border border-border flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><Users size={24} /></div>
          <div>
            <p className="text-sm text-gray-500">Всего сотрудников</p>
            <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-border flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-lg"><Award size={24} /></div>
          <div>
            <p className="text-sm text-gray-500">Высшая категория</p>
            <p className="text-2xl font-bold text-gray-900">{stats.highestCat}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-border flex items-center gap-4">
          <div className="p-3 bg-amber-100 text-amber-600 rounded-lg"><GraduationCap size={24} /></div>
          <div>
            <p className="text-sm text-gray-500">% Высшей кат.</p>
            <p className="text-2xl font-bold text-gray-900">
              {stats.total > 0 ? Math.round((stats.highestCat / stats.total) * 100) : 0}%
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-border flex items-center gap-4">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-lg"><BookOpen size={24} /></div>
          <div>
            <p className="text-sm text-gray-500">Предметов</p>
            <p className="text-2xl font-bold text-gray-900">{Object.keys(stats.subjectData).length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-border p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 border-b pb-2">Статистика по категориям</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {stats.categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => [`${value} чел.`, 'Количество']}
                  contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 border-b pb-2">Топ-7 предметов по числу учителей</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={stats.subjectData}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip 
                  cursor={{ fill: '#F3F4F6' }}
                  contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} name="Учителей" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
