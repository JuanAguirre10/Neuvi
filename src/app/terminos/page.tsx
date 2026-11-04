import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { TRIAL_LABEL } from "@/features/configuracion/plans";
import { NEUVI_WHATSAPP, formatPhone, neuviContactLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Condiciones de uso de Neuvi, la plataforma de gestión para psicólogos independientes y centros psicológicos.",
};

const whatsapp = (
  <a href={neuviContactLink()} target="_blank" rel="noopener noreferrer">
    {formatPhone(NEUVI_WHATSAPP)}
  </a>
);

const SECTIONS: LegalSection[] = [
  {
    id: "servicio",
    title: "El servicio",
    body: (
      <>
        <p>
          Neuvi es una plataforma web, por suscripción, para gestionar consultorios y centros psicológicos: agenda por
          profesional y consultorio, fichas de pacientes, historia clínica y notas de evolución, paquetes de sesiones,
          pagos, avisos de renovación, recordatorios por WhatsApp y reportes.
        </p>
        <p>
          Neuvi es una herramienta de gestión. <strong>No presta servicios de salud</strong> ni interviene en las
          decisiones clínicas, que son responsabilidad exclusiva del profesional.
        </p>
      </>
    ),
  },
  {
    id: "cuentas",
    title: "Cuentas y usuarios",
    body: (
      <ul>
        <li>
          La persona que registra la cuenta (el <strong>cliente</strong>) debe ser mayor de edad y tener facultades para
          representar al consultorio o centro. Es el administrador de la cuenta.
        </li>
        <li>
          El administrador puede agregar psicólogos, personal de recepción y otros administradores, y es responsable de
          las cuentas que crea y de desactivarlas cuando alguien deja el equipo.
        </li>
        <li>
          Cada usuario debe usar su propio acceso. Las contraseñas son personales y no deben compartirse. Si sospechas
          que alguien entró con tu cuenta, cambia tu contraseña y avísanos.
        </li>
        <li>El cliente se compromete a que los datos que registra sean verdaderos y estén actualizados.</li>
      </ul>
    ),
  },
  {
    id: "prueba",
    title: "Prueba gratuita",
    body: (
      <p>
        Toda cuenta nueva empieza con una <strong>prueba gratuita de {TRIAL_LABEL}</strong>, con acceso completo y sin
        tarjeta. Al terminar la prueba, para seguir usando Neuvi el cliente debe activar un plan. Si no lo hace, Neuvi
        puede suspender el acceso; los datos se conservan según la{" "}
        <Link href="/privacidad">Política de privacidad</Link>.
      </p>
    ),
  },
  {
    id: "planes",
    title: "Planes, precios y pagos",
    body: (
      <ul>
        <li>
          Neuvi ofrece el <strong>Plan Individual</strong>, para psicólogos que atienden por su cuenta, y el{" "}
          <strong>Plan Centro Psicológico</strong>, que se cobra por cada psicólogo activo e incluye gestión de roles y
          caja consolidada.
        </li>
        <li>
          El precio, el ciclo de facturación (mensual o anual) y cualquier descuento se acuerdan con el cliente al
          activar el plan, por WhatsApp, y quedan registrados en su cuenta.
        </li>
        <li>
          Neuvi emite una factura por periodo, con su fecha de vencimiento. Si una factura vence sin pagarse, Neuvi puede
          suspender el acceso hasta que se regularice el pago. Durante la suspensión los datos no se borran.
        </li>
        <li>Los cambios de precio se avisan con anticipación y rigen desde el periodo siguiente.</li>
      </ul>
    ),
  },
  {
    id: "cancelacion",
    title: "Cancelación",
    body: (
      <p>
        El cliente puede cancelar su suscripción en cualquier momento escribiendo al WhatsApp {whatsapp}. La cancelación
        rige al terminar el periodo ya pagado, que no se reembolsa salvo acuerdo distinto. Tras la cancelación, el
        cliente puede pedir una copia de su información.
      </p>
    ),
  },
  {
    id: "obligaciones",
    title: "Obligaciones del cliente",
    body: (
      <ul>
        <li>
          Informar a sus pacientes y obtener su consentimiento (o el de su apoderado) antes de registrar sus datos, como
          exige la Ley N.º 29733.
        </li>
        <li>
          Respetar el secreto profesional y las normas éticas de su colegio profesional en el uso de la historia clínica.
        </li>
        <li>Conservar las historias clínicas durante el plazo que le exija la normativa aplicable.</li>
        <li>
          Usar Neuvi solo para gestionar su práctica profesional, sin intentar acceder a información de otras cuentas ni
          afectar el funcionamiento de la plataforma.
        </li>
        <li>
          Los recordatorios y avisos por WhatsApp se envían desde el número del propio cliente: Neuvi solo prepara el
          mensaje. El cliente es responsable de su contenido y de contar con el permiso del paciente para escribirle.
        </li>
      </ul>
    ),
  },
  {
    id: "datos",
    title: "Datos e información del cliente",
    body: (
      <p>
        La información que el cliente registra en Neuvi le pertenece. Neuvi la trata como encargado del tratamiento,
        solo para prestar el servicio, según la <Link href="/privacidad">Política de privacidad</Link>. El equipo de Neuvi
        no accede a datos personales ni clínicos de los pacientes.
      </p>
    ),
  },
  {
    id: "disponibilidad",
    title: "Disponibilidad del servicio",
    body: (
      <p>
        Neuvi está en etapa de validación y hacemos esfuerzos razonables para que esté disponible y funcione
        correctamente. Puede haber interrupciones por mantenimiento, por mejoras o por fallas de proveedores externos
        (alojamiento, base de datos o WhatsApp). Cuando sea posible, avisaremos con anticipación.
      </p>
    ),
  },
  {
    id: "propiedad",
    title: "Propiedad intelectual",
    body: (
      <p>
        El software, la marca y el diseño de Neuvi pertenecen a su equipo fundador. La suscripción da derecho a usar la
        plataforma mientras esté vigente, pero no transfiere ningún derecho sobre ella.
      </p>
    ),
  },
  {
    id: "responsabilidad",
    title: "Limitación de responsabilidad",
    body: (
      <p>
        En la medida que lo permita la ley, Neuvi no responde por decisiones clínicas o administrativas tomadas con la
        información registrada, por datos ingresados de forma incorrecta, por el uso indebido de las cuentas del cliente
        ni por interrupciones causadas por terceros.
      </p>
    ),
  },
  {
    id: "cambios",
    title: "Cambios en estos términos",
    body: (
      <p>
        Podemos actualizar estos términos. La versión vigente estará siempre en esta página, con su fecha de
        actualización, y avisaremos a los clientes por WhatsApp cuando el cambio sea relevante. Seguir usando Neuvi
        después del aviso implica aceptar la nueva versión.
      </p>
    ),
  },
  {
    id: "ley",
    title: "Ley aplicable y contacto",
    body: (
      <p>
        Estos términos se rigen por las leyes de la República del Perú. Cualquier controversia se someterá a los jueces y
        tribunales de Lima. Para consultas, escríbenos al WhatsApp {whatsapp}.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Condiciones del servicio"
      title="Términos y condiciones"
      intro={
        <p>
          Estos términos regulan el uso de Neuvi. Al crear una cuenta o usar la plataforma, el cliente los acepta junto
          con la <Link href="/privacidad">Política de privacidad</Link>.
        </p>
      }
      sections={SECTIONS}
      related={{ href: "/privacidad", label: "Política de privacidad" }}
    />
  );
}
