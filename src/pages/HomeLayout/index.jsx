import { Layout, Menu, Popconfirm, Input } from "antd";
import {HomeOutlined, FolderOutlined, CheckCircleOutlined, CalendarOutlined, MailOutlined, SettingOutlined, LogoutOutlined} from '@ant-design/icons';

import Logo from "@/components/Logo";

import "./index.css";
import { Outlet, useNavigate } from "react-router-dom";

const { Header, Sider } = Layout
const {Search} = Input
const onSearch = (value, _e, info) => console.log(info?.source, value);
const items = [
  {
    key:'/dashboard',
    label:'Dashboard',
    icon: <HomeOutlined/>
  },
  {
    key: '/projects',
    label: 'Projects',
    icon: <FolderOutlined/>
  },
  {
    key: '/mytask',
    label: 'My Task',
    icon: <CheckCircleOutlined/>
  },
  {
    key: '/events',
    label: 'Events',
    icon: <CalendarOutlined/>
  },
  {
    key: '/inbox',
    label: 'Inbox',
    icon: <MailOutlined/>
  },
  {
    key: '/settings',
    label: 'Settings',
    icon: <SettingOutlined/>
  },
]


const HomeLayout = ()=>{
  const nagivate = useNavigate()
  const onMenuClick = (route) => {
    const path = route.key
    nagivate(path)
  }
  return (
    <Layout >
      {/* Header */}
      <div className="header-container">
        <Header className="flex-row-btw">
          <Logo/>
          <Search
            placeholder="input search text"
            allowClear
            enterButton="Search"
            size="default"
            onSearch={onSearch}
            style={{ width: 250 }}
          />
          <div className="flex-col-center flex-shrink-0 w-32">
            <div>user info</div>
            <div>logout</div>
          </div>
        </Header>
      </div>
      {/*  */}
      <Layout>
        {/* Sidebar */}
        <div className="header-container">
          <Sider className="scroll-container">
            <Menu
              mode="inline"
              defaultSelectedKeys={['1']}
              onClick={onMenuClick}
              items={items}
            >
            </Menu>
          </Sider>
        </div>
        {/* Content */}
        <Layout className="scroll-container">
          <div className="p-8 min-h-200"> 
            {/*  */}
            <Outlet/> 
          </div>
        </Layout>
      </Layout>
    </Layout>
  )
}

export default HomeLayout