import log from '/app/src/logger.js';
import createSensor from './create_sensor.js'

import { dataList } from '/app/src/data_list.js'

let OPENDTU_HOST = process.env.OPENDTU_HOST

import { main_sensors, inverter_sensors, string_sensors } from '/app/src/sensor_configs/index.js'

async function createACInverter(inv){
  if(!inv?.num || !inv?.serial) return
  let inverter_num = inv.num
  let inv_device = { name: `HM-1200NT-${inverter_num}`, identifiers: [`micro_inverter_${inverter_num}`], via_device: `solar_micro_inverter_main` };
  if(OPENDTU_HOST) inv_device.configuration_url = `http://${OPENDTU_HOST}`
  for(let t in inverter_sensors){
    if(!inverter_sensors[t]) continue
    let config = {
      name: inverter_sensors[t].name,
      state_topic: `micro_inverter/${inverter_num}/${inverter_sensors[t].topic}/state`,
      unique_id: `micro_inverter_${inverter_num}_${inverter_sensors[t].topic}`,
      device: JSON.parse(JSON.stringify(inv_device))
    }
    if(inverter_sensors[t].alt_topic) config.state_topic = inverter_sensors[t].alt_topic.replace('{{SERIAL}}', inv.serial)
    if(inverter_sensors[t].config) config = { ...config, ...inverter_sensors[t].config }
    await createSensor(inverter_sensors[t], config, `homeassistant/${inverter_sensors[t].sensor_type || 'sensor'}/micro_inverter_${inverter_num}/${inverter_sensors[t].topic}/config`)
  }
  if(!inv.string_count) return;
  for(let s = 1; s < (inv.string_count + 1); s++){
    for(let x in string_sensors){
      if(!string_sensors[x]) continue
      let info = JSON.parse(JSON.stringify(string_sensors[x]))
      let config = {
        name: info.name?.replace('{{NUM}}', s),
        state_topic: `micro_inverter/${inverter_num}/string/${s}/${info.topic}/state`,
        unique_id: `micro_inverter_${inverter_num}_${s}_${info.topic}`,
        device: JSON.parse(JSON.stringify(inv_device))
      }
      if(string_sensors[x].alt_topic) config.state_topic = string_sensors[x].alt_topic.replace('{{SERIAL}}', inv.serial).replace('{{STRING}}', s)
      if(info.config) config = { ...config, ...info.config }
      await createSensor(info, config, `homeassistant/${info.sensor_type || 'sensor'}/micro_inverter_${inverter_num}_${s}/${info.topic}/config`)
    }
  }
}
async function createBatteryInverter(inv) {
  if(!inv?.num || !inv?.serial) return
  let inverter_num = inv.num
  let inv_device = { name: `HM-600NT-${inverter_num}`, identifiers: [`micro_inverter_${inverter_num}`], via_device: `solar_micro_inverter_main` };
  if(OPENDTU_HOST) inv_device.configuration_url = `http://${OPENDTU_HOST}`
  for(let t in inverter_sensors){
    if(!inverter_sensors[t]) continue
    let config = {
      name: inverter_sensors[t].name,
      state_topic: `micro_inverter/${inverter_num}/${inverter_sensors[t].topic}/state`,
      unique_id: `micro_inverter_${inverter_num}_${inverter_sensors[t].topic}`,
      device: JSON.parse(JSON.stringify(inv_device))
    }
    if(inverter_sensors[t].alt_topic) config.state_topic = inverter_sensors[t].alt_topic.replace('{{SERIAL}}', inv.serial)
    if(inverter_sensors[t].config) config = { ...config, ...inverter_sensors[t].config }
    await createSensor(inverter_sensors[t], config, `homeassistant/${inverter_sensors[t].sensor_type || 'sensor'}/micro_inverter_${inverter_num}/${inverter_sensors[t].topic}/config`)
  }
  if(!inv.string_count) return;
  for(let s = 1; s < (inv.string_count + 1); s++){
    for(let x in string_sensors){
      if(!string_sensors[x]) continue
      let info = JSON.parse(JSON.stringify(string_sensors[x]))
      let config = {
        name: info.name?.replace('{{NUM}}', s),
        state_topic: `micro_inverter/${inverter_num}/string/${s}/${info.topic}/state`,
        unique_id: `micro_inverter_${inverter_num}_${s}_${info.topic}`,
        device: JSON.parse(JSON.stringify(inv_device))
      }
      if(string_sensors[x].alt_topic) config.state_topic = string_sensors[x].alt_topic.replace('{{SERIAL}}', inv.serial).replace('{{STRING}}', s)
      if(info.config) config = { ...config, ...info.config }
      await createSensor(info, config, `homeassistant/${info.sensor_type || 'sensor'}/micro_inverter_${inverter_num}_${s}/${info.topic}/config`)
    }
  }
}
export default async function(){
  try{
    if (!dataList?.micro_map?.size) return;
    let main_device = { name: `Open DTU`, identifiers: [`solar_micro_inverter_main`] };
    if(OPENDTU_HOST) main_device.configuration_url = `http://${OPENDTU_HOST}`
    for(let i in main_sensors){
      if(!main_sensors[i]) continue
      let config = {
        name: main_sensors[i].name,
        state_topic: `micro_inverter/main/${main_sensors[i].topic}/state`,
        unique_id: `micro_inverter_main_${main_sensors[i].topic}`,
        device: JSON.parse(JSON.stringify(main_device))
      }
      if(main_sensors[i].alt_topic) config.state_topic = main_sensors[i].alt_topic
      if(main_sensors[i].command) config.command_topic = `open_dtu/${main_sensors[i].sensor_type || 'sensor'}_cmd/${main_sensors[i].topic}`
      if(main_sensors[i].config) config = { ...config, ...main_sensors[i].config }
      await createSensor(main_sensors[i], config, `homeassistant/${main_sensors[i].sensor_type || 'sensor'}/micro_inverter_main/${main_sensors[i].topic}/config`)
    }
    
    for(let [x, i] of dataList.micro_map){
      if(!dataList.inverter) dataList.inverter = {}
      if(!dataList.inverter[i.num]) dataList.inverter[i.num] = { type: i.type }
      if(i.type == 'ac') await createACInverter(i)
      if(i.type == 'battery') await createBatteryInverter(i)
    }
    dataList.sensors_ready = true
    log.info(`Created all Micro Inverter Sensors...`);
    return true;
  }catch(e){
    log.error(e)
  }
}
