document.addEventListener("DOMContentLoaded", () => {

    mapboxgl.accessToken = CONFIG.MAPBOX_TOKEN;

    // 2. Coordenadas predefinidas
    const centroLosLagos = [-72.8311, -39.8528];

    // 3. Inicialización del Mapa con estilo satélite híbrido
    const map = new mapboxgl.Map({
        container: 'map',
        style: 'mapbox://styles/mapbox/satellite-streets-v12', // Satélite real + Calles
        center: centroLosLagos,
        zoom: 12.2,
        pitch: 55,       // Inclinación 3D
        bearing: -10,
        maxPitch: 85
    });

    // 4. Controles de navegación de cámara
    map.addControl(new mapboxgl.NavigationControl({
        visualizePitch: true,
        showZoom: true,
        showCompass: true
    }));

    // 5. Carga de relieve 3D real y marcador
    map.on('load', () => {
        // Elevación de terreno 3D (Terrain DEM)
        map.addSource('mapbox-dem', {
            'type': 'raster-dem',
            'url': 'mapbox://mapbox.mapbox-terrain-dem-v1',
            'tileSize': 512,
            'maxzoom': 14
        });
        map.setTerrain({ 'source': 'mapbox-dem', 'exaggeration': 1.5 });

        const popupLosLagos = new mapboxgl.Popup({ offset: 25 })
            .setHTML("<div style='font-family: Arial; text-align: center;'><b style='color: #1E3A5F; font-size: 1.1em;'>Comuna de Los Lagos</b><br><span style='color: #64748B;'>Región de Los Ríos, Chile</span><br><b style='color: #0096C7;'>Código Postal: 5170000</b></div>");
        
        new mapboxgl.Marker({ color: "#0096C7" })
            .setLngLat(centroLosLagos)
            .setPopup(popupLosLagos)
            .addTo(map)
            .togglePopup();
    });

    // 6. Lógica del Buscador de Localidad
    const inputBusqueda = document.getElementById('input-busqueda');
    const btnBuscar = document.getElementById('btn-buscar');

    async function buscarLocalidad() {
        const query = inputBusqueda.value.trim();
        if (!query) return;

        const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query + ', Chile')}.json?limit=1&access_token=${mapboxgl.accessToken}`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            if (data.features && data.features.length > 0) {
                const coords = data.features[0].center; // Formato [lng, lat]
                const nombre = data.features[0].place_name;

                // Vuelo de cámara 3D hacia el destino
                map.flyTo({
                    center: coords,
                    zoom: 13.5,
                    pitch: 60,
                    bearing: -15,
                    essential: true,
                    duration: 3500
                });

                const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(`<b>${nombre}</b>`);
                new mapboxgl.Marker({ color: "#ff3366" })
                    .setLngLat(coords)
                    .setPopup(popup)
                    .addTo(map)
                    .togglePopup();
            } else {
                alert("No se encontró la localidad especificada. Intenta con otro nombre.");
            }
        } catch (error) {
            console.error("Error al buscar localidad:", error);
            alert("Ocurrió un error al intentar conectar con el buscador de Mapbox.");
        }
    }

    // Eventos de búsqueda (clic en botón o tecla Enter)
    btnBuscar.addEventListener("click", buscarLocalidad);
    inputBusqueda.addEventListener("keypress", (event) => {
        if (event.key === 'Enter') {
            buscarLocalidad();
        }
    });
});