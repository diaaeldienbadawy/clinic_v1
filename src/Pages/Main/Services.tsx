import React, { useEffect } from 'react'
import { mainPath } from '../../Structure/Constants/MainRoutingPath'
import { Col, Container, Row } from 'react-bootstrap'
import ServicesList from '../../Components/Services/ServicesList'
import ServicesList2 from '../../Components/Services/ServicesList2'
import { Booking } from '../../Components/Home/Booking'
import { InterActive, useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure'
import { quotation } from '../../Structure/Models/quotation'
import { ListVM } from '../../MyLib/Structure/ViewModels/Abstracts/ListVM'
import { serviceClient } from '../../Structure/Api/Clients/serviceClient'
import { quotationClient } from '../../Structure/Api/Clients/quotationClient'
import { service } from '../../Structure/Models/service'

export const Services = () => {
  const control = useVM<ServicesVM>(new ServicesVM())
  useEffect(()=>{control.getAll()},[])
  return (
    <div className='page'>
      {
      control.Show(
        <>
      <div className='p-5 position-relative text-center'
      // style={{background:`url(${mainPath}/assets/images/services/header.jpg)`}}
      >

        <div className=' z-1 d-flex  flex-column'></div>
        <Container>
          <Row className='justify-content-center  p-2'>
            <Col className='d-flex justify-content-center py-3' md={12}>
              <h1 className='text-color-primary-I  fw-bold' style={{zIndex:5}}>{control.quotation.title}</h1>
            </Col>
            <Col className='d-flex justify-content-center' md={10} lg={8}>
              <h4 className='text-color-primary-I  mx-auto' style={{zIndex:5,lineHeight:'50px'}}>
                {control.quotation.content}
              </h4>
            </Col>
          </Row>
        </Container>
      </div>
      <ServicesList2 data={control.Data}/>
      <Booking></Booking>
       </>)
      }
    </div>
  )
}

export class ServicesVM extends ListVM<service>{

  private _quotation : quotation = { title:'' , content:'' };
  public get quotation() : quotation {
    return this._quotation;
  }
  public set quotation(v : quotation) {
    this._quotation = v;
    this.update()
  }

  constructor(){
    super(serviceClient,false)
  }

  public getCollection(){
    this.loading(async()=>{
      let quotation = await new quotationClient().find('1')
      if(quotation){
        this._quotation = quotation
      }
      let list = await new this.clientType().getCollection('1','3',false)
      if(list){
        this.data = list
      }
      this.update()
    })
  }

  public getAll(reverse?: boolean): void {
    this.loading(async()=>{
      let quotation = await new quotationClient().find('1')


      if(quotation){
        this._quotation = quotation
      }
      let list = await new this.clientType().getAll()
      if(list){
        this.data = list
      }
      this.update()
    })
  }
}
