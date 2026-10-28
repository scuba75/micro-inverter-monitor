import { dataList } from '/app/src/data_list.js'
import { inverterPower } from "/app/src/helpers/index.js";

let main2MicroMap = new Map([
    [1, [1,3]],
    [2, [2,4]]
])

export default async function(topic, value, inv){
    let micro_nums = main2MicroMap.get(inv.inverter_num)
    if(!micro_nums || micro_nums?.length == 0) return;

    let grid_power_inv = parseInt(value), load_shedding = dataList.load_shedding, pre_grid_end = dataList.pre_grid_end
    for(let i of micro_nums){
        let micro = dataList.micro_map.get(i)
        if(!micro?.num) continue
        dataList.inverter[micro.num].grid_power = grid_power_inv
        if(load_shedding == 'OFF' && pre_grid_end == 'OFF'){
            if(grid_power_inv > 0 && grid_power_inv < 300){
                dataList.inverter[micro.num].low_grid = true
                log.info(`Disabling micro ${micro.num}`)
                await inverterPower.disable(micro.num)
            }else{
                dataList.inverter[micro.num].low_grid = false
                await inverterPower.enable(micro.num)
            } 
        }else{
            if(pre_grid_end == 'ON'){
                await inverterPower.disable(micro.num)
            }else{
                if(load_shedding == 'ON' && micro.type == 'ac') await inverterPower.enable(micro.num)
            }
        }
    }
    
    let grid_power = 0
    for(let [x, i] of dataList.micro_map) grid_power += (dataList.inverter[i.num]?.grid_power || 0)
    dataList.grid_power = grid_power
    dataList.updated = Date.now();
}