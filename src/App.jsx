import { useState } from 'react';

const PRIVACY_URL = '/privacidad.html';
const initial = {
  nombre: '', nacimiento: '', actividad: '', tipoIngreso: '', codigoPostal: '',
  hogar: 'individual', personas: '1', emergencia: '', vida: '', seguridadSocial: '', institucionSalud: '', imssVinculo: '', imssModalidad: '', gmmPrivado: '', retiro: '',
  comentario: ''
};
const questions = [
  { title: 'Primero, conozcamos tu situación', text: 'La estrategia debe partir de las personas que generan los ingresos y de la forma en que se organiza tu hogar.' },
  { title: 'Tu respaldo ante imprevistos', text: 'Queremos conocer qué tan preparado está tu hogar para mantener su estabilidad si los ingresos se interrumpen.' },
  { title: 'Tu protección y tu futuro', text: 'Revisaremos qué tienes cubierto y dónde podría existir una oportunidad de fortalecer tu estrategia.' }
];
function Field({ label, children }) { return <label className="field"><span>{label}</span>{children}</label>; }
function PrivacyGate({ onContinue }) {
  const [noticeRead, setNoticeRead] = useState(false);
  const [financialConsent, setFinancialConsent] = useState(false);
  const [marketing, setMarketing] = useState(false);
  return <div className="privacy-backdrop" role="dialog" aria-modal="true" aria-labelledby="privacy-title">
    <section className="privacy-modal">
      <div className="eyebrow">ANTES DE COMENZAR</div>
      <h2 id="privacy-title">Tu información merece cuidado.</h2>
      <p>Isaí Martínez, persona física que opera como IMA Planning, con domicilio en San Juan de Aragón 530, Jazmín 104, DM Nacional, Gustavo A. Madero, Ciudad de México, C.P. 07450, tratará los datos que compartas para elaborar tu diagnóstico patrimonial y, si lo solicitas, dar seguimiento a una asesoría.</p>
      <p>Podemos solicitar datos de identificación, contacto, ocupación, ingresos, información financiera y patrimonial. En este formulario no solicitamos datos de salud.</p>
      <p>Los datos financieros y patrimoniales requieren tu consentimiento expreso. No enviaremos tus respuestas a un servidor en esta versión: se procesan en tu navegador y puedes descargar un resumen.</p>
      <p>Consulta el <a href={PRIVACY_URL} target="_blank" rel="noreferrer">Aviso de Privacidad Integral</a>. Para ejercer tus derechos ARCO, revocar tu consentimiento o limitar el uso de tus datos, escribe a <a href="mailto:isaimartinez@imaplanning.com">isaimartinez@imaplanning.com</a>.</p>
      <label className="consent"><input type="checkbox" checked={noticeRead} onChange={e=>setNoticeRead(e.target.checked)} /> He leído y tengo disponible el Aviso de Privacidad.</label>
      <label className="consent"><input type="checkbox" checked={financialConsent} onChange={e=>setFinancialConsent(e.target.checked)} /> Otorgo mi consentimiento expreso para que IMA Planning trate los datos financieros y patrimoniales que proporcione para elaborar y dar seguimiento al diagnóstico solicitado.</label>
      <label className="consent optional"><input type="checkbox" checked={marketing} onChange={e=>setMarketing(e.target.checked)} /> Acepto recibir información y contenidos de IMA Planning. (Opcional)</label>
      <button disabled={!noticeRead || !financialConsent} onClick={()=>onContinue({marketing, acceptedAt:new Date().toISOString()})}>Continuar al diagnóstico</button>
      <div className="privacy-foot">Puedes cerrar esta ventana sin proporcionar información.</div>
    </section>
  </div>;
}
function App() {
  const [consent, setConsent] = useState(null);
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initial);
  const [done, setDone] = useState(false);
  const update = (key) => (e) => setData(v => ({ ...v, [key]: e.target.value }));
  const next = () => setStep(s => Math.min(2, s + 1));
  const back = () => setStep(s => Math.max(0, s - 1));
  const submit = (e) => { e.preventDefault(); setDone(true); };
  const exportSummary = () => {
    const lines = [
      'IMA PLANNING | DIAGNÓSTICO PATRIMONIAL INICIAL', '',
      `Nombre: ${data.nombre}`, `Fecha de nacimiento: ${data.nacimiento}`,
      `Actividad: ${data.actividad}`, `Tipo de ingreso: ${data.tipoIngreso}`,
      `Código postal: ${data.codigoPostal}`, `Asesoría: ${data.hogar}`,
      `Personas que generan ingresos: ${data.personas}`, '',
      `Fondo de emergencias: ${data.emergencia}`, `Seguro de vida: ${data.vida}`,
      `Institución pública de salud: ${data.seguridadSocial}`, `Institución: ${data.institucionSalud || 'No aplica'}`, `Vinculación IMSS: ${data.imssVinculo || 'No aplica'}`, `Modalidad IMSS: ${data.imssModalidad || 'No aplica'}`, `Gastos médicos privados (GMM): ${data.gmmPrivado}`, `Retiro: ${data.retiro}`,
      `Comentario: ${data.comentario}`, `Consentimiento registrado en navegador: ${consent?.acceptedAt || 'No disponible'}`,
      `Aceptó comunicaciones informativas: ${consent?.marketing ? 'Sí' : 'No'}`, '',
      'Este documento es un resumen de respuestas, no una recomendación ni cotización.'
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href = url; a.download = 'ima-diagnostico-inicial.txt'; a.click(); URL.revokeObjectURL(url);
  };
  if (!consent) return <><main className="shell"><header className="top"><div className="brand">IMA <b>PLANNING</b></div><span className="tag">MÁS QUE SEGUROS</span></header><section className="card"><div className="eyebrow">DIAGNÓSTICO PATRIMONIAL INICIAL</div><h1>Conoce dónde estás para decidir hacia dónde avanzar.</h1><p className="intro">Antes de iniciar, revisa cómo se tratará tu información.</p></section></main><PrivacyGate onContinue={setConsent}/></>;
  if (done) return <main className="shell"><section className="card success"><div className="brand">IMA <b>PLANNING</b></div><div className="eyebrow">DIAGNÓSTICO INICIAL</div><h1>Gracias, {data.nombre}.</h1><p>Ya tenemos una primera referencia de tu situación. El siguiente paso es revisar tus respuestas contigo y entender qué es lo más importante para tu hogar.</p><p className="note">Este formulario no almacena ni envía tus respuestas a un servidor. Por ahora, puedes descargar un resumen para compartirlo con tu asesor.</p><button onClick={exportSummary}>Descargar resumen</button><button className="secondary" onClick={() => {setData(initial);setStep(0);setDone(false);setConsent(null)}}>Iniciar de nuevo</button></section></main>;
  return <main className="shell"><header className="top"><div className="brand">IMA <b>PLANNING</b></div><span className="tag">MÁS QUE SEGUROS</span></header><section className="card"><div className="eyebrow">DIAGNÓSTICO PATRIMONIAL INICIAL</div><div className="progress"><span style={{width:`${(step+1)*33.333}%`}} /></div><div className="step-label">PASO {step+1} DE 3</div><h1>{questions[step].title}</h1><p className="intro">{questions[step].text}</p><form onSubmit={submit}>
    {step===0 && <><div className="grid"><Field label="¿Cómo te llamas?"><input required value={data.nombre} onChange={update('nombre')} placeholder="Nombre completo" /></Field><Field label="Fecha de nacimiento"><input required type="date" value={data.nacimiento} onChange={update('nacimiento')} /></Field><Field label="¿A qué te dedicas?" ><input required value={data.actividad} onChange={update('actividad')} placeholder="Tu actividad principal" /></Field><Field label="¿Cómo recibes principalmente tus ingresos?"><select required value={data.tipoIngreso} onChange={update('tipoIngreso')}><option value="">Selecciona una opción</option><option>Trabajo por nómina</option><option>Trabajo por mi cuenta</option><option>Tengo un negocio</option><option>Ingresos variables o varias fuentes</option></select></Field><Field label="Código postal de tu domicilio"><input required inputMode="numeric" maxLength="5" pattern="[0-9]{5}" value={data.codigoPostal} onChange={update('codigoPostal')} placeholder="5 dígitos" /></Field><Field label="¿Qué tipo de asesoría buscas?"><select value={data.hogar} onChange={update('hogar')}><option value="individual">Para mí</option><option value="unidad patrimonial">Para mi hogar o familia</option></select></Field></div><Field label="¿Cuántas personas de tu hogar generan ingresos?"><select value={data.personas} onChange={update('personas')}><option>1</option><option>2</option><option>3</option><option>4 o más</option></select></Field></>}
    {step===1 && <><Field label="Si los ingresos de tu hogar se interrumpieran, ¿por cuánto tiempo podrían mantener sus gastos sin vender bienes o pedir prestado?"><select required value={data.emergencia} onChange={update('emergencia')}><option value="">Selecciona una opción</option><option>Menos de 3 meses</option><option>Entre 3 y 6 meses</option><option>Entre 6 y 12 meses</option><option>Más de 12 meses</option><option>No tenemos dinero apartado</option><option>No lo sé</option></select></Field><Field label="¿Hay algo más que debamos considerar sobre la estabilidad de tus ingresos?"><textarea value={data.comentario} onChange={update('comentario')} rows="3" placeholder="Puedes contarnos brevemente..." /></Field></>}
    {step===2 && <><Field label="Seguro de vida: ¿tú o alguien de tu hogar cuenta con un respaldo económico si fallece o queda imposibilitado para trabajar?"><select required value={data.vida} onChange={update('vida')}><option value="">Selecciona una opción</option><option>Sí, por su trabajo</option><option>Sí, contratado por cuenta propia</option><option>Cuenta con ambos</option><option>No cuenta con respaldo</option><option>No lo sé</option></select></Field><Field label="¿Cuentas con servicio médico o seguridad social de alguna institución pública?"><select required value={data.seguridadSocial} onChange={update('seguridadSocial')}><option value="">Selecciona una opción</option><option value="Sí">Sí</option><option value="No">No</option><option value="No lo sé">No lo sé</option></select></Field>
      {data.seguridadSocial === 'Sí' && <Field label="¿Qué institución te brinda el servicio médico?"><select required value={data.institucionSalud} onChange={update('institucionSalud')}><option value="">Selecciona una opción</option><option>IMSS</option><option>ISSSTE</option><option>Instituto de seguridad social estatal (ISSEMYM, ISSSTESON, ISSSTEZAC, etc.)</option><option>Servicios médicos de PEMEX</option><option>ISSFAM (SEDENA o SEMAR)</option><option>IMSS-Bienestar</option><option>Otra institución pública</option><option>No lo sé</option></select></Field>}
      {data.seguridadSocial === 'Sí' && data.institucionSalud === 'IMSS' && <Field label="¿Cómo estás incorporado al IMSS?"><select required value={data.imssVinculo} onChange={update('imssVinculo')}><option value="">Selecciona una opción</option><option value="Por un empleo">Por un empleo</option><option value="Por cuenta propia">Por cuenta propia</option></select></Field>}
      {data.seguridadSocial === 'Sí' && data.institucionSalud === 'IMSS' && data.imssVinculo === 'Por cuenta propia' && <Field label="¿Bajo qué modalidad estás incorporado?"><select required value={data.imssModalidad} onChange={update('imssModalidad')}><option value="">Selecciona una opción</option><option>Personas Trabajadoras Independientes (PTI, Modalidad 10)</option><option>Seguro de Salud para la Familia (Modalidad 33)</option><option>Otra modalidad</option><option>No lo sé</option></select></Field>}
      <Field label="Además del IMSS, ¿cuentan con Gastos Médicos Mayores privados para atención médica particular?"><select required value={data.gmmPrivado} onChange={update('gmmPrivado')}><option value="">Selecciona una opción</option><option>Sí, por prestación de mi trabajo</option><option>Sí, contratado por cuenta propia</option><option>Cuenta con cobertura laboral y póliza individual</option><option>No cuenta con GMM privado</option><option>No lo sé</option></select></Field><Field label="Retiro: ¿cómo estás preparando tus ingresos para cuando dejes de trabajar?"><select required value={data.retiro} onChange={update('retiro')}><option value="">Selecciona una opción</option><option>Solo con mi AFORE</option><option>AFORE y ahorro adicional para el retiro</option><option>Fondo de retiro por mi trabajo</option><option>Ahorro o inversiones por mi cuenta</option><option>Todavía no he comenzado</option><option>No lo sé</option></select></Field></>}
    <div className="actions">{step>0 && <button type="button" className="secondary" onClick={back}>Regresar</button>}{step<2 ? <button type="button" onClick={next}>Continuar</button> : <button type="submit">Terminar diagnóstico</button>}</div>
  </form></section><footer>IMA Planning · La estrategia comienza por entender tu situación. · <a href={PRIVACY_URL} target="_blank" rel="noreferrer">Aviso de privacidad</a></footer></main>;
}
export default App;