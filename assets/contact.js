for(const link of document.querySelectorAll('a[data-mail-user]')){
  link.href='mailto:'+link.dataset.mailUser+'@'+link.dataset.mailDomain;
  link.hidden=false;
}
