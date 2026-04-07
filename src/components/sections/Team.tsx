import React from 'react';
import { motion } from 'framer-motion';
import { TEAM } from '@/data/mock';
import { Linkedin, Twitter } from 'lucide-react';

const Team = () => {
  return (
    <section id="team" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Meet the Visionaries Behind KMIAC</h2>
          <p className="text-xl text-muted-foreground">
            A diverse group of strategists, researchers, and AI experts dedicated to Kenya's technological advancement.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative mb-6 rounded-3xl overflow-hidden aspect-[4/5] grayscale hover:grayscale-0 transition-all duration-500">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-6 left-6 flex gap-3 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  {member.socials.map((social, i) => (
                    <a 
                      key={i} 
                      href={social.url} 
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:bg-primary hover:text-white transition-colors shadow-lg"
                    >
                      {social.platform === 'linkedin' ? <Linkedin className="w-4 h-4" /> : <Twitter className="w-4 h-4" />}
                    </a>
                  ))}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-1">{member.name}</h3>
              <p className="text-primary font-medium mb-4 text-sm">{member.role}</p>
              <p className="text-muted-foreground text-sm line-clamp-3">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;