import React, {InputHTMLAttributes, HTMLAttributes, useState, useEffect} from 'react';

import styles from './styles.module.scss';
import ImgLogo from '../../assets/images/logo.png';
import {Link, matchPath} from 'react-router-dom';
import ImgProfile from "../../assets/images/profile.png";
import {BamanContext} from "../../App";
import {MenuItemInterface, MenuModel} from "../../api/utils";
import {Convert, getDefaultLanguage} from "../../api/datalist";
import {logout} from "../../api";

export interface MenuProps extends HTMLAttributes<HTMLDivElement> {
  status?: 'success' | 'danger' | 'warning';
  iconName?: string;
  message?: string;
  menu: MenuItemInterface[]
}

const Menu: React.FC<MenuProps> = props => {
  const { defaultValue, status, placeholder, iconName, onChange, message, ...rest } = props;
  const [value, setValue] = useState(defaultValue);
  const containerClassName = status ? [styles['input-container'], styles[status]].join(' ') : styles['input-container'];

  const [menu, setMenu] = useState(props.menu);
  const [current, setCurrent] = useState(window.location.pathname);
  // const [menu,setMenu] = useState(props.menu);


  function handleMenu() {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const metismenu = require('metismenu/src/index');

    console.log('sfd');

    const elmnt = document.getElementById('side-menu');

    const sideMenu = new metismenu.default(elmnt);

    sideMenu.init();
  }

  useEffect(() => {
    handleMenu();
  }, [current]);
  return (

      <ul className="nav metismenu" id="side-menu">
        <li className="nav-header">
          <div className="dropdown profile-element">
            <img alt="image" className="rounded-circle" width="50" src={ImgProfile} />
            {/*fill:silver*/}

            <a data-toggle="dropdown" className="dropdown-toggle" href="#">
                    <span className="block m-t-xs font-bold">
                      <BamanContext.Consumer>{value=>
                          <>
                            <span className="mr-1">{value.user.firstName}</span>
                            <span className="mr-1">{value.user.lastName}</span>
                          </>
                      }
                      </BamanContext.Consumer>
                    </span>
              <span className="text-muted text-xs block">
                      <b className="caret"></b>
                    </span>
            </a>
            <ul className="dropdown-menu animated fadeInRight m-t-xs">
              <li>
                <a className="dropdown-item" href="">
                  Profile
                </a>
              </li>
              <li className="dropdown-divider"></li>
              <li>
                <a
                    className="dropdown-item"
                    href=""
                    // onClick={() => "event.preventDefault();document.getElementById('logout-form').submit();"}
                    onClick={() => logout()}
                >
                  Logout
                </a>
              </li>
            </ul>
          </div>

          <div className="logo-element">Baman</div>
        </li>
        {menu.map(item => (
            <li
                className={
                  matchPath(window.location.pathname, {
                    path: item.path,
                  })
                      ? 'active'
                      : ''
                }
                key={item.name}
            >
              <a href="#">
                <i className={'fa ' + item.icon} />

                <span className="nav-label">{item.title[getDefaultLanguage()]}</span>

                <span className="fa arrow" />
              </a>
              <ul className="nav nav-second-level">
                {item.items.map(submenu => (
                    <li
                        className={
                          matchPath(window.location.pathname, {
                            path: submenu.link,
                            exact: true,
                          })
                              ? 'active'
                              : ''
                        }
                        key={submenu.name}
                    >
                      {!submenu.static && (
                          <Link to={submenu.link} onClick={e => setCurrent(submenu.link)}>
                            <span className="nav-label">{submenu.title[getDefaultLanguage()]}</span>
                          </Link>
                      )}
                      {submenu.static && (
                          <a href={submenu.link}>
                            <span className="nav-label">{submenu.title[getDefaultLanguage()]}</span>
                          </a>
                      )}
                    </li>
                ))}
              </ul>
            </li>
        ))}

        <li className="nav-header">
          <div className="dropdown profile-element"></div>
        </li>
      </ul>
  );
};

Menu.defaultProps = {
  defaultValue: '',
};

export default Menu;
