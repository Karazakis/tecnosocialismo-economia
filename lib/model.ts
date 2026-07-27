export type Portal="market"|"lavoro"|"azienda"|"progetti"|"servizi";
export type MarketMode="dono"|"scambio"|"vendita";
export type CompanyModel="capitalista"|"tecnosocialista";
export type GovernanceStructure="orizzontale"|"delega"|"custom";
export type ProposalType="regolamento"|"obiettivo"|"valutazione"|"struttura";
export type ServiceMode="in-luogo"|"online"|"ibrido";

export type EconomicProfile={id:string;name:string;requestedCategories:string[];requestedGoods:string[];skills:string[];workAreas:string[];createdAt:string;updatedAt:string};
export type DemandEntry={category:string;votes:number;goods:string[]};
export type Listing={id:string;ownerId:string;ownerName:string;category:string;mode:MarketMode;title:string;description:string;condition:string;price?:number;exchangeFor?:string;city:string;status:"disponibile"|"riservato"|"concluso";createdAt:string};
export type MarketRequest={id:string;listingId:string;listingTitle:string;requesterId:string;requesterName:string;ownerId:string;mode:MarketMode;message:string;status:"inviata"|"accettata"|"rifiutata";createdAt:string};
export type DeliveryTask={id:string;requestId:string;listingTitle:string;fromUserId:string;toUserId:string;city:string;status:"da-assegnare"|"assegnata"|"in-consegna"|"completata";workerId?:string;workerName?:string;createdAt:string};
export type Company={id:string;creatorId:string;creatorName:string;name:string;model:CompanyModel;fundingNeed:"nessuno"|"richiesto";description:string;category:string;territory:string;structure:GovernanceStructure;customStructure?:string;renewalDue:string;status:"attiva"|"proposta"|"voto-sociale"|"verifica"|"finanziabile";members:string[];createdAt:string};
export type Job={id:string;companyId:string;companyName:string;title:string;description:string;skills:string[];location:string;mode:"presenza"|"remoto"|"ibrido";open:boolean;createdAt:string};
export type JobApplication={id:string;jobId:string;jobTitle:string;companyId:string;applicantId:string;applicantName:string;message:string;status:"inviata"|"colloquio"|"accolta"|"rifiutata";createdAt:string};
export type GovernanceProposal={id:string;companyId:string;authorId:string;authorName:string;type:ProposalType;title:string;description:string;yes:string[];no:string[];closesAt:string;status:"aperta"|"approvata"|"respinta";createdAt:string};
export type Project={id:string;creatorId:string;creatorName:string;name:string;summary:string;category:string;territory:string;neededResources:string[];status:"bozza"|"voto-sociale"|"verifica"|"finanziabile";supporters:string[];tasks:{id:string;title:string;done:boolean}[];createdAt:string};
export type ServiceOffer={id:string;providerId:string;providerName:string;category:"tecnico"|"salute"|"cura"|"didattica";title:string;description:string;mode:ServiceMode;place?:string;city:string;availability:string;rating:number;ratingCount:number;createdAt:string};
export type ServiceRequest={id:string;serviceId:string;serviceTitle:string;requesterId:string;requesterName:string;message:string;status:"richiesto"|"confermato"|"completato";createdAt:string};

export type EconomyData={configured:boolean;viewerId:string|null;profile:EconomicProfile|null;demand:DemandEntry[];listings:Listing[];marketRequests:MarketRequest[];deliveries:DeliveryTask[];companies:Company[];jobs:Job[];applications:JobApplication[];proposals:GovernanceProposal[];projects:Project[];services:ServiceOffer[];serviceRequests:ServiceRequest[]};
export function safeText(value:unknown,max:number){return typeof value==="string"?value.replace(/\0/g,"").trim().slice(0,max):""}
export function safeNumber(value:unknown,min:number,max:number,fallback:number){const parsed=Number(value);return Number.isFinite(parsed)?Math.max(min,Math.min(max,parsed)):fallback}
export function safeList(value:unknown,max=20){return safeText(value,600).split(",").map(item=>item.trim()).filter(Boolean).slice(0,max)}
