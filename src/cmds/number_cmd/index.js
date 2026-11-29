import { dataList } from '/app/src/data_list.js'
import mqtt from '/app/src/mqtt/index.js';
import cache from '/app/src/cache.js'

function battery_soc_start(value){
    dataList.battery_soc_start = parseInt(value)
}
function battery_soc_end(value){
    dataList.battery_soc_end = parseInt(value)
}
const Cmds = { battery_soc_end, battery_soc_start }
export default async function(topic, value){
    cache.set(topic, { state: parseInt(value || 0) }, 'micro-cache')
    await mqtt.sendSensorValue(`micro_inverter/main/${topic}/state`, value)
    if(Cmds[topic]) return Cmds[topic](value)
}