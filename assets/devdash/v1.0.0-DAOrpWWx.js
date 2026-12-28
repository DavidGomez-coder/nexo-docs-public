import"../portal-Dxqvaj1b.js";import{m as e}from"../mountDocs-r_PaW6nZ.js";e({site:{id:"devdash",name:"DevDash",description:"Entorno de desarrollo integrado para terminales basado en tmux y fzf",category:"Herramientas",icon:"activity",version:"1.0.0",versions:["1.0.0"],latestPath:"devdash/",repositoryUrl:"https://github.com/DavidGomez-coder/devdash",language:"es",defaultPage:"overview",sections:[{title:"Introduccion",pages:[{id:"overview",title:"Descripcion general",description:"Que es DevDash y que problemas resuelve."}]},{title:"Uso",pages:[{id:"installation",title:"Instalacion",description:"Requisitos, instalacion y desinstalacion."},{id:"quick-start",title:"Inicio rapido",description:"Arranque, navegacion e interfaz principal."},{id:"monitor",title:"Monitor operativo",description:"Docker, Git, puertos, Kubernetes y comandos."}]},{title:"Configuracion",pages:[{id:"configuration",title:"Personalizacion",description:"Temas, layout, sesiones, teclas y comandos."},{id:"architecture",title:"Arquitectura",description:"Scripts, libreria compartida y estado persistente."}]},{title:"Mantenimiento",pages:[{id:"development",title:"Desarrollo y pruebas",description:"Entorno aislado, convenciones y ampliaciones."},{id:"troubleshooting",title:"Solucion de problemas",description:"Errores frecuentes y comprobaciones."}]}],quickLinks:[{id:"installation",description:"Instalar y actualizar DevDash"},{id:"quick-start",description:"Conocer la interfaz"},{id:"configuration",description:"Personalizar el dashboard"}],announcement:null},markdown:{overview:`## Que es DevDash

DevDash es un entorno de desarrollo integrado para terminales basado en tmux, fzf y Bash. Reune en una sola ventana la navegacion de archivos, el visor de contenido, una shell interactiva y herramientas de operacion del proyecto.

![DevDash con datos de ejemplo](./assets/dashboard.png)

## Capacidades principales

| Area            | Capacidad                                                             |
| --------------- | --------------------------------------------------------------------- |
| Archivos        | Arbol del proyecto sincronizado con el directorio de la shell         |
| Visor           | Contenido seleccionado, resaltado de sintaxis y desplazamiento        |
| Shell           | Consola interactiva situada junto a los paneles de trabajo            |
| Monitor         | Docker, Git, puertos TCP, Kubernetes y comandos personalizados        |
| Sistema         | Vista opcional con btop                                               |
| Sesion          | Restauracion de layout, foco, pestañas, directorio y estado del arbol |
| Personalizacion | Temas, colores, distribucion, atajos y comandos                       |

## Como se organiza

La interfaz tiene dos lados principales:

- **Ficheros:** alterna entre el arbol y la shell. El visor puede colocarse junto al arbol.
- **Monitor:** alterna entre el monitor operativo y btop.

Los paneles ocultos permanecen activos en una ventana de reserva. Cambiar de vista no reinicia sus procesos ni pierde su estado.

\`\`\`mermaid title="Distribucion de la interfaz"
flowchart LR
    subgraph Izquierda["Lado de archivos"]
        A["Arbol de archivos"]
        B["Visor"]
        C["Shell"]
    end

    subgraph Derecha["Lado de operaciones"]
        D["Monitor"]
        E["btop"]
    end

    A --- B
    A -. alternar .-> C
    D -. alternar .-> E
\`\`\`

## Tecnologias

DevDash usa un servidor tmux independiente, por lo que no modifica \`~/.tmux.conf\`. fzf proporciona las listas interactivas y los scripts Bash coordinan los paneles, las acciones y el refresco de datos.

> [!NOTE]
> El proyecto se ha probado principalmente en Debian 13 con GNOME y Tilix.

Consulta [Instalacion](./installation.md) para preparar el entorno y [Inicio rapido](./quick-start.md) para abrir y utilizar el dashboard.
`,installation:`## Requisitos

### Dependencias obligatorias

| Herramienta | Version minima | Paquete o fuente |
| ----------- | -------------- | ---------------- |
| Bash        | 5.0            | \`bash\`           |
| tmux        | 3.3            | \`tmux\`           |
| fzf         | 0.59           | Release oficial  |
| zsh         | —              | \`zsh\`            |
| Git         | —              | \`git\`            |
| Python 3    | —              | \`python3\`        |
| curl        | —              | \`curl\`           |
| jq          | —              | \`jq\`             |
| less        | —              | \`less\`           |
| awk         | —              | \`gawk\`           |

Comprueba las dependencias sin modificar el sistema:

\`\`\`bash title="Terminal"
./install.sh --check
\`\`\`

> [!WARNING]
> Si los repositorios de la distribucion ofrecen una version antigua de tmux o fzf, el instalador puede rechazarla. Instala una version compatible desde la fuente oficial.

## Dependencias opcionales

| Herramienta   | Habilita                                     |
| ------------- | -------------------------------------------- |
| Tilix y dconf | Ventana grafica, perfil y colores            |
| gsettings     | Atajo \`Ctrl+Alt+T\` en GNOME                  |
| btop          | Vista de estado del sistema                  |
| Docker        | Pestaña Docker, logs y shells                |
| kubectl       | Pestaña Kubernetes                           |
| batcat        | Resaltado en el visor y diffs                |
| tree          | Representacion de directorios                |
| chafa         | Imagenes en el visor                         |
| pdftotext     | Texto extraido de PDF                        |
| unzip         | Inspeccion de archivos ZIP                   |
| xclip         | Copia de rutas y URL                         |
| notify-send   | Notificaciones de contenedores               |
| code          | Apertura de archivos en VS Code              |
| ss            | Proceso propietario de puertos               |
| xdg-open      | Apertura mediante el programa predeterminado |

## Instalar

Ejecuta el instalador desde el directorio del repositorio:

\`\`\`bash title="Terminal"
cd devdash
./install.sh
\`\`\`

El instalador verifica dependencias, crea una copia de seguridad de una instalacion anterior y copia los scripts en \`~/.local/bin/\`, la libreria en \`~/.local/lib/devdash/\` y la configuracion inicial en \`~/.config/devdash/\`.

Tambien puede crear el perfil DevDash en Tilix, añadir \`Ctrl+Alt+T\` en GNOME y cargar el hook de zsh.

## Opciones

| Opcion                | Descripcion                                                      |
| --------------------- | ---------------------------------------------------------------- |
| \`--prefix DIR\`        | Instala ejecutables en \`DIR/bin\` y libreria en \`DIR/lib/devdash\` |
| \`--no-tilix\`          | Omite el perfil de Tilix                                         |
| \`--no-shortcut\`       | No crea el atajo de GNOME                                        |
| \`--no-zshrc\`          | No modifica \`~/.zshrc\`                                           |
| \`--check\`             | Solo comprueba dependencias                                      |
| \`--uninstall\`         | Conserva configuracion y estado                                  |
| \`--uninstall --purge\` | Elimina configuracion, estado y perfil de Tilix                  |

Ejemplo con prefijo personalizado:

\`\`\`bash title="Terminal"
./install.sh --prefix "$HOME/.local"
\`\`\`

## Actualizar

Ejecuta de nuevo el instalador desde la version actualizada:

\`\`\`bash title="Terminal"
./install.sh
\`\`\`

Si el dashboard esta abierto, cerralo y vuelve a abrirlo. Para terminar completamente la sesion antes de actualizar:

\`\`\`bash title="Terminal"
tmux -L devdash kill-server
\`\`\`

## Uso sin Tilix

El dashboard puede iniciarse directamente desde cualquier terminal compatible con truecolor:

\`\`\`bash title="Terminal"
devdash-tmux [DIRECTORIO]
\`\`\`

Por ejemplo:

\`\`\`bash title="Kitty"
kitty -e devdash-tmux
\`\`\`

En terminales diferentes de Tilix, evita que DevDash modifique el perfil grafico:

\`\`\`ini
[theme]
terminal = no
\`\`\`
`,"quick-start":'## Abrir DevDash\n\nCon la instalacion predeterminada de Tilix:\n\n```text\nCtrl+Alt+T\n```\n\nTambién puedes ejecutar:\n\n```bash title="Terminal"\ndevdash\ndevdash /ruta/al/proyecto\ndevdash-tmux [DIRECTORIO]\n```\n\nSin argumento, DevDash abre el ultimo directorio utilizado si `session.restore = yes`. Si esta deshabilitada la restauracion, usa `session.start_dir`.\n\n## Distribucion\n\nLa interfaz tiene dos lados:\n\n- `files`: arbol de archivos, visor y shell.\n- `monitor`: Docker, Git, puertos, Kubernetes, comandos o btop.\n\nLos atajos predeterminados son:\n\n| Tecla             | Accion                               |\n| ----------------- | ------------------------------------ |\n| `Alt+h` / `Alt+l` | Cambiar al panel izquierdo o derecho |\n| `Alt+j` / `Alt+k` | Alternar la vista del lado           |\n| `F1`              | Mostrar archivos                     |\n| `F2`              | Mostrar shell                        |\n| `F3`              | Mostrar monitor                      |\n| `F4`              | Mostrar btop                         |\n| `Alt+w`           | Cambiar a la siguiente ventana       |\n| `Alt+z`           | Ampliar o restaurar el panel         |\n| `Alt+?`           | Mostrar ayuda                        |\n| `Alt+,`           | Abrir personalizador                 |\n\n## Interaccion con listas\n\nEl arbol, el monitor y el personalizador usan fzf.\n\n- El modo normal permite ejecutar acciones con teclas como `j`, `k`, `g`, `G` y `Enter`.\n- `/` activa el filtro de busqueda.\n- `Esc` limpia o cierra el filtro.\n\n## Navegacion por archivos\n\n| Tecla         | Accion                                     |\n| ------------- | ------------------------------------------ |\n| `j` / `k`     | Mover el cursor                            |\n| `g` / `G`     | Ir al primero o ultimo elemento            |\n| `l` / `Enter` | Desplegar, entrar o abrir                  |\n| `h`           | Plegar o subir                             |\n| `e`           | Editar el fichero seleccionado en el visor |\n| `o`           | Abrir en Visual Studio Code                |\n| `y`           | Copiar la ruta                             |\n| `v`           | Ir al visor                                |\n| `r`           | Recargar el arbol                          |\n\n## Tecla de prefijo\n\nLa combinacion predeterminada es `Ctrl+Space`. Después puedes pulsar:\n\n| Secuencia         | Accion     |\n| ----------------- | ---------- |\n| `Ctrl+Space`, `t` | Arbol      |\n| `Ctrl+Space`, `v` | Visor      |\n| `Ctrl+Space`, `s` | Shell      |\n| `Ctrl+Space`, `m` | Monitor    |\n| `Ctrl+Space`, `b` | btop       |\n| `Ctrl+Space`, `d` | Docker     |\n| `Ctrl+Space`, `g` | Git        |\n| `Ctrl+Space`, `p` | Puertos    |\n| `Ctrl+Space`, `k` | Kubernetes |\n| `Ctrl+Space`, `c` | Comandos   |\n\n## Cerrar y conservar\n\nCon `session.on_close = keep`, cerrar la ventana conserva la sesion en segundo plano. Al volver a abrir DevDash se recuperan las vistas y el estado guardado.\n\nPara finalizar el servidor tmux por completo:\n\n```bash title="Terminal"\ntmux -L devdash kill-server\n```\n',monitor:`## Pestañas disponibles

Las pestañas se pueden configurar con \`monitor.tabs\`:

\`\`\`ini
[monitor]
tabs = docker git ports k8s commands
refresh = 4
details = 55%
\`\`\`

Puedes cambiar entre pestañas con \`Tab\` o \`Left\`/\`Right\`.

\`\`\`mermaid title="Ciclo de actualizacion del monitor"
flowchart TD
    A["Monitor visible"] --> B["Comprobar cambios"]
    B --> C{"¿Hay datos nuevos?"}
    C -->|"Si"| D["Actualizar la instantanea"]
    C -->|"No"| E["Conservar el resultado"]
    D --> F["Recargar solo si cambio la vista"]
    E --> F
    F --> G["Esperar el intervalo"]
    G --> A
\`\`\`

## Docker

Muestra contenedores agrupados por proyecto Compose y permite operar sobre ellos.

| Tecla   | Accion                                   |
| ------- | ---------------------------------------- |
| \`Enter\` | Abrir shell y logs, o plegar un proyecto |
| \`l\`     | Mostrar logs                             |
| \`s\`     | Mostrar estadísticas                     |
| \`i\`     | Ejecutar \`inspect\`                       |
| \`R\`     | Reiniciar el contenedor                  |
| \`x\`     | Detener o iniciar                        |
| \`f\`     | Cambiar el nivel de logs de un proyecto  |

La informacion requiere Docker instalado y puede solicitar privilegios según las operaciones realizadas.

## Git

Presenta cambios y commits del repositorio activo.

| Tecla     | Accion                                 |
| --------- | -------------------------------------- |
| \`[\` / \`]\` | Cambiar entre cambios y commits        |
| \`Enter\`   | Editar un cambio o consultar un commit |
| \`a\`       | Hacer stage                            |
| \`u\`       | Hacer unstage                          |
| \`o\`       | Abrir en VS Code                       |
| \`y\`       | Copiar el dato seleccionado            |

## Puertos

Consulta puertos TCP en escucha y el proceso propietario.

| Tecla   | Accion               |
| ------- | -------------------- |
| \`Enter\` | Abrir la URL         |
| \`y\`     | Copiar la URL        |
| \`l\`     | Consultar logs       |
| \`e\`     | Abrir shell y logs   |
| \`x\`     | Finalizar el proceso |

La resolucion del propietario depende de \`ss\`; sin ella, DevDash puede seguir mostrando los puertos disponibles.

## Kubernetes

Consulta pods, deployments y services del contexto actual.

| Tecla   | Accion                            |
| ------- | --------------------------------- |
| \`c\`     | Seleccionar kubeconfig o contexto |
| \`n\`     | Seleccionar namespace             |
| \`Enter\` | Abrir shell y logs                |
| \`l\`     | Consultar logs                    |
| \`i\`     | Ejecutar \`describe\`               |
| \`R\`     | Reiniciar el recurso              |

## Comandos personalizados

Los comandos se ejecutan en el directorio actual de la shell del dashboard. Se pueden definir en la configuracion:

\`\`\`ini
[commands]
tests = make test
up = docker compose up -d
migrate = docker compose run --rm django python manage.py migrate

[command-keys]
tests = T
\`\`\`

En la pestaña \`commands\`:

- \`Enter\` ejecuta el comando en una ventana propia.
- \`e\` abre su configuracion.
- \`y\` copia el comando.

Al finalizar, DevDash conserva el codigo de salida y las ultimas líneas de salida.
`,configuration:'## Configuracion principal\n\nDevDash usa `~/.config/devdash/devdash.conf` en formato INI. Puedes abrir el personalizador interactivo:\n\n```bash title="Terminal"\nAlt+,\n# o\ndevdash-customize\n```\n\nLos cambios realizados en el personalizador se escriben inmediatamente en `devdash.conf`. Los valores modificados se marcan con un punto ambar.\n\nDespués de editar el fichero manualmente:\n\n```bash title="Terminal"\ndevdash-config --check\ndevdash-config --apply\n```\n\n`--check` valida teclas, colores y valores. `--apply` actualiza una sesion abierta.\n\n## Obtener y modificar valores\n\n```bash title="Terminal"\ndevdash-config --get layout.sides\ndevdash-config --set monitor.tabs "docker git commands"\ndevdash-config --unset monitor.tabs\n```\n\n`--unset` elimina el valor de usuario y vuelve a aplicar el valor predeterminado.\n\n## Secciones\n\n| Seccion          | Parametros principales                    |\n| ---------------- | ----------------------------------------- |\n| `[theme]`        | Preset y colores                          |\n| `[layout]`       | Orden de lados, distribucion y anchos     |\n| `[session]`      | Cierre, restauracion y directorio inicial |\n| `[monitor]`      | Pestañas, refresco y altura de detalles   |\n| `[bar]`          | Elementos de la barra superior            |\n| `[keys]`         | Atajos globales                           |\n| `[prefix-keys]`  | Prefijo y acciones                        |\n| `[commands]`     | Comandos personalizados                   |\n| `[command-keys]` | Teclas de comandos                        |\n\n## Tema\n\nLos temas incluidos son `hacker`, `ocean`, `amber`, `mono` y `violet`.\n\n```ini\n[theme]\npreset = ocean\nterminal = yes\nbg = #101820\naccent = #57c7ff\nerror = #ef6a6a\n```\n\nUn color declarado en `devdash.conf` prevalece sobre el preset. Los valores no definidos toman el tema `hacker`.\n\nEl tema puede controlar tmux, fzf, la barra superior, el arbol, btop y el perfil de Tilix.\n\n## Layout\n\n```ini\n[layout]\nsides = files monitor\nfiles = tree viewer\nleft = files\nright = monitor\nviewer = yes\nsystem = yes\nnotifications = yes\ntree_width = 20% 28 44\nmonitor_width = 36% 72 100\nsystem_width = 40% 82 110\n```\n\n- `sides`: ordena `files` y `monitor`.\n- `files`: coloca `tree viewer` o `viewer tree`.\n- Los valores de ancho indican proporcion, minimo y maximo.\n- `viewer`, `system` y `notifications` aceptan `yes` o `no`.\n\n## Sesion\n\n```ini\n[session]\non_close = keep\nrestore = yes\nstart_dir = ~/projects\n```\n\n- `keep` conserva la sesion al cerrar la ventana.\n- `end` termina la sesion.\n- `restore = yes` recupera el contexto guardado.\n- `start_dir` se usa al iniciar sin restauracion.\n\n## Teclas\n\nLa sintaxis sigue las convenciones de tmux:\n\n| Prefijo | Significado      |\n| ------- | ---------------- |\n| `M-`    | Alt              |\n| `C-`    | Ctrl             |\n| `S-`    | Shift            |\n| `F1`    | Tecla de funcion |\n\nEjemplo:\n\n```ini\n[keys]\nswitch_side = M-j M-k\n```\n\n## Temas personalizados\n\n1. Crea `~/.config/devdash/themes/<nombre>.conf`.\n2. Añade una seccion `[theme]` con los colores deseados.\n3. Selecciona el tema con `preset = <nombre>`.\n\nLos temas personalizados tienen prioridad sobre los valores explicitos no relacionados. Los colores faltantes se completan con el tema `hacker`.\n',architecture:'## Visión general\n\n```mermaid title="Arquitectura de inicio"\nflowchart TD\n    A["devdash"] --> B["Tilix"]\n    B --> C["devdash-tmux"]\n    C --> D["Servidor tmux independiente<br/>tmux -L devdash"]\n    D --> E["Sesion devdash"]\n    E --> F["Ventana main<br/>paneles visibles"]\n    E --> G["Ventana stash<br/>paneles ocultos"]\n```\n\nEl servidor usa el socket `devdash` y no depende de `~/.tmux.conf`. La ventana `main` contiene los paneles visibles y `stash` conserva los ocultos.\n\n## Gestion de paneles\n\nAl cambiar de vista, los paneles se trasladan entre `main` y `stash` con `join-pane`. Los procesos permanecen activos y conservan su estado.\n\nCada panel usa metadatos de tmux:\n\n| Opcion               | Finalidad        |\n| -------------------- | ---------------- |\n| `@name`              | Identificador    |\n| `@slot`              | Lado logico      |\n| `@label`             | Etiqueta visible |\n| `@before` / `@after` | Pestañas vecinas |\n| `@hint`              | Ayuda contextual |\n\n## Scripts ejecutables\n\n| Script              | Responsabilidad                    |\n| ------------------- | ---------------------------------- |\n| `devdash`           | Lanzador grafico                   |\n| `devdash-tmux`      | Crea o conecta la sesion           |\n| `devdash-switch`    | Cambia paneles, vistas y layout    |\n| `devdash-config`    | Lee, valida y aplica configuracion |\n| `devdash-customize` | Personalizador interactivo         |\n| `devdash-files`     | Arbol de archivos                  |\n| `devdash-viewer`    | Contenido seleccionado             |\n| `devdash-preview`   | Previsualizacion                   |\n| `devdash-monitor`   | Coordinacion del monitor           |\n| `devdash-docker`    | Acciones Docker                    |\n| `devdash-git`       | Estado y acciones Git              |\n| `devdash-ports`     | Puertos TCP                        |\n| `devdash-k8s`       | Recursos Kubernetes                |\n| `devdash-logs`      | Operaciones de logs                |\n| `devdash-commands`  | Comandos personalizados            |\n| `devdash-bar`       | Barra superior                     |\n| `devdash-help`      | Ayuda contextual                   |\n| `devdash-notify`    | Notificaciones de contenedores     |\n\n## Libreria compartida\n\nLa libreria reside en `~/.local/lib/devdash/`:\n\n| Fichero         | Responsabilidad                  |\n| --------------- | -------------------------------- |\n| `common.sh`     | Rutas, estado, colores y helpers |\n| `config.sh`     | Lectura y resolucion de INI      |\n| `panes.sh`      | Definicion de paneles            |\n| `defaults.conf` | Valores predeterminados          |\n| `themes/*.conf` | Temas incluidos                  |\n| `tree.py`       | Representacion del arbol         |\n\n## Resolucion de configuracion\n\nLa configuración efectiva combina tres fuentes:\n\n```mermaid title="Resolucion de la configuracion"\nflowchart LR\n    A["defaults.conf<br/>base"] --> D["config.sh"]\n    B["themes/&lt;preset&gt;<br/>paleta"] --> D\n    C["devdash.conf<br/>preferencias"] --> D\n    D --> E["DEVDASH_CONF"]\n    D --> F["DEVDASH_COLOR"]\n    D --> G["Configuracion generada"]\n```\n\nLa precedencia es:\n\n1. `defaults.conf`.\n2. El preset seleccionado.\n3. Los valores explicitos de `devdash.conf`.\n\nLa configuracion compilada se almacena bajo `$XDG_RUNTIME_DIR/devdash/` y se regenera cuando detecta cambios en sus fuentes.\n\n## Ficheros y rutas\n\n| Ruta                             | Contenido                       |\n| -------------------------------- | ------------------------------- |\n| `~/.local/bin/devdash*`          | Ejecutables                     |\n| `~/.local/lib/devdash/`          | Libreria y temas                |\n| `~/.config/devdash/devdash.conf` | Configuracion de usuario        |\n| `~/.config/devdash/themes/`      | Temas personalizados            |\n| `~/.config/devdash/xdg/btop/`    | Configuracion de btop           |\n| `~/.local/state/devdash/`        | Estado persistente              |\n| `$XDG_RUNTIME_DIR/devdash/`      | Cachés y configuracion generada |\n\n## Rendimiento\n\n- El monitor solo refresca mientras esta visible.\n- Las caches reutilizan resultados durante un intervalo configurable.\n- Los procesos externos se evitan en los bucles calientes cuando es posible.\n- Las escrituras usan archivos temporales y sustitucion atomica.\n- Los puertos se leen de `/proc` y `ss` solo se usa cuando cambia el conjunto o tras un intervalo.\n',development:`## Flujo de desarrollo

1. Edita el repositorio fuente, no los scripts instalados.
2. Comprueba la sintaxis Bash.
3. Ejecuta las pruebas en un entorno aislado.
4. Instala la version validada.
5. Reinicia la sesion para cargar los cambios.

## Sintaxis

\`\`\`bash title="Terminal"
for f in bin/* lib/devdash/*.sh; do
    bash -n "$f"
done
\`\`\`

Si esta disponible, tambien se recomienda ejecutar ShellCheck.

Cuando solo cambian scripts de paneles, puede ser suficiente:

\`\`\`bash title="Terminal"
devdash-config --apply
\`\`\`

## Convenciones

- Mantener compatibilidad con Bash 5 o superior.
- Cargar \`common.sh\` mediante una ruta relativa al script.
- Documentar cada ejecutable con una cabecera de uso.
- Usar los helpers \`devdash_read\`, \`devdash_write\`, \`devdash_cache\` y \`devdash_sleep\`.
- Mantener los comentarios en minusculas y sin punto final.
- Usar separadores \`\\x1f\` en campos fzf que puedan estar vacios.

Las filas fzf siguen el esquema:

\`\`\`text
id<TAB>tipo<TAB>campos<TAB>texto
\`\`\`

## Entorno aislado

Para probar sin afectar a tu sesion real:

\`\`\`bash title="Terminal"
T=$(mktemp -d)
mkdir -p "$T/run"
chmod 700 "$T/run"

cat > "$T/env.sh" <<EOF
unset TMUX TMUX_PANE
export XDG_RUNTIME_DIR=$T/run
export XDG_STATE_HOME=$T/state
export DEVDASH_CONFIG=$T/config
export DEVDASH_TMUX_SOCKET=devdash-test
export DEVDASH_NO_NOTIFY=1
EOF
\`\`\`

Inicializa la configuración aislada:

\`\`\`bash title="Terminal"
(
    source "$T/env.sh"
    ./bin/devdash-config --init
    ./bin/devdash-config --set theme.terminal no
)
\`\`\`

Inicia el dashboard dentro de un servidor tmux externo:

\`\`\`bash title="Terminal"
tmux -L devdash-outer -f /dev/null new-session -d \\
    -s outer -x 200 -y 50 \\
    "bash -c 'source $T/env.sh; exec $PWD/bin/devdash-tmux $PWD'"
\`\`\`

Conecta a la sesión exterior:

\`\`\`bash title="Terminal"
tmux -L devdash-outer attach
\`\`\`

Para finalizar:

\`\`\`bash title="Terminal"
tmux -L devdash-test kill-server
tmux -L devdash-outer kill-server
rm -rf "$T"
\`\`\`

## Ampliar DevDash

### Añadir un tema

1. Crea \`lib/devdash/themes/<nombre>.conf\`.
2. Define los colores de \`[theme]\`.
3. Añade el nombre a los temas disponibles.

### Añadir un ajuste

1. Declara el ajuste en \`lib/devdash/defaults.conf\`.
2. Consumelo mediante \`\${DEVDASH_CONF[seccion.clave]}\`.
3. Añade una fila a \`ROWS\` en \`devdash-customize\`.
4. Valida el valor en \`check()\` de \`devdash-config\`.

### Añadir una pestaña al monitor

1. Crea \`bin/devdash-<nombre>\`.
2. Implementa \`--list\` y \`--preview ID\`.
3. Añade la pestaña a \`ALL_TABS\` y a las funciones del monitor.
4. Implementa las acciones y las teclas correspondientes.
5. Declara la pestaña en el personalizador y en \`defaults.conf\`.
`,troubleshooting:`## Diagnostico rapido

Antes de investigar un problema, ejecuta:

\`\`\`bash title="Terminal"
./install.sh --check
devdash-config --check
\`\`\`

Si el problema aparece en una sesion abierta, intenta aplicar la configuracion nuevamente:

\`\`\`bash title="Terminal"
devdash-config --apply
\`\`\`

## Problemas frecuentes

| Sintoma                           | Causa probable y resolucion                                         |
| --------------------------------- | ------------------------------------------------------------------- |
| Los cambios no aparecen           | Finaliza \`tmux -L devdash kill-server\` y abre DevDash de nuevo      |
| Un ajuste no se aplica            | Ejecuta \`devdash-config --apply\`                                    |
| El valor del fichero no es valido | Ejecuta \`devdash-config --check\`; los valores invalidos se ignoran  |
| Una tecla no responde             | Comprueba duplicados y el escritorio; verifica \`Alt\` y \`Ctrl+Space\` |
| El arbol no sigue el directorio   | Comprueba que \`~/.zshrc\` carga \`devdash.zsh\` y usa zsh              |
| Los colores son incorrectos       | Comprueba truecolor y el perfil DevDash de Tilix                    |
| btop aparece recortado            | Aumenta \`layout.system_width\`; necesita unas 80 columnas            |
| El monitor no se actualiza        | Pulsa \`r\` o vuelve a aplicar la configuracion                       |
| \`Ctrl+Alt+T\` abre otra terminal   | Configura el atajo personalizado en GNOME y evita conflictos        |
| El estado parece corrupto         | Elimina \`~/.local/state/devdash/\` y vuelve a abrir                  |

## Restaurar una version anterior

El instalador guarda instalaciones anteriores en:

\`\`\`text
~/.local/share/devdash/backup-<fecha>/bin/
~/.local/share/devdash/backup-<fecha>/lib/
\`\`\`

Restaura esos archivos en \`~/.local/bin/\` y \`~/.local/lib/devdash/\`, y reinicia el servidor tmux.

## Reiniciar el estado

Eliminar el estado no borra la configuracion:

\`\`\`bash title="Terminal"
rm -rf ~/.local/state/devdash
\`\`\`

Después, vuelve a abrir el dashboard.

## Desinstalar

Conserva la configuracion y el estado:

\`\`\`bash title="Terminal"
./install.sh --uninstall
\`\`\`

Elimina tambien configuracion, estado y perfil de Tilix:

\`\`\`bash title="Terminal"
./install.sh --uninstall --purge
\`\`\`

## Dependencias de monitores

- **Docker:** debe estar disponible en el usuario actual y el servicio debe ser accesible.
- **Kubernetes:** \`kubectl\` debe acceder a un contexto valido.
- **Puertos:** \`ss\` mejora la resolucion del proceso propietario.
- **btop:** debe ofrecer al menos 80 columnas.
- **Tilix:** opcional si se usa \`devdash-tmux\` directamente.
`},portalPath:"../../",projectLinks:[{id:"devdash",name:"DevDash",description:"Entorno de desarrollo integrado para terminales basado en tmux y fzf",category:"Herramientas",icon:"activity",version:"1.0.0",versions:["1.0.0"],latestPath:"devdash/",repositoryUrl:"https://github.com/DavidGomez-coder/devdash"},{id:"electrolab",name:"ElectroLab (WIP)",description:"Simulación de circuitos electrónicos y análisis de nodos",category:"Ingeniería",icon:"activity",version:"0.1.0",versions:["0.1.0"],latestPath:"electrolab/"},{id:"secure-api",name:"Secure API",description:"Generación atomatica de APIs CRUD sobre bases de datos relacionales.",category:"Backend",icon:"shield",version:"0.1.0",versions:["0.1.0"],latestPath:"secure-api/",repositoryUrl:"https://github.com/DavidGomez-coder/secure-api"}]});
