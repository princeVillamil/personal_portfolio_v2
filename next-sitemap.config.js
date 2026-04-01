/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://yourname.dev',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [{ userAgent: '*', allow: '/' }],
  },
  exclude: ['/api/*'],
}
