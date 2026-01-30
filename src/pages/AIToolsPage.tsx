import React from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Music,
  MessageSquare,
  Sparkles,
  AlertTriangle } from
'lucide-react';
const tools = [
{
  name: 'Suno',
  description:
  'Штучний інтелект, який створює музику та пісні! Просто опиши, яку пісню ти хочеш почути, і Suno створить її за лічені секунди.',
  icon: Music,
  color: 'bg-brand-purple',
  link: 'https://suno.ai'
},
{
  name: 'Grok',
  description:
  'Розумний чат-бот, який вміє жартувати та відповідати на складні питання. Він допоможе тобі дізнатися щось нове про всесвіт.',
  icon: MessageSquare,
  color: 'bg-brand-teal',
  link: 'https://grok.com/'
},
{
  name: 'Gemini',
  description:
  'Потужний помічник від Google. Він може писати тексти, перекладати мови, пояснювати складні теми та навіть писати код.',
  icon: Sparkles,
  color: 'bg-brand-orange',
  link: 'https://gemini.google.com'
}];

export function AIToolsPage() {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}>

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            AI Інструменти
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Познайомся з найсучаснішими технологіями штучного інтелекту. Спробуй
            створити щось дивовижне!
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
        {tools.map((tool, index) =>
        <motion.div
          key={tool.name}
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: index * 0.1
          }}
          className="flex flex-col h-full bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-300 group">

            <div
            className={`h-32 ${tool.color} flex items-center justify-center relative overflow-hidden`}>

              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <tool.icon
              size={64}
              className="text-white drop-shadow-md transform group-hover:scale-110 transition-transform duration-300" />

            </div>

            <div className="p-8 flex-1 flex flex-col">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                {tool.name}
              </h2>
              <p className="text-slate-600 mb-8 flex-1 leading-relaxed">
                {tool.description}
              </p>

              <a
              href={tool.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-white transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 ${tool.color}`}>

                Спробувати
                <ExternalLink size={18} />
              </a>
            </div>
          </motion.div>
        )}
      </div>

      {/* Safety Section */}
      <motion.div
        initial={{
          opacity: 0
        }}
        whileInView={{
          opacity: 1
        }}
        viewport={{
          once: true
        }}
        className="bg-yellow-50 rounded-3xl p-8 md:p-12 border border-yellow-100">

        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="bg-yellow-100 p-4 rounded-2xl text-yellow-600 shrink-0">
            <AlertTriangle size={40} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Використовуй AI відповідально
            </h3>
            <ul className="space-y-3 text-slate-700 text-lg">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2.5 shrink-0" />
                <span>
                  Не передавай особисту інформацію (ім'я, адресу, телефон)
                  чат-ботам.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2.5 shrink-0" />
                <span>
                  Пам'ятай, що AI може помилятися. Завжди перевіряй факти.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2.5 shrink-0" />
                <span>
                  Використовуй AI для навчання та творчості, а не для обману чи
                  списування.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>);

}