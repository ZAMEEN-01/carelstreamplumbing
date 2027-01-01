import type {NextConfig} from "next";
const nextConfig:NextConfig={poweredByHeader:false,images:{formats:["image/avif","image/webp"]},async redirects(){return[
{source:"/sewage-ejector-pump-repair/",destination:"/basement-plumbing/sewage-ejector-pump-repair/",permanent:true},
{source:"/sewage-ejector-pump-replacement/",destination:"/basement-plumbing/sewage-ejector-pump-replacement/",permanent:true},
{source:"/sewage-ejector-pump-installation/",destination:"/basement-plumbing/sewage-ejector-pump-installation/",permanent:true},
{source:"/basement-bathroom-plumbing/",destination:"/basement-plumbing/basement-bathroom-plumbing/",permanent:true},
{source:"/basement-backwater-valve-installation/",destination:"/basement-plumbing/basement-backwater-valve-installation/",permanent:true}
]}};
export default nextConfig;
