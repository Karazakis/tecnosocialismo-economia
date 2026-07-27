import type { Portal } from "./model";

export const goodsCategories=[
  {id:"alimentazione",name:"Alimentazione",mark:"AL",hint:"Cibo, conservazione, produzione"},{id:"casa",name:"Casa e arredo",mark:"CA",hint:"Mobili, utensili, abitare"},{id:"abbigliamento",name:"Abbigliamento",mark:"AB",hint:"Vestiti, scarpe, tessili"},{id:"mobilita",name:"Mobilità",mark:"MO",hint:"Bici, ricambi, trasporto"},{id:"strumenti",name:"Strumenti",mark:"ST",hint:"Lavoro, officina, creazione"},{id:"tecnologia",name:"Tecnologia",mark:"TE",hint:"Dispositivi e componenti"},{id:"sport",name:"Sport",mark:"SP",hint:"Attrezzature e accessori"},{id:"cultura",name:"Cultura",mark:"CU",hint:"Libri, musica, giochi"},{id:"infanzia",name:"Infanzia",mark:"IN",hint:"Crescita, scuola, cura"},{id:"salute",name:"Salute e autonomia",mark:"SA",hint:"Ausili e benessere"},{id:"riuso",name:"Riparazione e riuso",mark:"RI",hint:"Ricambi, recupero, materiali"}
] as const;
export const serviceCategories=[{id:"tecnico",name:"Servizi tecnici",mark:"TC"},{id:"salute",name:"Salute",mark:"SL"},{id:"cura",name:"Cura",mark:"CR"},{id:"didattica",name:"Didattica",mark:"DI"}] as const;
export const portalConfig:Record<Portal,{name:string;host:string;eyebrow:string;title:string;accent:string;mark:string}>={
  market:{name:"Market",host:"market.tecnosocialismo.com",eyebrow:"DONA · SCAMBIA · COMPRA",title:"I beni circolano dove sono richiesti.",accent:"#ff7452",mark:"MK"},
  lavoro:{name:"Lavoro",host:"lavoro.tecnosocialismo.com",eyebrow:"CAPACITÀ · TEMPO · COOPERAZIONE",title:"Il lavoro trova il bisogno reale.",accent:"#c8f36b",mark:"LV"},
  azienda:{name:"Azienda",host:"azienda.tecnosocialismo.com",eyebrow:"GESTIONE · PRODUZIONE · DEMOCRAZIA",title:"L’impresa diventa un organismo comune.",accent:"#62dfd3",mark:"AZ"},
  progetti:{name:"Progetti",host:"progetti.tecnosocialismo.com",eyebrow:"IDEA · VOTO · FINANZIABILITÀ",title:"Prima un progetto. Poi ciò che serve.",accent:"#9a85ff",mark:"PR"},
  servizi:{name:"Servizi",host:"servizi.tecnosocialismo.com",eyebrow:"TECNICA · SALUTE · CURA · SAPERE",title:"La capacità raggiunge chi ne ha bisogno.",accent:"#ffc75a",mark:"SV"}
};
export function portalFromHost(host:string):Portal{const value=host.split(":")[0].toLowerCase();return(Object.entries(portalConfig).find(([,config])=>config.host===value)?.[0] as Portal|undefined)??"market"}
export function categoryName(id:string){return goodsCategories.find(item=>item.id===id)?.name??id}
