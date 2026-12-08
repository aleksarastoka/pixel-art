// Pravila za proveru polja u Vuetify formama (kao taskRules u vezbi 7):
// pravilo vraca true kad je vrednost ispravna, a u suprotnom poruku o gresci.

export const usernameRules = [
  (v: string) => !!v || 'Korisničko ime je obavezno',
  (v: string) => (v.length >= 2 && v.length <= 32) || 'Korisničko ime mora imati od 2 do 32 karaktera',
]

export const passwordRules = [
  (v: string) => !!v || 'Lozinka je obavezna',
  (v: string) => (v.length >= 8 && v.length <= 128) || 'Lozinka mora imati od 8 do 128 karaktera',
]

export const pictureNameRules = [
  (v: string) => !!v.trim() || 'Ime crteža je obavezno',
  (v: string) => v.trim().length <= 40 || 'Ime crteža može imati najviše 40 karaktera',
]
