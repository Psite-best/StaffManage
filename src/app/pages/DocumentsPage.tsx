import { useState } from 'react';
import { loadStaff } from '../data/staffStore';
import { Search, FileText, Upload, CheckCircle2, ChevronRight, CornerDownRight } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';

export default function DocumentsPage() {
  const [staff] = useState(() => loadStaff());
  const [search, setSearch] = useState('');
  const [expandedStaff, setExpandedStaff] = useState<string | null>(null);

  // Mock state to track documents
  const [documentChecks, setDocumentChecks] = useState<Record<string, Record<string, boolean>>>({});

  const toggleCheck = (staffName: string, docKey: string) => {
    setDocumentChecks(prev => ({
      ...prev,
      [staffName]: {
        ...(prev[staffName] || {}),
        [docKey]: !(prev[staffName]?.[docKey] || false)
      }
    }));
  };

  const filteredStaff = staff.filter(s =>
    s.fullName.toLowerCase().includes(search.toLowerCase())
  );

  const reqDocs = [
    { key: 'statement', label: 'Заявление' },
    { key: 'portfolio', label: 'Портфолио' },
    { key: 'certs', label: 'Сертификаты (прохождение курсов)' },
    { key: 'char', label: 'Характеристика / Рекомендательное письмо' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 border-b-2 border-primary pb-1 inline-block">Документы</h2>
          <p className="text-gray-600 mt-2">Сбор и контроль документации для прохождения аттестации</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-border p-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Поиск сотрудника..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="divide-y divide-border">
          {filteredStaff.map((person, idx) => {
            const checks = documentChecks[person.fullName] || {};
            const completedCount = Object.values(checks).filter(Boolean).length;
            const isAllDone = completedCount === reqDocs.length;
            const isExpanded = expandedStaff === person.fullName;

            return (
              <div key={idx} className="transition-colors hover:bg-gray-50/50">
                {/* Header Row */}
                <div 
                  className="flex items-center justify-between p-4 cursor-pointer"
                  onClick={() => setExpandedStaff(isExpanded ? null : person.fullName)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-medium">
                      {person.fullName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{person.fullName}</h4>
                      <p className="text-sm text-gray-500">
                        {person.position || person.subject || 'Должность не указана'} 
                        <span className="mx-2">•</span> 
                        Аттестация: <span className="font-medium text-gray-700">{person.nextAttestation || 'Нет данных'}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium px-2.5 py-1 rounded-full ${isAllDone ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                        Собрано {completedCount} из {reqDocs.length}
                      </span>
                      {isAllDone && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                    </div>
                    <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="pl-16 pr-6 pb-6 pt-2 bg-gray-50/50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {reqDocs.map((doc) => {
                        const isChecked = checks[doc.key];

                        return (
                          <div key={doc.key} className="flex flex-col gap-3 p-4 bg-white rounded-xl border border-border shadow-sm">
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3">
                                <Checkbox
                                  id={`${person.fullName}-${doc.key}`}
                                  checked={isChecked}
                                  onCheckedChange={() => toggleCheck(person.fullName, doc.key)}
                                  className="w-5 h-5"
                                />
                                <Label
                                  htmlFor={`${person.fullName}-${doc.key}`}
                                  className={`text-sm font-medium cursor-pointer ${isChecked ? 'text-gray-900 line-through opacity-70' : 'text-gray-900'}`}
                                >
                                  {doc.label}
                                </Label>
                              </div>
                            </div>
                            
                            {/* Document upload placeholder */}
                            <div className="ml-8 mt-1">
                              {!isChecked ? (
                                <Button variant="outline" size="sm" className="w-full justify-start text-gray-500 border-dashed hover:text-primary hover:border-primary hover:bg-primary/5">
                                  <Upload className="w-4 h-4 mr-2" />
                                  Загрузить скан документа (В разработке)
                                </Button>
                              ) : (
                                <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-2 rounded-lg border border-green-100">
                                  <FileText className="w-4 h-4" />
                                  <span>{doc.label}_скан.pdf</span>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-6 flex justify-end">
                      <Button className="gap-2" disabled={!isAllDone}>
                        <CheckCircle2 className="w-4 h-4" />
                        Готово к подаче
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          
          {filteredStaff.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              Сотрудники не найдены
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
