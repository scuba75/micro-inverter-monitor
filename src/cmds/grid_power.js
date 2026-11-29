import log from '/app/src/logger.js'
import { dataList } from '/app/src/data_list.js'
import { inverterPower, throttleInverters } from "/app/src/helpers/index.js";

let main2MicroMap = new Map([
    [1, [1,3]],
    [2, [2,4]]
])
let GRID_LOW_LIMIT = 200
export default async function(topic, value, inv){
    let micro_nums = main2MicroMap.get(inv.inverter_num)
    if(!micro_nums || micro_nums?.length == 0) return;
    dataList.main_inv[inv.inverter_num].last_update = Date.now()

    let grid_power_inv = parseInt(value)
    for(let i of micro_nums){
        let micro = dataList.micro_map.get(i)
        if(!micro?.num) continue
        dataList.inverter[micro.num].grid_power = grid_power_inv
        if(dataList.load_shedding == 'OFF' && dataList.pre_grid_end == 'OFF' && grid_power_inv > 0){
            if(grid_power_inv < GRID_LOW_LIMIT){
                dataList.inverter[micro.num].low_grid = true
                log.info(`Disabling micro ${micro.num}`)
                await throttleInverters.enable(micro)
            }else{
                dataList.inverter[micro.num].low_grid = false
                await throttleInverters.disable(micro)
            }
        }else{
            if(grid_power_inv == 0 && dataList.pre_grid_end == 'OFF' && dataList.load_shedding == 'ON'){
                dataList.inverter[micro.num].low_grid = false
                await inverterPower.enable(micro.num)
            }else{
                dataList.inverter[micro.num].low_grid = false
                await inverterPower.disable(micro.num)
            }
        }
    }
    
    let grid_power = 0
    for(let [x, i] of dataList.micro_map) grid_power += (dataList.inverter[i.num]?.grid_power || 0)
    dataList.grid_power = grid_power
    dataList.updated = Date.now();
}