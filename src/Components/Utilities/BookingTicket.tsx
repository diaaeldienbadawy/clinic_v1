import React, { FC, useEffect, useRef, useState } from 'react'
import { booking } from '../../Structure/Models/booking'
import { Globals } from '../../MyLib/Structure/Globals/GlobalObs'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPhone } from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { DateTime } from '../../MyLib/Structure/Handlers/functions'
import PdfTicket from './PdfTicket'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

const BookingTicket:FC<{data:booking}> = ({data}) => {
  const element = useRef<HTMLDivElement>(null)
  const [downloaded, setDownloaded] = useState(false)

  useEffect(()=>{ 
    const generatePDF =  () => {
      if (element){
        if(!downloaded) 
          {
            try{
              const canvas =  html2canvas(element.current as HTMLElement,{ scale: 8 }).then(canvas=>{
                const imgData = canvas.toDataURL("image/jpeg",0.5);
          
                const pdf = new jsPDF("p", "mm", "a4");
                const imgWidth = 210; // A4 width in mm
                const imgHeight = (canvas.height * imgWidth) / canvas.width;
            
                pdf.addImage(imgData, "JPEG", (210-canvas.width/20)/2, 0, canvas.width/20, canvas.height/20);
                if(!downloaded)pdf.save("بيانات الحجز.pdf");
                setDownloaded(true)
              });
        
            }catch{}
          }
      }
    };
    if(!downloaded)generatePDF()
  },[downloaded])

  return (
  <>
  <div ref={element}>
    <div className='d-flex justify-content-center'>
      <div className='d-flex'>
      <div className='d-flex justify-content-center' style={{ height:'90px' }}>
                    <img src="assets/images/logo.png" width='100%' height='100%' alt="" />
                  </div>
      </div>
    </div>
    <div className='text-end text-black pb-3'>
      <div className='d-flex justify-content-between'>
        <div>
          رقم الحجز: 
        </div>
        <div className='pe-4 '>
          {data.booking_number}
        </div>
      </div>
      <div className='d-flex justify-content-between'>
        <div>
        الاسم: 
        </div>
        <div className='pe-4 '>
          {data.name}
        </div>
      </div>
      <div className='d-flex justify-content-between'>
        <div>
          رقم الموبايل: 
        </div>
        <div className='pe-4 '>
        {data.mobile}
        </div>
      </div>
      <div className='d-flex justify-content-between'>
        <div>
          رقم الواتساب: 
        </div>
        <div className='pe-4 '>
        {data.whatsapp}
        </div>
      </div>
    </div>
    <div className='text-end text-black pb-3'>
      <div className='d-flex justify-content-between'>
        <div>
          الفرع: 
        </div>
        <div className='pe-4 '>
        {data.period?.branch_employee?.branch?.name}
        </div>
      </div>
      <div className='d-flex justify-content-between'>
        <div>
          العنوان: 
        </div>
        <div className='pe-4  '>
          {data.period?.branch_employee?.branch?.address}
        </div>
      </div>
      <div className='d-flex justify-content-between'>
        <div>
          الطبيب: 
        </div>
        <div className='pe-4 '>
        {data.period?.branch_employee?.employee?.name}
        </div>
      </div>
      <div className='d-flex justify-content-between'>
        <div>
          التخصص: 
        </div>
        <div className='pe-4 '>
          {data.period?.branch_employee?.employee?.specialization?.specialization}
        </div>
      </div>
      <div className='d-flex justify-content-between py-4'>
        <div className='my-auto'>
          الموعد: 
        </div>
        <div className='pe-4 text-start'>
          {DateTime.getDayFromShort(data.period?.day??'')} <br /> {data.period?.time} <br /> {data.date}
        </div>
      </div>
    </div>
    <div className='text-end text-black'>
      <div  className='d-flex justify-content-between'>
        <div>
          نوع الحجز : 
        </div>
        <div className='pe-4 '>
          {data.type==='normal'?'كشف عادي':(data.type==='urgent'?'كشف مستعجل':'متابعة')}
        </div>
      </div>
      <div className='d-flex justify-content-between'>
        <div>
          السعر:  
        </div>
        <div className='pe-4 '>
          {data.price}
        </div>
      </div>
    </div>
    <div className='py-4'>
      {
        data.period?.branch_employee?.branch?.mobile||data.period?.branch_employee?.branch?.whatsapp?(
          <div>
            <h5>ارقام الفرع</h5>
            {
              data.period?.branch_employee?.branch?.mobile?(            
              <h6 className='ltr'>
                <FontAwesomeIcon icon={faPhone}  className='ps-2'/> 
                {data.period?.branch_employee?.branch?.mobile}
              </h6>):null
            }
            {
              data.period?.branch_employee?.branch?.whatsapp?(            
              <h6  className='ltr'>
                <FontAwesomeIcon icon={faWhatsapp}  className='ps-2'/> 
                {data.period?.branch_employee?.branch?.whatsapp}
              </h6>):null
            }
          </div>
        ):(null)
      }
      {
        Globals.customerService.data.mobile||Globals.customerService.data.whatsapp?(
        <div className='py-3'>
          <h5>ارقام خدمة العملاء</h5>
          {
            Globals.customerService.data.mobile?(
              <h6 className='ltr'>
                <FontAwesomeIcon icon={faPhone}  className='ps-2'/> 
                <span className='ltr'>
                {Globals.customerService.data.mobile}
                </span>

              </h6>
            ):null
          }
          {
            Globals.customerService.data.whatsapp?(
              <h6 >
                <FontAwesomeIcon icon={faWhatsapp}  className='ps-2'/> 
                <span className='ltr'>
                  {Globals.customerService.data.whatsapp}
                </span>
                
              </h6>
            ):null
          }
        </div>
        ):null
      }
    </div>
  </div>
  </>)
}

export default BookingTicket
