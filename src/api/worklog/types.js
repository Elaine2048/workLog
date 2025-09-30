// 工作日志相关的类型定义和常量

// 工作日类型
export const DAY_TYPES = {
  SUNDAY: 0,
  MONDAY: 1,
  TUESDAY: 2,
  WEDNESDAY: 3,
  THURSDAY: 4,
  FRIDAY: 5,
  SATURDAY: 6,
};

// 工作日中文映射
export const DAY_NAMES = {
  [DAY_TYPES.SUNDAY]: "周日",
  [DAY_TYPES.MONDAY]: "周一",
  [DAY_TYPES.TUESDAY]: "周二",
  [DAY_TYPES.WEDNESDAY]: "周三",
  [DAY_TYPES.THURSDAY]: "周四",
  [DAY_TYPES.FRIDAY]: "周五",
  [DAY_TYPES.SATURDAY]: "周六",
};

// 工作日志字段类型
export const FIELD_TYPES = {
  DATE: "date",
  PLAN: "plan",
  ACTUAL: "actual",
  PROBLEMS: "problems",
  SUMMARY: "summary",
  PENDING: "pending",
};

// 工作日志字段标签
export const FIELD_LABELS = {
  [FIELD_TYPES.DATE]: "日期",
  [FIELD_TYPES.PLAN]: "计划",
  [FIELD_TYPES.ACTUAL]: "实际完成",
  [FIELD_TYPES.PROBLEMS]: "遇到的问题",
  [FIELD_TYPES.SUMMARY]: "总结/反思",
  [FIELD_TYPES.PENDING]: "遗留问题",
};

// API响应状态码
export const API_STATUS = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

// 消息类型
export const MESSAGE_TYPES = {
  SUCCESS: "success",
  ERROR: "error",
  WARNING: "warning",
  INFO: "info",
};
