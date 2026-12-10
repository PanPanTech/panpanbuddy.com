(function(){
  var toggle=document.querySelector('.lc-menu-toggle');
  var links=document.querySelector('.lc-links');
  if(toggle && links){
    toggle.addEventListener('click',function(){
      var open=links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  function track(name, parameters) {
    if (typeof window.gtag === 'function') window.gtag('event', name, parameters);
  }

  document.addEventListener('click', function (event) {
    if (event.target instanceof Element && event.target.closest('a[href^="mailto:"]')) {
      track('contact_click', { contact_method: 'email' });
    }
  });

  var form = document.querySelector('[data-inquiry-form]');
  if (form) {
    var button = form.querySelector('button[type="submit"]');
    var status = form.querySelector('[data-inquiry-status]');
    var topics = { product: 'Product', concept: 'Design Lab concept', wholesale: 'Wholesale', other: 'Other' };
    var params = new URLSearchParams(window.location.search);
    var topic = params.get('topic');
    var conceptParam = (params.get('concept') || '').trim().slice(0, 80);
    if (Object.hasOwn(topics, topic)) form.elements.topic.value = topic;
    if (conceptParam && !form.elements.message.value.trim()) {
      form.elements.message.value = 'Interested in Design Lab concept: ' + conceptParam + '\n';
    }

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      if (button.disabled) return;

      var fields = new FormData(form);
      var name = String(fields.get('name')).trim();
      var message = String(fields.get('message')).trim();
      var enquiryType = String(fields.get('topic'));
      if (name.length < 2 || !message || !Object.hasOwn(topics, enquiryType)) {
        status.textContent = 'Enter a name of at least two characters, a topic and a message.';
        return;
      }

      button.disabled = true;
      status.textContent = 'Sending your enquiry…';
      var controller = new AbortController();
      var timeout = window.setTimeout(function () { controller.abort(); }, 15000);
      try {
        var response = await fetch(form.dataset.endpoint, {
          method: 'POST',
          credentials: 'omit',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            name: name,
            email: String(fields.get('email')).trim(),
            country: String(fields.get('country')).trim(),
            company: String(fields.get('company')).trim(),
            product_interest: enquiryType === 'concept'
              ? (conceptParam ? 'Design Lab: ' + conceptParam : 'Design Lab concepts')
              : (enquiryType === 'other' ? 'Little Companions' : 'KAKALOOM KKL25001'),
            message: topics[enquiryType] + ' enquiry:\n' + message,
            site_domain: 'www.panpanbuddy.com',
            page_url: 'https://www.panpanbuddy.com/contact.html',
            page_title: 'Contact Little Companions',
            language: 'en'
          })
        });
        var result = response.ok ? await response.json() : null;
        if (!result || result.ok !== true ||
            (result.zoho !== 'success' && result.feishu !== 'success')) throw new Error('Enquiry not confirmed');
        form.reset();
        status.textContent = 'Your enquiry has been received.';
        track('generate_lead', { enquiry_type: enquiryType, contact_method: 'form' });
      } catch (error) {
        status.textContent = error.name === 'AbortError'
          ? 'We could not confirm receipt. You can email us using the link on this page.'
          : 'Your enquiry could not be sent. Your answers are still here. Try again or email us.';
      } finally {
        window.clearTimeout(timeout);
        button.disabled = false;
      }
    });

    checkInquiryAvailability();
  }

  async function checkInquiryAvailability() {
    var controller = new AbortController();
    var timeout = window.setTimeout(function () { controller.abort(); }, 5000);
    try {
      var response = await fetch(form.dataset.endpoint + '/status', {
        cache: 'no-store',
        credentials: 'omit',
        signal: controller.signal
      });
      if (!response.ok) return;
      var status = await response.json();
      if (status.accepting !== true) return;
      form.hidden = false;
    } catch (_) {
      // The email link is always available, including when the endpoint is offline.
    } finally {
      window.clearTimeout(timeout);
    }
  }

  document.querySelectorAll('.lc-concept-visual').forEach(function(wrap){
    var main=wrap.querySelector('.lc-concept-main');
    if(!main) return;
    var thumbs=wrap.querySelectorAll('.lc-concept-thumb');
    thumbs.forEach(function(btn,i){
      if(i===0) btn.classList.add('is-active');
      btn.addEventListener('click',function(){
        var src=btn.getAttribute('data-src');
        if(src){ main.src=src; }
        thumbs.forEach(function(b){ b.classList.remove('is-active'); });
        btn.classList.add('is-active');
      });
    });
  });
})();
