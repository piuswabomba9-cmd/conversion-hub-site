import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-10">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/54e8c8f8-64ff-4e72-86eb-bae2354c24d6/hero-background-image-38b235e0-1775537184235.webp" 
          alt="Abstract"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Official Council for AI & Management
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            Empowering Kenya with <span className="text-primary">AI & Management</span> Excellence.
          </h1>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
            The Kenya Managing and Artificial Intelligence Council (KMIAC) provides strategic leadership and innovative AI solutions for the future of industry.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="rounded-full h-14 px-8 text-lg font-semibold group">
              Explore Our Initiatives 
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ArrowRight className="ml-2 w-5 h-5" />
              </motion.span>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg font-semibold">
              <Play className="mr-2 w-5 h-5 fill-current" /> Watch Showreel
            </Button>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            {[
              { label: 'Management Success', val: '98%' },
              { label: 'AI Adoption', val: '4.2x' },
              { label: 'Projects Delivered', val: '1.2k+' }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-2xl font-bold">{stat.val}</span>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-background">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/54e8c8f8-64ff-4e72-86eb-bae2354c24d6/team-collaboration-image-5b8e6270-1775537184332.webp" 
              alt="Team collaborating"
              className="w-full aspect-[4/5] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 w-full">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-white font-medium">Real-time Council Updates</span>
                  <div className="flex gap-1">
                    <div className="w-1.5 h-4 bg-primary rounded-full"></div>
                    <div className="w-1.5 h-6 bg-primary/60 rounded-full"></div>
                    <div className="w-1.5 h-8 bg-primary/40 rounded-full"></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-2 bg-white/20 rounded-full w-3/4"></div>
                  <div className="h-2 bg-white/20 rounded-full w-full"></div>
                  <div className="h-2 bg-white/20 rounded-full w-1/2"></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating Card */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -top-10 -left-10 bg-background p-6 rounded-2xl shadow-xl border hidden lg:block"
          >
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-full">
                <CheckCircle2 className="text-green-600 w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Initiatives Progress</p>
                <p className="text-xl font-bold">+128% Monthly</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;