// One client = one copy of this folder. Change only this file.
window.PROJECT = {
  sample: true, // false for a real client
  client: 'Sample Bakery',
  project: 'Animated website with online shop',
  contact: 'BlackCore Studio',
  whatsapp: '', // digits with country code, like 60123456789. Empty hides the button
  // which stage is running now: 0 = the first, 6 = everything finished
  now: 2,
  stages: [
    {name: 'Agreement and deposit', date: '2027-01-04', note: 'Signed and received. Thank you!'},
    {name: 'Kickoff call', date: '2027-01-05', note: 'We agreed on the style, pages and dates.'},
    {name: 'Design and build', date: '2027-01-11', note: 'We are building your home page and shop.'},
    {name: 'First preview', date: '2027-01-12', note: 'You get a private link to open on your phone.'},
    {name: 'Your changes', date: '2027-01-15', note: 'Two rounds included. Send one list per round.'},
    {name: 'Launch', date: '2027-01-18', note: 'You approve, pay the balance, and the website goes live.'},
  ],
  // what the client still has to send
  needs: [
    {name: 'Logo', got: true},
    {name: 'Product photos', got: true},
    {name: 'Price list', got: false, by: '2027-01-08'},
    {name: 'Opening hours and address', got: false, by: '2027-01-08'},
  ],
  // newest first
  updates: [
    {date: '2027-01-07', text: 'The home page design is finished. Next is the shop page.'},
    {date: '2027-01-05', text: 'Great kickoff call. We are going with the warm, handmade style you liked.'},
    {date: '2027-01-04', text: 'Deposit received. Your project has started.'},
  ],
  // add url: 'https://…' when there is something to open. No prices or private papers here: this page is a public link
  files: [
    {name: 'Website preview', note: 'Ready on 12 January'},
    {name: 'Agreement and invoice', note: 'Sent to you on WhatsApp'},
  ],
};
