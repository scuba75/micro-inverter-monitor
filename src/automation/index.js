import log from '/app/src/logger.js'

import checkMainOnline from './check_main_online.js'
import isConnected from './is_connected.js'
import resetOpenDTU from './reset_open_dtu.js'
import resetYields from './reset_yields.js'
import resetBatteryInverters from './reset_battery_inverters.js'

async function sync(){
    try{
        await resetBatteryInverters();
        await checkMainOnline();
        await isConnected();
        await resetOpenDTU();
        await resetYields();
        setTimeout(sync, 10 * 1000)
    }catch(e){
        log.error(e)
    }
}
export default { start: sync }