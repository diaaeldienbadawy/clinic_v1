import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'

const ContactsPackage = (props:{type:'light'|'dark',title:string,phone?:string , whats?:string , adress:string, map?:string}) => {

  const cleanIframeAttributes = (iframeString: string): string => {
    try {
      // استخراج قيمة src من iframe باستخدام regex
      const srcMatch = iframeString.match(/src="([^"]*)"/);
      let updatedIframe = iframeString;
  
      if (srcMatch && srcMatch[1]) {
        const originalSrc = srcMatch[1];
        const urlObj = new URL(originalSrc);
  
        // حذف معلمة style إذا كانت موجودة
        urlObj.searchParams.delete("style");
  
        // استبدال src القديم بالجديد في النص
        updatedIframe = updatedIframe.replace(originalSrc, urlObj.toString());
      }
  
      // حذف معلمات width و height باستخدام regex
      updatedIframe = updatedIframe.replace(/width="[^"]*"/g, "").replace(/height="[^"]*"/g, "");
  
      // تنظيف النص الناتج من أي مسافات زائدة
      return updatedIframe.replace(/\s+/g, " ").trim();
    } catch (error) {
      console.error("Error processing iframe:", error);
      return iframeString; // إعادة النص كما هو في حال وجود خطأ
    }
  };

  return (
      <Row className='py-3 justify-content-center' style={{ background:props.type=='light'?'rgb(251, 245, 229)':'rgb(240, 231, 207)' }}>
        <h5 className=' text-color-primary-II text-center py-3 fw-bold'>{props.title}</h5>
        <Col md={4} className='py-3 d-flex justify-content-start'>
          <div className='d-flex flex-column justify-content-center'>
            <div className='d-flex flex-wrap p-3'>
              <FontAwesomeIcon icon={faPhone} fontSize={20} className='my-auto px-3'/>

              <h5 className='my-auto' style={{direction:'ltr'}}>{props.phone}</h5>
            </div>
            <div className='d-flex flex-wrap p-3'>
              <FontAwesomeIcon icon={faWhatsapp} fontSize={20} className='my-auto px-3'/>
              <h5 className='my-auto' style={{direction:'ltr'}}>{props.whats}</h5>
            </div>
            <div className='d-flex flex-wrap p-3'>
              <FontAwesomeIcon icon={faLocationDot} fontSize={20} className='my-auto px-3'/>
              <h5 className='my-auto' style={{direction:'ltr'}}>{props.adress}</h5>
            </div>
          </div>
        </Col>

            <Col className='px-md-5 py-3 overflow-hidden justify-content-center h-100' md={6}  style={{ height:'250px' }} >
            {
          props.map?(
            <div className='d-flex flex-column justify-content-center h-100 w-100 my-auto'>
              <div className='w-100 d-flex flex-column justify-content-left h-100 overflow-hidden  my-auto' style={{ width:'100%', position:'static' }}  dangerouslySetInnerHTML={{ __html:cleanIframeAttributes(props.map)  }}>
              </div>
            </div>
                      ):(null)
                    }
          </Col>


      </Row>
  )
}

export default ContactsPackage
