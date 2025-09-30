import React, { useState } from "react";
import {
  Layout as AntLayout,
  Menu,
  Button,
  Typography,
  Dropdown,
  Avatar,
} from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  CalendarOutlined,
  BarChartOutlined,
  LogoutOutlined,
  LoginOutlined,
  UserOutlined,
  ScheduleOutlined,
} from "@ant-design/icons";
import WorkLogPage from "./WorkLogPage";
import MonthlyRecords from "./MonthlyRecords";
import CalendarPage from "./CalendarPage";

const { Header, Sider, Content } = AntLayout;
const { Title } = Typography;

const Layout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState("daily");
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [userName] = useState("Elaine");

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const menuItems = [
    {
      key: "daily",
      icon: <CalendarOutlined />,
      label: "每日记录",
    },
    {
      key: "calendar",
      icon: <ScheduleOutlined />,
      label: "工作月历",
    },
    {
      key: "monthly",
      icon: <BarChartOutlined />,
      label: "月度记录",
    },
  ];

  const userMenuItems = [
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "退出登录",
      onClick: handleLogout,
    },
  ];

  const renderContent = () => {
    switch (selectedMenu) {
      case "daily":
        return <WorkLogPage />;
      case "calendar":
        return <CalendarPage />;
      case "monthly":
        return <MonthlyRecords />;
      default:
        return <WorkLogPage />;
    }
  };

  return (
    <AntLayout className="app-layout">
      <Sider trigger={null} collapsible collapsed={collapsed} className="sider">
        <div className="sider-header">
          <Title
            level={4}
            className="sider-title"
            style={{ display: collapsed ? "none" : "block" }}
          >
            WorkLogPro
          </Title>
        </div>
        <div className="sider-menu">
          <Menu
            mode="inline"
            selectedKeys={[selectedMenu]}
            items={menuItems}
            onClick={({ key }) => setSelectedMenu(key)}
          />
        </div>
        {/* 用户信息区域 - 使用绝对定位固定在侧边栏底部 */}
        <div className="user-info">
          {isLoggedIn ? (
            <Dropdown
              menu={{ items: userMenuItems }}
              placement="topRight"
              trigger={["hover"]}
            >
              <div className="user-card">
                <Avatar
                  size={collapsed ? 28 : 32}
                  icon={<UserOutlined />}
                  className="user-avatar"
                />
                {!collapsed && (
                  <div className="user-details">
                    <div className="user-name">{userName}</div>
                    <div className="user-status">在线</div>
                  </div>
                )}
              </div>
            </Dropdown>
          ) : (
            <Button
              type="primary"
              icon={<LoginOutlined />}
              onClick={handleLogin}
              className="login-button"
            >
              {!collapsed && "登录"}
            </Button>
          )}
        </div>
      </Sider>
      <AntLayout>
        <Header className="header">
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            className="menu-toggle"
          />
          <Title level={4} className="header-title">
            {selectedMenu === "daily"
              ? "每日工作记录"
              : selectedMenu === "calendar"
              ? "工作月历"
              : "月度工作统计"}
          </Title>
          <div className="header-spacer" />
        </Header>
        <Content className="content">{renderContent()}</Content>
      </AntLayout>
    </AntLayout>
  );
};

export default Layout;
