import log from '/app/src/logger.js'
import { dataList } from "/app/src/data_list.js";
import { checkTime } from "/app/src/helpers/index.js";

export default async function(){
    let runTask = checkTime.check('reset_yields', dataList.daily_reset_time, 0, 5, false)
    if(runTask){
        dataList.main.pv_energy_daily = 0
        checkTime.set('reset_yields', true)
        log.info(`reseting pv_energy_daily to 0`)
    }

}