// contact.ts — Scene 7 contact data
// Future: replace with supabase.from('contact').select('*').single()

export interface ContactData {
  email: string;
  phone: string;
  location: string;
  availability: string;
}

export const contact: ContactData = {
  email: 'venkatachalamsubramanian23@gmail.com',
  phone: '+91 944 363 7965',
  location: 'Vedasandur, Tamil Nadu, India',
  availability: 'Open to Opportunities',
};

