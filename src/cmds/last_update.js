import { dataList } from '/app/src/data_list.js'
import mqtt from '/app/src/mqtt/index.js';

export default function(topic, value, inv){
    if(!inv?.num || !inv?.serial) return;
    let key = `${inv.type || 'ac'}_inverter`
    if(!dataList[key]) return;
    if(!dataList[key][inv.num]) dataList[key][inv.num] = {}
    dataList[key][inv.num].last_update = parseInt(value * 1000)
    mqtt.sendSensorValue(`micro_inverter/${inv.num}/pv_inverter_serial_number/state`, inv.serial)
}