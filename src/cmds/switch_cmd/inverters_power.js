import { dataList } from '/app/src/data_list.js'
import { inverterPower } from "/app/src/helpers/index.js";

export default async function(state){
    dataList.main.inverters_power = state
    if(state == 'OFF'){
        await inverterPower.disable()
    }else{
        await inverterPower.enable()
    }
}