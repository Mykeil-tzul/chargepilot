import {writeFileSync} from 'node:fs';
import {vehicles,chargeMinutes,range} from '../site/engine.mjs';
const v=vehicles.modelY;
const source='https://www.motortrend.com/reviews/2024-tesla-model-y-long-range-yearlong-review-update-2-towing-range';
const charge=chargeMinutes(.05*v.capacity,.8*v.capacity,v.capacity,v.peak);
const full=chargeMinutes(.05*v.capacity,v.capacity,v.capacity,v.peak);
const report={source,publication_date:'2023-12-22',source_vehicle:'2023 Tesla Model Y Long Range; V3 250 kW; preconditioned',scope:'Retrospective external charging-session comparison. Not an independently conducted trip or cost validation.',assumptions:{...v,note:'Generic editable ChargePilot defaults; source does not establish usable battery capacity. No parameters tuned to this source.'},comparisons:[{start_soc:5,end_soc:80,observed_minutes:32,estimated_minutes:charge,error_minutes:charge-32},{start_soc:5,end_soc:100,observed_minutes:70,estimated_minutes:full,error_minutes:full-70}],unavailable:['Session billed kWh','Session price and total charge cost','Charging queue duration','Route stop-by-stop battery records'],interpretation:'The taper model is approximate. A mismatch is evidence to improve development, not a reason to alter the published observation.'};
writeFileSync(new URL('../research/external-charging.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report.comparisons,null,2));
