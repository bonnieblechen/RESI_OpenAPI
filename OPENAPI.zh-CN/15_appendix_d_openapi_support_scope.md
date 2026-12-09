# 产品兼容性

## 逆变器及电池

| RESI 客户型号 |
| :--- |
| `RESI-1P5-10K-Y` |
| `RESI-3P5-15K-Y` |
| `RESI-B-7-84M` |
| `RESI-B-7.0M` |
| `RESI-B-7.0` |
| `RESI-29.9-50K` |
| `RESI-63-125K` |
| `RESI-125K-261KWH` |

## 采集器

| RESI 客户型号 |
| :--- |
| `RESI-DL` |
| `RESI-HEM` |
| `RESI-WLC` |
| `RESI-EMSB` |
| `RESI-LEMS` |

## 兼容性检查

1. 确认分配的正式服务区域与 OAuth 客户端。
2. 确认设备出现在已授权设备列表中。
3. 从 `getDeviceInfo` 记录 `model`、`communicationVersion`、`unifiedAPIver`、`deviceVersion` 与 `datalogVersion`。
4. 将机型相关遥测字段按可选字段处理。
5. 正式调度前，在目标设备验证每个所需的 `setType` 并回读设置值。
6. 遵守文档规定的按设备频率限制。

## 相关文档

- [设备授权 API](./04_api_device_auth.md)
- [设备信息查询 API](./07_api_device_info.md)
- [设备数据查询 API](./08_api_device_data.md)
- [设备调度 API](./05_api_device_dispatch.md)
- [全局参数](./10_global_params.md)
- [附录 E 接口限流说明](./16_api_rate_limiting.md)
