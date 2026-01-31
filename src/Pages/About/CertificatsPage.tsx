import React, { useEffect } from 'react'
import { navBarVm } from '../../Components/Layout/NavBar'
import { Col, Container, Row } from 'react-bootstrap'
import { mainPath } from '../../Structure/Constants/MainRoutingPath'
import { ListVM } from '../../MyLib/Structure/ViewModels/Abstracts/ListVM'
import { certificate } from '../../Structure/Models/certificate'
import { CertificateClient } from '../../Structure/Api/Clients/CertificateClient'
import { useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure'
import { UserProfile } from '../../Structure/Models/User'
import { EmployeeClient } from '../../Structure/Api/Clients/EmployeeClient'

export const CertificatsPage = () => {
  const control = useVM<CertificatsPageVM>(new CertificatsPageVM())
  useEffect(()=>{
    control.initiate()
  },[])
  return (
    <div className='page'>

    <Row className='justify-content-center'>
      {
        control.Show(
        control.Data.filter(a=>a.is_visible=='1').map((item,index)=>(item.certificates && item.certificates.length>0?(<Row className='p-md-5 py-3' style={{ background:index%2?'rgba(240,240,240,0.8)':'rgba(250,250,250,0.5)' }}>
          <h3 className='text-center text-color-primary-II fw-bold '>{item.name}</h3>
          {
            item.certificates.map((certificate,index)=>(
              <Col md={10} lg={6} className='d-flex flex-column justify-content-center text-center px-md-5 py-md-5 py-3'>
              <div className='d-flex justify-content-center'>
                <div className=' ratio ratio-16x9'  style={{ width:'100%' , maxWidth:'550px'}}> 
                  <img src={(certificate.certificate_img as string)??'assets/images/empty.png'} className=''  width='100%' style={{objectFit:'fill'}} />
                </div>
              </div>
              <h3 className='text-color-primary-I fw-bold pt-4'>{certificate.title}</h3>
              <h6 className='py-2 text-color-gray'>{certificate.discription}</h6>
            </Col>
            ))
          }

          </Row>):null)))
      }
    </Row>

  </div>
  )
}

export class CertificatsPageVM extends ListVM<UserProfile>{
  constructor(){
    super(EmployeeClient , true)

  }
}