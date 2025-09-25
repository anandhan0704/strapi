/**
 * Custom category routes
 */

export default {
  routes: [
    {
      method: 'GET',
      path: '/categories/with-blog-count',
      handler: 'category.getWithBlogCount',
      config: {
        auth: false
      }
    }
  ]
};
