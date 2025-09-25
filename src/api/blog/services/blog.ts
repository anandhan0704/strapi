/**
 * blog service
 */

import { factories } from '@strapi/strapi'

export default factories.createCoreService('api::blog.blog', ({ strapi }) => ({
  // Custom service methods can be added here
  async calculateReadingTime(content: string): Promise<number> {
    // Average reading speed: 200 words per minute
    const wordsPerMinute = 200;
    const wordCount = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
    return Math.ceil(wordCount / wordsPerMinute);
  },

  async generateSlug(title: string): Promise<string> {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  },

  async getPopularBlogs(limit: number = 10) {
    return await strapi.entityService.findMany('api::blog.blog', {
      filters: {
        publishedAt: { $notNull: true }
      },
      populate: ['featuredImage', 'author', 'categories', 'tags'],
      sort: { views: 'desc' },
      limit
    });
  },

  async getRecentBlogs(limit: number = 10) {
    return await strapi.entityService.findMany('api::blog.blog', {
      filters: {
        publishedAt: { $notNull: true }
      },
      populate: ['featuredImage', 'author', 'categories', 'tags'],
      sort: { publishedAt: 'desc' },
      limit
    });
  },

  async getRelatedBlogs(blogId: string, limit: number = 5) {
    const blog = await strapi.entityService.findOne('api::blog.blog', blogId, {
      populate: ['categories', 'tags']
    });

    if (!blog) return [];

    const categoryIds = blog.categories?.map((cat: any) => cat.id) || [];
    const tagIds = blog.tags?.map((tag: any) => tag.id) || [];

    return await strapi.entityService.findMany('api::blog.blog', {
      filters: {
        id: { $ne: blogId },
        publishedAt: { $notNull: true },
        $or: [
          { categories: { id: { $in: categoryIds } } },
          { tags: { id: { $in: tagIds } } }
        ]
      },
      populate: ['featuredImage', 'author', 'categories', 'tags'],
      sort: { publishedAt: 'desc' },
      limit
    });
  }
}));
