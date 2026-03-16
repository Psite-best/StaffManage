import { Download, Info, CheckCircle2, List, FileSpreadsheet, Map } from 'lucide-react';

export default function GuidePage() {
  return (
    <div className="max-w-4xl max-w-full space-y-8 pb-10">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Руководство пользователя</h2>
        <p className="text-gray-600 mt-2 text-lg">Как эффективно работать с системой управления персоналом школы.</p>
      </div>

      {/* Intro */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 md:p-8 border border-blue-100 shadow-sm">
        <h3 className="text-xl font-semibold text-blue-900 flex items-center gap-2 mb-4">
          <Info className="w-6 h-6" /> Обзор системы
        </h3>
        <p className="text-blue-800 leading-relaxed">
          Система создана для упрощения работы завучей, HR отдела и директора. Она позволяет централизованно хранить данные по всем учителям, вовремя отслеживать необходимость аттестации, рассчитывать учебную нагрузку и генерировать отчеты для РОО и МОН РК.
        </p>
      </div>

      <div className="space-y-6">
        <h3 className="text-2xl font-semibold text-gray-900 border-b pb-2">Ключевые разделы</h3>

        {/* Section 1 */}
        <div className="bg-white rounded-xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-xl mt-1">
              <List className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-gray-900">1. Раздел "Сотрудники"</h4>
              <p className="text-gray-600 mt-2 leading-relaxed">
                Это ваша основная база данных. Тут можно:
              </p>
              <ul className="mt-3 space-y-2">
                <li className="flex items-center gap-2 text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> Искать учителей по ФИО или предмету
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-green-500" /> Фильтровать список для быстрого поиска (например, найти всех математиков с высшей категорией)
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 2 */}
        <div className="bg-white rounded-xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-xl mt-1">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-gray-900">2. Импорт из Excel</h4>
              <p className="text-gray-600 mt-2 leading-relaxed">
                Если у вас есть готовая таблица "Тарификация" или "Список сотрудников", не нужно вносить их вручную. Вы можете просто загрузить <b>.xlsx</b> файл.
              </p>
              <p className="mt-3 text-sm bg-gray-50 border p-3 rounded-lg text-gray-700">
                <b>Важно:</b> Система попытается автоматически распознать колонки (ФИО, Предмет, Должность, Дата). Убедитесь, что в файле есть год следующей аттестации.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3 */}
        <div className="bg-white rounded-xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-xl mt-1">
              <Map className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-gray-900">3. Аттестация и Тарификация</h4>
              <ul className="mt-3 space-y-3">
                <li className="text-gray-700 border-b pb-3">
                  <span className="font-semibold text-gray-900 block mb-1">Доска Аттестации:</span>
                  Система автоматически распределяет учителей по категориям (Просрочено, В этом году, В следующем году), анализируя даты в базе данных. Это помогает не пропустить сроки подачи документов.
                </li>
                <li className="text-gray-700">
                  <span className="font-semibold text-gray-900 block mb-1">Тариф (Нагрузка):</span>
                  Расчет педагогической нагрузки. Возможность ввести часы на 1 сентября и 5 января для каждого педагога и автоматически вывести среднюю "ставку".
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
