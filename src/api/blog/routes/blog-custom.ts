/**
 * Custom blog routes
 */

export default {
  routes: [
    {
      method: 'POST',
      path: '/blogs/:id/like',
      handler: 'blog.like',
      config: {
        auth: false
      }
    },
    {
      method: 'GET',
      path: '/blogs/featured',
      handler: 'blog.getFeatured',
      config: {
        auth: false
      }
    },
    {
      method: 'GET',
      path: '/blogs/category/:categorySlug',
      handler: 'blog.getByCategory',
      config: {
        auth: false
      }
    },
    {
      method: 'GET',
      path: '/blogs/tag/:tagSlug',
      handler: 'blog.getByTag',
      config: {
        auth: false
      }
    },
    {
      method: 'GET',
      path: '/blogs/search',
      handler: 'blog.search',
      config: {
        auth: false
      }
    }
  ]
};
