// Remove an opaque white backing from a locally served logo, without recolouring
// the original mark. Transparent and coloured-background artwork is left intact.
const preparedLogos = new Map<string, string | null>()

export function prepareCompanyLogo(image: HTMLImageElement): string | null {
  const source = image.currentSrc || image.src
  if (preparedLogos.has(source)) return preparedLogos.get(source) ?? null
  // Never attempt to read pixels from a third-party origin.
  if (!source.startsWith(window.location.origin + '/')) return null
  const remember = (result: string | null) => {
    preparedLogos.set(source, result)
    return result
  }
  try {
    const naturalWidth = image.naturalWidth, naturalHeight = image.naturalHeight
    if (!naturalWidth || !naturalHeight) return null
    const scale = Math.min(1, 1024 / Math.max(naturalWidth, naturalHeight))
    const width = Math.max(1, Math.round(naturalWidth * scale))
    const height = Math.max(1, Math.round(naturalHeight * scale))
    const canvas = document.createElement('canvas')
    canvas.width = width; canvas.height = height
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return remember(null)
    ctx.drawImage(image, 0, 0, width, height)
    const pixels = ctx.getImageData(0, 0, width, height)
    const data = pixels.data
    let whiteEdge = 0, transparentEdge = 0, edgeCount = 0
    const measure = (x: number, y: number) => {
      const i = (y * width + x) * 4
      const min = Math.min(data[i], data[i + 1], data[i + 2])
      const max = Math.max(data[i], data[i + 1], data[i + 2])
      if (data[i+3] >= 235 && min >= 235 && max - min <= 20) whiteEdge++
      if (data[i+3] < 20) transparentEdge++
      edgeCount++
    }
    for (let x=0; x<width; x++) { measure(x,0); measure(x,height-1) }
    for (let y=1; y<height-1; y++) { measure(0,y); measure(width-1,y) }
    const whiteBacking = whiteEdge / edgeCount >= .72
    const transparentBacking = transparentEdge / edgeCount >= .72
    if (!whiteBacking && !transparentBacking) return remember(null)

    // On confirmed white-backed assets, clear the white matte, including
    // interior letter counters. Feather only near-white neutral pixels.
    if (whiteBacking) {
      for (let i=0; i<data.length; i+=4) {
        const min = Math.min(data[i], data[i+1], data[i+2])
        const max = Math.max(data[i], data[i+1], data[i+2])
        if (min >= 245 && max-min <= 15) data[i+3]=0
        else if (min >= 225 && max-min <= 20) {
          const opacity = Math.max(0, Math.min(1, (245-min)/20))
          if (opacity > 0) {
            for(let c=0;c<3;c++) data[i+c]=Math.max(0,Math.min(255,Math.round((data[i+c]-255*(1-opacity))/opacity)))
          }
          data[i+3]=Math.round(data[i+3]*opacity)
        }
      }
      ctx.putImageData(pixels,0,0)
    }
    // Trim unused transparent space so each actual mark is a little larger.
    let left=width, top=height, right=-1, bottom=-1
    for(let y=0;y<height;y++) for(let x=0;x<width;x++) {
      if(data[(y*width+x)*4+3] > 18) {
        if(x<left)left=x;if(x>right)right=x
        if(y<top)top=y;if(y>bottom)bottom=y
      }
    }
    if(right<left||bottom<top) return remember(null)
    const pad=Math.max(2,Math.round(Math.max(right-left+1,bottom-top+1)*.025))
    left=Math.max(0,left-pad);top=Math.max(0,top-pad)
    right=Math.min(width-1,right+pad);bottom=Math.min(height-1,bottom+pad)
    const cropWidth=right-left+1,cropHeight=bottom-top+1
    if(!whiteBacking && cropWidth>=width*.98 && cropHeight>=height*.98) return remember(null)
    const output=document.createElement('canvas')
    output.width=cropWidth;output.height=cropHeight
    const out=output.getContext('2d')
    if(!out)return remember(null)
    out.drawImage(canvas,left,top,cropWidth,cropHeight,0,0,cropWidth,cropHeight)
    return remember(output.toDataURL('image/png'))
  } catch {
    return remember(null)
  }
}
