import React from 'react';
import { motion } from 'framer-motion';
import { BLOG_POSTS } from '@/data/mock';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowUpRight, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Blog = () => {
  return (
    <section id="blog" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Marketing Insights</h2>
          <p className="text-xl text-muted-foreground">
            Stay ahead of the curve with our latest research, strategies, and industry news.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {/* Main Blog Posts */}
          {BLOG_POSTS.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full overflow-hidden border-none shadow-md group">
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <Badge className="absolute top-4 left-4 bg-primary">{post.category}</Badge>
                </div>
                <CardHeader>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                  </div>
                  <h3 className="text-xl font-bold line-clamp-2 group-hover:text-primary transition-colors cursor-pointer">
                    {post.title}
                  </h3>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm line-clamp-3">
                    {post.excerpt}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="link" className="p-0 text-primary font-bold">
                    Read Post <ArrowUpRight className="ml-1 w-4 h-4" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}

          {/* Resource Download Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <Card className="h-full bg-primary text-primary-foreground flex flex-col justify-center p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
              <Download className="w-12 h-12 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Free Resource: 2024 Digital Strategy Guide</h3>
              <p className="text-primary-foreground/80 mb-8">
                Download our comprehensive 50-page guide on scaling brands in the modern era.
              </p>
              <Button variant="secondary" className="w-full h-12 rounded-full font-bold">
                Download for Free
              </Button>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Blog;