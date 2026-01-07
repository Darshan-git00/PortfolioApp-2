'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FaCalendarAlt, FaUser, FaTag, FaArrowRight, FaJava, FaReact, FaAws } from 'react-icons/fa'

export function BlogSection() {
  const blogPosts = [
    {
      id: 1,
      title: 'Building Scalable APIs with Spring Boot',
      excerpt: 'Learn how to design and implement RESTful APIs using Spring Boot best practices. Covering topics like dependency injection, security, and performance optimization.',
      image: '/Images/blog-spring-boot.png',
      author: 'Darshan Prabhakar',
      date: 'December 10, 2024',
      readTime: '8 min read',
      category: 'Backend',
      tags: ['Spring Boot', 'Java', 'REST API'],
      featured: true
    },
    {
      id: 2,
      title: 'Modern React Patterns for 2024',
      excerpt: 'Explore the latest React patterns and hooks that every developer should know. From custom hooks to performance optimization techniques.',
      image: '/Images/blog-react.png',
      author: 'Darshan Prabhakar',
      date: 'December 5, 2024',
      readTime: '6 min read',
      category: 'Frontend',
      tags: ['React', 'JavaScript', 'Hooks'],
      featured: true
    },
    {
      id: 3,
      title: 'AWS Deployment Strategies for Beginners',
      excerpt: 'A comprehensive guide to deploying applications on AWS. Covering EC2, S3, Lambda, and best practices for cloud architecture.',
      image: '/Images/blog-aws.png',
      author: 'Darshan Prabhakar',
      date: 'November 28, 2024',
      readTime: '10 min read',
      category: 'Cloud',
      tags: ['AWS', 'Cloud', 'DevOps'],
      featured: false
    },
    {
      id: 4,
      title: 'Database Optimization Techniques',
      excerpt: 'Master the art of database performance tuning. Learn about indexing, query optimization, and database design principles.',
      image: '/Images/blog-database.png',
      author: 'Darshan Prabhakar',
      date: 'November 20, 2024',
      readTime: '7 min read',
      category: 'Database',
      tags: ['SQL', 'Database', 'Performance'],
      featured: false
    },
    {
      id: 5,
      title: 'Microservices Architecture Explained',
      excerpt: 'Understanding the fundamentals of microservices architecture and when to use it over monolithic applications.',
      image: '/Images/blog-microservices.png',
      author: 'Darshan Prabhakar',
      date: 'November 15, 2024',
      readTime: '9 min read',
      category: 'Architecture',
      tags: ['Microservices', 'Architecture', 'Design'],
      featured: false
    },
    {
      id: 6,
      title: 'Securing Spring Boot Applications',
      excerpt: 'Complete guide to implementing security in Spring Boot applications using JWT, OAuth2, and Spring Security.',
      image: '/Images/blog-security.png',
      author: 'Darshan Prabhakar',
      date: 'November 10, 2024',
      readTime: '11 min read',
      category: 'Security',
      tags: ['Security', 'Spring Boot', 'JWT'],
      featured: false
    }
  ]

  const categories = ['All', 'Backend', 'Frontend', 'Cloud', 'Database', 'Architecture', 'Security']

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  return (
    <section id="blog" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {/* Section Title */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Latest <span className="gradient-text">Articles</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
              Sharing my knowledge and experiences in software development, cloud computing, and emerging technologies.
            </p>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full" />
          </motion.div>

          {/* Featured Post */}
          <motion.div
            variants={itemVariants}
            className="mb-12"
          >
            {blogPosts.filter(post => post.featured).map((post) => (
              <motion.div
                key={post.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Image */}
                  <div className="relative h-64 lg:h-auto">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-accent text-white text-sm font-bold px-3 py-1 rounded-full">
                        Featured
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 lg:p-12">
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <span className="flex items-center gap-1">
                        <FaCalendarAlt className="w-4 h-4" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaUser className="w-4 h-4" />
                        {post.author}
                      </span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      {post.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-medium rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors"
                    >
                      Read More
                      <FaArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Blog Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {blogPosts.filter(post => !post.featured).map((post, index) => (
              <motion.article
                key={post.id}
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
                whileHover={{ y: -5 }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-3">
                    <span className="flex items-center gap-1">
                      <FaCalendarAlt className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs font-medium rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 text-primary-500 dark:text-primary-400 font-semibold hover:text-primary-600 transition-colors"
                  >
                    Read Article
                    <FaArrowRight className="w-3 h-3" />
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {/* View All Button */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-primary-500 text-primary-500 dark:text-primary-400 rounded-lg font-semibold hover:bg-primary-500 hover:text-white transition-all"
            >
              View All Articles
              <FaArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
