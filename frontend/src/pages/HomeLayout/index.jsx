import "./index.css";

import { Layout, Menu, Input, Popconfirm, Skeleton } from "antd";
import {
  HomeOutlined, 
  FolderOutlined, 
  CheckCircleOutlined, 
  CalendarOutlined, 
  MailOutlined, 
  SettingOutlined, 
  LogoutOutlined
} from '@ant-design/icons';
import Logo from "@/components/Logo";

import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { clearUserInfo, fetchUserInfo } from "@/store/modules/user";

const { Header, Sider } = Layout
const { Search } = Input

const onSearch = (value, _e, info) => console.log(info?.source, value);

const items = [
  { key: '/dashboard', label: 'Dashboard', icon: <HomeOutlined /> },
  { key: '/projects', label: 'Projects', icon: <FolderOutlined /> },
  { key: '/mytask', label: 'My Task', icon: <CheckCircleOutlined /> },
  { key: '/events', label: 'Events', icon: <CalendarOutlined /> },
  { key: '/inbox', label: 'Inbox', icon: <MailOutlined /> },
  { key: '/settings', label: 'Settings', icon: <SettingOutlined /> },
]


const HomeLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  
  useEffect(() => {
    dispatch(fetchUserInfo());
  }, [dispatch]);

  const userEmail = useSelector(
    state => state["user-slice"].userInfo?.acc_email || ""
  );
  
  const onSidebarClick = (route) => {
    navigate(route.key);
  };

  const onLogout = () => {
    dispatch(clearUserInfo());
    navigate('/signin');
  };

  return (
    <Layout>
      <div className="home-header-container">
        <Header className="flex-row-btw">
          <Logo />
          <Search
            placeholder="input search text"
            allowClear
            enterButton="Search"
            size="default"
            onSearch={onSearch}
            style={{ width: 300 }}
          />
          <div className="flex-col-center flex-shrink-0 w-32">
            {userEmail ? (
              <span className="text-md">{userEmail}</span>
            ) : (
              <Skeleton.Input style={{ width: 150, height: 20 }} active />
            )}
            <span className="clickable text-xs">
              <Popconfirm 
                title="Confirm to log out" 
                okText="Log out" 
                cancelText="Stay" 
                onConfirm={onLogout}
              >
                <LogoutOutlined /> Logout
              </Popconfirm>
            </span>
          </div>
        </Header>
      </div>
      
      <Layout>
        <div className="home-header-container">
          <Sider className="scroll-container">
            <Menu
              mode="inline"
              selectedKeys={[location.pathname]}
              onClick={onSidebarClick}
              items={items}
            />
          </Sider>
        </div>
        
        <Layout className="scroll-container">
          <div className="p-4 min-h-200"> 
            <Outlet /> 
          </div>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default HomeLayout;