import React from "react";
import { DatePicker, Modal, Form, Checkbox } from "antd";
import DynamicListField from "./DynamicListField";

const EditWorkLogModal = ({
  visible,
  onCancel,
  onSave,
  form,
  editingRecord,
}) => {
  return (
    <Modal
      title="编辑工作日志"
      open={visible}
      onOk={onSave}
      onCancel={onCancel}
      width={900}
      okText="保存"
      cancelText="取消"
      style={{ top: "10vh" }}
      styles={{
        body: {
          maxHeight: "70vh",
          overflowY: "auto",
          padding: "24px",
        },
      }}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="isPlanCompleted"
          valuePropName="checked"
          style={{ marginBottom: 16 }}
        >
          <Checkbox>是否已完成计划内容</Checkbox>
        </Form.Item>

        <Form.Item
          name="date"
          label="日期"
          rules={[{ required: true, message: "请选择日期" }]}
        >
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        <DynamicListField
          name="plan"
          label="计划"
          placeholder="请输入计划内容"
          addButtonText="添加计划"
        />

        <DynamicListField
          name="actual"
          label="实际完成"
          placeholder="请输入实际完成内容"
          addButtonText="添加实际完成"
        />

        <DynamicListField
          name="problems"
          label="遇到的问题"
          placeholder="请输入遇到的问题"
          addButtonText="添加问题"
        />

        <DynamicListField
          name="summary"
          label="总结/反思"
          placeholder="请输入总结反思"
          addButtonText="添加总结"
        />

        <DynamicListField
          name="pending"
          label="遗留问题"
          placeholder="请输入遗留问题"
          addButtonText="添加遗留问题"
        />
      </Form>
    </Modal>
  );
};

export default EditWorkLogModal;
