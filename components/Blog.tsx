import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Tag } from 'lucide-react';
import { BLOG_POSTS } from '../constants';

interface BlogProps {
    isFullPage?: boolean;
}

export const Blog: React.FC<BlogProps> = ({ isFullPage = false }) => {
  return (
    <section id="blog" className={`relative bg-deepBlue overflow-hidden ${isFullPage ? 'pt-32 pb-24 min-h-screen' : 'py-24'}`}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-neonCyan/5 rounded-full blur-[100px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-neonCyan text-sm uppercase tracking-widest font-bold">Travel Guide</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mt-2">
              {isFullPage ? 'Lombok Travel Journal' : 'Latest from Lombok'}
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Expert tips, hidden gems, and travel advice for your upcoming Lombok vacation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-neonCyan/30 transition-all group flex flex-col"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={`${post.title} - Lombok Attractive Tour & Travel Blog`}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deepBlue to-transparent opacity-60" />
                <div className="absolute top-4 left-4 bg-neonCyan text-deepBlue text-xs font-bold px-2 py-1 rounded">
                    Travel Tips
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-gray-400 text-xs mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={12} className="text-neonCyan" />
                    <span>{post.date}</span>
                  </div>
                  {isFullPage && (
                      <div className="flex items-center gap-1">
                        <Tag size={12} className="text-neonCyan" />
                        <span>Guide</span>
                      </div>
                  )}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-neonCyan transition-colors leading-tight">
                  {post.title}
                </h3>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-3 flex-1">
                  {post.excerpt}
                </p>
                
                <a href="#" className="inline-flex items-center gap-2 text-white text-sm font-semibold hover:text-neonCyan transition-colors mt-auto">
                  Read Article <ArrowRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {isFullPage && (
            <div className="mt-16 p-8 md:p-12 bg-white/5 rounded-3xl border border-white/10 text-center max-w-3xl mx-auto">
                <h3 className="text-2xl font-bold text-white mb-4">Subscribe to our Newsletter</h3>
                <p className="text-gray-400 mb-6">Get the latest travel updates and exclusive promo codes directly to your inbox.</p>
                <form className="flex flex-col md:flex-row gap-4">
                    <input 
                        type="email" 
                        placeholder="Your email address" 
                        className="flex-1 bg-black/30 border border-white/20 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-neonCyan"
                    />
                    <button className="bg-neonCyan text-deepBlue font-bold px-8 py-4 rounded-xl hover:bg-white transition-colors">
                        Subscribe
                    </button>
                </form>
            </div>
        )}
      </div>
    </section>
  );
};