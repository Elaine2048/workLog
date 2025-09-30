import React, { useState } from "react";
import { Card, DatePicker, Table, Statistic, Row, Col } from "antd";
import { CalendarOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const MonthlyRecords = () => {
  const [selectedMonth, setSelectedMonth] = useState(dayjs());

  // 模拟月度数据
  const monthlyData = [
    {
      key: "1",
      date: "2025-01-01",
      dayOfWeek: "周三",
      planCount: 3,
      actualCount: 2,
      problemCount: 1,
      summaryCount: 2,
      pendingCount: 1,
    },
    {
      key: "2",
      date: "2025-01-02",
      dayOfWeek: "周四",
      planCount: 4,
      actualCount: 3,
      problemCount: 0,
      summaryCount: 1,
      pendingCount: 2,
    },
    {
      key: "3",
      date: "2025-01-03",
      dayOfWeek: "周五",
      planCount: 2,
      actualCount: 2,
      problemCount: 1,
      summaryCount: 1,
      pendingCount: 0,
    },
  ];

  const columns = [
    {
      title: "日期",
      dataIndex: "date",
      key: "date",
      width: 120,
    },
    {
      title: "星期",
      dataIndex: "dayOfWeek",
      key: "dayOfWeek",
      width: 80,
    },
    {
      title: "计划项",
      dataIndex: "planCount",
      key: "planCount",
      width: 100,
      render: (count) => (
        <span style={{ color: count > 0 ? "#1890ff" : "#999" }}>{count}</span>
      ),
    },
    {
      title: "完成项",
      dataIndex: "actualCount",
      key: "actualCount",
      width: 100,
      render: (count) => (
        <span style={{ color: count > 0 ? "#52c41a" : "#999" }}>{count}</span>
      ),
    },
    {
      title: "问题数",
      dataIndex: "problemCount",
      key: "problemCount",
      width: 100,
      render: (count) => (
        <span style={{ color: count > 0 ? "#ff4d4f" : "#999" }}>{count}</span>
      ),
    },
    {
      title: "总结数",
      dataIndex: "summaryCount",
      key: "summaryCount",
      width: 100,
      render: (count) => (
        <span style={{ color: count > 0 ? "#722ed1" : "#999" }}>{count}</span>
      ),
    },
    {
      title: "遗留数",
      dataIndex: "pendingCount",
      key: "pendingCount",
      width: 100,
      render: (count) => (
        <span style={{ color: count > 0 ? "#fa8c16" : "#999" }}>{count}</span>
      ),
    },
  ];

  // 计算统计数据
  const totalPlans = monthlyData.reduce((sum, item) => sum + item.planCount, 0);
  const totalActual = monthlyData.reduce(
    (sum, item) => sum + item.actualCount,
    0
  );
  const totalProblems = monthlyData.reduce(
    (sum, item) => sum + item.problemCount,
    0
  );
  const totalSummaries = monthlyData.reduce(
    (sum, item) => sum + item.summaryCount,
    0
  );
  const totalPending = monthlyData.reduce(
    (sum, item) => sum + item.pendingCount,
    0
  );
  const completionRate =
    totalPlans > 0 ? ((totalActual / totalPlans) * 100).toFixed(1) : 0;

  return (
    <div className="monthly-page">
      <div className="page-header">
        <CalendarOutlined />
        <h2 className="page-title">月度工作统计</h2>
        <DatePicker
          picker="month"
          value={selectedMonth}
          onChange={(date) => setSelectedMonth(date)}
          className="month-picker"
        />
      </div>
      <Card>
        {/* 统计卡片 */}
        <Row gutter={16} className="stats-row">
          <Col span={4}>
            <Card size="small">
              <Statistic
                title="总计划项"
                value={totalPlans}
                valueStyle={{ color: "#1890ff" }}
              />
            </Card>
          </Col>
          <Col span={4}>
            <Card size="small">
              <Statistic
                title="总完成项"
                value={totalActual}
                valueStyle={{ color: "#52c41a" }}
              />
            </Card>
          </Col>
          <Col span={4}>
            <Card size="small">
              <Statistic
                title="完成率"
                value={completionRate}
                suffix="%"
                valueStyle={{ color: "#52c41a" }}
              />
            </Card>
          </Col>
          <Col span={4}>
            <Card size="small">
              <Statistic
                title="问题数"
                value={totalProblems}
                valueStyle={{ color: "#ff4d4f" }}
              />
            </Card>
          </Col>
          <Col span={4}>
            <Card size="small">
              <Statistic
                title="总结数"
                value={totalSummaries}
                valueStyle={{ color: "#722ed1" }}
              />
            </Card>
          </Col>
          <Col span={4}>
            <Card size="small">
              <Statistic
                title="遗留数"
                value={totalPending}
                valueStyle={{ color: "#fa8c16" }}
              />
            </Card>
          </Col>
        </Row>

        {/* 详细记录表格 */}
        <Table
          columns={columns}
          dataSource={monthlyData}
          pagination={false}
          size="small"
          scroll={{ x: 600 }}
        />
      </Card>
    </div>
  );
};

export default MonthlyRecords;
