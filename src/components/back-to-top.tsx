"use client";

import { useEffect,useState } from "react";
import { ArrowUp } from "lucide-react";
import { useSiteTranslation } from "@/components/localized-content";

export function BackToTop(){
  const { t } = useSiteTranslation();
  const [visible,setVisible]=useState(false);
  useEffect(()=>{
    const onScroll=()=>setVisible(window.scrollY>700);
    onScroll();
    window.addEventListener("scroll",onScroll,{passive:true});
    return()=>window.removeEventListener("scroll",onScroll);
  },[]);
  return visible?<button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label={t("Back to top")} className="fixed bottom-6 right-6 z-40 bg-[#6D42B8] p-3 text-[#F7F5EF] shadow-lg"><ArrowUp size={18}/></button>:null;
}
