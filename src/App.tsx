// import React from 'react';
import React, { Component, useState, useEffect, Fragment, useReducer } from 'react';
// import MetisMenu from 'metismenu/dist/modules/index';
import { BrowserRouter as Router, Switch, Route, Link, Redirect, matchPath, withRouter } from 'react-router-dom';

import Login from 'screens/Login';
import Users, { User } from 'screens/User';
// import Configs, {CategoryListPage, Config, CreateCategoryPage, CreateConfigPage} from 'screens/Configuration';
import { AttributeListPage, CreateAttributePage } from 'screens/Attribute';
import { AttributeSetListPage, CreateAttributeSetPage } from 'screens/AttributeSet';
import Footer from 'components/Common/footer';
import ImgProfile from 'assets/images/profile.png';
import ImgLogo from 'assets/images/logo.png';
import { CreateProductPage, ProductListPage } from './screens/Product/index';
import { CreateBrandPage, BrandListPage } from './screens/Brand/index';
import { CategoryListPage, CreateCategoryPage } from './screens/Category';
import { OrderListPage, CreateOrderPage } from './screens/Order';
import { createStore } from 'redux';
import { reducerAll } from './api/utils';
import { CreateJobsPage, JobsListPage } from './screens/Jobs';
import {CreateInventoryPage, InventoryListPage} from "./screens/Inventory";

const BamanApp ={
  redirect: 12,
};
export const BamanContext = React.createContext(
    BamanApp
);
// const store = createStore()
const App: React.FC = () => {
  const [user, setUser] = useState({
    firstName: 'Siavash',
    lastName: 'Salavati',
  });
  // Provier
  const [menu, setMenu] = useState([
    {
      name: 'dashboard',
      title: 'Dashboard',
      icon: 'fa-dashboard',
      path: '/dashboard/',
      static: true,
      items: [
        {
          name: 'dashboard',
          title: 'Dashboard',
          link: '/',
          static: true,
        },
      ],
    },
    {
      name: 'user',
      title: 'User',
      icon: 'fa-users',
      path: '/users/',
      static: true,
      items: [
        {
          name: 'user.list',
          title: 'User List',
          link: '/users',
          static: true,
        },
        {
          name: 'user.create',
          title: 'User Create',
          link: '/users/create',
          static: true,
        },
      ],
    },
    {
      name: 'configuration',
      title: 'Configurations',
      icon: 'fa-cog',
      path: '/configuration/',
      static: true,
      items: [
        {
          name: 'configuration.list',
          title: 'Configuration List',
          link: '/configuration',
          static: true,
        },
        {
          name: 'configuration.create',
          title: 'Create Configuration',
          link: '/configuration/create',
          static: true,
        },
      ],
    },
    {
      name: 'pim',
      title: 'Pim',
      icon: 'fa-folder',
      path: '/pim/',
      static: false,
      items: [
        {
          name: 'attribute.list',
          title: 'Attribute List',
          link: '/pim/attribute',
          static: false,
        },
        {
          name: 'catalog.attribute.create',
          title: 'Create Attribute',
          link: '/pim/attribute/create',
          static: false,
        },
        {
          name: 'catalog.attribute-list.list',
          title: 'Attribute Set List',
          link: '/pim/attribute-set',
          static: false,
        },
        {
          name: 'catalog.attribute-set.create',
          title: 'Create Attribute Set',
          link: '/pim/attribute-set/create',
          static: false,
        },
        {
          name: 'catalog.product.list',
          title: 'Product List',
          link: '/pim/product',
          static: false,
        },
        {
          name: 'catalog.product.create',
          title: 'Create Product',
          link: '/pim/product/create',
          static: false,
        },
        {
          name: 'catalog.brand.list',
          title: 'Brand List',
          link: '/pim/brand',
          static: false,
        },
        {
          name: 'catalog.brand.create',
          title: 'Create Brand',
          link: '/pim/brand/create',
          static: false,
        },
        {
          name: 'catalog.category.list',
          title: 'Category List',
          link: '/pim/category',
          static: false,
        },
        {
          name: 'catalog.category.create',
          title: 'Create Category',
          link: '/pim/category/create',
          static: false,
        },
        {
          name: 'catalog.csvImporter.list',
          title: 'Job List',
          link: '/pim/jobs',
          static: false,
        },
      ],
    },
    {
      name: 'inventory',
      title: 'Inventory',
      icon: 'fa-cubes',
      path: '/inventory/',
      static: false,
      items: [
        {
          name: 'inventory.source.list',
          title: 'Source List',
          link: '/pim/source',
          static: false,
        },
      ],
    },
    {
      name: 'orders',
      title: 'Orders',
      icon: 'fa-cubes',
      path: '/order/',
      static: false,
      items: [
        {
          name: 'order.list',
          title: 'Order List',
          link: '/pim/order',
          static: false,
        },
      ],
    },
  ]);

  const [current, setCurrent] = useState(window.location.pathname);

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
    <BamanContext.Provider value={BamanApp}>
      {/*{value.redirect}*/}
    <Router>
      <div id="wrapper">
        <nav className="navbar-default navbar-static-side" role="navigation">
          <div className="sidebar-collapse">
            <ul className="nav metismenu" id="side-menu">
              <li className="nav-header">
                <div className="dropdown profile-element">
                  <img alt="image" className="rounded-circle" width="50" src={ImgProfile} />
                  {/*fill:silver*/}

                  <a data-toggle="dropdown" className="dropdown-toggle" href="#">
                    <span className="block m-t-xs font-bold">
                      <span className="mr-1">{user.firstName}</span>
                      <span className="mr-1">{user.lastName}</span>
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
                        onClick={() => "event.preventDefault();document.getElementById('logout-form').submit();"}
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

                    <span className="nav-label">{item.title}</span>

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
                            <span className="nav-label">{submenu.title}</span>
                          </Link>
                        )}
                        {submenu.static && (
                          <a href={submenu.link}>
                            <span className="nav-label">{submenu.title}</span>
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
          </div>
        </nav>

        <div id="page-wrapper" className="gray-bg">
          <div className="row border-bottom">
            <nav className="navbar navbar-static-top" role="navigation">
              {/*style="margin-bottom: 0"*/}
              <div className="navbar-header">
                <a className="navbar-minimalize minimalize-styl-2 btn btn-primary " href="#">
                  <i className="fa fa-bars" />{' '}
                </a>
                <form role="search" className="navbar-form-custom" action="search_results.html">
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
                  <span className="m-r-sm text-muted welcome-message">Welcome to the Faza Backoffice</span>
                </li>
                {/*@include('components.header.messages')*/}
                {/*@include('components.header.alerts')*/}
                <li>
                  <a
                    href="user.logout"
                    onClick={
                      event => event.preventDefault()
                      // document.getElementById('logout-form').submit();
                    }
                  >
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
                <Route path="/pim/attribute-set/create">
                  <h2>New Attribute Set</h2>
                </Route>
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
                <Route path="/pim/attribute-set/:id">
                  <h2>Edit Attribute Set</h2>
                </Route>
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
                <Route path="/pim/attribute-set/">
                  <h2>Attribute Set List</h2>
                </Route>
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
                    <Route path="/pim/attribute-set">
                      <Link to="/pim/attribute-set">Attribute Set</Link>
                    </Route>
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
                          render={({ match: pathlessMatch }) => <span>Edit Item (#{pathlessMatch.params.id})</span>}
                        />
                      )}
                    />
                  </Switch>
                </li>
              </ol>
            </div>
          </div>
          <div className="wrapper wrapper-content animated fadeInUp flex-grow-1">
            <div id="app">
              <Switch>
                <Route exact path="/">
                  <Link to="/login">ورود</Link>
                </Route>
                <Route path="/login">
                  <Login />
                </Route>
                <Route path="/user/:id">
                  <User />
                </Route>
                <Route path="/user">
                  <Users />
                </Route>
                <Route path="/pim/category/create" component={CreateCategoryPage} />
                <Route path="/pim/category/:id" component={CreateCategoryPage} />
                <Route path="/pim/category" component={CategoryListPage} />
                <Route path="/pim/attribute/create" component={CreateAttributePage} />
                <Route path="/pim/attribute/:id/edit" component={CreateAttributePage} />
                <Route path="/pim/attribute/:id" component={CreateAttributePage} />
                <Route path="/pim/attribute-set/create" component={CreateAttributeSetPage} />
                <Route path="/pim/attribute-set/:id" component={CreateAttributeSetPage} />
                <Route path="/pim/attribute-set/:id/edit" component={CreateAttributeSetPage} />
                <Route path="/pim/attribute-set" component={AttributeSetListPage} />

                <Route path="/pim/product/create" component={CreateProductPage} />
                <Route path="/pim/product/:id" component={CreateProductPage} />
                <Route path="/pim/product" component={ProductListPage} />
                <Route path="/pim/attribute">
                  <AttributeListPage />
                </Route>

                  <Route path="/pim/source/create" component={CreateInventoryPage} />
                  <Route path="/pim/source/:id" component={CreateInventoryPage} />
                  <Route path="/pim/source" component={InventoryListPage} />
                <Route path="/pim/brand/create" component={CreateBrandPage} />
                <Route path="/pim/brand/:id" component={CreateBrandPage} />
                <Route path="/pim/brand">
                  <BrandListPage />
                </Route>

                <Route path="/pim/jobs/create" component={CreateJobsPage} />
                <Route path="/pim/jobs/:id" component={CreateJobsPage} />
                <Route path="/pim/jobs">
                  <JobsListPage />
                </Route>
              <Route path="/pim/order">
                  <OrderListPage />
              </Route>
              </Switch>
            </div>
          </div>
          <Footer></Footer>
        </div>
      </div>
    </Router>
      </BamanContext.Provider>
  );
};

export default App;
