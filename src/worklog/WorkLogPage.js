import React, { useState } from "react";
import { Table, Button, Card, message, Form, Checkbox, DatePicker } from "antd";
import { PlusOutlined, EditOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import CellEditModal from "./CellEditModal";
import EditWorkLogModal from "./EditWorkLogModal";
import "./style/index.less";

const WorkLogPage = () => {
  const [editingRecord, setEditingRecord] = useState(null);
  const [editingField, setEditingField] = useState(null);
  const [isCellEditModalVisible, setIsCellEditModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [cellEditForm] = Form.useForm();
  const [editForm] = Form.useForm();
  const [selectedMonth, setSelectedMonth] = useState(dayjs());

  const [dataSource, setDataSource] = useState([
    {
      key: "1",
      date: "2025-09-29",
      dayOfWeek: "周一",
      plan: [
        "maoyu那边英语视频生成的问题,帮忙查下原因",
        "处理答题编辑页面昨天上线的遗留问题:因图片loading状态导致的自动保存接口二次提交的问题",
        "经产品确认,放开富文本编辑器图片数量限制",
      ],
      actual: [
        "如计划,相关代码已上线",
        "了解商业化-B端新增经营信息需求相关排期进度",
      ],
      isPlanCompleted: true,
      problems: ["今天教育众包平台的产品和设计都不在,很多决策没有办法确认"],
      summary: [
        "在封装组件的时候,设置的每个参数都需要测试各种情况,本次富文本编辑器组件取消图片数量限制的时候,还需要再次调整样式,就是因为开发的时候,没有调整好maxImageCount的各种情况",
        "上线前未经测试,不要添加任何多余的交互,更不要处理需求,无论多小,本次自动保存接口重复请求错误的问题就是因为上线前添加富文本编辑器图片loading导致的",
      ],
      pending: [
        "教育那边诉求遗留",
        "图片需要恢复拖拽",
        "关于latex的展示,需要跟教育侧同步,改为图片",
      ],
    },
    {
      key: "2",
      date: "2025-09-28",
      dayOfWeek: "周日",
      plan: [],
      actual: [],
      isPlanCompleted: false,
      problems: [],
      summary: [],
      pending: [],
    },
  ]);

  // 处理计划完成状态变化
  const handlePlanCompletedChange = (key, checked) => {
    setDataSource((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, isPlanCompleted: checked } : item
      )
    );
  };

  // 根据选择的月份过滤数据
  const filteredDataSource = dataSource.filter((item) => {
    if (!item.date) return false;
    const itemDate = dayjs(item.date);
    return itemDate.isSame(selectedMonth, "month");
  });

  // 处理月份变化
  const handleMonthChange = (date) => {
    setSelectedMonth(date);
  };

  // 处理单元格双击编辑
  const handleCellDoubleClick = (record, fieldType) => {
    setEditingRecord(record);
    setEditingField(fieldType);

    // 根据字段类型设置表单值
    const formValues = {};
    switch (fieldType) {
      case "date":
        formValues.date = record.date ? dayjs(record.date) : null;
        break;
      case "plan":
        formValues.plan = record.plan || [];
        break;
      case "actual":
        formValues.actual = record.actual || [];
        formValues.isPlanCompleted = record.isPlanCompleted || false;
        break;
      case "problems":
        formValues.problems = record.problems || [];
        break;
      case "summary":
        formValues.summary = record.summary || [];
        break;
      case "pending":
        formValues.pending = record.pending || [];
        break;
      default:
        break;
    }

    cellEditForm.setFieldsValue(formValues);
    setIsCellEditModalVisible(true);
  };

  // 保存单元格编辑
  const handleCellEditSave = async () => {
    try {
      const values = await cellEditForm.validateFields();
      const updatedRecord = { ...editingRecord };

      // 根据字段类型更新记录
      switch (editingField) {
        case "date":
          updatedRecord.date = values.date
            ? values.date.format("YYYY-MM-DD")
            : "";
          updatedRecord.dayOfWeek = values.date
            ? getDayOfWeek(values.date.day())
            : "";
          break;
        case "plan":
          updatedRecord.plan = values.plan
            ? values.plan.filter((item) => item && item.trim())
            : [];
          break;
        case "actual":
          updatedRecord.actual = values.actual
            ? values.actual.filter((item) => item && item.trim())
            : [];
          updatedRecord.isPlanCompleted = values.isPlanCompleted || false;
          break;
        case "problems":
          updatedRecord.problems = values.problems
            ? values.problems.filter((item) => item && item.trim())
            : [];
          break;
        case "summary":
          updatedRecord.summary = values.summary
            ? values.summary.filter((item) => item && item.trim())
            : [];
          break;
        case "pending":
          updatedRecord.pending = values.pending
            ? values.pending.filter((item) => item && item.trim())
            : [];
          break;
        default:
          break;
      }

      setDataSource((prev) =>
        prev.map((item) =>
          item.key === editingRecord.key ? updatedRecord : item
        )
      );

      setIsCellEditModalVisible(false);
      setEditingRecord(null);
      setEditingField(null);
      cellEditForm.resetFields();

      message.success({
        content: "编辑保存成功",
        duration: 3,
      });
    } catch (error) {
      console.error("编辑保存失败:", error);
    }
  };

  // 取消单元格编辑
  const handleCellEditCancel = () => {
    setIsCellEditModalVisible(false);
    setEditingRecord(null);
    setEditingField(null);
    cellEditForm.resetFields();
  };

  // 打开整体编辑模态框
  const handleEdit = (record) => {
    setEditingRecord(record);
    editForm.setFieldsValue({
      date: record.date ? dayjs(record.date) : null,
      plan: record.plan || [],
      actual: record.actual || [],
      isPlanCompleted: record.isPlanCompleted || false,
      problems: record.problems || [],
      summary: record.summary || [],
      pending: record.pending || [],
    });
    setIsEditModalVisible(true);
  };

  // 保存整体编辑
  const handleEditSave = async () => {
    try {
      const values = await editForm.validateFields();
      const updatedRecord = {
        ...editingRecord,
        date: values.date ? values.date.format("YYYY-MM-DD") : "",
        dayOfWeek: values.date ? getDayOfWeek(values.date.day()) : "",
        plan: values.plan
          ? values.plan.filter((item) => item && item.trim())
          : [],
        actual: values.actual
          ? values.actual.filter((item) => item && item.trim())
          : [],
        isPlanCompleted: values.isPlanCompleted || false,
        problems: values.problems
          ? values.problems.filter((item) => item && item.trim())
          : [],
        summary: values.summary
          ? values.summary.filter((item) => item && item.trim())
          : [],
        pending: values.pending
          ? values.pending.filter((item) => item && item.trim())
          : [],
      };

      setDataSource((prev) =>
        prev.map((item) =>
          item.key === editingRecord.key ? updatedRecord : item
        )
      );

      setIsEditModalVisible(false);
      setEditingRecord(null);
      editForm.resetFields();

      message.success({
        content: "工作日志更新成功",
        duration: 3,
      });
    } catch (error) {
      console.error("编辑保存失败:", error);
    }
  };

  // 取消整体编辑
  const handleEditCancel = () => {
    setIsEditModalVisible(false);
    setEditingRecord(null);
    editForm.resetFields();
  };

  const columns = [
    {
      title: "日期",
      dataIndex: "date",
      key: "date",
      width: 120,
      render: (text, record) => (
        <div
          style={{ cursor: "pointer", padding: "4px" }}
          onDoubleClick={() => handleCellDoubleClick(record, "date")}
        >
          {text || "-"}
        </div>
      ),
    },
    {
      title: "周几",
      dataIndex: "dayOfWeek",
      key: "dayOfWeek",
      width: 80,
    },
    {
      title: "计划",
      dataIndex: "plan",
      key: "plan",
      width: 200,
      render: (text, record) => (
        <div
          className="display-text"
          style={{ cursor: "pointer", padding: "4px" }}
          onDoubleClick={() => handleCellDoubleClick(record, "plan")}
        >
          {text && text.length > 0 ? (
            text.map((item, index) => (
              <div key={index} className="text-item">
                {text.length > 1 ? `${index + 1}. ` : ""}
                {item}
              </div>
            ))
          ) : (
            <span className="placeholder-text">暂无计划</span>
          )}
        </div>
      ),
    },
    {
      title: "实际",
      dataIndex: "actual",
      key: "actual",
      width: 250,
      render: (text, record) => (
        <div
          className="display-text"
          style={{ cursor: "pointer", padding: "4px" }}
          onDoubleClick={() => handleCellDoubleClick(record, "actual")}
        >
          {record.plan && record.plan.length > 0 && (
            <div style={{ marginBottom: "8px" }}>
              <Checkbox
                checked={record.isPlanCompleted}
                onChange={(e) =>
                  handlePlanCompletedChange(record.key, e.target.checked)
                }
              >
                是否已完成计划内容
              </Checkbox>
            </div>
          )}
          {text && text.length > 0 ? (
            text.map((item, index) => (
              <div key={index} className="text-item">
                {text.length > 1 ? `${index + 1}. ` : ""}
                {item}
              </div>
            ))
          ) : (
            <span className="placeholder-text">暂无实际完成</span>
          )}
        </div>
      ),
    },
    {
      title: "遇到的问题",
      dataIndex: "problems",
      key: "problems",
      width: 200,
      render: (text, record) => (
        <div
          className="display-text"
          style={{ cursor: "pointer", padding: "4px" }}
          onDoubleClick={() => handleCellDoubleClick(record, "problems")}
        >
          {text && text.length > 0 ? (
            text.map((item, index) => (
              <div key={index} className="text-item">
                {text.length > 1 ? `${index + 1}. ` : ""}
                {item}
              </div>
            ))
          ) : (
            <span className="placeholder-text">暂无问题</span>
          )}
        </div>
      ),
    },
    {
      title: "总结/反思",
      dataIndex: "summary",
      key: "summary",
      width: 200,
      render: (text, record) => (
        <div
          className="display-text"
          style={{ cursor: "pointer", padding: "4px" }}
          onDoubleClick={() => handleCellDoubleClick(record, "summary")}
        >
          {text && text.length > 0 ? (
            text.map((item, index) => (
              <div key={index} className="text-item">
                {text.length > 1 ? `${index + 1}. ` : ""}
                {item}
              </div>
            ))
          ) : (
            <span className="placeholder-text">暂无总结</span>
          )}
        </div>
      ),
    },
    {
      title: "遗留",
      dataIndex: "pending",
      key: "pending",
      width: 200,
      render: (text, record) => (
        <div
          className="display-text"
          style={{ cursor: "pointer", padding: "4px" }}
          onDoubleClick={() => handleCellDoubleClick(record, "pending")}
        >
          {text && text.length > 0 ? (
            text.map((item, index) => (
              <div key={index} className="text-item">
                {text.length > 1 ? `${index + 1}. ` : ""}
                {item}
              </div>
            ))
          ) : (
            <span className="placeholder-text">暂无遗留</span>
          )}
        </div>
      ),
    },
    {
      title: "操作",
      key: "action",
      width: 120,
      fixed: "right",
      render: (_, record) => (
        <Button
          type="link"
          size="small"
          icon={<EditOutlined />}
          onClick={() => handleEdit(record)}
          style={{ padding: "4px 8px", height: "auto" }}
        >
          编辑
        </Button>
      ),
    },
  ];

  const getDayOfWeek = (day) => {
    const days = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
    return days[day];
  };

  const addNewRow = () => {
    const today = dayjs();
    const todayStr = today.format("YYYY-MM-DD");

    // 检查是否已存在当天日期的记录
    const existingRecord = dataSource.find((item) => item.date === todayStr);
    if (existingRecord) {
      message.warning({
        content: `今天（${todayStr}）的工作日志已存在，请直接编辑现有记录`,
        duration: 3,
      });
      return;
    }

    const newKey = (dataSource.length + 1).toString();
    const todayDayOfWeek = getDayOfWeek(today.day());

    const newRow = {
      key: newKey,
      date: todayStr,
      dayOfWeek: todayDayOfWeek,
      plan: [],
      actual: [],
      isPlanCompleted: false,
      problems: [],
      summary: [],
      pending: [],
    };
    // 插入到第一行
    setDataSource([newRow, ...dataSource]);
    message.success({
      content: `已添加今天（${todayStr}）的工作日志记录`,
      duration: 3,
    });
  };

  return (
    <div className="worklog-page">
      <div className="page-header">
        <h2 className="page-title">工作日志</h2>
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <DatePicker
            picker="month"
            value={selectedMonth}
            onChange={handleMonthChange}
            placeholder="选择月份"
            style={{ width: 120 }}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={addNewRow}>
            新增记录
          </Button>
        </div>
      </div>
      <Card>
        <Table
          columns={columns}
          dataSource={filteredDataSource}
          pagination={false}
          scroll={{ x: 1400 }}
          size="small"
        />
      </Card>

      {/* 单元格编辑模态框 */}
      <CellEditModal
        visible={isCellEditModalVisible}
        onCancel={handleCellEditCancel}
        onSave={handleCellEditSave}
        form={cellEditForm}
        fieldType={editingField}
        fieldLabel={editingField}
        record={editingRecord}
      />

      {/* 整体编辑模态框 */}
      <EditWorkLogModal
        visible={isEditModalVisible}
        onCancel={handleEditCancel}
        onSave={handleEditSave}
        form={editForm}
        editingRecord={editingRecord}
      />
    </div>
  );
};

export default WorkLogPage;
