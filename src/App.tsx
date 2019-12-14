// import React from 'react';
import React, {
  Component,
  useState,
  useEffect,
  Fragment,
  useReducer
} from "react";
// import MetisMenu from 'metismenu/dist/modules/index';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link,
  Redirect,
  matchPath,
  withRouter
} from "react-router-dom";

import Login from "screens/Login";
// import Configs, {CategoryListPage, Config, CreateCategoryPage, CreateConfigPage} from 'screens/Configuration';
import { AttributeListPage, CreateAttributePage } from "screens/Attribute";
import Footer from "components/Common/footer";
import ImgProfile from "assets/images/profile.png";
import ImgLogo from "assets/images/logo.png";
import { CreateProductPage, ProductListPage } from "./screens/Product/index";
import { CreateBrandPage, BrandListPage } from "./screens/Brand/index";
import { CategoryListPage, CreateCategoryPage } from "./screens/Category";
import { OrderListPage, CreateOrderPage } from "./screens/Order";
import { createStore } from "redux";
import { MenuModel, reducerAll } from "./api/utils";
import { CreateJobsPage, JobsListPage } from "./screens/Jobs";
import {
  CreateOperatorUserPage, CreateRolePage,
  CreateSellerUserPage,
  CreateUserPage,
  EditOperatorUserPage, EditRolePage,
  EditSellerUserPage,
  UserListPage,RoleListPage,
  // RoleListPage,
  UserOperatorListPage,
  UserSellerListPage
} from "./screens/User";
import { CreateInventoryPage, InventoryListPage } from "./screens/Inventory";
import { CouponTemplateListPage } from "./screens/Coupon";
import cookies from "js-cookie";
import Menu from "./components/Common/Menu";
import Header from "./components/Common/Header";
import { Convert } from "./api/datalist";
import instance, { getAccessToken, isAuthenticated } from "./api";
import { AxiosError } from "axios";
import api from "./api";

const BamanApp = {
  redirect: 12,
  user: {
    firstName: "Siavash",
    lastName: "Salavati"
  }
};
export const BamanContext = React.createContext(BamanApp);
// const store = createStore()
const App: React.FC = () => {
  // const [user, setUser] = useState({
  //   firstName: 'Siavash',
  //   lastName: 'Salavati',
  // });
  // Provier

  const [menu, setMenu] = useState(
    Convert.toArrayObject(MenuModel, [
      {
        name: "dashboard",
        title: "Dashboard",
        icon: "fa-dashboard",
        path: "/dashboard/",
        static: false,
        items: [
          {
            name: "dashboard",
            title: "Dashboard",
            link: "/",
            static: false
          }
        ]
      },
      {
        name: "user",
        title: "User",
        icon: "fa-users",
        path: "/user/",
        static: false,
        items: [
          // {
          //   name: 'user.list',
          //   title: 'User List',
          //   link: '/user',
          //   static: false,
          // },
          // {
          //   name: 'user.create',
          //   title: 'User Create',
          //   link: '/user/create',
          //   static: false,
          // },
          {
            name: "user.operator.list",
            title: "Operator List",
            link: "/user/operator",
            static: false
          },
          {
            name: "user.seller.list",
            title: "Seller List",
            link: "/user/seller",
            static: false
          },
          {
            name: "user.seller.create",
            title: "Create Seller",
            link: "/user/seller/create",
            static: false
          },
          {
            name: "user.role.list",
            title: "Role List",
            link: "/user/role",
            static: false
          },
          {
            name: "user.role.create",
            title: "Create Role",
            link: "/user/role/create",
            static: false
          }
        ]
      },
      {
        name: "configuration",
        title: "Configurations",
        icon: "fa-cog",
        path: "/configuration/",
        static: false,
        items: [
          {
            name: "configuration.list",
            title: "Configuration List",
            link: "/configuration",
            static: false
          },
          {
            name: "configuration.create",
            title: "Create Configuration",
            link: "/configuration/create",
            static: false
          }
        ]
      },
      {
        name: "coupon",
        title: "Coupon",
        icon: "fa-cog",
        path: "/coupon/",
        static: false,
        items: [
          {
            name: "coupon.template.list",
            title: "Coupon Template List",
            link: "/coupon/template",
            static: false
          },
          {
            name: "coupon.template.create",
            title: "Create Coupon Template",
            link: "/coupon/template/create",
            static: false
          }
        ]
      },
      {
        name: "pim",
        title: "Pim",
        icon: "fa-folder",
        path: "/pim/",
        static: false,
        items: [
          {
            name: "attribute.list",
            title: "Attribute List",
            link: "/pim/attribute",
            static: false
          },
          {
            name: "catalog.attribute.create",
            title: "Create Attribute",
            link: "/pim/attribute/create",
            static: false
          },
          {
            name: "catalog.brand.list",
            title: "Brand List",
            link: "/pim/brand",
            static: false
          },
          {
            name: "catalog.brand.create",
            title: "Create Brand",
            link: "/pim/brand/create",
            static: false
          },
          {
            name: "catalog.category.list",
            title: "Category List",
            link: "/pim/category",
            static: false
          },
          {
            name: "catalog.category.create",
            title: "Create Category",
            link: "/pim/category/create",
            static: false
          },
          {
            name: "catalog.product.list",
            title: "Product List",
            link: "/pim/product",
            static: false
          },
          {
            name: "catalog.product.create",
            title: "Create Product",
            link: "/pim/product/create",
            static: false
          },
          {
            name: "catalog.csvImporter.list",
            title: "Job List",
            link: "/pim/jobs",
            static: false
          }
        ]
      },
      {
        name: "inventory",
        title: "Inventory",
        icon: "fa-cubes",
        path: "/inventory/",
        static: false,
        items: [
          {
            name: "inventory.source.list",
            title: "Source List",
            link: "/pim/source",
            static: false
          }
        ]
      },
      {
        name: "orders",
        title: "Orders",
        icon: "fa-cubes",
        path: "/order/",
        static: false,
        items: [
          {
            name: "order.list",
            title: "Order List",
            link: "/pim/order",
            static: false
          }
        ]
      }
    ] as any)
  );

  if (
    !cookies.get("userCredentials") &&
    !cookies.get("userIdentifier") &&
    !cookies.get("guestIdentifier")
  ) {
    // cookies.set('guestIdentifier', randomString(10), { expires: 10000 });
    // alert('unauthorized')
  }

  // const { Component, pageProps } = this.props;

  const [authenticated, setAuthenticated] = useState(isAuthenticated());

  useEffect(() => {
    // instance.defaults = ApiHeader();
    // console.log(instance.defaults)
  }, [authenticated]);

  const login = (username: string, password: string) => {
    localStorage.clear();
    instance
      .request({
        method: "POST",
        url: process.env.REACT_APP_API_USER + "/login",
        data: {
          username,
          password
        }
      })
      .then(resp => {
        console.log(resp);
        const {
          content: { data }
        } = resp.data;
        cookies.set("userCredentials", data);
        setAuthenticated(isAuthenticated());
        document.body.classList.remove("gray-bg");
        if (isAuthenticated()) {
          let accessToken = getAccessToken();
          console.log(accessToken);
          api.defaults.headers["Authorization"] = `Bearer ${accessToken}`;
        }
      })
      .catch((err: AxiosError) => {
        console.log(err.request);
        throw err;
      });
  };

  return (
    <BamanContext.Provider value={BamanApp}>
      <Router>
        <Switch>
          {/*<Route path="/login">*/}
          {/*  <Login onLogin={login} />*/}
          {/*</Route>*/}
          {!authenticated && <Login onLogin={login} />}
          {authenticated && (
            <Fragment>
              <div id="wrapper">
                <nav
                  className="navbar-default navbar-static-side"
                  role="navigation"
                >
                  <div className="sidebar-collapse">
                    <Menu menu={menu} />
                  </div>
                </nav>

                <div id="page-wrapper" className="gray-bg">
                  <Header menu={menu} />

                  <div className="wrapper wrapper-content animated fadeInUp flex-grow-1">
                    <div id="app">
                      <Route
                        exact
                        path="/pim/category/create"
                        component={CreateCategoryPage}
                      />
                      <Route
                        exact
                        path="/pim/category/:id/edit"
                        component={CreateCategoryPage}
                      />
                      <Route
                        exact
                        path="/pim/category"
                        component={CategoryListPage}
                      />

                      <Route
                        path="/pim/attribute/create"
                        component={CreateAttributePage}
                      />
                      <Route
                        path="/pim/attribute/:id/edit"
                        component={CreateAttributePage}
                      />
                      <Route exact path="/pim/attribute">
                        <AttributeListPage />
                      </Route>

                      <Route
                        exact
                        path="/pim/product/create"
                        component={CreateProductPage}
                      />
                      <Route
                        exact
                        path="/pim/product/:id/edit"
                        component={CreateProductPage}
                      />
                      <Route
                        exact
                        path="/pim/product"
                        component={ProductListPage}
                      />

                      <Route
                        exact
                        path="/pim/source/create"
                        component={CreateInventoryPage}
                      />
                      <Route
                        exact
                        path="/pim/source/:id"
                        component={CreateInventoryPage}
                      />
                      <Route
                        exact
                        path="/pim/source"
                        component={InventoryListPage}
                      />
                      <Route
                        exact
                        path="/pim/brand/create"
                        component={CreateBrandPage}
                      />
                      <Route
                        exact
                        path="/pim/brand/:id/edit"
                        component={CreateBrandPage}
                      />
                      {/*<Route exact path="/pim/brand/:id" component={CreateBrandPage} />*/}
                      <Route exact path="/pim/brand">
                        <BrandListPage />
                      </Route>

                      <Route
                        exact
                        path="/pim/jobs/create"
                        component={CreateJobsPage}
                      />
                      <Route
                        exact
                        path="/pim/jobs/:id/edit"
                        component={CreateJobsPage}
                      />
                      <Route exact path="/pim/jobs">
                        <JobsListPage />
                      </Route>

                      {/*<Route exact path="/coupon/template/create" component={CreateJobsPage} />*/}
                      {/*<Route exact path="/pim/jobs/:id" component={CreateJobsPage} />*/}
                      <Route exact path="/coupon/template">
                        <CouponTemplateListPage />
                      </Route>

                      <Route exact path="/user">
                        <UserListPage />
                      </Route>
                      <Route path="/user/create" component={CreateUserPage} />
                      <Route path="/user/:id/edit" component={CreateUserPage} />

                      <Route exact path="/user/seller">
                        <UserSellerListPage />
                      </Route>
                      <Route
                        path="/user/seller/create"
                        component={CreateSellerUserPage}
                      />
                      <Route
                        path="/user/seller/:id/edit"
                        component={EditSellerUserPage}
                      />


                      <Route exact path="/user/role">
                        <RoleListPage />
                      </Route>
                      <Route
                        path="/user/role/create"
                        component={CreateRolePage}
                      />
                      <Route
                        path="/user/role/:id/edit"
                        component={EditRolePage}
                      />

                      <Route exact path="/user/operator">
                        <UserOperatorListPage />
                      </Route>
                      <Route
                        path="/user/operator/create"
                        component={CreateOperatorUserPage}
                      />
                      <Route
                        path="/user/operator/:id/edit"
                        component={EditOperatorUserPage}
                      />

                      <Route exact path="/pim/order">
                        <OrderListPage />
                      </Route>
                    </div>
                  </div>
                  <Footer></Footer>
                </div>
              </div>
            </Fragment>
          )}
        </Switch>
      </Router>
    </BamanContext.Provider>
  );
};

export default App;
