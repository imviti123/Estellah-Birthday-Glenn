import React, {useLayoutEffect, useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {createRootRoute, createRoute, createRouter, RouterProvider, Outlet} from '@tanstack/react-router';
import markup from './experience.html?raw';
import './styles.css';
function BirthdayExperience(){
 const host = useRef(null);
 useLayoutEffect(()=>{
   if(document.getElementById('birthday-experience-runtime')) return;
   const script=document.createElement('script');
   script.id='birthday-experience-runtime';
   script.src=import.meta.env.BASE_URL+'experience.js';
   document.body.append(script);
 },[]);
 return <div ref={host} style={{display:'contents'}} dangerouslySetInnerHTML={{__html:markup}}/>;
}
const rootRoute=createRootRoute({component:Outlet});
const indexRoute=createRoute({getParentRoute:()=>rootRoute,path:'/',component:BirthdayExperience});
const router=createRouter({routeTree:rootRoute.addChildren([indexRoute]),basepath:import.meta.env.BASE_URL});
createRoot(document.getElementById('root')).render(<RouterProvider router={router}/>);
