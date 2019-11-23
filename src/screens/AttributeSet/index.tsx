import React, { useState, useEffect } from 'react';

import axios from 'axios';
import Input from 'components/Input';

import icon from 'assets/images/svg/mobile.svg';

import 'styles/general.scss';

import { BootstrapTable, TableHeaderColumn } from 'react-bootstrap-table';
import { Link } from 'react-router-dom';
import { array } from 'prop-types';
import CreateConfig from './Create';
import CreateAttributeSet from './Create';
import AttributeSetList from './List';

export const CreateAttributeSetPage = CreateAttributeSet;
export const AttributeSetListPage = AttributeSetList;
