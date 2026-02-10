import { Routes } from '@angular/router';
import { About } from './page/about/about';
import { Home } from './page/home/home';
import { ContactInfo } from './page/contact-info/contact-info';
import { Serializer } from '@angular/compiler';
import { Service } from './page/service/service';

export const routes: Routes = [
    {
        path:"about",
        component:About
    },
    {
        path:"home",
        component:Home
    },
    {
        path:"contact-info",
        component:ContactInfo
    },
    {
        path:"service",
        component:Service
    }
];
