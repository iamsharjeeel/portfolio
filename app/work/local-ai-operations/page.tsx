import SystemCasePage from "@/components/SystemCasePage";
import {systemCases} from "@/lib/system-cases";
import {buildMetadata, pages} from "@/lib/seo";
export const metadata = buildMetadata(pages.agentOps);
export default function Page() { return <SystemCasePage project={systemCases[0]}/>; }
