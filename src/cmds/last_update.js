import { dataList } from '/app/src/data_list.js'
import mqtt from '/app/src/mqtt/index.js';

export default function(topic, value, inv){
    if(!inv?.num || !inv?.serial) return;
    
    if(!dataList.inverter[inv.num]) return
    dataList.inverter[inv.num].last_update = parseInt(value * 1000)
    mqtt.sendSensorValue(`micro_inverter/${inv.num}/pv_inverter_serial_number/state`, inv.serial)
}