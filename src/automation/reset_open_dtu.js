import log from '/app/src/logger.js'
import { dataList } from "/app/src/data_list.js";
import { checkTime } from "/app/src/helpers/index.js";

import { openDTUapi } from '/app/src/helpers/index.js'

export default async function(){
    let runTask = checkTime.check('reset_open_dtu', dataList.daily_reset_time, 0, 5, false)
    if(runTask){
        let status = await openDTUapi.reboot()
        if(status?.type == 'success'){
            log.info(`OpenDTU Rebooted...`)
            checkTime.set('reset_open_dtu', true)
        }
    }

}