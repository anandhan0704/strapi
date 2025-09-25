/**
 * tag controller
 */

import { factories } from '@strapi/strapi'

export default factories.createCoreController('api::tag.tag', ({ strapi }) => ({
  // Custom controller methods can be added here
  async getWithBlogCount(ctx) {
    try {
      const tags = await strapi.entityService.findMany('api::tag.tag', {
        populate: {
          blogs: {
            filters: {
              publishedAt: { $notNull: true }
            }
          }
        }
      });

      const tagsWithCount = tags.map(tag => ({
        ...tag,
        blogCount: tag.blogs?.length || 0
      }));

      return { data: tagsWithCount };
    } catch (error) {
      return ctx.badRequest('Failed to fetch tags with blog count', { error });
    }
  }
}));
