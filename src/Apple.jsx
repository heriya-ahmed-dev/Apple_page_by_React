import React,{useState,useEffect} from 'react';
import './style.css';
import logo1 from '././images/icons/logo.png'
import logo2 from './images/icons/search-icon.png'
import logo3 from './images/icons/cart.png'						
import logo4 from './images/icons/watch-series5-logo.png'
import logo5 from './images/icons/apple-card-logo.png'
import logo6 from './images/icons/apple-tv-logo.png'
import logo7 from './images/icons/servant-logo.png'
import logo8 from './images/icons/16.png'
import image1 from './images/home/mac-laptop.jpg'
import image2 from './images/home/iphone11-bg.jpg'
import image3 from './images/home/iphone11-pro-bg.jpg'
import image4 from './images/home/watch-series-5.jpg'
import image5 from './images/home/apple-card.jpg'
import image6 from './images/home/apple-tv-background.jpg'
import image7 from './images/home/air-pods.jpg'
import AppleVideos from './Applevideos';

function ApplePage(){
   return(

	<div className="outer-wrapper"> 
		<header className="header-wrapper">
			<div className="internal-wrapper"> 
				<div className="header-links-wrapper">
					<ul>
						<li className="logo-link"><a href="/"><img src={logo1} alt ="Apple Logo"/></a></li>
						<li><a href="/mac/">Mac</a></li>
						<li><a href="#">iphone</a></li>
						<li><a href="#">ipad</a></li>
						<li><a href="#">watch</a></li>
						<li><a href="#">tv</a></li>
						<li><a href="#">Music</a></li>
						<li><a href="#">Support</a></li>
						<li className="search-link"><a href="/search/"><img src={logo2}/></a></li>
						<li className="cart-link"><a href="/cart/"><img src={logo3}/></a></li>
					</ul>					
				</div>
			</div>
		</header>

		<section className="main-highlight-wrapper">
			<div className="internal-wrapper"> 
				<div className="model">
					16-inch model
				</div>

				<div className="product-title">
					MacBook Pro
				</div>

				<div className="brief-description">
					The best for the brightest.
				</div>

				<div className="links-wrapper">
					<ul>
						<li><a href="">Learn more</a></li>
						<li><a href="">Buy</a></li>
					</ul> 
				</div>

				<div className="main-image-wrapper">
					<img src={image1} alt="macbook pro"/>
				</div>

			</div>
		</section> 

		<section className="second-hightlight-wrapper white">
			<div className="internal-wrapper">
				<div className="title-wraper">
					iPhone 11 Pro 
				</div> 

				<div className="description-wrapper">
					Pro cameras. Pro display. Pro performance.
				</div>

				<div className="price-wrapper">
					From $24.95/mo. or $599 with trade‑in.
				</div>

				<div className="links-wrapper">
					<ul>
						<li><a href="">Learn more</a></li>
						<li><a href="">Buy</a></li>
					</ul> 
					<div>
						<img src={image2}/>
					</div>
				</div>
			</div>
		</section>

		<section className="third-highlight-wrapper black">
			<div className="internal-wrapper">
				<div className="title-wraper">
					iPhone 11 
				</div> 
				<div className="description-wrapper">
					Just the right amount of everything.
				</div>
				<div className="price-wrapper">
					From $16.62/mo. or $399 with trade‑in.
				</div>
				<div className="links-wrapper">
					<ul>
						<li><a href="">Learn more</a></li>
						<li><a href="">Buy</a></li>
					</ul> 
					<div>
						<img src={image3}/>
					</div>
				</div>
			</div>
		</section>




		
		<section className="fourth-heghlight-wrapper white">
			<div className="left-side-wrapper">
				<div className="top-logo-wrapper">
					<div className="logo-wrapper">
						<img src={logo4}/>
					</div>
				</div>
				<div className="description-wraper">
					With the new Always-On Retina display.
				</div>
				<div className="links-wrapper">
					<ul>
						<li><a href="">Learn more</a></li>
						<li><a href="">Buy</a></li>
					</ul> 
					<div>
						<img src={image4}/>
					</div>
				</div>
			</div>
			<div className="right-side-wrapper">
				<div className="top-logo-wrapper">
					<div className="logo-wrapper">
						<img src={logo5}/>
					</div>
				</div>
				<div className="description-wraper">
					Get 3% Daily Cash on purchases from Apple using Apple Card.
				</div>
				<div className="links-wrapper">
					<ul>
						<li><a href="">Learn more</a></li>
						<li><a href="">Buy</a></li>
					</ul> 
					<div>
						<img src={image5}/>
					</div>
				</div>
			</div>	
		</section>

		<section className="fifth-heghlight-wrapper gap white"> 
			<div className="left-side-wrapper">
				<div className="top-logo-wrapper">
					<div className="logo-wrapper">
						<img src={logo6}/>
					</div>
					<div>
						<img src={image6}/>
					</div>
				</div>

				<div className="tvshow-logo-wraper narrow">
					<img src={logo7}/>
				</div>
	
			</div>
			<div className="right-side-wrapper">
				<div className="top-logo-wrapper">
					<div className="logo-wrapper">
						AirPods Pro
					</div>
				</div>

				<div className="description-wraper">
					Magic like you’ve never heard.
				</div>

				<div className="links-wrapper">
					<ul>
						<li><a href="">Learn more</a></li>
						<li><a href="">Buy</a></li>
					</ul> 
					<div>
						<img src={image7}/>
					</div>
				</div>
			</div>	
		</section>
		

		      
		        <h1 className='center'>Videos Bout Apple Company</h1>

      
					<div>
			            <AppleVideos/>
						<div className='center'>
		                 <h3>Description</h3>
		                  <p className='desc'>I integrated the Apple YouTube videos into my React project using the YouTube Data API.
The application fetches the latest videos dynamically using fetch() inside the useEffect hook.
Each video’s videoId from the API response is used to generate an embedded YouTube player with an iframe.
The videos are displayed in a responsive layout using CSS Flexbox/Grid.
Since the data comes directly from the official Apple YouTube channel, the videos are automatically self-updating whenever new content is uploaded.</p>
					    </div>
	 				</div>




		<footer className="footer-wrapper">
			<div className="internal-wrapper"> 
				<div className="upper-text-container">
					1. Trade In: Trade‑in values vary. iPhone 11 and iPhone 11 Pro promotional pricing is after trade‑in of iPhone 8 Plus and iPhone X in good condition. Additional trade‑in values require purchase of a new iPhone, subject to availability and limits. Must be at least 18. Apple or its trade-in partners reserve the right to refuse or limit any Trade In transaction for any reason. In‑store trade‑in requires presentation of a valid, government-issued photo ID (local law may require saving this information). Sales tax may be assessed on full value of new iPhone. Additional terms from Apple or Apple’s trade-in partners may apply. Monthly pricing: Available to qualified customers and requires 0% APR, 24‑month installment loan with Citizens One, and iPhone activation with AT&amp;T, Sprint, T‑Mobile, or Verizon. <a href="#"> Full terms apply</a>.
				</div>
				<div className="footer-links-wrapper"> 
					<div className="links-wrapper-1">
						<h3>Shop and Learn</h3>
						<ul>
							<li><a href="#">Mac</a></li>
							<li><a href="#">iPad</a></li>
							<li><a href="#">iPhone</a></li>
							<li><a href="#">Watch</a></li>
							<li><a href="#">TV</a></li>
							<li><a href="#">Music</a></li>
							<li><a href="#">AirPods</a></li>
							<li><a href="#">HomePod</a></li>
							<li><a href="#">iPod touch</a></li>
							<li><a href="#">Accessories</a></li>
							<li><a href="#">Gift Cards</a></li>
						</ul>
					</div> 
					<div className="links-wrapper-2">
						<h3>Services</h3>
						<ul>
							<li><a href="#">Apple Music</a></li>
							<li><a href="#">Apple News+</a></li>
							<li><a href="#">Apple TV+</a></li>
							<li><a href="#">Apple Arcade</a></li>
							<li><a href="#">Apple Card</a></li>
							<li><a href="#">iCloud</a></li>
						</ul>
						<h3>Account</h3>
						<ul>
							<li><a href="#">Manage Your Apple ID</a></li>
							<li><a href="#">Apple Store Account</a></li>
							<li><a href="#">iCloud.com</a></li>
						</ul>					
					</div> 
					<div className="links-wrapper-3">
						<h3>Apple Store</h3>
						<ul>
							<li><a href="#">Find a Store</a></li>
							<li><a href="#">Genius Bar</a></li>
							<li><a href="#">Today at Apple</a></li>
							<li><a href="#">Apple Camp</a></li>
							<li><a href="#">Field Trip</a></li>
							<li><a href="#">Apple Store App</a></li>
							<li><a href="#">Refurbished and Clearance</a></li>
							<li><a href="#">Financing</a></li>
							<li><a href="#">Apple Trade In</a></li>
							<li><a href="#">Order Status</a></li>
							<li><a href="#">Shopping Help</a></li>
						</ul>
					</div> 
					<div className="links-wrapper-4">
						<h3>For Business</h3>
						<ul>
							<li><a href="#">Apple and Business</a></li>
							<li><a href="#">Shop for Business</a></li>
						</ul>		
						<h3>For Education</h3>
						<ul>
							<li><a href="#">Apple and Education</a></li>
							<li><a href="#">Shop for College</a></li>
						</ul>
						<h3>For Healthcare</h3>
						<ul>
							<li><a href="#">Manage Your Apple ID</a></li>
							<li><a href="#">Apple Store Account</a></li>
							<li><a href="#">iCloud.com</a></li>
						</ul>	
						<h3>For Government</h3>
						<ul>
							<li><a href="#">Apple and Education</a></li>
							<li><a href="#">Shop for College</a></li>
						</ul>
					</div> 

					<div className="links-wrapper-5">
						<h3>Apple Values</h3>
						<ul>
							<li><a href="#">Find a Store</a></li>
							<li><a href="#">Genius Bar</a></li>
							<li><a href="#">Today at Apple</a></li>
							<li><a href="#">Apple Camp</a></li>
							<li><a href="#">Field Trip</a></li>
							<li><a href="#">Apple Store App</a></li>
						</ul>
						<h3>About Apple</h3>
						<ul>
							<li><a href="#">Find a Store</a></li>
							<li><a href="#">Genius Bar</a></li>
							<li><a href="#">Today at Apple</a></li>
							<li><a href="#">Apple Camp</a></li>
							<li><a href="#">Field Trip</a></li>
							<li><a href="#">Apple Store App</a></li>
						</ul>						
					</div> 
				</div>
				<div className="my-apple-wrapper"> 
					More ways to shop: <a href="#">Find an Apple Store</a> or <a href="#">other retailer</a> near you. Or call 1-800-MY-APPLE.
				</div>
				<div className="copyright-wrapper">
					<div className="copyright">
						Copyright © 2019 Apple Inc. All rights reserved.
					</div>
					<div className="footer-links-terms">
						<ul>
							<li><a href="#">Privacy Policy</a></li>
							<li><a href="#">Terms of Use</a></li>
							<li><a href="#">Sales and Refunds</a></li>
							<li><a href="#">Legal</a></li>
							<li><a href="#">Site Map</a></li>
						</ul>
					</div>
					<div className="footer-country">
						<div className="flag-wrapper"><img src={logo8}/></div> <div class="footer-country-name">United States</div> 
					</div>
				</div>
			</div>
		</footer> 
	</div>
   )
}

export default ApplePage;