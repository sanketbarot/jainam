/**
 * JAY AMBE DECORATORS - Quote & Enquiry Handling (js/enquiry.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  const enquiryForm = document.getElementById('enquiryForm');

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('clientName')?.value.trim() || 'Not specified';
      const phone = document.getElementById('clientPhone')?.value.trim() || 'Not specified';
      const eventType = document.getElementById('eventType')?.value || 'Decoration Enquiry';
      const eventDate = document.getElementById('eventDate')?.value || 'To be decided';
      const venue = document.getElementById('venueLocation')?.value.trim() || 'Ognaj / Ahmedabad';
      const guests = document.getElementById('expectedGuests')?.value.trim() || 'N/A';
      const message = document.getElementById('clientMessage')?.value.trim() || 'Please share packages and decoration catalogue.';

      // Format WhatsApp Message
      const waText = 
        `🌸 *New Decoration Enquiry - Jay Ambe Decorators* 🌸\n\n` +
        `👤 *Name:* ${name}\n` +
        `📞 *Phone:* ${phone}\n` +
        `🎉 *Event Type:* ${eventType}\n` +
        `📅 *Event Date:* ${eventDate}\n` +
        `📍 *Venue / Location:* ${venue}\n` +
        `👥 *Expected Guests:* ${guests}\n` +
        `📝 *Requirement / Vision:*\n${message}\n\n` +
        `_Sent via Jay Ambe Decorators Official Website_`;

      const encodedMsg = encodeURIComponent(waText);
      const waUrl = `https://wa.me/916358111321?text=${encodedMsg}`;

      // Open WhatsApp
      window.open(waUrl, '_blank');

      // Provide visual feedback
      const submitBtn = enquiryForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.innerHTML = `✓ Enquiry Sent to WhatsApp!`;
      submitBtn.style.background = '#25D366';
      submitBtn.style.color = '#FFFFFF';

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
        submitBtn.style.color = '';
        enquiryForm.reset();
      }, 4000);
    });
  }
});
