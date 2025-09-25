/**
 * blog controller
 */

import { factories } from '@strapi/strapi'

export default factories.createCoreController('api::blog.blog', ({ strapi }) => ({
  // Custom controller methods can be added here
  async findOne(ctx) {
    const { id } = ctx.params;
    
    // Increment view count
    await strapi.entityService.update('api::blog.blog', id, {
      data: {
        views: { $increment: 1 }
      }
    });
    
    // Call the default findOne method
    return super.findOne(ctx);
  },

  async like(ctx) {
    const { id } = ctx.params;
    
    try {
      const blog = await strapi.entityService.update('api::blog.blog', id, {
        data: {
          likes: { $increment: 1 }
        }
      });
      
      return { data: blog, message: 'Blog liked successfully' };
    } catch (error) {
      return ctx.badRequest('Failed to like blog', { error });
    }
  },

  async getFeatured(ctx) {
    try {
      const featuredBlogs = await strapi.entityService.findMany('api::blog.blog', {
        filters: {
          isFeatured: true,
          publishedAt: { $notNull: true }
        },
        populate: ['featuredImage', 'author', 'categories', 'tags'],
        sort: { publishedAt: 'desc' },
        limit: ctx.query.limit || 10
      });
      
      return { data: featuredBlogs };
    } catch (error) {
      return ctx.badRequest('Failed to fetch featured blogs', { error });
    }
  },

  async getByCategory(ctx) {
    const { categorySlug } = ctx.params;
    const { page = 1, pageSize = 10 } = ctx.query;
    
    try {
      const blogs = await strapi.entityService.findMany('api::blog.blog', {
        filters: {
          categories: {
            slug: categorySlug
          },
          publishedAt: { $notNull: true }
        },
        populate: ['featuredImage', 'author', 'categories', 'tags'],
        sort: { publishedAt: 'desc' },
        start: (page - 1) * pageSize,
        limit: pageSize
      });
      
      return { data: blogs };
    } catch (error) {
      return ctx.badRequest('Failed to fetch blogs by category', { error });
    }
  },

  async getByTag(ctx) {
    const { tagSlug } = ctx.params;
    const { page = 1, pageSize = 10 } = ctx.query;
    
    try {
      const blogs = await strapi.entityService.findMany('api::blog.blog', {
        filters: {
          tags: {
            slug: tagSlug
          },
          publishedAt: { $notNull: true }
        },
        populate: ['featuredImage', 'author', 'categories', 'tags'],
        sort: { publishedAt: 'desc' },
        start: (page - 1) * pageSize,
        limit: pageSize
      });
      
      return { data: blogs };
    } catch (error) {
      return ctx.badRequest('Failed to fetch blogs by tag', { error });
    }
  },

  async search(ctx) {
    const { q } = ctx.query;
    const { page = 1, pageSize = 10 } = ctx.query;
    
    if (!q) {
      return ctx.badRequest('Search query is required');
    }
    
    try {
      const blogs = await strapi.entityService.findMany('api::blog.blog', {
        filters: {
          $or: [
            { title: { $containsi: q } },
            { content: { $containsi: q } },
            { excerpt: { $containsi: q } }
          ],
          publishedAt: { $notNull: true }
        },
        populate: ['featuredImage', 'author', 'categories', 'tags'],
        sort: { publishedAt: 'desc' },
        start: (page - 1) * pageSize,
        limit: pageSize
      });
      
      return { data: blogs };
    } catch (error) {
      return ctx.badRequest('Failed to search blogs', { error });
    }
  }
}));
