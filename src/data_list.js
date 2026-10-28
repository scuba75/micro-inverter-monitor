import log from '/app/src/logger.js';
import cache from '/app/src/cache.js';
import { zonedTimeStamp } from '/app/src/helpers/index.js';

import CONFIGS from '/app/config/config.json' with { type: 'json' };

const MICRO_CONFIGS = CONFIGS?.micro_inverters, MAIN_CONFIGS = CONFIGS?.inverters

let dataList = { inverter: {}, main: {}, micro_map: new Map(), main_map: new Map() }

const SYNC_INTERVAL = (process.env.SYNC_INTERVAL_SECONDS || 20);

async function restoreData(){
  try{
    let key = zonedTimeStamp(Date.now())
    let data = await cache.get(key.date, 'micro-daily')
    if(data){
      delete data.ready
      delete data.sensors_ready
      dataList = data
    }
    dataList.micro_map = new Map(MICRO_CONFIGS.map(x=>[x.num, x]))
    dataList.main_map = new Map(MAIN_CONFIGS.map(x=>[x.inverter_num, x]))
    dataList.daily_reset_time = process.env.DAILY_RESET_TIME || '01:00'
    log.info(`Restored dataList states...`)
    return true
  }catch(e){
    log.error(e)
  }
}
async function saveData(){
  try {
    let data = JSON.parse(JSON.stringify(dataList));
    if (!data?.updated) return;

    delete data.ready
    delete data.sensors_ready

    let key = zonedTimeStamp(data.updated);
    if (!key?.date || !key?.time) return;

    let payload = { ...key, ...data };
    await cache.set(key.date, payload, 'micro-daily');
  } catch (e) {
    log.error(e);
  }
};
async function sync(){
  try {
    await saveData();
    setTimeout(sync, SYNC_INTERVAL * 1000);
  } catch (e) {
    setTimeout(sync, 5000);
    log.error(e);
  }
};

function dataListStatus(){
  return dataList.ready
}
async function init(){
  try{
    let status = cache.status()
    if(status) status = await restoreData()
    if(status){
      dataList.ready = true
      return sync()
    }
    setTimeout(init, 5000)
  }catch(e){
    log.error(e)
    setTimeout(init, 5000)
  }
}
queueMicrotask(init)
export { dataList, dataListStatus };
