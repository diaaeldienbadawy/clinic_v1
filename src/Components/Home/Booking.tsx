import React, { useEffect, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { json } from 'stream/consumers'
import { EditablePageVM } from '../../MyLib/Structure/ViewModels/Abstracts/EditablePageVM'
import { booking } from '../../Structure/Models/booking'
import { bookingClient } from '../../Structure/Api/Clients/BookingClient'
import { InterActive, useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure'
import { branch } from '../../Structure/Models/branch'
import CustomSelect from '../../MyLib/Components/CustomSelect'
import { BranchClient } from '../../Structure/Api/Clients/BranchClient'
import { Globals } from '../../MyLib/Structure/Globals/GlobalObs'
import BookingTicket from '../Utilities/BookingTicket'
import { DateTime } from '../../MyLib/Structure/Handlers/functions'
import { Notify } from '../../MyLib/Structure/Handlers/Notifications'
import CustomPhoneInput from '../../MyLib/Components/CustomPhoneInput'
import { GeneralMethods } from '../../MyLib/Structure/Handlers/GeneralMethods'
import { PDFDownloadLink } from '@react-pdf/renderer'

export const Booking = () => {
    
  const control = useVM<BookingVM>(new BookingVM())

  useEffect(()=>control.initiate(),[])

  return (
    <Container>
        <Row id='booking' className='py-5 justify-content-center w-100'>
            <Col md={12} className='px-lg-2 justify-content-center'>
            {control.Show(
                <div className='py-5 glass-effect-II glass-shadow rounded-5'>
                    <h3 className='fw-bold py-1 text-center'>حجز موعد</h3>
                    <Row className='py-1' style={{ zIndex:2000 }}>
                        <Col className=' py-3 py-xl-3 px-md-5' xl={4}>
                            <Row className='d-flex justify-content-center w-100 py-2'>
                                <Col sm={9}>
                                    <input className='w-100 input  text-input fw-bold text-color-primary-II' type="text" placeholder='الاسم' value={control.data.name} onChange={a=>control.Name=a.target.value}/>
                                </Col>
                            </Row>
                            <Row className='d-flex justify-content-center w-100 py-2'>
                                <Col sm={9}>
                                    <CustomPhoneInput placeholder='موبايل' className='w-100 input text-input fw-bold text-color-primary-II' value={control.data.mobile} setFullNumber={a=>control.Mobile=a} />
                                </Col>
                            </Row>
                            <Row className='d-flex justify-content-center w-100 py-2'>
                                <Col sm={9}>
                                    <CustomPhoneInput placeholder='واتساب ' className='w-100 input text-input fw-bold text-color-primary-II' value={control.data.whatsapp} setFullNumber={a=>control.Whatsapp=a} />
                                </Col>
                            </Row>
                        </Col>

                        <Col className=' pt-3 py-xl-3 px-md-5' xl={4}>
                            <Row className='d-flex justify-content-center w-100 py-2'>
                                <Col sm={9}>
                                    <CustomSelect
                                         list={control.list?.map(a=>({label:a.name , value:a.id as string}))} 
                                         onSelect={a=>control.branch=a} selected={control.branch} 
                                         placeHolder='الفرع...' />
                                </Col>
                            </Row>
                            <Row className='d-flex justify-content-center w-100 py-2'>
                                <Col sm={9}>
                                      <CustomSelect 
                                        list={control.list?.find(a=>a.id==control.branch)?.employees?.filter(a=>a.employee?.role_id=="1")?.map(a=>({label:a.employee?.name + ' - ' +a.employee?.specialization?.specialization as string , value:a.id as string})) ?? []}
                                        selected={control.doctor}
                                        placeHolder='الطبيب...'
                                        onSelect={a=>control.doctor=a}
                                        clearable
                                    /> 
                                </Col>
                            </Row>
                            <Row className='d-flex justify-content-center w-100'>
                                <Col sm={9} className=' pb-2 py-sm-2'>
                                     <CustomSelect
                                        list={control.list?.find(a=>a.id==control.branch)?.employees?.filter(a=>a.employee?.role_id=="1")?.find(a=>a.id==control.doctor)?.periods?.map(a=>({label:DateTime.getDayFromShort(a.day) + ' ' + GeneralMethods.formatTime(a.time)  as string , value:a.id as string})) ?? []}
                                        placeHolder='الموعد...'
                                        selected={control.data.period_id}
                                        onSelect={a=>control.Period=a}
                                    /> 
                                </Col>
                            </Row>
                        </Col>
                        <Col className=' pb-3 py-xl-3 px-md-5' xl={4}>
                            <Row className='d-flex justify-content-center w-100 py-2'>
                                <Col sm={9}>
                                     <CustomSelect
                                        list={control.dates?.map(a=>({label:a , value:a}))??[]}
                                        placeHolder='التاريخ...'
                                        selected={control.data.date}
                                        onSelect={a=>control.Date=a}
                                    />  
                                </Col>
                            </Row>
                            <Row className='d-flex justify-content-center w-100 py-2'>
                                <Col sm={9}>
                                     <CustomSelect
                                        list={[{label:'كشف عادي' , value:'normal'},{label:'كشف مستعجل' , value:'urgent'}, {label:'استشارة' , value:'follow up'}]}
                                        placeHolder='نوع الحجز...'
                                        selected={control.data.type}
                                        onSelect={a=>control.Type=a as 'normal'|'urgent'|'follow up'}
                                    />  
                                </Col>
                            </Row>
                            <Row className='d-flex justify-content-center w-100 py-2'>
                                <Col className='d-flex' sm={6}>
                                    <div className='my-auto fs-4 justify-content-center text-center text-danger fw-bold w-100'>
                                        {
                                            control.data.price?(control.data.price==0?'مجانا':control.data.price):''
                                        } 
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                    <div className='d-flex justify-content-center'>
                        <div className='button-II button-color-I' onClick={()=>control.send()}>
                            احجز الأن
                        </div>
                    </div>
                </div>)}
            </Col>
        </Row>
    </Container>
  )
}

export class BookingVM extends InterActive{
    private _list : branch[] = [];
    public get list() : branch[] {
        return this._list;
    }
    public set list(v : branch[]) {
        this._list = v;
        this.update()
    }
    
    private _data : booking = {id:undefined, period:undefined , date:'' , period_id:'' , mobile:'' , whatsapp:'' , name:'' , type:'normal'};
    public get data() : booking {
        return this._data;
    }
    public set data(v : booking) {
        this._data = v;
        this.update()
    }
    
    private _doctor : string = '';
    public get doctor() : string {
        return this._doctor;
    }
    public set doctor(v : string) {
        this.loading(async()=>{
            this._doctor = v; this.updatePrice();
            this.update()
        })

    }

    private _branch : string = '';
    public get branch() : string {
        return this._branch;
    }
    public set branch(v : string) {
        this.loading(async()=>{
            this._branch = v;
            this.doctor = '';

            this.update()
        })

    }
    
    
    private _dates : string[] = [];
    public get dates() : string[] {
        return this._dates;
    }
    public set dates(v : string[]) {
        this.loading(async()=>{
            this._dates = v;
            this.update()
        })

    }
    
    public set Name(v:string){ this._data.name = v.replace(/[^a-zA-ءأ-ي\s]/g, "")  ; this.update()}
    public set Whatsapp(v:string){ this._data.whatsapp = v; this.update() }
    public set Mobile(v:string){ this._data.mobile = v; this.update() }
    public set Period(v:string ){ 
        this._data.period_id = v; 
        this._dates = this.getDates(this.list?.find(a=>a.id==this.branch)?.employees?.filter(a=>a.employee?.role_id=="1")?.find(a=>a.id==this.doctor)?.periods?.find(a=>a.id==this.data.period_id)?.day as string) ;   
        this._data.date = this._dates[0]
        this.updatePrice()
        this.update() 
    }
    public set Date(v:string){ this._data.date = v ; this.update() }
    public set Type(v:'normal'|'urgent'|'follow up'){ this._data.type = v; this.updatePrice(); this.update() }

    public initiate(){
        this.loading(async()=>{
            let response = await new BranchClient().getAll()
            if(response){
                this._list = response
                if (Array.isArray(response) && response.length === 1 && response[0]?.id){
                    this._branch = response[0].id
                    if (response?.[0]?.employees?.length === 1 && response[0].employees[0]?.id){
                        let doc = response[0].employees[0]
                        this._doctor = doc.id??''
                        if (doc?.periods?.length === 1 && doc.periods[0]?.id){
                            this._data.period_id = doc.periods[0].id; 
                            this._dates = this.getDates(doc.periods[0].day)
                            this._data.date = this._dates[0]
                            this.updatePrice()
                        }
                    }
                }
            } 
            this.update()
        })

    }

    public updatePrice(){
        if(this._branch && this._doctor && this._data.period_id){
            this._data.price = this._data.type == 'normal'?(this._list?.find(a=>a.id==this._branch)?.employees?.filter(a=>a.employee?.role_id=="1")?.find(a=>a.id==this._doctor)?.periods?.find(a=>a.id==this._data.period_id)?.normal_booking_price):
                this._data.type == 'urgent'?this._list?.find(a=>a.id==this._branch)?.employees?.filter(a=>a.employee?.role_id=="1")?.find(a=>a.id==this._doctor)?.periods?.find(a=>a.id==this._data.period_id)?.urgent_booking_price:
                this._data.type == 'follow up'?this._list?.find(a=>a.id==this._branch)?.employees?.filter(a=>a.employee?.role_id=="1")?.find(a=>a.id==this._doctor)?.periods?.find(a=>a.id==this._data.period_id)?.follow_up_booking_price:undefined

        }
    }
    public getDates(dayShort:string):string[]{
        const daysMap: { [key: string]: number } = {
            Sun: 0,
            Mon: 1,
            Tue: 2,
            Wed: 3,
            Thu: 4,
            Fri: 5,
            Sat: 6,
          };
        
          if (!daysMap.hasOwnProperty(dayShort)) {
            return []
          }
        
          const targetDay = daysMap[dayShort];
          const today = new Date();
          const result: string[] = [];
          let count = 0;
        
          while (result.length < 4) {
            const nextDate = new Date();
            nextDate.setDate(today.getDate() + count);
            if (nextDate.getDay() === targetDay) {
              result.push(nextDate.toISOString().split("T")[0]); // صيغة YYYY-MM-DD
            }
            count++;
          }
        
          return result;
    }

    public send(){
        this.loading(async()=>{
            if(this.validate()){

                let response = await new bookingClient().insert(this.data)
                if(response){
                    Globals.popup.open({
                        title:'تفاصيل الحجز',
                        content:<BookingTicket data={response}  />
                    })
                }
                this._data = {id:undefined, period:undefined , date:'' , period_id:'' , mobile:'' , whatsapp:'' , name:'' , type:'normal',price:undefined}
            }
            this.update()
        })
    }

    public validate():boolean{
        if(!this.data.name){ Notify({title:'خطأ فى البيانات' , type:'danger' , body:'يجب ادخال الاسم'}) ; return false }
        if(!this.data.mobile){ Notify({title:'خطأ فى البيانات' , type:'danger' , body:'يجب ادخال الموبايل'}) ; return false }
        if(!this.data.period_id){ Notify({title:'خطأ فى البيانات' , type:'danger' , body:'يجب اختيار الفرع و الطبيب و الموعد'}) ; return false }
        return true
    }
}
