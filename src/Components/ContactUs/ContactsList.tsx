import React, { useEffect } from 'react'
import { Container, Row } from 'react-bootstrap'
import ContactsPackage from './ContactsPackage'
import { ListVM } from '../../MyLib/Structure/ViewModels/Abstracts/ListVM'
import { branch } from '../../Structure/Models/branch'
import { BranchClient } from '../../Structure/Api/Clients/BranchClient'
import { quotationClient } from '../../Structure/Api/Clients/quotationClient'
import { quotation } from '../../Structure/Models/quotation'
import { useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure'

export const ContactsList = () => {
  const control = useVM<ContactsListVM>(new ContactsListVM())
  useEffect(()=>{ control.initiate() },[])
  return (
<div className='py-5'>
    <Row className={`py-5 text-center`}>
      <h4 className='fw-bold pt-5'>{control.quotation.title}</h4>
      <h5 className='py-2'>{control.quotation.content}</h5>
    </Row>
    {
      control.Data.map((item,index)=>(
        <ContactsPackage
          type={index%2?'light':'dark'}
          title={item.name}
          phone={item.mobile}
          whats={item.whatsapp}
          adress={item.address}
          map={item.location}
        />
      ))
    }


    </div>
  )
}

export class ContactsListVM extends ListVM<branch>{

  
  private _quotation : quotation = { title:'' , content:''};
  public get quotation() : quotation {
    return this._quotation;
  }
  public set quotation(v : quotation) {
    this._quotation = v;
    this.update()
  }
  

  constructor(){
    super(BranchClient , false)
  }

  public initiate(): void {
    this.loading(async()=>{
      let quotation = await new quotationClient().find('2')
      if(quotation)this._quotation=quotation

      let data = await new this.clientType().getAll()
      if(data) this.data = data

      this.update()
    })
  }
}
