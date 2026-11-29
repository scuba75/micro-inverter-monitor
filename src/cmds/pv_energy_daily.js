import mqtt from '/app/src/mqtt/index.js';
import { dataList } from '/app/src/data_list.js'

export default async function(topic, value, inv){
    if(!inv?.num) return;
    let pv_energy_ac = 0, pv_energy_dc = 0, new_value = parseFloat(value || 0)
    if(inv.type == 'ac'){
        pv_energy_ac = new_value
    }else{
        pv_energy_dc = new_value
    }
    dataList.inverter[inv.num].pv_energy_daily = pv_energy_ac
    dataList.inverter[inv.num].pv_energy_dc_daily = pv_energy_dc
    await mqtt.sendSensorValue(`open_dtu/solar_data/${inv.num}/pv_energy_daily/state`, parseFloat((dataList?.inverter[inv.num]?.pv_energy_daily || 0) / 1000))
    await mqtt.sendSensorValue(`open_dtu/solar_data/${inv.num}/pv_energy_dc_daily/state`, parseFloat((dataList?.inverter[inv.num]?.pv_energy_dc_daily || 0) / 1000))
    let pv_energy_ac_daily = 0, pv_energy_dc_daily = 0
    for(let [x, i] of dataList.micro_map){
        pv_energy_ac_daily += parseFloat(parseFloat(dataList?.inverter[i.num]?.pv_energy_daily || 0) / 1000)
        pv_energy_dc_daily += parseFloat(parseFloat(dataList?.inverter[i.num]?.pv_energy_dc_daily || 0) / 1000)
    }
    
    if(pv_energy_ac_daily >= dataList.main.pv_energy_daily || !dataList.main.pv_energy_daily){
        dataList.main.pv_energy_daily = pv_energy_ac_daily        
    }
    if(pv_energy_dc_daily >= dataList.main.pv_energy_dc_daily || !dataList.main.pv_energy_dc_daily){
        dataList.main.pv_energy_dc_daily = pv_energy_dc_daily        
    }
    dataList.main.pv_energy_total_daily = (dataList.main.pv_energy_daily || 0) + (dataList.main.pv_energy_dc_daily || 0)
    await mqtt.sendSensorValue(`micro_inverter/main/pv_energy_daily/state`, dataList.main.pv_energy_daily)
    await mqtt.sendSensorValue(`open_dtu/solar_data/main/pv_energy_daily/state`, dataList.main.pv_energy_daily)
    await mqtt.sendSensorValue(`micro_inverter/main/pv_energy_dc_daily/state`, dataList.main.pv_energy_dc_daily)
    await mqtt.sendSensorValue(`open_dtu/solar_data/main/pv_energy_dc_daily/state`, dataList.main.pv_energy_dc_daily)
    await mqtt.sendSensorValue(`micro_inverter/main/pv_energy_total_daily/state`, dataList.main.pv_energy_total_daily)
    await mqtt.sendSensorValue(`open_dtu/solar_data/main/pv_energy_total_daily/state`, dataList.main.pv_energy_total_daily)
    dataList.updated = Date.now()
}