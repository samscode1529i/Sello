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
import denim from '../../assets/images/denim.png'
import cluse from '../../assets/images/cluse.png'
import asos from '../../assets/images/asos.png'
import strap from '../../assets/images/strap.png'
import waist from '../../assets/images/waist.png'
import ruffle from '../../assets/images/ruffle.png'
import break3 from '../../assets/images/Group 29.png'
import pre1 from '../../assets/images/pre1.png'
import pre2 from '../../assets/images/pre2.png'
import pre3 from '../../assets/images/pre3.png'
import f1 from '../../assets/images/foot1.png'
import f2 from '../../assets/images/foot2.png'
import f3 from '../../assets/images/foot3.png'
import f4 from '../../assets/images/foot4.png'
import f5 from '../../assets/images/foot5.png'
import f6 from '../../assets/images/foot6.png'
import f7 from '../../assets/images/foot7.png'
import f8 from '../../assets/images/foot8.png'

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
                            <div className='shop'>
                                <p className='price'>$10.00</p>
                                <span>ADD</span>
                            </div>
                        </div>
                    </div>
                    <div className="item">
                        <img src={ gBeanie }/>
                        <div className='tag'>
                            <p className='title'>Grey Beanie</p>
                            <div className='shop'>
                                <p className='price'>$10.00</p>
                                <span>ADD</span>
                            </div>
                        </div>
                    </div>
                    <div className="item">
                        <img src={ kline }/>
                        <div className='tag'>
                            <p className='title'>Celvin Kline Sweatpants</p>
                            <div className='shop'>
                                <p className='price'>$10.00</p>
                                <span>ADD</span>
                            </div>
                        </div>
                    </div>
                    <div className="item">
                        <img src={ leather }/>
                        <div className='tag'>
                            <p className='title'>Pink Leather Watch</p>
                            <div className='shop'>
                                <p className='price'>$10.00</p>
                                <span>ADD</span>
                            </div>
                        </div>
                    </div>
                    <div className="item">
                        <img src={ cyan }/>
                        <div className='tag'>
                            <p className='title'>Cyan Boheme</p>
                            <div className='shop'>
                                <p className='price'>$10.00</p>
                                <span>ADD</span>
                            </div>
                        </div>
                    </div>
                    <div className="item">
                        <img src={ woleen }/>
                        <div className='tag'>
                            <p className='title'>Woleen Tee</p>
                            <div className='shop'>
                                <p className='price'>$10.00</p>
                                <span>ADD</span>
                            </div>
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
                            <img src={ denim }/>
                        </div>
                        <div className='tag'>
                            <p className='title'>Cuffed Beanie</p>
                            <div className='shop'>
                                <p className='price'>$10.00</p>
                                <span>ADD</span>
                            </div>
                        </div>
                    </div>

                    <div className="item">
                        <div>
                            <img src={ cluse }/>
                        </div>
                        <div className='tag'>
                            <p className='title'>Cuffed Beanie</p>
                            <div className='shop'>
                                <p className='price'>$10.00</p>
                                <span>ADD</span>
                            </div>
                        </div>
                    </div>

                    <div className="item">
                        <div>
                            <img src={ asos }/>
                        </div>
                        <div className='tag'>
                            <p className='title'>Cuffed Beanie</p>
                            <div className='shop'>
                                <p className='price'>$10.00</p>
                                <span>ADD</span>
                            </div>
                        </div>
                    </div>

                    <div className="item">
                        <div>
                            <img src={ strap }/>
                        </div>
                        <div className='tag'>
                            <p className='title'>Cuffed Beanie</p>
                            <div className='shop'>
                                <p className='price'>$10.00</p>
                                <span>ADD</span>
                            </div>
                        </div>
                    </div>

                    <div className="item">
                        <div>
                            <img src={ waist }/>
                        </div>
                        <div className='tag'>
                            <p className='title'>Cuffed Beanie</p>
                            <div className='shop'>
                                <p className='price'>$10.00</p>
                                <span>ADD</span>
                            </div>
                        </div>
                    </div>

                    <div className="item">
                        <div>
                            <img src={ ruffle }/>
                        </div>
                        <div className='tag'>
                            <p className='title'>Cuffed Beanie</p>
                            <div className='shop'>
                                <p className='price'>$10.00</p>
                                <span>ADD</span>
                            </div>
                        </div>
                    </div>
                </div>



                

                
            </div>

            <div className="break-2">
                <img src={ break3 } alt="" />
                <h2>
                    SUBSCRIBE NOW
                </h2>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
                <div>
                    <input type="text" placeholder='Enter The Email Adress' />
                    <button>Subscribe</button>
                </div>
            </div>


            <div className="body--story">


                <div className='side'>
                    <div className='side-line'>
                        <h3>OUR STORY</h3>
                        <span></span>
                        <h3 className='number'>04</h3>
                    </div>
                </div>
                <div className='story-items'>
                    <div className="story-item">
                        <img src={ pre1 } />
                        <h5>Gallery: The names of the slave</h5>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting.</p>
                        
                        <button className='underline-btn'>READ MORE</button>
                    </div>
                    <div className="story-item">
                        <img src={ pre2 } />
                        <h5>Gallery: The names of the slave</h5>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting.</p>
                        
                        <button className='underline-btn'>READ MORE</button>

                    </div>
                    <div className="story-item">
                        <img src={ pre3 } />
                        <h5>Gallery: The names of the slave</h5>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting.</p>
                        
                        <button className='underline-btn'>READ MORE</button>
                    </div>
                </div>
            </div>

            <div className="image-line-container">
                <div className="image-line">
                    <img src={f1} alt="" />
                </div>
                <div className="image-line">
                    <img src={f2} alt="" />
                </div>
                <div className="image-line">
                    <img src={f3} alt="" />
                </div>
                <div className="image-line">
                    <img src={f4} alt="" />
                </div>
                <div className="image-line">
                    <img src={f5} alt="" />
                </div>
                <div className="image-line">
                    <img src={f6} alt="" />
                </div>
                <div className="image-line">
                    <img src={f7} alt="" />
                </div>
                <div className="image-line">
                    <img src={f8} alt="" />
                </div>
            </div>

            <div className="sections">
                <div className='section-wrap'>
                    <div className='content'>
                        <h4>WOMEN</h4>
                        <a href="#">Dresses</a>
                        <a href="#">Blouses</a>
                        <a href="#">Swimmers</a>
                        <a href="#">Sharee</a>
                    </div>
                    <div className='content'>
                        <h4>MEN</h4>
                        <a href="#">Accessories</a>
                        <a href="#">T-shirts</a>
                        <a href="#">Jumpers</a>
                        <a href="#">Jackets</a>
                        
                    </div>
                    <div className='content'>
                        <h4>KIDS</h4>
                        <a href="#">Shoes</a>
                        <a href="#">Accessories</a>
                        <a href="#">Blouses</a>
                        <a href="#">Shirts</a>
                        
                    </div>
                    <div className='content'>
                        <h4>TOYS</h4>
                        <a href="#">Plush</a>
                        <a href="#">Teddies</a>
                        <a href="#">Cuddly Toys</a>
                        <a href="#">Plushies</a>
                        
                    </div>
                    <div className='content'>
                        <h4>FURNIURE</h4>
                        <a href="#">Chairs</a>
                        <a href="#">Tables</a>
                        <a href="#">Beds Toys</a>
                        <a href="#">Chandaliers</a>
                        
                    </div>
                    <div className='content'>
                        <h4>JEWELRY</h4>
                        <a href="#">Necklaces</a>
                        <a href="#">Earrings</a>
                        <a href="#">Rings</a>
                        <a href="#">Belly Piercings</a>
                        
                    </div>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Body