import cache from '/app/src/cache.js'
import mqtt from '/app/src/mqtt/index.js';

import esp_restart from './esp_restart.js';
import inverters_power from './inverters_power.js'
import battery_couple_test from './battery_couple_test.js'
/*

import inverters_power from './inverters_power.js'
import power_limiter from './power_limiter.js';


*/
const Cmds = { esp_restart, inverters_power, battery_couple_test }
export default async function(topic, value){
    cache.set(topic, { state: value }, 'micro-cache')
    await mqtt.sendSensorValue(`micro_inverter/main/${topic}/state`, value)
    if(Cmds[topic]) return Cmds[topic](value)
}