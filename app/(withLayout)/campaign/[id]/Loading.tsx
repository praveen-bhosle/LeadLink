import { Skeleton } from "@/components/ui/skeleton"

const Loading = () => {
  return (
    <div> 
        <div className="flex"> 
            <div className="bg-white flex justify-between"> 
                <div className="space-y-2"> 
                    <Skeleton className="h-2 w-[250px] rounded-sm" /> 
                    <Skeleton className="h-4 w-[200px] rounded-sm" />  
                </div>
                <div> 
                    <Skeleton className="rounded-full w-12 h-12" />  
                </div>  
            </div> 
            <div className="bg-white flex justify-between"> 
                <div className="space-y-2"> 
                    <Skeleton className="h-2 w-[250px]" /> 
                    <Skeleton className="h-4 w-[200px]" />  
                </div>
                <div> 
                    <Skeleton className="rounded-full w-12 h-12" />  
                </div>  
            </div> 
            <div className="bg-white flex justify-between"> 
                <div className="space-y-2"> 
                    <Skeleton className="h-2 w-[250px]" /> 
                    <Skeleton className="h-4 w-[200px]" />  
                </div>
                <div> 
                    <Skeleton className="rounded-full w-12 h-12" />  
                </div>  
            </div> 
            <div className="bg-white flex justify-between"> 
                <div className="space-y-2"> 
                    <Skeleton className="h-2 w-[250px]" /> 
                    <Skeleton className="h-4 w-[200px]" />  
                </div>
                <div> 
                    <Skeleton className="rounded-full w-12 h-12" />  
                </div>  
            </div> 
        </div> 
        <div className="bg-white"> 
            
        </div>
    </div>
  )
}

export default Loading