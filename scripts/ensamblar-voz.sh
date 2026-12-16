#!/bin/bash
set -e
mkdir -p tmp/voz
declare -A OBJ=( [01-intro]=22 [02-nivel1]=40 [03-nivel2]=37 [04-nivel3]=43 [05-nivel4]=47 [06-nivel5]=43 [07-nivel6]=49 [08-nivel7]=56 [09-nivel8]=51 [10-nivel9]=54 )
ORDEN="01-intro 02-nivel1 03-nivel2 04-nivel3 05-nivel4 06-nivel5 07-nivel6 08-nivel7 09-nivel8 10-nivel9"
LISTA=tmp/voz/lista.txt
> $LISTA
for n in $ORDEN; do
  DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 audio/bloques/$n.mp3)
  TEMPO=$(python3 -c "print(round($DUR/${OBJ[$n]},4))")
  ffmpeg -nostdin -y -loglevel error -i audio/bloques/$n.mp3 -af "atempo=$TEMPO,loudnorm=I=-16:TP=-1.5:LRA=11,apad,atrim=0:${OBJ[$n]}" -ar 48000 -ac 2 tmp/voz/$n.wav
  echo "file '$PWD/tmp/voz/$n.wav'" >> $LISTA
  echo "$n natural ${DUR}s tempo $TEMPO -> ${OBJ[$n]}s"
done
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i $LISTA -t 442 -c:a libmp3lame -b:a 192k public/audio/narracion.mp3
ffprobe -v error -show_entries format=duration -of csv=p=0 public/audio/narracion.mp3
