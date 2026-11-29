import mqtt from '/app/src/mqtt/index.js'
import { dataList } from "/app/src/data_list.js";

export default async function(){
   let timeNow = Date.now() - (60 * 1000), connected_state = 'OFF'
   if(dataList?.main?.last_update >= timeNow) connected_state = 'ON'
   await mqtt.sendSensorValue(`micro_inverter/main/status/state`, connected_state)
}