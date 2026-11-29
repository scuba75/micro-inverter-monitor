import log from '/app/src/logger.js';
import Cmds from '/app/src/cmds/index.js'
import { dataList } from '/app/src/data_list.js'

function getMicroTopic(topic, inv){
    if(!inv.serial || !topic) return
    if(topic.startsWith(`open_dtu/${inv.serial}/`)) return topic.replace(`open_dtu/${inv.serial}/`, '')
    
}
function getMainTopic(topic, inv){
    if(!inv.inverter_num || !topic) return
    if(topic.startsWith(`solar_inverter/${inv.inverter_num}`)) return topic.replace(`solar_inverter/${inv.inverter_num}/`, '')
}
function updateState(topic, value){
    if(!topic) return
    dataList[topic] = value
}

export default async function(topic, value){
  try{
        if(!topic || !dataList?.ready || !dataList?.sensors_ready) return;
        
        if(topic.startsWith('open_dtu/switch_cmd')) return Cmds.switch_cmd(topic.replace('open_dtu/switch_cmd/', ''), value)
        if(topic.startsWith('open_dtu/number_cmd')) return Cmds.number_cmd(topic.replace('open_dtu/number_cmd/', ''), value)
        if(topic.startsWith('solar_inverter/schedule/')){
            let schedule_topic = topic.replace('solar_inverter/schedule/', '').replace('/state', '')
            if(Cmds[schedule_topic]) return Cmds[schedule_topic](schedule_topic, value)
            return updateState(schedule_topic, value)
        } 
        for(let [ i, inv ] of dataList.micro_map){
            let inv_topic = getMicroTopic(topic, inv)
            if(!inv_topic) continue
            if(Cmds[inv_topic]) Cmds[inv_topic](topic, value, inv)
        }
        for(let [ i, inv ] of dataList.main_map){
            if(!dataList.main_inv) dataList.main_inv = {}
            if(!dataList.main_inv[inv.inverter_num]) dataList.main_inv[inv.inverter_num] = {}
            
            let inv_topic = getMainTopic(topic, inv)
            if(!inv_topic) continue
            if(Cmds[inv_topic]) Cmds[inv_topic](topic, value, inv)
        }
        if(Cmds[topic]) return Cmds[topic](topic, value)
  }catch(e){
      log.error(e)
  }
};
