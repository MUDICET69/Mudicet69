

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
  }
);