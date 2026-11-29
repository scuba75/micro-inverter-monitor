import log from '/app/src/logger.js'
import mqtt from '/app/src/mqtt/index.js';
import { dataList } from '/app/src/data_list.js';
import getBatteryCoupleState from './get_battery_couple_state.js'

let inv_status = new Map(), inv_start_delay = new Map()

function setDelay(micro_num){
    inv_start_delay.set(micro_num, true)
    setTimeout(()=>clearDelay(micro_num), 30 * 1000)
}
function clearDelay(micro_num){
    inv_start_delay.set(micro_num, false)
}
async function enable_inverter(micro_num){
    if(inv_status.get(micro_num) || inv_start_delay.get(micro_num)) return;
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
        if(!inv_start_delay.get(micro_num)) setDelay(micro_num)
        log.info(`disabling micro_inverter ${micro_num}`)
        await mqtt.sendSensorValue(`open_dtu/${inv.serial}/cmd/power`, 0, true)
        inv_status.set(micro_num, false)
    }
}

async function enable_battery_inverter(micro_num){
    let status = getBatteryCoupleState()
    if(!status) return await disable_inverter(micro_num)
    await enable_inverter(micro_num)
}
async function check_enable_inverter(micro){
    if(!micro.num) return
    if(micro.type == 'ac'){
        await enable_inverter(micro.num)
    }else{
        await enable_battery_inverter(micro.num) 
    }
}
async function enable(micro_num){
    if(dataList?.main?.inverters_power !== 'ON') return;
    if(micro_num) return await check_enable_inverter(dataList.micro_map?.get(micro_num))
    for(let [x, i] of dataList.micro_map) await check_enable_inverter(i)    
}
async function disable(micro_num){
    if(micro_num) return await disable_inverter(micro_num)
    for(let [x, i] of dataList.micro_map) await disable_inverter(i.num)
}

export default { enable, disable }