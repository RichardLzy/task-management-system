import React, { useState } from 'react';

import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Checkbox, Form, Input, Flex } from 'antd';

import './index.css';

const SignInForm = () => {
  const onFinish = (values) => {
    console.log('Received values of form: ', values);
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

const SignUpForm = () => {
  const onFinish = (values) => {
    console.log('Received values of form: ', values);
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
        <Button type="primary" htmlType="submit" block >
          Create Account
        </Button>
      </Form.Item>
    </Form>
  </div>
  );
};


export {SignInForm, SignUpForm};
    