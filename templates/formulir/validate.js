const MIN_LENGTH = 8

export function validate({ fullName = '', phone = '', email = '', password = '', confirm = '', agreed = false }) {
  const errors = {}
  const check = (field, invalid, message) => {
    if (invalid) errors[field] = message
  }
  check('fullName', !fullName.trim(), 'Nama lengkap wajib diisi.')
  check('phone', phone.replace(/\D/g, '').length < 9, 'Nomor ponsel belum lengkap. Contoh: 812 3456 7890.')
  check('email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'Email tidak valid. Contoh: nama@instansi.go.id.')
  check('password', password.length < MIN_LENGTH, `Kata sandi minimal ${MIN_LENGTH} karakter.`)
  check('confirm', !confirm || confirm !== password, 'Konfirmasi kata sandi tidak sama.')
  check('agreed', !agreed, 'Setujui Ketentuan dan Kebijakan Privasi untuk melanjutkan.')
  return errors
}
