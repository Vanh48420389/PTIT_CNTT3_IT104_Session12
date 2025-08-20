import React from 'react'

export default function Ex3() {
    const userInfo = {
    name: "Nguyen Van A",
    gender : "Nam",
    birthday: "01/01/2000",
    email: "a@gmail.com",
    address: "123 Street, City",
  };
  return (
    
    <div>
      <h1>Thong tin ca nhan</h1>
      <ul>
        <li>Tên: {userInfo.name}</li>
        <li>Giới Tính : {userInfo.gender}</li>
        <li>Ngày sinh: {userInfo.birthday}</li>
        <li>Email: {userInfo.email}</li>
        <li>Địa chỉ: {userInfo.address}</li> 
      </ul>
    </div>
  )
}
