import React, { useState } from "react";
import { Calendar, Badge, DatePicker, Card } from "antd";
import dayjs from "dayjs";
import "./styles/calendar.less";

const CalendarPage = () => {
  const [selectedMonth, setSelectedMonth] = useState(dayjs());
  const [worklogData] = useState([
    {
      date: "2024-01-15",
      plan: ["完成项目文档", "代码审查"],
      actual: ["完成项目文档"],
      problems: ["时间不够"],
      summary: ["效率需要提升"],
      pending: ["代码审查"],
    },
    {
      date: "2024-01-16",
      plan: ["团队会议", "功能开发"],
      actual: ["团队会议", "功能开发"],
      problems: [],
      summary: ["进展顺利"],
      pending: [],
    },
    {
      date: "2024-01-17",
      plan: ["测试用例编写"],
      actual: ["测试用例编写", "bug修复"],
      problems: ["发现新bug"],
      summary: ["测试覆盖度提升"],
      pending: ["bug修复"],
    },
  ]);

  // 获取指定日期的工作日志
  const getWorklogByDate = (date) => {
    const dateStr = date.format("YYYY-MM-DD");
    return worklogData.find((item) => item.date === dateStr);
  };

  // 日历单元格渲染
  const dateCellRender = (value) => {
    const worklog = getWorklogByDate(value);
    if (!worklog) return null;

    const today = dayjs();
    const isPastDate = value.isBefore(today, "day");
    const isToday = value.isSame(today, "day");
    const isFutureDate = value.isAfter(today, "day");

    // 当天以前的日期显示实际完成内容
    if (isPastDate) {
      const hasActual = worklog.actual && worklog.actual.length > 0;
      const hasProblems = worklog.problems && worklog.problems.length > 0;
      const hasPending = worklog.pending && worklog.pending.length > 0;

      return (
        <div className="calendar-cell-content">
          {hasActual && (
            <Badge
              status="success"
              text={`完成: ${worklog.actual.length}项`}
              style={{ fontSize: "10px" }}
            />
          )}
          {hasProblems && (
            <Badge
              status="error"
              text={`问题: ${worklog.problems.length}项`}
              style={{ fontSize: "10px" }}
            />
          )}
          {hasPending && (
            <Badge
              status="warning"
              text={`遗留: ${worklog.pending.length}项`}
              style={{ fontSize: "10px" }}
            />
          )}
        </div>
      );
    }

    // 当天及以后的日期显示计划内容
    if (isToday || isFutureDate) {
      const hasPlan = worklog.plan && worklog.plan.length > 0;

      return (
        <div className="calendar-cell-content">
          {hasPlan && (
            <Badge
              status="processing"
              text={`计划: ${worklog.plan.length}项`}
              style={{ fontSize: "10px" }}
            />
          )}
        </div>
      );
    }

    return null;
  };

  // 处理月份选择
  const handleMonthChange = (date) => {
    setSelectedMonth(date);
  };

  return (
    <div className="calendar-page">
      <Card className="calendar-card">
        <div className="month-picker-container">
          <DatePicker
            picker="month"
            value={selectedMonth}
            onChange={handleMonthChange}
            className="month-picker"
            placeholder="选择月份"
          />
        </div>
        <Calendar
          value={selectedMonth}
          dateCellRender={dateCellRender}
          className="work-calendar"
          headerRender={() => null}
        />
      </Card>
    </div>
  );
};

export default CalendarPage;
