import log from '/app/src/logger.js'
import { dataList } from '/app/src/data_list.js'
import { checkTime } from "/app/src/helpers/index.js";
import mqtt from '/app/src/mqtt/index.js';

export default async function(){
    let runTask = checkTime.check('reset_battery_inverter', "00:01", 0, 5, false)
    if(runTask){
        for(let [x, i] of dataList.micro_map){
            if(i.type != 'battery') continue
            await mqtt.sendSensorValue(`open_dtu/${i.serial}/cmd/restart`, 1)
            log.info(`micro ${i.num} restarted...`)
        }        
        checkTime.set('reset_battery_inverter', true)
    }
}