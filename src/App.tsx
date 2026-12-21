import Billing from './pages/Billing'
import {hosted} from './lib/atlas'
import HostedGuide from './pages/HostedGuide'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Index from './pages/Index'
import CompareHosting from './pages/CompareHosting'
import Docs from './pages/docs'
import Pro from './pages/UpgradeToPro'
import NotFound from './pages/NotFound'
import GitHubLogin from './pages/GitHubLogin'
import Workspace from './pages/Workspace'
import { TooltipProvider } from '@/components/ui/tooltip'

export default function App(){
  return <TooltipProvider><BrowserRouter><Routes>
    <Route path="/" element={<Index/>}/>
    <Route path="/compare" element={<CompareHosting/>}/>
    <Route path="/login" element={<GitHubLogin/>}/>
    <Route path="/auth/callback" element={<GitHubLogin/>}/>
    {['dashboard','repositories','deployments'].map(page=>
      <Route key={page} path={'/'+page} element={<Workspace key={page} page={page}/>}/>
    )}
    <Route path="/deployments/:slug" element={<Workspace key="project" page="project"/>}/>
    <Route path="/pricing" element={hosted?<Billing/>:<Pro/>}/>
    <Route path="/docs" element={hosted?<HostedGuide/>:<Docs/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></BrowserRouter></TooltipProvider>
}
