import { dataList } from '/app/src/data_list.js'
import { inverterPower, throttleInverters, getBatteryCoupleState } from "/app/src/helpers/index.js";

export default async function(topic, value){
    let battery_soc = parseInt(value)
    
    
    dataList.battery_soc = battery_soc
    let status = getBatteryCoupleState()
    for(let [x, i] of dataList.micro_map){
        if(i.type != 'battery') continue
        if(status){
            await inverterPower.enable(i.num)
        }else{
            await inverterPower.disable(i.num)
        }
    }
    //console.log(value)    
}