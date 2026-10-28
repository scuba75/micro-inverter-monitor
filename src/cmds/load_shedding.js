import { dataList } from '/app/src/data_list.js'
import { inverterPower } from '/app/src/helpers/index.js'

export default async function(topic, value){
    dataList.load_shedding = value
    if(dataList.load_shedding == 'ON') await inverterPower.disable()
}