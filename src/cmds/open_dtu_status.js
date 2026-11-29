import { dataList } from '/app/src/data_list.js'

export default async function(topic, value){
    if(value == 'online') dataList.main.last_update = Date.now()
}