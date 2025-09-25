/**
 * Custom tag routes
 */

export default {
  routes: [
    {
      method: 'GET',
      path: '/tags/with-blog-count',
      handler: 'tag.getWithBlogCount',
      config: {
        auth: false
      }
    }
  ]
};
