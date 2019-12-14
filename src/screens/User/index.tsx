import React, { useState, useEffect } from "react";

import axios from "axios";
import Input from "components/Input";

import icon from "assets/images/svg/mobile.svg";

import "styles/general.scss";

import { BootstrapTable, TableHeaderColumn } from "react-bootstrap-table";
import { Link } from "react-router-dom";
import { array } from "prop-types";
import UserList from "./List";
import CreateUser from "./Create";
import UserSellerList from "./SellerList";
import CreateSellerUser from "./SellerCreate";
import EditSellerUser from "./SellerEdit";
import UserOperatorList from "./OperatorList";
import RoleList from "./RoleList";
import CreateRole from "./CreateRole";

export const CreateUserPage = CreateUser;
export const UserListPage = UserList;
export const EditSellerUserPage = EditSellerUser;
export const CreateSellerUserPage = CreateSellerUser;
export const UserSellerListPage = UserSellerList;

export const EditOperatorUserPage = EditSellerUser;
export const CreateOperatorUserPage = CreateSellerUser;
export const UserOperatorListPage = UserOperatorList;

export const EditRolePage = CreateRole;
export const CreateRolePage = CreateRole;
export const RoleListPage = RoleList;
