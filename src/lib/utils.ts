export function formatarPreco(preco?: number, aPartirDe = false): string {
  if (preco === undefined) return 'Sob consulta';
  const valor = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(preco);
  return aPartirDe ? `A partir de ${valor}` : valor;
}

/** Mantém só os dígitos e garante o DDI 55 do Brasil. */
export function limparTelefone(valor: string): string {
  const digitos = valor.replace(/\D/g, '');
  if (!digitos) return '';
  return digitos.startsWith('55') && digitos.length >= 12 ? digitos : `55${digitos}`;
}

export function linkWhatsapp(telefone: string, mensagem?: string): string {
  const numero = limparTelefone(telefone);
  if (!numero) return '#contato';
  const texto = mensagem ? `?text=${encodeURIComponent(mensagem)}` : '';
  return `https://wa.me/${numero}${texto}`;
}

export function linkInstagram(valor: string): string {
  if (!valor) return '';
  if (valor.startsWith('http')) return valor;
  return `https://instagram.com/${valor.replace(/^@/, '')}`;
}
