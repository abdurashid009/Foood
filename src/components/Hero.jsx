import React from 'react'
import { useTranslation } from 'react-i18next'
import Rolton from '../assets/Rolton.png'
import Taom1 from '../assets/Taom1.png'
import Taom2 from '../assets/Taom2.png'
import Taom3 from '../assets/Taom3.png'
import Taom4 from '../assets/Taom4.png'
import { FaMotorcycle } from "react-icons/fa";
import { FaShoppingBag } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import Icon1 from '../assets/Icons.png'
import Icon2 from '../assets/Icons2.png'
import Icon3 from '../assets/Icons3.png'
import Ico from '../assets/Icon.png'
import Ico2 from '../assets/Icon2.png'
import Ico3 from '../assets/Icon3.png'
import Icon4 from '../assets/Donut.png'
import Taom5 from '../assets/Product1.png'
import Taom6 from '../assets/Product2.png'
import Taom7 from '../assets/Product3.png'
import Taom8 from '../assets/Product4.png'
import Taom9 from '../assets/Product5.png'
import { FaAngleLeft } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa";
import Fod1 from '../assets/Fod1.png'
import Fod2 from '../assets/Fod2.png'
import Fod3 from '../assets/Fod3.png'
import Fod4 from '../assets/Fod4.png'
import Fod5 from '../assets/Fod5.png'
import Fod6 from '../assets/Fod6.png'
import Right from '../assets/Right.png'
import Left from '../assets/Left.png'

const Hero = () => {
  const { t } = useTranslation();

  return (
    <div>
      <section className='flex justify-center bg-[#FFB30E] items-center px-6 pt-[10px] gap-8'>
      <div className=' flex justify-between items-center w-[80%]'>
        <div>
        <h2 className=' text-5xl md:text-6xl text-white font-bold mb-4'>
          {t('hero.title')}
        </h2>
        <p className='mb-6 max-w-md text-[#504F4F]'>
          {t('hero.subtitle')}
        </p>
        <div className=' bg-white rounded-2xl flex flex-col gap-[15px] w-[580px] h-[130px]'>
            <div className=' px-[14px] flex gap-[20px] py-[14px]'>
              <button className=' px-[20px] py-[6px] rounded-[9px] flex justify-center gap-2 bg-[#F172281A]'>
                <FaMotorcycle className=' text-2xl text-[#F17228]' />
                <p className=' text-[#F17228] font-bold'>
                  {t('hero.delivery')}
                </p>
              </button>
              <button className=' px-[20px] py-[6px] rounded-[9px] flex justify-center gap-2 '>
                <FaShoppingBag className=' text-xl text-[#757575]' />
                <p className=' text-[#757575] font-bold'>
                  {t('hero.pickup')}
                </p>
              </button>
            </div>
            <div className=' flex relative items-center gap-[30px] pl-[14px] '>
              <FaLocationDot className=' text-[#FF7474] text-2xl absolute left-[20px]' />
              <input className=' py-[8px] pl-[50px] w-[65%] bg-[#F5F5F5] rounded-[9px]' type="text" placeholder={t('hero.addressPlaceholder')} />
              <button className=' bg-[#ff7322] flex items-center gap-[10px] justify-center py-[8px] px-[10px] w-[25%] rounded-[8px]'>
                <FaSearch className=' text-white' />
                <p className=' text-white font-bold'>
                  {t('hero.findFood')}
                </p>
              </button>
            </div>
        </div>
      </div>
       <img className=' w-[700px]' src={Rolton} alt="" />
      </div>
      </section>


      <div>
        <div className=' w-[100%] py-[80px] gap-[20px] flex justify-center'>
          <div className=' flex flex-col gap-[30px] items-start w-[290px]'>
          <img src={Taom1} className=' w-[100%] rounded-xl' alt="" />
          <p className=' font-bold text-[#424242]'>
                {t('card.title')}              
          </p>
          <p className=' w-[47%] py-[7px] rounded-[9px] flex justify-center gap-2 bg-[#fe5d0047] text-[#F17228] font-bold text-[14px]' >{t('card.remaining', { count: 6 })}</p>
        </div>
        <div className=' flex flex-col gap-[30px] items-start w-[290px]'>
          <img src={Taom2} className=' w-[100%]' alt="" />
          <p className=' font-bold text-[#424242]'>
                {t('card.title')}
          </p>
          <p className=' w-[47%] py-[7px] rounded-[9px] flex justify-center gap-2 bg-[#fe5d0047] text-[#F17228] font-bold text-[14px]' >{t('card.remaining', { count: 6 })}</p>
        </div>
        <div className=' flex flex-col gap-[30px] items-start w-[290px]'>
          <img src={Taom3} className=' w-[100%]' alt="" />
          <p className=' font-bold text-[#424242]'>
                {t('card.title')}
          </p>
          <p className=' w-[47%] py-[7px] rounded-[9px] flex justify-center gap-2 bg-[#fe5d0047] text-[#F17228] font-bold text-[14px]' >{t('card.remaining', { count: 7 })}</p>
        </div>
        <div className=' flex flex-col gap-[30px] items-start w-[290px]'>
          <img src={Taom4} className=' w-[100%]' alt="" />
          <p className=' font-bold text-[#424242]'>
                {t('card.title')}
          </p>
          <p className=' w-[47%] py-[7px] rounded-[9px] flex justify-center gap-2 bg-[#fe5d0047] text-[#F17228] font-bold text-[14px]' >{t('card.remaining', { count: 8 })}</p>
        </div>
      </div>
      </div>
      <div className=' w-full py-[50px] h-[100vh] bg-gradient-to-b from-[#fff7e7] to-[#fffdf9]'>
        <h1 className=' text-center text-[#F17228] text-4xl font-bold'>
           {t('howItWorks.title')}
        </h1>
        <div className=' flex justify-center my-[100px]'>
          <div className=' flex w-[300px] h-[150px] flex-col justify-center items-center text-center'>
            <img className=' w-[120px]' src={Icon1} alt="" />
            <p className=' font-bold text-[#434343]'>{t('howItWorks.steps.select.title')}</p>
            <p className=' font-[100] w-[90%] text-[#434343] ' >{t('howItWorks.steps.select.desc')}</p>
          </div>
          <div className=' flex w-[300px] h-[150px] flex-col justify-center items-center text-center'>
            <img className=' w-[120px]' src={Icon2} alt="" />
            <p className=' font-bold text-[#434343]'>{t('howItWorks.steps.order.title')}</p>
            <p className=' font-[100] w-[90%]  text-[#434343] '>{t('howItWorks.steps.order.desc')}</p>
          </div>
          <div className=' flex w-[300px] h-[150px] flex-col justify-center items-center text-center'>
            <img className=' w-[120px]' src={Icon3} alt="" />
           <p className=' font-bold text-[#434343]'>{t('howItWorks.steps.pay.title')}</p>
            <p className=' font-[100] w-[90%]  text-[#434343] '>{t('howItWorks.steps.pay.desc')}</p>
          </div>
          <div className=' flex w-[300px] h-[150px] flex-col justify-center items-center text-center'>
            <img className=' w-[150px]' src={Icon4} alt="" />
            <p className=' font-bold text-[#434343]'>{t('howItWorks.steps.enjoy.title')}</p>
            <p className=' font-[100] w-[100%]  text-[#434343] '>{t('howItWorks.steps.enjoy.desc')}</p>
          </div>
        </div>
        <h1 className=' text-center text-[#212121] text-4xl font-bold'>
           {t('popularItems.title')}
        </h1>

        <div className=' flex justify-center items-center gap-[50px]'>
          <button className=' rounded-[50%] flex justify-center items-center bg-[#FAAA01] w-[50px] h-[50px] flex justify-center items-center p-[20px] text-[white]'>
             <FaAngleLeft />
          </button>
        <div className=' w-[100%] py-[80px] gap-[20px] flex justify-center'>
           <div className=' flex flex-col gap-[8px] items-start w-[200px]'>
          <img src={Taom5} className=' w-[100%] rounded-xl' alt="" />
          <p className=' font-bold text-[#424242]'>
                {t('popularItems.foods.cheese_burger.title')}              
              </p>
              <p className=' font-bold flex justify-center items-center text-[#FAAA01]'>
                <FaLocationDot/>
                {t('popularItems.foods.cheese_burger.restaurant')}              
              </p>
              <p>
                {t('popularItems.foods.cheese_burger.price')}  
              </p>
              <p className=' w-[100%] py-[7px] rounded-[9px] flex justify-center gap-2 bg-[#F17228] text-white font-bold text-[14px]' >{t('popularItems.orderNow')}</p>
            </div>
          <div className=' flex flex-col gap-[8px] items-start w-[200px]'>
          <img src={Taom6} className=' w-[100%] rounded-xl' alt="" />
         <p className=' font-bold text-[#424242]'>
                {t('popularItems.foods.toffes_cake.title')}              
          </p>
              <p className=' font-bold flex justify-center items-center text-[#FAAA01]'>
                <FaLocationDot/>
                {t('popularItems.foods.toffes_cake.restaurant')}              
              </p>
              <p>
                {t('popularItems.foods.toffes_cake.price')}  
              </p>
              <p className='w-[100%] py-[7px] rounded-[9px] flex justify-center gap-2 bg-[#F17228] text-white font-bold text-[14px]' >{t('popularItems.orderNow')}</p>
            </div>
        <div className=' flex flex-col gap-[8px] items-start w-[200px]'>
          <img src={Taom7} className=' w-[100%]' alt="" />
          <p className=' font-bold text-[#424242]'>
                {t('popularItems.foods.dancake.title')}              
          </p>
              <p className=' font-bold flex justify-center items-center text-[#FAAA01]'>
                <FaLocationDot/>
                {t('popularItems.foods.dancake.restaurant')}              
              </p>
              <p>
                {t('popularItems.foods.dancake.price')}  
              </p>
              <p className=' w-[100%] py-[7px] rounded-[9px] flex justify-center gap-2 bg-[#F17228] text-white font-bold text-[14px]' >{t('popularItems.orderNow')}</p>
            </div>
        <div className=' flex flex-col gap-[8px] items-start w-[200px]'>
          <img src={Taom8} className=' w-[100%]' alt="" />
          <p className=' font-bold text-[#424242]'>
                {t('popularItems.foods.crispy_sandwitch.title')}              
          </p>
              <p className=' font-bold flex justify-center items-center text-[#FAAA01]'>
                <FaLocationDot/>
                {t('popularItems.foods.crispy_sandwitch.restaurant')}              
              </p>
              <p>
                {t('popularItems.foods.crispy_sandwitch.price')}  
              </p>
              <p className=' w-[100%] py-[7px] rounded-[9px] flex justify-center gap-2 bg-[#F17228] text-white font-bold text-[14px]' >{t('popularItems.orderNow')}</p>
            </div>
        <div className=' flex flex-col gap-[8px] items-start w-[200px]'>
          <img src={Taom9} className=' w-[100%]' alt="" />
          <p className=' font-bold text-[#424242]'>
                {t('popularItems.foods.thai_soup.title')}              
          </p>
              <p className=' font-bold flex justify-center items-center text-[#FAAA01]'>
                <FaLocationDot/>
                {t('popularItems.foods.thai_soup.restaurant')}              
              </p>
              <p>
                {t('popularItems.foods.thai_soup.price')}  
              </p>
          <p className=' w-[100%] py-[7px] rounded-[9px] flex justify-center gap-2 bg-[#F17228] text-white font-bold text-[14px]' >{t('popularItems.orderNow')}</p>
        </div>
          </div>
          <button className=' rounded-[50%] bg-[#FAAA01] w-[50px] p-[20px] h-[50px] flex justify-center items-center text-[white]'>
           <FaAngleRight />
          </button>
        </div>
        <div className=' bg-[#FEFAF1] flex flex-col justify-center items-center py-[50px] gap-[40px]'>
          <div>
            <p className=' text-3xl font-bold pb-[30px]'>{t('searchByFood.title')} </p>
             </div>
          <div className=' flex justify-center gap-[40px]'>
             <div className=' flex flex-col items-center gap-[30px] font-bold text-[#424242]'>
              <img className=' w-[140px]' src={Fod1} alt="" />
              <p>{t('searchByFood.categories.pizza')} </p>
             </div>
             <div className=' flex flex-col items-center gap-[30px] font-bold text-[#424242]'>
              <img className=' w-[140px]' src={Fod2} alt="" />
              <p>{t('searchByFood.categories.burger')} </p>
             </div>
             <div className=' flex flex-col items-center gap-[30px] font-bold text-[#424242]'>
              <img className=' w-[140px]' src={Fod3} alt="" />
              <p>{t('searchByFood.categories.noodles')} </p>
             </div>
             <div className=' flex flex-col items-center gap-[30px] font-bold text-[#424242]'>
              <img className=' w-[140px]' src={Fod4} alt="" />
              <p>{t('searchByFood.categories.sub')} </p>
             </div>
             <div className=' flex flex-col items-center gap-[30px] font-bold text-[#424242]'>
              <img className=' w-[140px]' src={Fod5} alt="" />
              <p>{t('searchByFood.categories.chowmein')} </p>
             </div>
             <div className=' flex flex-col items-center gap-[30px] font-bold text-[#424242]'>
              <img className=' w-[140px]' src={Fod6} alt="" />
              <p>{t('searchByFood.categories.steak')} </p>
             </div>
            </div>
        </div>
        <div className=' flex justify-center items-center py-[70px] bg-[#FEEFD0]'>
          <div className=' bg-white flex justify-center py-[40px] px-[30px] rounded-[30px] items-center'>
               <div className=' flex items-center gap-[30px] text-3xl font-bold text-[#FB3C00]'>
                <img className=' w-[100px]'g src={Ico} alt="" />
                <p className=' w-[150px]'>{t('features.daily')} </p>
               </div>
               <div className=' flex items-center gap-[30px] text-3xl font-bold text-[#FB3C00]'>
                <img className=' w-[100px]' src={Ico2} alt="" />
                <p className=' w-[150px]'>{t('features.live')} </p>
               </div>
               <div className=' flex items-center gap-[30px] text-3xl font-bold text-[#FB3C00]'>
                <img className=' w-[100px]' src={Ico3} alt="" />
                <p className=' w-[150px]'>{t('features.quick')} </p>
               </div>
            </div>
        </div>
        <div className=' flex flex-col bg-[#eeeeee] items-center py-[50px] justify-center'>
          <div className=' flex items-center bg-[white] pl-[40px] rounded-2xl gap-[30px]'>
            
            <div className=''>
              <h1 className=' text-4xl w-[400px] font-bold pb-[20px] text-[#FFB30E]'>{t('deals.crispy.title')} </h1>
              <p className=' text-[#616161B0] pb-[20px] w-[70%]'>{t('deals.crispy.desc')}</p>
              <button className=' w-[63%] flex justify-center items-center justify-center bg-[#FF8A00]
                 rounded-[8px] text-white py-[10px]
              '>{t('deals.button')}</button>
            </div>
            <img className=' w-[600px] rounded-[_0_14px_14px_0]' src={Right} alt="" />
          </div>
          <div className=' flex items-center bg-[white] pr-[40px] rounded-2xl mt-[40px] gap-[30px]'>
            <img className=' w-[600px] rounded-[_14px_0px_0_14px]' src={Left} alt="" />
            <div>
              <h1 className=' text-4xl w-[400px] font-bold pb-[20px] text-[#FFB30E]'>{t('deals.crispy.title')} </h1>
              <p className=' text-[#616161B0] pb-[20px] w-[70%]'>{t('deals.crispy.desc')}</p>
              <button className=' w-[63%] flex justify-center items-center justify-center bg-[#FF8A00]
                 rounded-[8px] text-white py-[10px]
              '>{t('deals.button')}</button>
            </div>
          </div>
        </div>
        <footer className=' bg-[#212121] py-[80px] flex justify-around text-[white] items-center'>
          <div className=' flex justify-center gap-[60px]'>
            <div>
            <h1 className=' pb-[20px] font-bold'>{t('footer.company')}</h1>
            <h1>{t('footer.fields.about')}</h1>
            <h1>{t('footer.fields.team')}</h1>
            <h1>{t('footer.fields.careers')}</h1>
            <h1>{t('footer.fields.blog')}</h1>
            </div>
            <div>
           <h1 className=' pb-[20px] font-bold'>{t('footer.contact')}</h1>
            <h1>{t('footer.fields.help')}</h1>
            <h1>{t('footer.fields.partner')}</h1>
            <h1>{t('footer.fields.ride')}</h1>
            
            </div>
             <div>
            <h1 className=' pb-[20px] font-bold'>{t('footer.legal')}</h1>
            <h1>{t('footer.fields.terms')}</h1>
            <h1>{t('footer.fields.refund')}</h1>
            <h1>{t('footer.fields.privacy')}</h1>
            <h1>{t('footer.fields.cookie')}</h1>
            </div>
          </div>
          
          <div className=' flex flex-col gap-[10px]'>
            <h1>Follow Us</h1>
              <div className=' flex  items-center gap-4'>
              <img className=' w-[30px]' src={Ico} alt="" />
              <img className=' w-[30px]' src={Ico2} alt="" />
              <img className=' w-[30px]' src={Ico3} alt="" />
            </div>
            <h1>{t('footer.subscribe')}</h1>
            <div className=' flex gap-[10px]'>
              <input className=' bg-[gray] py-[10px] rounded-[8px] pl-[10px]' type="text" placeholder={t('footer.inputPlaceholder')} />
              <button 
                       
                        className='bg-[orange] shadow-[orange]  rounded-[8px] w-[110px] h-[50px] shadow-[0px_5px_9px_0px] px-3 rounded text-[white] flex items-center gap-[10px]'
                      >
                      
                        Login
                      </button>
            </div>
            </div>
        </footer>
      </div>
      
    </div>
  )
}

export default Hero
