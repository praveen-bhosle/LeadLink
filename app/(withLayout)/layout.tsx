"use client"

import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import Header from "../../components/header";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient() ; 

export default function RootLayout({children}: Readonly<{children: React.ReactNode;}>) {
  return (
    <QueryClientProvider client={queryClient}>
      <SidebarProvider>
        <AppSidebar/>
        <SidebarInset className="bg-[#FAFAFA]">
          <Header/> 
          {children}
        </SidebarInset>
      </SidebarProvider>
    </QueryClientProvider>
  );
}