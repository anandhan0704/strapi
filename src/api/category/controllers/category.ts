/**
 * category controller
 */

import { factories } from '@strapi/strapi'

export default factories.createCoreController('api::category.category', ({ strapi }) => ({
  // Custom controller methods can be added here
  async getWithBlogCount(ctx) {
    try {
      const categories = await strapi.entityService.findMany('api::category.category', {
        populate: {
          blogs: {
            filters: {
              publishedAt: { $notNull: true }
            }
          }
        }
      });

      const categoriesWithCount = categories.map(category => ({
        ...category,
        blogCount: category.blogs?.length || 0
      }));

      return { data: categoriesWithCount };
    } catch (error) {
      return ctx.badRequest('Failed to fetch categories with blog count', { error });
    }
  }
}));
