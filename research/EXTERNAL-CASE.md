# External charging check

[MotorTrend’s Model Y test](https://www.motortrend.com/reviews/2024-tesla-model-y-long-range-yearlong-review-update-2-towing-range), published December 22, 2023, reports a preconditioned 2023 Long Range on a 250 kW V3 charger. Charging from 5% to 80% took 32 minutes; 5% to 100% took 70 minutes.

Using ChargePilot’s existing generic 75 kWh and 250 kW assumptions, the unchanged model estimates 20.67 and 38.35 minutes. It underestimates by 11.33 and 31.65 minutes. The discrepancy is especially large near full charge. Generic battery capacity is an assumption, not a measurement supplied by this source.

This is a retrospective external charging-session check, not a complete trip validation. Session cost, billed energy, queues, and route battery records are unavailable. No cost accuracy is claimed. The towing test is outside ChargePilot’s model scope.

Reproduce with `node scripts/validate-external.mjs`. Results are in `external-charging.json`. This source now informs development and cannot be a blind final test for later tuning.
