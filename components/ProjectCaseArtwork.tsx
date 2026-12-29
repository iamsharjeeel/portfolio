import PremiumProjectVisual, { type PremiumKind } from "./PremiumProjectVisual";
export default function ProjectCaseArtwork({kind,note="Portfolio presentation · see visual provenance above",evidence="Product details based on documented source"}:{kind:PremiumKind;note?:string;evidence?:string}){
  return <figure className="px-5 sm:px-8 lg:px-14 py-7 sm:py-10 border-b border-line bg-bg">
    <div className="max-w-[1440px] mx-auto overflow-hidden border border-line"><PremiumProjectVisual kind={kind}/></div>
    <figcaption className="max-w-[1440px] mx-auto mt-4 flex justify-between gap-4 flex-wrap font-mono text-[10px] uppercase text-text-dim tracking-wider"><span>{note}</span><span>{evidence}</span></figcaption>
  </figure>
}
