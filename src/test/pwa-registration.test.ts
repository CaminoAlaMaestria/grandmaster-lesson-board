import { describe, expect, it } from "vitest";

import { shouldRefuseServiceWorker } from "@/lib/pwa";

// La caché sin internet solo debe activarse en la app publicada.
// En la vista previa de Lovable o en el servidor de desarrollo quedaría
// una copia vieja sirviendo páginas obsoletas.
describe("Registro del service worker", () => {
  it("se niega en la vista previa de Lovable", () => {
    expect(shouldRefuseServiceWorker("id-preview--10915215-2efc-4515-9e4d-dddbeb63d154.lovable.app")).toBe(true);
    expect(shouldRefuseServiceWorker("preview-2--abc123.lovable.app")).toBe(true);
    expect(shouldRefuseServiceWorker("preview--abc123.gptengineer.run")).toBe(true);
  });

  it("se niega en el entorno de desarrollo y en las vistas de trabajo", () => {
    expect(shouldRefuseServiceWorker("project--10915215-2efc-4515-9e4d-dddbeb63d154-dev.lovable.app")).toBe(true);
    expect(shouldRefuseServiceWorker("lovableproject.com")).toBe(true);
    expect(shouldRefuseServiceWorker("algo.lovableproject-dev.com")).toBe(true);
    expect(shouldRefuseServiceWorker("beta.lovable.dev")).toBe(true);
  });

  it("se puede apagar con ?sw=off", () => {
    expect(shouldRefuseServiceWorker("grandmaster-lesson-board.lovable.app", "?sw=off")).toBe(true);
  });

  it("sí se registra en la app publicada y en un dominio propio", () => {
    expect(shouldRefuseServiceWorker("grandmaster-lesson-board.lovable.app")).toBe(false);
    expect(shouldRefuseServiceWorker("clases.ejemplo.es", "?sw=off")).toBe(true);
    expect(shouldRefuseServiceWorker("clases.ejemplo.es", "?otro=1")).toBe(false);
  });
});
