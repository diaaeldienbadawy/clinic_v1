import React, { FC } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { ResumePageVM } from '../../Pages/About/ResumePage'


const Certificates:FC<{vm:ResumePageVM}> = ({vm})=> {
  return (
    <Container>
      <Row className='py-5'>
        <Col className='d-flex flex-wrap justify-content-center'>
            {
              vm.data.profile_certificates?.map((item,index)=>(
                <div className='p-md-5' style={{minWidth:'120px', maxWidth:'300px'}}>
                  <img className='box-shadow-gray' src={(item.profile_cerificate_image as string)??'assets/images/empty.png'} width='100%'  style={{objectFit:'contain'}} height='100%' alt="" />
                </div>
              ))
            }

            {/* <div className='p-5' style={{minWidth:'120px', maxWidth:'300px'}}>
                <img className='box-shadow-gray' src="assets/images/certificates/c1.jpg" width='100%' style={{objectFit:'contain'}} height='100%' alt="" />
            </div>
            <div className='p-5' style={{minWidth:'120px', maxWidth:'300px'}}>
                <img className='box-shadow-gray' src="assets/images/certificates/c1.jpg" width='100%' style={{objectFit:'contain'}} height='100%' alt="" />
            </div>
            <div className='p-5' style={{minWidth:'120px', maxWidth:'300px'}}>
                <img className='box-shadow-gray' src="assets/images/certificates/c1.jpg" width='100%' style={{objectFit:'contain'}} height='100%' alt="" />
            </div>
            <div className='p-5' style={{minWidth:'120px', maxWidth:'300px'}}>
                <img className='box-shadow-gray' src="assets/images/certificates/c1.jpg" width='100%' style={{objectFit:'contain'}} height='100%' alt="" />
            </div> */}
        </Col>
      </Row>
    </Container>
  )
}

export default Certificates
