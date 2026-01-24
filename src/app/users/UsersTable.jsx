'use client'
import { Button, Table } from 'antd';
import React, { useState } from 'react'
import { createUser, deleteUser, updataUser } from '../lib/serverActions';
import Modal from 'antd/es/modal/Modal';

export default function UsersTable({ data }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [userInfo, setUserInfo] = useState({})

  function editUser(user) {
    setUserInfo(user)
    setIsModalOpen(true)
  }

  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  function handleSubmit(e){
    e.preventDefault()
    updataUser(userInfo)
    setIsModalOpen(false)
  }

  const columns = [
    {
      title: 'id',
      dataIndex: 'id',
      defaultSortOrder: 'descend',
      sorter: (a, b) => a.id - b.id
    },
    {
      title: 'Email',
      dataIndex: 'email',
    },
    {
      title: 'UserName',
      dataIndex: 'userName',
      sorter: (a, b) => a.userName.localeCompare(b.userName),
    },
    {
      title: 'Age',
      dataIndex: 'age',
      sorter: (a, b) => a.age - b.age,
    },
    {
      title: 'Actions',
      render: (_, render) => (
        <div className='flex gap-x-3'>
          <Button onClick={() => editUser(render)} color='pink' variant='solid'>Edit</Button>
          <Button onClick={() => deleteUser(render.id)} color='purple' variant='solid'>Delete</Button>
        </div>
      )
    }
  ];

  //   const data = [
  //     {
  //       key: '1',
  //       name: 'John Brown',
  //       age: 32,
  //       address: 'New York No. 1 Lake Park',
  //     },
  //     {
  //       key: '2',
  //       name: 'Jim Green',
  //       age: 42,
  //       address: 'London No. 1 Lake Park',
  //     },
  //     {
  //       key: '3',
  //       name: 'Joe Black',
  //       age: 32,
  //       address: 'Sydney No. 1 Lake Park',
  //     },
  //     {
  //       key: '4',
  //       name: 'Jim Red',
  //       age: 32,
  //       address: 'London No. 2 Lake Park',
  //     },
  //   ];
  const onChange = (pagination, filters, sorter, extra) => {
    console.log('params', pagination, filters, sorter, extra);
  };
  return (
    <div>
      <form action={createUser} className='flex gap-3 mx-3 my-8'>
        <input name='email' type="text" placeholder='Email' />
        <input name='username' type="text" placeholder='UserName' />
        <input name='age' type="text" placeholder='Age' />
        <input name='password' type="text" placeholder='Password' />
        <Button htmlType='submit' color='cyan' variant='solid'>Create User</Button>
      </form>
      <Table className='m-3'
        columns={columns}
        dataSource={data}
        onChange={onChange}
        showSorterTooltip={{ target: 'sorter-icon' }}
      />
      <Modal
        title='Edit user'
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}>
        <form onSubmit={(e)=> handleSubmit(e)} className='flex flex-col gap-3'>
          <input value={userInfo.email} onInput={(e) => setUserInfo({ ...userInfo, email: e.target.value })} name='email' type="text" placeholder='Email' />
          <input value={userInfo.userName} onInput={(e) => setUserInfo({ ...userInfo, userName: e.target.value })} name='username' type="text" placeholder='UserName' />
          <input value={userInfo.age} onInput={(e) => setUserInfo({ ...userInfo, age: e.target.value })} name='age' type="text" placeholder='Age' />
          <input value={userInfo.password} onInput={(e) => setUserInfo({ ...userInfo, password: e.target.value })} name='password' type="text" placeholder='Password' />
          <Button htmlType='submit' color='cyan' variant='solid'>Save user</Button>
        </form>
      </Modal>
    </div>
  )
}
