// Asset: magical_nexus_spire | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'magical_nexus_spire',
    name: 'Magical Nexus Spire',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'arcane_beacon', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['spire', 'nexus', 'magic', 'arcane', 'elven', 'fantasy', 'tower', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonstone_aether', options: ['moonstone_aether', 'obsidian_amethyst', 'sunlit_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasArcaneRings: { type: 'boolean', group: 'structure', default: true },
        hasRunicBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moonstone Aether Spire',
            values: { colorway: 'moonstone_aether', accentColor: '', spireHeight: 1.0, hasArcaneRings: true, hasRunicBraziers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Waystone Tower',
            values: { colorway: 'sunlit_emerald', accentColor: '', spireHeight: 0.85, hasArcaneRings: false, hasRunicBraziers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Astral Nexus',
            values: { colorway: 'moonstone_aether', accentColor: '', spireHeight: 1.2, hasArcaneRings: true, hasRunicBraziers: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Amethyst Beacon',
            values: { colorway: 'obsidian_amethyst', accentColor: '#FF3B6B', spireHeight: 1.05, hasArcaneRings: true, hasRunicBraziers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emerald Astrolabe Spire',
            values: { colorway: 'sunlit_emerald', accentColor: '#00E5FF', spireHeight: 1.1, hasArcaneRings: true, hasRunicBraziers: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['elven_waystone_arch', 'arcane_crystal_pylon', 'moonwell_sanctum_fountain', 'elven_starlight_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonstone_aether', 'obsidian_amethyst', 'sunlit_emerald'], 'moonstone_aether');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 0.85, 1.2, 1.0);
    const hasArcaneRings = options.hasArcaneRings !== undefined ? Boolean(options.hasArcaneRings) : true;
    const hasRunicBraziers = options.hasRunicBraziers !== undefined ? Boolean(options.hasRunicBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, hasArcaneRings, hasRunicBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonstone_aether: { stone: '#E6EBF2', darkStone: '#485266', trim: '#D4A24C', enamel: '#2E5E8A', moss: '#3B8C5A', glass: '#8FD3F4', glow: '#00E5FF' },
        obsidian_amethyst: { stone: '#3A3E4E', darkStone: '#232632', trim: '#B8C4D0', enamel: '#61387E', moss: '#2E6F54', glass: '#D2A6FF', glow: '#FF3B6B' },
        sunlit_emerald: { stone: '#ECE4D3', darkStone: '#58645C', trim: '#D4A24C', enamel: '#2E6F40', moss: '#56A846', glass: '#A2F5D6', glow: '#38F5A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.moonstone_aether;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 5.2 * S,
        plinthH: 0.36 * S,
        daisH: 0.44 * S,
        rDaisBot: 2.38 * S,
        rDaisTop: 2.12 * S,
        drumH: 2.25 * S,
        rDrumBot: 1.56 * S,
        rDrumTop: 1.20 * S,
        shaftH: 4.55 * S * spireHeight,
        rShaftBot: 1.02 * S,
        rShaftTop: 0.52 * S,
        crownH: 1.48 * S,
        rCrystal: 0.42 * S,
        crystalH: 1.38 * S,
        rRingOuter: 1.58 * S,
        rRingInner: 1.12 * S
    });

    const matStone = makeMat('mat_nexus_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_nexus_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_nexus_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEnamel = makeMat('mat_nexus_enamel', 'secondary_trim', {
        color: pal.enamel, roughness: 0.42, metalness: 0.08
    });
    const matMoss = makeMat('mat_nexus_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matGlass = makeMat('mat_nexus_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_nexus_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.72 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.72,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonstone_aether;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nexus_stone) matByName.mat_nexus_stone.color.set(p.stone);
        if (matByName.mat_nexus_dark_stone) matByName.mat_nexus_dark_stone.color.set(p.darkStone);
        if (matByName.mat_nexus_trim) matByName.mat_nexus_trim.color.set(p.trim);
        if (matByName.mat_nexus_enamel) matByName.mat_nexus_enamel.color.set(p.enamel);
        if (matByName.mat_nexus_moss) matByName.mat_nexus_moss.color.set(p.moss);
        if (matByName.mat_nexus_glass) matByName.mat_nexus_glass.color.set(p.glass);
        if (matByName.mat_nexus_core_glow) {
            matByName.mat_nexus_core_glow.color.set(g);
            setDayEmissive(matByName.mat_nexus_core_glow, g, 0.42);
            setNightEmissive(matByName.mat_nexus_core_glow, g, 1.72);
        }
    });

    // ---- 1. Stepped Plinth & Octagonal Dais ----
    const plinth = markNamedPart(makeMesh('nexus_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.12 * S, 2, 2.35), matDarkStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const daisBaseY = L.plinthH - 0.015 * S;
    const daisGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDaisBot, 0], [L.rDaisBot, L.daisH * 0.58], [L.rDaisTop, L.daisH], [0, L.daisH]
    ], 8));
    daisGeo.rotateY(Math.PI / 8);
    const dais = markNamedPart(makeMesh('nexus_plinth_dais', daisGeo, matStone));
    dais.position.set(0, daisBaseY, 0);
    animGroup.add(dais);
    daisGeo.dispose();

    const daisCollarGeo = makeLatheProfile([
        [0, 0], [L.rDaisTop + 0.06 * S, 0], [L.rDaisTop + 0.04 * S, 0.10 * S], [L.rDaisTop - 0.18 * S, 0.12 * S], [0, 0.12 * S]
    ], 8);
    daisCollarGeo.rotateY(Math.PI / 8);
    const daisCollar = makeMesh('nexus_dais_trim_collar', daisCollarGeo, matTrim);
    daisCollar.position.set(0, daisBaseY + L.daisH - 0.05 * S, 0);
    animGroup.add(daisCollar);
    daisCollarGeo.dispose();

    const step1 = makeMesh('nexus_entry_step_low', makeRoundedBox(1.88 * S, 0.22 * S, 0.62 * S, 0.04 * S, 2, 2.4), matStone);
    step1.position.set(0, L.plinthH + 0.10 * S, L.rDaisBot * 0.92 + 0.14 * S);
    const step2 = makeMesh('nexus_entry_step_high', makeRoundedBox(1.56 * S, 0.22 * S, 0.44 * S, 0.04 * S, 2, 2.4), matStone);
    step2.position.set(0, L.plinthH + 0.30 * S, L.rDaisTop * 0.88 + 0.06 * S);
    animGroup.add(step1, step2);

    // ---- 2. Sanctum Drum, Recessed Portal & Flying Buttresses ----
    const drumBaseY = daisBaseY + L.daisH - 0.02 * S;
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDrumBot + 0.08 * S, 0],
        [L.rDrumBot + 0.04 * S, 0.28 * S],
        [L.rDrumBot, 0.34 * S],
        [L.rDrumTop + 0.06 * S, L.drumH - 0.28 * S],
        [L.rDrumTop + 0.14 * S, L.drumH - 0.12 * S],
        [L.rDrumTop, L.drumH],
        [0, L.drumH]
    ], 8));
    drumGeo.rotateY(Math.PI / 8);
    const drum = markNamedPart(makeMesh('nexus_sanctum_drum', drumGeo, matStone));
    drum.position.set(0, drumBaseY, 0);
    animGroup.add(drum);
    drumGeo.dispose();

    const drumCorniceGeo = makeLatheProfile([
        [0, 0], [L.rDrumTop + 0.22 * S, 0], [L.rDrumTop + 0.26 * S, 0.16 * S], [L.rDrumTop + 0.10 * S, 0.26 * S], [0, 0.26 * S]
    ], 8);
    drumCorniceGeo.rotateY(Math.PI / 8);
    const drumCornice = makeMesh('nexus_sanctum_cornice', drumCorniceGeo, matEnamel);
    drumCornice.position.set(0, drumBaseY + L.drumH - 0.14 * S, 0);
    animGroup.add(drumCornice);
    drumCorniceGeo.dispose();

    const portal = markNamedPart(makeMesh(
        'nexus_entry_portal',
        makeRecessedPanel(1.26 * S, 1.72 * S, 0.44 * S, 0.16 * S, 0.26 * S, 0.035 * S),
        matDarkStone
    ));
    portal.position.set(0, drumBaseY + 0.88 * S, L.rDrumBot * 0.94 + 0.06 * S);
    animGroup.add(portal);

    const portalCore = makeMesh('nexus_portal_runegate', makeRoundedBox(0.86 * S, 1.32 * S, 0.06 * S, 0.02 * S, 1, 2.5), matGlow, false);
    portalCore.position.set(0, drumBaseY + 0.88 * S, L.rDrumBot * 0.94 + 0.06 * S - 0.06 * S);
    animGroup.add(portalCore);

    const portalArch = makeMesh('nexus_portal_arch_cap', makeRoundedBox(1.48 * S, 0.22 * S, 0.56 * S, 0.05 * S, 2, 2.4), matTrim);
    portalArch.position.set(0, drumBaseY + 1.82 * S, L.rDrumBot * 0.94 + 0.08 * S);
    animGroup.add(portalArch);

    const matFiligree = makeCanvasDecal('mat_nexus_elven_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.darkStone, primaryColor: pal.trim, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('nexus_portal_crest_decal', portalArch, matFiligree, [0.42 * S, 0.42 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const rearTablet = makeMesh('nexus_rear_rune_tablet', makeRoundedBox(1.12 * S, 1.36 * S, 0.26 * S, 0.04 * S, 2, 2.45), matDarkStone);
    rearTablet.position.set(0, drumBaseY + 1.02 * S, -(L.rDrumBot * 0.90 + 0.02 * S));
    animGroup.add(rearTablet);
    mountSurfaceDecal('nexus_rear_medallion_decal', rearTablet, matFiligree, [0.84 * S, 0.84 * S], {
        face: '-z', shape: 'circle', offsetUV: [0, 0.04 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const buttressPts = [
        [0, 0], [0.76 * S, 0], [0.68 * S, 0.34 * S],
        [0.44 * S, 1.25 * S], [0.22 * S, 2.15 * S], [0, 2.28 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.26 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.03 * S }));
    const claspGeo = makeRoundedBox(0.34 * S, 0.18 * S, 0.36 * S, 0.03 * S, 1, 2.5);
    for (let bi = 0; bi < 4; bi++) {
        const ang = Math.PI * 0.25 + bi * Math.PI * 0.5;
        const bGroup = makeOffsetGroup(animGroup, `nexus_buttress_grp_${bi + 1}`, { rot: [0, ang, 0] });
        const bMesh = makeMesh(`nexus_flying_buttress_${bi + 1}`, buttressGeo, matDarkStone);
        bMesh.position.set(0, drumBaseY - 0.03 * S, L.rDrumTop * 0.96);
        const clasp = makeMesh(`nexus_buttress_clasp_${bi + 1}`, claspGeo, matTrim);
        clasp.position.set(0, drumBaseY + 1.26 * S, L.rDrumTop * 0.96 + 0.34 * S);
        bGroup.add(bMesh, clasp);
    }
    buttressGeo.dispose();
    claspGeo.dispose();

    // ---- 3. Tapered Spire Shaft, Helical Filigree & Mana Conduits ----
    const shaftBaseY = drumBaseY + L.drumH - 0.04 * S;
    const evalShaftR = (y, t) => {
        const u = clamp(t, 0, 1, 0);
        const curve = Math.pow(1 - u, 1.22);
        return L.rShaftTop + (L.rShaftBot - L.rShaftTop) * curve;
    };
    const shaftProfile = [[0, 0]];
    const shaftSegs = 12;
    for (let i = 0; i <= shaftSegs; i++) {
        const t = i / shaftSegs;
        shaftProfile.push([evalShaftR(shaftBaseY + t * L.shaftH, t), t * L.shaftH]);
    }
    shaftProfile.push([0, L.shaftH]);
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(shaftProfile, 8));
    shaftGeo.rotateY(Math.PI / 8);
    const shaft = markNamedPart(makeMesh('nexus_spire_shaft', shaftGeo, matStone));
    shaft.position.set(0, shaftBaseY, 0);
    animGroup.add(shaft);
    shaftGeo.dispose();

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => evalShaftR(y, t) + 0.05 * S,
        shaftBaseY + 0.32 * S,
        shaftBaseY + L.shaftH - 0.32 * S,
        { turns: 1.5, samples: 32, thickness: 0.08 * S, width: 0.22 * S, embed: 0.015 * S }
    );
    animGroup.add(markNamedPart(makeMesh('nexus_helical_filigree', ribbonGeo, matTrim)));
    ribbonGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
        const t = 0.24 + ci * 0.32;
        const rCol = evalShaftR(shaftBaseY + L.shaftH * t, t) + 0.10 * S;
        const colGeo = makeLatheProfile([
            [0, 0], [rCol, 0], [rCol + 0.04 * S, 0.09 * S], [rCol - 0.03 * S, 0.18 * S], [0, 0.18 * S]
        ], 8);
        colGeo.rotateY(Math.PI / 8);
        const colMesh = makeMesh(`nexus_shaft_collar_${ci + 1}`, colGeo, ci === 1 ? matEnamel : matTrim);
        colMesh.position.set(0, shaftBaseY + L.shaftH * t - 0.09 * S, 0);
        animGroup.add(colMesh);
        colGeo.dispose();
    }

    const slitHousingGeo = makeRoundedBox(0.24 * S, L.shaftH * 0.72, 0.16 * S, 0.03 * S, 1, 2.5, 0.74);
    const slitGlowGeo = makeRoundedBox(0.10 * S, L.shaftH * 0.62, 0.08 * S, 0.02 * S, 1, 2.5, 0.78);
    const midShaftR = evalShaftR(shaftBaseY + L.shaftH * 0.48, 0.48);
    const shaftTilt = Math.atan2(L.rShaftBot - L.rShaftTop, L.shaftH);
    for (let si = 0; si < 4; si++) {
        const ang = si * Math.PI * 0.5;
        const sGrp = makeOffsetGroup(animGroup, `nexus_mana_channel_grp_${si + 1}`, { rot: [0, ang, 0] });
        const housing = makeMesh(`nexus_mana_housing_${si + 1}`, slitHousingGeo, matDarkStone);
        housing.position.set(0, shaftBaseY + L.shaftH * 0.48, midShaftR - 0.01 * S);
        housing.rotation.x = -shaftTilt;
        const slit = makeMesh(`nexus_mana_slit_${si + 1}`, slitGlowGeo, matGlow, false);
        slit.position.set(0, shaftBaseY + L.shaftH * 0.48, midShaftR + 0.055 * S);
        slit.rotation.x = -shaftTilt;
        sGrp.add(housing, slit);
    }
    slitHousingGeo.dispose();
    slitGlowGeo.dispose();

    // ---- 4. Crown Cradle & Levitating Nexus Crystal (core_pivot) ----
    const crownBaseY = shaftBaseY + L.shaftH - 0.04 * S;
    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaftTop + 0.16 * S, 0], [L.rShaftTop + 0.34 * S, 0.32 * S], [L.rShaftTop + 0.12 * S, 0.44 * S], [0, 0.44 * S]
    ], 8));
    crownCapGeo.rotateY(Math.PI / 8);
    const crownCap = markNamedPart(makeMesh('nexus_crown_cup', crownCapGeo, matEnamel));
    crownCap.position.set(0, crownBaseY, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const prongCurve = [
        [0, 0, L.rShaftTop * 0.82],
        [0, 0.48 * S, L.rShaftTop * 1.38],
        [0, 1.15 * S, L.rShaftTop * 1.48],
        [0, L.crownH + 0.22 * S, L.rShaftTop * 0.96]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongCurve, [0.14 * S, 0.12 * S, 0.09 * S, 0.035 * S], 14, 6, { profile: 'd_trim' }));
    for (let pi = 0; pi < 4; pi++) {
        const pGrp = makeOffsetGroup(animGroup, `nexus_crown_prong_grp_${pi + 1}`, { rot: [0, Math.PI * 0.25 + pi * Math.PI * 0.5, 0] });
        const prong = makeMesh(`nexus_crown_prong_${pi + 1}`, prongGeo, matTrim);
        prong.position.set(0, crownBaseY + 0.18 * S, 0);
        pGrp.add(prong);
    }
    prongGeo.dispose();

    const crystalY = crownBaseY + L.crownH * 0.86;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, crystalY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.08 * S, bobHz: 0.65 }
    });

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.crystalH * 0.52],
        [L.rCrystal * 0.72, -L.crystalH * 0.14],
        [L.rCrystal, L.crystalH * 0.06],
        [L.rCrystal * 0.64, L.crystalH * 0.36],
        [0, L.crystalH * 0.62]
    ], 6)));
    const crystalCore = markNamedPart(makeMesh('nexus_crystal_core', crystalGeo, matGlow, false));
    crystalCore.userData.allowFloat = true;
    corePivot.add(crystalCore);

    const crystalShell = makeMesh('nexus_crystal_shell', crystalGeo, matGlass, false);
    crystalShell.scale.set(1.24, 1.14, 1.24);
    crystalShell.userData.allowFloat = true;
    corePivot.add(crystalShell);
    crystalGeo.dispose();

    // ---- 5. Orbiting Arcane Astrolabe Rings (hasArcaneRings) ----
    if (hasArcaneRings) {
        const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', animGroup, [0, crystalY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 9, spinAxis: 'y' }
        });
        const outerOff = makeOffsetGroup(ringOuterPivot, 'ring_outer_tilt_offset', { rot: [0.42, 0, 0.18] });
        const outerPts = [];
        const ringSegs = 28;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            outerPts.push([Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter]);
        }
        const outerRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(outerPts, 0.055 * S, 28, 6, { closed: true, profile: 'rect', aspect: 1.5 }));
        const outerRing = markNamedPart(makeMesh('nexus_astrolabe_ring_outer', outerRingGeo, matTrim));
        outerRing.userData.allowFloat = true;
        outerOff.add(outerRing);
        outerRingGeo.dispose();

        const pipGeo = new THREE.SphereGeometry(0.085 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const pip = makeMesh(`nexus_outer_ring_gem_${i + 1}`, pipGeo, matGlow, false);
            pip.position.set(Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter);
            pip.userData.allowFloat = true;
            outerOff.add(pip);
        }

        const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', animGroup, [0, crystalY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y' }
        });
        const innerOff = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', { rot: [-0.52, 0, -0.34] });
        const innerPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            innerPts.push([Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner]);
        }
        const innerRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(innerPts, 0.042 * S, 24, 6, { closed: true, profile: 'rect', aspect: 1.35 }));
        const innerRing = markNamedPart(makeMesh('nexus_astrolabe_ring_inner', innerRingGeo, matEnamel));
        innerRing.userData.allowFloat = true;
        innerOff.add(innerRing);
        innerRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = Math.PI * 0.25 + i * Math.PI * 0.5;
            const pip = makeMesh(`nexus_inner_ring_gem_${i + 1}`, pipGeo, matTrim);
            pip.position.set(Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner);
            pip.userData.allowFloat = true;
            innerOff.add(pip);
        }
        pipGeo.dispose();
    }

    // ---- 6. Hero Asymmetry: Side Conduit Shrine, Hanging Lantern & Moss Clusters ----
    const shrineX = L.plinthW * 0.34;
    const shrineZ = -0.35 * S;
    const shrinePed = markNamedPart(makeMesh('nexus_side_conduit_pedestal', makeRoundedBox(0.76 * S, 1.18 * S, 0.76 * S, 0.06 * S, 2, 2.4, 0.86), matDarkStone));
    shrinePed.position.set(shrineX, L.plinthH + 0.56 * S, shrineZ);
    const shrineOrb = makeMesh('nexus_side_conduit_orb', new THREE.SphereGeometry(0.24 * S, 10, 8), matGlow, false);
    shrineOrb.position.set(shrineX, L.plinthH + 1.32 * S, shrineZ);
    const shrineCradle = makeMesh('nexus_side_conduit_cradle', makeRoundedBox(0.56 * S, 0.14 * S, 0.56 * S, 0.03 * S, 1, 2.5), matTrim);
    shrineCradle.position.set(shrineX, L.plinthH + 1.16 * S, shrineZ);
    animGroup.add(shrinePed, shrineCradle, shrineOrb);

    makeStrutBetween(
        'nexus_side_conduit_pipe',
        [shrineX - 0.18 * S, L.plinthH + 1.02 * S, shrineZ],
        [L.rDrumBot * 0.78, drumBaseY + 1.24 * S, shrineZ * 0.5],
        [0.075 * S, 0.065 * S],
        matTrim,
        { parent: animGroup, embed: 0.04 * S }
    );

    const lanX = -0.96 * S;
    const lanZ = L.rDrumBot * 0.94 + 0.38 * S;
    makeStrutBetween(
        'nexus_lantern_bracket',
        [lanX, drumBaseY + 1.66 * S, L.rDrumBot * 0.82],
        [lanX, drumBaseY + 1.66 * S, lanZ + 0.08 * S],
        0.032 * S,
        matTrim,
        { parent: animGroup, embed: 0.03 * S }
    );
    makeStrutBetween(
        'nexus_lantern_chain',
        [lanX, drumBaseY + 1.66 * S, lanZ],
        [lanX, drumBaseY + 1.34 * S, lanZ],
        0.014 * S,
        matTrim,
        { parent: animGroup, embed: 0.015 * S }
    );
    const lanternCap = makeMesh('nexus_hanging_lantern_cap', makeRoundedBox(0.26 * S, 0.10 * S, 0.26 * S, 0.02 * S, 1, 2.5), matTrim);
    lanternCap.position.set(lanX, drumBaseY + 1.32 * S, lanZ);
    const lanternCore = makeMesh('nexus_hanging_lantern_glow', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 1, 2.4), matGlow, false);
    lanternCore.position.set(lanX, drumBaseY + 1.16 * S, lanZ);
    animGroup.add(lanternCap, lanternCore);

    const mossGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.15, seed: 17 });
    for (const [mi, mx, mz, ms] of [
        [1, -L.plinthW * 0.34, L.plinthW * 0.30, 1.05],
        [2, -L.plinthW * 0.38, L.plinthW * 0.18, 0.78],
        [3, L.plinthW * 0.30, -L.plinthW * 0.34, 0.95],
        [4, -L.plinthW * 0.22, -L.plinthW * 0.38, 0.82]
    ]) {
        const moss = makeMesh(`nexus_moss_cluster_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.plinthH + 0.14 * S * ms, mz);
        moss.scale.set(ms, ms, ms);
        moss.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // ---- 7. Runic Corner Braziers & Floating Shards (hasRunicBraziers) ----
    if (hasRunicBraziers) {
        const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.16 * S, 0.42 * S], [0.28 * S, 0.62 * S], [0.24 * S, 0.72 * S], [0, 0.66 * S]
        ], 8));
        const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.16 * S, 0.14 * S], [0.11 * S, 0.30 * S], [0, 0.42 * S]
        ], 6)));
        for (const [bi, bx, bz] of [[1, -0.78, 0.78], [2, 0.78, 0.78], [3, -0.78, -0.78], [4, 0.78, -0.78]]) {
            const braz = makeMesh(`nexus_runic_brazier_${bi}`, brazierGeo, matDarkStone);
            placeOnPlinth(braz, plinth, { xRatio: bx, zRatio: bz, margin: 0.34 * S, embed: 0.03 * S });
            animGroup.add(braz);
            const ember = makeMesh(`nexus_brazier_ember_${bi}`, emberGeo, matGlow, false);
            ember.position.set(braz.position.x, braz.position.y + 0.66 * S, braz.position.z);
            animGroup.add(ember);
        }
        brazierGeo.dispose();

        for (const [fi, sx, sz, fy] of [[1, -1.42 * S, 0.52 * S, shaftBaseY + L.shaftH * 0.46], [2, 1.38 * S, -0.58 * S, shaftBaseY + L.shaftH * 0.64]]) {
            const shard = makeMesh(`nexus_floating_shard_${fi}`, emberGeo, matGlow, false);
            shard.position.set(sx, fy, sz);
            shard.scale.set(1.2, 1.45, 1.2);
            shard.rotation.z = sx > 0 ? -0.18 : 0.18;
            shard.userData.allowFloat = true;
            animGroup.add(shard);
        }
        emberGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rDaisBot * 0.95 + 0.48 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, crystalY + L.crystalH * 0.78, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addCollider({
        name: 'col_nexus_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.daisH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.plinthH + L.daisH) * 0.5, L.plinthW * 0.5],
        layer: 'architecture'
    });
    const totalSpireH = (crownBaseY + L.crownH + L.crystalH * 0.6) - (L.plinthH + L.daisH);
    addCollider({
        name: 'col_nexus_spire',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH + L.daisH + totalSpireH * 0.5, 0],
        halfExtents: [L.rDrumBot * 1.15, totalSpireH * 0.5, L.rDrumBot * 1.15],
        layer: 'architecture'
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