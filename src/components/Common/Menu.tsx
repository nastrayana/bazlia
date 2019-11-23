import React, { InputHTMLAttributes, HTMLAttributes, useState } from 'react';

import styles from './styles.module.scss';
import ImgLogo from '../../assets/images/logo.png';
import { Link } from 'react-router-dom';

export interface MenuProps extends HTMLAttributes<HTMLDivElement> {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
}

const Menu: React.FC<MenuProps> = props => {
  const { defaultValue, status, placeholder, iconName, onChange, message, ...rest } = props;
  const [value, setValue] = useState(defaultValue);
  const containerClassName = status ? [styles['input-container'], styles[status]].join(' ') : styles['input-container'];

  // const [menu,setMenu] = useState(props.menu);
  return (
    <></>
    // {menu.map(item=>
    //         <li className="">
    //             <a href="#">
    //                 <i className={"fa "+item.icon} />
    //
    //                 <span className="nav-label">{item.title}</span>
    //
    //                 <span className="fa arrow" />
    //             </a>
    //             <ul className="nav nav-second-level">
    //                 {item.items.map(submenu=>
    //                     <li className="">
    //
    //                         <Link to={submenu.link}><span className="nav-label">{submenu.title}</span></Link>
    //                     </li>
    //                 )}
    //             </ul>
    //         </li>
    //     )}
  );
};

Menu.defaultProps = {
  defaultValue: '',
};

export default Menu;
