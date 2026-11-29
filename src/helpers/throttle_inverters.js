import log from '/app/src/logger.js'
import mqtt from '/app/src/mqtt/index.js';
import { dataList } from '/app/src/data_list.js'

let limit_enum = { ac: 150, battery: 100 }
async function enable(inv){
    if(!inv.num) return
    if(dataList.inverter[inv.num]?.throttle) return
    let new_limit = limit_enum[inv.type]
    await mqtt.sendSensorValue(`open_dtu/${inv.serial}/cmd/limit_nonpersistent_absolute`, new_limit) 
    dataList.inverter[inv.num].throttle = true
    log.info(`Throttled micro ${inv.num} to ${new_limit}W`)
}
async function disable(inv){
    if(!inv.num) return
    if(dataList.inverter[inv.num].throttle){
        dataList.inverter[inv.num].throttle = false
        if(inv.type == 'ac') await mqtt.sendSensorValue(`open_dtu/${inv.serial}/cmd/limit_nonpersistent_absolute`, parseInt(inv.max_power || 1200)) 
        log.info(`Removed throttled from micro ${inv.num}`)   
    }    
}
export default { enable, disable }