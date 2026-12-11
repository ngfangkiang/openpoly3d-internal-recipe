// Asset: hospital_ambulance_bay | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama
// Covered drive-through ambulance bay, recessed ER triage vestibule, multi-tier hospital tower, rooftop helipad & beacon spire.

export const meta = {
    id: 'hospital_ambulance_bay',
    name: 'Hospital Ambulance Bay & Emergency Wing',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'emergency_bay'],
    sceneTags: ['hospital', 'ambulance_bay', 'emergency', 'medical', 'city', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white_red', options: ['clinical_white_red', 'metro_slate_blue', 'warm_civic_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierSegments: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasHelipad: { type: 'boolean', group: 'structure', default: true },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.02 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.05, step: 0.01 }
    },
    presets: {
        default_hero: { label: 'Metro ER Ambulance Bay', values: { colorway: 'clinical_white_red', accentColor: '', tierSegments: 4, hasHelipad: true, spireRatio: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Regional Clinic Wing', values: { colorway: 'warm_civic_sand', accentColor: '', tierSegments: 3, hasHelipad: false, spireRatio: 0.92, nightMode: false, scale: 0.98 } },
        grand_max: { label: 'Trauma Center Tower', values: { colorway: 'clinical_white_red', accentColor: '', tierSegments: 5, hasHelipad: true, spireRatio: 1.08, nightMode: false, scale: 1.02 } },
        night_or_state: { label: 'Night Shift ER Beacon', values: { colorway: 'metro_slate_blue', accentColor: '#FF3B4E', tierSegments: 4, hasHelipad: true, spireRatio: 1.04, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Urban Urgent Care', values: { colorway: 'metro_slate_blue', accentColor: '#00E5FF', tierSegments: 4, hasHelipad: false, spireRatio: 0.96, nightMode: false, scale: 0.98 } }
    },
    relatedAssets: ['emergency_ambulance_van', 'city_asphalt_road_straight', 'hospital_triage_stretcher', 'street_traffic_signal_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white_red', 'metro_slate_blue', 'warm_civic_sand'], 'clinical_white_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierSegments = clampInt(options.tierSegments, 3, 5, 4);
    const hasHelipad = options.hasHelipad !== undefined ? Boolean(options.hasHelipad) : true;
    const spireRatio = clamp(options.spireRatio, 0.9, 1.1, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.95, 1.05, 1.0);

    setAppliedOptions({ colorway, accentColor, tierSegments, hasHelipad, spireRatio, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        clinical_white_red: { facade: '#EDF1F5', trim: '#475362', safety: '#D6303E', beacon: '#FF3B4E', warmGlow: '#FFF0CE' },
        metro_slate_blue: { facade: '#C8D3DF', trim: '#2E3947', safety: '#2B6CB0', beacon: '#00E5FF', warmGlow: '#DFF6FF' },
        warm_civic_sand: { facade: '#E6DDD0', trim: '#59524C', safety: '#C93B4B', beacon: '#FF9E2C', warmGlow: '#FFE8BA' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white_red;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        tierSegments,
        apronW: 16.2 * S,
        apronD: 15.8 * S,
        apronH: 0.34 * S,
        curbH: 0.56 * S,
        towerW: 13.4 * S,
        towerD: 8.8 * S,
        towerCenterZ: -2.8 * S,
        towerFrontZ: 1.6 * S,
        towerBackZ: -7.2 * S,
        podiumH: 6.0 * S,
        floorH: 3.6 * S,
        canopyW: 11.4 * S,
        canopyD: 5.8 * S,
        canopyClearY: 4.55 * S,
        canopyThick: 1.05 * S,
        bayCenterZ: 4.5 * S,
        pentW: 7.4 * S,
        pentD: 5.4 * S,
        pentH: 3.2 * S,
        spireH: 5.6 * S * spireRatio,
        rHeliPad: 3.15 * S
    });

    const upperTowerH = L.tierSegments * L.floorH;
    const roofDeckY = L.curbH + L.podiumH + upperTowerH;
    const pentTopY = roofDeckY + L.pentH;
    const spireTopY = pentTopY + L.spireH;

    const matFacade = makeMat('mat_hosp_facade', 'primary_surface', {
        color: pal.facade, roughness: 0.84, metalness: 0.02, microKind: 'stone'
    });
    const matTrim = makeMat('mat_hosp_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.14
    });
    const matSafety = makeMat('mat_hosp_safety', 'secondary_trim', {
        color: pal.safety, roughness: 0.40, metalness: 0.05
    });
    const matHazard = makeMat('mat_hosp_hazard', 'secondary_trim', {
        color: '#E5A928', roughness: 0.48, metalness: 0.04
    });
    const matAsphalt = makeMat('mat_hosp_asphalt', 'stone_mineral', {
        color: '#2E333B', roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matConcrete = makeMat('mat_hosp_concrete', 'stone_mineral', {
        color: '#88909B', roughness: 0.87, metalness: 0.02, microKind: 'stone'
    });
    const matSteel = makeMat('mat_hosp_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_hosp_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matBeacon = makeMat('mat_hosp_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.38,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matBayGlow = makeMat('mat_hosp_bay_glow', 'emissive_core', {
        color: pal.warmGlow, roughness: 0.16, metalness: 0.06,
        emissive: pal.warmGlow, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.warmGlow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.warmGlow, nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white_red;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_hosp_facade) matByName.mat_hosp_facade.color.set(p.facade);
        if (matByName.mat_hosp_trim) matByName.mat_hosp_trim.color.set(p.trim);
        if (matByName.mat_hosp_safety) matByName.mat_hosp_safety.color.set(p.safety);
        if (matByName.mat_hosp_beacon) {
            matByName.mat_hosp_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_hosp_beacon, bHex, 0.38);
            setNightEmissive(matByName.mat_hosp_beacon, bHex, 1.75);
        }
        if (matByName.mat_hosp_bay_glow) {
            matByName.mat_hosp_bay_glow.color.set(p.warmGlow);
            setDayEmissive(matByName.mat_hosp_bay_glow, p.warmGlow, 0.22);
            setNightEmissive(matByName.mat_hosp_bay_glow, p.warmGlow, 1.45);
        }
    });

    // 1. Ground Apron, Ambulance Drive-Through Lane & Raised ER Curb
    const apronBase = markNamedPart(makeMesh(
        'hospital_apron_plinth',
        makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.12 * S, 2, 2.4),
        matAsphalt
    ));
    apronBase.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apronBase);

    const driveLaneSlab = markNamedPart(makeMesh(
        'ambulance_driveway_lane',
        makeRoundedBox(L.canopyW + 0.8 * S, 0.06 * S, L.canopyD - 0.3 * S, 0.02 * S, 1, 2.4),
        matAsphalt
    ));
    driveLaneSlab.position.set(0, L.apronH + 0.015 * S, L.bayCenterZ);
    animGroup.add(driveLaneSlab);

    const matLaneDecal = makeCanvasDecal('mat_lane_marking', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5A928';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#E5A928';
        for (let i = 0; i < 6; i++) {
            const x = 44 + i * 74;
            ctx2d.fillRect(x, 34, 42, 16);
            ctx2d.fillRect(x, h - 50, 42, 16);
        }
        ctx2d.fillStyle = '#F7FAFC';
        ctx2d.font = 'bold 56px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AMBULANCE BAY', w * 0.5, h * 0.5, w - 80);
    }, { width: 512, height: 256, roughness: 0.86, metalness: 0.02 });
    mountSurfaceDecal('ambulance_lane_decal', driveLaneSlab, matLaneDecal, [L.canopyW * 0.82, L.canopyD * 0.66], {
        face: '+y', surfaceOffset: 0.015 * S, parent: animGroup
    });

    const erCurb = markNamedPart(makeMesh(
        'hospital_er_curb_platform',
        makeRoundedBox(L.towerW + 1.4 * S, L.curbH, L.towerD + 1.4 * S, 0.10 * S, 2, 2.4),
        matConcrete
    ));
    erCurb.position.set(0, L.curbH * 0.5, L.towerCenterZ + 0.35 * S);
    animGroup.add(erCurb);

    const curbSafetyEdge = makeMesh(
        'ambulance_curb_hazard_strip',
        makeRoundedBox(L.canopyW - 0.8 * S, 0.14 * S, 0.24 * S, 0.03 * S, 1, 2.4),
        matHazard
    );
    curbSafetyEdge.position.set(0, L.curbH - 0.08 * S, L.towerFrontZ + 0.96 * S);
    animGroup.add(curbSafetyEdge);

    // 2. Ground Floor Emergency Podium & Recessed ER Vestibule
    const podiumBody = markNamedPart(makeMesh(
        'hospital_podium_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.podiumH, L.towerD, 0.16 * S, 2, 2.5)),
        matFacade
    ));
    podiumBody.position.set(0, L.curbH + L.podiumH * 0.5 - 0.03 * S, L.towerCenterZ);
    animGroup.add(podiumBody);

    const podiumCornice = markNamedPart(makeMesh(
        'hospital_podium_cornice',
        makeRoundedBox(L.towerW + 0.56 * S, 0.42 * S, L.towerD + 0.56 * S, 0.08 * S, 1, 2.4),
        matTrim
    ));
    podiumCornice.position.set(0, L.curbH + L.podiumH - 0.16 * S, L.towerCenterZ);
    animGroup.add(podiumCornice);

    const erVestibule = markNamedPart(makeMesh(
        'er_recessed_vestibule',
        makeRecessedPanel(5.0 * S, 3.6 * S, 0.72 * S, 0.34 * S, 0.46 * S, 0.06 * S, { face: '+z' }),
        matTrim
    ));
    erVestibule.position.set(0, L.curbH + 1.80 * S, L.towerFrontZ + 0.06 * S);
    animGroup.add(erVestibule);

    const erBackGlow = makeMesh(
        'er_lobby_interior_glow',
        makeRoundedBox(4.18 * S, 2.86 * S, 0.10 * S, 0.02 * S, 1, 2.4),
        matBayGlow,
        false
    );
    erBackGlow.position.set(0, L.curbH + 1.76 * S, L.towerFrontZ - 0.04 * S);
    animGroup.add(erBackGlow);

    const erDoorGlassGeo = makeRoundedBox(1.88 * S, 2.74 * S, 0.08 * S, 0.02 * S, 1, 2.4);
    for (const [di, dx] of [[-1, -1.04 * S], [1, 1.04 * S]]) {
        const doorLeaf = makeMesh(`er_sliding_door_${di < 0 ? 'l' : 'r'}`, erDoorGlassGeo, matGlass, false);
        doorLeaf.position.set(dx, L.curbH + 1.72 * S, L.towerFrontZ + 0.18 * S);
        animGroup.add(doorLeaf);
    }
    erDoorGlassGeo.dispose();

    const erMullion = makeMesh(
        'er_door_center_mullion',
        makeRoundedBox(0.14 * S, 2.86 * S, 0.16 * S, 0.02 * S, 1, 2.4),
        matSteel
    );
    erMullion.position.set(0, L.curbH + 1.74 * S, L.towerFrontZ + 0.22 * S);
    animGroup.add(erMullion);

    // Asymmetric Ground-Floor ER Equipment: Left Oxygen/Med Cabinet + Right Triage Call Kiosk
    const medCabinet = markNamedPart(makeMesh(
        'er_oxygen_supply_alcove',
        makeRecessedPanel(2.1 * S, 2.4 * S, 0.68 * S, 0.18 * S, 0.36 * S, 0.04 * S, { face: '+z' }),
        matSteel
    ));
    medCabinet.position.set(-4.35 * S, L.curbH + 1.22 * S, L.towerFrontZ + 0.22 * S);
    animGroup.add(medCabinet);

    const o2TankGeo = new THREE.CylinderGeometry(0.18 * S, 0.18 * S, 1.55 * S, 10);
    for (const [ti, ox] of [[-1, -4.65 * S], [0, -4.35 * S], [1, -4.05 * S]]) {
        const tank = makeMesh(`er_o2_cylinder_${ti + 2}`, o2TankGeo, ti === 0 ? matSafety : matSteel);
        tank.position.set(ox, L.curbH + 0.92 * S, L.towerFrontZ + 0.30 * S);
        animGroup.add(tank);
    }
    o2TankGeo.dispose();

    const triageKiosk = markNamedPart(makeMesh(
        'er_triage_call_kiosk',
        makeRoundedBox(0.86 * S, 2.05 * S, 0.56 * S, 0.08 * S, 2, 2.4),
        matTrim
    ));
    triageKiosk.position.set(4.15 * S, L.curbH + 1.02 * S, L.towerFrontZ + 0.42 * S);
    animGroup.add(triageKiosk);

    const kioskScreen = makeMesh(
        'er_triage_kiosk_screen',
        makeRoundedBox(0.54 * S, 0.68 * S, 0.08 * S, 0.02 * S, 1, 2.4),
        matBeacon,
        false
    );
    kioskScreen.position.set(4.15 * S, L.curbH + 1.42 * S, L.towerFrontZ + 0.70 * S);
    animGroup.add(kioskScreen);

    // 3. Covered Drive-Through Ambulance Bay Canopy (Hero Focal Structure)
    const canopyRoof = markNamedPart(makeMesh(
        'ambulance_bay_canopy_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyThick, L.canopyD, 0.14 * S, 2, 2.5)),
        matFacade
    ));
    canopyRoof.position.set(0, L.canopyClearY + L.canopyThick * 0.5, L.bayCenterZ);
    animGroup.add(canopyRoof);

    const canopyRedBand = markNamedPart(makeMesh(
        'ambulance_canopy_red_band',
        makeRoundedBox(L.canopyW + 0.14 * S, 0.34 * S, L.canopyD + 0.14 * S, 0.06 * S, 1, 2.4),
        matSafety
    ));
    canopyRedBand.position.set(0, L.canopyClearY + L.canopyThick - 0.20 * S, L.bayCenterZ);
    animGroup.add(canopyRedBand);

    const canopyCoping = makeMesh(
        'ambulance_canopy_top_coping',
        makeRoundedBox(L.canopyW + 0.24 * S, 0.16 * S, L.canopyD + 0.24 * S, 0.04 * S, 1, 2.4),
        matTrim
    );
    canopyCoping.position.set(0, L.canopyClearY + L.canopyThick + 0.06 * S, L.bayCenterZ);
    animGroup.add(canopyCoping);

    const matCanopySign = makeCanvasDecal('mat_ambulance_fascia_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D2430';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        // Red cross emblem on left
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(30, 26, 76, 76);
        ctx2d.fillStyle = '#D6303E';
        ctx2d.fillRect(58, 36, 20, 56);
        ctx2d.fillRect(40, 54, 56, 20);
        // Text
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('EMERGENCY', 128, 46, w - 152);
        ctx2d.fillStyle = '#FF5A66';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('AMBULANCE BAY · DO NOT BLOCK', 128, 86, w - 152);
    }, {
        width: 512, height: 128,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.20
    });
    mountSurfaceDecal('ambulance_bay_front_sign', canopyRoof, matCanopySign, [L.canopyW * 0.72, 0.78 * S], {
        face: '+z', offsetUV: [0, -0.06 * S], surfaceOffset: 0.020 * S, parent: animGroup
    });

    // 4 Chunky Canopy Support Columns + Hazard Base Boots
    const colH = L.canopyClearY - L.apronH + 0.16 * S;
    const colGeo = makeRoundedBox(0.68 * S, colH, 0.68 * S, 0.12 * S, 2, 2.5);
    const bootGeo = makeRoundedBox(0.92 * S, 0.98 * S, 0.92 * S, 0.12 * S, 2, 2.4);
    const bootRingGeo = makeRoundedBox(0.98 * S, 0.22 * S, 0.98 * S, 0.04 * S, 1, 2.4);
    const colCoords = [
        ['fl', -5.05 * S, 6.85 * S],
        ['fr', 5.05 * S, 6.85 * S],
        ['rl', -5.05 * S, 2.55 * S],
        ['rr', 5.05 * S, 2.55 * S]
    ];
    for (const [tag, cx, cz] of colCoords) {
        const col = markNamedPart(makeMesh(`ambulance_canopy_col_${tag}`, colGeo, matSteel));
        col.position.set(cx, L.apronH + colH * 0.5 - 0.04 * S, cz);
        animGroup.add(col);
        const boot = makeMesh(`ambulance_col_boot_${tag}`, bootGeo, matConcrete);
        boot.position.set(cx, L.apronH + 0.46 * S, cz);
        animGroup.add(boot);
        const stripe = makeMesh(`ambulance_col_hazard_${tag}`, bootRingGeo, matHazard);
        stripe.position.set(cx, L.apronH + 0.78 * S, cz);
        animGroup.add(stripe);
    }
    colGeo.dispose(); bootGeo.dispose(); bootRingGeo.dispose();

    // Suspended Overhead Clearance Bar & Canopy Underside Bay Lights
    const clearanceBarY = L.canopyClearY - 0.62 * S;
    const clearanceBar = markNamedPart(makeMesh(
        'ambulance_clearance_bar',
        makeRoundedBox(L.canopyW - 2.2 * S, 0.22 * S, 0.22 * S, 0.04 * S, 1, 2.4),
        matHazard
    ));
    clearanceBar.position.set(0, clearanceBarY, 6.85 * S);
    animGroup.add(clearanceBar);

    for (const [si, sx] of [[-1, -3.6 * S], [1, 3.6 * S]]) {
        makeStrutBetween(
            `ambulance_clearance_rod_${si < 0 ? 'l' : 'r'}`,
            [sx, L.canopyClearY + 0.05 * S, 6.85 * S],
            [sx, clearanceBarY, 6.85 * S],
            0.055 * S,
            matSteel,
            { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const bayLightGeo = makeRoundedBox(2.4 * S, 0.14 * S, 0.56 * S, 0.04 * S, 1, 2.4);
    for (const [li, lx] of [[-1, -2.6 * S], [1, 2.6 * S]]) {
        const fixture = makeMesh(`ambulance_bay_ceiling_light_${li < 0 ? 'l' : 'r'}`, bayLightGeo, matBayGlow, false);
        fixture.position.set(lx, L.canopyClearY - 0.04 * S, L.bayCenterZ);
        animGroup.add(fixture);
    }
    bayLightGeo.dispose();

    // 4 Safety Bollards Protecting ER Entrance Curb
    const bolGeo = new THREE.CylinderGeometry(0.14 * S, 0.16 * S, 1.05 * S, 10);
    const bolCapGeo = new THREE.SphereGeometry(0.14 * S, 8, 6);
    for (const [bi, bx] of [[1, -3.1 * S], [2, -1.95 * S], [3, 1.95 * S], [4, 3.1 * S]]) {
        const bol = makeMesh(`er_safety_bollard_${bi}`, bolGeo, matSafety);
        bol.position.set(bx, L.curbH + 0.50 * S, L.towerFrontZ + 0.88 * S);
        animGroup.add(bol);
        const cap = makeMesh(`er_bollard_cap_${bi}`, bolCapGeo, matHazard);
        cap.position.set(bx, L.curbH + 1.02 * S, L.towerFrontZ + 0.88 * S);
        animGroup.add(cap);
    }
    bolGeo.dispose(); bolCapGeo.dispose();

    // 4. Multi-Story Hospital Emergency Wing Tower (Tiered Curtain Wall + 4-View Detailing)
    const tierW = L.towerW - 0.56 * S;
    const tierD = L.towerD - 0.56 * S;
    const tierFloorGeo = makeRoundedBox(tierW, L.floorH - 0.24 * S, tierD, 0.14 * S, 2, 2.5);
    const corniceGeo = makeRoundedBox(tierW + 0.44 * S, 0.30 * S, tierD + 0.44 * S, 0.06 * S, 1, 2.4);
    const frontWinGeo = makeRoundedBox(tierW - 1.10 * S, 1.56 * S, 0.16 * S, 0.03 * S, 1, 2.4);
    const sideWinGeo = makeRoundedBox(0.16 * S, 1.56 * S, tierD - 1.30 * S, 0.03 * S, 1, 2.4);
    const winGlowBandGeo = makeRoundedBox(tierW - 1.35 * S, 1.24 * S, 0.10 * S, 0.02 * S, 1, 2.4);

    for (let fi = 0; fi < L.tierSegments; fi++) {
        const fBotY = L.curbH + L.podiumH + fi * L.floorH;
        const fMidY = fBotY + L.floorH * 0.5;
        const floorBlock = makeMesh(`hospital_tower_floor_${fi + 1}`, tierFloorGeo, matFacade);
        floorBlock.position.set(0, fMidY, L.towerCenterZ);
        animGroup.add(floorBlock);

        const slabCornice = makeMesh(`hospital_floor_cornice_${fi + 1}`, corniceGeo, matTrim);
        slabCornice.position.set(0, fBotY + L.floorH - 0.12 * S, L.towerCenterZ);
        animGroup.add(slabCornice);

        // Front & Back curtain wall window bands
        for (const [sz, tag] of [[1, 'f'], [-1, 'b']]) {
            const wBand = makeMesh(`hospital_win_band_${fi + 1}_${tag}`, frontWinGeo, matGlass, false);
            wBand.position.set(0, fMidY + 0.12 * S, L.towerCenterZ + sz * (tierD * 0.5 + 0.04 * S));
            animGroup.add(wBand);
            if (fi % 2 === 0 || sz > 0) {
                const glowStrip = makeMesh(`hospital_win_glow_${fi + 1}_${tag}`, winGlowBandGeo, matBayGlow, false);
                glowStrip.position.set(0, fMidY + 0.12 * S, L.towerCenterZ + sz * (tierD * 0.5 - 0.04 * S));
                animGroup.add(glowStrip);
            }
        }

        // Left & Right side window bands
        for (const [sx, tag] of [[-1, 'l'], [1, 'r']]) {
            const sWin = makeMesh(`hospital_side_win_${fi + 1}_${tag}`, sideWinGeo, matGlass, false);
            sWin.position.set(sx * (tierW * 0.5 + 0.04 * S), fMidY + 0.12 * S, L.towerCenterZ);
            animGroup.add(sWin);
        }
    }
    tierFloorGeo.dispose(); corniceGeo.dispose(); frontWinGeo.dispose(); sideWinGeo.dispose(); winGlowBandGeo.dispose();

    // Vertical Architectural Pilasters (Front, Back & Sides)
    const pilGeo = makeRoundedBox(0.46 * S, upperTowerH + 0.24 * S, 0.42 * S, 0.06 * S, 1, 2.4);
    const pilMidY = L.curbH + L.podiumH + upperTowerH * 0.5;
    for (const px of [-tierW * 0.44, -tierW * 0.16, tierW * 0.16, tierW * 0.44]) {
        for (const [sz, tag] of [[1, 'f'], [-1, 'b']]) {
            const pil = makeMesh(`hospital_pilaster_${tag}_${Math.round(px * 10)}`, pilGeo, matConcrete);
            pil.position.set(px, pilMidY, L.towerCenterZ + sz * (tierD * 0.5 + 0.12 * S));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    // Asymmetric Vertical Glass Elevator / Stair Core on Left Flank (-X)
    const coreShaftH = L.podiumH + upperTowerH + 0.8 * S;
    const stairCore = markNamedPart(makeMesh(
        'hospital_elevator_stair_core',
        makeRoundedBox(1.85 * S, coreShaftH, 3.4 * S, 0.12 * S, 2, 2.4),
        matTrim
    ));
    stairCore.position.set(-(L.towerW * 0.5 + 0.62 * S), L.curbH + coreShaftH * 0.5 - 0.03 * S, L.towerCenterZ - 0.9 * S);
    animGroup.add(stairCore);

    const coreGlass = makeMesh(
        'hospital_stair_core_glass',
        makeRoundedBox(0.24 * S, coreShaftH - 1.4 * S, 2.1 * S, 0.04 * S, 1, 2.4),
        matGlass,
        false
    );
    coreGlass.position.set(-(L.towerW * 0.5 + 1.48 * S), L.curbH + coreShaftH * 0.5, L.towerCenterZ - 0.9 * S);
    animGroup.add(coreGlass);

    // Monumental Illuminated Red Medical Cross Landmark Emblem on Upper Front Facade
    const crossCenterY = roofDeckY - 2.35 * S;
    const crossZ = L.towerCenterZ + tierD * 0.5 + 0.28 * S;
    const crossBackplate = markNamedPart(makeMesh(
        'hospital_cross_backplate',
        makeRoundedBox(3.4 * S, 3.4 * S, 0.28 * S, 0.18 * S, 2, 2.5),
        matFacade
    ));
    crossBackplate.position.set(0, crossCenterY, crossZ);
    animGroup.add(crossBackplate);

    const crossV = markNamedPart(makeMesh(
        'hospital_cross_emblem_v',
        makeRoundedBox(0.88 * S, 2.55 * S, 0.22 * S, 0.08 * S, 2, 2.4),
        matBeacon,
        false
    ));
    crossV.position.set(0, crossCenterY, crossZ + 0.18 * S);
    const crossH = markNamedPart(makeMesh(
        'hospital_cross_emblem_h',
        makeRoundedBox(2.55 * S, 0.88 * S, 0.22 * S, 0.08 * S, 2, 2.4),
        matBeacon,
        false
    ));
    crossH.position.set(0, crossCenterY, crossZ + 0.21 * S);
    animGroup.add(crossV, crossH);

    // 5. Roof Parapet, Mechanical Penthouse, HVAC Chillers & Communications Spire
    const roofParapet = markNamedPart(makeMesh(
        'hospital_roof_parapet',
        makeRecessedPanel(L.towerW, 0.95 * S, L.towerD, 0.45 * S, 0.55 * S, 0.06 * S, { face: '+y' }),
        matConcrete
    ));
    roofParapet.position.set(0, roofDeckY + 0.42 * S, L.towerCenterZ);
    animGroup.add(roofParapet);

    const penthouse = markNamedPart(makeMesh(
        'hospital_mechanical_penthouse',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pentW, L.pentH, L.pentD, 0.14 * S, 2, 2.5)),
        matTrim
    ));
    penthouse.position.set(-2.1 * S, roofDeckY + L.pentH * 0.5 + 0.12 * S, L.towerCenterZ - 0.9 * S);
    animGroup.add(penthouse);

    const pentRoofCap = makeMesh(
        'hospital_penthouse_cap',
        makeRoundedBox(L.pentW + 0.34 * S, 0.26 * S, L.pentD + 0.34 * S, 0.06 * S, 1, 2.4),
        matSteel
    );
    pentRoofCap.position.set(-2.1 * S, pentTopY + 0.10 * S, L.towerCenterZ - 0.9 * S);
    animGroup.add(pentRoofCap);

    // Dual HVAC Chiller Units on Rear-Left Penthouse Deck
    const hvacGeo = makeRoundedBox(1.55 * S, 1.15 * S, 1.35 * S, 0.08 * S, 1, 2.4);
    for (const [hi, hx] of [[1, -3.9 * S], [2, -1.8 * S]]) {
        const hvac = makeMesh(`hospital_hvac_chiller_${hi}`, hvacGeo, matSteel);
        hvac.position.set(hx, pentTopY + 0.68 * S, L.towerCenterZ - 1.9 * S);
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    // Communications & Aviation Beacon Spire
    const spireX = -3.8 * S;
    const spireZ = L.towerCenterZ + 0.4 * S;
    const spireBase = makeMesh(
        'hospital_spire_pedestal',
        makeRoundedBox(1.15 * S, 0.65 * S, 1.15 * S, 0.08 * S, 1, 2.4),
        matConcrete
    );
    spireBase.position.set(spireX, pentTopY + 0.38 * S, spireZ);
    animGroup.add(spireBase);

    const spireMast = markNamedPart(makeMesh(
        'hospital_comms_spire_mast',
        new THREE.CylinderGeometry(0.08 * S, 0.24 * S, L.spireH, 10),
        matSteel
    ));
    spireMast.position.set(spireX, pentTopY + L.spireH * 0.5 + 0.22 * S, spireZ);
    animGroup.add(spireMast);

    const dishRingGeo = new THREE.CylinderGeometry(0.56 * S, 0.56 * S, 0.14 * S, 12);
    for (const [ri, ry] of [[1, pentTopY + L.spireH * 0.38], [2, pentTopY + L.spireH * 0.66]]) {
        const ring = makeMesh(`hospital_spire_ring_${ri}`, dishRingGeo, matTrim);
        ring.position.set(spireX, ry, spireZ);
        animGroup.add(ring);
    }
    dishRingGeo.dispose();

    const aviationBeacon = markNamedPart(makeMesh(
        'hospital_aviation_beacon',
        new THREE.SphereGeometry(0.30 * S, 10, 8),
        matBeacon,
        false
    ));
    aviationBeacon.position.set(spireX, spireTopY + 0.34 * S, spireZ);
    animGroup.add(aviationBeacon);

    // 6. Optional Elevated Rooftop Medevac Helipad (Structure Knob)
    if (hasHelipad) {
        const heliX = 3.25 * S;
        const heliZ = L.towerCenterZ + 0.55 * S;
        const heliY = roofDeckY + 1.85 * S;

        const heliDeck = markNamedPart(makeMesh(
            'hospital_medevac_helipad',
            new THREE.CylinderGeometry(L.rHeliPad, L.rHeliPad * 0.96, 0.34 * S, 8),
            matConcrete
        ));
        heliDeck.position.set(heliX, heliY, heliZ);
        animGroup.add(heliDeck);

        const heliRim = makeMesh(
            'hospital_helipad_safety_rim',
            new THREE.CylinderGeometry(L.rHeliPad + 0.24 * S, L.rHeliPad + 0.24 * S, 0.16 * S, 8),
            matSteel
        );
        heliRim.position.set(heliX, heliY - 0.14 * S, heliZ);
        animGroup.add(heliRim);

        const matHeliDecal = makeCanvasDecal('mat_helipad_h_marking', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#363E4A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E5A928';
            ctx2d.lineWidth = 22;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.fillRect(w * 0.32, h * 0.25, w * 0.10, h * 0.50);
            ctx2d.fillRect(w * 0.58, h * 0.25, w * 0.10, h * 0.50);
            ctx2d.fillRect(w * 0.32, h * 0.45, w * 0.36, h * 0.10);
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.84, metalness: 0.02 });
        mountSurfaceDecal('hospital_helipad_decal', heliDeck, matHeliDecal, [L.rHeliPad * 1.72, L.rHeliPad * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.018 * S, parent: animGroup
        });

        const heliLightGeo = new THREE.SphereGeometry(0.16 * S, 8, 6);
        for (let hi = 0; hi < 4; hi++) {
            const ang = (hi + 0.5) * Math.PI * 0.5;
            const px = heliX + Math.cos(ang) * (L.rHeliPad * 0.72);
            const pz = heliZ + Math.sin(ang) * (L.rHeliPad * 0.72);
            makeStrutBetween(
                `hospital_helipad_strut_${hi + 1}`,
                [heliX + Math.cos(ang) * (L.rHeliPad * 0.52), roofDeckY + 0.16 * S, heliZ + Math.sin(ang) * (L.rHeliPad * 0.52)],
                [px, heliY - 0.08 * S, pz],
                0.15 * S,
                matSteel,
                { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
            );
            const lamp = makeMesh(`hospital_helipad_beacon_${hi + 1}`, heliLightGeo, matBeacon, false);
            lamp.position.set(heliX + Math.cos(ang) * (L.rHeliPad + 0.06 * S), heliY + 0.18 * S, heliZ + Math.sin(ang) * (L.rHeliPad + 0.06 * S));
            animGroup.add(lamp);
        }
        heliLightGeo.dispose();
    }

    // Rear Loading / Emergency Backup Generator Module (Back-3/4 Polish)
    const genBox = markNamedPart(makeMesh(
        'hospital_backup_generator',
        makeRoundedBox(3.6 * S, 2.2 * S, 1.9 * S, 0.10 * S, 2, 2.4),
        matTrim
    ));
    placeOnPlinth(genBox, apronBase, { xRatio: 0.54, zRatio: -0.82, margin: 0.35 * S, embed: 0.04 * S });
    animGroup.add(genBox);

    // Sockets (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [0, L.curbH, L.towerFrontZ + 0.72 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [spireX, spireTopY + 0.68 * S, spireZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.canopyClearY + L.canopyThick * 0.5, L.bayCenterZ + L.canopyD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small'] });

    // Analytical Physics Colliders (3 boxes, layer: architecture)
    addCollider({
        name: 'col_hospital_apron',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.apronH * 0.5, 0],
        halfExtents: [L.apronW * 0.5, L.apronH * 0.5, L.apronD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_hospital_tower',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.curbH + roofDeckY) * 0.5, L.towerCenterZ],
        halfExtents: [L.towerW * 0.52, (roofDeckY - L.curbH) * 0.5, L.towerD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_ambulance_canopy',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.canopyClearY + L.canopyThick * 0.5, L.bayCenterZ],
        halfExtents: [L.canopyW * 0.5, L.canopyThick * 0.5, L.canopyD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}