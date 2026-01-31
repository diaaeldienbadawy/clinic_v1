import React, { useEffect } from 'react'
import { navBarVm } from '../../Components/Layout/NavBar'
import { Col, Container, Row } from 'react-bootstrap'
import { mainPath } from '../../Structure/Constants/MainRoutingPath'
import {} from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faLocationDot, faMailBulk, faPhone } from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import ResumeHeroSec from '../../Components/About/ResumeHeroSec'
import ResumeProfessionalSummery from '../../Components/About/ResumeProfessionalSummery'
import Certificates from '../../Components/About/Certificates'
import WorkExperience from '../../Components/About/WorkExperience'
import Researchs from '../../Components/About/Researchs'
import { EditablePageVM } from '../../MyLib/Structure/ViewModels/Abstracts/EditablePageVM'
import { profile } from '../../Structure/Models/profile'
import { ProfileClient } from '../../Structure/Api/Clients/ProfileClient'
import { useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure'

export const ResumePage = () => {
  const control = useVM<ResumePageVM>(new ResumePageVM())  
  useEffect(()=>{ control.initiate('1') },[])
  return (
    <div className='page'>
    <Container>
      <ResumeHeroSec vm={control}/>
      <ResumeProfessionalSummery vm={control}/>
      <Certificates vm={control}/>
      <WorkExperience vm={control}/>
      <Researchs vm={control}/>
    </Container>
    </div>
  )
}

export class ResumePageVM extends EditablePageVM<profile>{
  constructor(){
      super({name:'' , profile_img:'' , profile_certificates:[] , profile_experiences:[] , profile_researchs:[]} , ProfileClient)
      this.id = '1'
  }
}

