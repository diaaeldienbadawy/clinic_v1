import { faWhatsappSquare } from '@fortawesome/free-brands-svg-icons'
import { faPhoneSquare } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { useVM } from '../../MyLib/Structure/Utilities/ViewModelStructure'
import { CustomerServiceVM } from '../../Structure/ViewModels/Utilities/CustomerServiceVM'
import { Globals } from '../../MyLib/Structure/Globals/GlobalObs'

const PhoneButton = () => {
    const control = useVM<CustomerServiceVM>(Globals.customerService)
  return (
    <>
        {
        control.Show(    
        <div className='position-fixed d-flex justify-content-center rounded-circle bg-white shadow c-pointer' style={{ bottom:'100px' , right:'30px' , width:'50px' , height:'50px', zIndex:2000 }}
            onClick={()=>{
                if (control.data?.mobile) { 
                    window.location.href = 'tel:' + control.data.mobile.replaceAll(' ', '');
                  } else {
                    console.error("رقم الهاتف غير متاح");
                  }
            }}>
            <div className='d-flex flex-column justify-content-center'>
                <FontAwesomeIcon icon={faPhoneSquare} fontSize={65} className=' text-success'/>
            </div>
        </div>,true)
        }
    </>

  )
}

export default PhoneButton
