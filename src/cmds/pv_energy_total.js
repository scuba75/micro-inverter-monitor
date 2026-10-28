import mqtt from '/app/src/mqtt/index.js';
import { dataList } from '/app/src/data_list.js'

export default async function(topic, value, inv){
    if(!inv?.num || inv?.type !== 'ac') return;
    dataList.inverter[inv.num].pv_energy_total = parseFloat(value || 0)
    let pv_energy_total = 0
    for(let [x, i] of dataList.micro_map){
        if(i.type !== 'ac') continue
        pv_energy_total += dataList?.inverter[i.num]?.pv_energy_total || 0
    }
    if(pv_energy_total >= dataList.main.pv_energy_total || !dataList.main.pv_energy_total){
        dataList.main.pv_energy_total = pv_energy_total
    }
    await mqtt.sendSensorValue(`micro_inverter/main/pv_energy_total/state`, dataList.main.pv_energy_total)
    dataList.updated = Date.now()
}