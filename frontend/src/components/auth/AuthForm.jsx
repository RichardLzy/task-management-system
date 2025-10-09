import './index.css';

import { Button, Checkbox, Form, Input, Flex, message } from 'antd';

import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchLogin } from '@/store/modules/user';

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

const SignUpForm = () => {
  const navigate = useNavigate()
  const onFinish = (values) => {
    console.log('SignUpForm: ', values);
    navigate('/signin')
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
    