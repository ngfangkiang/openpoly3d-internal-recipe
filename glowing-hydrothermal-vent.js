// Asset: glowing_hydrothermal_vent | Pack: underwater | OpenPoly3D V1.0 Recipe
// Sculpted abyssal hydrothermal chimney cluster with glowing magma throat, sintered flanges, tube worms & thermal plume.

export const meta = {
    id: 'glowing_hydrothermal_vent',
    name: 'Glowing Hydrothermal Vent',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ambient_glow', 'bioluminescent_plume', 'vfx_emitter', 'equippable_sockets'],
    sceneTags: ['hydrothermal_vent', 'underwater', 'abyssal', 'deep_sea', 'geothermal', 'bioluminescent', 'volcanic', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_magma', options: ['abyssal_magma', 'biolum_cyan', 'sulfur_toxic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chimneyHeight: { type: 'number', group: 'proportion', default: 2.35, min: 1.75, max: 3.05, step: 0.2 },
        hasTubeWorms: { type: 'boolean', group: 'structure', default: true },
        hasPlumeAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Magma Vent', values: { colorway: 'abyssal_magma', accentColor: '', chimneyHeight: 2.35, hasTubeWorms: true, hasPlumeAndCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sulfur Fumarole', values: { colorway: 'sulfur_toxic', accentColor: '', chimneyHeight: 1.75, hasTubeWorms: false, hasPlumeAndCrystals: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Titan Black Smoker', values: { colorway: 'abyssal_magma', accentColor: '#FF6A1A', chimneyHeight: 3.05, hasTubeWorms: true, hasPlumeAndCrystals: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Abyss', values: { colorway: 'biolum_cyan', accentColor: '#00E5FF', chimneyHeight: 2.55, hasTubeWorms: true, hasPlumeAndCrystals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dormant Worm Reef', values: { colorway: 'biolum_cyan', accentColor: '', chimneyHeight: 2.15, hasTubeWorms: true, hasPlumeAndCrystals: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_angler_fish', 'bioluminescent_coral_arch', 'deep_sea_submersible_pod', 'sunken_basalt_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeVolumetricShellPair,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_magma', 'biolum_cyan', 'sulfur_toxic'], 'abyssal_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chimneyHeight = clamp(options.chimneyHeight, 1.75, 3.05, 2.35);
    const hasTubeWorms = options.hasTubeWorms !== undefined ? Boolean(options.hasTubeWorms) : true;
    const hasPlumeAndCrystals = options.hasPlumeAndCrystals !== undefined ? Boolean(options.hasPlumeAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chimneyHeight, hasTubeWorms, hasPlumeAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_magma: {
            seabed: '#2A323D', basalt: '#393E48', crust: '#7A5E48',
            wormTube: '#E6DEC8', wormPlume: '#D9414E',
            crystal: '#FF7D3B', glow: '#FF8A24', halo: '#FFAE52'
        },
        biolum_cyan: {
            seabed: '#22303C', basalt: '#323E4C', crust: '#4B6B76',
            wormTube: '#DDE9E8', wormPlume: '#FF5C8A',
            crystal: '#48E5FF', glow: '#00E5FF', halo: '#7CF0FF'
        },
        sulfur_toxic: {
            seabed: '#2F332B', basalt: '#3F4238', crust: '#9A8B3C',
            wormTube: '#EBE4C9', wormPlume: '#E07A2F',
            crystal: '#B7F03C', glow: '#C8FF2E', halo: '#DFFFA0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.42 * S,
        plinthH: 0.22 * S,
        rCollar: 1.18 * S,
        collarH: 0.16 * S,
        mainH: chimneyHeight * S,
        rMainBase: 0.56 * S,
        rMainMid: 0.36 * S,
        rMainTop: 0.24 * S,
        rMainMouth: 0.17 * S,
        sideLH: chimneyHeight * 0.62 * S,
        rSideLBase: 0.34 * S,
        rSideLTop: 0.16 * S,
        sideLX: 0.56 * S,
        sideLZ: -0.26 * S,
        sideRH: chimneyHeight * 0.42 * S,
        rSideRBase: 0.27 * S,
        rSideRTop: 0.13 * S,
        sideRX: -0.52 * S,
        sideRZ: 0.28 * S,
        hasTubeWorms,
        hasPlumeAndCrystals
    });

    const mainBaseY = L.plinthH + L.collarH * 0.45;
    const mainTopY = mainBaseY + L.mainH;
    const mainMouthY = mainTopY - 0.15 * S;

    const matSeabed = makeMat('mat_vent_seabed', 'primary_surface', {
        color: pal.seabed, roughness: 0.92, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBasalt = makeMat('mat_vent_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCrust = makeMat('mat_vent_crust', 'secondary_trim', {
        color: pal.crust, roughness: 0.78, metalness: 0.08,
        microKind: 'stone'
    });
    const matWormTube = makeMat('mat_vent_worm_tube', 'organic_skin', {
        color: pal.wormTube, roughness: 0.54, metalness: 0.02,
        microKind: 'horn_bone'
    });
    const matWormPlume = makeMat('mat_vent_worm_plume', 'cloth_accent', {
        color: pal.wormPlume, roughness: 0.40, metalness: 0.04
    });
    const matCrystal = makeMat('mat_vent_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.12,
        transparent: true, opacity: 0.84, depthWrite: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });
    const matGlow = makeMat('mat_vent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matPlumeCore = makeMat('mat_vent_plume_core', 'emissive_core', {
        color: pal.halo, roughness: 0.28, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matPlumeHalo = makeMat('mat_vent_plume_halo', 'glass_clear', {
        color: pal.halo, roughness: 0.34, metalness: 0.0,
        transparent: true, opacity: 0.26, depthWrite: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.18] });
    registerMaterialEffect(matPlumeCore, { pulseHz: 0.85, pulseAmpRange: [0.72, 1.12] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_seabed) matByName.mat_vent_seabed.color.set(p.seabed);
        if (matByName.mat_vent_basalt) matByName.mat_vent_basalt.color.set(p.basalt);
        if (matByName.mat_vent_crust) matByName.mat_vent_crust.color.set(p.crust);
        if (matByName.mat_vent_worm_tube) matByName.mat_vent_worm_tube.color.set(p.wormTube);
        if (matByName.mat_vent_worm_plume) matByName.mat_vent_worm_plume.color.set(p.wormPlume);
        if (matByName.mat_vent_crystal) {
            matByName.mat_vent_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_vent_crystal, g, 0.18);
            setNightEmissive(matByName.mat_vent_crystal, g, 0.75);
        }
        if (matByName.mat_vent_glow) {
            matByName.mat_vent_glow.color.set(g);
            setDayEmissive(matByName.mat_vent_glow, g, 0.85);
            setNightEmissive(matByName.mat_vent_glow, g, 1.75);
        }
        if (matByName.mat_vent_plume_core) {
            matByName.mat_vent_plume_core.color.set(p.halo);
            setDayEmissive(matByName.mat_vent_plume_core, g, 0.45);
            setNightEmissive(matByName.mat_vent_plume_core, g, 1.15);
        }
        if (matByName.mat_vent_plume_halo) {
            matByName.mat_vent_plume_halo.color.set(p.halo);
            setDayEmissive(matByName.mat_vent_plume_halo, g, 0.20);
            setNightEmissive(matByName.mat_vent_plume_halo, g, 0.55);
        }
    });

    // --- 1. Grounded Seabed Plinth & Porous Basalt Mound ---
    const plinthSeg = lodSeg(18, 12);
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.94, L.plinthH * 0.82],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH]
    ], plinthSeg, [1.06, 1.0, 0.94]);
    const plinthMesh = markNamedPart(makeMesh('vent_seabed_plinth', plinthGeo, matSeabed));
    animGroup.add(plinthMesh);

    const collarGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rCollar, L.plinthH - 0.02 * S],
        [L.rCollar * 0.96, L.plinthH + L.collarH * 0.48],
        [L.rCollar * 0.82, L.plinthH + L.collarH],
        [0, L.plinthH + L.collarH]
    ], lodSeg(16, 10), [0.95, 1.0, 1.04]);
    const collarMesh = markNamedPart(makeMesh('vent_basalt_collar', collarGeo, matBasalt));
    animGroup.add(collarMesh);

    const moundGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, L.plinthH + 0.26 * S, 0], r: 0.62 * S },
        { op: 'add', pos: [0.46 * S, L.plinthH + 0.20 * S, -0.22 * S], r: 0.42 * S },
        { op: 'add', pos: [-0.44 * S, L.plinthH + 0.18 * S, 0.24 * S], r: 0.38 * S },
        { op: 'add', pos: [0.12 * S, L.plinthH + 0.16 * S, 0.46 * S], r: 0.34 * S },
        { op: 'add', pos: [-0.26 * S, L.plinthH + 0.18 * S, -0.42 * S], r: 0.36 * S },
        { op: 'sub', pos: [0.22 * S, L.plinthH + 0.38 * S, 0.36 * S], r: 0.18 * S },
        { op: 'sub', pos: [-0.34 * S, L.plinthH + 0.32 * S, -0.18 * S], r: 0.16 * S }
    ], { resolution: lodSeg(18, 12), blend: 0.18 * S, noiseAmp: 0.032 * S, noiseFreq: 2.6, seed: 41 })));
    const moundMesh = markNamedPart(makeMesh('vent_basalt_mound', moundGeo, matBasalt));
    animGroup.add(moundMesh);

    // --- 2. Primary & Asymmetric Secondary Hydrothermal Chimneys ---
    const evalMainChimneyR = (t) => {
        const taper = L.rMainBase * (1 - t) + L.rMainTop * t;
        const bulge = Math.sin(t * Math.PI * 3.0) * 0.032 * S;
        return taper + bulge;
    };

    const mainPairs = [[0, 0]];
    const mainSteps = 10;
    for (let i = 0; i <= mainSteps; i++) {
        const t = i / mainSteps;
        mainPairs.push([evalMainChimneyR(t), t * L.mainH]);
    }
    mainPairs.push(
        [L.rMainMouth, L.mainH - 0.015 * S],
        [L.rMainMouth * 0.72, L.mainH - 0.22 * S],
        [0, L.mainH - 0.25 * S]
    );
    const mainChimneyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(mainPairs, lodSeg(14, 10), [1.0, 1.0, 0.94])));
    const mainChimney = markNamedPart(makeMesh('vent_chimney_main', mainChimneyGeo, matBasalt));
    mainChimney.position.set(0, mainBaseY, 0);
    animGroup.add(mainChimney);

    const buildSideChimney = (name, h, rBase, rTop, pos, tilt) => {
        const rMouth = rTop * 0.68;
        const pairs = [
            [0, 0],
            [rBase, 0],
            [rBase * 0.88, h * 0.26],
            [rBase * 0.76, h * 0.54],
            [rTop * 1.18, h * 0.80],
            [rTop, h],
            [rMouth, h - 0.015 * S],
            [rMouth * 0.68, h - 0.14 * S],
            [0, h - 0.16 * S]
        ];
        const geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pairs, lodSeg(12, 8))));
        const m = markNamedPart(makeMesh(name, geo, matBasalt));
        m.position.set(pos[0], pos[1], pos[2]);
        m.rotation.set(tilt[0], tilt[1], tilt[2]);
        animGroup.add(m);
        return m;
    };

    const sideBaseY = L.plinthH + 0.06 * S;
    const sideChimneyL = buildSideChimney('vent_chimney_side_l', L.sideLH, L.rSideLBase, L.rSideLTop, [L.sideLX, sideBaseY, L.sideLZ], [-0.08, 0.35, -0.14]);
    const sideChimneyR = buildSideChimney('vent_chimney_side_r', L.sideRH, L.rSideRBase, L.rSideRTop, [L.sideRX, sideBaseY, L.sideRZ], [0.11, -0.42, 0.16]);

    // Flared basalt root buttresses anchoring the main chimney
    for (let b = 0; b < 3; b++) {
        const ang = (b * Math.PI * 2) / 3 + 0.42;
        const cs = Math.cos(ang), sn = Math.sin(ang);
        const pts = [
            [cs * (L.rMainBase * 1.38), L.plinthH + 0.04 * S, sn * (L.rMainBase * 1.38)],
            [cs * (L.rMainBase * 1.05), mainBaseY + L.mainH * 0.18, sn * (L.rMainBase * 1.05)],
            [cs * (L.rMainBase * 0.72), mainBaseY + L.mainH * 0.38, sn * (L.rMainBase * 0.72)]
        ];
        const buttressGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(pts, [0.16 * S, 0.12 * S, 0.055 * S], 6, 7)));
        animGroup.add(makeMesh(`vent_buttress_${b + 1}`, buttressGeo, matBasalt));
    }

    // --- 3. Sintered Mineral Flange Shelves (Iconic Black-Smoker Terraces) ---
    const flangeConfigs = [
        { t: 0.28, ang: 0.25, rScale: 1.48, h: 0.11 * S },
        { t: 0.48, ang: 2.35, rScale: 1.44, h: 0.10 * S },
        { t: 0.66, ang: -1.15, rScale: 1.38, h: 0.095 * S },
        { t: 0.82, ang: 1.05, rScale: 1.32, h: 0.085 * S },
        { t: 0.56, ang: 3.65, rScale: 1.36, h: 0.09 * S }
    ];
    flangeConfigs.forEach((fc, idx) => {
        const rHost = evalMainChimneyR(fc.t);
        const fy = mainBaseY + fc.t * L.mainH;
        const flangeGeo = makeSmoothBlob(rHost * 0.68, {
            wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.45, scaleY: 0.36, scaleZ: 1.12, seed: 70 + idx
        });
        const fm = makeMesh(`vent_mineral_flange_${idx + 1}`, flangeGeo, matCrust);
        const offsetR = rHost * 0.76;
        fm.position.set(Math.cos(fc.ang) * offsetR, fy, Math.sin(fc.ang) * offsetR);
        fm.rotation.set((rand() - 0.5) * 0.10, -fc.ang, (rand() - 0.5) * 0.10);
        animGroup.add(fm);
    });

    // --- 4. Core Pivot, Glowing Magma Throats & Localized Thermal Veins ---
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, mainMouthY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.8 }
    });
    markNamedPart(corePivot);

    const mainCoreGeo = makeSmoothBlob(L.rMainMouth * 0.92, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0, seed: 11 });
    const mainCore = markNamedPart(makeMesh('vent_core_main', mainCoreGeo, matGlow, false));
    corePivot.add(mainCore);

    const sideLCoreGeo = makeSmoothBlob(L.rSideLTop * 0.66, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.65, seed: 12 });
    const sideLCore = makeMesh('vent_core_side_l', sideLCoreGeo, matGlow, false);
    sideLCore.position.set(0, L.sideLH - 0.09 * S, 0);
    sideChimneyL.add(sideLCore);

    const sideRCoreGeo = makeSmoothBlob(L.rSideRTop * 0.68, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.65, seed: 13 });
    const sideRCore = makeMesh('vent_core_side_r', sideRCoreGeo, matGlow, false);
    sideRCore.position.set(0, L.sideRH - 0.08 * S, 0);
    sideChimneyR.add(sideRCore);

    // Localized glowing magma fissures hugging the outer chimney surface
    const veinConfigs = [
        { startAng: 0.55, sweep: 0.65, t0: 0.16, t1: 0.92, rTube: 0.024 * S },
        { startAng: 2.75, sweep: -0.55, t0: 0.24, t1: 0.88, rTube: 0.020 * S },
        { startAng: -1.35, sweep: 0.48, t0: 0.32, t1: 0.90, rTube: 0.019 * S }
    ];
    veinConfigs.forEach((vc, idx) => {
        const pts = [];
        const samples = 7;
        for (let k = 0; k <= samples; k++) {
            const u = k / samples;
            const t = vc.t0 + (vc.t1 - vc.t0) * u;
            const ang = vc.startAng + vc.sweep * u + Math.sin(u * Math.PI * 2) * 0.09;
            const rSurf = evalMainChimneyR(t) + vc.rTube * 0.42;
            pts.push([Math.cos(ang) * rSurf, mainBaseY + t * L.mainH, Math.sin(ang) * rSurf * 0.95]);
        }
        const veinGeo = makeTaperedTube(pts, [vc.rTube * 0.65, vc.rTube, vc.rTube * 0.55], 10, 6);
        animGroup.add(makeMesh(`vent_glow_vein_${idx + 1}`, veinGeo, matGlow, false));
    });

    // --- 5. Chiseled Basalt Boulders Around Plinth (4-View Grounding) ---
    const boulderSpecs = [
        { x: 0.86 * S, z: 0.54 * S, r: 0.24 * S, sx: 1.25, sy: 0.72, sz: 1.05, ry: 0.4 },
        { x: -0.82 * S, z: -0.52 * S, r: 0.26 * S, sx: 1.18, sy: 0.78, sz: 0.96, ry: -0.8 },
        { x: 0.24 * S, z: -0.88 * S, r: 0.22 * S, sx: 1.32, sy: 0.68, sz: 0.92, ry: 1.2 },
        { x: -0.18 * S, z: 0.86 * S, r: 0.20 * S, sx: 1.15, sy: 0.64, sz: 1.18, ry: -0.3 },
        { x: 0.98 * S, z: -0.12 * S, r: 0.18 * S, sx: 1.08, sy: 0.75, sz: 1.12, ry: 0.9 }
    ];
    boulderSpecs.forEach((bs, idx) => {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bs.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: bs.sx, scaleY: bs.sy, scaleZ: bs.sz, seed: 90 + idx
        })));
        const bm = makeMesh(`vent_boulder_${idx + 1}`, bGeo, idx % 2 === 0 ? matBasalt : matCrust);
        bm.position.set(bs.x, L.plinthH + bs.r * bs.sy * 0.42, bs.z);
        bm.rotation.set((rand() - 0.5) * 0.12, bs.ry, (rand() - 0.5) * 0.12);
        animGroup.add(bm);
    });

    // --- 6. Giant Deep-Sea Tube Worm Colonies (Structure Toggle) ---
    if (L.hasTubeWorms) {
        const wormSpecs = [
            // Front-right colony (hero front_34 accent)
            { base: [0.36 * S, L.plinthH + 0.16 * S, 0.62 * S], tip: [0.58 * S, L.plinthH + 0.76 * S, 0.84 * S], r: 0.044 * S },
            { base: [0.46 * S, L.plinthH + 0.14 * S, 0.54 * S], tip: [0.74 * S, L.plinthH + 0.64 * S, 0.70 * S], r: 0.038 * S },
            { base: [0.28 * S, L.plinthH + 0.16 * S, 0.68 * S], tip: [0.38 * S, L.plinthH + 0.56 * S, 0.92 * S], r: 0.035 * S },
            // Back-left colony (back_34 & top_down silhouette balance)
            { base: [-0.42 * S, L.plinthH + 0.15 * S, -0.58 * S], tip: [-0.66 * S, L.plinthH + 0.72 * S, -0.78 * S], r: 0.042 * S },
            { base: [-0.52 * S, L.plinthH + 0.14 * S, -0.46 * S], tip: [-0.78 * S, L.plinthH + 0.58 * S, -0.60 * S], r: 0.036 * S },
            { base: [-0.30 * S, L.plinthH + 0.16 * S, -0.64 * S], tip: [-0.42 * S, L.plinthH + 0.52 * S, -0.86 * S], r: 0.033 * S }
        ];
        wormSpecs.forEach((ws, idx) => {
            const mid = [
                (ws.base[0] + ws.tip[0]) * 0.5 + (idx % 2 === 0 ? 0.04 * S : -0.04 * S),
                (ws.base[1] + ws.tip[1]) * 0.5 + 0.06 * S,
                (ws.base[2] + ws.tip[2]) * 0.5
            ];
            const tubeGeo = makeTaperedTube([ws.base, mid, ws.tip], [ws.r * 0.82, ws.r, ws.r * 0.92], 8, 7);
            const tubeMesh = makeMesh(`vent_tubeworm_stalk_${idx + 1}`, tubeGeo, matWormTube);
            if (idx === 0) markNamedPart(tubeMesh);
            animGroup.add(tubeMesh);

            const dir = new THREE.Vector3(ws.tip[0] - mid[0], ws.tip[1] - mid[1], ws.tip[2] - mid[2]).normalize();
            const plumeGeo = makeSmoothBlob(ws.r * 1.48, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.0, scaleY: 1.42, scaleZ: 1.0, seed: 130 + idx });
            const plumeMesh = makeMesh(`vent_tubeworm_plume_${idx + 1}`, plumeGeo, matWormPlume);
            plumeMesh.position.set(
                ws.tip[0] + dir.x * ws.r * 0.85,
                ws.tip[1] + dir.y * ws.r * 0.85,
                ws.tip[2] + dir.z * ws.r * 0.85
            );
            plumeMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
            animGroup.add(plumeMesh);
        });
    }

    // --- 7. Glowing Mineral Crystals & Rising Thermal Plume (Structure Toggle) ---
    if (L.hasPlumeAndCrystals) {
        const crystalSpecs = [
            { x: -0.64 * S, y: L.plinthH + 0.14 * S, z: -0.14 * S, h: 0.44 * S, r: 0.085 * S, rx: -0.18, rz: 0.28 },
            { x: -0.54 * S, y: L.plinthH + 0.14 * S, z: -0.26 * S, h: 0.30 * S, r: 0.065 * S, rx: -0.32, rz: 0.16 },
            { x: 0.68 * S, y: L.plinthH + 0.14 * S, z: 0.24 * S, h: 0.38 * S, r: 0.075 * S, rx: 0.20, rz: -0.26 },
            { x: 0.56 * S, y: L.plinthH + 0.14 * S, z: 0.34 * S, h: 0.26 * S, r: 0.058 * S, rx: 0.28, rz: -0.14 },
            { x: 0.18 * S, y: L.plinthH + 0.18 * S, z: -0.64 * S, h: 0.34 * S, r: 0.068 * S, rx: -0.26, rz: -0.10 },
            { x: -0.26 * S, y: L.plinthH + 0.16 * S, z: 0.56 * S, h: 0.28 * S, r: 0.060 * S, rx: 0.24, rz: 0.18 }
        ];
        crystalSpecs.forEach((cs, idx) => {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0],
                [cs.r * 0.92, 0],
                [cs.r, cs.h * 0.72],
                [0, cs.h]
            ], 6)));
            const cm = makeMesh(`vent_crystal_${idx + 1}`, cGeo, matCrystal, false);
            cm.position.set(cs.x, cs.y, cs.z);
            cm.rotation.set(cs.rx, idx * 0.7, cs.rz);
            if (idx === 0) markNamedPart(cm);
            animGroup.add(cm);
        });

        // Stylized volumetric thermal vapor puffs above main chimney mouth
        const plumeConfigs = [
            { pos: [0.02 * S, 0.36 * S, -0.02 * S], r: 0.20 * S, scale: [1.05, 1.15, 0.98], seed: 201 },
            { pos: [-0.06 * S, 0.74 * S, 0.04 * S], r: 0.27 * S, scale: [1.18, 1.05, 1.12], seed: 202 }
        ];
        plumeConfigs.forEach((pc, idx) => {
            const pGeo = makeSmoothBlob(pc.r, {
                wSeg: 10, hSeg: 8, amp: 0.14,
                scaleX: pc.scale[0], scaleY: pc.scale[1], scaleZ: pc.scale[2], seed: pc.seed
            });
            const pair = makeVolumetricShellPair(`vent_plume_puff_${idx + 1}`, pGeo, matPlumeCore, matPlumeHalo, { coreScale: 0.68 });
            pair.group.position.set(pc.pos[0], pc.pos[1], pc.pos[2]);
            pair.coreMesh.userData.allowFloat = true;
            pair.haloMesh.userData.allowFloat = true;
            if (idx === 0) markNamedPart(pair.group);
            corePivot.add(pair.group);
        });

        // Rising bioluminescent thermal bubbles
        const bubbleSpecs = [
            { pos: [0.16 * S, 0.24 * S, 0.12 * S], r: 0.048 * S },
            { pos: [-0.18 * S, 0.52 * S, -0.10 * S], r: 0.056 * S },
            { pos: [0.10 * S, 0.92 * S, -0.14 * S], r: 0.042 * S },
            { pos: [-0.08 * S, 1.08 * S, 0.14 * S], r: 0.036 * S }
        ];
        bubbleSpecs.forEach((bs, idx) => {
            const bGeo = makeSmoothBlob(bs.r, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 220 + idx });
            const bm = makeMesh(`vent_thermal_bubble_${idx + 1}`, bGeo, matGlow, false);
            bm.position.set(bs.pos[0], bs.pos[1], bs.pos[2]);
            bm.userData.allowFloat = true;
            corePivot.add(bm);
        });
    }

    // --- 8. Standard Diorama Sockets & Analytical Colliders ---
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.5, L.rPlinth + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_emitter', animGroup, [0, mainTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status', 'vfx_thruster'] });

    addAutoCollider([plinthMesh, collarMesh, moundMesh], { name: 'col_vent_seabed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_vent_chimney_main',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, mainBaseY + L.mainH * 0.5, 0],
        radius: L.rMainMid * 1.08,
        height: L.mainH,
        axis: 'y',
        layer: 'terrain'
    });
    addCollider({
        name: 'col_vent_chimney_side_l',
        type: 'capsule',
        parentNode: animGroup,
        center: [L.sideLX, sideBaseY + L.sideLH * 0.5, L.sideLZ],
        radius: L.rSideLBase * 0.85,
        height: L.sideLH,
        axis: 'y',
        layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}