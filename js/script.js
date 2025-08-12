/* Generic site script: injects phone numbers and handles whatsapp bubble click */
document.addEventListener('DOMContentLoaded', function(){
  const cfg = window.SITE_CONFIG || {};
  // Insert formatted phones
  document.querySelectorAll('[data-phone-primary]').forEach(el=>{
    el.textContent = cfg.display_phone_formatted_primary || cfg.whatsapp_primary;
    el.href = cfg.whatsapp_primary_wa_link || ('tel:' + cfg.whatsapp_primary);
  });
  document.querySelectorAll('[data-phone-secondary]').forEach(el=>{
    el.textContent = cfg.display_phone_formatted_secondary || cfg.whatsapp_secondary;
    el.href = cfg.whatsapp_secondary_wa_link || ('tel:' + cfg.whatsapp_secondary);
  });

  // WhatsApp bubble
  const bubble = document.getElementById('whatsapp-bubble');
  if(bubble && cfg.whatsapp_primary_wa_link){
    bubble.addEventListener('click', ()=> {
      window.open(cfg.whatsapp_primary_wa_link, '_blank');
    });
  }
});