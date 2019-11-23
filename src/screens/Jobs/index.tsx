import React, { useState, useEffect } from 'react';

import axios from 'axios';

import 'styles/general.scss';

import CreateJobs from './Create';
import JobsList from './List';

export const CreateJobsPage = CreateJobs;

export const JobsListPage = JobsList;
