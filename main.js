// main.js
$(function(){
  // set year
  $('#year, #year2').text(new Date().getFullYear());

  // modal
  $('#showModal').on('click', function(){
    $('#bioModal').attr('aria-hidden', 'false');
  });
  $('.modal-close, #bioModal').on('click', function(e){
    if (e.target !== this) return; // only close when backdrop or button clicked
    $('#bioModal').attr('aria-hidden', 'true');
  });

  // hamburger for small screens
  $('.hamburger').on('click', function(){
    const expanded = $(this).attr('aria-expanded') === 'true';
    $(this).attr('aria-expanded', !expanded);
    $('.nav').toggle();
  });

  // scroll to resume (demo)
  $('#scrollResume').on('click', function(e){
    window.location.href = 'resume.html';
  });

  // theme toggle (persist in localStorage)
  const themeKey = 'resume_theme';
  function applyTheme(){
    if (localStorage.getItem(themeKey) === 'dark'){
      $('body').addClass('dark');
    } else {
      $('body').removeClass('dark');
    }
  }
  applyTheme();
  $('#themeToggle').on('click', function(){
    const cur = localStorage.getItem(themeKey) === 'dark' ? 'light' : 'dark';
    localStorage.setItem(themeKey, cur);
    applyTheme();
  });

  // print resume
  $('#printResume').on('click', function(){
    window.print();
  });

  // accessibility: close modal on Esc
  $(document).on('keydown', function(e){
    if (e.key === 'Escape') $('#bioModal').attr('aria-hidden','true');
  });
});
