export default function Contatos({ contato }) {
  const numero = contato.telefone.replace(/\D/g, "");

  return (
    <>
      {contato.email && <a href={`mailto:${contato.email}`}>{contato.email}</a>}
      {contato.telefone && <a href={`tel:+55${numero}`}>{contato.telefone}</a>}
      {contato.linkedin && <a href={contato.linkedin}>LinkedIn</a>}
      <a href={contato.github}>GitHub</a>
    </>
  );
}
