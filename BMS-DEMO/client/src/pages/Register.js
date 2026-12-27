import React from 'react'
import { Button, Checkbox, Form, Input, message } from 'antd';
import '../App.css';
import { Link } from "react-router-dom"
import { RegisterUser } from '../apiCalls/users';


const onFinish = values => {
    console.log('Success:', values);
};
const onFinishFailed = errorInfo => {
    console.log('Failed:', errorInfo);
};

function Register() {

    const onSubmit = async (values) =>{
        try {
            const response = await RegisterUser(values);
            if (response.success) {
                message.success(response.message);                
            } else {
                message.error(response.error);
            }
        } catch (error) {
            console.error(error);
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
                        <Form layout='vertical' onFinish={onSubmit}>
                            <Form.Item
                                label='Name'
                                htmlFor='name'
                                name="name"
                                className='d-block'
                                rules={[{ required: true, message: 'Name is required' }]}
                            >
                                <Input
                                    label='Name'
                                    htmlFor='name'
                                    name="name"
                                    className='d-block'
                                    rules={[{ required: true, message: 'Name is required' }]}
                                />
                            </Form.Item>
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
                                type='password'
                                htmlFor='password'
                                name="password"
                                className='d-block'
                                rules={[{ required: true, message: 'Password is required' }]}
                            >
                                <Input
                                    label='Password'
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
                                    Register
                                </Button>
                            </Form.Item>
                        </Form>
                        <div>
                            <p>
                                Already a user? <Link to="/login">Login Now</Link>
                            </p>
                        </div>
                    </section>
                </main>
            </header>
        </>
    )
}

export default Register