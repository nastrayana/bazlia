import React, { InputHTMLAttributes, HTMLAttributes, useState } from 'react';

import styles from './styles.module.scss';
import ImgLogo from '../../assets/images/logo.png';

export interface FooterProps extends HTMLAttributes<HTMLDivElement> {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
}

const Footer: React.FC<FooterProps> = props => {
  const { defaultValue, status, placeholder, iconName, onChange, message, ...rest } = props;
  const [value, setValue] = useState(defaultValue);
  const containerClassName = status ? [styles['input-container'], styles[status]].join(' ') : styles['input-container'];

  return (
    <div className={containerClassName + ' footer'}>
      <div className="float-right">
        Status : <strong className="text-success">connected</strong>
      </div>
      <div>
        <img src={ImgLogo} className={styles.logo} alt="" />
        {/*style="opacity: 0.5;width: 30px"*/}
        Baman Group
      </div>
    </div>
  );
};

Footer.defaultProps = {
  defaultValue: '',
};

export default Footer;
