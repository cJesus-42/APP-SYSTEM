function initMap() {
    // 1. Coordenadas exactas
    var centroLosLagos = { lat: -39.8634, lng: -72.812965 };

    // 2. Configuración del mapa
    var mapOptions = {
        zoom: 14.5, // Zoom optimizado para visualizar el punto exacto en terreno
        center: centroLosLagos,
        mapTypeId: google.maps.MapTypeId.HYBRID, // Vista satelital con nombres de calles y rutas
        disableDefaultUI: false, 
        zoomControl: true
    };

    // 3. Crear el mapa
    var map = new google.maps.Map(document.getElementById('map-container'), mapOptions);

    // 4. Marcador reubicado en la coordenada exacta
    var markerLosLagos = new google.maps.Marker({
        position: centroLosLagos,
        map: map,
        title: 'APP System - Los Lagos'
    });

    // 5. Panel de información
    var infoWindow = new google.maps.InfoWindow({
        content: '<div style="color: #1E3A5F; font-family: Arial; min-width: 200px;">' +
                 '<b style="font-size: 1.1em;">APP System</b><br>' +
                 '<span style="color: #0096C7; font-weight: bold;">Centro de Control e Industrial</span><br>' +
                 '<hr style="margin: 5px 0; border: 0; border-top: 1px solid #ccc;">' +
                 '<b>Comuna:</b> Los Lagos<br>' +
                 '<b>Provincia:</b> Valdivia, Región de Los Ríos<br>' +
                 '<code style="color: #64748B;">Lat: -39.8634 | Lng: -72.812965</code>' +
                 '</div>'
    });

    // Abrir ventana informativa al cargar
    infoWindow.open(map, markerLosLagos);

    markerLosLagos.addListener('click', function() {
        infoWindow.open(map, markerLosLagos);
    });
}