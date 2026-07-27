import { get, list, put } from "@vercel/blob";
import type { Company, DeliveryTask, DemandEntry, EconomicProfile, GovernanceProposal, Job, JobApplication, Listing, MarketRequest, Project, ServiceOffer, ServiceRequest } from "./model";

const P={profile:"economia/profiles/",listing:"economia/listings/",request:"economia/market-requests/",delivery:"economia/deliveries/",company:"economia/companies/",job:"economia/jobs/",application:"economia/applications/",proposal:"economia/proposals/",project:"economia/projects/",service:"economia/services/",serviceRequest:"economia/service-requests/"};

export async function getProfile(id:string){return readJson<EconomicProfile>(`${P.profile}${safeKey(id)}.json`)}
export async function saveProfile(profile:EconomicProfile){return writeJson(`${P.profile}${safeKey(profile.id)}.json`,profile,true)}
export async function listProfiles(){return listRecords<EconomicProfile>(P.profile)}
export async function demandRegistry():Promise<DemandEntry[]>{const profiles=await listProfiles();const map=new Map<string,{votes:number;goods:Set<string>}>();for(const profile of profiles){for(const category of new Set(profile.requestedCategories)){const current=map.get(category)??{votes:0,goods:new Set<string>()};current.votes+=1;for(const good of profile.requestedGoods)current.goods.add(good);map.set(category,current)}}return [...map.entries()].map(([category,value])=>({category,votes:value.votes,goods:[...value.goods].slice(0,20)})).sort((a,b)=>b.votes-a.votes)}

export async function loadEconomy(userId?:string){const [profiles,listings,requests,deliveries,companies,jobs,applications,proposals,projects,services,serviceRequests]=await Promise.all([listProfiles(),listRecords<Listing>(P.listing),listRecords<MarketRequest>(P.request),listRecords<DeliveryTask>(P.delivery),listRecords<Company>(P.company),listRecords<Job>(P.job),listRecords<JobApplication>(P.application),listRecords<GovernanceProposal>(P.proposal),listRecords<Project>(P.project),listRecords<ServiceOffer>(P.service),listRecords<ServiceRequest>(P.serviceRequest)]);return{profile:userId?profiles.find(item=>item.id===userId)??null:null,demand:await demandRegistry(),listings:sortNewest(listings),marketRequests:userId?sortNewest(requests.filter(item=>item.requesterId===userId||item.ownerId===userId)):[],deliveries:sortNewest(deliveries),companies:sortNewest(companies),jobs:sortNewest(jobs),applications:userId?sortNewest(applications.filter(item=>item.applicantId===userId)):[],proposals:sortNewest(proposals),projects:sortNewest(projects),services:sortNewest(services),serviceRequests:userId?sortNewest(serviceRequests.filter(item=>item.requesterId===userId)):[]}}

export async function saveListing(value:Listing){await writeJson(`${P.listing}${value.id}.json`,value,false);return value}
export async function requestListing(listing:Listing,input:{userId:string;userName:string;message:string}){const now=new Date().toISOString();const request:MarketRequest={id:crypto.randomUUID(),listingId:listing.id,listingTitle:listing.title,requesterId:input.userId,requesterName:input.userName,ownerId:listing.ownerId,mode:listing.mode,message:input.message,status:"inviata",createdAt:now};const delivery:DeliveryTask={id:crypto.randomUUID(),requestId:request.id,listingTitle:listing.title,fromUserId:listing.ownerId,toUserId:input.userId,city:listing.city,status:"da-assegnare",createdAt:now};await Promise.all([writeJson(`${P.request}${request.id}.json`,request,false),writeJson(`${P.delivery}${delivery.id}.json`,delivery,false),writeJson(`${P.listing}${listing.id}.json`,{...listing,status:"riservato"},true)]);return{request,delivery}}
export async function claimDelivery(id:string,userId:string,userName:string){const current=await readRecord<DeliveryTask>(P.delivery,id);if(!current)return null;if(current.status!=="da-assegnare")return current;const updated={...current,status:"assegnata" as const,workerId:userId,workerName:userName};await writeJson(`${P.delivery}${id}.json`,updated,true);return updated}

export async function saveCompany(value:Company){await writeJson(`${P.company}${value.id}.json`,value,false);return value}
export async function saveJob(value:Job){await writeJson(`${P.job}${value.id}.json`,value,false);return value}
export async function saveApplication(value:JobApplication){await writeJson(`${P.application}${value.id}.json`,value,false);return value}
export async function saveProposal(value:GovernanceProposal){await writeJson(`${P.proposal}${value.id}.json`,value,false);return value}
export async function voteProposal(id:string,userId:string,vote:"yes"|"no"){const current=await readRecord<GovernanceProposal>(P.proposal,id);if(!current)return null;const yes=current.yes.filter(item=>item!==userId),no=current.no.filter(item=>item!==userId);(vote==="yes"?yes:no).push(userId);const status=yes.length+no.length>=3?(yes.length>no.length?"approvata":"respinta"):"aperta";const updated:{status:"aperta"|"approvata"|"respinta"}={status};const record={...current,yes,no,...updated};await writeJson(`${P.proposal}${id}.json`,record,true);return record}
export async function saveProject(value:Project){await writeJson(`${P.project}${value.id}.json`,value,false);return value}
export async function supportProject(id:string,userId:string){const current=await readRecord<Project>(P.project,id);if(!current)return null;const supporters=current.supporters.includes(userId)?current.supporters:[...current.supporters,userId];const status=supporters.length>=3&&current.status==="bozza"?"voto-sociale":current.status;const updated={...current,supporters,status};await writeJson(`${P.project}${id}.json`,updated,true);return updated}
export async function saveService(value:ServiceOffer){await writeJson(`${P.service}${value.id}.json`,value,false);return value}
export async function saveServiceRequest(value:ServiceRequest){await writeJson(`${P.serviceRequest}${value.id}.json`,value,false);return value}

export async function findListing(id:string){return readRecord<Listing>(P.listing,id)}
export async function findJob(id:string){return readRecord<Job>(P.job,id)}
export async function findCompany(id:string){return readRecord<Company>(P.company,id)}
export async function findService(id:string){return readRecord<ServiceOffer>(P.service,id)}

async function listRecords<T>(prefix:string){const result=await list({prefix,limit:1000});const records=await Promise.all(result.blobs.map(blob=>readJson<T>(blob.url)));return records.flatMap(item=>item===null?[]:[item])}
async function readRecord<T>(prefix:string,id:string){return validId(id)?readJson<T>(`${prefix}${id}.json`):null}
async function writeJson(pathname:string,value:unknown,allowOverwrite:boolean){await put(pathname,JSON.stringify(value),{access:"private",addRandomSuffix:false,allowOverwrite,contentType:"application/json; charset=utf-8",cacheControlMaxAge:0});return value}
async function readJson<T>(urlOrPathname:string):Promise<T|null>{try{const result=await get(urlOrPathname,{access:"private",useCache:false});if(!result||result.statusCode!==200)return null;return JSON.parse(await new Response(result.stream).text()) as T}catch{return null}}
function sortNewest<T extends {createdAt:string}>(records:T[]){return records.sort((a,b)=>b.createdAt.localeCompare(a.createdAt)).slice(0,500)}
function safeKey(value:string){return value.replace(/[^a-zA-Z0-9_-]/g,"_").slice(0,180)}
function validId(value:string){return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)}
