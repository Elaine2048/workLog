/*
 * @Author: lilan07 lilan07@baidu.com
 * @Date: 2025-09-29 14:31:38
 * @LastEditors: lilan07 lilan07@baidu.com
 * @LastEditTime: 2025-09-29 15:28:08
 * @FilePath: /private/worklogpro/src/worklog/DynamicListField.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import React from "react";
import { Button, Input, Form } from "antd";
import { PlusOutlined, MinusCircleOutlined } from "@ant-design/icons";

const DynamicListField = ({ name, label, placeholder, addButtonText }) => {
  return (
    <Form.List name={name}>
      {(fields, { add, remove }) => (
        <div className="dynamic-list-section">
          {label && (
            <div className="dynamic-list-header">
              <label className="dynamic-list-label">{label}</label>
            </div>
          )}
          {fields.map(({ key, name, ...restField }, index) => (
            <Form.Item
              {...restField}
              name={[name]}
              key={key}
              className="dynamic-list-item"
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                {fields.length > 1 && (
                  <span
                    style={{
                      minWidth: "20px",
                      textAlign: "center",
                      color: "#666",
                      fontSize: "14px",
                      fontWeight: "500",
                    }}
                  >
                    {index + 1}.
                  </span>
                )}
                <Input
                  placeholder={placeholder}
                  className="dynamic-list-input"
                  style={{ flex: 1 }}
                />
                <Button
                  type="text"
                  icon={<MinusCircleOutlined />}
                  onClick={() => remove(name)}
                  danger
                  className="dynamic-list-remove"
                />
              </div>
            </Form.Item>
          ))}
          <div style={{ marginTop: 8 }}>
            <Button
              type="dashed"
              onClick={() => add()}
              icon={<PlusOutlined />}
              size="small"
              className="dynamic-list-add-button"
            >
              {addButtonText}
            </Button>
          </div>
        </div>
      )}
    </Form.List>
  );
};

export default DynamicListField;
