/*
 * @Author: lilan07 lilan07@baidu.com
 * @Date: 2025-09-29 15:41:52
 * @LastEditors: lilan07 lilan07@baidu.com
 * @LastEditTime: 2025-09-29 16:05:39
 * @FilePath: /private/worklogpro/src/api/worklog/services.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { message } from "antd";
import { MESSAGE_TYPES } from "./types";

// 模拟API基础URL（实际项目中应该从环境变量获取）
const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:3001/api";

// 通用API请求函数
const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error("API request failed:", error);
    return { success: false, error: error.message };
  }
};

// 工作日志相关API服务
export const worklogServices = {
  // 根据月份获取工作日志列表
  getWorklogsByMonth: async (year, month) => {
    return apiRequest(`/worklogs?year=${year}&month=${month}`);
  },

  // 更新工作日志
  updateWorklog: async (id, worklogData) => {
    return apiRequest(`/worklogs/${id}`, {
      method: "PUT",
      body: JSON.stringify(worklogData),
    });
  },
};

// 消息提示工具函数
export const showMessage = (type, content, duration = 3) => {
  message[type]({
    content,
    duration,
  });
};

// 错误处理工具函数
export const handleApiError = (error, defaultMessage = "操作失败") => {
  const errorMessage = error?.message || error || defaultMessage;
  showMessage(MESSAGE_TYPES.ERROR, errorMessage);
  console.error("API Error:", error);
};

// 成功处理工具函数
export const handleApiSuccess = (message = "操作成功") => {
  showMessage(MESSAGE_TYPES.SUCCESS, message);
};
