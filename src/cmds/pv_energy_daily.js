import mqtt from '/app/src/mqtt/index.js';
import { dataList } from '/app/src/data_list.js'

export default async function(topic, value, inv){
    if(!inv?.num || inv?.type !== 'ac') return;
    
    dataList.inverter[inv.num].pv_energy_daily = parseFloat(value || 0)
    await mqtt.sendSensorValue(`open_dtu/solar_data/${inv.num}/pv_energy_daily/state`, parseFloat((dataList?.inverter[inv.num]?.pv_energy_daily || 0) / 1000))
    let pv_energy_daily = 0
    for(let [x, i] of dataList.micro_map){
        if(i.type !== 'ac') continue
        pv_energy_daily += parseFloat(parseFloat(dataList?.inverter[i.num]?.pv_energy_daily || 0) / 1000)
    }
    
    if(pv_energy_daily >= dataList.main.pv_energy_daily || !dataList.main.pv_energy_daily){
        dataList.main.pv_energy_daily = pv_energy_daily        
    }
    await mqtt.sendSensorValue(`micro_inverter/main/pv_energy_daily/state`, dataList.main.pv_energy_daily)
    await mqtt.sendSensorValue(`open_dtu/solar_data/main/pv_energy_daily/state`, dataList.main.pv_energy_daily)
    dataList.updated = Date.now()
}