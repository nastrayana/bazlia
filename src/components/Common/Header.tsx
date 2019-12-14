import React, {
  InputHTMLAttributes,
  HTMLAttributes,
  useState,
  useEffect
} from "react";

import styles from "./styles.module.scss";
import ImgLogo from "../../assets/images/logo.png";
import { Link, matchPath, Route, Switch } from "react-router-dom";
import ImgProfile from "../../assets/images/profile.png";
import { BamanContext } from "../../App";
import { MultiLingualText } from "../../api/datalist";
import { MenuItemInterface } from "../../api/utils";
import { logout } from "../../api";

export interface MenuProps extends HTMLAttributes<HTMLDivElement> {
  status?: "success" | "danger" | "warning";
  iconName?: string;
  message?: string;
  menu: MenuItemInterface[];
}

const Header: React.FC<MenuProps> = props => {
  const {
    defaultValue,
    status,
    placeholder,
    iconName,
    onChange,
    message,
    ...rest
  } = props;
  const [value, setValue] = useState(defaultValue);
  const containerClassName = status
    ? [styles["input-container"], styles[status]].join(" ")
    : styles["input-container"];

  const [current, setCurrent] = useState(window.location.pathname);

  function handleMenu() {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const metismenu = require("metismenu/src/index");

    console.log("sfd");

    const elmnt = document.getElementById("side-menu");

    const sideMenu = new metismenu.default(elmnt);

    sideMenu.init();
  }

  useEffect(() => {
    handleMenu();
  }, [current]);
  return (
    <>
      <div className="row border-bottom">
        <nav className="navbar navbar-static-top" role="navigation">
          {/*style="margin-bottom: 0"*/}
          <div className="navbar-header">
            <a
              className="navbar-minimalize minimalize-styl-2 btn btn-primary "
              href="#"
            >
              <i className="fa fa-bars" />{" "}
            </a>
            <form
              role="search"
              className="navbar-form-custom"
              action="search_results.html"
            >
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Search for something..."
                  className="form-control"
                  name="top-search"
                  id="top-search"
                />
              </div>
            </form>
          </div>
          <ul className="nav navbar-top-links navbar-right">
            <li>
              <span className="m-r-sm text-muted welcome-message">
                Welcome to the Faza Backoffice
              </span>
            </li>
            {/*@include('components.header.messages')*/}
            {/*@include('components.header.alerts')*/}
            <li>
              <a href="" onClick={() => logout()}>
                <i className="fa fa-sign-out"></i> Logout
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="row wrapper border-bottom white-bg page-heading">
        <div className="col-sm-4">
          <Switch>
            {/*New*/}
            <Route path="/pim/attribute/create">
              <h2>New Attribute</h2>
            </Route>
            <Route path="/pim/product/create">
              <h2>New Product</h2>
            </Route>
            <Route path="/pim/brand/create">
              <h2>New Brand</h2>
            </Route>
            <Route path="/pim/category/create">
              <h2>New Category</h2>
            </Route>

            {/*Edit*/}
            <Route path="/pim/attribute/:id">
              <h2>Edit Attribute</h2>
            </Route>
            <Route path="/pim/product/:id">
              <h2>Edit Product</h2>
            </Route>
            <Route path="/pim/brand/:id">
              <h2>Edit Brand</h2>
            </Route>
            <Route path="/pim/category/:id">
              <h2>Edit Category</h2>
            </Route>

            {/*List*/}
            <Route path="/pim/attribute/">
              <h2>Attribute List</h2>
            </Route>
            <Route path="/pim/product/">
              <h2>Product List</h2>
            </Route>
            <Route path="/pim/brand/">
              <h2>Brand List</h2>
            </Route>
            <Route path="/pim/category/">
              <h2>Category List</h2>
            </Route>
            <Route path="/pim/jobs/">
              <h2>Job List</h2>
            </Route>
          </Switch>

          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Switch>
                <Route path="/pim/attribute">
                  <Link to="/pim/attribute">Attribute</Link>
                </Route>
                <Route path="/pim/product">
                  <Link to="/pim/product">Product</Link>
                </Route>
                <Route path="/pim/brand">
                  <Link to="/pim/product">Brand</Link>
                </Route>
                <Route path="/pim/category">
                  <Link to="/pim/product">Category</Link>
                </Route>
                <Route path="/pim/jobs">
                  <Link to="/pim/jobs">Jobs</Link>
                </Route>
              </Switch>
            </li>
            <li className="breadcrumb-item active">
              <Switch>
                <Route path="/pim/*/create">New Item</Route>
                <Route
                  path="/pim/*/:id"
                  children={({ match }) => (
                    <Route
                      render={({ match: pathlessMatch }) => (
                        <span>Edit Item (#{pathlessMatch.params.id})</span>
                      )}
                    />
                  )}
                />
              </Switch>
            </li>
          </ol>
        </div>
      </div>
    </>
  );
};

Header.defaultProps = {
  defaultValue: ""
};

export default Header;
