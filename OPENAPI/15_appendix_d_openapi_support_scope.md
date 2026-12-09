# Appendix D RESI Product Compatibility

The lists below show the RESI customer model names for this integration. Verify endpoint, telemetry, and dispatch availability for each deployment. For battery components, data availability depends on the connected system. For data loggers and energy managers, verify which connected devices can be queried or controlled.

## Inverters and Batteries

1. RESI-1P5-10K-Y
2. RESI-3P5-15K-Y
3. RESI-B-7-84M
4. RESI-B-7.0M
5. RESI-B-7.0
6. RESI-29.9-50K
7. RESI-63-125K
8. RESI-125K-261KWH

## Data Loggers

1. RESI-DL
2. RESI-HEM
3. RESI-WLC
4. RESI-EMSB
5. RESI-LEMS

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
