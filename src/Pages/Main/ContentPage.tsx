import {BrowserRouter, Route , Routes} from 'react-router-dom'
import HomePage from './HomePage'
import ContactUsPage from './ContactUsPage'
import {ResumePage} from '../About/ResumePage'
import {CertificatsPage} from '../About/CertificatsPage'
import {TeamPage} from '../About/TeamPage'
import BlogPage from './BlogPage'
import {Services} from './Services'
import FQAPage from '../FQAPage'
import { mainPath } from '../../MyLib/Structure/Constants/MainPath'
import { ArticalPage } from '../ArticalPage'
import { CreateServicePage } from '../Services/CreateServicePage'
import { TurnPage } from '../TurnPage'

const ContentPage = () => {

  return (
    <Routes>
    <Route path={mainPath+'/*'} element={<HomePage/>} />
    <Route path={mainPath+'/'} element={<HomePage/>} />
    <Route path={mainPath+'/home'} element={<HomePage/>} />
    <Route path={mainPath+'/resume'} element={<ResumePage/>} />
    <Route path={mainPath+'/certificats'} element={<CertificatsPage/>} />
    <Route path={mainPath+'/team'} element={<TeamPage/>} />
    <Route path={mainPath+'/contact'} element={<ContactUsPage/>} />
    <Route path={mainPath+'/services'} element={<Services/>} />
    <Route path={mainPath+'/blog'} element={<BlogPage/>} />
    <Route path={mainPath+'/article/:id'} element={<ArticalPage/>} />
    <Route path={mainPath+'/FQA'} element={<FQAPage/>} />
    <Route path={mainPath+'/service/:id'} element={<CreateServicePage/>} />
    <Route path={mainPath+'/booking/:id'} element={<TurnPage/>} />
</Routes>
  )
}

export default ContentPage
