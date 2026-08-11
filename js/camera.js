let video;let stream=null;
export function initializeCamera(videoElement){video=videoElement;}
export async function startCamera(){if(stream)return stream;if(!navigator.mediaDevices?.getUserMedia)throw new Error('This browser does not support webcam access.');stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:1280},height:{ideal:720}},audio:false});video.srcObject=stream;await video.play();return stream;}
export function stopCamera(){stream?.getTracks().forEach(track=>track.stop());stream=null;if(video)video.srcObject=null;}
export function getVideoElement(){return video;} export function getVideoDimensions(){return {width:video?.videoWidth||0,height:video?.videoHeight||0};} export function isCameraRunning(){return Boolean(stream);}
