import React, { useEffect } from 'react'
import { EditablePageVM } from '../../MyLib/Structure/ViewModels/Abstracts/EditablePageVM';

import { Prop } from '../../MyLib/Structure/ViewModels/Abstracts/Prop';

import { Notify } from '../../MyLib/Structure/Handlers/Notifications';
import { Col, Container, Row } from 'react-bootstrap';
import { useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure';
import { navigator } from '../../MyLib/Components/Facilities';
import ServiceImage from './ServiceImage';
import ServiceTitle from './ServiceTitle';
import ServicePrice from './ServicePrice';
import ServicePrief from './ServicePrief';
import ServiceDescription from './ServiceDescription';
import { service } from '../../Structure/Models/service';
import { serviceClient } from '../../Structure/Api/Clients/serviceClient';
import { useParams } from 'react-router-dom';

export const CreateServicePage = () => {
    const {id} = useParams<{id:string}>()
  const control = useVM<CreateServicePageVM>(new CreateServicePageVM())
  useEffect(()=>{ control.initiate(id)},[])



  return (
    <div className='page'>
        <Row className='justify-content-center py-5'>
        {
            control.Show(
            <Col md={10}>
                <Row>
                <Col className='' md={6}>
                  <div className='pb-5 d-flex flex-column'>
                    <div className='ratio ratio-16x9 d-flex px-0 shadow rounded-2 overflow-hidden' style={{width:'100%' , height:'100%' , maxHeight:'600px'}} >
                        <ServiceImage value={control.ServiceImg} />
                    </div>
                  </div>
                </Col>
                <Col md={6}>
                  <div className='p-2'>
                      <ServiceTitle subClass='' value={control.Title} deletable={false}/>
                      <ServicePrice subClass='fs-5 text-black' value={ control.price } deletable={false} />
                      <ServicePrief  subClass='color-gray' value={ control.Prief} deletable={false} />
                  </div>
                </Col>
                </Row>
                <Row className='pb-5'>
                  <ServiceDescription value={control.Description} deletable={false}></ServiceDescription>
                </Row>
            </Col>
          )
        }
        </Row>
    </div>
  )
}

export class CreateServicePageVM extends EditablePageVM<service>{
    public Title:Prop<string> = new Prop<string>(()=>this.data.title ,(v:string)=>this.data.title = v , this)
    public Prief:Prop<string> = new Prop<string>(()=>this.data.prief ,(v:string)=>this.data.prief = v , this)
    public ServiceImg:Prop<string|File> = new Prop<string|File>(()=>this.data.service_img??null, (v:string|File)=>this.data.service_img=v , this)
    public price:Prop<string|undefined> = new Prop<string|undefined>(()=>this.data.price ,(v:string|undefined)=>this.data.price = v , this)
    public Description:Prop<string|undefined> = new Prop<string|undefined>(()=>this.data.description ,(v:string|undefined)=>this.data.description = v , this)

    constructor(){
        let init = { title:'العنوان' , prief:'مقدمة مقدمة مقدمة مقدمة' , service_img:'' , price:'' , description:''} 
        super(init ,serviceClient)
    }

    public async preInitiate(): Promise<void> {
        
    }

    public async afterInitiate(): Promise<void> {
        
    }

    public send(): void {
        this.loading(async()=>{
            let response = await new this.clientType().insert(this.data)
            if(response){
                if(!this.data.id)this.data = this.initilaData
                Notify({type:'success' , title:'عملية ناجحة' , body:'تم اضافة/تعديل المقال بنجاح'})
            }
            this.update()
        })
    }
}