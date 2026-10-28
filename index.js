process.on('unhandledRejection', (error) => {
  console.error(`[unhandledRejection] ${error}`)
  console.error(error)
});
import './src/index.js'
