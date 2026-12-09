# Appendix D RESI Product Compatibility

The table lists the RESI customer model names for this integration. Verify endpoint, telemetry, and dispatch availability for each deployment. For battery components, data availability depends on the connected system. For data loggers and energy managers, verify which connected devices can be queried or controlled.

## Inverters and Batteries

| RESI customer model |
| :--- |
| `RESI-1P5-10K-Y` |
| `RESI-3P5-15K-Y` |
| `RESI-B-7-84M` |
| `RESI-B-7.0M` |
| `RESI-B-7.0` |
| `RESI-29.9-50K` |
| `RESI-63-125K` |
| `RESI-125K-261KWH` |

## Data Loggers

| RESI customer model |
| :--- |
| `RESI-DL` |
| `RESI-HEM` |
| `RESI-WLC` |
| `RESI-EMSB` |
| `RESI-LEMS` |

## Compatibility Checks

1. Confirm the assigned production service region and OAuth client.
2. Confirm the device appears in the authorized device list.
3. Record `model`, `communicationVersion`, `unifiedAPIver`, `deviceVersion`, and `datalogVersion` from `getDeviceInfo`.
4. Treat model-dependent telemetry fields as optional.
5. Validate every required `setType` on the target device and read the value back before production dispatch.
6. Apply the documented per-device rate limits.

## Related Documentation

- [Device Authorization API](./04_api_device_auth.md)
- [Device Information Query API](./07_api_device_info.md)
- [Device Data Query API](./08_api_device_data.md)
- [Device Dispatch API](./05_api_device_dispatch.md)
- [Global Parameters](./10_global_params.md)
- [Appendix E API Rate Limiting](./16_api_rate_limiting.md)
