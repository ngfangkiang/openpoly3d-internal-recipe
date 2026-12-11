// Asset: airport_control_tower | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Height: ~29.2m

export const meta = {
    id: 'airport_control_tower',
    name: 'Airport Air Traffic Control Tower',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'radar_sweep'],
    sceneTags: ['airport', 'control_tower', 'atc', 'aviation', 'landmark', 'tower', 'radar', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'intl_white_red', options: ['intl_white_red', 'civic_steel_blue', 'regional_sand_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasRadarDome: { type: 'boolean', group: 'structure', default: true },
        hasExteriorStair: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'International ATC Tower',
            values: { colorway: 'intl_white_red', accentColor: '', towerHeight: 1.0, hasRadarDome: true, hasExteriorStair: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Regional Airfield Tower',
            values: { colorway: 'regional_sand_amber', accentColor: '', towerHeight: 0.85, hasRadarDome: false, hasExteriorStair: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Hub Super-Tower',
            values: { colorway: 'intl_white_red', accentColor: '', towerHeight: 1.15, hasRadarDome: true, hasExteriorStair: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Ops Beacon',
            values: { colorway: 'civic_steel_blue', accentColor: '#00E5FF', towerHeight: 1.05, hasRadarDome: true, hasExteriorStair: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Streamlined Civic Tower',
            values: { colorway: 'civic_steel_blue', accentColor: '#FF9E2C', towerHeight: 0.95, hasRadarDome: true, hasExteriorStair: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_passenger_jet', 'airport_boarding_bridge', 'airport_runway_fire_truck', 'airport_baggage_tug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCurvedPatch, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['intl_white_red', 'civic_steel_blue', 'regional_sand_amber'], 'intl_white_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 0.85, 1.15, 1.0);
    const hasRadarDome = options.hasRadarDome !== undefined ? Boolean(options.hasRadarDome) : true;
    const hasExteriorStair = options.hasExteriorStair !== undefined ? Boolean(options.hasExteriorStair) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasRadarDome, hasExteriorStair, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        intl_white_red: {
            concrete: '#E8ECEF', dark: '#3A414A', accent: '#C93B4B', steel: '#B8C4D0',
            glass: '#69B8DC', beacon: '#FF3B4E', console: '#00E5FF', warm: '#FFAE42'
        },
        civic_steel_blue: {
            concrete: '#D6DEE6', dark: '#2E3540', accent: '#2F6FD6', steel: '#C2CDD8',
            glass: '#7CC6E8', beacon: '#FF3B4E', console: '#00E5FF', warm: '#FFC266'
        },
        regional_sand_amber: {
            concrete: '#DFD2BD', dark: '#453F38', accent: '#D48A2C', steel: '#AEB6BE',
            glass: '#79B2C4', beacon: '#FF4E2A', console: '#44E6B8', warm: '#FFAD3B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.intl_white_red;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const consoleHex = resolveHex(accentColor, pal.console);

    const L = strictLayout({
        S,
        plinthW: 11.4 * S,
        plinthD: 10.6 * S,
        plinthH: 1.1 * S,
        podiumW: 9.6 * S,
        podiumD: 8.8 * S,
        podiumH: 4.1 * S,
        shaftBotW: 4.6 * S,
        shaftTopW: 3.7 * S,
        shaftH: 13.4 * S * towerHeight,
        subCabH: 2.3 * S,
        rDeck: 3.65 * S,
        deckH: 0.42 * S,
        rCabBot: 2.85 * S,
        rCabTop: 3.45 * S,
        cabH: 3.35 * S,
        rRoof: 4.05 * S,
        roofH: 0.78 * S,
        pedestalH: 1.05 * S,
        rDish: 1.38 * S,
        mastH: 3.65 * S,
        hasRadarDome: hasRadarDome ? 1 : 0,
        hasExteriorStair: hasExteriorStair ? 1 : 0
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matConcrete = makeMat('mat_atc_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matDark = makeMat('mat_atc_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.80, metalness: 0.05, microTexture: true, microKind: 'panel_lines'
    });
    const matAccent = makeMat('mat_atc_accent', 'primary_surface', {
        color: pal.accent, roughness: 0.44, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_atc_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_atc_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.44,
        side: THREE.FrontSide, depthWrite: false
    });
    const matBeacon = makeMat('mat_atc_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matConsole = makeMat('mat_atc_console', 'emissive_core', {
        color: consoleHex, roughness: 0.16, metalness: 0.10,
        emissive: consoleHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: consoleHex, dayEmissiveIntensity: 0.35,
        nightEmissive: consoleHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWarmGlow = makeMat('mat_atc_warm_glow', 'emissive_core', {
        color: pal.warm, roughness: 0.22, metalness: 0.04,
        emissive: pal.warm, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.warm, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.warm, nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.intl_white_red;
        const bHex = rHex(applied.accentColor, p.beacon);
        const cHex = rHex(applied.accentColor, p.console);
        if (matByName.mat_atc_concrete) matByName.mat_atc_concrete.color.set(p.concrete);
        if (matByName.mat_atc_dark) matByName.mat_atc_dark.color.set(p.dark);
        if (matByName.mat_atc_accent) matByName.mat_atc_accent.color.set(p.accent);
        if (matByName.mat_atc_steel) matByName.mat_atc_steel.color.set(p.steel);
        if (matByName.mat_atc_glass) matByName.mat_atc_glass.color.set(p.glass);
        if (matByName.mat_atc_beacon) {
            matByName.mat_atc_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_atc_beacon, bHex, 0.45);
            setNightEmissive(matByName.mat_atc_beacon, bHex, 1.85);
        }
        if (matByName.mat_atc_console) {
            matByName.mat_atc_console.color.set(cHex);
            setDayEmissive(matByName.mat_atc_console, cHex, 0.35);
            setNightEmissive(matByName.mat_atc_console, cHex, 1.55);
        }
        if (matByName.mat_atc_warm_glow) {
            matByName.mat_atc_warm_glow.color.set(p.warm);
            setDayEmissive(matByName.mat_atc_warm_glow, p.warm, 0.18);
            setNightEmissive(matByName.mat_atc_warm_glow, p.warm, 1.35);
        }
    });

    // 1. Base Plinth & Operations Podium
    const stepBase = makeMesh('atc_apron_step', makeRoundedBox(L.plinthW + 0.9 * S, 0.36 * S, L.plinthD + 0.9 * S, 0.08 * S, 1, smooth), matDark);
    stepBase.position.set(0, 0.18 * S, 0);
    animGroup.add(stepBase);

    const plinth = markNamedPart(makeMesh('atc_base_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, smooth), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const podiumBaseY = L.plinthH - 0.04 * S;
    const podium = markNamedPart(makeMesh('atc_ops_podium', bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.16 * S, 2, smooth)), matConcrete));
    podium.position.set(0, podiumBaseY + L.podiumH * 0.5, 0);
    animGroup.add(podium);

    const podiumTopY = podiumBaseY + L.podiumH;
    const podiumCornice = makeMesh('atc_podium_cornice', makeRoundedBox(L.podiumW + 0.44 * S, 0.36 * S, L.podiumD + 0.44 * S, 0.08 * S, 1, smooth), matAccent);
    podiumCornice.position.set(0, podiumTopY - 0.12 * S, 0);
    const podiumRoofCap = makeMesh('atc_podium_roof_cap', makeRoundedBox(L.podiumW - 0.36 * S, 0.26 * S, L.podiumD - 0.36 * S, 0.06 * S, 1, smooth), matDark);
    podiumRoofCap.position.set(0, podiumTopY + 0.08 * S, 0);
    animGroup.add(podiumCornice, podiumRoofCap);

    // Podium Entry Vestibule (+Z Front) with Recessed Alcove
    const entryVestibule = markNamedPart(makeMesh('atc_entry_vestibule', makeRecessedPanel(2.8 * S, 2.35 * S, 0.72 * S, 0.28 * S, 0.46 * S, 0.05 * S), matDark));
    entryVestibule.position.set(0, podiumBaseY + 1.18 * S, L.podiumD * 0.5 + 0.14 * S);
    animGroup.add(entryVestibule);

    const doorGlassGeo = makeRoundedBox(0.95 * S, 1.85 * S, 0.10 * S, 0.02 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const doorLeaf = makeMesh(`atc_entry_door_${sx > 0 ? 'l' : 'r'}`, doorGlassGeo, matGlass, false);
        doorLeaf.position.set(sx * 0.54 * S, podiumBaseY + 1.12 * S, L.podiumD * 0.5 + 0.16 * S);
        animGroup.add(doorLeaf);
    }
    doorGlassGeo.dispose();

    const entryCanopy = makeMesh('atc_entry_canopy', makeRoundedBox(3.55 * S, 0.24 * S, 1.55 * S, 0.06 * S, 1, smooth), matSteel);
    entryCanopy.position.set(0, podiumBaseY + 2.52 * S, L.podiumD * 0.5 + 0.72 * S);
    animGroup.add(entryCanopy);
    for (const sx of [-1, 1]) {
        animGroup.add(makeStrutBetween(
            `atc_canopy_tie_${sx > 0 ? 'l' : 'r'}`,
            [sx * 1.45 * S, podiumBaseY + 3.25 * S, L.podiumD * 0.5 - 0.02 * S],
            [sx * 1.45 * S, podiumBaseY + 2.58 * S, L.podiumD * 0.5 + 1.28 * S],
            0.045 * S, matSteel, { embed: 0.04 * S }
        ));
    }

    // 512px ATC Signage Plaque on Podium Front
    const matSignDecal = makeCanvasDecal('mat_atc_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(28, 30, 34, h - 60);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ATC TOWER 09L', w * 0.53, h * 0.52, w - 120);
    }, { width: 512, height: 144, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.15, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('atc_front_signage', podium, matSignDecal, [3.2 * S, 0.78 * S], {
        face: '+z', offsetUV: [0, 1.28 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // Podium Corner Pilasters, Bollards & Recessed Facade Windows
    const pilGeo = makeRoundedBox(0.62 * S, L.podiumH - 0.24 * S, 0.62 * S, 0.08 * S, 1, smooth);
    const bolGeo = makeRoundedBox(0.32 * S, 0.88 * S, 0.32 * S, 0.06 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`atc_podium_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matDark);
            pil.position.set(sx * (L.podiumW * 0.48), podiumBaseY + L.podiumH * 0.5, sz * (L.podiumD * 0.48));
            animGroup.add(pil);
            const bol = makeMesh(`atc_plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bolGeo, matAccent);
            placeOnPlinth(bol, plinth, { xRatio: sx * 0.86, zRatio: sz * 0.86, margin: 0.25 * S, embed: 0.04 * S });
            animGroup.add(bol);
        }
    }
    pilGeo.dispose(); bolGeo.dispose();

    const podWinFrameGeo = makeRecessedPanel(1.75 * S, 1.35 * S, 0.28 * S, 0.14 * S, 0.16 * S, 0.03 * S);
    const podWinPaneGeo = makeRoundedBox(1.42 * S, 1.02 * S, 0.06 * S, 0.015 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const wfF = makeMesh(`atc_pod_win_frame_f_${sx > 0 ? 'l' : 'r'}`, podWinFrameGeo, matDark);
        wfF.position.set(sx * 3.15 * S, podiumBaseY + 2.05 * S, L.podiumD * 0.5 + 0.05 * S);
        const wpF = makeMesh(`atc_pod_win_pane_f_${sx > 0 ? 'l' : 'r'}`, podWinPaneGeo, matWarmGlow, false);
        wpF.position.set(sx * 3.15 * S, podiumBaseY + 2.05 * S, L.podiumD * 0.5 + 0.06 * S);
        const wfB = makeMesh(`atc_pod_win_frame_b_${sx > 0 ? 'l' : 'r'}`, podWinFrameGeo, matDark);
        wfB.position.set(sx * 2.55 * S, podiumBaseY + 2.05 * S, -L.podiumD * 0.5 - 0.05 * S);
        wfB.rotation.y = Math.PI;
        const wpB = makeMesh(`atc_pod_win_pane_b_${sx > 0 ? 'l' : 'r'}`, podWinPaneGeo, matWarmGlow, false);
        wpB.position.set(sx * 2.55 * S, podiumBaseY + 2.05 * S, -L.podiumD * 0.5 - 0.06 * S);
        animGroup.add(wfF, wpF, wfB, wpB);
    }
    podWinFrameGeo.dispose(); podWinPaneGeo.dispose();

    // Podium Rooftop HVAC Units (+X Side Asymmetry)
    const hvacGeo = makeRoundedBox(1.55 * S, 0.85 * S, 1.25 * S, 0.08 * S, 1, smooth);
    const hvac1 = makeMesh('atc_podium_hvac_1', hvacGeo, matSteel);
    hvac1.position.set(3.25 * S, podiumTopY + 0.58 * S, -1.65 * S);
    const hvac2 = makeMesh('atc_podium_hvac_2', hvacGeo, matDark);
    hvac2.position.set(3.25 * S, podiumTopY + 0.58 * S, 1.45 * S);
    animGroup.add(hvac1, hvac2);
    hvacGeo.dispose();

    // 2. Main Tapered Control Tower Shaft
    const shaftBaseY = podiumTopY + 0.04 * S;
    const shaftTaper = L.shaftTopW / L.shaftBotW;
    const shaft = markNamedPart(makeMesh('atc_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftBotW, L.shaftH, L.shaftBotW, 0.34 * S, 2, smooth, shaftTaper)), matConcrete));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const shaftTopY = shaftBaseY + L.shaftH;
    const ribGeo = makeRoundedBox(0.46 * S, L.shaftH * 0.94, 0.34 * S, 0.06 * S, 1, smooth, 0.82);
    for (const [ri, rx, rz, ry] of [
        [1, 0, L.shaftBotW * 0.45, 0],
        [2, 0, -L.shaftBotW * 0.45, Math.PI],
        [3, L.shaftBotW * 0.45, 0, Math.PI * 0.5],
        [4, -L.shaftBotW * 0.45, 0, -Math.PI * 0.5]
    ]) {
        const rib = makeMesh(`atc_shaft_rib_${ri}`, ribGeo, matDark);
        rib.position.set(rx, shaftBaseY + L.shaftH * 0.48, rz);
        rib.rotation.y = ry;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const bandGeo = makeRoundedBox(1, 0.34 * S, 1, 0.06 * S, 1, smooth);
    for (let bi = 1; bi <= 4; bi++) {
        const t = bi / 5;
        const bw = (L.shaftBotW * (1 - t) + L.shaftTopW * t) + 0.28 * S;
        const band = makeMesh(`atc_shaft_band_${bi}`, bandGeo, bi === 4 ? matAccent : matSteel);
        band.scale.set(bw, 1, bw);
        band.position.set(0, shaftBaseY + L.shaftH * t, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const slitGeo = makeRoundedBox(0.54 * S, 1.35 * S, 0.14 * S, 0.03 * S, 1, 2.4);
    for (let si = 0; si < 3; si++) {
        const t = 0.22 + si * 0.26;
        const wy = shaftBaseY + L.shaftH * t;
        const halfD = (L.shaftBotW * (1 - t) + L.shaftTopW * t) * 0.5 + 0.05 * S;
        for (const sz of [-1, 1]) {
            const slit = makeMesh(`atc_shaft_window_${si + 1}_${sz > 0 ? 'f' : 'b'}`, slitGeo, matWarmGlow, false);
            slit.position.set(0, wy, sz * halfD);
            animGroup.add(slit);
        }
    }
    slitGeo.dispose();

    // 3. Asymmetric Exterior Elevator/Stair Service Core (-X Side)
    if (hasExteriorStair) {
        const coreH = L.shaftH + 1.15 * S;
        const serviceCore = markNamedPart(makeMesh('atc_service_stair_core', makeRoundedBox(1.45 * S, coreH, 2.15 * S, 0.12 * S, 2, smooth), matDark));
        serviceCore.position.set(-L.shaftBotW * 0.5 - 0.82 * S, shaftBaseY + coreH * 0.5 - 0.12 * S, -0.35 * S);
        animGroup.add(serviceCore);

        const coreCap = makeMesh('atc_service_core_cap', makeRoundedBox(1.62 * S, 0.34 * S, 2.32 * S, 0.06 * S, 1, smooth), matAccent);
        coreCap.position.set(-L.shaftBotW * 0.5 - 0.82 * S, shaftBaseY + coreH - 0.06 * S, -0.35 * S);
        animGroup.add(coreCap);

        for (let ci = 0; ci < 3; ci++) {
            const cy = shaftBaseY + L.shaftH * (0.24 + ci * 0.28);
            animGroup.add(makeStrutBetween(
                `atc_service_bridge_${ci + 1}`,
                [-L.shaftBotW * 0.5 - 0.25 * S, cy, -0.35 * S],
                [-L.shaftTopW * 0.45, cy, -0.35 * S],
                0.24 * S, matSteel, { embed: 0.12 * S }
            ));
        }

        const floodGeo = makeRoundedBox(0.52 * S, 0.72 * S, 0.52 * S, 0.06 * S, 1, smooth);
        const lensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        for (const [fx, fz] of [[-0.74, 0.78], [0.74, 0.78], [-0.74, -0.78], [0.74, -0.78]]) {
            const flood = makeMesh(`atc_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, floodGeo, matDark);
            placeOnPlinth(flood, plinth, { xRatio: fx, zRatio: fz, margin: 0.22 * S, embed: 0.04 * S });
            animGroup.add(flood);
            const lens = makeMesh(`atc_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matWarmGlow, false);
            lens.position.set(flood.position.x, flood.position.y + 0.42 * S, flood.position.z);
            animGroup.add(lens);
        }
        floodGeo.dispose(); lensGeo.dispose();
    }

    // 4. Flared Sub-Cab Equipment Deck & Cantilever Struts
    const subCabSegs = lodSeg(8, 8);
    const subCabGeo = makeLatheProfile([
        [0, 0],
        [L.shaftTopW * 0.56, 0],
        [L.shaftTopW * 0.62, 0.35 * S],
        [L.rDeck * 0.94, L.subCabH - 0.18 * S],
        [L.rDeck, L.subCabH],
        [0, L.subCabH]
    ], subCabSegs);
    const subCab = markNamedPart(makeMesh('atc_subcab_flare', bakeConvexEdgeHighlight(subCabGeo), matDark));
    subCab.position.set(0, shaftTopY - 0.08 * S, 0);
    subCab.rotation.y = Math.PI / 8;
    animGroup.add(subCab);
    subCabGeo.dispose();

    const deckY = shaftTopY + L.subCabH - 0.08 * S;
    const deckGeo = makeLatheProfile([
        [0, 0],
        [L.rDeck + 0.22 * S, 0],
        [L.rDeck + 0.28 * S, L.deckH * 0.5],
        [L.rDeck + 0.22 * S, L.deckH],
        [0, L.deckH]
    ], subCabSegs);
    const catwalkDeck = markNamedPart(makeMesh('atc_catwalk_deck', deckGeo, matConcrete));
    catwalkDeck.position.set(0, deckY, 0);
    catwalkDeck.rotation.y = Math.PI / 8;
    animGroup.add(catwalkDeck);
    deckGeo.dispose();

    const cabBaseY = deckY + L.deckH - 0.04 * S;
    const rRail = L.rDeck + 0.06 * S;
    const postGeo = makeRoundedBox(0.11 * S, 1.05 * S, 0.11 * S, 0.02 * S, 1, 2.4);
    const railPtsTop = [];
    const railPtsMid = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        animGroup.add(makeStrutBetween(
            `atc_cantilever_strut_${i + 1}`,
            [cx * (L.shaftTopW * 0.48), shaftTopY - 1.45 * S, cz * (L.shaftTopW * 0.48)],
            [cx * (L.rDeck * 0.90), deckY + 0.08 * S, cz * (L.rDeck * 0.90)],
            0.14 * S, matSteel, { embed: 0.12 * S }
        ));
        const post = makeMesh(`atc_catwalk_post_${i + 1}`, postGeo, matSteel);
        post.position.set(cx * rRail, cabBaseY + 0.50 * S, cz * rRail);
        animGroup.add(post);
        railPtsTop.push([cx * rRail, cabBaseY + 0.98 * S, cz * rRail]);
        railPtsMid.push([cx * rRail, cabBaseY + 0.54 * S, cz * rRail]);
    }
    postGeo.dispose();

    const topRailGeo = makeTaperedTube(railPtsTop, 0.055 * S, 16, 6, { closed: true });
    const midRailGeo = makeTaperedTube(railPtsMid, 0.038 * S, 16, 6, { closed: true });
    animGroup.add(
        makeMesh('atc_catwalk_rail_top', topRailGeo, matSteel),
        makeMesh('atc_catwalk_rail_mid', midRailGeo, matAccent)
    );
    topRailGeo.dispose(); midRailGeo.dispose();

    // 5. Iconic Inverted-Frustum 360-Degree Glass Control Cab
    const cabCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rCabBot * 0.62, 0],
        [L.rCabBot * 0.62, L.cabH - 0.18 * S],
        [0, L.cabH - 0.18 * S]
    ], 8);
    const cabCore = makeMesh('atc_cab_interior_core', cabCoreGeo, matDark);
    cabCore.position.set(0, cabBaseY, 0);
    cabCore.rotation.y = Math.PI / 8;
    animGroup.add(cabCore);
    cabCoreGeo.dispose();

    const consoleGeo = makeLatheProfile([
        [0, 0],
        [L.rCabBot * 0.84, 0],
        [L.rCabBot * 0.88, 0.92 * S],
        [L.rCabBot * 0.68, 1.05 * S],
        [0, 1.05 * S]
    ], 8);
    const cabConsole = makeMesh('atc_cab_console_desk', consoleGeo, matSteel);
    cabConsole.position.set(0, cabBaseY + 0.02 * S, 0);
    cabConsole.rotation.y = Math.PI / 8;
    animGroup.add(cabConsole);
    consoleGeo.dispose();

    const glowRingPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        glowRingPts.push([Math.cos(ang) * L.rCabBot * 0.82, cabBaseY + 1.04 * S, Math.sin(ang) * L.rCabBot * 0.82]);
    }
    const consoleStripGeo = makeTaperedTube(glowRingPts, 0.08 * S, 16, 6, { closed: true });
    animGroup.add(makeMesh('atc_cab_console_glow', consoleStripGeo, matConsole, false));
    consoleStripGeo.dispose();

    const cabGlassGeo = makeLatheProfile([
        [0, 0],
        [L.rCabBot, 0],
        [L.rCabTop, L.cabH],
        [0, L.cabH]
    ], 8);
    const cabGlass = markNamedPart(makeMesh('atc_cab_panoramic_glass', cabGlassGeo, matGlass, false));
    cabGlass.position.set(0, cabBaseY, 0);
    cabGlass.rotation.y = Math.PI / 8;
    animGroup.add(cabGlass);
    cabGlassGeo.dispose();

    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        animGroup.add(makeStrutBetween(
            `atc_cab_mullion_${i + 1}`,
            [cx * (L.rCabBot + 0.04 * S), cabBaseY - 0.04 * S, cz * (L.rCabBot + 0.04 * S)],
            [cx * (L.rCabTop + 0.04 * S), cabBaseY + L.cabH + 0.04 * S, cz * (L.rCabTop + 0.04 * S)],
            0.095 * S, matDark, { embed: 0.06 * S }
        ));
    }

    // 6. Overhanging Cab Roof Slab, Fascia & Communications Mast
    const roofBaseY = cabBaseY + L.cabH - 0.05 * S;
    const roofGeo = makeLatheProfile([
        [0, 0],
        [L.rRoof, 0],
        [L.rRoof + 0.14 * S, L.roofH * 0.45],
        [L.rRoof * 0.94, L.roofH],
        [0, L.roofH]
    ], 8);
    const cabRoof = markNamedPart(makeMesh('atc_cab_roof', bakeConvexEdgeHighlight(roofGeo), matConcrete));
    cabRoof.position.set(0, roofBaseY, 0);
    cabRoof.rotation.y = Math.PI / 8;
    animGroup.add(cabRoof);
    roofGeo.dispose();

    const fasciaPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        fasciaPts.push([Math.cos(ang) * (L.rRoof + 0.12 * S), roofBaseY + L.roofH * 0.48, Math.sin(ang) * (L.rRoof + 0.12 * S)]);
    }
    const fasciaGeo = makeTaperedTube(fasciaPts, 0.11 * S, 16, 6, { closed: true });
    animGroup.add(makeMesh('atc_roof_warning_fascia', fasciaGeo, matAccent));
    fasciaGeo.dispose();

    const roofTopY = roofBaseY + L.roofH;
    const roofEquipBox = makeMesh('atc_roof_equip_unit', makeRoundedBox(1.55 * S, 0.65 * S, 1.35 * S, 0.08 * S, 1, smooth), matSteel);
    roofEquipBox.position.set(1.75 * S, roofTopY + 0.28 * S, -1.25 * S);
    animGroup.add(roofEquipBox);

    // Static Communications Mast & Red Aviation Obstruction Beacon (clear of radar sweep)
    const mastX = -2.05 * S;
    const mastZ = -1.55 * S;
    const mastGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.14 * S, L.mastH * 0.65], [0.06 * S, L.mastH], [0, L.mastH]
    ], 8);
    const commsMast = markNamedPart(makeMesh('atc_comms_mast', mastGeo, matSteel));
    commsMast.position.set(mastX, roofTopY - 0.05 * S, mastZ);
    animGroup.add(commsMast);
    mastGeo.dispose();

    const crossGeo = makeRoundedBox(1.25 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.4);
    const cross1 = makeMesh('atc_mast_crossbar_1', crossGeo, matAccent);
    cross1.position.set(mastX, roofTopY + L.mastH * 0.62, mastZ);
    const cross2 = makeMesh('atc_mast_crossbar_2', crossGeo, matSteel);
    cross2.position.set(mastX, roofTopY + L.mastH * 0.80, mastZ);
    cross2.rotation.y = Math.PI * 0.5;
    animGroup.add(cross1, cross2);
    crossGeo.dispose();

    const beaconTopY = roofTopY + L.mastH + 0.16 * S;
    const beaconBulb = markNamedPart(makeMesh('atc_aviation_beacon', new THREE.SphereGeometry(0.26 * S, 10, 8), matBeacon, false));
    beaconBulb.position.set(mastX, beaconTopY, mastZ);
    animGroup.add(beaconBulb);

    // 7. Rotating Primary ASR Radar Assembly (Structure Knob)
    if (hasRadarDome) {
        const pedGeo = makeLatheProfile([
            [0, 0], [0.95 * S, 0], [0.74 * S, L.pedestalH], [0, L.pedestalH]
        ], 10);
        const radarPedestal = markNamedPart(makeMesh('atc_radar_pedestal', pedGeo, matDark));
        radarPedestal.position.set(0, roofTopY - 0.05 * S, 0);
        animGroup.add(radarPedestal);
        pedGeo.dispose();

        const radarPivot = mountPivotAtLocal('radar_pivot', animGroup, [0, roofTopY + L.pedestalH - 0.05 * S, 0], {
            role: 'radar_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 15, spinAxis: 'y' }
        });

        const driveHead = makeMesh('atc_radar_drive_head', makeRoundedBox(0.88 * S, 0.52 * S, 0.72 * S, 0.08 * S, 1, smooth), matSteel);
        driveHead.position.set(0, 0.24 * S, 0);
        radarPivot.add(driveHead);

        const dishGeo = makeCurvedPatch(L.rDish * 2.0, 0.92 * S, 0.14 * S, 0.42 / S, 0.18 / S, { segX: 10, segY: 6, oval: 0.35 });
        const radarDish = markNamedPart(makeMesh('atc_radar_reflector', dishGeo, matAccent));
        radarDish.position.set(0, 0.95 * S, -0.18 * S);
        radarPivot.add(radarDish);
        dishGeo.dispose();

        for (const sx of [-1, 1]) {
            radarPivot.add(makeStrutBetween(
                `atc_radar_arm_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.32 * S, 0.32 * S, 0],
                [sx * 0.65 * S, 0.85 * S, -0.14 * S],
                0.065 * S, matSteel, { embed: 0.04 * S }
            ));
        }

        radarPivot.add(makeStrutBetween(
            'atc_radar_feed_arm',
            [0, 0.36 * S, 0.12 * S],
            [0, 0.95 * S, 0.68 * S],
            0.055 * S, matDark, { embed: 0.04 * S }
        ));
        const feedHorn = makeMesh('atc_radar_feed_horn', makeRoundedBox(0.24 * S, 0.24 * S, 0.28 * S, 0.05 * S, 1, 2.4), matConsole, false);
        feedHorn.position.set(0, 0.95 * S, 0.68 * S);
        radarPivot.add(feedHorn);

        const radomeGeo = new THREE.SphereGeometry(0.68 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62);
        const radome = makeMesh('atc_secondary_radome', radomeGeo, matConcrete);
        radome.position.set(1.65 * S, roofTopY + 0.56 * S, 1.45 * S);
        animGroup.add(radome);
        radomeGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.podiumD * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + (hasRadarDome ? L.pedestalH + 1.55 * S : 0.35 * S), 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_emitter', animGroup, [mastX, beaconTopY + 0.22 * S, mastZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinth, podium], { name: 'col_tower_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaft, { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([subCab, cabRoof], { name: 'col_tower_cab', type: 'box', parentNode: animGroup, layer: 'architecture' });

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