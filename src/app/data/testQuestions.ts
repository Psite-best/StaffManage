export type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export const SUBJECT_TESTS: Record<string, { title: string; questions: Question[] }> = {
  general: {
    title: "Педагогика и Законодательство РК",
    questions: [
      {
        id: 1,
        question: "Какой нормативный документ регламентирует порядок проведения аттестации педагогов в РК?",
        options: ["Закон РК «Об образовании»", "Приказ Министра просвещения РК от 30 декабря 2022 года № 533", "ГОСО", "Трудовой кодекс"],
        correctAnswer: 1,
        explanation: "Приказ № 533 утверждает Правила проведения аттестации."
      },
      {
        id: 2,
        question: "Какова периодичность прохождения очередной аттестации педагогами?",
        options: ["1 раз в 3 года", "1 раз в 4 года", "1 раз в 5 лет", "По желанию"],
        correctAnswer: 2,
        explanation: "Очередная аттестация проводится 1 раз в 5 лет."
      },
      {
        id: 3,
        question: "Что включает процедура ОЗП?",
        options: ["Только педагогика", "Тестирование по предмету и методике", "Собеседование", "Эссе"],
        correctAnswer: 1,
        explanation: "ОЗП включает профилирующий предмет и методику."
      },
      {
        id: 4,
        question: "Освобождаются ли от прохождения ОЗП педагоги, имеющие 30 лет стажа?",
        options: ["Да, при любой категории", "Да, при подтверждении категории", "Нет", "Только при 35 годах"],
        correctAnswer: 1,
        explanation: "При 30 годах стажа педагог освобождается от ОЗП для подтверждения категории."
      },
      {
        id: 5,
        question: "Действия при непрохождении ОЗП?",
        options: ["Увольнение", "Снижение категории", "Курсы за свой счет", "Пересдача не более 2 раз в год"],
        correctAnswer: 3,
        explanation: "Дается право на 2 пересдачи."
      },
      {
        id: 6,
        question: "Проходной балл для «педагога-эксперта» по предмету?",
        options: ["50%", "60%", "70%", "80%"],
        correctAnswer: 2,
        explanation: "Необходимо 70%."
      },
      {
        id: 7,
        question: "Обязан ли молодой специалист проходить аттестацию в первый год?",
        options: ["Да", "По желанию", "Нет, через 3 года", "Нет, присваивается квалификация «педагог-стажер» на 1 год"],
        correctAnswer: 3,
        explanation: "Молодой специалист работает 1 год как стажер."
      },
      {
        id: 8,
        question: "Досрочная аттестация возможна?",
        options: ["Нет", "Да, при наличии достижений", "Да, через 2 года", "Для всех"],
        correctAnswer: 1,
        explanation: "Возможна при победах в конкурсах и олимпиадах."
      },
      {
        id: 9,
        question: "Какие баллы по ОЗП для «педагога-модератора»?",
        options: ["50% предмет", "60% предмет и 60% методика", "70% предмет", "80% предмет"],
        correctAnswer: 1,
        explanation: "Требуется 60% по обоим блокам."
      },
      {
        id: 10,
        question: "Срок действия квалификационной категории?",
        options: ["3 года", "Бессрочно", "5 лет", "1 год"],
        correctAnswer: 2,
        explanation: "Категория действительна 5 лет."
      }
    ]
  },
  math: {
    title: "Математика",
    questions: [
      { id: 1, question: "Чему равна производная функции f(x) = x^3?", options: ["3x^2", "x^2", "3x", "x^4/4"], correctAnswer: 0, explanation: "По правилу дифференцирования степени: d(x^n)/dx = n*x^(n-1)." },
      { id: 2, question: "Вычислите: sin(π/6)", options: ["1/2", "√2/2", "√3/2", "1"], correctAnswer: 0, explanation: "Синус 30 градусов (π/6) равен 1/2." },
      { id: 3, question: "Теорема Пифагора применима для:", options: ["Любого треугольника", "Прямоугольного треугольника", "Квадрата", "Ромба"], correctAnswer: 1, explanation: "a^2 + b^2 = c^2 только в прямоугольном треугольнике." },
      { id: 4, question: "Корни уравнения x^2 - 5x + 6 = 0:", options: ["1 и 6", "2 и 3", "-2 и -3", "0 и 5"], correctAnswer: 1, explanation: "По теореме Виета x1+x2=5, x1*x2=6." },
      { id: 5, question: "Площадь круга вычисляется по формуле:", options: ["2πr", "πr^2", "4πr^2", "πd"], correctAnswer: 1, explanation: "Площадь круга S = π*r^2." },
      { id: 6, question: "Чему равен логарифм log_2(8)?", options: ["2", "3", "4", "8"], correctAnswer: 1, explanation: "2 возведенное в 3-ю степень дает 8." },
      { id: 7, question: "Медиана треугольника — это:", options: ["Отрезок, делящий угол пополам", "Перпендикуляр к стороне", "Отрезок, соединяющий вершину с серединой противоположной стороны", "Линия, параллельная основанию"], correctAnswer: 2, explanation: "По определению медианы." },
      { id: 8, question: "Сумма углов выпуклого четырехугольника:", options: ["180", "360", "540", "720"], correctAnswer: 1, explanation: "Formula: 180 * (n - 2) = 180 * 2 = 360." },
      { id: 9, question: "Интеграл от cos(x)dx равен:", options: ["-sin(x)+C", "sin(x)+C", "-cos(x)+C", "tg(x)+C"], correctAnswer: 1, explanation: "Производная sin(x) это cos(x)." },
      { id: 10, question: "Какое из чисел является простым?", options: ["9", "15", "17", "21"], correctAnswer: 2, explanation: "17 делится только на 1 и на себя." }
    ]
  },
  physics: {
    title: "Физика",
    questions: [
      { id: 1, question: "Второй закон Ньютона формулируется как:", options: ["F=ma", "F=mg", "E=mc^2", "E=mv^2/2"], correctAnswer: 0, explanation: "Сила равна массе, умноженной на ускорение." },
      { id: 2, question: "Единица измерения силы тока:", options: ["Вольт", "Ватт", "Ампер", "Джоуль"], correctAnswer: 2, explanation: "Сила тока измеряется в Амперах." },
      { id: 3, question: "Скорость света в вакууме равна:", options: ["300 000 км/с", "150 000 км/с", "300 м/с", "340 м/с"], correctAnswer: 0, explanation: "Скорость света c ≈ 3*10^8 м/с." },
      { id: 4, question: "Формула кинетической энергии:", options: ["mgh", "mv^2/2", "kx^2/2", "F*s"], correctAnswer: 1, explanation: "Ek = mv^2/2." },
      { id: 5, question: "Какое явление объясняет дисперсию света?", options: ["Зависимость показателя преломления от длины волны", "Отражение", "Интерференция", "Поляризация"], correctAnswer: 0, explanation: "Дисперсия — разложение света в спектр." },
      { id: 6, question: "Закон Ома для участка цепи:", options: ["I=U/R", "U=I/R", "R=I*U", "P=U*I"], correctAnswer: 0, explanation: "I = U / R." },
      { id: 7, question: "Что такое изотермический процесс?", options: ["V=const", "P=const", "T=const", "Q=0"], correctAnswer: 2, explanation: "Температура остается постоянной." },
      { id: 8, question: "Сила Архимеда равна:", options: ["mg", "ρgV", "ma", "kx"], correctAnswer: 1, explanation: "F_A = ρ * g * V_погруженной_части." },
      { id: 9, question: "Частота измеряется в:", options: ["Ньютонах", "Теслах", "Герцах", "Паскалях"], correctAnswer: 2, explanation: "Герц (Гц) — единица частоты." },
      { id: 10, question: "Первое начало термодинамики:", options: ["Q = ΔU + A", "A = Fs", "η = A_полезн/A_затрач", "pV=νRT"], correctAnswer: 0, explanation: "Количество теплоты идет на изменение внутр. энергии и работу." }
    ]
  },
  chemistry: {
    title: "Химия",
    questions: [
      { id: 1, question: "Формула серной кислоты:", options: ["HCl", "HNO3", "H2SO4", "H3PO4"], correctAnswer: 2, explanation: "Серная кислота двухсосновная — H2SO4." },
      { id: 2, question: "Какая связь в молекуле воды (H2O)?", options: ["Ионная", "Ковалентная полярная", "Ковалентная неполярная", "Металлическая"], correctAnswer: 1, explanation: "Связь между атомами с разной электроотрицательностью неметаллов." },
      { id: 3, question: "Молярная масса воды:", options: ["16 г/моль", "18 г/моль", "20 г/моль", "32 г/моль"], correctAnswer: 1, explanation: "2(H)*1 + 1(O)*16 = 18." },
      { id: 4, question: "Реакция нейтрализации происходит между:", options: ["Металлом и неметаллом", "Оксидом и водой", "Кислотой и основанием", "Двумя солями"], correctAnswer: 2, explanation: "Образуется соль и вода." },
      { id: 5, question: "Самый активный неметалл в периодической системе:", options: ["Кислород", "Хлор", "Фтор", "Бром"], correctAnswer: 2, explanation: "Фтор обладает наибольшей электроотрицательностью." },
      { id: 6, question: "Формула метана:", options: ["CH4", "C2H6", "C2H4", "C3H8"], correctAnswer: 0, explanation: "Простейший алкан — CH4." },
      { id: 7, question: "Аллотропной модификацией кислорода является:", options: ["Вода", "Оксид углерода", "Озон", "Пероксид водорода"], correctAnswer: 2, explanation: "Озон — O3." },
      { id: 8, question: "Катализатор — это вещество, которое:", options: ["Расходуется в реакции", "Ускоряет реакцию, но не расходуется", "Замедляет реакцию", "Окрашивает раствор"], correctAnswer: 1, explanation: "Катализаторы повышают скорость, оставаясь неизменными." },
      { id: 9, question: "pH нейтральной среды:", options: ["0", "7", "14", "10"], correctAnswer: 1, explanation: "pH = 7 означает нейтральную среду." },
      { id: 10, question: "Изомеры имеют:", options: ["Одинаковый состав, разное строение", "Разный состав, одинаковое строение", "Разный состав и строение", "Одинаковую массу, разные элементы"], correctAnswer: 0, explanation: "Суть явления изомерии в химии." }
    ]
  },
  biology: {
    title: "Биология",
    questions: [
      { id: 1, question: "Структурно-функциональная единица живого организма:", options: ["Орган", "Клетка", "Ткань", "Органоид"], correctAnswer: 1, explanation: "Клетка — основа строения всех живых организмов." },
      { id: 2, question: "Где происходит молекулярное дыхание клетки?", options: ["Рибосомы", "Лизосомы", "Митохондрии", "Ядро"], correctAnswer: 2, explanation: "Митохондрии являются энергетическими станциями." },
      { id: 3, question: "Как называется процесс синтеза органических веществ из неорганических с использованием энергии света?", options: ["Хемосинтез", "Дыхание", "Фотосинтез", "Брожение"], correctAnswer: 2, explanation: "Фотосинтез характерен для растений." },
      { id: 4, question: "Сколько хромосом в соматических клетках человека?", options: ["23", "46", "48", "44"], correctAnswer: 1, explanation: "У человека диплоидный набор — 46 хромосом." },
      { id: 5, question: "Какой витамин образуется в коже под действием УФ-лучей?", options: ["A", "B", "C", "D"], correctAnswer: 3, explanation: "Витамин D вырабатывается в клетках кожи на солнце." },
      { id: 6, question: "Кровеносная система человека:", options: ["Разомкнутая", "Замкнутая", "Отсутствует", "Полузамкнутая"], correctAnswer: 1, explanation: "У позвоночных замкнутая кровеносная система." },
      { id: 7, question: "Что является переносчиком кислорода в крови?", options: ["Лейкоцит", "Тромбоцит", "Эритроцит", "Плазма"], correctAnswer: 2, explanation: "В эритроцитах содержится гемоглобин." },
      { id: 8, question: "Автор теории эволюции путем естественного отбора?", options: ["Ламарк", "Линней", "Мендель", "Дарвин"], correctAnswer: 3, explanation: "Чарльз Дарвин сформулировал эту теорию." },
      { id: 9, question: "Как называют основателя генетики?", options: ["Морган", "Мендель", "Пастер", "Кох"], correctAnswer: 1, explanation: "Грегор Мендель открыл законы наследственности." },
      { id: 10, question: "Какой нуклеотид комплементарен Аденину в ДНК?", options: ["Урацил", "Тимин", "Цитозин", "Гуанин"], correctAnswer: 1, explanation: "По принципу комплементарности А-Т, Г-Ц." }
    ]
  },
  history: {
    title: "История Казахстана",
    questions: [
      { id: 1, question: "В каком году образовано Казахское ханство?", options: ["1456-1465 гг.", "1511-1518 гг.", "1342-1345 гг.", "1227 г."], correctAnswer: 0, explanation: "Казахское ханство образовано в середине XV века ханами Жанибеком и Кереем." },
      { id: 2, question: "Автор свода законов «Жеті жарғы»?", options: ["Касым хан", "Есим хан", "Тауке хан", "Хакназар хан"], correctAnswer: 2, explanation: "«Жеті жарғы» (Семь установлений) были приняты при Тауке хане." },
      { id: 3, question: "Год приобретения Независимости РК?", options: ["1989", "1990", "1991", "1993"], correctAnswer: 2, explanation: "16 декабря 1991 года принят Закон о Независимости." },
      { id: 4, question: "Как называлась столица Усуней?", options: ["Сыганак", "Чигучен", "Отырар", "Суяб"], correctAnswer: 1, explanation: "Столицей древних усуней был город Чигу (Чигучен)." },
      { id: 5, question: "Кто был лидером восстания 1837-1847 гг.?", options: ["Исатай Тайманов", "Махамбет Утемисов", "Кенесары Касымов", "Сырым Датов"], correctAnswer: 2, explanation: "Самое крупное восстание поднял последний казахский хан Кенесары." },
      { id: 6, question: "Титул правителя гуннов?", options: ["Гурхан", "Каган", "Шаньюй", "Хан"], correctAnswer: 2, explanation: "Правитель гуннов носил титул шаньюй." },
      { id: 7, question: "Какое событие произошло в 1928 году в Казахстане?", options: ["Голод", "Конфискация байских хозяйств", "Уничтожение Алашарды", "Коллективизация"], correctAnswer: 1, explanation: "Декрет о конфискации был принят в 1928 г." },
      { id: 8, question: "Первый секретарь ЦК КП Казахстана с 1960 по 1986 гг.?", options: ["Жумабай Шаяхметов", "Динмухамед Кунаев", "Геннадий Колбин", "Нурсултан Назарбаев"], correctAnswer: 1, explanation: "Д.А. Кунаев." },
      { id: 9, question: "Абылай хан жил в:", options: ["XVI веке", "XVII веке", "XVIII веке", "XIX веке"], correctAnswer: 2, explanation: "Годы жизни Абылай хана: 1711–1781 гг." },
      { id: 10, question: "В каком городе находилась столица Казахской АССР с 1925 по 1929 годы?", options: ["Оренбург", "Омск", "Кызылорда", "Алматы"], correctAnswer: 2, explanation: "Столицей была Кызылорда (Ак-Мечеть)." }
    ]
  },
  kazakh: {
    title: "Казахский язык и литература",
    questions: [
      { id: 1, question: "Қазақ әліпбиінде қанша әріп бар?", options: ["40", "42", "38", "33"], correctAnswer: 1, explanation: "Кирилл әліпбиінде 42 әріп бар." },
      { id: 2, question: "Ахмет Байтұрсынұлының негізгі еңбегі?", options: ["Оян, қазақ", "Қамар сұлу", "Тіл құралы", "Қан мен тер"], correctAnswer: 2, explanation: "«Тіл құралы» — қазақ тіл білімінің негізін қалаған еңбек." },
      { id: 3, question: "Сын есім қандай сұрақтарға жауап береді?", options: ["Кім? Не?", "Қандай? Қай?", "Қашан? Қайда?", "Не істеді?"], correctAnswer: 1, explanation: "Сын есім заттың сынын, сапасын білдіреді." },
      { id: 4, question: "«Абай жолы» эпопеясының авторы?", options: ["Мұхтар Әуезов", "Ғабит Мүсірепов", "Сәбит Мұқанов", "Мағжан Жұмабаев"], correctAnswer: 0, explanation: "Бұл романды М. Әуезов жазған." },
      { id: 5, question: "Абайдың неше қара сөзі бар?", options: ["40", "45", "50", "35"], correctAnswer: 1, explanation: "Абайдың 45 қара сөзі бар." },
      { id: 6, question: "Мақалды жалғастырыңыз: «Отан оттан да ...»", options: ["Ыстық", "Жарық", "Қымбат", "Арзан"], correctAnswer: 0, explanation: "Отан оттан да ыстық." },
      { id: 7, question: "Зат есімнің септіктері нешеу?", options: ["5", "6", "7", "8"], correctAnswer: 2, explanation: "Қазақ тілінде 7 септік бар." },
      { id: 8, question: "Үндестік заңы дегеніміз не?", options: ["Сөздердің орын тәртібі", "Дауысты және дауыссыз дыбыстардың үндесуі (сингармонизм)", "Мағыналас сөздер", "Сөйлемдегі бас әріптер"], correctAnswer: 1, explanation: "Қазақ тіліндегі негізгі заңдылық." },
      { id: 9, question: "«Қыз Жібек» жыры қай ғасыр оқиғасын бейнелейді?", options: ["XV-XVI ғғ.", "XVI-XVII ғғ.", "XVII-XVIII ғғ.", "XIX ғ."], correctAnswer: 2, explanation: "Жоңғар шапқыншылығына дейінгі дәуір." },
      { id: 10, question: "Антонимдер дегеніміз не?", options: ["Мағынасы қарсылас сөздер", "Мәндес сөздер", "Айтылуы бірдей сөздер", "Ауыспалы мағыналы сөздер"], correctAnswer: 0, explanation: "Қарама-қарсы мағыналы сөздер." }
    ]
  },
  english: {
    title: "Английский язык",
    questions: [
      { id: 1, question: "Выберите правильную форму: He ___ to school every day.", options: ["go", "going", "goes", "gone"], correctAnswer: 2, explanation: "В Present Simple с He/She/It добавляется -s/-es." },
      { id: 2, question: "The plural of 'child' is:", options: ["childs", "children", "childrens", "childes"], correctAnswer: 1, explanation: "Это исключение: child - children." },
      { id: 3, question: "I have been living here ___ 2010.", options: ["since", "for", "in", "from"], correctAnswer: 0, explanation: "Present Perfect Continuous с указанием года требует 'since'." },
      { id: 4, question: "Past Simple от глагола 'buy':", options: ["buyed", "bought", "bring", "baught"], correctAnswer: 1, explanation: "Неправильный глагол buy - bought - bought." },
      { id: 5, question: "What is the synonym for 'beautiful'?", options: ["Ugly", "Terrible", "Gorgeous", "Angry"], correctAnswer: 2, explanation: "Gorgeous означает прекрасный/очень красивый." },
      { id: 6, question: "If I ___ a million dollars, I would buy a house.", options: ["have", "had", "will have", "am having"], correctAnswer: 1, explanation: "В Second Conditional используется Past Simple (had)." },
      { id: 7, question: "She is the ___ girl in our class.", options: ["smart", "smarter", "smartest", "most smart"], correctAnswer: 2, explanation: "Превосходная степень для коротких прилагательных -est." },
      { id: 8, question: "The book ___ by Shakespeare.", options: ["wrote", "was written", "is writing", "writes"], correctAnswer: 1, explanation: "Passive Voice в прошедшем времени: was/were + V3." },
      { id: 9, question: "How ___ apples do you need?", options: ["much", "many", "a lot", "few"], correctAnswer: 1, explanation: "Apples исчисляемое, поэтому many." },
      { id: 10, question: "He is interested ___ learning languages.", options: ["in", "on", "at", "for"], correctAnswer: 0, explanation: "Предлог после interested всегда 'in'." }
    ]
  },
  primary: {
    title: "Начальные классы",
    questions: [
      { id: 1, question: "Сколько десятков в числе 154?", options: ["1", "5", "15", "4"], correctAnswer: 1, explanation: "Разряд десятков — цифра 5." },
      { id: 2, question: "Как называется часть слова, стоящая перед корнем?", options: ["Суффикс", "Окончание", "Приставка", "Основа"], correctAnswer: 2, explanation: "Приставка (префикс) стоит перед корнем." },
      { id: 3, question: "Главные члены предложения:", options: ["Подлежащее и дополнение", "Определение и сказуемое", "Подлежащее и сказуемое", "Обстоятельство и дополнение"], correctAnswer: 2, explanation: "Грамматическая основа предложения." },
      { id: 4, question: "Сколько согласных звуков в слове «ежик»?", options: ["1", "2", "3", "4"], correctAnswer: 2, explanation: "Звуки: [й'], [ж], [к] — 3 согласных." },
      { id: 5, question: "Как найти неизвестное слагаемое?", options: ["Из суммы вычесть известное слагаемое", "К сумме прибавить известное", "Сумму умножить на слагаемое", "Разделить"], correctAnswer: 0, explanation: "x + a = b => x = b - a." },
      { id: 6, question: "Какие гласные буквы обозначают два звука в начале слова?", options: ["а, о, у", "е, ё, ю, я", "и, ы, э", "ь, ъ"], correctAnswer: 1, explanation: "Йотированные гласные." },
      { id: 7, question: "Прибор для измерения температуры:", options: ["Таймер", "Линейка", "Весы", "Термометр"], correctAnswer: 3, explanation: "Температура измеряется термометром." },
      { id: 8, question: "Что больше: 2 часа или 100 минут?", options: ["2 часа", "100 минут", "Равны", "Нельзя сравнить"], correctAnswer: 0, explanation: "2 часа = 120 минут, что больше 100." },
      { id: 9, question: "Живые организмы, производящие кислород?", options: ["Грибы", "Животные", "Растения", "Бактерии"], correctAnswer: 2, explanation: "Растения выделяют кислород в процессе фотосинтеза." },
      { id: 10, question: "Сколько сантиметров в 1 метре?", options: ["10", "100", "1000", "10000"], correctAnswer: 1, explanation: "1 м = 100 см." }
    ]
  }
};
