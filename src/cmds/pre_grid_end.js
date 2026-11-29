import mqtt from '/app/src/mqtt/index.js'
import { dataList } from '/app/src/data_list.js'
import { inverterPower } from '/app/src/helpers/index.js'

export default async function(topic, value){
    dataList.pre_grid_end = value
    if(dataList.pre_grid_end == 'ON'){
        await inverterPower.disable()
        await mqtt.sendSensorValue('micro_inverter/main/battery_couple_desired/state', 'OFF')
        dataList.battery_couple_desired = 'OFF'
    } 
}