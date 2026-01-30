import React, { Children } from 'react';
import { motion } from 'framer-motion';
import {
  Binary,
  Globe,
  Cpu,
  Code,
  Shield,
  Brain,
  ArrowRight } from
'lucide-react';
import { Link } from 'react-router-dom';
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
const facts = [
{
  icon: Binary,
  title: 'Бінарний код',
  text: "Комп'ютери розуміють лише нулі та одиниці! Це називається двійковою системою числення.",
  color: 'bg-brand-orange',
  border: 'border-brand-orange'
},
{
  icon: Globe,
  title: 'Інтернет',
  text: 'Перший веб-сайт був створений у 1991 році. Сьогодні їх існує понад 1.9 мільярда!',
  color: 'bg-brand-teal',
  border: 'border-brand-teal'
},
{
  icon: Code,
  title: 'Мови програмування',
  text: 'Існує понад 700 мов програмування. Python та JavaScript - одні з найпопулярніших.',
  color: 'bg-brand-purple',
  border: 'border-brand-purple'
},
{
  icon: Cpu,
  title: "Перший комп'ютер",
  text: "ENIAC, перший електронний комп'ютер, важив 27 тонн і займав цілу кімнату!",
  color: 'bg-brand-orange',
  border: 'border-brand-orange'
},
{
  icon: Brain,
  title: 'Штучний інтелект',
  text: 'AI вже вміє малювати картини, писати музику та навіть грати в шахи краще за людей.',
  color: 'bg-brand-teal',
  border: 'border-brand-teal'
},
{
  icon: Shield,
  title: 'Кібербезпека',
  text: "Найпопулярніший пароль у світі - '123456'. Ніколи не використовуйте його!",
  color: 'bg-brand-purple',
  border: 'border-brand-purple'
}];

export function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        {/* Decorative Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute top-20 left-[10%] w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl" />

          <motion.div
            animate={{
              y: [0, 30, 0],
              rotate: [0, -5, 0]
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute top-40 right-[10%] w-72 h-72 bg-brand-teal/10 rounded-full blur-3xl" />

          <motion.div
            animate={{
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute -bottom-20 left-[30%] w-80 h-80 bg-brand-purple/10 rounded-full blur-3xl" />

        </div>

        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6
            }}>

            <span className="inline-block py-1 px-3 rounded-full bg-brand-purple/10 text-brand-purple font-semibold text-sm mb-6">
              2025 - 2026 Навчальний Рік
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
              Ласкаво просимо на <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange via-brand-purple to-brand-teal">
                Тиждень Інформатики!
              </span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Відкрийте для себе світ технологій, програмування та штучного
              інтелекту. Виконуйте завдання, дізнавайтесь нове та творіть
              майбутнє!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/tasks/1-4"
                className="w-full sm:w-auto px-8 py-4 bg-brand-orange text-white rounded-2xl font-bold text-lg shadow-lg shadow-brand-orange/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex items-center justify-center gap-2">

                Розпочати завдання
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/ai-tools"
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border-2 border-slate-200 rounded-2xl font-bold text-lg hover:border-brand-teal hover:text-brand-teal transition-all duration-200">

                Дослідити AI
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Facts Grid */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Цікаві факти
            </h2>
            <p className="text-slate-600 text-lg">Чи знали ви, що...</p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{
              once: true,
              margin: '-100px'
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {facts.map((fact, index) =>
            <motion.div
              key={index}
              variants={item}
              className={`group p-8 rounded-3xl bg-slate-50 border-2 ${fact.border} hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>

                <div
                className={`w-14 h-14 ${fact.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>

                  <fact.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {fact.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{fact.text}</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
    </div>);

}