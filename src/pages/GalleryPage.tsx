import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Upload, Image as ImageIcon, X } from 'lucide-react';
type Project = {
  id: number;
  studentName: string;
  title: string;
  grade: string;
  likes: number;
  imageColor: string;
};
const initialProjects: Project[] = [
{
  id: 1,
  studentName: 'Олена К.',
  title: 'Мій перший сайт',
  grade: '7-А',
  likes: 12,
  imageColor: 'bg-brand-orange'
},
{
  id: 2,
  studentName: 'Максим П.',
  title: 'Робот-помічник',
  grade: '5-Б',
  likes: 8,
  imageColor: 'bg-brand-teal'
},
{
  id: 3,
  studentName: 'Дмитро В.',
  title: 'Python гра',
  grade: '9-В',
  likes: 24,
  imageColor: 'bg-brand-purple'
},
{
  id: 4,
  studentName: 'Софія М.',
  title: 'Арт з AI',
  grade: '10-А',
  likes: 15,
  imageColor: 'bg-blue-400'
},
{
  id: 5,
  studentName: 'Андрій Т.',
  title: 'Кібербезпека',
  grade: '8-Б',
  likes: 5,
  imageColor: 'bg-green-400'
},
{
  id: 6,
  studentName: 'Марія І.',
  title: 'Скретч мультик',
  grade: '4-А',
  likes: 19,
  imageColor: 'bg-pink-400'
}];

export function GalleryPage() {
  const [projects, setProjects] = useState(initialProjects);
  const [likedProjects, setLikedProjects] = useState<number[]>([]);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const handleLike = (id: number) => {
    if (likedProjects.includes(id)) {
      setProjects(
        projects.map((p) =>
        p.id === id ?
        {
          ...p,
          likes: p.likes - 1
        } :
        p
        )
      );
      setLikedProjects(likedProjects.filter((pId) => pId !== id));
    } else {
      setProjects(
        projects.map((p) =>
        p.id === id ?
        {
          ...p,
          likes: p.likes + 1
        } :
        p
        )
      );
      setLikedProjects([...likedProjects, id]);
    }
  };
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Галерея робіт
          </h1>
          <p className="text-slate-600">Творчість наших талановитих учнів</p>
        </div>
        <button
          onClick={() => setIsUploadOpen(true)}
          className="px-6 py-3 bg-brand-orange text-white rounded-xl font-bold shadow-lg shadow-brand-orange/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex items-center gap-2">

          <Upload size={20} />
          Завантажити роботу
        </button>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {isUploadOpen &&
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            exit={{
              opacity: 0,
              scale: 0.9
            }}
            className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative">

              <button
              onClick={() => setIsUploadOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500">

                <X size={24} />
              </button>

              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Завантажити проект
              </h2>

              <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setIsUploadOpen(false);
              }}>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Ваше ім'я
                  </label>
                  <input
                  type="text"
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none transition-all"
                  placeholder="Олена К." />

                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Назва проекту
                  </label>
                  <input
                  type="text"
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none transition-all"
                  placeholder="Мій супер сайт" />

                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Клас
                  </label>
                  <select className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none transition-all">
                    <option>1-4 Класи</option>
                    <option>5-8 Класи</option>
                    <option>9-11 Класи</option>
                  </select>
                </div>

                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                  <ImageIcon
                  className="mx-auto text-slate-400 mb-2"
                  size={32} />

                  <p className="text-sm text-slate-500">
                    Перетягніть фото сюди або клікніть
                  </p>
                </div>

                <button
                type="submit"
                className="w-full py-3 bg-brand-teal text-white rounded-xl font-bold hover:bg-opacity-90 transition-opacity">

                  Надіслати
                </button>
              </form>
            </motion.div>
          </div>
        }
      </AnimatePresence>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) =>
        <motion.div
          key={project.id}
          layout
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">

            {/* Placeholder Image Area */}
            <div
            className={`h-48 ${project.imageColor} flex items-center justify-center relative`}>

              <ImageIcon className="text-white/50 w-16 h-16" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>

            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-slate-900">
                  {project.title}
                </h3>
                <span className="text-xs font-semibold px-2 py-1 bg-slate-100 rounded-lg text-slate-600">
                  {project.grade}
                </span>
              </div>
              <p className="text-slate-500 text-sm mb-6">
                Автор: {project.studentName}
              </p>

              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <button
                onClick={() => handleLike(project.id)}
                className="flex items-center gap-2 text-slate-600 hover:text-red-500 transition-colors group/btn">

                  <motion.div
                  whileTap={{
                    scale: 0.8
                  }}
                  animate={
                  likedProjects.includes(project.id) ?
                  {
                    scale: [1, 1.2, 1]
                  } :
                  {}
                  }>

                    <Heart
                    size={20}
                    className={
                    likedProjects.includes(project.id) ?
                    'fill-red-500 text-red-500' :
                    'group-hover/btn:text-red-500'
                    } />

                  </motion.div>
                  <span className="font-medium">{project.likes}</span>
                  <span className="text-sm text-slate-400 hidden sm:inline">
                    Подобається
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>);

}