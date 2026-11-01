// Marca de versión del build. Va en exactamente dos sitios (login y pie del menú);
// esta app no tiene login, así que solo aparece al pie del menú lateral.
export function WebVersion() {
  const version = process.env.NEXT_PUBLIC_WEB_VERSION;
  if (!version) return null;
  return (
    <p data-web-version style={{ fontSize: 11, lineHeight: 1.4, opacity: 0.6, textAlign: 'center' }}>
      Versión {version}
    </p>
  );
}
