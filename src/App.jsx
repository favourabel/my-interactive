import React from 'react'
import desktop from "./assets/desktop.png"


const App = () => {
  return (
    <div style={{backgroundColor: 'hsl(270, 3%, 87%)'}}>

      <div className='flex-col md:flex-row flex ml-[10%] pb-[70px]'>

        <div className='mt-[10%]'>
           <img src={desktop} className='w-[350px] h-[100%]' />
        </div>

         <form style={{backgroundColor: 'white'}} className='flex-col md:flex-row mt-[10%] p-[16%] '>

          <div className='flex flex-col'>
           <label for className='mt-[20px] font-bold'>CARDHOLDER NAME</label>
           <input type='text' placeholder='e.g Jane Appleased' className='p-[10px] font-bold text-[16px] mt-[10px] border-[1px] rounded-[6px] w-[100%]'/>
          </div>

           <div className=' flex flex-col'>
             <label for className='mt-[27px] font-bold'>CARD NUMBER</label>
             <input type="text" placeholder='e.g 1234 5678 9123 0000' className='p-[10px] text-[16px] font-bold mt-[10px] border-[1px] rounded-[6px] w-[100%]'/>
           </div>

            <div className='flex-col md:flex-row flex gap-[15px] mt-[15px]'>

              <div className='flex flex-col'>
               <label for className='mt-[10px] font-bold'>EXP . DATE (MM/YY)</label>
               <input type='date' placeholder='MM YY' className='p-[10px] border-[1px] rounded-[6px] mt-[7px]'/>
              </div>

               <div className='flex flex-col'>
                 <label for className='mt-[10px] font-bold mt-[6px]'>CVC</label>
                 <input type='text' placeholder='e.g 123' className='border-[1px] p-[10px] rounded-[6px] mt-[7px]'/>
               </div>

            </div>
             <button className='bg-black text-white p-[13px] mt-[40px] rounded-[8px] w-[100%]'>Confirm</button>
         </form>

      </div>

    </div>
  )
}

export default App;
