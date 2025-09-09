import { Tabs, TabsList } from "@/components/ui/tabs"
import { TabsContent, TabsTrigger } from "@radix-ui/react-tabs"
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import Loading from "./Loading";

const fetchCampaign =  async (id:string) => { 
  const campaign = await fetch(`/api/campaign/id`).then(res=>res.json());
  return campaign ; 
}


const page = () => {
  const {id} = useParams() ;  
  const idString = id?.toString() ;
  const query = useQuery( {  queryKey : ['campaigns' ,idString] , queryFn : () =>  fetchCampaign(idString!)}) 


  return (
    <div className="p-4">  
    <div>Campaign Details</div> 
    <div>Manage and track your campaign performance </div>
    { 
    query.status === 'pending' ?  
    <div> 
      <Tabs defaultValue="account" className="w-[400px]">
            <TabsList>
                <TabsTrigger value="account">Overview</TabsTrigger>
                <TabsTrigger value="leads">Leads</TabsTrigger>
                <TabsTrigger value="sequence">Sequence</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <Loading/> 
        </Tabs>
    </div>   
    :
    <div className="p-2">
        <Tabs defaultValue="account" className="w-[400px]">
            <TabsList>
                <TabsTrigger value="account">Overview</TabsTrigger>
                <TabsTrigger value="leads">Leads</TabsTrigger>
                <TabsTrigger value="sequence">Sequence</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="overview"> x </TabsContent>
            <TabsContent value="leads">Settings</TabsContent>
            <TabsContent value="sequence">Settings</TabsContent>
            <TabsContent value="settings">Settings</TabsContent>
        </Tabs> 
    </div>
    }
    </div>
  )
}

export default page