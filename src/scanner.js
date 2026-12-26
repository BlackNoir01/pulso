// El QR solo puede aportar un código. Nunca abrimos la URL leída.
function roomFromQR(text, here=location.href) {
    try {
        const url=new URL(text), base=new URL(here)
        const official=url.origin==='https://blacknoir01.github.io' && url.pathname==='/pulso/'
        if(!official && (url.origin!==base.origin || url.pathname!==base.pathname))return ''
        if(!['http:','https:'].includes(url.protocol) || url.username || url.password || url.hash)return ''
        const codes=url.searchParams.getAll('sala')
        const code=codes[0]?.toUpperCase()||''
        return codes.length===1 && valid(code)?code:''
    } catch { return '' }
}

function ScanRoom({close,found}) {
    const video=R.useRef(null)
    const [message,tell]=R.useState('Solicitando acceso a la cámara…')
    const [failed,fail]=R.useState(false)
    R.useEffect(()=>{
        const player=video.current
        let stream,timer,done=false
        const stop=()=>{
            done=true
            clearTimeout(timer)
            stream?.getTracks().forEach(track=>track.stop())
            player.srcObject=null
        }
        const exit=()=>{stop();close()}
        const hide=()=>{if(document.hidden)exit()}
        document.addEventListener('visibilitychange',hide)
        window.addEventListener('pagehide',exit)
        function error(e){
            if(done)return
            stop()
            fail(true)
            tell(e?.name==='NotAllowedError'?'No hay permiso para usar la cámara. Puedes habilitarlo en el navegador o escribir el código.':
                'No se pudo usar la cámara. Escribe el código de seis caracteres de la sala.')
        }
        async function open(){
            try {
                if(!navigator.mediaDevices?.getUserMedia)return error()
                stream=await navigator.mediaDevices.getUserMedia({
                    video:{facingMode:{ideal:'environment'},width:{ideal:1280}},audio:false
                })
                if(done)return stop()
                stream.getVideoTracks()[0].onended=()=>error()
                player.srcObject=stream
                await Promise.all([player.play(),import('./jsQR.js?v=2611')])
                if(done)return
                const canvas=document.createElement('canvas')
                canvas.width=canvas.height=480
                const ctx=canvas.getContext('2d',{willReadFrequently:true})
                const guide='Centra el QR de la sala en el recuadro.'
                tell(guide)
                const read=()=>{
                    if(done)return
                    try {
                        const w=player.videoWidth,h=player.videoHeight,size=Math.min(w,h)
                        if(size && player.readyState>=2) {
                            ctx.drawImage(player,(w-size)/2,(h-size)/2,size,size,0,0,480,480)
                            const qr=window.jsQR(ctx.getImageData(0,0,480,480).data,480,480,{inversionAttempts:'dontInvert'})
                            if(qr){
                                const code=roomFromQR(qr.data)
                                if(code){stop();found(code);return}
                                tell('Usa el QR para jugadores que muestra el anfitrión.')
                            }
                        }
                        timer=setTimeout(read,200)
                    }catch(e){error(e)}
                }
                read()
            }catch(e){error(e)}
        }
        open()
        return ()=>{
            document.removeEventListener('visibilitychange',hide)
            window.removeEventListener('pagehide',exit)
            stop()
        }
    },[])
    return H(Modal,{title:'Escanear QR',close,children:[
        H('video',{ref:video,className:'qrPreview',hidden:failed,playsInline:true,muted:true,'aria-label':'Vista de la cámara'}),
        H('p',{role:'status',children:message}),
        button('Escribir el código',close,'plain')
    ]})
}
