// export async function webmToWav(blob) {
//   const arrayBuffer = await blob.arrayBuffer();
//   const audioCtx = new AudioContext();
//   const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);

//   const wavBuffer = audioBufferToWav(audioBuffer);
//   return new Blob([wavBuffer], { type: "audio/wav" });
// }

// function audioBufferToWav(buffer) {
//   const numChannels = buffer.numberOfChannels;
//   const sampleRate = buffer.sampleRate;
//   const samples = buffer.getChannelData(0);
//   const length = samples.length * 2;

//   const bufferArray = new ArrayBuffer(44 + length);
//   const view = new DataView(bufferArray);

//   writeString(view, 0, "RIFF");
//   view.setUint32(4, 36 + length, true);
//   writeString(view, 8, "WAVE");
//   writeString(view, 12, "fmt ");
//   view.setUint32(16, 16, true);
//   view.setUint16(20, 1, true);
//   view.setUint16(22, numChannels, true);
//   view.setUint32(24, sampleRate, true);
//   view.setUint32(28, sampleRate * 2, true);
//   view.setUint16(32, 2, true);
//   view.setUint16(34, 16, true);
//   writeString(view, 36, "data");
//   view.setUint32(40, length, true);

//   let offset = 44;
//   for (let i = 0; i < samples.length; i++) {
//     view.setInt16(offset, samples[i] * 0x7fff, true);
//     offset += 2;
//   }
//   return bufferArray;
// }

// function writeString(view, offset, str) {
//   for (let i = 0; i < str.length; i++) {
//     view.setUint8(offset + i, str.charCodeAt(i));
//   }
// }
