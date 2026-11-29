import { dataList } from '/app/src/data_list.js'
import { getBatteryCoupleState, inverterPower } from '/app/src/helpers/index.js'


export default async function(state){
    dataList.main.battery_couple_test = state
    let status = getBatteryCoupleState()
    for(let [x, i] of dataList.micro_map){
        if(i.type != 'battery') continue
        if(status){
            await inverterPower.enable(i.num)
        }else{
            await inverterPower.disable(i.num)
        }
    }
}