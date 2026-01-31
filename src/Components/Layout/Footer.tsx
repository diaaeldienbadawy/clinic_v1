import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import PdfTicket from '../Utilities/PdfTicket'

const Footer = () => {
  return (
    <div className="text-center py-3 shadow" style={{ background:'rgb(251, 245, 229)' }}>
      <Container>
        <Row>
          <Col>
            <p className='text-color-primary-II' style={{direction:'ltr'}}>&copy; Dr Mostafa Khaled Sedky. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Footer
