import React from 'react';
import { Link, useNavigate } from "react-router-dom";
import { Button, Checkbox, Form, Input, message } from 'antd';
import { LoginUser } from '../apiCalls/users';


function Login() {
    const nav = useNavigate()
    const onFinish = async (values) =>{
        try {
            const response = await LoginUser(values);
            if (response.success) {
                message.success(response.message); 
                localStorage.setItem('token', response.token);  
                nav('/');
            } else {
                message.error(response.message);
            }
        } catch (error) {
            message.error(error.message);
        }
    }
  return (
    <>
        <header className='App-header'>
            <main className='main-area mw-500 text-center px-3'>
                <section className='left-section'>
                    <h1>Register to Book My Show</h1>
                </section>
                <section className='right-section'>
                    <Form layout='vertical' onFinish={onFinish}>
                        <Form.Item
                            label='Email'
                            htmlFor='email'
                            name="email"
                            className='d-block'
                            rules={[{ required: true, message: 'Email is required' }]}
                        >
                                <Input
                                    label='Email'
                                    htmlFor='email'
                                    name="email"
                                    className='d-block'
                                    rules={[{ required: true, message: 'Email is required' }]}
                                />
                        </Form.Item>
                        <Form.Item
                            label='Password'
                            htmlFor='password'
                            name="password"
                            className='d-block'
                            rules={[{ required: true, message: 'Password is required' }]}
                        >
                            <Input
                                label='Password'
                                type='password'
                                htmlFor='password'
                                name="password"
                                className='d-block'
                                rules={[{ required: true, message: 'Password is required' }]}
                            />
                        </Form.Item>

                        <Form.Item label={null} className='d-block'>
                            <Button
                                type="primary"
                                block
                                htmlType="submit"
                                style={{ fontSize: "1rem", fontWeight: "600" }}
                            >
                                Login
                            </Button>
                        </Form.Item>
                        </Form>
                        <div>
                            <p>
                                Not Registred? <Link to="/register">Register</Link>
                            </p>
                        </div>
                    </section>
            </main>
        </header>
    </>
  )
}

export default Login