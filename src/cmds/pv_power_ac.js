import log from '/app/src/logger.js'
import mqtt from '/app/src/mqtt/index.js';
import { dataList } from '/app/src/data_list.js'

let limit_map = new Map()
let MAX_LIMIT = 500, COMBINED_LIMT = 500, MIN_LIMIT = 100
function roundTo50(value) {
  return Math.round(value / 50) * 50;
}
async function updatePowerLimit(inv, value){
    let batt_inv_num = parseInt(inv.num) + 2
    let batt_inv = dataList.micro_map.get(batt_inv_num)
    if(!batt_inv.serial) return
    if(dataList.inverter[batt_inv.num].throttle) return
    let currentValue = roundTo50(parseInt(value))

    let newLimit = COMBINED_LIMT - currentValue, current_limit = limit_map.get(batt_inv.num)
    if(newLimit < 0) newLimit = MIN_LIMIT
    if(newLimit > MAX_LIMIT) newLimit = MAX_LIMIT
    if(!current_limit || current_limit != newLimit){
        await mqtt.sendSensorValue(`open_dtu/${batt_inv.serial}/cmd/limit_nonpersistent_absolute`, newLimit)
        log.info(`set micro ${batt_inv.num} power limit to ${newLimit}. micro ${inv.num} current power ${currentValue}`)
        limit_map.set(batt_inv.num, newLimit)
    }
    

}
export default async function(topic, value, inv){
    if(!inv?.num) return;
    let pv_power_ac = 0, pv_power_dc = 0, new_value = parseInt(value || 0)
    if(inv.type == 'ac'){
        updatePowerLimit(inv, value)
        pv_power_ac = new_value
    }else{
        pv_power_dc = new_value
    }
    dataList.inverter[inv.num].pv_power_ac = pv_power_ac
    dataList.inverter[inv.num].pv_power_dc = pv_power_dc
    await mqtt.sendSensorValue(`micro_inverter/main/pv_power_ac_${inv.num}/state`, new_value);
    await mqtt.sendSensorValue(`open_dtu/solar_data/${inv.num}/pv_power_ac/state`, pv_power_ac)
    await mqtt.sendSensorValue(`open_dtu/solar_data/${inv.num}/pv_power_dc/state`, pv_power_dc)
    let pv_power_dc_total = 0, pv_power_ac_total = 0
    for(let [x, i] of dataList.micro_map){
        pv_power_ac_total += (dataList.inverter[i.num].pv_power_ac || 0)
        pv_power_dc_total += (dataList.inverter[i.num].pv_power_dc || 0)
    }
    dataList.main.pv_power_ac = pv_power_ac_total
    dataList.main.pv_power_dc = pv_power_dc_total
    dataList.main.pv_power_total = (pv_power_ac_total || 0) + (pv_power_dc_total || 0)
    await mqtt.sendSensorValue(`micro_inverter/main/pv_power_ac/state`, pv_power_ac_total)
    await mqtt.sendSensorValue(`open_dtu/solar_data/main/pv_power_ac/state`, pv_power_ac_total)
    await mqtt.sendSensorValue(`micro_inverter/main/pv_power_dc/state`, pv_power_dc_total)
    await mqtt.sendSensorValue(`open_dtu/solar_data/main/pv_power_dc/state`, pv_power_dc_total)
    await mqtt.sendSensorValue(`micro_inverter/main/pv_power_total/state`, dataList.main.pv_power_total)
    await mqtt.sendSensorValue(`open_dtu/solar_data/main/pv_power_total/state`, dataList.main.pv_power_total)
    dataList.updated = Date.now()
}