import log from './logger.js';
import cache from './cache.js';
import mqtt from './mqtt/index.js';
import mqttSubscribe from './mqtt_subscribe.js'

import { createSensors } from '/app/src/helpers/index.js';
import { dataListStatus } from './data_list.js'
import automation from './automation/index.js';

function checkCache(){
  try {
    let status = cache.status();
    if(status) status = dataListStatus();
    if(status) return checkMqtt();
    setTimeout(checkCache, 5000);
  } catch (e) {
    setTimeout(checkCache, 5000);
    log.error(e);
  }
};

async function checkMqtt(){
  try {
    let status = mqtt.status();
    if(status) status = await createSensors();
    if(status) status = await mqttSubscribe();
    if(status){
      log.info('Starting automations...')
      return automation.start()
    }
    setTimeout(checkMqtt, 5000);
  } catch (e) {
    log.error(e);
    setTimeout(checkMqtt, 5000);
  }
};
checkCache();