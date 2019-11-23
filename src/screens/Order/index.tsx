import React, { useState, useEffect } from 'react';

import axios from 'axios';

import 'styles/general.scss';

import CreateOrder from './Create';
import OrderList from './List';

export const CreateOrderPage = CreateOrder;

export const OrderListPage = OrderList;
