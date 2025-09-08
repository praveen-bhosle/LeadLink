"use client"

import * as React from "react"

import { SearchForm } from "@/components/search-form"
import { VersionSwitcher } from "@/components/version-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  versions: ['Personal' , 'Official'],
  navMain: [
    {
      title: "Overview",
      url: "#",
      items: [
        {  
          id : 1 ,
          title: "Dashboard",
          url: "/dashboard",
        },
        { 
          id : 2 , 
          title: "Leads",
          url: "/leads",
        },
        {
          id : 3 ,
          title: "Campaign",
          url: "/campaign",
        },
        {
          id : 4 ,
          title : "Messages" , 
          url: "#"
        },
        {
          id : 5 ,
          title : "Linkedin Accounts" , 
          url : "#"
        }
      ],
    },
    {
      title: "Settings",
      url: "#",
      items: [
        {
          id : 6 ,
          title: "Settings and Billing",
          url: "#",
        }
      ],
    },
    {
      title: "Admin Panel",
      url: "#",
      items: [
        {
          id : 7 ,
          title: "Activity logs",
          url: "#",
        },
        {
          id : 8 , 
          title: "User logs",
          url: "#",
        },
      ],
    },
  ] 
}



export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  
  const [current ,setCurrent ] = React.useState(1) ; 

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <div className="text-xl font-bold">LinkLead</div>
        <VersionSwitcher
          versions={data.versions}
          defaultVersion={data.versions[0]}
        />
      </SidebarHeader>
      <SidebarContent>
        {/* We create a SidebarGroup for each parent. */}
        {data.navMain.map((item) => (
          <SidebarGroup key={item.title}>
            <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {item.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={ current === item.id  }>
                      <a href={item.url} onClick={ () => {setCurrent(item.id)}}>{item.title}</a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
