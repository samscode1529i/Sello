import React from 'react'
import './Body.css'
import cuffed from '../../assets/images/cuffed-beanie.png'
import gBeanie from '../../assets/images/grey-beanie.png'
import kline from '../../assets/images/celvin-kline-sweatpants.png'
import leather from '../../assets/images/pink-leather-watch.png'
import cyan from '../../assets/images/cyan-boheme.png'
import woleen from '../../assets/images/woleen-tee.png'
import break1 from '../../assets/images/break1.png'
import break2 from '../../assets/images/break2.png'


const Body = () => {
  return (
    <div>
        <div className='body'>

            <div className='body--head'>
                <ul>
                    <li><a href="#" className='t-shirts'>T-Shirt</a></li>
                    <li><a href="#">Pants</a></li>
                    <li><a href="#">Shoes</a></li>
                    <li><a href="#">Jackets</a></li>
                    <li><a href="#">Fasion</a></li>
                </ul>
                <div>
                    <button className='underline-btn'>ALL PRODUCTS</button>
                </div>
            </div>

            <div className="body--main">
                <div className='side'>
                    <div className='side-line'>
                        <h3>TRENDING</h3>
                        <span></span>
                        <h3 className='number'>02</h3>
                    </div>
                </div>
                <div className="product-grid">
                    <div className="item">
                        <div>
                            <img src={ cuffed }/>
                        </div>
                        <div className='tag'>
                            <p className='title'>Cuffed Beanie</p>
                            <p className='price'>$10.00</p>
                        </div>
                    </div>
                    <div className="item">
                        <img src={ gBeanie }/>
                        <div className='tag'>
                            <p className='title'>Grey Beanie</p>
                            <p className='price'>$15.00</p>
                        </div>
                    </div>
                    <div className="item">
                        <img src={ kline }/>
                        <div className='tag'>
                            <p className='title'>Celvin Kline Sweatpants</p>
                            <p className='price'>$36.00</p>
                        </div>
                    </div>
                    <div className="item">
                        <img src={ leather }/>
                        <div className='tag'>
                            <p className='title'>Pink Leather Watch</p>
                            <p className='price'>$36.00</p>
                        </div>
                    </div>
                    <div className="item">
                        <img src={ cyan }/>
                        <div className='tag'>
                            <p className='title'>Cyan Boheme</p>
                            <p className='price'>$36.00</p>
                        </div>
                    </div>
                    <div className="item">
                        <img src={ woleen }/>
                        <div className='tag'>
                            <p className='title'>Woleen Tee</p>
                            <p className='price'>$28.00</p>
                        </div>
                    </div>
                    
                </div>
            </div>



            <div className="body--break">
                <div className='container'>
                    <div className='left'>
                        <img src= { break1 } />
                        <div className='inside-items'>
                            <p>SUMMER SALE</p>
                            <h5>UPTO 70% OFF NOW</h5>
                            <div className='underline-btn'>
                                <button>SHOP NOW</button>
                            </div>
                        </div>
                    </div>
                    <div className='right'>
                        <img src= { break2 } />
                        <div className='inside-items'>
                            <p>NEW COLLECTION</p>
                            <h5>TRENDING T-SHIRT</h5>
                            <div className='underline-btn'>
                                <button>SHOP NOW</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="body--main">

                <div className='side'>
                    <div className='side-line'>
                        <h3>FEATURED ITEMS</h3>
                        <span></span>
                        <h3 className='number'>03</h3>
                    </div>
                </div>

                <div className="product-grid">
                    <div className="item">
                        <div>
                            <img src={ cuffed }/>
                        </div>
                        <div className='tag'>
                            <p className='title'>Cuffed Beanie</p>
                            <p className='price'>$10.00</p>
                        </div>
                    </div>
                </div>

                
            </div>

        </div>
    </div>
  )
}

export default Body