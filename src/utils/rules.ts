// Pravila validacije za Vuetify forme: funkcija vraca true ili poruku o gresci

// Ono sto nam treba od v-form komponente: provera svih polja pre slanja
export interface FormRef {
  validate: () => Promise<{ valid: boolean }>
}

type Rule = (value: string) => true | string

export const usernameRules: Rule[] = [
  v => !!v || 'Korisničko ime je obavezno',
  v => (v.length >= 2 && v.length <= 32) || 'Korisničko ime mora imati 2–32 karaktera',
]

export const passwordRules: Rule[] = [
  v => !!v || 'Lozinka je obavezna',
  v => (v.length >= 8 && v.length <= 128) || 'Lozinka mora imati 8–128 karaktera',
]

export const pictureNameRules: Rule[] = [
  v => !!v.trim() || 'Ime crteža je obavezno',
  v => v.length <= 40 || 'Ime može imati najviše 40 karaktera',
]
