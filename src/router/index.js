import { createRouter, createWebHistory } from "vue-router"

import HomeView from "@/views/HomeView.vue"
import EducationView from "@/views/EducationView.vue"
import ExperienceView from "@/views/ExperienceView.vue"
import OrganizationView from "@/views/OrganizationView.vue"
import SkillsView from "@/views/SkillsView.vue"
import ProjectsView from "@/views/ProjectsView.vue"
import CertificationView from "@/views/CertificationView.vue"
import ContactView from "@/views/ContactView.vue"

const router = createRouter({

    history:createWebHistory(),

    routes:[

        {
            path:"/",
            name:"home",
            component:HomeView
        },

        {
            path:"/education",
            name:"education",
            component:EducationView
        },

        {
            path:"/experience",
            name:"experience",
            component:ExperienceView
        },

        {
            path:"/organization",
            name:"organization",
            component:OrganizationView
        },

        {
            path:"/skills",
            name:"skills",
            component:SkillsView
        },

        {
            path:"/projects",
            name:"projects",
            component:ProjectsView
        },

        {
            path:"/certifications",
            name:"certifications",
            component:CertificationView
        },

        {
            path:"/contact",
            name:"contact",
            component:ContactView
        }

    ],

    scrollBehavior(){

        return{

            top:0,

            behavior:"smooth"

        }

    }

})

export default router