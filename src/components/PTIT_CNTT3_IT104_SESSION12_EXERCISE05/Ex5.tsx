import React from 'react'

export default function Ex5() {
    function formatName(user: { firstName: string; lastName: string }): string {
        return `${user.firstName} ${user.lastName}`;
    }
    const user = {
        firstName: 'Nguyen Van',
        lastName: 'Doe'
    };
  return (
    <div>
        <h1>Ho va Ten : {formatName(user)}</h1>
    </div>
  )
}
