// Asset: airport_control_tower | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Monumental 28m stylized airport traffic control (ATC) tower with 360-deg canted glass cab,
// interior console, catwalk gallery, spinning ASR radar bar, weather radome, and night aviation beacons.

export const meta = {
    id: 'airport_control_tower',
    name: 'Airport Control Tower',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'air_traffic_control'],
    sceneTags: ['airport', 'control_tower', 'atc', 'aviation', 'radar', 'landmark', 'tower', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aviation_white', options: ['aviation_white', 'tactical_slate', 'international_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.12, step: 0.02 },
        hasRadarDome: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'International ATC Tower',
            values: { colorway: 'aviation_white', accentColor: '', spireRatio: 1.0, hasRadarDome: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Regional Airfield Tower',
            values: { colorway: 'international_orange', accentColor: '', spireRatio: 0.90, hasRadarDome: false, hasFloodlights: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Hub International Spire',
            values: { colorway: 'aviation_white', accentColor: '', spireRatio: 1.12, hasRadarDome: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Ops Beacon Tower',
            values: { colorway: 'tactical_slate', accentColor: '#00E5FF', spireRatio: 1.04, hasRadarDome: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'High-Vis Cargo Tower',
            values: { colorway: 'international_orange', accentColor: '#FF9E2C', spireRatio: 0.96, hasRadarDome: true, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_terminal_gate', 'airport_jetway_bridge', 'airport_radar_array', 'airport_fire_tender'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, makeSmoothBlob, makeTaperedTube, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, placeOnPlinth, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aviation_white', 'tactical_slate', 'international_orange'], 'aviation_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.90, 1.12, 1.0);
    const hasRadarDome = options.hasRadarDome !== undefined ? Boolean(options.hasRadarDome) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasRadarDome, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aviation_white: {
            concrete: '#E8ECF1', accent: '#E05232', dark: '#39424E',
            steel: '#B8C4D0', glass: '#6EC2E8', glow: '#FF9E2C', radome: '#F4F7FA'
        },
        tactical_slate: {
            concrete: '#5A6472', accent: '#2F6FD6', dark: '#272D36',
            steel: '#9AA8B8', glass: '#56B8D8', glow: '#00E5FF', radome: '#CFD8E3'
        },
        international_orange: {
            concrete: '#E6DFD5', accent: '#E86125', dark: '#363C44',
            steel: '#B4BFC9', glass: '#75C9EA', glow: '#FFAE38', radome: '#FFF6E5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aviation_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 11.4 * S, plinthD: 10.6 * S, plinthH: 0.72 * S,
        curbW: 10.2 * S, curbD: 9.4 * S, curbH: 0.40 * S,
        plinthTopY: 1.10 * S,
        baseW: 8.4 * S, baseD: 7.6 * S, baseH: 4.00 * S,
        shaftW: 4.55 * S, shaftD: 4.55 * S, shaftH: 13.40 * S * spireRatio,
        subCabH: 1.85 * S,
        rSubCabBot: 2.38 * S, rSubCabTop: 4.18 * S, rCatwalk: 4.62 * S,
        cabH: 3.10 * S, rCabBot: 3.68 * S, rCabTop: 4.26 * S,
        roofH: 1.15 * S, rRoof: 4.88 * S,
        mastH: 3.80 * S * spireRatio,
        rRadome: 1.12 * S,
        rRadarBar: 1.55 * S,
        hasRadarDome, hasFloodlights
    });

    const podiumTopY = L.plinthTopY + L.baseH;
    const shaftBaseY = podiumTopY - 0.06 * S;
    const subCabBaseY = shaftBaseY + L.shaftH - 0.06 * S;
    const cabDeckY = subCabBaseY + L.subCabH;
    const roofBaseY = cabDeckY + L.cabH - 0.04 * S;
    const roofTopY = roofBaseY + L.roofH;

    const matConcrete = makeMat('mat_atc_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matAsphalt = makeMat('mat_atc_asphalt', 'stone_mineral', {
        color: '#2E333B', roughness: 0.90, metalness: 0.02
    });
    const matAccent = makeMat('mat_atc_accent', 'primary_surface', {
        color: pal.accent, roughness: 0.44, metalness: 0.06
    });
    const matDark = makeMat('mat_atc_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80
    });
    const matSteel = makeMat('mat_atc_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRadome = makeMat('mat_atc_radome', 'primary_surface', {
        color: pal.radome, roughness: 0.48, metalness: 0.04
    });
    const matGlass = makeMat('mat_atc_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.24,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_atc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeaconRed = makeMat('mat_atc_beacon_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.08,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.75
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aviation_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_atc_concrete) matByName.mat_atc_concrete.color.set(p.concrete);
        if (matByName.mat_atc_accent) matByName.mat_atc_accent.color.set(p.accent);
        if (matByName.mat_atc_dark) matByName.mat_atc_dark.color.set(p.dark);
        if (matByName.mat_atc_steel) matByName.mat_atc_steel.color.set(p.steel);
        if (matByName.mat_atc_radome) matByName.mat_atc_radome.color.set(p.radome);
        if (matByName.mat_atc_glass) matByName.mat_atc_glass.color.set(p.glass);
        if (matByName.mat_atc_glow) {
            matByName.mat_atc_glow.color.set(g);
            setDayEmissive(matByName.mat_atc_glow, g, 0.30);
            setNightEmissive(matByName.mat_atc_glow, g, 1.55);
        }
        if (matByName.mat_atc_beacon_red) {
            setDayEmissive(matByName.mat_atc_beacon_red, '#FF3B4E', 0.42);
            setNightEmissive(matByName.mat_atc_beacon_red, '#FF3B4E', 1.75);
        }
    });

    // ---- 1. Apron Plinth & Stepped Curb ----
    const plinth = markNamedPart(makeMesh('atc_apron_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.5), matAsphalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curb = markNamedPart(makeMesh('atc_plinth_curb', makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.10 * S, 2, 2.5), matConcrete));
    curb.position.set(0, L.plinthH + L.curbH * 0.5 - 0.02 * S, 0);
    animGroup.add(curb);

    // ---- 2. Operations Podium, Recessed Vestibule & Signage ----
    const podium = markNamedPart(makeMesh('atc_operations_podium', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.20 * S, 2, 2.45)), matConcrete));
    podium.position.set(0, L.plinthTopY + L.baseH * 0.5 - 0.02 * S, 0);
    animGroup.add(podium);

    const podiumCornice = markNamedPart(makeMesh('atc_podium_cornice', makeRoundedBox(L.baseW + 0.42 * S, 0.36 * S, L.baseD + 0.42 * S, 0.08 * S, 1, 2.5), matDark));
    podiumCornice.position.set(0, podiumTopY - 0.14 * S, 0);
    animGroup.add(podiumCornice);

    const podiumStripe = makeMesh('atc_podium_stripe', makeRoundedBox(L.baseW + 0.14 * S, 0.34 * S, L.baseD + 0.14 * S, 0.05 * S, 1, 2.5), matAccent);
    podiumStripe.position.set(0, L.plinthTopY + L.baseH * 0.72, 0);
    animGroup.add(podiumStripe);

    const pilGeo = makeRoundedBox(0.58 * S, L.baseH - 0.28 * S, 0.58 * S, 0.08 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`atc_podium_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matDark);
            pil.position.set(sx * (L.baseW * 0.48), L.plinthTopY + L.baseH * 0.5 - 0.04 * S, sz * (L.baseD * 0.48));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    const vestibule = markNamedPart(makeMesh('atc_front_vestibule', makeRecessedPanel(3.10 * S, 2.55 * S, 0.72 * S, 0.32 * S, 0.46 * S, 0.06 * S), matDark));
    vestibule.position.set(0, L.plinthTopY + 1.28 * S, L.baseD * 0.5 + 0.06 * S);
    animGroup.add(vestibule);

    const doorGlass = makeMesh('atc_vestibule_glass', makeRoundedBox(2.26 * S, 1.92 * S, 0.12 * S, 0.03 * S, 1, 2.5), matGlass, false);
    doorGlass.position.set(0, L.plinthTopY + 1.26 * S, L.baseD * 0.5 + 0.08 * S);
    const doorMullion = makeMesh('atc_vestibule_mullion', makeRoundedBox(0.14 * S, 1.98 * S, 0.18 * S, 0.03 * S, 1, 2.5), matSteel);
    doorMullion.position.set(0, L.plinthTopY + 1.26 * S, L.baseD * 0.5 + 0.12 * S);
    animGroup.add(doorGlass, doorMullion);

    const entryCanopy = markNamedPart(makeMesh('atc_entry_canopy', makeRoundedBox(3.80 * S, 0.26 * S, 1.45 * S, 0.06 * S, 1, 2.5), matSteel));
    entryCanopy.position.set(0, L.plinthTopY + 2.74 * S, L.baseD * 0.5 + 0.68 * S);
    animGroup.add(entryCanopy);
    for (const sx of [-1, 1]) {
        animGroup.add(makeStrutBetween(
            `atc_canopy_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 1.55 * S, L.plinthTopY + 3.45 * S, L.baseD * 0.5 - 0.05 * S],
            [sx * 1.55 * S, L.plinthTopY + 2.74 * S, L.baseD * 0.5 + 1.18 * S],
            0.075 * S, matSteel, { embed: 0.04 * S }
        ));
    }

    const matSign = makeCanvasDecal('mat_atc_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(28, 28, 18, h - 56);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ATC TOWER', w * 0.52, h * 0.38, w - 96);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('RWY 09L / 27R · OPS', w * 0.52, h * 0.72, w - 96);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('atc_front_signage', podium, matSign, [3.10 * S, 0.92 * S], {
        face: '+z', offsetUV: [0, 1.32 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // Side windows & back-3/4 utility chillers + asymmetric stairwell annex
    const podWinGeo = makeRoundedBox(0.16 * S, 1.15 * S, 1.65 * S, 0.04 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const wz of [-1.65 * S, 1.65 * S]) {
            const pWin = makeMesh(`atc_podium_win_${sx > 0 ? 'l' : 'r'}_${wz > 0 ? 'f' : 'b'}`, podWinGeo, matGlass, false);
            pWin.position.set(sx * (L.baseW * 0.5 + 0.03 * S), L.plinthTopY + 1.85 * S, wz);
            animGroup.add(pWin);
        }
    }
    podWinGeo.dispose();

    const rearBay = makeMesh('atc_rear_utility_bay', makeRecessedPanel(3.40 * S, 2.30 * S, 0.56 * S, 0.26 * S, 0.34 * S, 0.05 * S, { face: '-z' }), matDark);
    rearBay.position.set(-1.10 * S, L.plinthTopY + 1.25 * S, -L.baseD * 0.5 - 0.06 * S);
    animGroup.add(rearBay);

    const hvacGeo = makeRoundedBox(1.55 * S, 1.10 * S, 1.20 * S, 0.10 * S, 1, 2.5);
    for (const [hi, hx, hz] of [[1, -2.55 * S, -2.15 * S], [2, -2.55 * S, 1.85 * S]]) {
        const hvac = makeMesh(`atc_podium_hvac_${hi}`, hvacGeo, matSteel);
        hvac.position.set(hx, podiumTopY + 0.52 * S, hz);
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    // Asymmetric Hero Accent: +X Elevator / Stairwell Annex Core + -X Podium Windsock Mast
    const annexH = L.baseH + L.shaftH * 0.86;
    const annex = markNamedPart(makeMesh('atc_stairwell_annex', bakeConvexEdgeHighlight(makeRoundedBox(1.85 * S, annexH, 2.10 * S, 0.18 * S, 2, 2.45)), matDark));
    annex.position.set(L.shaftW * 0.5 + 0.62 * S, L.plinthTopY + annexH * 0.5 - 0.04 * S, -0.75 * S);
    animGroup.add(annex);

    const annexCap = makeMesh('atc_annex_cap', makeRoundedBox(2.05 * S, 0.34 * S, 2.30 * S, 0.07 * S, 1, 2.5), matSteel);
    annexCap.position.set(L.shaftW * 0.5 + 0.62 * S, L.plinthTopY + annexH - 0.06 * S, -0.75 * S);
    animGroup.add(annexCap);

    const sockPole = makeStrutBetween('atc_windsock_pole', [-3.35 * S, podiumTopY - 0.05 * S, 2.75 * S], [-3.35 * S, podiumTopY + 2.85 * S, 2.75 * S], 0.07 * S, matSteel, { embed: 0.05 * S });
    const sockGeo = makeTaperedTube([[-3.35 * S, podiumTopY + 2.68 * S, 2.75 * S], [-4.15 * S, podiumTopY + 2.52 * S, 2.65 * S], [-4.85 * S, podiumTopY + 2.32 * S, 2.50 * S]], [0.24 * S, 0.17 * S, 0.11 * S], 10, 8, { capEnds: true });
    const sock = markNamedPart(makeMesh('atc_windsock_cone', sockGeo, matAccent));
    animGroup.add(sockPole, sock);
    sockGeo.dispose();

    // ---- 3. Tapered Monumental Control Shaft, Buttresses & Aviation Bands ----
    const shaft = markNamedPart(makeMesh('atc_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.34 * S, 2, 2.48, 0.80)), matConcrete));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const finGeo = makeRoundedBox(0.46 * S, L.shaftH * 0.94, 0.46 * S, 0.08 * S, 1, 2.5, 0.72);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fin = makeMesh(`atc_shaft_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finGeo, matDark);
            fin.position.set(sx * (L.shaftW * 0.44), shaftBaseY + L.shaftH * 0.47, sz * (L.shaftD * 0.44));
            animGroup.add(fin);
        }
    }
    finGeo.dispose();

    const bandGeo = makeRoundedBox(1, 0.36 * S, 1, 0.08 * S, 1, 2.5);
    for (let bi = 1; bi <= 4; bi++) {
        const t = bi / 5;
        const bw = L.shaftW * (1 - 0.20 * t) + 0.28 * S;
        const band = makeMesh(`atc_shaft_band_${bi}`, bandGeo, bi % 2 === 0 ? matAccent : matSteel);
        band.scale.set(bw, 1, bw);
        band.position.set(0, shaftBaseY + L.shaftH * t, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const slitGeo = makeRoundedBox(0.54 * S, 1.35 * S, 0.16 * S, 0.04 * S, 1, 2.5);
    for (let si = 0; si < 4; si++) {
        const frac = 0.16 + si * 0.21;
        const sy = shaftBaseY + L.shaftH * frac;
        const sd = L.shaftD * 0.5 * (1 - 0.20 * frac) + 0.04 * S;
        for (const sz of [-1, 1]) {
            const slit = makeMesh(`atc_shaft_window_${si + 1}_${sz > 0 ? 'f' : 'b'}`, slitGeo, matGlow, false);
            slit.position.set(0, sy, sz * sd);
            animGroup.add(slit);
        }
    }
    slitGeo.dispose();

    // ---- 4. Flared Sub-Cab Skirt, Catwalk Gallery & Struts ----
    const skirtGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSubCabBot, 0], [L.rSubCabBot + 0.28 * S, 0.32 * S],
        [L.rSubCabTop, L.subCabH - 0.34 * S], [L.rCatwalk, L.subCabH - 0.34 * S],
        [L.rCatwalk, L.subCabH], [0, L.subCabH]
    ], 8));
    skirtGeo.rotateY(Math.PI / 8);
    const subCabSkirt = markNamedPart(makeMesh('atc_subcab_skirt', skirtGeo, matConcrete));
    subCabSkirt.position.set(0, subCabBaseY, 0);
    animGroup.add(subCabSkirt);
    skirtGeo.dispose();

    const catwalkBandGeo = makeLatheProfile([
        [0, 0], [L.rCatwalk + 0.12 * S, 0], [L.rCatwalk + 0.12 * S, 0.28 * S], [0, 0.28 * S]
    ], 8);
    catwalkBandGeo.rotateY(Math.PI / 8);
    const catwalkRim = makeMesh('atc_catwalk_rim', catwalkBandGeo, matAccent);
    catwalkRim.position.set(0, cabDeckY - 0.30 * S, 0);
    animGroup.add(catwalkRim);
    catwalkBandGeo.dispose();

    for (let ci = 0; ci < 8; ci++) {
        const ang = (ci / 8) * Math.PI * 2 + Math.PI / 8;
        const angNext = ((ci + 1) / 8) * Math.PI * 2 + Math.PI / 8;
        const cs = Math.cos(ang);
        const sn = Math.sin(ang);
        const csN = Math.cos(angNext);
        const snN = Math.sin(angNext);

        animGroup.add(makeStrutBetween(
            `atc_catwalk_strut_${ci + 1}`,
            [cs * (L.rSubCabBot - 0.12 * S), subCabBaseY - 0.45 * S, sn * (L.rSubCabBot - 0.12 * S)],
            [cs * (L.rCatwalk - 0.35 * S), cabDeckY - 0.26 * S, sn * (L.rCatwalk - 0.35 * S)],
            0.12 * S, matSteel, { embed: 0.05 * S }
        ));

        const rRail = L.rCatwalk - 0.20 * S;
        animGroup.add(makeStrutBetween(
            `atc_catwalk_post_${ci + 1}`,
            [cs * rRail, cabDeckY - 0.05 * S, sn * rRail],
            [cs * rRail, cabDeckY + 1.05 * S, sn * rRail],
            0.055 * S, matSteel, { embed: 0.04 * S }
        ));
        animGroup.add(makeStrutBetween(
            `atc_catwalk_rail_top_${ci + 1}`,
            [cs * rRail, cabDeckY + 1.00 * S, sn * rRail],
            [csN * rRail, cabDeckY + 1.00 * S, snN * rRail],
            0.048 * S, matSteel, { embed: 0.03 * S }
        ));
    }

    // ---- 5. 360-Deg Outward-Canted Glass Control Cab & Interior Console ----
    const intCoreGeo = makeLatheProfile([
        [0, 0], [1.18 * S, 0], [1.18 * S, L.cabH - 0.08 * S], [0, L.cabH - 0.08 * S]
    ], 8);
    const intCore = makeMesh('atc_interior_core', intCoreGeo, matDark);
    intCore.position.set(0, cabDeckY, 0);
    animGroup.add(intCore);
    intCoreGeo.dispose();

    const consoleGeo = makeLatheProfile([
        [0, 0], [2.72 * S, 0], [2.95 * S, 0.92 * S], [2.20 * S, 1.08 * S], [1.65 * S, 0.92 * S], [1.65 * S, 0], [0, 0]
    ], 8);
    consoleGeo.rotateY(Math.PI / 8);
    const consoleMesh = markNamedPart(makeMesh('atc_interior_console', consoleGeo, matDark));
    consoleMesh.position.set(0, cabDeckY, 0);
    animGroup.add(consoleMesh);
    consoleGeo.dispose();

    const screenRingGeo = makeLatheProfile([
        [0, 0], [2.76 * S, 0], [2.76 * S, 0.24 * S], [0, 0.24 * S]
    ], 8);
    screenRingGeo.rotateY(Math.PI / 8);
    const screenRing = makeMesh('atc_radar_screens', screenRingGeo, matGlow, false);
    screenRing.position.set(0, cabDeckY + 0.94 * S, 0);
    animGroup.add(screenRing);
    screenRingGeo.dispose();

    const cabGlassGeo = makeLatheProfile([
        [0, 0], [L.rCabBot, 0], [L.rCabTop, L.cabH], [0, L.cabH]
    ], 8);
    cabGlassGeo.rotateY(Math.PI / 8);
    const cabGlass = markNamedPart(makeMesh('atc_control_cab_glass', cabGlassGeo, matGlass, false));
    cabGlass.position.set(0, cabDeckY, 0);
    animGroup.add(cabGlass);
    cabGlassGeo.dispose();

    for (let mi = 0; mi < 8; mi++) {
        const ang = (mi / 8) * Math.PI * 2 + Math.PI / 8;
        const cs = Math.cos(ang);
        const sn = Math.sin(ang);
        animGroup.add(makeStrutBetween(
            `atc_cab_mullion_${mi + 1}`,
            [cs * (L.rCabBot + 0.06 * S), cabDeckY - 0.04 * S, sn * (L.rCabBot + 0.06 * S)],
            [cs * (L.rCabTop + 0.06 * S), roofBaseY + 0.08 * S, sn * (L.rCabTop + 0.06 * S)],
            0.13 * S, matDark, { embed: 0.04 * S }
        ));
    }

    // ---- 6. Cantilevered Octagonal Roof Cap & Obstruction Beacons ----
    const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCabTop + 0.22 * S, 0], [L.rRoof, 0.34 * S],
        [L.rRoof, 0.88 * S], [L.rRoof - 0.55 * S, L.roofH], [0, L.roofH]
    ], 8));
    roofGeo.rotateY(Math.PI / 8);
    const roofCap = markNamedPart(makeMesh('atc_cab_roof', roofGeo, matConcrete));
    roofCap.position.set(0, roofBaseY, 0);
    animGroup.add(roofCap);
    roofGeo.dispose();

    const roofFasciaGeo = makeLatheProfile([
        [0, 0], [L.rRoof + 0.08 * S, 0], [L.rRoof + 0.08 * S, 0.26 * S], [0, 0.26 * S]
    ], 8);
    roofFasciaGeo.rotateY(Math.PI / 8);
    const roofFascia = makeMesh('atc_roof_fascia', roofFasciaGeo, matAccent);
    roofFascia.position.set(0, roofBaseY + 0.48 * S, 0);
    animGroup.add(roofFascia);
    roofFasciaGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi / 4) * Math.PI * 2 + Math.PI * 0.25;
        const bx = Math.cos(ang) * (L.rRoof - 0.72 * S);
        const bz = Math.sin(ang) * (L.rRoof - 0.72 * S);
        animGroup.add(makeStrutBetween(`atc_roof_beacon_post_${bi + 1}`, [bx, roofTopY - 0.06 * S, bz], [bx, roofTopY + 0.56 * S, bz], 0.055 * S, matDark, { embed: 0.04 * S }));
        const bBulb = makeMesh(`atc_roof_beacon_${bi + 1}`, beaconGeo, matBeaconRed, false);
        bBulb.position.set(bx, roofTopY + 0.64 * S, bz);
        animGroup.add(bBulb);
    }
    beaconGeo.dispose();

    // ---- 7. Spinning ASR Radar Array & Geodesic Weather Radome (Structure Knob) ----
    if (L.hasRadarDome) {
        const radPed = markNamedPart(makeMesh('atc_radar_pedestal', makeRoundedBox(1.15 * S, 1.05 * S, 1.15 * S, 0.14 * S, 2, 2.5, 0.78), matDark));
        radPed.position.set(0, roofTopY + 0.48 * S, 0);
        animGroup.add(radPed);

        const radarPivot = mountPivotAtLocal('radar_pivot', animGroup, [0, roofTopY + 1.16 * S, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });

        const radarHub = makeMesh('atc_radar_hub', makeRoundedBox(0.72 * S, 0.48 * S, 0.68 * S, 0.08 * S, 1, 2.5), matSteel);
        const radarBar = markNamedPart(makeMesh('atc_asr_radar_bar', makeRoundedBox(L.rRadarBar * 2.0, 0.58 * S, 0.34 * S, 0.09 * S, 2, 2.4), matAccent));
        radarBar.position.set(0, 0.44 * S, 0);
        const iffBar = makeMesh('atc_iff_secondary_bar', makeRoundedBox(L.rRadarBar * 1.45, 0.22 * S, 0.18 * S, 0.04 * S, 1, 2.5), matSteel);
        iffBar.position.set(0, 0.86 * S, 0);
        radarPivot.add(radarHub, radarBar, iffBar);

        for (const sx of [-1, 1]) {
            radarPivot.add(makeStrutBetween(
                `atc_radar_brace_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.28 * S, 0.12 * S, 0],
                [sx * (L.rRadarBar * 0.72), 0.34 * S, 0],
                0.055 * S, matSteel, { embed: 0.03 * S }
            ));
        }

        const domX = -2.35 * S;
        const domZ = -1.35 * S;
        const domBase = makeMesh('atc_radome_collar', makeLatheProfile([[0, 0], [0.92 * S, 0], [0.82 * S, 0.58 * S], [0, 0.58 * S]], 10), matDark);
        domBase.position.set(domX, roofTopY - 0.04 * S, domZ);
        const radomeSphere = markNamedPart(makeMesh('atc_weather_radome', makeSmoothBlob(L.rRadome, { wSeg: 14, hSeg: 10, amp: 0.015 }), matRadome));
        radomeSphere.position.set(domX, roofTopY + 0.52 * S + L.rRadome * 0.78, domZ);
        animGroup.add(domBase, radomeSphere);
    }

    // ---- 8. Aviation Communications Mast & Top Spire Beacon ----
    const mastX = 2.35 * S;
    const mastZ = -1.35 * S;
    const mastBase = makeMesh('atc_comms_mast_base', makeRoundedBox(0.76 * S, 0.62 * S, 0.76 * S, 0.10 * S, 1, 2.5), matDark);
    mastBase.position.set(mastX, roofTopY + 0.28 * S, mastZ);
    const mastPole = markNamedPart(makeStrutBetween('atc_comms_mast', [mastX, roofTopY + 0.40 * S, mastZ], [mastX, roofTopY + L.mastH, mastZ], [0.14 * S, 0.055 * S], matSteel, { embed: 0.06 * S }));
    animGroup.add(mastBase, mastPole);

    for (let di = 0; di < 3; di++) {
        const dy = roofTopY + L.mastH * (0.38 + di * 0.22);
        const span = (0.95 - di * 0.22) * S;
        animGroup.add(makeStrutBetween(
            `atc_dipole_arm_${di + 1}`,
            [mastX - span, dy, mastZ], [mastX + span, dy, mastZ],
            0.038 * S, matSteel, { embed: 0.02 * S }
        ));
    }

    const topBeacon = markNamedPart(makeMesh('atc_spire_beacon', new THREE.SphereGeometry(0.24 * S, 10, 8), matBeaconRed, false));
    topBeacon.position.set(mastX, roofTopY + L.mastH + 0.16 * S, mastZ);
    animGroup.add(topBeacon);

    // ---- 9. Apron Floodlights (Structure Knob) ----
    if (L.hasFloodlights) {
        const postGeo = makeRoundedBox(0.52 * S, 1.05 * S, 0.52 * S, 0.08 * S, 1, 2.5);
        const headGeo = makeRoundedBox(0.68 * S, 0.34 * S, 0.42 * S, 0.06 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const post = makeMesh(`atc_floodlight_post_${tag}`, postGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.30 * S, embed: 0.04 * S });
            animGroup.add(post);

            const head = makeMesh(`atc_floodlight_head_${tag}`, headGeo, matSteel);
            head.position.set(post.position.x, post.position.y + 0.62 * S, post.position.z);
            head.lookAt(0, podiumTopY + 3.0 * S, 0);
            animGroup.add(head);

            const lens = makeMesh(`atc_floodlight_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.64 * S, post.position.z);
            animGroup.add(lens);
        }
        postGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.baseD * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [mastX, roofTopY + L.mastH + 0.42 * S, mastZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, roofTopY + 0.05 * S, 2.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, curb, podium], { name: 'col_atc_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, annex], { name: 'col_atc_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([subCabSkirt, cabGlass, roofCap], { name: 'col_atc_cab', type: 'box', parentNode: animGroup, layer: 'architecture' });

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