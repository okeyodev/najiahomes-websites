// components/footer.js — footer + newsletter (demo: toast only)
import { showToast } from "../utils/index.js";
export function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  el.className = "site-footer";
  el.innerHTML = `
  <div class="container footer-grid">
    <div><a class="logo" href="index.html" style="color:#fff"><span class="logo-mark" style="background:#C5A46D;color:#142B3B">⌂</span><span>NaijaHomes<small style="color:#9FB0BA">Marketplace Demo • Nigeria</small></span></a><p style="font-size:14px;margin-top:12px">A frontend demonstration with synthetic property records across all 36 states and the Federal Capital Territory. Listings, agent details, verification labels and prices are not real.</p><p style="font-size:13px">Sample data only • No real property inventory</p></div>
    <div><h4>Discover</h4><a href="rent.html">All Listings</a><a href="explore.html">Explore Locations</a><a href="rent.html?beds=2">2-Bed Listings</a><a href="rent.html?beds=3">3-Bed Listings</a><a href="compare.html">Compare Properties</a><a href="saved.html">Saved Properties</a></div>
    <div><h4>Company</h4><a href="about.html">About Us</a><a href="contact.html">Contact</a><a href="book-inspection.html">Book an Inspection</a><a href="login.html">Sign In</a><a href="register.html">Create Account</a><a href="account.html">My Account</a></div>
    <div><h4>Stay in the loop</h4><p style="font-size:14px">Try the newsletter form. This demo does not send email or subscribe you to updates.</p><form class="newsletter" id="newsletterForm"><input type="email" required placeholder="Your email address" aria-label="Email"><button type="submit">Try demo</button></form><p style="font-size:12px;margin-top:10px">Demo form — nothing is sent or stored.</p></div>
  </div>
  <div class="container footer-bottom"><span>NaijaHomes marketplace demonstration. Synthetic data only. Prices in NGN unless you switch currency.</span><span><a href="about.html">About this demo</a> &nbsp;•&nbsp; <a href="contact.html">Contact</a></span></div>`;
  document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Demo only — no subscription or email was sent.");
    e.target.reset();
  });
}
