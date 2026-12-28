'use client'
import {useEffect,useRef,type ReactNode} from 'react'
import {X} from 'lucide-react'
export function Modal({title,children,close,large=false}:{title:string,children:ReactNode,close:()=>void,large?:boolean}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const el=ref.current!;el.showModal();const old=document.body.style.overflow;document.body.style.overflow='hidden';return ()=>{el.close();document.body.style.overflow=old}},[]);
 return <dialog ref={ref} onCancel={e=>{e.preventDefault();close()}} className={large?'large':''} onClick={e=>{if(e.target===ref.current)close()}} aria-label={title}><div className="dialogBody"><div className="dialogTitle"><h2>{title}</h2><button className="iconBtn" aria-label="Lukk" onClick={close}><X size={20}/></button></div>{children}</div></dialog>
}
