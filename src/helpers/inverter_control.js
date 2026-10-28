import log from '/app/src/logger.js'
import mqtt from '/app/src/mqtt/index.js';
import { dataList } from '/app/src/data_list.js';

let inv_status = new Map()

async function enable_inverter(micro_num){
    if(inv_status.get(micro_num)) return;

    let inv = dataList.micro_map.get(micro_num)
    if(!inv.serial) return;

    log.info(`enabling micro_inverter ${micro_num}`)
    await mqtt.sendSensorValue(`open_dtu/${inv.serial}/cmd/power`, 1, true)
    inv_status.set(micro_num, true)
}
async function disable_inverter(micro_num){
    let inv = dataList.micro_map.get(micro_num)
    if(!inv.serial) return;
    if(inv_status.get(micro_num) || !inv_status.has(micro_num)){
        log.info(`disabling micro_inverter ${micro_num}`)
        await mqtt.sendSensorValue(`open_dtu/${inv.serial}/cmd/power`, 0, true)
        inv_status.set(micro_num, false)
    }
}

async function enable(micro_num){
    if(dataList?.main?.inverters_power !== 'ON') return;
    if(micro_num) return await enable_inverter(micro_num)
    for(let [x, i] of dataList.micro_map) await enable_inverter(i.num)
    
}
async function disable(micro_num){
    if(micro_num) return await disable_inverter(micro_num)
    for(let [x, i] of dataList.micro_map) await disable_inverter(i.num)
}

export default { enable, disable }