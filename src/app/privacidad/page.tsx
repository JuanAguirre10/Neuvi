import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { NEUVI_WHATSAPP, formatPhone, neuviContactLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo Neuvi trata los datos personales de sus clientes y de los pacientes que ellos registran, conforme a la Ley N.º 29733.",
};

const whatsapp = (
  <a href={neuviContactLink("Hola, tengo una consulta sobre mis datos personales en Neuvi.")} target="_blank" rel="noopener noreferrer">
    {formatPhone(NEUVI_WHATSAPP)}
  </a>
);

const SECTIONS: LegalSection[] = [
  {
    id: "roles",
    title: "Quién es responsable de cada dato",
    body: (
      <>
        <p>En Neuvi hay dos tipos de datos personales, y la responsabilidad sobre cada uno es distinta:</p>
        <ul>
          <li>
            <strong>Datos de los usuarios de Neuvi</strong> (psicólogos, administradores y personal de recepción): Neuvi es
            el titular del banco de datos y decide cómo se tratan, según esta política.
          </li>
          <li>
            <strong>Datos de los pacientes</strong> que cada psicólogo o centro registra en la plataforma: el psicólogo o
            centro es el titular del banco de datos y el responsable de su tratamiento. Neuvi actúa como{" "}
            <strong>encargado del tratamiento</strong>: guarda y procesa esos datos solo para prestar el servicio y según
            las instrucciones del cliente. No los usa para fines propios.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "datos",
    title: "Qué datos tratamos",
    body: (
      <>
        <p>
          <strong>De los usuarios:</strong> nombre, correo electrónico, celular, contraseña (guardada cifrada, nunca en
          texto plano), rol, especialidad y número de colegiatura cuando se registran, la fecha del último acceso y los
          datos del consultorio o centro (nombre, dirección, teléfono, correo y RUC si se ingresa). También guardamos el
          historial de la suscripción: plan, facturas y pagos.
        </p>
        <p>
          <strong>De los pacientes</strong> (registrados por el cliente): datos de identificación y contacto, apoderado en
          el caso de menores de edad, contacto de emergencia, citas, paquetes de sesiones y pagos, y la{" "}
          <strong>historia clínica y las notas de evolución</strong>. La información de salud es un{" "}
          <strong>dato sensible</strong> según la Ley N.º 29733 y recibe la protección reforzada que se describe abajo.
        </p>
      </>
    ),
  },
  {
    id: "finalidades",
    title: "Para qué usamos los datos",
    body: (
      <ul>
        <li>Prestar el servicio: agenda, fichas de pacientes, historia clínica, paquetes, pagos, avisos y reportes.</li>
        <li>Crear y administrar la cuenta, dar soporte y gestionar la suscripción y su facturación.</li>
        <li>Comunicarnos con el cliente sobre su cuenta, normalmente por WhatsApp.</li>
        <li>Mejorar Neuvi a partir de métricas agregadas de uso (por ejemplo, cantidad de citas o de pacientes por cuenta).</li>
      </ul>
    ),
  },
  {
    id: "lo-que-no-hacemos",
    title: "Lo que no hacemos",
    body: (
      <ul>
        <li>No vendemos ni alquilamos datos personales.</li>
        <li>No usamos los datos de los pacientes para publicidad ni para ningún fin distinto de prestar el servicio.</li>
        <li>
          El equipo de Neuvi <strong>no accede a datos personales ni clínicos de los pacientes</strong>. Para administrar
          las cuentas solo ve cifras agregadas, como la cantidad de pacientes o de citas.
        </li>
        <li>Los recordatorios y avisos por WhatsApp nunca incluyen información clínica.</li>
      </ul>
    ),
  },
  {
    id: "datos-de-salud",
    title: "Protección de la información clínica",
    body: (
      <>
        <ul>
          <li>
            La historia clínica y las notas de evolución solo las ve el <strong>psicólogo tratante</strong> del paciente.
            Ni la recepción ni la administración del centro pueden verlas.
          </li>
          <li>
            Cada cambio de psicólogo tratante queda registrado (quién lo hizo, cuándo y entre quiénes), y nadie puede
            asignarse a sí mismo un paciente con historia clínica escrita por otro profesional.
          </li>
          <li>Los datos de cada consultorio o centro están separados de los de las demás cuentas.</li>
        </ul>
        <p>
          El cliente es responsable de informar a sus pacientes y de obtener su consentimiento (o el de su apoderado,
          en el caso de menores de edad) antes de registrar sus datos en Neuvi.
        </p>
      </>
    ),
  },
  {
    id: "proveedores",
    title: "Dónde se guardan los datos",
    body: (
      <>
        <p>
          Neuvi funciona sobre proveedores de infraestructura en la nube: <strong>Vercel</strong> (alojamiento de la
          aplicación) y <strong>Neon</strong> (base de datos PostgreSQL). Sus servidores están en{" "}
          <strong>Estados Unidos</strong>, por lo que el uso de Neuvi implica una transferencia internacional de datos
          (flujo transfronterizo) hacia ese país. Estos proveedores solo alojan la información y no la usan para fines
          propios.
        </p>
        <p>
          Toda la comunicación viaja cifrada por HTTPS y la base de datos está cifrada en reposo por el proveedor.
        </p>
      </>
    ),
  },
  {
    id: "seguridad",
    title: "Medidas de seguridad",
    body: (
      <ul>
        <li>Las contraseñas se guardan con un algoritmo de cifrado de un solo sentido (bcrypt).</li>
        <li>La sesión se mantiene con una cookie firmada que no es accesible desde JavaScript.</li>
        <li>Cada usuario accede solo a lo que su rol necesita (administración, psicólogo o recepción).</li>
        <li>
          Una cuenta suspendida o cancelada no puede ingresar, pero sus datos no se borran mientras se resuelve su
          situación.
        </li>
      </ul>
    ),
  },
  {
    id: "conservacion",
    title: "Cuánto tiempo los conservamos",
    body: (
      <>
        <p>
          Conservamos los datos mientras la cuenta esté vigente. Si el cliente cancela su suscripción, los conservamos
          hasta 12 meses para permitir la reactivación y luego los eliminamos. El cliente puede pedir antes una copia de su
          información o su eliminación.
        </p>
        <p>
          El plazo de conservación de las historias clínicas lo define el psicólogo o centro, según la normativa
          sanitaria y profesional que le aplique.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <>
        <p>Neuvi solo usa cookies estrictamente necesarias para mantener la sesión iniciada:</p>
        <ul>
          <li>
            <strong>neuvi_session</strong>: sesión de los usuarios de consultorios y centros. Dura 7 días.
          </li>
          <li>
            <strong>neuvi_admin_session</strong>: sesión del equipo interno de Neuvi. Dura 12 horas.
          </li>
        </ul>
        <p>No usamos cookies de publicidad ni de seguimiento de terceros.</p>
      </>
    ),
  },
  {
    id: "derechos",
    title: "Tus derechos",
    body: (
      <>
        <p>
          Puedes ejercer tus derechos de <strong>acceso, rectificación, cancelación y oposición</strong> (derechos ARCO), y
          revocar tu consentimiento, escribiéndonos al WhatsApp {whatsapp}. Responderemos dentro de los plazos que
          establece la ley.
        </p>
        <p>
          Si eres <strong>paciente</strong> de un psicólogo o centro que usa Neuvi, dirige tu solicitud a ese profesional
          o centro, que es el responsable de tus datos. Neuvi lo ayudará a atenderla.
        </p>
        <p>
          Si consideras que no se atendió tu solicitud, puedes acudir a la Autoridad Nacional de Protección de Datos
          Personales del Ministerio de Justicia y Derechos Humanos.
        </p>
      </>
    ),
  },
  {
    id: "menores",
    title: "Menores de edad",
    body: (
      <p>
        Las cuentas de Neuvi son solo para profesionales y personal mayores de edad. Los datos de pacientes menores de
        edad los registra el psicólogo o centro, con el consentimiento de sus padres o apoderado.
      </p>
    ),
  },
  {
    id: "cambios",
    title: "Cambios en esta política",
    body: (
      <p>
        Si modificamos esta política, publicaremos la nueva versión en esta página con su fecha de actualización y
        avisaremos a los clientes por WhatsApp cuando el cambio sea relevante.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Ley N.º 29733 · Protección de datos personales"
      title="Política de privacidad"
      intro={
        <p>
          Esta política explica cómo Neuvi, la plataforma de gestión para psicólogos independientes y centros
          psicológicos, trata los datos personales conforme a la Ley N.º 29733, Ley de Protección de Datos Personales, y
          su reglamento. Complementa los <Link href="/terminos">Términos y condiciones</Link> del servicio.
        </p>
      }
      sections={SECTIONS}
      related={{ href: "/terminos", label: "Términos y condiciones" }}
    />
  );
}
