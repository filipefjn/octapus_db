#!/usr/bin/env bash
# Prepara o cache de ferramentas do Tauri com um linuxdeploy-plugin-gtk que
# mantém a libwayland-client do host de build fora do AppImage.
# Rode uma vez antes de `tauri build` no Linux; o release.yml já faz isso.
#
# Por quê: o linuxdeploy empacota a libwayland-client do host de build (1.20 no
# Ubuntu 22.04). Em distros mais novas o driver EGL do Mesa precisa de símbolos
# que essa cópia não tem (`wl_fixes_interface`,
# `wl_display_create_queue_with_name`, `wl_display_dispatch_queue_timeout`),
# falha ao carregar e o WebKit aborta com
# "Could not create default EGL display: EGL_BAD_PARAMETER" (janela cinza).
#
# Só a libwayland-client sai: o Mesa EGL depende dela (DT_NEEDED), então toda
# máquina com EGL funcionando tem a sua, e é ela que combina com o driver do
# host. Já a libwayland-cursor e a -egl ficam como estão: são ABI-estáveis, não
# causam esse erro e uma instalação mínima sem o GTK3 da distro pode não tê-las.
# A libwayland-server também fica: só o WebKit empacotado a usa (o Mesa não) e
# algumas distros não a instalam.
#
# Como: o Tauri baixa o linuxdeploy-plugin-gtk.sh para o cache de ferramentas
# só quando o arquivo não existe, e o executa depois que o linuxdeploy copiou as
# bibliotecas para o AppDir. Este script coloca ali o plugin do upstream com um
# passo final que apaga a biblioteca empacotada. O release.yml confere o
# AppImage pronto depois, porque uma falha aqui sairia silenciosa. Se um dia o
# `bundleMediaFramework` for ligado, o plugin do gstreamer roda depois deste e
# empacota bibliotecas de novo; aí o passo final precisa mudar de lugar (a
# conferência do release.yml pega o problema, mas não conserta).
set -euo pipefail

PLUGIN_URL="https://raw.githubusercontent.com/tauri-apps/linuxdeploy-plugin-gtk/master/linuxdeploy-plugin-gtk.sh"
TOOLS_DIRECTORY="${XDG_CACHE_HOME:-$HOME/.cache}/tauri"
PLUGIN_PATH="$TOOLS_DIRECTORY/linuxdeploy-plugin-gtk.sh"
PLUGIN_DOWNLOAD="$PLUGIN_PATH.download"
PATCH_MARKER="# octapus: fora com a libwayland-client do host de build"

mkdir -p "$TOOLS_DIRECTORY"

if [ -f "$PLUGIN_PATH" ] && grep -qF "$PATCH_MARKER" "$PLUGIN_PATH"; then
  echo "prepare-appimage-tools: $PLUGIN_PATH já está com o patch"
  exit 0
fi

# Baixa para um arquivo a parte: um download interrompido não deixa um plugin
# truncado no lugar do bom.
echo "prepare-appimage-tools: baixando $PLUGIN_URL"
curl -fsSL --retry 2 -o "$PLUGIN_DOWNLOAD" "$PLUGIN_URL"
mv "$PLUGIN_DOWNLOAD" "$PLUGIN_PATH"

cat >> "$PLUGIN_PATH" <<EOF

$PATCH_MARKER
if [ -z "\$APPDIR" ]; then
  echo "erro: APPDIR vazio no plugin GTK, não dá para saber o que apagar" >&2
  exit 1
fi
echo "Removendo a libwayland-client do host de build (a do sistema é que combina com o driver EGL do Mesa)"
wayland_removed=0
while IFS= read -r -d '' bundled_library; do
  rm -f "\$bundled_library"
  wayland_removed=\$((wayland_removed + 1))
done < <(find "\$APPDIR/usr" -path '*/usr/lib*' -name 'libwayland-client.so*' -print0)
echo "  \$wayland_removed biblioteca(s) removida(s)"
if [ "\$wayland_removed" -eq 0 ]; then
  echo "erro: nenhuma libwayland-client empacotada foi removida, o AppImage sairia quebrado" >&2
  exit 1
fi
EOF

chmod +x "$PLUGIN_PATH"
bash -n "$PLUGIN_PATH"
echo "prepare-appimage-tools: patch aplicado em $PLUGIN_PATH"
