import { getSuiteUser } from "@/lib/auth";
import { loadEconomy } from "@/lib/store";

export async function GET(request:Request){
  if(!process.env.BLOB_READ_WRITE_TOKEN)return Response.json({configured:false,viewerId:null,profile:null,demand:[],listings:[],marketRequests:[],deliveries:[],companies:[],jobs:[],applications:[],proposals:[],projects:[],services:[],serviceRequests:[]});
  const user=await getSuiteUser(new Headers(request.headers));const data=await loadEconomy(user?.id);
  return Response.json({configured:true,viewerId:user?.id??null,...data},{headers:{"Cache-Control":"private, no-store"}});
}
