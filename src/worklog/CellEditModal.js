import React from "react";
import { Modal, Form, DatePicker, Checkbox } from "antd";
import DynamicListField from "./DynamicListField";

const CellEditModal = ({
  visible,
  onCancel,
  onSave,
  form,
  fieldType,
  fieldLabel,
  record,
}) => {
  const getModalTitle = () => {
    switch (fieldType) {
      case "date":
        return "编辑日期";
      case "plan":
        return "编辑计划";
      case "actual":
        return "编辑实际完成";
      case "problems":
        return "编辑遇到的问题";
      case "summary":
        return "编辑总结/反思";
      case "pending":
        return "编辑遗留问题";
      default:
        return "编辑";
    }
  };

  const getInitialValues = () => {
    if (!record) return {};

    switch (fieldType) {
      case "date":
        return { date: record.date };
      case "plan":
        return { plan: record.plan || [] };
      case "actual":
        return {
          actual: record.actual || [],
          isPlanCompleted: record.isPlanCompleted || false,
        };
      case "problems":
        return { problems: record.problems || [] };
      case "summary":
        return { summary: record.summary || [] };
      case "pending":
        return { pending: record.pending || [] };
      default:
        return {};
    }
  };

  const renderField = () => {
    switch (fieldType) {
      case "date":
        return (
          <Form.Item
            name="date"
            label="日期"
            rules={[{ required: true, message: "请选择日期" }]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
        );
      case "plan":
        return (
          <DynamicListField
            name="plan"
            placeholder="请输入计划内容"
            addButtonText="添加计划"
          />
        );
      case "actual":
        return (
          <>
            <DynamicListField
              name="actual"
              placeholder="请输入实际完成内容"
              addButtonText="添加实际完成"
            />
            <Form.Item
              name="isPlanCompleted"
              valuePropName="checked"
              style={{ marginBottom: 16 }}
            >
              <Checkbox>是否已完成计划内容</Checkbox>
            </Form.Item>
          </>
        );
      case "problems":
        return (
          <DynamicListField
            name="problems"
            placeholder="请输入遇到的问题"
            addButtonText="添加问题"
          />
        );
      case "summary":
        return (
          <DynamicListField
            name="summary"
            placeholder="请输入总结反思"
            addButtonText="添加总结"
          />
        );
      case "pending":
        return (
          <DynamicListField
            name="pending"
            placeholder="请输入遗留问题"
            addButtonText="添加遗留问题"
          />
        );
      default:
        return null;
    }
  };

  return (
    <Modal
      title={getModalTitle()}
      open={visible}
      onOk={onSave}
      onCancel={onCancel}
      width={600}
      okText="保存"
      cancelText="取消"
      styles={{
        body: {
          maxHeight: "70vh",
          overflowY: "auto",
          padding: "24px 0",
        },
      }}
    >
      <Form form={form} layout="vertical" initialValues={getInitialValues()}>
        {renderField()}
      </Form>
    </Modal>
  );
};

export default CellEditModal;
