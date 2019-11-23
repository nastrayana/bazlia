import React from 'react';
import ReactDOM from 'react-dom';
// import './resources/styles/general.scss';
// import './resources/styles/bootstrap.scss';
import './styles/inspinia.scss';
import App from './App';
// import App from './resources/ts/App';
import * as serviceWorker from './serviceWorker';

declare global {
  interface Window {
    $: any;
    jQuery: any;
  }
}

window.$ = window.$ || {};
window.jQuery = window.jQuery || {};
// var jQuery = require('jquery');
try {
  window.$ = require('jquery');
  window.jQuery = require('jquery');
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const bootstrap = require('bootstrap');
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const inspinia = require('js/inspinia/inspinia');
} catch (e) {}

ReactDOM.render(<App />, document.getElementById('root'));

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
