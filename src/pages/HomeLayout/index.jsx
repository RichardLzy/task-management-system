import { Layout, Menu, Popconfirm, Input } from "antd";
import {HomeOutlined, DiffOutlined, EditOutlined, LogoutOutlined} from '@ant-design/icons';

import Logo from "@/components/Logo";

import "./index.css";

const { Header, Sider } = Layout
const {Search} = Input
const onSearch = (value, _e, info) => console.log(info?.source, value);
const items = [
  {
    key:'1',
    label:'Dashboard',
    icon: <HomeOutlined/>
  },
  {
    key: '2',
    label: 'Projects',
  },
  {
    key: '3',
    label: 'My Task',
  },
  {
    key: '4',
    label: 'Events',
  },
  {
    key: '5',
    label: 'Inbox',
  },
  {
    key: '6',
    label: 'Settings',
  },
]

const HomeLayout = ()=>{
  return (
    <Layout >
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
      <Layout>
        <div className="header-container">
          <Sider className="scroll-container">
            <Menu
              mode="inline"
              defaultSelectedKeys={['1']}
              items={items}
            >
            </Menu>
          </Sider>
        </div>
        <Layout className="scroll-container">
          <div className="p-8 min-h-200"> 
            content
          </div>
        </Layout>
      </Layout>
    </Layout>
  )
}

export default HomeLayout