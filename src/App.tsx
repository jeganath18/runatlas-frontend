import Billing from './pages/Billing'
import {hosted} from './lib/atlas'
import HostedGuide from './pages/HostedGuide'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Index from './pages/Index'
import Docs from './pages/docs'
import Pro from './pages/UpgradeToPro'
import NotFound from './pages/NotFound'
import GitHubLogin from './pages/GitHubLogin'
import Workspace from './pages/Workspace'
import { TooltipProvider } from '@/components/ui/tooltip'

export default function App(){
  return <TooltipProvider><BrowserRouter><Routes>
    <Route path="/" element={<Index/>}/>
    <Route path="/login" element={<GitHubLogin/>}/>
    <Route path="/auth/callback" element={<GitHubLogin/>}/>
    {['dashboard','repositories','deployments'].map(page=>
      <Route key={page} path={'/'+page} element={sessionStorage.getItem('atlas')?<Workspace key={page} page={page}/>:<Navigate to="/login" replace/>}/>
    )}
    <Route path="/pricing" element={hosted?(sessionStorage.getItem("atlas")?<Billing/>:<Navigate to="/login" replace/>):<Pro/>}/>
    <Route path="/docs" element={hosted?<HostedGuide/>:<Docs/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></BrowserRouter></TooltipProvider>
}
