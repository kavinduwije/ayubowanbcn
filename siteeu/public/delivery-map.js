/* User-selected center pin: no Places subscription or cloud map ID is needed. */
(() => {
  const text=(en,es)=>document.body.dataset.locale==='es'?es:en;
  let map, pendingPin=null, ready=false, active=false, moving=false;
  const pin=document.getElementById('delivery-pin');
  const announce=message=>{const status=document.getElementById('map-status');status.textContent=message;status.hidden=!message;};
  const send=message=>window.parent.postMessage(message,window.location.origin);
  const valid=p=>p&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&p.lat>=40.8&&p.lat<=42.5&&p.lng>=1&&p.lng<=3;
  const publish=()=>{
    const p=map.getCenter();const point={lat:p.lat(),lng:p.lng()};
    if(!valid(point)){pin.hidden=true;announce(text('Choose a point in Barcelona province.','Elige un punto en la provincia de Barcelona.'));return;}
    pin.hidden=false;announce('');send({type:'ayubowan-delivery-pin',latitude:point.lat,longitude:point.lng});
  };
  const select=(point,notify=true)=>{
    if(!valid(point)){announce(text('Choose a point in Barcelona province.','Elige un punto en la provincia de Barcelona.'));return;}
    pendingPin=point;if(!ready)return;
    active=true;moving=true;pin.hidden=false;map.setCenter(point);map.setZoom(Math.max(map.getZoom(),16));announce('');
    if(notify)send({type:'ayubowan-delivery-pin',latitude:point.lat,longitude:point.lng});
  };
  window.ayubowanMapUnavailable=()=>{announce(text('Google Maps is unavailable. Enter the full address or use your current location.','Google Maps no está disponible. Introduce la dirección completa o usa tu ubicación actual.'));send({type:'ayubowan-delivery-map-error'});};
  window.gm_authFailure=window.ayubowanMapUnavailable;
  window.ayubowanInitDeliveryMap=async()=>{
    try{
      const {Map}=await google.maps.importLibrary('maps');
      map=new Map(document.getElementById('map'),{center:{lat:41.3874,lng:2.1686},zoom:12,gestureHandling:'cooperative',mapTypeControl:false,streetViewControl:false,fullscreenControl:false,clickableIcons:false});
      map.addListener('click',event=>{if(event.latLng)select({lat:event.latLng.lat(),lng:event.latLng.lng()});});
      map.addListener('dragstart',()=>{active=true;pin.hidden=false;});
      map.addListener('idle',()=>{if(moving){moving=false;return;}if(active)publish();});
      ready=true;announce(text('Tap to place the pin. Move the map to fine-tune the entrance.','Toca para colocar el marcador. Mueve el mapa para ajustar la entrada.'));
      if(pendingPin)select(pendingPin,false);send({type:'ayubowan-delivery-map-ready'});
    }catch{window.ayubowanMapUnavailable();}
  };
  window.addEventListener('message',async event=>{
    if(event.origin!==window.location.origin||event.source!==window.parent||!event.data||typeof event.data!=='object')return;
    if(event.data.type==='ayubowan-clear-delivery-pin'){active=false;pendingPin=null;pin.hidden=true;}
    if(event.data.type==='ayubowan-set-delivery-pin')select({lat:event.data.latitude,lng:event.data.longitude},false);
    if(event.data.type==='ayubowan-find-delivery-address'&&ready&&typeof event.data.address==='string'&&event.data.address.length<=500){
      try{
        const {Geocoder}=await google.maps.importLibrary('geocoding');
        const response=await new Geocoder().geocode({address:event.data.address,componentRestrictions:{country:'ES'},region:'ES'});
        const result=response.results[0];if(!result)throw new Error();
        select({lat:result.geometry.location.lat(),lng:result.geometry.location.lng()});
      }catch{announce(text('Address not found. Tap the map or use your current location.','No encontramos la dirección. Marca el mapa o usa tu ubicación actual.'));}
    }
  });
  window.setTimeout(()=>{if(!ready)window.ayubowanMapUnavailable();},20000);
})();
