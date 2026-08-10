import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

export default function ServiceCard({ service, index = 0, grid = false }) {
  const slug = service.slug || service._id;
  return (
    <motion.article
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: (index % 4) * 0.08 }}
      whileHover={{ y: -8 }}
      className={`group relative snap-start shrink-0 overflow-hidden rounded-[20px] bg-gray-900 shadow-lg hover:shadow-2xl transition-shadow duration-500 ${
        grid
          ? 'w-full h-[380px] sm:h-[420px]'
          : 'w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] h-[440px] sm:h-[500px] lg:h-[560px]'
      }`}
    >
      <Link to={`/services/${slug}`} className="absolute inset-0 block" aria-label={service.name}>
        <img
          src={service.image}
          alt={service.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 transition-all duration-500 group-hover:from-black/95 group-hover:via-black/55 group-hover:to-black/30" />

        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
          <h3 className="text-[22px] sm:text-2xl font-extrabold text-white leading-tight transition-transform duration-500 group-hover:-translate-y-1.5">
            {service.name}
          </h3>
          <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-orange-400/70 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-300 backdrop-blur transition-all duration-300 group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:text-white">
            Read More
            <FiArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
