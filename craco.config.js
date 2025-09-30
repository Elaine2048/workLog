/*
 * @Author: lilan07 lilan07@baidu.com
 * @Date: 2025-09-29 11:11:35
 * @LastEditors: lilan07 lilan07@baidu.com
 * @LastEditTime: 2025-09-29 11:20:19
 * @FilePath: /private/worklogpro/craco.config.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const CracoLessPlugin = require("craco-less");

module.exports = {
  plugins: [
    {
      plugin: CracoLessPlugin,
      options: {
        lessLoaderOptions: {
          lessOptions: {
            modifyVars: {
              // 可以在这里覆盖Less变量
            },
            javascriptEnabled: true,
          },
        },
      },
    },
  ],
};
