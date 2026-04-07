import React from 'react';
import { motion } from 'framer-motion';
import { CASE_STUDIES } from '@/data/mock';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Badge } from '@/components/ui/badge';

const CaseStudies = () => {
  return (
    <section id="portfolio" className="py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Proven Results, <span className="text-primary italic">Not Promises.</span></h2>
            <p className="text-xl text-muted-foreground">
              Explore how we helped brands like yours achieve explosive growth through strategic marketing.
            </p>
          </div>
          <Badge variant="outline" className="text-lg py-2 px-6 rounded-full border-primary text-primary">
            View All Projects
          </Badge>
        </div>

        <div className="space-y-20">
          {CASE_STUDIES.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className={index % 2 !== 0 ? 'lg:order-2' : ''}>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                  <img 
                    src={study.image} 
                    alt={study.title}
                    className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Badge className="bg-white text-black text-lg py-3 px-8 rounded-full">View Details</Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <div className="text-primary font-bold tracking-widest uppercase text-sm mb-4">{study.client}</div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">{study.title}</h3>
                  <p className="text-lg text-muted-foreground">{study.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  {study.metrics.map((metric) => (
                    <div key={metric.label} className="bg-muted/50 p-6 rounded-2xl border border-border/50">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="text-sm text-muted-foreground">{metric.label}</p>
                          <p className="text-3xl font-bold">{metric.value}</p>
                        </div>
                        <Badge className="bg-green-500 text-white">+{metric.growth}%</Badge>
                      </div>
                      
                      <div className="h-[100px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={metric.chartData}>
                            <Line 
                              type="monotone" 
                              dataKey="value" 
                              stroke="#8884d8" 
                              strokeWidth={3} 
                              dot={false} 
                            />
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#000', border: 'none', borderRadius: '8px', color: '#fff' }}
                              itemStyle={{ color: '#fff' }}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;