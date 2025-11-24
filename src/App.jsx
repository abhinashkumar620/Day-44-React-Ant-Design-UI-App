import React, { useState } from 'react'
import '@ant-design/v5-patch-for-react-19';
import { Button, Card, Divider, Drawer, Dropdown, Form, Input, Modal, Skeleton, Spin } from 'antd';
import { DeleteFilled, EditFilled, LoginOutlined, MoreOutlined } from '@ant-design/icons'
import FormItem from 'antd/es/form/FormItem';
import { FaHome, FaUser, FaEnvelope, FaCog, FaInfoCircle } from 'react-icons/fa';


const App = () => {

  const [open, setOpen] = useState(false)
  const [drawer, setDrawer] = useState(false)

  return (
    <>
      <div className='bg-gray-600 min-h-screen py-5'>
        <div className='w-9/12 mx-auto p-10 bg-gray-300  rounded-xl'>
          <h2 className='font-bold text-2xl text-center underline'>Ant Design </h2>

          <div className='flex justify-between items-center'>
            <div>
              <h1 className='text-xl font-bold'>Ant design Button</h1>
              <div className='flex items-center gap-8 mt-4'>
                <Button size='large' type='primary' className='!bg-green-500' icon={<LoginOutlined />} iconPosition='end'>Register now</Button>

              </div>

            </div>
            <div className='flex justify-center items-center flex-col'>
              <h1 className='text-xl font-bold '>Ant design Loader</h1>
              <div className='flex items-center gap-8 mt-4'>
                <Spin size='large' />

              </div>


            </div>

          </div>
          

          <h1 className='text-xl font-bold mt-4'>Ant design Skeleton</h1>
          <div className='flex items-center gap-8 mt-4 border-2 p-5 rounded border-black '>
            <Skeleton active />

          </div>

          <div className='flex justify-between items-center gap-3 '>

            <div className='flex justify-center items-center flex-col'>
              <h1 className='text-xl font-bold mt-4'>Ant design Model</h1>
              <div className='flex items-center gap-8 mt-4'>
                <Button type='primary' danger onClick={() => setOpen(true)}>Model</Button>

              </div>

            </div>
            <div className='flex justify-center items-center flex-col'>
              <h1 className='text-xl font-bold mt-4'>Ant design Drawer</h1>
              <div className='flex items-center gap-8 mt-4'>
                <Button type='primary' className='!bg-slate-500' onClick={() => setDrawer(true)}>Drawer</Button>

              </div>

            </div>


          </div>
          <h1 className='text-xl font-bold mt-4'>Ant design Card</h1>
          <div className='grid grid-cols-4 items-center gap-4 mt-4'>
            {
              Array(8).fill(0).map((item, index) => (
                <Card key={index} className='shadow-lg' title={`card ${index}`} extra={<MoreOutlined />} actions={[<EditFilled key='edit' className='!text-green-500' />, <DeleteFilled key='delete' className='!text-red-500'/>]} >
                 <Card.Meta title='Abhi' description='Hi I am Front-end Devloper'>

                 </Card.Meta>
                </Card>

              ))
            }

          </div>

        </div>
      </div>
      <Modal open={open} className='p-2' title="Register now" onCancel={() => setOpen(false)} onOk={() => setOpen(false)} >
        <Divider />
        <Form layout='vertical'>
          <FormItem label='name' required >
            <Input placeholder='Enter a name' ></Input>

          </FormItem>
          <FormItem label='Phone No.' required >
            <Input placeholder='Enter Phone No.' ></Input>

          </FormItem>
          <FormItem >
            <Button type='primary'>Submit</Button>

          </FormItem>
        </Form>

      </Modal>
      <Drawer open={drawer} onClose={() => setDrawer(false)}  >
        <div className='flex gap-3'>
          <FaHome className='text-xl text-blue-600 mt-3 ' />
          <span className='mt-3'>Home</span>
        </div>

        <div className='flex gap-3'>
          <FaUser className='text-xl text-blue-600 mt-3 ' />
          <span className='mt-3'>Profile</span>
        </div>

        <div className='flex gap-3'>
          <FaEnvelope className='text-xl text-blue-600 mt-3 ' />
          <span className='mt-3'>Messages</span>
        </div>

        <div className='flex gap-3'>
          <FaCog className='text-xl text-blue-600 mt-3 ' />
          <span className='mt-3'>Settings</span>
        </div>

        <div className='flex gap-3'>
          <FaInfoCircle className='text-xl text-blue-600 mt-3 ' />
          <span className='mt-3'>About</span>
        </div>
        <h3 className='mt-5  text-xl font-bold'>Title</h3>
        <p >Lorem ipsum dolor, sit amet consectetur adipisicing elit. Necessitatibus sapiente fuga eos ex ratione quod aperiam, modi nisi ducimus illum. Architecto, eos enim? Adipisci doloremque consequatur veniam nisi voluptatem voluptates.</p>

      </Drawer>


    </>
  )
}

export default App
