import React, { Children } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  Star,
  Code,
  Puzzle,
  PenTool,
  Lightbulb } from
'lucide-react';
type Task = {
  id: number;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  icon: React.ElementType;
  color: string;
};
const tasksData: Record<string, Task[]> = {
  '1-4': [
  {
    id: 1,
    title: 'Алгоритм для робота',
    description:
    'Склади просту послідовність дій, щоб робот дійшов до мети. Використовуй стрілочки!',
    difficulty: 'Easy',
    icon: Puzzle,
    color: 'bg-brand-orange'
  },
  {
    id: 2,
    title: 'Знайди зайве',
    description:
    "Подивись на картинки комп'ютерних пристроїв та знайди той, що не належить до групи.",
    difficulty: 'Easy',
    icon: Lightbulb,
    color: 'bg-brand-teal'
  },
  {
    id: 3,
    title: 'Піксель-арт',
    description:
    'Намалюй героя з улюбленої гри, зафарбовуючи клітинки на аркуші.',
    difficulty: 'Medium',
    icon: PenTool,
    color: 'bg-brand-purple'
  },
  {
    id: 4,
    title: 'Безпечний інтернет',
    description: 'Пройди тест про те, як правильно поводитись в інтернеті.',
    difficulty: 'Medium',
    icon: CheckCircle,
    color: 'bg-brand-orange'
  }],

  '5-8': [
  {
    id: 1,
    title: 'Скретч-історія',
    description:
    'Створи анімовану історію в Scratch про майбутнє технологій.',
    difficulty: 'Medium',
    icon: Code,
    color: 'bg-brand-teal'
  },
  {
    id: 2,
    title: 'Шифрування',
    description:
    'Розгадай зашифроване повідомлення, використовуючи шифр Цезаря.',
    difficulty: 'Hard',
    icon: Puzzle,
    color: 'bg-brand-purple'
  },
  {
    id: 3,
    title: 'HTML листівка',
    description:
    'Створи просту веб-сторінку з привітанням, використовуючи теги HTML.',
    difficulty: 'Medium',
    icon: Code,
    color: 'bg-brand-orange'
  },
  {
    id: 4,
    title: 'Кібер-квіз',
    description: 'Вікторина на знання правил безпеки в соціальних мережах.',
    difficulty: 'Easy',
    icon: CheckCircle,
    color: 'bg-brand-teal'
  }],

  '9-11': [
  {
    id: 1,
    title: 'Python бот',
    description:
    'Напиши простого чат-бота на Python, який вміє вітатися та відповідати на прості питання.',
    difficulty: 'Hard',
    icon: Code,
    color: 'bg-brand-purple'
  },
  {
    id: 2,
    title: 'Веб-дизайн',
    description: 'Створи макет мобільного додатку для школи у Figma.',
    difficulty: 'Medium',
    icon: PenTool,
    color: 'bg-brand-orange'
  },
  {
    id: 3,
    title: 'Аналіз даних',
    description: 'Проаналізуй таблицю даних та побудуй графік успішності.',
    difficulty: 'Hard',
    icon: Lightbulb,
    color: 'bg-brand-teal'
  },
  {
    id: 4,
    title: 'Етика ШІ',
    description:
    'Напиши есе про етичні проблеми використання штучного інтелекту.',
    difficulty: 'Medium',
    icon: PenTool,
    color: 'bg-brand-purple'
  }]

};
const container = {
  hidden: {
    opacity: 0
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
const item = {
  hidden: {
    y: 20,
    opacity: 0
  },
  show: {
    y: 0,
    opacity: 1
  }
};
export function GradeTasksPage() {
  const { grade } = useParams<{
    grade: string;
  }>();
  const currentTasks = grade && tasksData[grade] ? tasksData[grade] : [];
  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Easy':
        return 'text-green-500 bg-green-50';
      case 'Medium':
        return 'text-yellow-600 bg-yellow-50';
      case 'Hard':
        return 'text-red-500 bg-red-50';
      default:
        return 'text-slate-500 bg-slate-50';
    }
  };
  const getDifficultyLabel = (diff: string) => {
    switch (diff) {
      case 'Easy':
        return 'Легко';
      case 'Medium':
        return 'Середньо';
      case 'Hard':
        return 'Складно';
      default:
        return '';
    }
  };
  if (!currentTasks.length) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900">
            Клас не знайдено
          </h2>
          <p className="text-slate-600">
            Будь ласка, оберіть правильний клас у меню.
          </p>
        </div>
      </div>);

  }
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.div
          initial={{
            scale: 0.9,
            opacity: 0
          }}
          animate={{
            scale: 1,
            opacity: 1
          }}
          className="inline-block p-3 rounded-2xl bg-brand-teal/10 text-brand-teal mb-4">

          <Star size={32} className="fill-current" />
        </motion.div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Завдання для {grade} класів
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Оберіть завдання, яке вам подобається, та виконайте його. Успіхів!
        </p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {currentTasks.map((task) =>
        <motion.div
          key={task.id}
          variants={item}
          className="group bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:border-brand-teal/30 transition-all duration-300">

            <div className="flex justify-between items-start mb-6">
              <div
              className={`w-12 h-12 ${task.color} rounded-xl flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>

                <task.icon size={24} />
              </div>
              <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${getDifficultyColor(task.difficulty)}`}>

                {getDifficultyLabel(task.difficulty)}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-brand-teal transition-colors">
              {task.id}. {task.title}
            </h3>
            <p className="text-slate-600 mb-8 leading-relaxed">
              {task.description}
            </p>

            <button className="w-full py-3 rounded-xl bg-slate-50 text-slate-700 font-semibold hover:bg-brand-teal hover:text-white transition-all duration-200">
              Почати виконання
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>);

}