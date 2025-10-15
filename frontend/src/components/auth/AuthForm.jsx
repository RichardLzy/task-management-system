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
        errorMsg = error.response.data.error;
      } else if (error.message) {
        errorMsg = error.message;
      }
      message.error(errorMsg);
      console.error('Registration error:', error);
    }
    finally {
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
    // console.log('SignInForm: ', values);
    await dispatch(fetchLogin(values))
    setTimeout(() => {
      navigate('/');
      message.success('Log in success'); //
    }, 200);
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
    