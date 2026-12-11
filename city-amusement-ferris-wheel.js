// Asset: city_amusement_ferris_wheel | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama + autonomous rotor_pivot
// Height: 24.2m - 33.1m across all 5 presets | Pivot: bottom-center | +Z Forward

export const meta = {
    id: 'city_amusement_ferris_wheel',
    name: 'Amusement Park Ferris Wheel',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'rotary_attraction', 'night_beacon'],
    sceneTags: ['ferris_wheel', 'amusement_park', 'carnival', 'landmark', 'city', 'attraction', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carnival_crimson', options: ['carnival_crimson', 'harbor_azure', 'sunset_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.10, step: 0.02 },
        cabinCount: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 2 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Carnival Crimson Wheel', values: { colorway: 'carnival_crimson', accentColor: '', wheelRatio: 1.0, cabinCount: 12, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pier Wheel', values: { colorway: 'harbor_azure', accentColor: '', wheelRatio: 0.92, cabinCount: 8, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Skyline Wheel', values: { colorway: 'sunset_gold', accentColor: '', wheelRatio: 1.10, cabinCount: 16, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Carnival Lights', values: { colorway: 'carnival_crimson', accentColor: '#FF9E2C', wheelRatio: 1.0, cabinCount: 14, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Harbor Minimalist', values: { colorway: 'harbor_azure', accentColor: '#00E5FF', wheelRatio: 1.04, cabinCount: 10, hasFloodlights: false, nightMode: false, scale: 0.98 } }
    },
    relatedAssets: ['city_carousel_pavilion', 'city_roller_coaster_arch', 'city_park_ticket_kiosk', 'city_promenade_lamp_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carnival_crimson', 'harbor_azure', 'sunset_gold'], 'carnival_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelRatio = clamp(options.wheelRatio, 0.92, 1.10, 1.0);
    const cabinCount = clampInt(options.cabinCount, 8, 16, 12);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelRatio, cabinCount, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        carnival_crimson: {
            cabinA: '#C93B4B',
            cabinB: '#FFF6E5',
            frame: '#DCE4EC',
            wheelMetal: '#B8C4D0',
            brass: '#D4A24C',
            stone: '#7A828E',
            wood: '#9C6B3F',
            glass: '#8FD3F4',
            glow: '#FF9E2C'
        },
        harbor_azure: {
            cabinA: '#2F6FD6',
            cabinB: '#FFF6E5',
            frame: '#E8EEF4',
            wheelMetal: '#B8C4D0',
            brass: '#D4A24C',
            stone: '#6B7482',
            wood: '#8A5E3B',
            glass: '#9BE0FF',
            glow: '#00E5FF'
        },
        sunset_gold: {
            cabinA: '#D97B29',
            cabinB: '#C93B4B',
            frame: '#3A414A',
            wheelMetal: '#D4A24C',
            brass: '#E2B862',
            stone: '#736C64',
            wood: '#6E4726',
            glass: '#8FD3F4',
            glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carnival_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWheel = 12.0 * S * wheelRatio;
    const baseH = 1.60 * S;
    const hubY = baseH + rWheel + 2.60 * S;

    const L = strictLayout({
        S,
        wheelRatio,
        cabinCount,
        plazaW: 16.8 * S,
        plazaH: 0.78 * S,
        plazaD: 12.6 * S,
        deckW: 12.4 * S,
        deckH: 0.84 * S,
        deckD: 8.2 * S,
        baseH,
        rWheel,
        rInner: rWheel * 0.74,
        rHub: 1.48 * S,
        rTubeOuter: 0.24 * S,
        rTubeInner: 0.16 * S,
        rimHalfZ: 1.05 * S,
        towerHalfZ: 2.35 * S,
        legFootX: 5.25 * S,
        legFootZ: 3.75 * S,
        hubY,
        gondolaW: 1.56 * S,
        gondolaH: 1.72 * S,
        gondolaD: 1.42 * S,
        boothX: 5.65 * S,
        boothZ: 3.15 * S,
        kioskX: -5.65 * S,
        kioskZ: 2.95 * S,
        archZ: 5.55 * S,
        topY: hubY + rWheel + 0.45 * S
    });

    const matStone = makeMat('mat_fw_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_fw_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matCabinA = makeMat('mat_fw_cabin_a', 'primary_surface', {
        color: pal.cabinA, roughness: 0.42, metalness: 0.06, aoAxis: 'radial_z'
    });
    const matCabinB = makeMat('mat_fw_cabin_b', 'cloth_accent', {
        color: pal.cabinB, roughness: 0.46, metalness: 0.04, aoAxis: 'radial_z'
    });
    const matBoothPrimary = makeMat('mat_fw_booth_primary', 'primary_surface', {
        color: pal.cabinA, roughness: 0.44, metalness: 0.05
    });
    const matBoothTrim = makeMat('mat_fw_booth_trim', 'cloth_accent', {
        color: pal.cabinB, roughness: 0.48, metalness: 0.04
    });
    const matFrame = makeMat('mat_fw_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matWheelMetal = makeMat('mat_fw_wheel_metal', 'metal_hardware', {
        color: pal.wheelMetal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_fw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_fw_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_fw_lights', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carnival_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fw_stone) matByName.mat_fw_stone.color.set(p.stone);
        if (matByName.mat_fw_wood) matByName.mat_fw_wood.color.set(p.wood);
        if (matByName.mat_fw_cabin_a) matByName.mat_fw_cabin_a.color.set(p.cabinA);
        if (matByName.mat_fw_cabin_b) matByName.mat_fw_cabin_b.color.set(p.cabinB);
        if (matByName.mat_fw_booth_primary) matByName.mat_fw_booth_primary.color.set(p.cabinA);
        if (matByName.mat_fw_booth_trim) matByName.mat_fw_booth_trim.color.set(p.cabinB);
        if (matByName.mat_fw_frame) matByName.mat_fw_frame.color.set(p.frame);
        if (matByName.mat_fw_wheel_metal) matByName.mat_fw_wheel_metal.color.set(p.wheelMetal);
        if (matByName.mat_fw_brass) matByName.mat_fw_brass.color.set(p.brass);
        if (matByName.mat_fw_lights) {
            matByName.mat_fw_lights.color.set(g);
            setDayEmissive(matByName.mat_fw_lights, g, 0.32);
            setNightEmissive(matByName.mat_fw_lights, g, 1.65);
        }
    });

    // 1. Base Plaza, Boarding Deck & Non-Overlapping Stairs
    const plazaBase = markNamedPart(makeMesh(
        'ferris_plaza_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plazaW, L.plazaH, L.plazaD, 0.14 * S, 1, 2.5)),
        matStone
    ));
    plazaBase.position.set(0, L.plazaH * 0.5, 0);
    animGroup.add(plazaBase);

    const boardingDeck = markNamedPart(makeMesh(
        'ferris_boarding_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.10 * S, 1, 2.5)),
        matWood
    ));
    boardingDeck.position.set(0, L.plazaH + L.deckH * 0.5 - 0.02 * S, 0);
    animGroup.add(boardingDeck);

    const deckTrim = makeMesh(
        'ferris_deck_fascia',
        makeRoundedBox(L.deckW + 0.16 * S, 0.18 * S, L.deckD + 0.16 * S, 0.04 * S, 1, 2.5),
        matBrass
    );
    deckTrim.position.set(0, L.baseH - 0.10 * S, 0);
    animGroup.add(deckTrim);

    for (const [sideTag, sz] of [['front', 1], ['rear', -1]]) {
        for (let si = 0; si < 3; si++) {
            const stepH = (L.deckH * (3 - si)) / 3;
            const stepW = (3.8 - si * 0.14) * S;
            const stepD = 0.52 * S;
            const stepGeo = makeRoundedBox(stepW, stepH, stepD, 0.04 * S, 1, 2.5);
            const stepMesh = makeMesh(`ferris_stair_${sideTag}_${si + 1}`, stepGeo, matStone);
            stepMesh.position.set(0, L.plazaH + stepH * 0.5 - 0.02 * S, sz * (L.deckD * 0.5 + 0.28 * S + si * 0.52 * S));
            animGroup.add(stepMesh);
            stepGeo.dispose();
        }
    }

    // Safety Balustrades on Boarding Deck
    const railPostGeo = makeRoundedBox(0.14 * S, 1.05 * S, 0.14 * S, 0.03 * S, 1, 2.5);
    const railBarXGeo = makeRoundedBox(3.4 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rz = sz * (L.deckD * 0.5 - 0.24 * S);
        for (const sx of [-1, 1]) {
            const cx = sx * 3.85 * S;
            const barTop = makeMesh(`ferris_rail_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, railBarXGeo, matBrass);
            barTop.position.set(cx, L.baseH + 0.96 * S, rz);
            animGroup.add(barTop);
            for (const px of [-1.62 * S, 0, 1.62 * S]) {
                const post = makeMesh(`ferris_rail_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${Math.round(px * 10)}`, railPostGeo, matFrame);
                post.position.set(cx + px, L.baseH + 0.48 * S, rz);
                animGroup.add(post);
            }
        }
    }
    railPostGeo.dispose();
    railBarXGeo.dispose();

    // 2. Front Entrance Marquee Arch (+Z)
    const archPillarGeo = makeRoundedBox(0.46 * S, 4.15 * S, 0.46 * S, 0.06 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const pillar = markNamedPart(makeMesh(`ferris_entry_pillar_${sx > 0 ? 'l' : 'r'}`, archPillarGeo, matFrame));
        pillar.position.set(sx * 2.45 * S, L.plazaH + 2.02 * S, L.archZ);
        animGroup.add(pillar);
        const cap = makeMesh(`ferris_entry_finial_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.24 * S, 8, 6), matBrass);
        cap.position.set(sx * 2.45 * S, L.plazaH + 4.35 * S, L.archZ);
        animGroup.add(cap);
    }
    archPillarGeo.dispose();

    const archHeader = markNamedPart(makeMesh(
        'ferris_entry_marquee',
        bakeConvexEdgeHighlight(makeRoundedBox(5.85 * S, 1.15 * S, 0.56 * S, 0.08 * S, 1, 2.5)),
        matBoothPrimary
    ));
    archHeader.position.set(0, L.plazaH + 4.25 * S, L.archZ);
    animGroup.add(archHeader);

    const matMarqueeSign = makeCanvasDecal('mat_fw_marquee_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SKY WHEEL', w * 0.5, h * 0.52, w - 72);
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
        nightUseAccent: true
    });
    mountSurfaceDecal('ferris_marquee_decal', archHeader, matMarqueeSign, [4.85 * S, 0.86 * S], {
        face: '+z', surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 3. Hero Asymmetry: Ticket Booth (+X) & Operator Control Kiosk (-X)
    const boothBody = markNamedPart(makeMesh(
        'ferris_ticket_booth',
        bakeConvexEdgeHighlight(makeRoundedBox(2.45 * S, 2.65 * S, 2.15 * S, 0.10 * S, 1, 2.5)),
        matBoothPrimary
    ));
    boothBody.position.set(L.boothX, L.plazaH + 1.30 * S, L.boothZ);
    animGroup.add(boothBody);

    const boothWindow = makeMesh(
        'ferris_ticket_window',
        makeRecessedPanel(1.52 * S, 1.05 * S, 0.24 * S, 0.14 * S, 0.14 * S, 0.03 * S),
        matBoothTrim
    );
    boothWindow.position.set(L.boothX, L.plazaH + 1.52 * S, L.boothZ + 1.08 * S);
    animGroup.add(boothWindow);

    const boothGlass = makeMesh(
        'ferris_ticket_glass',
        makeRoundedBox(1.22 * S, 0.78 * S, 0.06 * S, 0.01 * S, 1, 2.5),
        matGlass,
        false
    );
    boothGlass.position.set(L.boothX, L.plazaH + 1.52 * S, L.boothZ + 1.06 * S);
    animGroup.add(boothGlass);

    const boothRoof = markNamedPart(makeMesh(
        'ferris_ticket_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(2.92 * S, 0.62 * S, 2.62 * S, 0.12 * S, 1, 2.4, 0.72)),
        matBoothTrim
    ));
    boothRoof.position.set(L.boothX, L.plazaH + 2.86 * S, L.boothZ);
    animGroup.add(boothRoof);

    const boothFinial = makeMesh('ferris_ticket_finial', new THREE.SphereGeometry(0.20 * S, 8, 6), matBrass);
    boothFinial.position.set(L.boothX, L.plazaH + 3.30 * S, L.boothZ);
    animGroup.add(boothFinial);

    const matTicketSign = makeCanvasDecal('mat_fw_ticket_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TICKETS', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 384, height: 128,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('ferris_ticket_decal', boothBody, matTicketSign, [1.65 * S, 0.42 * S], {
        face: '+z', offsetUV: [0, 0.96 * S], surfaceOffset: 0.020 * S, parent: animGroup
    });

    const kioskBody = markNamedPart(makeMesh(
        'ferris_operator_kiosk',
        bakeConvexEdgeHighlight(makeRoundedBox(2.05 * S, 2.15 * S, 1.85 * S, 0.08 * S, 1, 2.5)),
        matFrame
    ));
    kioskBody.position.set(L.kioskX, L.plazaH + 1.05 * S, L.kioskZ);
    animGroup.add(kioskBody);

    const kioskConsole = makeMesh(
        'ferris_kiosk_console',
        makeRecessedPanel(1.36 * S, 0.88 * S, 0.22 * S, 0.12 * S, 0.12 * S, 0.02 * S),
        matStone
    );
    kioskConsole.position.set(L.kioskX, L.plazaH + 1.25 * S, L.kioskZ + 0.92 * S);
    animGroup.add(kioskConsole);

    const kioskBeacon = makeMesh('ferris_kiosk_beacon', new THREE.SphereGeometry(0.18 * S, 8, 6), matGlow, false);
    kioskBeacon.position.set(L.kioskX, L.plazaH + 2.26 * S, L.kioskZ);
    animGroup.add(kioskBeacon);

    // 4. Twin A-Frame Support Towers & Main Axle Housing
    const footingGeo = makeRoundedBox(1.48 * S, 1.10 * S, 1.48 * S, 0.10 * S, 1, 2.5, 0.86);
    const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.75 * S, 1.65 * S, 0.92 * S, 0.14 * S, 1, 2.5));
    const capGeo = makeLatheProfile([
        [0, 0], [0.68 * S, 0], [0.68 * S, 0.28 * S], [0.46 * S, 0.42 * S], [0, 0.42 * S]
    ], 12);

    for (const [zTag, sz] of [['front', 1], ['rear', -1]]) {
        const bearingPos = [0, L.hubY, sz * L.towerHalfZ];
        const bearing = markNamedPart(makeMesh(`ferris_axle_bearing_${zTag}`, bearingGeo, matFrame));
        bearing.position.set(bearingPos[0], bearingPos[1], bearingPos[2]);
        animGroup.add(bearing);

        const bearingCap = makeMesh(`ferris_bearing_cap_${zTag}`, capGeo, matBrass);
        bearingCap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        bearingCap.position.set(0, L.hubY, sz * (L.towerHalfZ + 0.42 * S));
        animGroup.add(bearingCap);

        const footPts = [];
        for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
            const fx = sx * L.legFootX;
            const fz = sz * L.legFootZ;
            const footing = makeMesh(`ferris_tower_footing_${zTag}_${xTag}`, footingGeo, matStone);
            footing.position.set(fx, L.plazaH + 0.52 * S, fz);
            animGroup.add(footing);

            const legStart = [fx, L.plazaH + 0.92 * S, fz];
            const legEnd = [sx * 0.55 * S, L.hubY - 0.20 * S, sz * L.towerHalfZ];
            footPts.push({ start: legStart, end: legEnd });

            makeStrutBetween(`ferris_tower_leg_${zTag}_${xTag}`, legStart, legEnd, [0.36 * S, 0.26 * S], matFrame, {
                embed: 0.18 * S, radialSeg: 10, parent: animGroup
            });
        }

        const midY = L.plazaH + (L.hubY - L.plazaH) * 0.42;
        const midX = L.legFootX * 0.58 + 0.55 * S * 0.42;
        const midZ = sz * (L.legFootZ * 0.58 + L.towerHalfZ * 0.42);
        makeStrutBetween(
            `ferris_tower_crossbar_${zTag}`,
            [-midX, midY, midZ],
            [midX, midY, midZ],
            0.18 * S,
            matFrame,
            { embed: 0.12 * S, radialSeg: 8, parent: animGroup }
        );

        const hiY = L.plazaH + (L.hubY - L.plazaH) * 0.72;
        const hiX = L.legFootX * 0.28 + 0.55 * S * 0.72;
        const hiZ = sz * (L.legFootZ * 0.28 + L.towerHalfZ * 0.72);
        makeStrutBetween(
            `ferris_tower_xbrace_a_${zTag}`,
            [-midX, midY, midZ + 0.06 * S],
            [hiX, hiY, hiZ + 0.06 * S],
            0.11 * S,
            matBrass,
            { embed: 0.10 * S, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            `ferris_tower_xbrace_b_${zTag}`,
            [midX, midY, midZ - 0.06 * S],
            [-hiX, hiY, hiZ - 0.06 * S],
            0.11 * S,
            matBrass,
            { embed: 0.10 * S, radialSeg: 6, parent: animGroup }
        );
    }
    footingGeo.dispose();
    bearingGeo.dispose();
    capGeo.dispose();

    const axleGeo = makeLatheProfile([
        [0, -L.towerHalfZ], [0.42 * S, -L.towerHalfZ], [0.42 * S, L.towerHalfZ], [0, L.towerHalfZ]
    ], 12);
    axleGeo.rotateX(Math.PI * 0.5);
    const axleMesh = markNamedPart(makeMesh('ferris_main_axle', axleGeo, matBrass));
    axleMesh.position.set(0, L.hubY, 0);
    animGroup.add(axleMesh);
    axleGeo.dispose();

    // 5. Autonomous Rotating Wheel Assembly (rotor_pivot at [0, L.hubY, 0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.hubY, 0], {
        role: 'ferris_wheel_rotor',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 1.8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubDrumGeo = makeLatheProfile([
        [0, -L.rimHalfZ * 1.18],
        [L.rHub, -L.rimHalfZ * 1.18],
        [L.rHub * 1.12, -L.rimHalfZ * 0.85],
        [L.rHub * 1.12, L.rimHalfZ * 0.85],
        [L.rHub, L.rimHalfZ * 1.18],
        [0, L.rimHalfZ * 1.18]
    ], 16);
    hubDrumGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('ferris_wheel_hub', hubDrumGeo, matWheelMetal)));
    hubDrumGeo.dispose();

    const hubRingGeo = new THREE.TorusGeometry(L.rHub * 0.84, 0.12 * S, 8, 18);
    for (const [zTag, sz] of [['front', 1], ['rear', -1]]) {
        const hubGlow = makeMesh(`ferris_hub_ring_${zTag}`, hubRingGeo, matGlow, false);
        hubGlow.position.set(0, 0, sz * (L.rimHalfZ * 1.20));
        rotorPivot.add(hubGlow);
    }
    hubRingGeo.dispose();

    const outerRimGeo = new THREE.TorusGeometry(L.rWheel, L.rTubeOuter, 8, 32);
    const innerRimGeo = new THREE.TorusGeometry(L.rInner, L.rTubeInner, 8, 28);
    for (const [zTag, sz] of [['front', 1], ['rear', -1]]) {
        const outerRim = markNamedPart(makeMesh(`ferris_outer_rim_${zTag}`, outerRimGeo, matWheelMetal));
        outerRim.position.set(0, 0, sz * L.rimHalfZ);
        const innerRim = makeMesh(`ferris_inner_rim_${zTag}`, innerRimGeo, matWheelMetal);
        innerRim.position.set(0, 0, sz * (L.rimHalfZ * 0.92));
        rotorPivot.add(outerRim, innerRim);
    }
    outerRimGeo.dispose();
    innerRimGeo.dispose();

    // Shared Gondola & Bulb Geometries
    const bulbGeo = new THREE.SphereGeometry(0.16 * S, 6, 5);
    const hangerGeo = makeRoundedBox(0.24 * S, 0.62 * S, 0.24 * S, 0.04 * S, 1, 2.5);
    const tubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW, 0.88 * S, L.gondolaD, 0.18 * S, 1, 2.4));
    const cabinGlassGeo = makeRoundedBox(L.gondolaW - 0.14 * S, 0.82 * S, L.gondolaD - 0.14 * S, 0.12 * S, 1, 2.4);
    const cabinRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW + 0.08 * S, 0.26 * S, L.gondolaD + 0.08 * S, 0.08 * S, 1, 2.5));

    for (let i = 0; i < L.cabinCount; i++) {
        const theta = (i / L.cabinCount) * Math.PI * 2;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        const px = cosT * L.rWheel;
        const py = sinT * L.rWheel;
        const hx = cosT * (L.rHub * 0.92);
        const hy = sinT * (L.rHub * 0.92);

        for (const [zTag, sz] of [['front', 1], ['rear', -1]]) {
            makeStrutBetween(
                `ferris_spoke_${i + 1}_${zTag}`,
                [hx, hy, sz * L.rimHalfZ],
                [px, py, sz * L.rimHalfZ],
                0.095 * S,
                matWheelMetal,
                { embed: 0.08 * S, radialSeg: 6, parent: rotorPivot }
            );
            const bulb = makeMesh(`ferris_rim_bulb_${i + 1}_${zTag}`, bulbGeo, matGlow, false);
            bulb.position.set(cosT * (L.rWheel + 0.26 * S), sinT * (L.rWheel + 0.26 * S), sz * (L.rimHalfZ + 0.08 * S));
            rotorPivot.add(bulb);
        }

        // Crossbar axle bridging front and rear rims
        makeStrutBetween(
            `ferris_cabin_bar_${i + 1}`,
            [px, py, -L.rimHalfZ],
            [px, py, L.rimHalfZ],
            0.09 * S,
            matBrass,
            { embed: 0.10 * S, radialSeg: 6, parent: rotorPivot }
        );

        // Gondola Cabin suspended below crossbar
        const matCabin = i % 2 === 0 ? matCabinA : matCabinB;
        const hanger = makeMesh(`ferris_cabin_hanger_${i + 1}`, hangerGeo, matBrass);
        hanger.position.set(px, py - 0.30 * S, 0);
        const roof = makeMesh(`ferris_cabin_roof_${i + 1}`, cabinRoofGeo, matCabin);
        roof.position.set(px, py - 0.64 * S, 0);
        const glass = makeMesh(`ferris_cabin_glass_${i + 1}`, cabinGlassGeo, matGlass, false);
        glass.position.set(px, py - 1.14 * S, 0);
        const tub = makeMesh(`ferris_cabin_tub_${i + 1}`, tubGeo, matCabin);
        tub.position.set(px, py - 1.72 * S, 0);
        rotorPivot.add(hanger, roof, glass, tub);
    }
    bulbGeo.dispose();
    hangerGeo.dispose();
    tubGeo.dispose();
    cabinGlassGeo.dispose();
    cabinRoofGeo.dispose();

    // 6. Optional Architectural Floodlight Pedestals
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.58 * S, 0.88 * S, 0.58 * S, 0.08 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        for (const [fx, fz] of [[-0.86, 0.84], [0.86, 0.84], [-0.86, -0.84], [0.86, -0.84]]) {
            const post = makeMesh(`ferris_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampGeo, matFrame);
            placeOnPlinth(post, plazaBase, { xRatio: fx, zRatio: fz, margin: 0.32 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`ferris_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.52 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // 7. Mandatory 16D Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plazaH, L.archZ + 0.65 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('roof_mount', animGroup, [0, L.topY + 0.35 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_ferris_plaza',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0],
        halfExtents: [L.plazaW * 0.5, L.baseH * 0.5, L.plazaD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_ferris_wheel',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.hubY, 0],
        halfExtents: [L.rWheel + 0.85 * S, L.rWheel + 0.85 * S, L.towerHalfZ + 0.75 * S],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_ferris_ticket_booth',
        type: 'box',
        parentNode: animGroup,
        center: [L.boothX, L.plazaH + 1.60 * S, L.boothZ],
        halfExtents: [1.46 * S, 1.60 * S, 1.32 * S],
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