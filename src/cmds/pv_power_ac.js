import mqtt from '/app/src/mqtt/index.js';
import { dataList } from '/app/src/data_list.js'

export default async function(topic, value, inv){
    if(!inv?.num) return;
    dataList.inverter[inv.num].pv_power_ac = parseInt(value || 0)
    await mqtt.sendSensorValue(`micro_inverter/main/pv_power_ac_${inv.num}/state`, dataList.inverter[inv.num].pv_power_ac);
    await mqtt.sendSensorValue(`open_dtu/solar_data/${inv.num}/pv_power_ac/state`, dataList.inverter[inv.num].pv_power_ac)
    let pv_power_ac = 0
    for(let [x, i] of dataList.micro_map) pv_power_ac += (dataList.inverter[i.num]?.pv_power_ac || 0)
    dataList.main.pv_power_ac = pv_power_ac
    await mqtt.sendSensorValue(`micro_inverter/main/pv_power_ac/state`, dataList.main.pv_power_ac)
    await mqtt.sendSensorValue(`open_dtu/solar_data/main/pv_power_ac/state`, dataList.main.pv_power_ac)
    dataList.updated = Date.now()
}