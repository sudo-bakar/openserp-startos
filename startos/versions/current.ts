import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.8.22:0',
  releaseNotes: {
    en_US: `Updates OpenSERP to 0.8.22.

**Features**

- PDF pages return their text on extraction.
- The browser recovers on its own after a crash.
- Google and Bing results are steadier and less duplicated.
- Documentation pages can keep their original layout.
- The MCP adapter gains batch extraction and stops oversized pages from flooding an agent with text.

**Action needed**

- Another service on this server that reached OpenSERP over the bridge address must now use the container's own address instead; password-free access between services is otherwise unchanged.
- Requests to the old \`/duckduckgo\` path now fail; use \`/duck\`. Scripts that pass the engine as a parameter keep working.

Full notes: https://github.com/karust/openserp/releases and https://github.com/openserpapi/mcp/releases`,
    es_ES: `Actualiza OpenSERP a 0.8.22.

**Novedades**

- Las páginas PDF devuelven su texto al extraerlas.
- El navegador se recupera solo tras un fallo.
- Los resultados de Google y Bing son más estables y menos duplicados.
- Las páginas de documentación pueden conservar su disposición original.
- El adaptador MCP añade extracción por lotes y evita que las páginas demasiado grandes saturen de texto a un agente.

**Acción necesaria**

- Otro servicio de este servidor que accediera a OpenSERP a través de la dirección del puente debe usar ahora la dirección propia del contenedor; el acceso sin contraseña entre servicios no cambia por lo demás.
- Las peticiones a la antigua ruta \`/duckduckgo\` ahora fallan; usa \`/duck\`. Los scripts que pasan el motor como parámetro siguen funcionando.

Notas completas: https://github.com/karust/openserp/releases y https://github.com/openserpapi/mcp/releases`,
    de_DE: `Aktualisiert OpenSERP auf 0.8.22.

**Neuerungen**

- PDF-Seiten liefern bei der Extraktion ihren Text.
- Der Browser erholt sich nach einem Absturz von selbst.
- Google- und Bing-Ergebnisse sind stabiler und weniger doppelt.
- Dokumentationsseiten können ihr ursprüngliches Layout behalten.
- Der MCP-Adapter erhält Stapel-Extraktion und verhindert, dass überlange Seiten einen Agenten mit Text überfluten.

**Erforderliche Maßnahme**

- Ein anderer Dienst auf diesem Server, der OpenSERP über die Bridge-Adresse erreicht hat, muss jetzt die eigene Adresse des Containers verwenden; der passwortfreie Zugriff zwischen Diensten bleibt im Übrigen unverändert.
- Anfragen an den alten Pfad \`/duckduckgo\` schlagen jetzt fehl; verwende \`/duck\`. Skripte, die die Engine als Parameter übergeben, funktionieren weiterhin.

Vollständige Hinweise: https://github.com/karust/openserp/releases und https://github.com/openserpapi/mcp/releases`,
    pl_PL: `Aktualizuje OpenSERP do wersji 0.8.22.

**Nowości**

- Strony PDF zwracają swój tekst podczas ekstrakcji.
- Przeglądarka sama wraca do sprawności po awarii.
- Wyniki Google i Bing są stabilniejsze i mniej zduplikowane.
- Strony dokumentacji mogą zachować pierwotny układ.
- Adapter MCP zyskuje ekstrakcję wsadową i chroni agenta przed zalaniem tekstem przez zbyt duże strony.

**Wymagane działanie**

- Inna usługa na tym serwerze, która łączyła się z OpenSERP przez adres mostka, musi teraz używać własnego adresu kontenera; dostęp bez hasła między usługami pozostaje bez zmian.
- Żądania do starej ścieżki \`/duckduckgo\` kończą się teraz niepowodzeniem; użyj \`/duck\`. Skrypty przekazujące silnik jako parametr nadal działają.

Pełne informacje: https://github.com/karust/openserp/releases oraz https://github.com/openserpapi/mcp/releases`,
    fr_FR: `Met à jour OpenSERP vers 0.8.22.

**Nouveautés**

- Les pages PDF renvoient leur texte à l'extraction.
- Le navigateur se rétablit seul après un plantage.
- Les résultats Google et Bing sont plus stables et moins dupliqués.
- Les pages de documentation peuvent conserver leur mise en page d'origine.
- L'adaptateur MCP gagne l'extraction par lots et empêche les pages trop grandes de noyer un agent de texte.

**Action requise**

- Un autre service de ce serveur qui joignait OpenSERP via l'adresse du pont doit désormais utiliser la propre adresse du conteneur ; l'accès sans mot de passe entre services reste par ailleurs inchangé.
- Les requêtes vers l'ancien chemin \`/duckduckgo\` échouent désormais ; utilisez \`/duck\`. Les scripts passant le moteur en paramètre continuent de fonctionner.

Notes complètes : https://github.com/karust/openserp/releases et https://github.com/openserpapi/mcp/releases`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
