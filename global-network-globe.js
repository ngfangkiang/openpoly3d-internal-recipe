// Asset: global_network_globe | Pack: dataviz_3d | OpenPoly3D V1.0 Recipe
// 3D Interactive Global Network Globe with sculpted continents, hub beacons, great-circle data arcs, orbital telemetry rings, and front/rear telemetry console plinth.

export const meta = {
    id: 'global_network_globe',
    name: '3D Interactive Global Network Globe',
    pack: 'dataviz_3d',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'dataviz_telemetry', 'orbital_globe'],
    sceneTags: ['dataviz', 'globe', 'network', 'telemetry', 'saas', 'interactive', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'emerald_matrix', 'amber_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        globeRadius: { type: 'number', group: 'proportion', default: 0.36, min: 0.30, max: 0.42, step: 0.02 },
        orbitRingCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Cobalt Network', values: { colorway: 'saas_cobalt', accentColor: '', globeRadius: 0.36, orbitRingCount: 2, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Hologram Core', values: { colorway: 'emerald_matrix', accentColor: '', globeRadius: 0.30, orbitRingCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Command', values: { colorway: 'amber_obsidian', accentColor: '', globeRadius: 0.42, orbitRingCount: 2, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Pulse', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', globeRadius: 0.38, orbitRingCount: 2, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Single-Orbit Matrix', values: { colorway: 'emerald_matrix', accentColor: '#3FB950', globeRadius: 0.34, orbitRingCount: 1, hasPedestal: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['realtime_server_rack_dataviz', 'holographic_kpi_bar_chart', 'orbital_cloud_node_cluster', 'telemetry_analytics_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'emerald_matrix', 'amber_obsidian'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const globeRadius = clamp(options.globeRadius, 0.30, 0.42, 0.36);
    const orbitRingCount = clampInt(options.orbitRingCount, 0, 2, 2);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, globeRadius, orbitRingCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: {
            plinth: '#232933', frame: '#DCE4EE', metal: '#2F6FD6',
            ocean: '#18345E', land: '#4F8CC9', glass: '#8FD3F4', glow: '#00E5FF'
        },
        emerald_matrix: {
            plinth: '#1E282A', frame: '#DCEBE6', metal: '#2D8A68',
            ocean: '#123832', land: '#43A37B', glass: '#9AE6CE', glow: '#3FB950'
        },
        amber_obsidian: {
            plinth: '#222024', frame: '#E5DDD2', metal: '#D4A24C',
            ocean: '#2B2433', land: '#8F7049', glass: '#F5D6A8', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rGlobe = globeRadius * S;
    const plinthH = 0.16 * S;
    const deckH = 0.045 * S;
    const stemH = 0.17 * S;
    const globeCenterY = hasPedestal ? (plinthH + deckH + stemH + rGlobe + 0.04 * S) : 0;

    const L = strictLayout({
        S,
        rGlobe,
        rAtmo: rGlobe + 0.024 * S,
        rMeridian: rGlobe + 0.068 * S,
        rOrbit1: rGlobe + 0.135 * S,
        rOrbit2: rGlobe + 0.205 * S,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.64 * S,
        deckW: 0.64 * S,
        deckH,
        deckD: 0.52 * S,
        stemH,
        globeCenterY
    });

    const matPlinth = makeMat('mat_globe_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_globe_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.30, metalness: 0.14, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_globe_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matOcean = makeMat('mat_globe_ocean', 'primary_surface', {
        color: pal.ocean, roughness: 0.36, metalness: 0.12, hdrClearcoat: 0.65
    });
    const matLand = makeMat('mat_globe_land', 'secondary_trim', {
        color: pal.land, roughness: 0.64, metalness: 0.06
    });
    const matGlass = makeMat('mat_globe_atmosphere', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.20, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_globe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_globe_plinth) matByName.mat_globe_plinth.color.set(p.plinth);
        if (matByName.mat_globe_frame) matByName.mat_globe_frame.color.set(p.frame);
        if (matByName.mat_globe_metal) matByName.mat_globe_metal.color.set(p.metal);
        if (matByName.mat_globe_ocean) matByName.mat_globe_ocean.color.set(p.ocean);
        if (matByName.mat_globe_land) matByName.mat_globe_land.color.set(p.land);
        if (matByName.mat_globe_atmosphere) matByName.mat_globe_atmosphere.color.set(p.glass);
        if (matByName.mat_globe_glow) {
            matByName.mat_globe_glow.color.set(g);
            setDayEmissive(matByName.mat_globe_glow, g, 0.40);
            setNightEmissive(matByName.mat_globe_glow, g, 1.55);
        }
    });

    const sphPoint = (latDeg, lonDeg, radius) => {
        const lat = (latDeg * Math.PI) / 180;
        const lon = (lonDeg * Math.PI) / 180;
        const cosLat = Math.cos(lat);
        return new THREE.Vector3(
            radius * cosLat * Math.sin(lon),
            radius * Math.sin(lat),
            radius * cosLat * Math.cos(lon)
        );
    };

    const upVec = new THREE.Vector3(0, 1, 0);
    let plinthMesh = null;

    if (hasPedestal) {
        plinthMesh = markNamedPart(makeMesh(
            'globe_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`globe_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const upperDeck = markNamedPart(makeMesh(
            'globe_plinth_deck',
            makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.022 * S, 2, roleProfile.smoothness),
            matFrame
        ));
        upperDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.008 * S, 0);
        animGroup.add(upperDeck);

        const deckAccentStrip = makeMesh(
            'globe_deck_led_strip',
            makeRoundedBox(L.deckW * 0.52, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.4),
            matGlow,
            false
        );
        deckAccentStrip.position.set(0, L.plinthH + L.deckH * 0.5 - 0.008 * S, L.deckD * 0.5 + 0.002 * S);
        animGroup.add(deckAccentStrip);

        const consoleHousing = markNamedPart(makeMesh(
            'globe_telemetry_console',
            makeRoundedBox(0.38 * S, 0.115 * S, 0.048 * S, 0.014 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(consoleHousing, plinthMesh, '+z', 0.010 * S, [0, 0.004 * S, 0], animGroup);

        const matTelemetryDecal = makeCanvasDecal('mat_globe_telemetry_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D131D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('GLOBAL NET · 99.98%', 28, 54, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 20px monospace';
            ctx2d.fillText('8 HUBS ACTIVE  |  14ms RTT', 28, 92, w - 56);
            const bars = [0.45, 0.72, 0.60, 0.88, 0.76, 0.94, 0.68, 0.82, 0.91, 0.64];
            for (let i = 0; i < bars.length; i++) {
                const bh = Math.round(bars[i] * 54);
                ctx2d.fillStyle = i % 3 === 0 ? '#FFFFFF' : glowHex;
                ctx2d.fillRect(28 + i * 44, h - 24 - bh, 28, bh);
            }
        }, {
            width: 512, height: 192, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('globe_telemetry_screen', consoleHousing, matTelemetryDecal, [0.33 * S, 0.088 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearBay = markNamedPart(makeMesh(
            'globe_rear_io_bay',
            makeRecessedPanel(0.42 * S, 0.095 * S, 0.040 * S, 0.024 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }),
            matFrame
        ));
        mountOnBounds(rearBay, plinthMesh, '-z', 0.010 * S, [0, 0.002 * S, 0], animGroup);

        const rearPlate = makeMesh(
            'globe_rear_diag_plate',
            makeRoundedBox(0.24 * S, 0.056 * S, 0.016 * S, 0.005 * S, 2, 2.5),
            matPlinth
        );
        rearPlate.position.set(0, L.plinthH * 0.5 + 0.002 * S, -L.plinthD * 0.5 - 0.016 * S);
        animGroup.add(rearPlate);

        const matRearDecal = makeCanvasDecal('mat_globe_rear_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6C7A89';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#DCE4EE';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('OP3D-NET-V1 · UPLINK', 28, 66, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(28, 98, 120, 18);
            ctx2d.fillStyle = '#525964';
            ctx2d.fillRect(166, 98, 180, 18);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
        });
        mountSurfaceDecal('globe_rear_diag_face', rearPlate, matRearDecal, [0.21 * S, 0.044 * S], {
            face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stemBotY = L.plinthH + L.deckH - 0.018 * S;
        const stemTopY = L.globeCenterY - L.rMeridian + 0.018 * S;
        const stemGeo = makeLatheProfile([
            [0, stemBotY],
            [0.145 * S, stemBotY],
            [0.135 * S, stemBotY + 0.028 * S],
            [0.072 * S, stemBotY + 0.055 * S],
            [0.062 * S, stemTopY - 0.032 * S],
            [0.095 * S, stemTopY - 0.010 * S],
            [0.088 * S, stemTopY],
            [0, stemTopY]
        ], 20);
        const stemMesh = markNamedPart(makeMesh('globe_pedestal_stem', stemGeo, matMetal));
        animGroup.add(stemMesh);

        const meridianPts = [];
        const arcSteps = 22;
        for (let i = 0; i <= arcSteps; i++) {
            const t = i / arcSteps;
            const ang = -Math.PI * 0.5 + t * Math.PI;
            meridianPts.push([
                0,
                L.globeCenterY + Math.sin(ang) * L.rMeridian,
                -Math.cos(ang) * L.rMeridian
            ]);
        }
        const meridianGeo = makeTaperedTube(meridianPts, 0.022 * S, 24, 10, {
            profile: 'strap', aspect: 0.58, widthHint: [1, 0, 0]
        });
        const meridianCradle = markNamedPart(makeMesh('globe_meridian_cradle', meridianGeo, matFrame));
        animGroup.add(meridianCradle);

        for (const sy of [-1, 1]) {
            const polePinY = L.globeCenterY + sy * (L.rGlobe + 0.030 * S);
            const polePin = makeMesh(
                `globe_pole_spindle_${sy > 0 ? 'n' : 's'}`,
                new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.095 * S, 10),
                matMetal
            );
            polePin.position.set(0, polePinY, 0);
            animGroup.add(polePin);

            const poleCap = makeMesh(
                `globe_pole_cap_${sy > 0 ? 'n' : 's'}`,
                makeRoundedBox(0.076 * S, 0.034 * S, 0.076 * S, 0.010 * S, 2, 2.5),
                matMetal
            );
            poleCap.position.set(0, L.globeCenterY + sy * L.rMeridian, 0);
            animGroup.add(poleCap);
        }
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.globeCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: {
            spinRpm: 8,
            spinAxis: 'y',
            bobAmpMeters: hasPedestal ? 0 : 0.018 * S,
            bobHz: hasPedestal ? 0 : 0.65
        }
    }));

    const oceanGeo = new THREE.SphereGeometry(L.rGlobe, 28, 20);
    const oceanMesh = markNamedPart(makeMesh('globe_ocean_core', oceanGeo, matOcean));
    corePivot.add(oceanMesh);

    const latAngles = [-35, 0, 35];
    for (const [idx, latDeg] of latAngles.entries()) {
        const latRad = (latDeg * Math.PI) / 180;
        const rLat = (L.rGlobe + 0.0025 * S) * Math.cos(latRad);
        const yLat = (L.rGlobe + 0.0025 * S) * Math.sin(latRad);
        const latGeo = new THREE.TorusGeometry(rLat, 0.0042 * S, 6, 32);
        const latMesh = makeMesh(`globe_grid_lat_${idx}`, latGeo, matMetal);
        latMesh.rotation.x = Math.PI * 0.5;
        latMesh.position.y = yLat;
        corePivot.add(latMesh);
    }

    const lonGeo = new THREE.TorusGeometry(L.rGlobe + 0.0025 * S, 0.0040 * S, 6, 32);
    for (let i = 0; i < 4; i++) {
        const lonMesh = makeMesh(`globe_grid_lon_${i}`, lonGeo, matMetal);
        lonMesh.rotation.y = (i * Math.PI) / 4;
        corePivot.add(lonMesh);
    }
    lonGeo.dispose();

    const CONTINENTS = [
        { name: 'americas_n', lat: 38, lon: -95, r: 0.135 * S, sx: 1.15, sz: 0.85, seed: 11 },
        { name: 'americas_s', lat: -16, lon: -60, r: 0.115 * S, sx: 0.78, sz: 1.25, seed: 17 },
        { name: 'europe', lat: 48, lon: 14, r: 0.105 * S, sx: 1.10, sz: 0.85, seed: 23 },
        { name: 'africa', lat: 4, lon: 22, r: 0.130 * S, sx: 0.92, sz: 1.18, seed: 31 },
        { name: 'asia', lat: 34, lon: 92, r: 0.155 * S, sx: 1.28, sz: 0.92, seed: 41 },
        { name: 'oceania', lat: -24, lon: 135, r: 0.095 * S, sx: 1.12, sz: 0.86, seed: 53 },
        { name: 'greenland', lat: 68, lon: -38, r: 0.075 * S, sx: 0.90, sz: 1.05, seed: 67 }
    ];

    for (const c of CONTINENTS) {
        const blobGeo = makeSmoothBlob(c.r, {
            wSeg: 12, hSeg: 8, amp: 0.16, freq: 2.2,
            scaleX: c.sx, scaleY: 0.24, scaleZ: c.sz, seed: c.seed
        });
        const landMesh = makeMesh(`globe_continent_${c.name}`, blobGeo, matLand);
        const pos = sphPoint(c.lat, c.lon, L.rGlobe - 0.008 * S);
        const normal = pos.clone().normalize();
        landMesh.position.copy(pos);
        landMesh.quaternion.setFromUnitVectors(upVec, normal);
        corePivot.add(landMesh);
    }

    const HUBS = [
        { id: 'sf', lat: 37, lon: -122 },
        { id: 'ny', lat: 41, lon: -74 },
        { id: 'lon', lat: 51, lon: 0 },
        { id: 'fra', lat: 50, lon: 9 },
        { id: 'sgp', lat: 2, lon: 104 },
        { id: 'tyo', lat: 35, lon: 139 },
        { id: 'syd', lat: -33, lon: 151 },
        { id: 'gru', lat: -23, lon: -46 }
    ];

    const collarGeo = new THREE.CylinderGeometry(0.015 * S, 0.021 * S, 0.016 * S, 8);
    const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const hubPosById = {};

    for (const hub of HUBS) {
        const surfacePos = sphPoint(hub.lat, hub.lon, L.rGlobe);
        const normal = surfacePos.clone().normalize();
        hubPosById[hub.id] = surfacePos;

        const collar = makeMesh(`globe_hub_collar_${hub.id}`, collarGeo, matMetal);
        collar.position.copy(normal.clone().multiplyScalar(L.rGlobe + 0.002 * S));
        collar.quaternion.setFromUnitVectors(upVec, normal);
        corePivot.add(collar);

        const beacon = makeMesh(`globe_hub_beacon_${hub.id}`, beaconGeo, matGlow, false);
        beacon.position.copy(normal.clone().multiplyScalar(L.rGlobe + 0.018 * S));
        beacon.quaternion.setFromUnitVectors(upVec, normal);
        corePivot.add(beacon);
    }
    collarGeo.dispose();
    beaconGeo.dispose();

    const LINKS = [
        ['sf', 'ny', 0.075],
        ['ny', 'lon', 0.095],
        ['lon', 'fra', 0.045],
        ['fra', 'sgp', 0.105],
        ['sgp', 'tyo', 0.080],
        ['tyo', 'sf', 0.110],
        ['ny', 'gru', 0.085],
        ['sgp', 'syd', 0.075]
    ];

    const packetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [idx, [aId, bId, lift]] of LINKS.entries()) {
        const pA = hubPosById[aId];
        const pB = hubPosById[bId];
        const arcPts = [];
        const samples = 10;
        for (let i = 0; i <= samples; i++) {
            const t = i / samples;
            const dir = pA.clone().lerp(pB, t).normalize();
            const h = L.rGlobe - 0.004 * S + Math.sin(t * Math.PI) * lift * S;
            const pt = dir.multiplyScalar(h);
            arcPts.push([pt.x, pt.y, pt.z]);
        }
        const arcGeo = makeTaperedTube(arcPts, [0.0045 * S, 0.0065 * S, 0.0045 * S], 14, 6);
        const arcMesh = makeMesh(`globe_data_arc_${idx}`, arcGeo, matGlow, false);
        corePivot.add(arcMesh);

        const mid = arcPts[Math.floor(samples * 0.5)];
        const packet = makeMesh(`globe_data_packet_${idx}`, packetGeo, matFrame, false);
        packet.position.set(mid[0], mid[1], mid[2]);
        corePivot.add(packet);
    }
    packetGeo.dispose();

    const atmoMesh = markNamedPart(makeMesh(
        'globe_atmosphere_shell',
        new THREE.SphereGeometry(L.rAtmo, 24, 16),
        matGlass,
        false
    ));
    corePivot.add(atmoMesh);

    if (orbitRingCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.globeCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', [0.36, 0, 0.22], [0, 0, 0]);
        const ring1Track = makeMesh(
            'globe_orbit_ring_1',
            new THREE.TorusGeometry(L.rOrbit1, 0.010 * S, 8, 36),
            matMetal
        );
        ring1Track.rotation.x = Math.PI * 0.5;
        ring1Track.userData.allowFloat = true;
        ring1Offset.add(ring1Track);

        for (const sx of [-1, 1]) {
            const satBody = makeMesh(
                `globe_orbit_sat1_${sx > 0 ? 'a' : 'b'}`,
                makeRoundedBox(0.048 * S, 0.032 * S, 0.036 * S, 0.008 * S, 2, 2.5),
                matFrame
            );
            satBody.position.set(sx * L.rOrbit1, 0, 0);
            satBody.userData.allowFloat = true;
            ring1Offset.add(satBody);

            const satBeacon = makeMesh(
                `globe_orbit_sat1_led_${sx > 0 ? 'a' : 'b'}`,
                new THREE.SphereGeometry(0.012 * S, 8, 6),
                matGlow,
                false
            );
            satBeacon.position.set(sx * (L.rOrbit1 + 0.022 * S), 0, 0);
            satBeacon.userData.allowFloat = true;
            ring1Offset.add(satBeacon);
        }
    }

    if (orbitRingCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.globeCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', [-0.42, 0.55, -0.28], [0, 0, 0]);
        const ring2Track = makeMesh(
            'globe_orbit_ring_2',
            new THREE.TorusGeometry(L.rOrbit2, 0.0085 * S, 8, 40),
            matFrame
        );
        ring2Track.rotation.x = Math.PI * 0.5;
        ring2Track.userData.allowFloat = true;
        ring2Offset.add(ring2Track);

        for (const sz of [-1, 1]) {
            const relayNode = makeMesh(
                `globe_orbit_relay2_${sz > 0 ? 'a' : 'b'}`,
                bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))),
                matGlow,
                false
            );
            relayNode.position.set(0, 0, sz * L.rOrbit2);
            relayNode.userData.allowFloat = true;
            ring2Offset.add(relayNode);
        }
    }

    addSocket('label_anchor', animGroup, [0, L.globeCenterY + L.rGlobe + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider(corePivot, { name: 'col_globe_sphere', type: 'sphere', parentNode: corePivot, layer: 'prop' });
    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_globe_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}