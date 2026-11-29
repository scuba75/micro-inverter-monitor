import { dataList } from '/app/src/data_list.js';

export default function(){
    if(dataList?.battery_soc > 15 && dataList?.main?.battery_couple_test == 'ON') return true
    if(dataList?.pre_grid_end != "OFF") return
    if(dataList?.load_shedding != "OFF") return
    if(dataList?.battery_ac_charged != "OFF") return
    if(dataList?.battery_full_charged_today != "ON") return
    if(!dataList?.battery_soc || !dataList?.battery_soc_end || !dataList?.battery_soc_start) return
    if(dataList.battery_soc < dataList.battery_soc_end){
        dataList.battery_charge_cycle = "ON"
        return
    }
    if(dataList.battery_soc < dataList.battery_soc_start && dataList.battery_charge_cycle != "OFF") return
    if(dataList.battery_soc >= dataList.battery_soc_start){
        dataList.battery_charge_cycle = "OFF"
        return true
    }
    if(dataList.battery_soc >= dataList.battery_soc_end && dataList.battery_charge_cycle == "OFF") return true
}