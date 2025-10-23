export const QNetSystemConfig = {
  opcServer: {
    name: 'QNetLinks.opc.server',
    hostname: '127.0.0.1', //   '128.199.228.251',
    path: '/QNetLinks/opc-ua/server',
    port: 9999,
  },
  opcClient: {
    name: `QNetLinks.opc.service`,
  },
};

/**
 * For Development purposes only
 */
// export const QNetSystemConfig = {
//   opcServer: {
//     name: `ACSG.OPC.Services`, //'QNetLinks.opc.server',
//     hostname: '20.247.177.10', //   '128.199.228.251',
//     path: '',
//     port: 9032,
//   },
//   opcClient: {
//     name: `QNetLinks.opc.service`,
//   },
// };
