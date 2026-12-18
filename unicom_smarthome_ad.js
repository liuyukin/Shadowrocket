/*
 * 联通智家（Gateway_2_0）开屏/屏占比推广拦截脚本
 * 原理：联通智家全部业务共用 AES 加密网关 POST /wohome/dispatcher。
 * 普通 IoT 设备控制请求携带 cacherefresh / appchannel / method 且不含屏幕宽高；
 * 开屏及全屏素材请求专门在 Header 中携带手机逻辑分辨率 width / height。
 * 本脚本仅拦截携带 width+height 且非普通业务头的请求，其余全部原样放行。
 */
const headers = $request.headers || {};
const lower = {};
for (const k in headers) {
  if (Object.prototype.hasOwnProperty.call(headers, k)) {
    lower[k.toLowerCase()] = headers[k];
  }
}

const hasScreenSize = !!(lower['width'] && lower['height']);
const isNormalBiz = ('cacherefresh' in lower) || ('appchannel' in lower) || ('method' in lower);

if (hasScreenSize && !isNormalBiz) {
  console.log('[联通智家去广告] 拦截屏幕尺寸素材请求 width=' + lower['width'] + ' height=' + lower['height'] + ' len=' + (lower['content-length'] || '0'));
  $done({
    response: {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: '{}'
    }
  });
} else {
  $done({});
}
