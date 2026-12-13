# BATCH-13 — Política multimedia y asset E2E de prueba

- **SPEC:** [SPEC-03](../specs/SPEC-03-product-foundations.md)
- **Estado:** completed
- **Objetivo:** Definir la política de assets multimedia (rutas, formatos, dev/prod, caché) y demostrar un extremo a extremo: al menos un asset imagen/audio/video accesible por HTTPS desde la API en dev y consumible en Android (Wi‑Fi).

## Alcance

- Documento de **política de assets** (convención de IDs/rutas, formatos objetivo, original/procesado/publicado, reglas de caché AV vs metadatos).
- Cierre de **DF-03-01** (almacenamiento media dev y candidato producción, con Plan B documentado).
- **Pipeline dev:** assets de prueba servidos por la API (carpeta estática o equivalente) y procedimiento/script documentado.
- **Consumo móvil:** pantalla o ruta de integración que usa URLs reales (no hardcode de payload editorial completo).

## Exclusiones

- Modelo Prisma de contenido editorial con referencias media en DB (BATCH-14).
- CDN multi-región, CMS de assets, inventario Muladhara masivo (STAGE-04+).
- Offline AV download masivo MVP (solo reglas escritas + streaming en prueba).
- Spikes SPEC-02 como entregable (solo referencia técnica expo-audio/video).

## Issues

- [BATCH-13-ISSUE-01](../issues/BATCH-13.md#batch-13-issue-01-media-asset-policy-and-df-03-01) — Media asset policy and DF-03-01 — [GitHub #9](https://github.com/3urega/camino/issues/9)
- [BATCH-13-ISSUE-02](../issues/BATCH-13.md#batch-13-issue-02-dev-https-media-pipeline-and-sample-assets) — Dev HTTPS media pipeline and sample assets — [GitHub #10](https://github.com/3urega/camino/issues/10)
- [BATCH-13-ISSUE-03](../issues/BATCH-13.md#batch-13-issue-03-android-e2e-media-consumption-in-mobile) — Android E2E media consumption in mobile — [GitHub #11](https://github.com/3urega/camino/issues/11)

## Fuentes

- **[MEDIA-ASSET-POLICY.md](../03-engineering/MEDIA-ASSET-POLICY.md)** — política y DF-03-01 (ISSUE-01)
- [Evidencia batch-13](../evidence/SPEC-03/batch-13/README.md)
- SPEC-03 § Multimedia (BATCH-13), criterios de aceptación §2 y §5
- STAGE-03 §2 Gestión de recursos multimedia
- SPEC-02 CLOSURE-REPORT (expo-audio/video GO)