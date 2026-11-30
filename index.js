// Elimina cada noche los envíos (libro y archivo) que no se aprobaron
// y tienen más de 30 días, incluidos los que están en la papelera.
// Requiere el plan Blaze de Firebase y desplegar con: firebase deploy --only functions

const { onSchedule } = require('firebase-functions/v2/scheduler');
const admin = require('firebase-admin');

admin.initializeApp();

const DIAS = 30;
const COLECCIONES = ['libro', 'archivo'];

exports.purgarEnviosVencidos = onSchedule(
  { schedule: 'every day 03:00', timeZone: 'America/Hermosillo' },
  async () => {
    const db = admin.firestore();
    const corte = admin.firestore.Timestamp.fromMillis(Date.now() - DIAS * 24 * 3600 * 1000);
    let total = 0;

    for (const col of COLECCIONES) {
      const snap = await db.collection(col).where('creado', '<', corte).limit(400).get();
      const pendientes = snap.docs.filter(d => d.get('aprobado') !== true);

      for (let i = 0; i < pendientes.length; i += 200) {
        const lote = pendientes.slice(i, i + 200);
        const batch = db.batch();
        lote.forEach(d => {
          batch.delete(d.ref);
          batch.set(db.collection('bitacora').doc(), {
            accion: 'purga_automatica',
            col,
            id: d.id,
            resumen: 'Envío vencido a ' + DIAS + ' días',
            por: 'sistema',
            en: admin.firestore.FieldValue.serverTimestamp()
          });
        });
        await batch.commit();
        total += lote.length;
      }
    }
    console.log('Envíos vencidos eliminados: ' + total);

   
    const corte90 = admin.firestore.Timestamp.fromMillis(Date.now() - 90 * 24 * 3600 * 1000);
    let nix = 0;
    for (;;) {
      const snap = await db.collection('nixFeedback').where('creado', '<', corte90).limit(400).get();
      if (snap.empty) break;
      for (let i = 0; i < snap.docs.length; i += 400) {
        const batch = db.batch();
        snap.docs.slice(i, i + 400).forEach(d => batch.delete(d.ref));
        await batch.commit();
        nix += Math.min(400, snap.docs.length - i);
      }
    }
    console.log('Registros de NIX eliminados: ' + nix);
  }
);
