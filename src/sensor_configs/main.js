export default {
  pv_energy_daily: { name: `Energy Solar (Daily)`, topic: `pv_energy_daily`, main: true, config: { state_class: 'total', unit_of_measurement: 'kWh', device_class: 'energy' } },
  pv_energy_dc_daily: { name: `Energy Battery (Daily)`, topic: `pv_energy_dc_daily`, main: true, config: { state_class: 'total', unit_of_measurement: 'kWh', device_class: 'energy' } },
  pv_energy_total_daily: { name: `Energy Total (Daily)`, topic: `pv_energy_total_daily`, main: true, config: { state_class: 'total', unit_of_measurement: 'kWh', device_class: 'energy' } },
  pv_energy_total: { name: `Energy (Total)`, topic: `pv_energy_total`, main: true, config: { state_class: 'total', unit_of_measurement: 'kWh', device_class: 'energy' } },
  pv_power_total: { name: `Power`, topic: `pv_power_total`, main: true, config: { state_class: 'measurement', unit_of_measurement: 'W', device_class: 'power' } },
  pv_power_ac: { name: `Power (Solar)`, topic: `pv_power_ac`, main: true, config: { state_class: 'measurement', unit_of_measurement: 'W', device_class: 'power' } },
  pv_power_dc: { name: `Power (Battery)`, topic: `pv_power_dc`, main: true, config: { state_class: 'measurement', unit_of_measurement: 'W', device_class: 'power' } },
  pv_power_ac_1: { name: `Power 1 (Solar)`, topic: `pv_power_ac_1`, main: true, config: { state_class: 'measurement', unit_of_measurement: 'W', device_class: 'power' } },
  pv_power_ac_2: { name: `Power 2 (Solar)`, topic: `pv_power_ac_2`, main: true, config: { state_class: 'measurement', unit_of_measurement: 'W', device_class: 'power' } },
  pv_power_ac_3: { name: `Power 3 (Battery)`, topic: `pv_power_ac_3`, main: true, config: { state_class: 'measurement', unit_of_measurement: 'W', device_class: 'power' } },
  pv_power_ac_4: { name: `Power 4 (Battery)`, topic: `pv_power_ac_4`, main: true, config: { state_class: 'measurement', unit_of_measurement: 'W', device_class: 'power' } },
  
  ip: { name: `IP Address`, topic: `ip`, main: true, alt_topic: 'open_dtu/dtu/ip', config: { icon: 'mdi:ip-network' } },
  status: { name: `Status`, topic: `status`, main: true, sensor_type: 'binary_sensor', retain: true, config: { entity_category: 'diagnostic', device_class : 'connectivity', expire_after: 60 } },
  restart: { name: `Restart`, topic: `esp_restart`, main: true, sensor_type: 'switch',  command: 'true', retain: true, config: { entity_category: 'diagnostic', device_class: `switch`, icon: 'mdi:restart'  } },
  inverters_power: { name: `Inverter(s) Power`, topic: `inverters_power`, sensor_type: 'switch',  id: 'main', command: 'true', retain: true, config: {  device_class: `outlet` } },
  battery_couple_test: { name: `Battery Couple Test`, topic: `battery_couple_test`, sensor_type: 'switch',  id: 'main', command: 'true', config: {  device_class: `outlet` } },

  battery_soc_start: { name: `Battery SOC Start`, topic: 'battery_soc_start', sensor_type: "number", command: 'true', retrain: true, config: { min: 1, max: 99, step: 1, mode: "box", unit_of_measurement: '%', icon: 'mdi:battery-90' }},
  battery_soc_end: { name: `Battery SOC End`, topic: 'battery_soc_end', sensor_type: "number", command: 'true', retain: true, config: { min: 1, max: 99, step: 1, mode: "box", unit_of_measurement: '%', icon: 'mdi:battery-charging-10' }},

  battery_soc: { name: 'Battery SOC', topic: 'battery_soc', alt_topic: 'solar_inverter/battery/battery_soc/state', main: 'master', config: { entity_category: 'diagnostic', state_class: 'measurement', unit_of_measurement: '%', device_class: 'battery' } },
  summer_peak_hours: { name: `Summer Peak Hours`, topic: 'summer_peak_hours', alt_topic: 'solar_inverter/schedule/summer_peak_hours/state', sensor_type: 'binary_sensor', config: { entity_category: 'diagnostic', icon: 'mdi:white-balance-sunny' } },
  load_shedding: { name: `Load Shedding`, topic: 'load_shedding', alt_topic: 'solar_inverter/schedule/load_shedding/state', sensor_type: 'binary_sensor', config: { entity_category: 'diagnostic', icon: 'mdi:home-lightning-bolt' } },
  peak_hours: { name: `Peak Hours`, topic: 'peak_hours', alt_topic: 'solar_inverter/schedule/peak_hours/state', sensor_type: 'binary_sensor',  config: { entity_category: 'diagnostic', icon: 'mdi:lightning-bolt' } },
  pre_grid_end: { name: `Pre Grid End`, topic: 'pre_grid_end', alt_topic: 'solar_inverter/schedule/pre_grid_end/state', sensor_type: 'binary_sensor', config: { entity_category: 'diagnostic' } },
  grid_first_start: { name: 'Grid First Start', topic: 'grid_first_start', alt_topic: 'solar_inverter/schedule/grid_first_start/state', device: 'Schedule', register: 152, main: true, config: { icon: 'mdi:clock', entity_category: 'diagnostic' }, json_attributes: [ 'register', 'raw' ] },
  battery_relay: { name: 'Battery Relay', topic: 'battery_relay', alt_topic: 'open_dtu/battery/relay/state', main: true,  sensor_type: 'binary_sensor', config: { icon: 'mdi:battery', entity_category: 'diagnostic' } },
  
}
