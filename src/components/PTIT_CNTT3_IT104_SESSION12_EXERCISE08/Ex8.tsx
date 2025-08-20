import React from "react";
import styles from "./Ex8.module.css";

type User = {
  name: string;
  birth: string;
  gender: string;
  address: string;
};

const TableHeader = () => (
  <thead>
    <tr>
      <th className={styles.th}>STT</th>
      <th className={styles.th}>Họ và tên</th>
      <th className={styles.th}>Ngày sinh</th>
      <th className={styles.th}>Giới tính</th>
      <th className={styles.th}>Địa chỉ</th>
      <th className={styles.thCenter}>Hành động</th>
    </tr>
  </thead>
);

const TableRow = ({ index, user }: { index: number; user: User }) => (
  <tr>
    <td className={styles.td}>{index + 1}</td>
    <td className={styles.td}>{user.name}</td>
    <td className={styles.td}>{user.birth}</td>
    <td className={styles.td}>{user.gender}</td>
    <td className={styles.td}>{user.address}</td>
    <td className={styles.tdCenter}>
      <button className={styles.btnEdit}>Sửa</button>
      <button className={styles.btnDelete}>Xóa</button>
    </td>
  </tr>
);

export default function Ex8() {
  const users: User[] = [
    { name: "Malcolm Lockyer", birth: "21/03/1961", gender: "Nam", address: "New York" },
    { name: "Maria", birth: "11/02/1990", gender: "Nữ", address: "London" },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <table className={styles.table}>
          <TableHeader />
          <tbody>
            {users.map((u, i) => (
              <TableRow key={i} index={i} user={u} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
