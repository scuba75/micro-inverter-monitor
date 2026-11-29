import { dataList } from "/app/src/data_list.js";

export default async function(){
    let timeNow = Date.now() - (60 * 1000)
    for(let [x, i] of dataList.main_map){
        let last_update = dataList?.main_inv[i.inverter_num]?.last_update || 0
        dataList.main_inv[i.inverter_num].online = (last_update >= timeNow)
    }
}