import log from '/app/src/logger.js'
import mqtt from './mqtt/index.js';

const topics = [
    'open_dtu/#',
    'solar_inverter/battery/battery_soc/state',
    'solar_inverter/1/grid/grid_power_importing/state',
    'solar_inverter/2/grid/grid_power_importing/state',
    'solar_inverter/schedule/battery_full_charged_today/state',
    'solar_inverter/schedule/battery_ac_charged/state',
    'solar_inverter/schedule/grid_first_start/state',
    'solar_inverter/schedule/grid_first_end/state',
    'solar_inverter/schedule/load_shedding/state',
    'solar_inverter/schedule/peak_hours/state',
    'solar_inverter/schedule/pre_grid_end/state',
    'solar_inverter/schedule/summer_peak_hours/state'
]

export default async function(){
    try{
        let status = mqtt.status()
        if(status){
            for(let topic of topics){
                status = await mqtt.subscribe(topic)
                if(status == true){
                    log.info(`Subscribed to mqtt topic ${topic}`)
                }else{
                    return
                }
                
            }
        }
        return status
    }catch(e){
        log.error(e)
    }
}