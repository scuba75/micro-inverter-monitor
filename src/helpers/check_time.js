import log from '/app/src/logger.js'
import cache from '/app/src/cache.js'
import { checkTimeBetween } from './time.js'

let data_cache = {}, CACHE_STATUS

async function init(){
  try{
    if(!cache?.status()) return setTimeout(init, 5000)
    let data = await cache.get('automation')
    if(data) data_cache = data
    CACHE_STATUS = true
    log.info(`micro-automation cache restored...`)
  }catch(e){
    log.error(e)
    setTimeout(init, 5000)
  }
}
queueMicrotask(init)

function cacheGet(key){
  try{
    if(!key) return
    return data_cache[key]
  }catch(e){
    log.error(e)
  }
}
function cacheSet(key, value){
  try{
    if(!key) return
    data_cache[key] = value
    cache.set('micro-automation', data_cache)
  }catch(e){
    log.error(e)
  }
}

function checkTime( key, hour_minute, time_window_start, time_window_end, debugfn = false ){
    if(debugfn) console.log(`${key} : ${hour_minute} : ${time_window_start} : ${time_window_end}`)
    if(!CACHE_STATUS) return;

    let isTime = checkTimeBetween(hour_minute, hour_minute, time_window_start, time_window_end, debugfn), hasRun = cacheGet(key)
    if(isTime && !hasRun) return true;
    
    if(!isTime && hasRun){
        log.info(`reseting ${key} flag...`)
        return cacheSet(key, false)
    }
}
export default { set: cacheSet, get: cacheGet, check: checkTime }