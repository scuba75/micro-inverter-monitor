import battery_soc from './battery_soc.js'
import grid_power from './grid_power.js'
import last_update from './last_update.js'
import load_shedding from './load_shedding.js'
import open_dtu_status from './open_dtu_status.js'

import pre_grid_end from './pre_grid_end.js'
import pv_energy_daily from './pv_energy_daily.js'
import pv_energy_total from './pv_energy_total.js'
import pv_power_ac from './pv_power_ac.js'

import switch_cmd from './switch_cmd/index.js'
import number_cmd from './number_cmd/index.js'
export default { 
    '0/power': pv_power_ac,
    '0/yieldday': pv_energy_daily,
    '0/yieldtotal': pv_energy_total,
    'open_dtu/dtu/status': open_dtu_status,
    'grid/grid_power_importing/state': grid_power,    
    load_shedding,
    number_cmd,
    pre_grid_end,
    'solar_inverter/battery/battery_soc/state': battery_soc,
    'status/last_update': last_update,
    switch_cmd
}