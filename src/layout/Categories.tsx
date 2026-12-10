import { CategoryArtwork } from '../components/CategoryArtwork';
import { ArrowRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCatalog } from '../hooks/useCatalog';

const categories = [
  { id: "acessorios", title: "Acessórios", description: "Chaveiros e mimos fofos", bgColor: "bg-purple-100/70", circleBg: "bg-purple-200/50", arrowColor: "text-purple-400" },
  { id: "papelaria", title: "Papelaria", description: "Cadernos, blocos e organizadores", bgColor: "bg-emerald-100/70", circleBg: "bg-emerald-200/50", arrowColor: "text-emerald-400" },
  { id: "decoracao", title: "Decoração", description: "Velas, quadros e detalhes afetivos", bgColor: "bg-amber-100/70", circleBg: "bg-amber-200/50", arrowColor: "text-amber-400" },
];

export const Categories = () => {
  const navigate = useNavigate();
  const { categories: availableCategories } = useCatalog();
  const visibleCategories = categories.filter(category => availableCategories.some(c => c.slug === category.id));

  return (
    <section id="categorias" className="page-container py-10 sm:py-16">
      <div className="text-center mb-8">
        <span className="font-handwritten text-2xl text-[#FF6987]">Nossos Mundos</span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-1 font-handwritten">Explore por Categorias</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {visibleCategories.map((category) => (
          <button type="button" key={category.id} onClick={() => navigate(`/catalogo?cat=${category.id}`)} className={`group relative p-3 sm:p-6 min-h-[200px] sm:min-h-[230px] rounded-3xl ${category.bgColor} border-2 border-white/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden text-left`}>
            <Sparkles className={`absolute top-2 left-2 w-4 h-4 ${category.arrowColor} pointer-events-none`} aria-hidden="true" />
            <div className="flex flex-col items-center justify-center text-center w-full">
              <h3 className="font-handwritten text-[22px] sm:text-2xl font-bold text-gray-800 leading-tight">{category.title}</h3>
              <div className={`relative w-24 h-24 sm:w-28 sm:h-28 my-3 rounded-full ${category.circleBg} flex items-center justify-center shrink-0 overflow-hidden`}>
                <CategoryArtwork kind={category.id} className="h-20 w-20 sm:h-24 sm:w-24 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-rotate-3" />
                
              </div>
              <p className="text-xs sm:text-sm text-gray-600 font-sans line-clamp-2 max-w-[200px]">{category.description}</p>
            </div>
            <span className="flex justify-center items-center gap-1.5 mt-4 text-xs lg:text-sm font-semibold text-gray-700 transition-transform duration-300 group-hover:translate-x-1">
              Ver Categoria
              <ArrowRight className={`w-4 h-4 lg:w-5 lg:h-5 ${category.arrowColor}`} />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};
