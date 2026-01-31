import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faLocationDot, faMailBulk, faPhone } from '@fortawesome/free-solid-svg-icons'
import React, { FC } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { mainPath } from '../../MyLib/Structure/Constants/MainPath'
import { ResumePageVM } from '../../Pages/About/ResumePage'

const ResumeHeroSec:FC<{vm:ResumePageVM}> = ({vm}) => {
  return (
<Container className='py-3'>
      <Row>
        <Col lg={6} md={8} xl={4}>
          <div className='box-shadow-I cv-photo overflow-hidden rounded-3 an-scale-I an-view' style={{scale:'0'}}>
            <img src={(vm.data.profile_img as string)??'assets/images/empty.png'} style={{objectPosition:'top right',objectFit:'contain', height:'100%' , width:'100%'}} alt="" />
          </div>
        </Col>
        <Col lg={6} md={4} xl={8} style={{display:'grid', gridTemplateRows:'1fr auto'}}>
          <div className='d-flex py-5 py-md-0 py-lg-5 flex-column justify-content-center'>
            <h2 className='fw-bold text-color-primary-II an-slide-in-I an-delay-0 ' style={{ transform :'translateX(-200%)'}}>{vm.data.name}</h2>
            <h3 className='fw-bold an-slide-in-I an-delay-1' style={{transform :'translateX(-200%)'}}>{vm.data.specialization}</h3>
            <h5 className='an-slide-in-I an-delay-2' style={{transform :'translateX(-200%)'}}>
              {vm.data.job_title}
            </h5>
            <h5 className='an-slide-in-I an-delay-3' style={{transform :'translateX(-200%)'}}>
              {vm.data.university}
            </h5>
          </div>
          <div className='py-5  d-flex flex-wrap an-slide-in-I an-delay-4' style={{transform :'translateX(-200%)'}}>
            {
              vm.data.mobile?(            <div className='py-2 px-3 d-flex fs-5'>
                <FontAwesomeIcon className='px-2 my-auto' icon={faPhone}/>
                <span className='px-2 my-auto' style={{direction:'ltr'}}>{vm.data.mobile}</span>
              </div>):(null)
            }

            {
              vm.data.whatsapp?(            <div className='py-2 px-3 d-flex fs-5'>
                <FontAwesomeIcon className='px-2 my-auto' icon={faWhatsapp}/>
                <span className='px-2 my-auto' style={{direction:'ltr'}}>{vm.data.whatsapp}</span>
              </div>):(null)
            }
            {
              vm.data.email?(
                <div className='py-2 px-3 d-flex fs-5'>
                  <FontAwesomeIcon className='px-2 my-auto' icon={faEnvelope} />
                  <span className='px-2 my-auto'>{vm.data.email}</span>
                </div>
              ):null
            }
            {/* <div className='py-2 px-3 d-flex fs-5'>
            <FontAwesomeIcon className='px-2 my-auto' icon={faEnvelope} />
              <span className='px-2 my-auto'>doctor@gmail.com</span>
            </div> */}
            {/* <div className='py-2 px-3 d-flex fs-5'>
            <FontAwesomeIcon className='px-2 my-auto' icon={faLocationDot} />
              <span className='px-2 my-auto'>القاهرة - ش العروبة 5</span>
            </div> */}
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default ResumeHeroSec
