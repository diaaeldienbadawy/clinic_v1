import React, { FC } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { ResumePageVM } from '../../Pages/About/ResumePage'

const ResumeProfessionalSummery:FC<{vm:ResumePageVM}> = ({vm}) => {
  return (
    <Container className=' overflow-x-hidden'>
      <Row>
        <Col>
            <div className='fs-5 py-3 translate-200 an-slide-in-I an-delay-2' dangerouslySetInnerHTML={{ __html:vm.data.summery??'' }} >
            </div>
        </Col>
      </Row>
    </Container>
  )
}

export default ResumeProfessionalSummery
