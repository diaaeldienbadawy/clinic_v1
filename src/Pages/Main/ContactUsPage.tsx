import React from 'react'
import { navBarVm } from '../../Components/Layout/NavBar'
import { Col, Container, Row } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import ContactsPackage from '../../Components/ContactUs/ContactsPackage'
import {ContactsList} from '../../Components/ContactUs/ContactsList'

const ContactUsPage = () => {
  return (
    <div className='page'>
      <ContactsList/>
  </div>
  )
}

export default ContactUsPage
