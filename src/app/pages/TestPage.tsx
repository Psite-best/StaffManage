import { useState } from 'react';
import { BookOpen, CheckCircle2, XCircle, AlertCircle, RefreshCw, ChevronLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { SUBJECT_TESTS } from '../data/testQuestions';

export default function TestPage() {
  const [selectedSubjectKey, setSelectedSubjectKey] = useState<string | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isTestFinished, setIsTestFinished] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const selectedTestData = selectedSubjectKey ? SUBJECT_TESTS[selectedSubjectKey] : null;
  const currentTestQuestions = selectedTestData ? selectedTestData.questions : [];
  const currentQuestion = currentTestQuestions[currentQuestionIdx];

  const handleSelectAnswer = (value: string) => {
    if (!currentQuestion) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: parseInt(value)
    }));
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentQuestionIdx < currentTestQuestions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setShowExplanation(false);
    } else {
      setIsTestFinished(true);
    }
  };

  const calculateScore = () => {
    let score = 0;
    currentTestQuestions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        score++;
      }
    });
    return score;
  };

  const resetTest = () => {
    setCurrentQuestionIdx(0);
    setSelectedAnswers({});
    setIsTestFinished(false);
    setShowExplanation(false);
  };

  const quitTest = () => {
    resetTest();
    setSelectedSubjectKey(null);
  };

  // Render Subject Selection
  if (!selectedSubjectKey) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 border-b-2 border-primary pb-1 inline-block">Обучение и Тесты (ОЗП)</h2>
          <p className="text-gray-600 mt-2">Выберите предмет для начала пробного тестирования</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {Object.entries(SUBJECT_TESTS).map(([key, data]) => (
            <div 
              key={key} 
              className="bg-white p-6 rounded-2xl border border-border shadow-sm hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group"
              onClick={() => setSelectedSubjectKey(key)}
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{data.title}</h3>
              <p className="text-sm text-gray-500 mb-4">{data.questions.length} вопросов</p>
              <div className="flex items-center text-primary text-sm font-medium">
                Начать тест <ChevronLeft className="w-4 h-4 ml-1 rotate-180" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Render Finished State
  if (isTestFinished) {
    const score = calculateScore();
    const percentage = Math.round((score / currentTestQuestions.length) * 100);
    let resultMessage = "";
    let resultColor = "";

    if (percentage >= 80) {
      resultMessage = "Отличный результат! Вы отлично знаете нормативную базу.";
      resultColor = "text-green-600";
    } else if (percentage >= 50) {
      resultMessage = "Хороший результат, но есть над чем поработать.";
      resultColor = "text-orange-500";
    } else {
      resultMessage = "Рекомендуем повторить правила прохождения аттестации.";
      resultColor = "text-red-500";
    }

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 border-b-2 border-primary pb-1 inline-block">Итоги тестирования</h2>
          <p className="text-gray-600 mt-2">Результаты вашей подготовки к аттестации</p>
        </div>

        <div className="bg-white rounded-2xl border border-border p-8 shadow-sm text-center">
          <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-6">
            <span className={`text-4xl font-bold ${resultColor}`}>{percentage}%</span>
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2">Ваш результат: {score} из {currentTestQuestions.length}</h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">{resultMessage}</p>
          
          <div className="flex justify-center gap-4">
            <Button onClick={resetTest} variant="outline" className="gap-2">
              <RefreshCw className="w-4 h-4" /> Пройти заново
            </Button>
            <Button onClick={quitTest} className="gap-2">
              <ChevronLeft className="w-4 h-4" /> Выбрать другой предмет
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Разбор ошибок по предмету: {selectedTestData?.title}</h3>
          {currentTestQuestions.map((q, i) => {
            const isCorrect = selectedAnswers[q.id] === q.correctAnswer;
            return (
              <div key={i} className={`p-4 rounded-xl border ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                <p className="font-medium text-gray-900 mb-2">{i + 1}. {q.question}</p>
                <div className="text-sm space-y-1">
                  <p className={isCorrect ? 'text-green-700' : 'text-red-700'}>
                    <span className="font-medium">Ваш ответ:</span> {q.options[selectedAnswers[q.id]] || 'Не отвечено'}
                  </p>
                  {!isCorrect && (
                    <p className="text-green-700">
                      <span className="font-medium">Правильный ответ:</span> {q.options[q.correctAnswer]}
                    </p>
                  )}
                  <p className="text-gray-600 mt-2 text-xs italic bg-white/50 p-2 rounded">
                    Пояснение: {q.explanation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Render Question
  const isAnswered = selectedAnswers[currentQuestion.id] !== undefined;
  const isCorrect = isAnswered && selectedAnswers[currentQuestion.id] === currentQuestion.correctAnswer;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={quitTest} className="shrink-0">
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </Button>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 pb-1 inline-block">Тест: {selectedTestData?.title}</h2>
          <p className="text-gray-600 text-sm mt-1">Осталось ответить на {currentTestQuestions.length - currentQuestionIdx} вопросов.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            Вопрос {currentQuestionIdx + 1} из {currentTestQuestions.length}
          </span>
          <div className="flex gap-1">
            {currentTestQuestions.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-8 h-2 rounded-full ${idx === currentQuestionIdx ? 'bg-primary' : idx < currentQuestionIdx ? 'bg-primary/40' : 'bg-gray-200'}`} 
              />
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-medium text-gray-900 flex items-start gap-3">
            <BookOpen className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
            {currentQuestion.question}
          </h3>
        </div>

        <div className="space-y-3 mb-8">
          <RadioGroup 
            value={selectedAnswers[currentQuestion.id]?.toString()} 
            onValueChange={handleSelectAnswer}
            disabled={showExplanation}
          >
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedAnswers[currentQuestion.id] === idx;
              let optionClasses = "flex items-center space-x-3 p-4 rounded-xl border border-border cursor-pointer transition-colors";
              
              if (showExplanation) {
                if (idx === currentQuestion.correctAnswer) {
                  optionClasses = "flex items-center space-x-3 p-4 rounded-xl border-green-500 bg-green-50 text-green-900";
                } else if (isSelected && !isCorrect) {
                  optionClasses = "flex items-center space-x-3 p-4 rounded-xl border-red-500 bg-red-50 text-red-900";
                } else {
                  optionClasses = "flex items-center space-x-3 p-4 rounded-xl border-border bg-gray-50 text-gray-500 cursor-not-allowed";
                }
              } else {
                if (isSelected) {
                  optionClasses = "flex items-center space-x-3 p-4 rounded-xl border-primary bg-primary/5 text-primary cursor-pointer";
                } else {
                  optionClasses = "flex items-center space-x-3 p-4 rounded-xl border-border hover:bg-gray-50 cursor-pointer";
                }
              }

              return (
                <div key={idx}>
                  <RadioGroupItem value={idx.toString()} id={`option-${idx}`} className="sr-only" />
                  <Label 
                    htmlFor={`option-${idx}`}
                    className={optionClasses}
                  >
                    <div className="w-5 h-5 rounded-full border border-current flex items-center justify-center flex-shrink-0">
                      {showExplanation && idx === currentQuestion.correctAnswer ? (
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      ) : showExplanation && isSelected && !isCorrect ? (
                        <XCircle className="w-4 h-4 text-red-600" />
                      ) : isSelected ? (
                        <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                      ) : null}
                    </div>
                    <span className="text-base font-normal">{option}</span>
                  </Label>
                </div>
              );
            })}
          </RadioGroup>
        </div>

        {showExplanation && (
          <div className={`p-4 rounded-xl mb-6 flex gap-3 ${isCorrect ? 'bg-green-50 text-green-800' : 'bg-orange-50 text-orange-800'}`}>
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-1">{isCorrect ? 'Верно!' : 'Ошибка!'}</p>
              <p className="text-sm opacity-90">{currentQuestion.explanation}</p>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-4 border-t border-border">
          <Button 
            onClick={handleNext} 
            disabled={!isAnswered}
            className="w-full sm:w-auto min-w-[140px]"
          >
            {currentQuestionIdx < currentTestQuestions.length - 1 ? 'Следующий вопрос' : 'Завершить тест'}
          </Button>
        </div>
      </div>
    </div>
  );
}
