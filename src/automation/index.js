import log from '/app/src/logger.js'
import resetYields from './reset_yields.js'

async function sync(){
    try{
        await resetYields();
        setTimeout(sync, 10 * 1000)
    }catch(e){
        log.error(e)
    }
}
export default { start: sync }