// Asset: airport_control_tower | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama
// 28m Airport ATC Tower with cantilevered 360-deg cab, asymmetric elevator core, and rotating ASR radar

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
    affordances: ['world_landmark', 'night_beacon', 'air_traffic_control'],
    sceneTags: ['airport', 'control_tower', 'atc', 'tower', 'radar', 'aviation', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'international_white', options: ['international_white', 'tactical_slate', 'coastal_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasRadarDome: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'International ATC Hub',
            values: { colorway: 'international_white', accentColor: '', spireRatio: 1.0, hasRadarDome: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Regional Airfield Tower',
            values: { colorway: 'coastal_sand', accentColor: '', spireRatio: 0.9, hasRadarDome: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Terminal Tower',
            values: { colorway: 'international_white', accentColor: '', spireRatio: 1.15, hasRadarDome: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Ops Beacon',
            values: { colorway: 'tactical_slate', accentColor: '#00E5FF', spireRatio: 1.05, hasRadarDome: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tactical Radar Spire',
            values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', spireRatio: 1.0, hasRadarDome: true, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_passenger_terminal', 'airport_runway_segment', 'airport_fire_tender', 'airport_radar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['international_white', 'tactical_slate', 'coastal_sand'], 'international_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const hasRadarDome = options.hasRadarDome !== undefined ? Boolean(options.hasRadarDome) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasRadarDome, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        international_white: { concrete: '#E6E9EE', dark: '#3A414A', trim: '#D94336', metal: '#B8C4D0', glass: '#6FB8D9', beacon: '#FF3B30', console: '#00E5FF' },
        tactical_slate: { concrete: '#4E5663', dark: '#272C34', trim: '#D4A24C', metal: '#9AA7B5', glass: '#5998B8', beacon: '#FF9E2C', console: '#00E5FF' },
        coastal_sand: { concrete: '#DDD0B8', dark: '#4A433B', trim: '#2F6FD6', metal: '#B8C4D0', glass: '#79C4DE', beacon: '#FF6B35', console: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.international_white;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const consoleHex = resolveHex(accentColor, pal.console);

    const apronH = 0.48 * S;
    const plinthH = 1.15 * S;
    const opsH = 3.35 * S;
    const shaftH = 14.0 * S * spireRatio;
    const collarH = 1.55 * S;
    const equipH = 2.05 * S;
    const cabH = 3.15 * S;
    const roofH = 0.62 * S;
    const pentH = 1.08 * S;
    const spireH = 4.65 * S * spireRatio;

    const opsBaseY = apronH + plinthH - 0.04 * S;
    const shaftBaseY = opsBaseY + opsH - 0.06 * S;
    const collarBaseY = shaftBaseY + shaftH - 0.06 * S;
    const equipBaseY = collarBaseY + collarH - 0.05 * S;
    const cabBaseY = equipBaseY + equipH - 0.04 * S;
    const roofBaseY = cabBaseY + cabH - 0.04 * S;
    const pentBaseY = roofBaseY + roofH - 0.03 * S;
    const radarPivotY = pentBaseY + pentH + 0.58 * S;

    const L = strictLayout({
        S,
        apronW: 11.4 * S, apronH,
        plinthW: 9.8 * S, plinthH,
        opsW: 7.4 * S, opsH, opsD: 7.4 * S, opsBaseY,
        annexW: 2.35 * S, annexH: 2.55 * S, annexD: 4.35 * S,
        shaftW: 4.25 * S, shaftH, shaftBaseY, shaftTaper: 0.78,
        collarH, collarBaseY,
        equipW: 6.5 * S, equipH, equipBaseY,
        catwalkW: 7.9 * S, catwalkH: 0.30 * S,
        cabW: 6.15 * S, cabH, cabBaseY, cabTaper: 1.18,
        roofW: 8.5 * S, roofH, roofBaseY,
        pentW: 4.15 * S, pentH, pentBaseY,
        radarPivotY,
        spireX: 2.55 * S, spireZ: -2.25 * S, spireH,
        spireTopY: roofBaseY + roofH + spireH
    });

    const matConcrete = makeMat('mat_atc_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.87, metalness: 0.02, microTexture: true, microKind: 'stone' });
    const matDark = makeMat('mat_atc_dark', 'stone_mineral', { color: pal.dark, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone' });
    const matTrim = makeMat('mat_atc_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.06, microTexture: true, microKind: 'panel_lines' });
    const matMetal = makeMat('mat_atc_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal' });
    const matGlass = makeMat('mat_atc_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_atc_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45, nightEmissive: beaconHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matConsole = makeMat('mat_atc_console', 'emissive_core', {
        color: consoleHex, roughness: 0.16, metalness: 0.10,
        emissive: consoleHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: consoleHex, dayEmissiveIntensity: 0.30, nightEmissive: consoleHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.international_white;
        const bHex = rHex(applied.accentColor, p.beacon);
        const cHex = rHex(applied.accentColor, p.console);
        if (matByName.mat_atc_concrete) matByName.mat_atc_concrete.color.set(p.concrete);
        if (matByName.mat_atc_dark) matByName.mat_atc_dark.color.set(p.dark);
        if (matByName.mat_atc_trim) matByName.mat_atc_trim.color.set(p.trim);
        if (matByName.mat_atc_metal) matByName.mat_atc_metal.color.set(p.metal);
        if (matByName.mat_atc_glass) matByName.mat_atc_glass.color.set(p.glass);
        if (matByName.mat_atc_beacon) {
            matByName.mat_atc_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_atc_beacon, bHex, 0.45);
            setNightEmissive(matByName.mat_atc_beacon, bHex, 1.75);
        }
        if (matByName.mat_atc_console) {
            matByName.mat_atc_console.color.set(cHex);
            setDayEmissive(matByName.mat_atc_console, cHex, 0.30);
            setNightEmissive(matByName.mat_atc_console, cHex, 1.45);
        }
    });

    // 1. Base Apron, Plinth, Operations Podium & Asymmetric East HVAC Annex
    const apron = makeMesh('atc_base_apron_step', makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.12 * S, 1, 2.5), matDark);
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh('atc_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.14 * S, 2, 2.5), matConcrete));
    plinth.position.set(0, L.apronH + L.plinthH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinth);

    const opsBase = markNamedPart(makeMesh('atc_operations_base', bakeConvexEdgeHighlight(makeRoundedBox(L.opsW, L.opsH, L.opsD, 0.16 * S, 2, 2.5, 0.96)), matConcrete));
    opsBase.position.set(0, L.opsBaseY + L.opsH * 0.5, 0);
    animGroup.add(opsBase);

    const opsCornice = makeMesh('atc_ops_cornice', makeRoundedBox(L.opsW + 0.34 * S, 0.30 * S, L.opsD + 0.34 * S, 0.07 * S, 1, 2.5), matTrim);
    opsCornice.position.set(0, L.opsBaseY + L.opsH - 0.12 * S, 0);
    animGroup.add(opsCornice);

    const hvacAnnex = markNamedPart(makeMesh('atc_east_hvac_annex', makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.12 * S, 2, 2.5), matDark));
    hvacAnnex.position.set(L.opsW * 0.5 + L.annexW * 0.5 - 0.32 * S, L.opsBaseY + L.annexH * 0.5, -0.35 * S);
    animGroup.add(hvacAnnex);

    const annexLouver = makeMesh('atc_annex_louver_bay', makeRecessedPanel(0.32 * S, 1.45 * S, 2.75 * S, 0.20 * S, 0.18 * S, 0.04 * S, { upAxis: '+x' }), matMetal);
    annexLouver.position.set(L.opsW * 0.5 + L.annexW - 0.28 * S, L.opsBaseY + L.annexH * 0.52, -0.35 * S);
    animGroup.add(annexLouver);

    const chillerGeo = makeRoundedBox(0.95 * S, 0.62 * S, 1.25 * S, 0.07 * S, 1, 2.5);
    for (const cz of [-1.15 * S, 0.45 * S]) {
        const chiller = makeMesh(`atc_annex_chiller_${cz > 0 ? 'f' : 'b'}`, chillerGeo, matMetal);
        chiller.position.set(L.opsW * 0.5 + L.annexW * 0.46 - 0.16 * S, L.opsBaseY + L.annexH + 0.28 * S, cz);
        animGroup.add(chiller);
    }
    chillerGeo.dispose();

    // Front Entry Recessed Vestibule (+Z), Awning & 512px ATC Signage Plaque
    const entryPortal = markNamedPart(makeMesh('atc_entry_vestibule', makeRecessedPanel(2.75 * S, 2.25 * S, 0.68 * S, 0.28 * S, 0.44 * S, 0.05 * S), matDark));
    entryPortal.position.set(0, L.opsBaseY + 1.12 * S, L.opsD * 0.5 + 0.06 * S);
    animGroup.add(entryPortal);

    const awning = makeMesh('atc_entry_awning', makeRoundedBox(3.45 * S, 0.18 * S, 1.35 * S, 0.05 * S, 1, 2.5), matMetal);
    awning.position.set(0, L.opsBaseY + 2.42 * S, L.opsD * 0.5 + 0.62 * S);
    animGroup.add(awning);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `atc_awning_tierod_${sx > 0 ? 'l' : 'r'}`,
            [sx * 1.35 * S, L.opsBaseY + 3.05 * S, L.opsD * 0.5 - 0.06 * S],
            [sx * 1.35 * S, L.opsBaseY + 2.45 * S, L.opsD * 0.5 + 1.12 * S],
            0.055 * S, matMetal, { embed: 0.04 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const rearBay = makeMesh('atc_rear_service_bay', makeRecessedPanel(2.4 * S, 2.15 * S, 0.48 * S, 0.24 * S, 0.30 * S, 0.04 * S, { upAxis: '-z' }), matDark);
    rearBay.position.set(0, L.opsBaseY + 1.08 * S, -L.opsD * 0.5 - 0.05 * S);
    animGroup.add(rearBay);

    const matSign = makeCanvasDecal('mat_atc_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ATC TOWER 01', w * 0.5, h * 0.40, w - 64);
        ctx2d.fillStyle = consoleHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('RWY 27L  ·  ELEV 28M', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 192, dayEmissive: consoleHex, dayEmissiveIntensity: 0.22, nightEmissive: consoleHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('atc_front_signage', opsBase, matSign, [2.95 * S, 0.88 * S], {
        face: '+z', offsetUV: [0, 1.18 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    const pilGeo = makeRoundedBox(0.56 * S, L.opsH - 0.16 * S, 0.56 * S, 0.08 * S, 1, 2.5);
    const bolGeo = makeRoundedBox(0.38 * S, 0.88 * S, 0.38 * S, 0.06 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`atc_base_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matDark);
            pil.position.set(sx * (L.opsW * 0.46), L.opsBaseY + L.opsH * 0.5 - 0.04 * S, sz * (L.opsD * 0.46));
            animGroup.add(pil);

            const bol = makeMesh(`atc_safety_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bolGeo, matTrim);
            bol.position.set(sx * (L.plinthW * 0.44), L.apronH + L.plinthH + 0.40 * S, sz * (L.plinthW * 0.44));
            animGroup.add(bol);
        }
    }
    pilGeo.dispose();
    bolGeo.dispose();

    // 2. Tapered Concrete Shaft + Asymmetric West Elevator Core + Ribs & Collar Bands
    const shaft = markNamedPart(makeMesh('atc_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.34 * S, 2, 2.55, L.shaftTaper)), matConcrete));
    shaft.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const elevCore = markNamedPart(makeMesh('atc_west_elevator_core', makeRoundedBox(1.32 * S, L.shaftH * 0.96, 1.85 * S, 0.14 * S, 2, 2.5), matDark));
    elevCore.position.set(-L.shaftW * 0.44, L.shaftBaseY + L.shaftH * 0.48, 0);
    animGroup.add(elevCore);

    const elevWinGeo = makeRoundedBox(0.14 * S, 2.1 * S, 0.92 * S, 0.04 * S, 1, 2.5);
    for (let ei = 0; ei < 3; ei++) {
        const ey = L.shaftBaseY + L.shaftH * (0.20 + ei * 0.28);
        const eWin = makeMesh(`atc_elevator_window_${ei + 1}`, elevWinGeo, matConsole, false);
        eWin.position.set(-L.shaftW * 0.44 - 0.64 * S, ey, 0);
        animGroup.add(eWin);
    }
    elevWinGeo.dispose();

    const ribGeo = makeRoundedBox(0.36 * S, L.shaftH * 0.90, 0.34 * S, 0.06 * S, 1, 2.5, 0.80);
    for (const [ri, rx, rz] of [
        [1, L.shaftW * 0.42, L.shaftW * 0.42],
        [2, L.shaftW * 0.42, -L.shaftW * 0.42],
        [3, -L.shaftW * 0.42, L.shaftW * 0.42],
        [4, -L.shaftW * 0.42, -L.shaftW * 0.42]
    ]) {
        const rib = makeMesh(`atc_shaft_buttress_${ri}`, ribGeo, matDark);
        rib.position.set(rx * 0.92, L.shaftBaseY + L.shaftH * 0.46, rz * 0.92);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const bandGeo = makeRoundedBox(1, 0.32 * S, 1, 0.06 * S, 1, 2.5);
    for (let bi = 1; bi <= 4; bi++) {
        const t = bi / 5;
        const bw = L.shaftW * (1 - (1 - L.shaftTaper) * t) + 0.28 * S;
        const band = makeMesh(`atc_shaft_collar_band_${bi}`, bandGeo, bi % 2 === 0 ? matTrim : matMetal);
        band.scale.set(bw, 1, bw);
        band.position.set(0, L.shaftBaseY + L.shaftH * t, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const slitGeo = makeRoundedBox(0.46 * S, 1.15 * S, 0.14 * S, 0.04 * S, 1, 2.5);
    for (let wi = 0; wi < 3; wi++) {
        const t = 0.22 + wi * 0.26;
        const wy = L.shaftBaseY + L.shaftH * t;
        const wd = L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * t) + 0.05 * S;
        for (const sz of [-1, 1]) {
            const slit = makeMesh(`atc_shaft_slit_${wi + 1}_${sz > 0 ? 'f' : 'b'}`, slitGeo, matConsole, false);
            slit.position.set(0, wy, sz * wd);
            animGroup.add(slit);
        }
    }
    slitGeo.dispose();

    // 3. Flared Sub-Cab Collar, Equipment Deck, Diagonal Struts & Exterior Catwalk
    const subCollar = markNamedPart(makeMesh('atc_subcab_flare_collar', makeRoundedBox(L.shaftW * L.shaftTaper + 0.18 * S, L.collarH, L.shaftW * L.shaftTaper + 0.18 * S, 0.16 * S, 2, 2.5, 1.48), matDark));
    subCollar.position.set(0, L.collarBaseY + L.collarH * 0.5, 0);
    animGroup.add(subCollar);

    const equipDeck = markNamedPart(makeMesh('atc_equipment_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.equipW, L.equipH, L.equipW, 0.20 * S, 2, 2.5, 1.06)), matConcrete));
    equipDeck.position.set(0, L.equipBaseY + L.equipH * 0.5, 0);
    animGroup.add(equipDeck);

    for (const [dir, pos, dims, face] of [
        ['f', [0, L.equipBaseY + L.equipH * 0.52, L.equipW * 0.5 + 0.08 * S], [3.2 * S, 1.05 * S, 0.28 * S], '+z'],
        ['b', [0, L.equipBaseY + L.equipH * 0.52, -L.equipW * 0.5 - 0.08 * S], [3.2 * S, 1.05 * S, 0.28 * S], '-z'],
        ['l', [L.equipW * 0.5 + 0.08 * S, L.equipBaseY + L.equipH * 0.52, 0], [0.28 * S, 1.05 * S, 3.2 * S], '+x'],
        ['r', [-L.equipW * 0.5 - 0.08 * S, L.equipBaseY + L.equipH * 0.52, 0], [0.28 * S, 1.05 * S, 3.2 * S], '-x']
    ]) {
        const louver = makeMesh(`atc_equip_louver_${dir}`, makeRecessedPanel(dims[0], dims[1], dims[2], 0.16 * S, 0.14 * S, 0.03 * S, { upAxis: face }), matMetal);
        louver.position.set(pos[0], pos[1], pos[2]);
        animGroup.add(louver);
    }

    const rShaftTop = L.shaftW * L.shaftTaper * 0.48;
    const rDeckOut = L.equipW * 0.46;
    for (let si = 0; si < 8; si++) {
        const ang = (si / 8) * Math.PI * 2 + Math.PI * 0.125;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        makeStrutBetween(
            `atc_cab_support_strut_${si + 1}`,
            [ca * rShaftTop, L.collarBaseY - 0.45 * S, sa * rShaftTop],
            [ca * rDeckOut, L.equipBaseY + 0.22 * S, sa * rDeckOut],
            0.13 * S, matMetal, { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const catwalk = markNamedPart(makeMesh('atc_catwalk_deck', makeRoundedBox(L.catwalkW, L.catwalkH, L.catwalkW, 0.08 * S, 2, 2.5), matTrim));
    catwalk.position.set(0, L.cabBaseY - L.catwalkH * 0.35, 0);
    animGroup.add(catwalk);

    const railHalf = L.catwalkW * 0.47;
    const railBaseY = L.cabBaseY + 0.06 * S;
    const postGeo = makeRoundedBox(0.11 * S, 0.96 * S, 0.11 * S, 0.03 * S, 1, 2.5);
    const railPts = [
        [-railHalf, railHalf], [0, railHalf], [railHalf, railHalf],
        [railHalf, 0], [railHalf, -railHalf], [0, -railHalf],
        [-railHalf, -railHalf], [-railHalf, 0]
    ];
    for (let pi = 0; pi < railPts.length; pi++) {
        const [px, pz] = railPts[pi];
        const post = makeMesh(`atc_catwalk_post_${pi + 1}`, postGeo, matMetal);
        post.position.set(px, railBaseY + 0.46 * S, pz);
        animGroup.add(post);
    }
    postGeo.dispose();

    const railSpan = railHalf * 2 - 0.14 * S;
    const railBarXGeo = makeRoundedBox(railSpan, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const railBarZGeo = makeRoundedBox(0.08 * S, 0.08 * S, railSpan, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const bar = makeMesh(`atc_catwalk_rail_z_${sz > 0 ? 'f' : 'b'}`, railBarXGeo, matMetal);
        bar.position.set(0, railBaseY + 0.88 * S, sz * railHalf);
        animGroup.add(bar);
    }
    for (const sx of [-1, 1]) {
        const bar = makeMesh(`atc_catwalk_rail_x_${sx > 0 ? 'l' : 'r'}`, railBarZGeo, matMetal);
        bar.position.set(sx * railHalf, railBaseY + 0.80 * S, 0);
        animGroup.add(bar);
    }
    railBarXGeo.dispose();
    railBarZGeo.dispose();

    // 4. Cantilevered 360-Deg Observation Cab, Interior Radar Console & Overhanging Roof
    const cabCore = makeMesh('atc_cab_interior_core', makeRoundedBox(L.cabW * 0.62, L.cabH * 0.88, L.cabW * 0.62, 0.18 * S, 2, 2.5), matDark);
    cabCore.position.set(0, L.cabBaseY + L.cabH * 0.46, 0);
    animGroup.add(cabCore);

    const consoleRing = markNamedPart(makeMesh('atc_cab_console_glow', makeRoundedBox(L.cabW * 0.78, 0.56 * S, L.cabW * 0.78, 0.12 * S, 1, 2.5), matConsole, false));
    consoleRing.position.set(0, L.cabBaseY + 0.78 * S, 0);
    animGroup.add(consoleRing);

    const cabGlass = markNamedPart(makeMesh('atc_cab_panoramic_glass', makeRoundedBox(L.cabW, L.cabH, L.cabW, 0.42 * S, 2, 2.55, L.cabTaper), matGlass, false));
    cabGlass.position.set(0, L.cabBaseY + L.cabH * 0.5, 0);
    animGroup.add(cabGlass);

    const rCabBot = L.cabW * 0.50 + 0.04 * S;
    const rCabTop = L.cabW * L.cabTaper * 0.50 + 0.04 * S;
    for (let mi = 0; mi < 8; mi++) {
        const ang = (mi / 8) * Math.PI * 2 + Math.PI * 0.125;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        makeStrutBetween(
            `atc_cab_mullion_${mi + 1}`,
            [ca * rCabBot, L.cabBaseY + 0.04 * S, sa * rCabBot],
            [ca * rCabTop, L.roofBaseY + 0.08 * S, sa * rCabTop],
            0.10 * S, matDark, { embed: 0.04 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const cabRoof = markNamedPart(makeMesh('atc_cab_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofW, 0.18 * S, 2, 2.5, 0.92)), matConcrete));
    cabRoof.position.set(0, L.roofBaseY + L.roofH * 0.5, 0);
    animGroup.add(cabRoof);

    const roofFascia = makeMesh('atc_roof_fascia_trim', makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, L.roofW + 0.16 * S, 0.06 * S, 1, 2.5), matTrim);
    roofFascia.position.set(0, L.roofBaseY + 0.22 * S, 0);
    animGroup.add(roofFascia);

    const penthouse = markNamedPart(makeMesh('atc_roof_penthouse', makeRoundedBox(L.pentW, L.pentH, L.pentW, 0.14 * S, 2, 2.5, 0.94), matDark));
    penthouse.position.set(0, L.pentBaseY + L.pentH * 0.5, 0);
    animGroup.add(penthouse);

    // 5. Asymmetric Tall Comms Spire & Aviation Obstruction Beacon (Outside Radar Sweep)
    const mastGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.18 * S, 0.4 * S], [0.10 * S, L.spireH * 0.65], [0.045 * S, L.spireH], [0, L.spireH]
    ], 10);
    const commsSpire = markNamedPart(makeMesh('atc_comms_spire_mast', mastGeo, matMetal));
    commsSpire.position.set(L.spireX, L.roofBaseY + L.roofH - 0.08 * S, L.spireZ);
    animGroup.add(commsSpire);
    mastGeo.dispose();

    const drumGeo = makeLatheProfile([
        [0, -0.16 * S], [0.28 * S, -0.16 * S], [0.30 * S, 0.16 * S], [0, 0.16 * S]
    ], 10);
    drumGeo.rotateX(Math.PI * 0.5);
    for (let di = 0; di < 2; di++) {
        const drum = makeMesh(`atc_microwave_drum_${di + 1}`, drumGeo, matConcrete);
        drum.position.set(L.spireX, L.roofBaseY + L.roofH + (1.45 + di * 1.15) * S, L.spireZ + 0.24 * S);
        animGroup.add(drum);
    }
    drumGeo.dispose();

    const rBeacon = 0.26 * S;
    const beacon = markNamedPart(makeMesh('atc_aviation_beacon', new THREE.SphereGeometry(rBeacon, 10, 8), matBeacon, false));
    beacon.position.set(L.spireX, L.spireTopY + rBeacon * 0.55, L.spireZ);
    animGroup.add(beacon);

    // 6. Optional Rotating Primary ASR Radar Scanner + Secondary Weather Radome
    if (hasRadarDome) {
        const pedGeo = makeLatheProfile([
            [0, 0], [0.58 * S, 0], [0.46 * S, 0.64 * S], [0, 0.64 * S]
        ], 12);
        const radarPed = markNamedPart(makeMesh('atc_radar_pedestal', pedGeo, matMetal));
        radarPed.position.set(0, L.pentBaseY + L.pentH - 0.04 * S, 0);
        animGroup.add(radarPed);
        pedGeo.dispose();

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', animGroup, [0, L.radarPivotY, 0], {
            role: 'radar_sweep',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        }));

        const yoke = makeMesh('atc_radar_yoke', makeRoundedBox(0.54 * S, 0.42 * S, 0.48 * S, 0.06 * S, 1, 2.5), matDark);
        yoke.position.set(0, 0.16 * S, 0);
        radarPivot.add(yoke);

        const dishGeo = makeCurvedPatch(2.75 * S, 1.05 * S, 0.12 * S, 0.42, 0.25, { segX: 12, segY: 6, oval: 0.22 });
        const radarDish = makeMesh('atc_radar_dish', dishGeo, matTrim);
        radarDish.position.set(0, 0.68 * S, -0.14 * S);
        radarPivot.add(radarDish);
        dishGeo.dispose();

        const dishFrame = makeMesh('atc_radar_dish_spine', makeRoundedBox(2.25 * S, 0.22 * S, 0.20 * S, 0.04 * S, 1, 2.5), matMetal);
        dishFrame.position.set(0, 0.66 * S, -0.32 * S);
        radarPivot.add(dishFrame);

        const feedHorn = makeMesh('atc_radar_feed_horn', makeRoundedBox(0.24 * S, 0.22 * S, 0.34 * S, 0.04 * S, 1, 2.5), matDark);
        feedHorn.position.set(0, 0.72 * S, 0.62 * S);
        radarPivot.add(feedHorn);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `atc_radar_feed_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.42 * S, 0.48 * S, -0.16 * S],
                [sx * 0.06 * S, 0.70 * S, 0.56 * S],
                0.042 * S, matMetal, { embed: 0.03 * S, radialSeg: 6, parent: radarPivot }
            );
        }

        const radomePlinth = makeMesh('atc_weather_radome_plinth', makeRoundedBox(1.48 * S, 0.52 * S, 1.48 * S, 0.08 * S, 1, 2.5), matDark);
        radomePlinth.position.set(-2.45 * S, L.roofBaseY + L.roofH + 0.22 * S, -2.15 * S);
        animGroup.add(radomePlinth);

        const rRadome = 0.78 * S;
        const weatherRadome = markNamedPart(makeMesh('atc_weather_radome', new THREE.SphereGeometry(rRadome, 14, 10), matConcrete));
        weatherRadome.position.set(-2.45 * S, L.roofBaseY + L.roofH + 0.46 * S + rRadome * 0.78, -2.15 * S);
        animGroup.add(weatherRadome);
    }

    // 7. Optional Apron Plinth Aviation Floodlights
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.52 * S, 0.78 * S, 0.52 * S, 0.07 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`atc_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.24 * S, embed: 0.04 * S });
            animGroup.add(post);

            const lens = makeMesh(`atc_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matConsole, false);
            lens.position.set(post.position.x, post.position.y + 0.46 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.opsBaseY, L.opsD * 0.5 + 0.85 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [L.spireX, L.spireTopY + 0.55 * S, L.spireZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.opsBaseY + L.opsH * 0.78, L.opsD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([apron, plinth, opsBase, hvacAnnex], { name: 'col_atc_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, elevCore], { name: 'col_atc_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([equipDeck, catwalk, cabGlass, cabRoof, penthouse], { name: 'col_atc_cab', type: 'box', parentNode: animGroup, layer: 'architecture' });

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