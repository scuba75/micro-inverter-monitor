import { dataList } from '/app/src/data_list.js'
import { inverterPower } from '/app/src/helpers/index.js'

export default async function(topic, value){
    dataList.pre_grid_end = value
    if(dataList.pre_grid_end == 'ON') await inverterPower.disable()
}