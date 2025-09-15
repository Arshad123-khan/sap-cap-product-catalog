const cds = require('@sap/cds')

cds.on('bootstrap', (app) => {
  app.use((req, res, next) => {
    // Remove any pre-injected OS/email user
    if (req.user && req.user.id && req.user.id.includes('@')) {
      req.user = null
    }
    next()
  })
})

module.exports = cds.server
