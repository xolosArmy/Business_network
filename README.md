# xolosArmy Network / Civilización Tonalli

Sitio estático de [xolosarmy.xyz](https://xolosarmy.xyz/): identidad, herramientas del ecosistema, censo del linaje, artículos y documentos de la comunidad.

## Estructura

- `index.html`: portada, accesos al ecosistema y censo.
- `ecosystem/index.html`: atlas 3D y directorio de herramientas.
- `js/network-scene.mjs` y `js/network-math.mjs`: renderer WebGL nativo y geometría.
- `js/portal.mjs`: carga progresiva del atlas y del censo.
- `js/census.mjs`: lectura y presentación segura de los datos publicados.
- `css/network.css`: tema compartido de las once páginas del portal.
- `components/`: fuentes de la cabecera y pie compartidos; sus copias están incluidas en el HTML para no depender de JavaScript.
- `blog/`: artículos; su índice enlaza todos los documentos existentes.
- `data/`: archivos publicados por el Oráculo. No se generan en el navegador.

No hay instalación de dependencias ni paso de build. El hosting debe servir esta carpeta desde la raíz y los `.mjs` con un tipo MIME de JavaScript. Se conserva el dominio configurado en `CNAME`.

Para revisar localmente, cualquier servidor estático es suficiente, por ejemplo `python3 -m http.server 8000`. Abrir HTML como `file://` no permite cargar los módulos y JSON de la misma forma que el hosting.

## Verificación

Requiere Python 3.9+ y Node.js 20+; no usa paquetes externos ni GitHub Actions.

```sh
python3 tools/site_seo.py
node --test tools/network.test.mjs
node --check js/network-scene.mjs
node --check js/network-math.mjs
node --check js/portal.mjs
node --check js/census.mjs
git diff --check
```

Cuando se añade o elimina una página, actualizar sus metadatos y el directorio correspondiente, y regenerar el sitemap:

```sh
python3 tools/site_seo.py --write-sitemap
```

El auditor excluye fragmentos de `components/` y no inventa fechas `lastmod`. Distingue errores de las imágenes sociales ausentes que ya existían en el repositorio.

El detalle del rediseño, su auditoría, las pruebas realizadas y las comprobaciones pendientes en navegador están en [docs/3d-seo-review.md](docs/3d-seo-review.md).

## Integridad de código de xolosArmy Network

**Se admiten pull requests en todos los repositorios de xolosArmy.** Para que una fusión sea oficial, Dirección debe autorizarla con una firma de Tonalli Wallet verificable con la dirección de `xolosarmy.xec` registrada en el [RICA-001](https://ecash.mx/gobernanza/rica-001/). Una fusión sin esa firma o cuya firma no pueda verificarse con esa dirección se considera no autorizada.

<details>
<summary>Declaración oficial firmada del 2 de enero de 2027 · Tonalli Wallet</summary>

La firma adjunta acredita esta política. Cada fusión requiere su propia autorización.

```json
{
  "format": "tonalli-signed-message",
  "version": "1.0",
  "scheme": "ecash-signed-message-secp256k1",
  "address": "ecash:qzdq0q65fwnt94rlcph5kllj0xcry6e0v58zrgp7a3",
  "publicKey": "03d752bda9a941d7a8d11a5ff4f823fbad5062d322912e1d6df6de973a46fe50ba",
  "message": "DECLARACION OFICIAL DE INTEGRIDAD DE CODIGO - xolosArmy Network\nFecha: 2027-01-02\nAlcance: Todos los repositorios existentes en el GitHub de xolosArmy\nDireccion eCash: ecash:qzdq0q65fwnt94rlcph5kllj0xcry6e0v58zrgp7a3\nAlias: xolosarmy.xec\n\nPor medio de la presente, declaro que los Pull Requests (PR) estan permitidos en todos los repositorios existentes en el GitHub de xolosArmy, pero toda fusion (merge) oficial requiere autorizacion mediante una firma criptografica verificable generada desde esta cartera (ecash:qzdq0q65fwnt94rlcph5kllj0xcry6e0v58zrgp7a3, alias xolosarmy.xec) con Tonalli Wallet. Esta politica se publica como leyenda oficial en el archivo README.md de cada repositorio.\n\nCualquier fusion en los repositorios de xolosArmy que carezca de dicha firma criptografica, o cuya firma no pueda verificarse con esta direccion, no debe considerarse autorizada ni oficial.",
  "signature": "H30OYxloCAU2IhTNFxZIabcQG9AcvTp81rkCGKPZ3v7FM1DoZs0jrxVSMvEb6bMsLDsHKdkbfVdbLG7tf+oI4C0="
}
```

SHA-256 del mensaje firmado en UTF-8 (882 bytes, sin salto de línea final)

```text
12938c6f77390fee2e2e799a667f98ee9a7fe94ad67e9b2ccfa45cb5174bb64d
```

</details>
