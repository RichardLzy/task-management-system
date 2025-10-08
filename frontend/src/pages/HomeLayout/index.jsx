import "./index.css";

import { Layout, Menu, Input, Popconfirm } from "antd";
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
  // Sidebar click logic
  const nagivate = useNavigate()
  const onSidebarClick = (route) => {
    const path = route.key
    nagivate(path)
  }
<<<<<<< HEAD:src/pages/HomeLayout/index.jsx
  // Keep sidebar navi highlighted.
  const location = useLocation()

    const getSelectedKey = () => {
      const matchedItem = items.find((item) =>
          location.pathname.startsWith(item.key)
      )
    }
=======
  const location = useLocation() // Get current page path to keep sidebar highlighted according to page.
  // Get user info
  const dispatch = useDispatch()
  useEffect(()=>{
    dispatch(fetchUserInfo())
  }, [dispatch])
  // const username = useSelector(state=>state["user-slice"].userInfo.name)
  // Log out logic
  const onLogout = () =>{
    dispatch(clearUserInfo())
    nagivate('/signin')
  }
>>>>>>> 56ac49c92da43c4d8fb9c2b55fdfce3d470ec66d:frontend/src/pages/HomeLayout/index.jsx
  //
  return (
    <Layout >
      {/* Header */}
      <div className="home-header-container">
        <Header className="flex-row-btw">
          <Logo/>
          <Search
            placeholder="input search text"
            allowClear
            enterButton="Search"
            size="default"
            onSearch={onSearch}
            style={{ width: 300 }}
          />
          <div className="flex-col-center flex-shrink-0 w-32">
            {/* <span className="text-md">user name: {username}</span> */}
            <span className="text-md">user name:</span>
            <span className="clickable text-xs">
              <Popconfirm title="Confirm to log out" okText="Log out" cancelText="Stay" onConfirm={onLogout}>
                <LogoutOutlined/> Logout
              </Popconfirm>
            </span>
          </div>
        </Header>
      </div>
      {/* Under header */}
      <Layout>
        {/* Sidebar */}
        <div className="home-header-container">
          <Sider className="scroll-container">
            <Menu
              mode="inline"
<<<<<<< HEAD:src/pages/HomeLayout/index.jsx
              selectedKeys={getSelectedKey()}
              onClick={onMenuClick}
=======
              selectedKeys={location.pathname}
              onClick={onSidebarClick}
>>>>>>> 56ac49c92da43c4d8fb9c2b55fdfce3d470ec66d:frontend/src/pages/HomeLayout/index.jsx
              items={items}
            >
            </Menu>
          </Sider>
        </div>
        {/* Content */}
        <Layout className="scroll-container">
          <div className="p-4 min-h-200"> 
            {/* Secondary route outlet */}
            <Outlet/> 
          </div>
        </Layout>
      </Layout>
    </Layout>
  )
}

export default HomeLayout