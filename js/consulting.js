/* ===== BLACK PEARL DIGITAL — CONSULTING PAGE JS ===== */
/* Handles the contact form: composes a mailto: to gangesh@blackpearldigital.mx
   with the visitor's input, then reveals the success state.
   Front-end only — no data is stored or sent to a server. */

(function () {
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var form = document.querySelector('#form-wrapper form');
    if (!form) return;
    var wrapper = document.getElementById('form-wrapper');
    var success = document.getElementById('form-success');
    var TO = 'gangesh@blackpearldigital.mx';

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      function val(k) {
        var v = d.get(k);
        return v ? String(v).trim() : '';
      }
      var name = val('name'),
        company = val('company'),
        email = val('email'),
        phone = val('phone'),
        industry = val('industry'),
        challenge = val('challenge'),
        message = val('message');

      var subject =
        'Manufacturing Inquiry — ' +
        (challenge || 'General') +
        ' — ' +
        (company || name || 'Website');

      var lines = [
        'Name: ' + name,
        'Company: ' + company,
        'Email: ' + email,
        'Phone: ' + phone,
        'Industry: ' + industry,
        'Challenge: ' + challenge,
        '',
        'Message:',
        message
      ];

      var mailto =
        'mailto:' +
        TO +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(lines.join('\n'));

      // Open the visitor's email client with the pre-filled message.
      window.location.href = mailto;

      if (wrapper) wrapper.style.display = 'none';
      if (success) {
        success.style.display = 'block';
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
})();
