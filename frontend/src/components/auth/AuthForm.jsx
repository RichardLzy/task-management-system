import './index.css';

import { Button, Checkbox, Form, Input, Flex, message } from 'antd';

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { registerAPI } from '@/apis/user';
import { format } from 'date-fns';
import { fetchLogin } from '@/store/modules/user';


const SignUpForm = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false);
  const onFinish = async (values) => {
    console.log('SignUpForm: ', values);
    setLoading(true);
    try{
      // 1. 补充后端需要的非用户输入字段
      const submitData = {
        ...values, 
        fname: "test_fname",
        lname: "test_lname",
        role_id: 1,
        dob: "1999-01-01",
      };
      const result = await registerAPI(submitData);
      message.success('Account created successfully!');
      navigate('/signin')
    }
    catch(error){
      let errorMsg = 'Registration failed';
      if (error.response?.data?.error) {
        // 后端返回的具体错误信息（如用户名已存在）
        errorMsg = error.response.data.error;
      } else if (error.message) {
        // Axios错误信息（如网络超时）
        errorMsg = error.message;
      }
      message.error(errorMsg);
      console.error('Registration error:', error);
    }
    finally {
      // 无论成功失败，都结束加载状态
      setLoading(false);
    }
  };
  return (
  <div>
    <Form
      layout="vertical"
      size="large"
      onFinish={onFinish}
      requiredMark={false}
      validateTrigger="onBlur"
    >
      <Form.Item
        name="email"
        label="Email"
        rules={[
          { required: true, message: 'Please input your Email!' },
          { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please input a valid Email!'},
        ]}
      >
        <Input placeholder="Enter Email Address" />
      </Form.Item>
      <Form.Item
        name="password"
        label="Password"
        rules={[
          { required: true, message: 'Please input your Password!' }
        ]}
      >
        <Input type="password" placeholder="Enter Password" />
      </Form.Item>
      <Form.Item style={{ marginTop: '16px' }}>
        <Button type="primary" htmlType="submit" loading={loading} block >
          Create Account
        </Button>
      </Form.Item>
    </Form>
  </div>
  );
};


const SignInForm = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const onFinish = async (values) => { 
    console.log('SignInForm: ', values);
    // await dispatch(fetchLogin(values))
    navigate('/')
    message.success('Log in succuss')
  };
  return (
  <div>
    <Form
      layout="vertical"
      size="large"
      initialValues={{ remember: true }}
      onFinish={onFinish}
      requiredMark={false}
      validateTrigger="onBlur"
    >
      <Form.Item
        name="email"
        label="Email"
        rules={[
          { required: true, message: 'Please input your Email!' },
          { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please input a valid Email!'},
        ]}
      >
        <Input placeholder="Enter Email Address" />
      </Form.Item>
      <Form.Item
        name="password"
        label="Password"
        rules={[
          { required: true, message: 'Please input your Password!' }
        ]}
      >
        <Input type="password" placeholder="Enter Password" />
      </Form.Item>
      <Form.Item>
        <Flex align="center">
          <Form.Item name="remember" valuePropName="checked" noStyle>
            <Checkbox>Keep me signed in</Checkbox>
          </Form.Item>
        </Flex>
      </Form.Item>
      <Form.Item >
        <Button type="primary" htmlType="submit" block >
          Log in
        </Button>
      </Form.Item>
    </Form>
  </div>
  );
};


export {SignInForm, SignUpForm};
    