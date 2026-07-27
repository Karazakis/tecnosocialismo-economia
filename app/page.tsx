import { headers } from "next/headers";
import { getSuiteUser } from "@/lib/auth";
import { portalFromHost } from "@/lib/catalog";
import { EconomyApp } from "./economia-app";

export const dynamic="force-dynamic";
export default async function Page(){const requestHeaders=await headers();const portal=portalFromHost(requestHeaders.get("host")??"");const user=await getSuiteUser(requestHeaders);return <EconomyApp portal={portal} user={user}/>}
