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
        },

        // unknown address: send visitors home instead of a blank page
        {
            path:"/:pathMatch(.*)*",
            redirect:"/"
        }

    ],

    scrollBehavior(to, from, savedPosition){

        if (savedPosition) return savedPosition

        // wait for the page transition before jumping to an anchor
        if (to.hash) {
            return new Promise((resolve) => {
                setTimeout(() => resolve({ el: to.hash, top: 110, behavior: "smooth" }), 600)
            })
        }

        return { top:0 }

    }

})

export default router