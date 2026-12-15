// Initialise telemetry before anything else to allow for instrumentation of http, express and bunyan
import './server/utils/azureAppInsights'

import app from './server/index'
import logger from './logger'

app.listen(app.get('port'), () => {
  logger.info(`Server running on http://localhost:${app.get('port')}`)
})
