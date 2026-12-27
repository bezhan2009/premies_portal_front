import HeaderSearch from './HeaderSearch';
import React from 'react';
import ReactDOM from 'react-dom';
import * as jsxRuntime from 'react/jsx-runtime';
import {createScreens,loadServices} from '../generated/screens.js';
import DailyApplication from './DailyApplication';
import {watchSession} from './session';

// Start browser-only integrations exactly once per document, including on remount.
async function initialize(){
  watchSession();
  const {screens,initialize}=createScreens();
  const runtime=await loadServices(React,ReactDOM,jsxRuntime,HeaderSearch,screens);
  initialize(runtime.services);
  return {...screens,...runtime.routes};
}
let ready;
export default async function launch(){
  const screens=await (ready??=initialize());
  for(const [name,component] of Object.entries(screens)){
    if(component==null)throw new Error('Missing Daily component '+name);
  }
  return function DailyClient(){
    return <DailyApplication screens={screens}/>;
  };
}
