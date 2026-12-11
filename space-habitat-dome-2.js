// Asset: space_habitat_dome | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Monumental pressurized colony biodome with geodesic exo-ribs, airlock vestibule,
// internal hydroponic habitat core, atmospheric spire, solar wings, and cryo-comms annex.

export const meta = {
    id: 'space_habitat_dome',
    name: 'Space Habitat Dome',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 13.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'colony_hub', 'night_beacon'],
    sceneTags: ['space', 'scifi', 'habitat', 'dome', 'colony', 'biodome', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_ceramic', options: ['lunar_ceramic', 'mars_ochre', 'orbital_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasSolarArrays: { type: 'boolean', group: 'structure', default: true },
        hasCommsTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lunar Colony Biodome',
            values: { colorway: 'lunar_ceramic', accentColor: '', spireRatio: 1.0, hasSolarArrays: true, hasCommsTower: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mars Outpost Core',
            values: { colorway: 'mars_ochre', accentColor: '', spireRatio: 0.9, hasSolarArrays: false, hasCommsTower: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Terraforming Hub',
            values: { colorway: 'lunar_ceramic', accentColor: '', spireRatio: 1.15, hasSolarArrays: true, hasCommsTower: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Beacon Habitat',
            values: { colorway: 'orbital_obsidian', accentColor: '#00E5FF', spireRatio: 1.05, hasSolarArrays: true, hasCommsTower: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mars Relay Station',
            values: { colorway: 'mars_ochre', accentColor: '#FF9E2C', spireRatio: 0.95, hasSolarArrays: false, hasCommsTower: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['lunar_cargo_rover', 'orbital_landing_pad', 'colony_solar_tower', 'deep_space_relay_dish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, wrapRibbonOnSurface,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_ceramic', 'mars_ochre', 'orbital_obsidian'], 'lunar_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const hasSolarArrays = options.hasSolarArrays !== undefined ? Boolean(options.hasSolarArrays) : true;
    const hasCommsTower = options.hasCommsTower !== undefined ? Boolean(options.hasCommsTower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasSolarArrays, hasCommsTower, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        lunar_ceramic: { hull: '#E6ECF2', pad: '#5B6470', frame: '#363E4A', metal: '#C8D2DC', solar: '#1E3C6E', foliage: '#4BA353', glow: '#00E5FF' },
        mars_ochre: { hull: '#DFC7A8', pad: '#7D543D', frame: '#403430', metal: '#D4A24C', solar: '#22385E', foliage: '#56A846', glow: '#FF9E2C' },
        orbital_obsidian: { hull: '#454F5E', pad: '#2C313A', frame: '#20252E', metal: '#B8C4D0', solar: '#183058', foliage: '#3B8C5A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        rPlinth: 12.2 * S,
        plinthH: 1.45 * S,
        apronH: 0.48 * S,
        rCollar: 9.6 * S,
        collarH: 2.35 * S,
        rDome: 8.85 * S,
        domeH: 11.4 * S,
        rOculus: 2.35 * S,
        oculusH: 1.15 * S,
        spireH: 10.6 * S * spireRatio,
        airlockW: 4.2 * S,
        airlockH: 4.0 * S,
        airlockD: 3.4 * S,
        rearBayW: 4.4 * S,
        rearBayH: 3.1 * S,
        rearBayD: 2.6 * S,
        solarSpanX: 5.4 * S,
        solarDepthZ: 3.8 * S,
        rTank: 0.92 * S,
        tankH: 4.2 * S,
        commsH: 9.2 * S
    });

    const matHull = makeMat('mat_hab_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.06, microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matPad = makeMat('mat_hab_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_hab_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.18, microTexture: true, microKind: 'metal'
    });
    const matMetal = makeMat('mat_hab_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_hab_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matSolar = makeMat('mat_hab_solar', 'metal_hardware', {
        color: pal.solar, roughness: 0.18, metalness: 0.54, hdrMetalness: 0.84, microTexture: true, microKind: 'carbon_weave'
    });
    const matFoliage = makeMat('mat_hab_foliage', 'organic_skin', {
        color: pal.foliage, roughness: 0.74, metalness: 0.02
    });
    const matGlow = makeMat('mat_hab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hab_hull) matByName.mat_hab_hull.color.set(p.hull);
        if (matByName.mat_hab_pad) matByName.mat_hab_pad.color.set(p.pad);
        if (matByName.mat_hab_frame) matByName.mat_hab_frame.color.set(p.frame);
        if (matByName.mat_hab_metal) matByName.mat_hab_metal.color.set(p.metal);
        if (matByName.mat_hab_solar) matByName.mat_hab_solar.color.set(p.solar);
        if (matByName.mat_hab_foliage) matByName.mat_hab_foliage.color.set(p.foliage);
        if (matByName.mat_hab_glow) {
            matByName.mat_hab_glow.color.set(g);
            setDayEmissive(matByName.mat_hab_glow, g, 0.36);
            setNightEmissive(matByName.mat_hab_glow, g, 1.65);
        }
    });

    // 1. Octagonal Foundation Plinth & Lower Landing Apron
    const apronGeo = makeLatheProfile([
        [0, 0], [L.rPlinth + 0.95 * S, 0], [L.rPlinth + 0.85 * S, L.apronH * 0.72],
        [L.rPlinth + 0.55 * S, L.apronH], [0, L.apronH]
    ], 8);
    apronGeo.rotateY(Math.PI / 8);
    const apron = makeMesh('dome_plinth_apron', apronGeo, matPad);
    animGroup.add(apron);
    apronGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.apronH - 0.04 * S], [L.rPlinth, L.apronH - 0.04 * S],
        [L.rPlinth - 0.14 * S, L.plinthH - 0.16 * S], [L.rPlinth - 0.36 * S, L.plinthH],
        [0, L.plinthH]
    ], 8));
    plinthGeo.rotateY(Math.PI / 8);
    const plinth = markNamedPart(makeMesh('dome_plinth_base', plinthGeo, matFrame));
    animGroup.add(plinth);
    plinthGeo.dispose();

    // 2. Pressurized Habitat Collar & Upper Retaining Rim
    const collarBaseY = L.plinthH - 0.05 * S;
    const collarTopY = collarBaseY + L.collarH;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, collarBaseY], [L.rCollar + 0.35 * S, collarBaseY],
        [L.rCollar + 0.25 * S, collarBaseY + 0.55 * S],
        [L.rCollar - 0.10 * S, collarBaseY + 0.80 * S],
        [L.rCollar - 0.10 * S, collarTopY - 0.45 * S],
        [L.rCollar + 0.12 * S, collarTopY - 0.25 * S],
        [L.rCollar - 0.18 * S, collarTopY],
        [0, collarTopY]
    ], 24));
    const collar = markNamedPart(makeMesh('dome_pressure_collar', collarGeo, matHull));
    animGroup.add(collar);
    collarGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rDome + 0.18 * S, 0.24 * S, 8, 24);
    rimGeo.rotateX(Math.PI * 0.5);
    const collarRim = makeMesh('dome_collar_rim', rimGeo, matMetal);
    collarRim.position.set(0, collarTopY + 0.06 * S, 0);
    animGroup.add(collarRim);
    rimGeo.dispose();

    // 3. 8 Radial Structural Buttress Pylons & Anchor Struts
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.15 * S, L.collarH + 0.45 * S, 1.85 * S, 0.14 * S, 2, L.smooth, 0.72));
    for (let bi = 0; bi < 8; bi++) {
        const ang = (bi + 0.5) * (Math.PI * 0.25);
        const cx = Math.sin(ang);
        const cz = Math.cos(ang);
        const bDist = L.rCollar + 0.42 * S;
        const buttress = makeMesh(`dome_buttress_${bi + 1}`, buttressGeo, matFrame);
        buttress.position.set(cx * bDist, collarBaseY + (L.collarH + 0.45 * S) * 0.5 - 0.04 * S, cz * bDist);
        buttress.rotation.y = ang;
        animGroup.add(buttress);

        makeStrutBetween(
            `dome_buttress_strut_${bi + 1}`,
            [cx * (L.rCollar + 1.25 * S), L.plinthH + 0.05 * S, cz * (L.rCollar + 1.25 * S)],
            [cx * (L.rDome + 0.08 * S), collarTopY + 0.45 * S, cz * (L.rDome + 0.08 * S)],
            [0.24 * S, 0.18 * S],
            matMetal,
            { embed: 0.12 * S, radialSeg: 8, parent: animGroup }
        );
    }
    buttressGeo.dispose();

    // 4. Transparent Pressurized Geodesic Biodome & External Exo-Ribs
    const domeBaseY = collarTopY - 0.08 * S;
    const domePts = [[0, domeBaseY]];
    const domeSteps = 12;
    for (let i = 0; i <= domeSteps; i++) {
        const phi = (i / domeSteps) * (Math.PI * 0.5);
        const rPt = Math.max(0, L.rDome * Math.cos(phi));
        const yPt = domeBaseY + L.domeH * Math.sin(phi);
        domePts.push([rPt, yPt]);
    }
    const domeGeo = makeLatheProfile(domePts, 24);
    const domeGlass = markNamedPart(makeMesh('dome_glass_shell', domeGeo, matGlass, false));
    animGroup.add(domeGlass);
    domeGeo.dispose();

    for (let ri = 0; ri < 8; ri++) {
        const ang = (ri + 0.5) * (Math.PI * 0.25);
        const cx = Math.sin(ang);
        const cz = Math.cos(ang);
        const ribPts = [];
        for (let k = 0; k <= 10; k++) {
            const phi = (k / 10) * (Math.PI * 0.44);
            const rOut = L.rDome * Math.cos(phi) + 0.18 * S;
            const yOut = domeBaseY + L.domeH * Math.sin(phi);
            ribPts.push([cx * rOut, yOut, cz * rOut]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.34 * S, 0.22 * S], 12, 6, { profile: 'rect', aspect: 1.35, capEnds: true });
        animGroup.add(makeMesh(`dome_exo_rib_${ri + 1}`, ribGeo, matHull));
        ribGeo.dispose();
    }

    for (const [ringName, phiVal, tubeR] of [
        ['dome_lat_ring_low', Math.PI * 0.14, 0.16 * S],
        ['dome_lat_ring_mid', Math.PI * 0.30, 0.14 * S]
    ]) {
        const rLat = L.rDome * Math.cos(phiVal) + 0.14 * S;
        const yLat = domeBaseY + L.domeH * Math.sin(phiVal);
        const latGeo = new THREE.TorusGeometry(rLat, tubeR, 8, 24);
        latGeo.rotateX(Math.PI * 0.5);
        const latMesh = makeMesh(ringName, latGeo, matFrame);
        latMesh.position.set(0, yLat, 0);
        animGroup.add(latMesh);
        latGeo.dispose();
    }

    // 5. Interior Hydroponic Habitat Core (Visible through Dome Glass)
    const innerFloorY = collarTopY + 0.04 * S;
    const deckGeo = makeLatheProfile([
        [0, innerFloorY - 0.10 * S], [L.rDome - 0.65 * S, innerFloorY - 0.10 * S],
        [L.rDome - 0.85 * S, innerFloorY + 0.35 * S], [0, innerFloorY + 0.35 * S]
    ], 16);
    animGroup.add(makeMesh('dome_inner_deck', deckGeo, matPad));
    deckGeo.dispose();

    const coreH = L.domeH * 0.72;
    const coreGeo = makeLatheProfile([
        [0, innerFloorY + 0.28 * S], [1.95 * S, innerFloorY + 0.28 * S],
        [1.55 * S, innerFloorY + coreH * 0.48], [1.35 * S, innerFloorY + coreH * 0.88],
        [1.65 * S, innerFloorY + coreH], [0, innerFloorY + coreH]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('dome_inner_core', coreGeo, matHull)));
    coreGeo.dispose();

    const coreGlowGeo = new THREE.TorusGeometry(1.58 * S, 0.16 * S, 8, 16);
    coreGlowGeo.rotateX(Math.PI * 0.5);
    const coreGlow = makeMesh('dome_inner_core_glow', coreGlowGeo, matGlow, false);
    coreGlow.position.set(0, innerFloorY + coreH * 0.54, 0);
    animGroup.add(coreGlow);
    coreGlowGeo.dispose();

    const planterGeo = makeRoundedBox(2.4 * S, 0.75 * S, 2.4 * S, 0.22 * S, 2, L.smooth);
    for (let pi = 0; pi < 4; pi++) {
        const pAng = pi * Math.PI * 0.5 + Math.PI * 0.25;
        const px = Math.sin(pAng) * 4.55 * S;
        const pz = Math.cos(pAng) * 4.55 * S;
        const planter = makeMesh(`dome_bio_planter_${pi + 1}`, planterGeo, matFrame);
        planter.position.set(px, innerFloorY + 0.65 * S, pz);
        planter.rotation.y = pAng;
        animGroup.add(planter);

        const canopyGeo = makeSmoothBlob(1.45 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.3, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.08, seed: 10 + pi * 7 });
        const canopy = makeMesh(`dome_bio_canopy_${pi + 1}`, canopyGeo, matFoliage);
        canopy.position.set(px, innerFloorY + 1.55 * S, pz);
        animGroup.add(canopy);
        canopyGeo.dispose();
    }
    planterGeo.dispose();

    // 6. Front (+Z) Pressurized Airlock Vestibule & 512px Colony Signage
    const airlockCenterZ = L.rCollar + L.airlockD * 0.30;
    const airlockHull = markNamedPart(makeMesh(
        'dome_airlock_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.airlockW, L.airlockH, L.airlockD, 0.24 * S, 2, L.smooth, 0.94)),
        matHull
    ));
    airlockHull.position.set(0, collarBaseY + L.airlockH * 0.5, airlockCenterZ);
    animGroup.add(airlockHull);

    const airlockFrontZ = airlockCenterZ + L.airlockD * 0.5;
    const airlockPortal = markNamedPart(makeMesh(
        'dome_airlock_portal',
        makeRecessedPanel(2.45 * S, 2.45 * S, 0.62 * S, 0.30 * S, 0.44 * S, 0.06 * S),
        matFrame
    ));
    airlockPortal.position.set(0, collarBaseY + 1.30 * S, airlockFrontZ - 0.14 * S);
    animGroup.add(airlockPortal);

    const airlockDoor = makeMesh('dome_airlock_door', makeRoundedBox(1.75 * S, 1.85 * S, 0.18 * S, 0.08 * S, 1, L.smooth), matMetal);
    airlockDoor.position.set(0, collarBaseY + 1.28 * S, airlockFrontZ - 0.18 * S);
    animGroup.add(airlockDoor);

    const ramp1 = makeMesh('dome_airlock_ramp_1', makeRoundedBox(2.9 * S, 0.38 * S, 1.25 * S, 0.06 * S, 1, L.smooth), matFrame);
    ramp1.position.set(0, L.plinthH + 0.18 * S, airlockFrontZ + 0.58 * S);
    const ramp2 = makeMesh('dome_airlock_ramp_2', makeRoundedBox(3.2 * S, 0.22 * S, 0.85 * S, 0.05 * S, 1, L.smooth), matPad);
    ramp2.position.set(0, L.plinthH + 0.08 * S, airlockFrontZ + 1.38 * S);
    animGroup.add(ramp1, ramp2);

    const sideLampGeo = makeRoundedBox(0.24 * S, 0.68 * S, 0.18 * S, 0.05 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const lamp = makeMesh(`dome_airlock_beacon_${sx > 0 ? 'l' : 'r'}`, sideLampGeo, matGlow, false);
        lamp.position.set(sx * 1.56 * S, collarBaseY + 1.65 * S, airlockFrontZ + 0.06 * S);
        animGroup.add(lamp);
    }
    sideLampGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_hab_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(34, 34, 24, h - 68);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HAB-01 // ALPHA', 80, h * 0.42, w - 116);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('PRESSURIZED BIODOME', 80, h * 0.72, w - 116);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('dome_airlock_plaque', airlockHull, matPlaque, [2.75 * S, 0.84 * S], {
        face: '+z', offsetUV: [0, 1.18 * S], surfaceOffset: 0.025 * S, parent: animGroup
    });

    // 7. Rear (-Z) Utility & Coolant Bulkhead Bay (Back-3/4 Polish)
    const rearCenterZ = -(L.rCollar + L.rearBayD * 0.28);
    const rearBay = markNamedPart(makeMesh(
        'dome_rear_bay',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rearBayW, L.rearBayH, L.rearBayD, 0.20 * S, 2, L.smooth, 0.94)),
        matFrame
    ));
    rearBay.position.set(0, collarBaseY + L.rearBayH * 0.5, rearCenterZ);
    animGroup.add(rearBay);

    const rearLouver = makeMesh(
        'dome_rear_louver',
        makeRecessedPanel(2.6 * S, 1.55 * S, 0.48 * S, 0.24 * S, 0.30 * S, 0.05 * S, { face: '-z' }),
        matMetal
    );
    rearLouver.position.set(0, collarBaseY + 1.50 * S, rearCenterZ - L.rearBayD * 0.5 + 0.08 * S);
    animGroup.add(rearLouver);

    for (const sx of [-1, 1]) {
        const pipePts = [
            [sx * 1.45 * S, collarBaseY + 2.55 * S, rearCenterZ - 0.15 * S],
            [sx * 1.65 * S, collarBaseY + 2.85 * S, rearCenterZ + 1.05 * S],
            [sx * 1.45 * S, collarTopY + 0.25 * S, -(L.rDome - 0.15 * S)]
        ];
        const pipeGeo = makeTaperedTube(pipePts, 0.22 * S, 10, 8, { capEnds: true });
        animGroup.add(makeMesh(`dome_rear_pipe_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matMetal));
        pipeGeo.dispose();
    }

    const rearBeacon = makeMesh('dome_rear_beacon', makeRoundedBox(1.8 * S, 0.24 * S, 0.20 * S, 0.05 * S, 1, L.smooth), matGlow, false);
    rearBeacon.position.set(0, collarBaseY + L.rearBayH - 0.34 * S, rearCenterZ - L.rearBayD * 0.5 - 0.04 * S);
    animGroup.add(rearBeacon);

    // 8. Crown Oculus & Central Atmospheric Collector Spire
    const oculusBaseY = domeBaseY + L.domeH - 0.38 * S;
    const oculusTopY = oculusBaseY + L.oculusH;
    const oculusGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, oculusBaseY], [L.rOculus + 0.45 * S, oculusBaseY],
        [L.rOculus + 0.32 * S, oculusBaseY + 0.55 * S],
        [L.rOculus - 0.20 * S, oculusTopY], [0, oculusTopY]
    ], 16));
    const crownOculus = markNamedPart(makeMesh('dome_crown_oculus', oculusGeo, matFrame));
    animGroup.add(crownOculus);
    oculusGeo.dispose();

    const spireTopY = oculusTopY + L.spireH;
    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, oculusTopY - 0.12 * S], [1.35 * S, oculusTopY - 0.12 * S],
        [0.98 * S, oculusTopY + L.spireH * 0.28],
        [0.62 * S, oculusTopY + L.spireH * 0.62],
        [0.32 * S, oculusTopY + L.spireH * 0.90],
        [0.14 * S, spireTopY], [0, spireTopY]
    ], 12));
    const centralSpire = markNamedPart(makeMesh('dome_central_spire', spireGeo, matHull));
    animGroup.add(centralSpire);
    spireGeo.dispose();

    for (let si = 1; si <= 3; si++) {
        const frac = si * 0.24;
        const rCol = (1.35 - 0.98 * frac) * S + 0.24 * S;
        const sRingGeo = new THREE.TorusGeometry(rCol, 0.12 * S, 8, 16);
        sRingGeo.rotateX(Math.PI * 0.5);
        const sRing = makeMesh(`dome_spire_collar_${si}`, sRingGeo, matMetal);
        sRing.position.set(0, oculusTopY + L.spireH * frac, 0);
        animGroup.add(sRing);
        sRingGeo.dispose();
    }

    const helicalGeo = wrapRibbonOnSurface(
        (y, t) => (1.28 - 0.85 * t) * S + 0.12 * S,
        oculusTopY + 0.9 * S,
        oculusTopY + L.spireH * 0.80,
        { turns: 1.5, samples: 24, thickness: 0.10 * S, width: 0.26 * S, embed: 0.02 * S }
    );
    animGroup.add(makeMesh('dome_spire_helical', helicalGeo, matMetal));
    helicalGeo.dispose();

    const apexBeacon = markNamedPart(makeMesh('dome_aviation_beacon', new THREE.SphereGeometry(0.42 * S, 10, 8), matGlow, false));
    apexBeacon.position.set(0, spireTopY + 0.26 * S, 0);
    animGroup.add(apexBeacon);

    // 9. Perimeter Landing-Pad Beacon Bollards (Clamped inside Octagon Plinth)
    const bollardGeo = makeRoundedBox(0.62 * S, 1.05 * S, 0.62 * S, 0.09 * S, 1, L.smooth);
    const lensGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
    for (const [bx, bz, tag] of [
        [-0.54, 0.54, 'fl'], [0.54, 0.54, 'fr'], [-0.54, -0.54, 'bl'], [0.54, -0.54, 'br']
    ]) {
        const post = makeMesh(`dome_pad_bollard_${tag}`, bollardGeo, matFrame);
        placeOnPlinth(post, plinth, { xRatio: bx, zRatio: bz, margin: 0.35 * S, embed: 0.06 * S });
        animGroup.add(post);
        const lens = makeMesh(`dome_pad_lens_${tag}`, lensGeo, matGlow, false);
        lens.position.set(post.position.x, post.position.y + 0.62 * S, post.position.z);
        animGroup.add(lens);
    }
    bollardGeo.dispose();
    lensGeo.dispose();

    // 10. Structure Knob A: Twin Canted Photovoltaic Solar Wing Arrays (+/-X Flanks)
    if (hasSolarArrays) {
        const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.solarSpanX, 0.22 * S, L.solarDepthZ, 0.06 * S, 1, L.smooth));
        const panelGeo = makeRoundedBox(L.solarSpanX - 0.36 * S, 0.10 * S, L.solarDepthZ - 0.36 * S, 0.03 * S, 1, L.smooth);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const wingX = sx * (L.rCollar + 2.55 * S);
            const wingY = L.plinthH + 2.45 * S;
            const tiltZ = -sx * 0.26;

            makeStrutBetween(
                `dome_solar_boom_${sideTag}`,
                [sx * (L.rCollar - 0.25 * S), collarBaseY + 1.55 * S, 0],
                [wingX, wingY - 0.12 * S, 0],
                [0.24 * S, 0.20 * S],
                matMetal,
                { embed: 0.16 * S, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `dome_solar_leg_${sideTag}`,
                [sx * (L.rPlinth - 1.35 * S), L.plinthH + 0.04 * S, 0],
                [wingX - sx * 0.65 * S, wingY - 0.14 * S, 0],
                [0.22 * S, 0.18 * S],
                matFrame,
                { embed: 0.14 * S, radialSeg: 8, parent: animGroup }
            );

            const frameMesh = markNamedPart(makeMesh(`dome_solar_frame_${sideTag}`, frameGeo, matMetal));
            frameMesh.position.set(wingX, wingY, 0);
            frameMesh.rotation.z = tiltZ;
            animGroup.add(frameMesh);

            const panelMesh = makeMesh(`dome_solar_panel_${sideTag}`, panelGeo, matSolar);
            panelMesh.position.set(wingX - Math.sin(tiltZ) * 0.12 * S, wingY + Math.cos(tiltZ) * 0.12 * S, 0);
            panelMesh.rotation.z = tiltZ;
            animGroup.add(panelMesh);
        }
        frameGeo.dispose();
        panelGeo.dispose();
    }

    // 11. Structure Knob B: Hero Asymmetric Cryo-Tank Cluster & High-Gain Comms Mast (-X/+Z Flank)
    if (hasCommsTower) {
        const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rTank * 0.85, 0], [L.rTank, 0.35 * S],
            [L.rTank, L.tankH - 0.65 * S], [L.rTank * 0.72, L.tankH - 0.20 * S],
            [L.rTank * 0.36, L.tankH], [0, L.tankH]
        ], 12));
        const tankCoords = [
            [-L.rCollar * 0.68, L.rCollar * 0.72],
            [-L.rCollar * 0.84, L.rCollar * 0.50]
        ];
        tankCoords.forEach(([tx, tz], idx) => {
            const tank = markNamedPart(makeMesh(`dome_cryo_tank_${idx + 1}`, tankGeo, matHull));
            tank.position.set(tx, L.plinthH - 0.04 * S, tz);
            animGroup.add(tank);

            makeStrutBetween(
                `dome_cryo_manifold_${idx + 1}`,
                [tx, L.plinthH + L.tankH * 0.62, tz],
                [tx * 0.78, collarBaseY + 1.65 * S, tz * 0.78],
                0.16 * S,
                matMetal,
                { embed: 0.14 * S, radialSeg: 8, parent: animGroup }
            );
        });
        tankGeo.dispose();

        const mastX = L.rCollar * 0.70;
        const mastZ = L.rCollar * 0.68;
        const mastGeo = makeLatheProfile([
            [0, 0], [0.58 * S, 0], [0.42 * S, L.commsH * 0.45],
            [0.24 * S, L.commsH], [0, L.commsH]
        ], 8);
        const commsMast = markNamedPart(makeMesh('dome_comms_mast', mastGeo, matFrame));
        commsMast.position.set(mastX, L.plinthH - 0.04 * S, mastZ);
        animGroup.add(commsMast);
        mastGeo.dispose();

        const dishGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0.02 * S], [0.95 * S, 0.22 * S],
            [1.65 * S, 0.62 * S], [1.56 * S, 0.68 * S],
            [0.85 * S, 0.30 * S], [0, 0.14 * S]
        ], 16);
        const commsDish = markNamedPart(makeMesh('dome_comms_dish', dishGeo, matMetal));
        commsDish.position.set(mastX + 0.18 * S, L.plinthH + L.commsH * 0.76, mastZ + 0.18 * S);
        commsDish.rotation.set(0.75, 0.55, -0.35);
        animGroup.add(commsDish);
        dishGeo.dispose();

        const commsTip = makeMesh('dome_comms_beacon', new THREE.SphereGeometry(0.26 * S, 8, 6), matGlow, false);
        commsTip.position.set(mastX, L.plinthH + L.commsH + 0.18 * S, mastZ);
        animGroup.add(commsTip);
    }

    // 12. Canonical Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, airlockFrontZ + 1.85 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, spireTopY + 0.72 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('rear_utility_port', animGroup, [0, collarBaseY + 1.50 * S, rearCenterZ - L.rearBayD * 0.5 - 0.25 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([apron, plinth], { name: 'col_dome_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([collar, domeGlass, airlockHull, rearBay], { name: 'col_dome_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([crownOculus, centralSpire], { name: 'col_dome_spire', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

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