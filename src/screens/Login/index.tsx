import React from 'react';

import Input from 'components/Input';

import icon from 'assets/images/svg/mobile.svg';

export default function Login() {
  return (
    <div style={{ padding: 10 }}>
      <Input type="text" iconName={icon} placeholder="ایمیل" />
      <Input type="text" iconName={icon} placeholder="نام" status="success" message="آروم باش" />
      <Input type="text" iconName={icon} placeholder="شماره تلفن" status="danger" />
      <Input type="text" iconName={icon} placeholder="ایمیل" message="آرومتر آرومتر آرومتری آ" status="warning" />
    </div>
  );
}
