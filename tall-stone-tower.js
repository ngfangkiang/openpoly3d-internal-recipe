// Asset: tall_stone_tower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Miniature Diorama Medieval Stone Watchtower with Conical Spire / Open Battlement,
// Cantilevered Side Bartizan Turret, Skinned Heraldic Banner, and 512px Civilization Heraldry.

export const meta = {
    id: 'tall_stone_tower',
    name: 'Tall Stone Tower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'defensive_watchtower'],
    sceneTags: ['tower', 'stone', 'medieval', 'watchtower', 'castle', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_cobalt', options: ['granite_cobalt', 'sandstone_crimson', 'slate_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 7.4, min: 5.8, max: 9.2, step: 0.4 },
        roofStyle: { type: 'select', group: 'structure', default: 'conical_spire', options: ['conical_spire', 'battlement_open'] },
        hasSideTurretAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cobalt Spire Keep',
            values: { colorway: 'granite_cobalt', accentColor: '', towerHeight: 7.4, roofStyle: 'conical_spire', hasSideTurretAndBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Watchtower',
            values: { colorway: 'granite_cobalt', accentColor: '', towerHeight: 5.8, roofStyle: 'battlement_open', hasSideTurretAndBanner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Citadel Grand Spire',
            values: { colorway: 'sandstone_crimson', accentColor: '', towerHeight: 9.2, roofStyle: 'conical_spire', hasSideTurretAndBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Beacon Night Watch',
            values: { colorway: 'slate_emerald', accentColor: '#FF9E2C', towerHeight: 7.8, roofStyle: 'battlement_open', hasSideTurretAndBanner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Solitary Wizard Spire',
            values: { colorway: 'sandstone_crimson', accentColor: '#FF9E2C', towerHeight: 8.2, roofStyle: 'conical_spire', hasSideTurretAndBanner: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_castle_gatehouse', 'medieval_stone_wall_segment', 'medieval_guard_barracks', 'medieval_watch_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bindAutoSkinByAxis, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_cobalt', 'sandstone_crimson', 'slate_emerald'], 'granite_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 5.8, 9.2, 7.4);
    const roofStyle = pick(options.roofStyle, ['conical_spire', 'battlement_open'], 'conical_spire');
    const hasSideTurretAndBanner = options.hasSideTurretAndBanner !== undefined ? Boolean(options.hasSideTurretAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, roofStyle, hasSideTurretAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_cobalt: {
            stone: '#7C8490', stoneTrim: '#98A1AE', stoneDark: '#59616D',
            roof: '#2F5586', banner: '#C93B4B', timber: '#6E4726',
            moss: '#56A846', glow: '#FF9E2C'
        },
        sandstone_crimson: {
            stone: '#B7A287', stoneTrim: '#D1C0A5', stoneDark: '#87745D',
            roof: '#8E323C', banner: '#2F6FD6', timber: '#5A3A22',
            moss: '#6B9944', glow: '#FFAD3B'
        },
        slate_emerald: {
            stone: '#667178', stoneTrim: '#849199', stoneDark: '#495259',
            roof: '#2E6648', banner: '#D4A24C', timber: '#5E3E24',
            moss: '#4C9A52', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSpire = roofStyle === 'conical_spire';
    const spireH = hasSpire ? 2.45 * S : 0;
    const shaftH = Math.max(3.6 * S, (towerHeight * S) - spireH - 1.05 * S);

    const L = strictLayout({
        S,
        plinthH: 0.28 * S,
        plinthStepH: 0.22 * S,
        plinthTopY: 0.48 * S,
        rPlinth: 2.18 * S,
        rPlinthStep: 1.82 * S,
        rShaftFoot: 1.48 * S,
        rShaftLow: 1.24 * S,
        rShaftTop: 1.08 * S,
        shaftH,
        corbelH: 0.54 * S,
        rGallery: 1.42 * S,
        parapetH: 0.48 * S,
        merlonH: 0.34 * S,
        rEave: 1.58 * S,
        spireH,
        rBartizan: 0.44 * S,
        bartizanH: 0.96 * S,
        rBrazier: 0.42 * S,
        hasSpire: hasSpire ? 1 : 0,
        hasSideTurret: hasSideTurretAndBanner ? 1 : 0
    });

    const evalShaftRadius = (localY) => {
        const yClamped = clamp(localY, 0, L.shaftH, 0);
        const batterH = 1.25 * S;
        if (yClamped <= batterH) {
            const t = yClamped / batterH;
            return L.rShaftFoot + (L.rShaftLow - L.rShaftFoot) * t;
        }
        const t = (yClamped - batterH) / Math.max(0.01, L.shaftH - batterH);
        return L.rShaftLow + (L.rShaftTop - L.rShaftLow) * t;
    };

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneTrim = makeMat('mat_tower_stone_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.03, microKind: 'stone'
    });
    const matStoneDark = makeMat('mat_tower_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.91, metalness: 0.02
    });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02
    });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_tower_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_stone_trim) matByName.mat_tower_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_tower_stone_dark) matByName.mat_tower_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_tower_moss) matByName.mat_tower_moss.color.set(p.moss);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.20);
            setNightEmissive(matByName.mat_tower_glow, g, 1.50);
        }
    });

    // 1. Stepped Miniature Diorama Plinth
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH - 0.04 * S],
        [L.rPlinth - 0.05 * S, L.plinthH],
        [0, L.plinthH]
    ], 12));
    const plinthMesh = markNamedPart(makeMesh('tower_plinth_base', plinthGeo, matStoneDark));
    animGroup.add(plinthMesh);

    const plinthStepGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthStep, 0],
        [L.rPlinthStep - 0.03 * S, L.plinthStepH - 0.03 * S],
        [L.rPlinthStep - 0.07 * S, L.plinthStepH],
        [0, L.plinthStepH]
    ], 12));
    const plinthStep = markNamedPart(makeMesh('tower_plinth_step', plinthStepGeo, matStoneTrim));
    plinthStep.position.y = L.plinthH - 0.02 * S;
    animGroup.add(plinthStep);

    // Grounded diorama foliage tufts & chiseled boulders clamped inside plinth
    const tuftGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    for (const [ti, angDeg, distFrac, sc] of [
        [1, 38, 0.80, 1.05],
        [2, -46, 0.82, 0.92],
        [3, 148, 0.81, 1.12],
        [4, -132, 0.79, 0.88]
    ]) {
        const rad = (angDeg * Math.PI) / 180;
        const rPos = L.rPlinth * distFrac;
        const tuft = makeMesh(`plinth_moss_tuft_${ti}`, tuftGeo, matMoss);
        tuft.position.set(Math.sin(rad) * rPos, L.plinthH + 0.09 * S * sc, Math.cos(rad) * rPos);
        tuft.scale.setScalar(sc);
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.22 * S, { wSeg: 7, hSeg: 6, amp: 0.18, scaleX: 1.3, scaleY: 0.82, scaleZ: 1.1 })));
    for (const [ri, angDeg, distFrac] of [[1, 118, 0.82], [2, -78, 0.83]]) {
        const rad = (angDeg * Math.PI) / 180;
        const rPos = L.rPlinth * distFrac;
        const rock = makeMesh(`plinth_rock_${ri}`, rockGeo, matStoneDark);
        rock.position.set(Math.sin(rad) * rPos, L.plinthH + 0.10 * S, Math.cos(rad) * rPos);
        rock.rotation.set((rand() - 0.5) * 0.12, rad, (rand() - 0.5) * 0.12);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 2. Main Battered Stone Tower Shaft + Stringcourse Bands + Rear Buttresses
    const shaftBaseY = L.plinthTopY - 0.04 * S;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftFoot, 0],
        [L.rShaftFoot - 0.04 * S, 0.35 * S],
        [L.rShaftLow, 1.25 * S],
        [L.rShaftTop, L.shaftH],
        [0, L.shaftH]
    ], 16));
    const shaftMesh = markNamedPart(makeMesh('tower_stone_shaft', shaftGeo, matStone));
    shaftMesh.position.y = shaftBaseY;
    animGroup.add(shaftMesh);

    for (const [bi, frac] of [[1, 0.36], [2, 0.72]]) {
        const bandY = L.shaftH * frac;
        const rBand = evalShaftRadius(bandY) + 0.075 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.09 * S],
            [rBand - 0.04 * S, -0.09 * S],
            [rBand, -0.04 * S],
            [rBand, 0.05 * S],
            [rBand - 0.04 * S, 0.09 * S],
            [0, 0.09 * S]
        ], 16));
        const band = makeMesh(`tower_stringcourse_${bi}`, bandGeo, matStoneTrim);
        band.position.y = shaftBaseY + bandY;
        animGroup.add(band);
    }

    // Two stepped rear/flank stone buttresses for strong back-3/4 silhouette
    const buttressH = Math.min(L.shaftH * 0.62, 3.1 * S);
    const buttressPts = [
        [0, 0],
        [0.48 * S, 0],
        [0.44 * S, buttressH * 0.48],
        [0.32 * S, buttressH * 0.54],
        [0.28 * S, buttressH * 0.88],
        [0.06 * S, buttressH],
        [0, buttressH]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.42 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.025 * S }));
    for (const [bi, angDeg] of [[1, 140], [2, -140]]) {
        const rad = (angDeg * Math.PI) / 180;
        const rEmbed = L.rShaftLow - 0.14 * S;
        const bt = markNamedPart(makeMesh(`tower_rear_buttress_${bi}`, buttressGeo, matStoneTrim));
        bt.position.set(Math.sin(rad) * rEmbed, shaftBaseY, Math.cos(rad) * rEmbed);
        bt.rotation.y = rad;
        animGroup.add(bt);
    }
    buttressGeo.dispose();

    // Chunky Vinyl Ashlar Accent Blocks spiraled around shaft
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.22 * S, 0.14 * S, 0.03 * S, 2, 2.5));
    for (let qi = 0; qi < 10; qi++) {
        const qFrac = 0.18 + (qi / 10) * 0.72;
        const qY = L.shaftH * qFrac;
        const qAng = ((qi * 67 + 28) % 360) * (Math.PI / 180);
        const rQ = evalShaftRadius(qY) - 0.02 * S;
        const quoin = makeMesh(`tower_ashlar_block_${qi + 1}`, quoinGeo, qi % 2 === 0 ? matStoneTrim : matStoneDark);
        quoin.position.set(Math.sin(qAng) * rQ, shaftBaseY + qY, Math.cos(qAng) * rQ);
        quoin.rotation.set((rand() - 0.5) * 0.05, qAng, (rand() - 0.5) * 0.05);
        animGroup.add(quoin);
    }
    quoinGeo.dispose();

    // 3. Front Arched Entry Portal (+Z) with Recessed Oak Door, Iron Hinges, Steps & Heraldic Plaque
    const portalZ = L.rShaftFoot - 0.06 * S;
    const portalSurround = markNamedPart(makeMesh('tower_entry_surround', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 1.94 * S, 0.44 * S, 0.06 * S, 2, 2.45)), matStoneTrim));
    portalSurround.position.set(0, shaftBaseY + 0.97 * S, portalZ);
    animGroup.add(portalSurround);

    const portalCap = makeMesh('tower_entry_pediment', bakeConvexEdgeHighlight(makeRoundedBox(1.54 * S, 0.20 * S, 0.56 * S, 0.04 * S, 2, 2.4)), matStoneDark);
    portalCap.position.set(0, shaftBaseY + 1.98 * S, portalZ + 0.03 * S);
    animGroup.add(portalCap);

    const doorPanel = markNamedPart(makeMesh('tower_front_door', makeRecessedPanel(0.96 * S, 1.56 * S, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S), matTimber));
    doorPanel.position.set(0, shaftBaseY + 0.80 * S, portalZ + 0.18 * S);
    animGroup.add(doorPanel);

    const strapGeo = makeRoundedBox(0.62 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    for (const [hi, hy] of [[1, 0.48 * S], [2, 1.12 * S]]) {
        const strap = makeMesh(`door_iron_strap_${hi}`, strapGeo, matIron);
        strap.position.set(-0.08 * S, shaftBaseY + hy, portalZ + 0.23 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const doorRing = makeMesh('door_iron_ring', makeRoundedBox(0.11 * S, 0.14 * S, 0.05 * S, 0.025 * S, 1, 2.4), matBrass);
    doorRing.position.set(0.24 * S, shaftBaseY + 0.78 * S, portalZ + 0.24 * S);
    animGroup.add(doorRing);

    // Entry steps strictly clamped inside rPlinth
    const stepUpper = makeMesh('entry_step_upper', makeRoundedBox(1.24 * S, 0.16 * S, 0.34 * S, 0.03 * S, 2, 2.5), matStoneTrim);
    stepUpper.position.set(0, L.plinthH + 0.08 * S, portalZ + 0.34 * S);
    const stepLower = makeMesh('entry_step_lower', makeRoundedBox(1.36 * S, 0.12 * S, 0.26 * S, 0.025 * S, 2, 2.5), matStoneDark);
    stepLower.position.set(0, L.plinthH + 0.04 * S, portalZ + 0.56 * S);
    animGroup.add(stepUpper, stepLower);

    // 512px Civilization Motif Heraldic Crest above Entry Portal
    const crestPlaque = markNamedPart(makeMesh('tower_heraldry_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.62 * S, 0.10 * S, 0.025 * S, 2, 2.5)), matStoneTrim));
    const plaqueY = shaftBaseY + 2.46 * S;
    crestPlaque.position.set(0, plaqueY, evalShaftRadius(2.46 * S) + 0.04 * S);
    animGroup.add(crestPlaque);

    const heraldryMat = makeCanvasDecal('mat_tower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneDark,
            primaryColor: '#E6B84C',
            accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16 });
    mountSurfaceDecal('tower_heraldry_decal', crestPlaque, heraldryMat, [0.48 * S, 0.48 * S], {
        face: '+z',
        surfaceOffset: 0.008 * S,
        parent: animGroup
    });

    // Asymmetric Entry Lantern Sconce on Viewer-Left (-X) of Portal
    const sconceX = -0.82 * S;
    const sconceY = shaftBaseY + 1.62 * S;
    const sconceZ = portalZ + 0.10 * S;
    makeStrutBetween('entry_sconce_arm', [sconceX + 0.18 * S, sconceY, sconceZ - 0.10 * S], [sconceX - 0.08 * S, sconceY + 0.06 * S, sconceZ + 0.24 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternCap = makeMesh('entry_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.06 * S, 0.12 * S], [0, 0.16 * S]], 6), matIron);
    lanternCap.position.set(sconceX - 0.08 * S, sconceY - 0.04 * S, sconceZ + 0.24 * S);
    const lanternCore = makeMesh('entry_lantern_glow', makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.025 * S, 1, 2.5), matGlow, false);
    lanternCore.position.set(sconceX - 0.08 * S, sconceY - 0.15 * S, sconceZ + 0.24 * S);
    const lanternBase = makeMesh('entry_lantern_base', makeRoundedBox(0.17 * S, 0.05 * S, 0.17 * S, 0.015 * S, 1, 2.5), matIron);
    lanternBase.position.set(sconceX - 0.08 * S, sconceY - 0.26 * S, sconceZ + 0.24 * S);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    // 4. Staggered Arrow Slits & Upper Watch-Chamber Glowing Windows (All 4 Faces)
    const slitFrameGeo = makeRecessedPanel(0.36 * S, 0.78 * S, 0.16 * S, 0.06 * S, 0.08 * S, 0.015 * S);
    const slitGlowGeo = makeRoundedBox(0.18 * S, 0.56 * S, 0.04 * S, 0.008 * S, 1, 2.6);
    for (const [si, yFrac, angDeg] of [
        [1, 0.48, 0],
        [2, 0.34, 90],
        [3, 0.56, 180],
        [4, 0.44, -90]
    ]) {
        const sy = L.shaftH * yFrac;
        const rad = (angDeg * Math.PI) / 180;
        const rSurf = evalShaftRadius(sy) + 0.03 * S;
        const sf = makeMesh(`tower_arrow_slit_${si}`, slitFrameGeo, matStoneTrim);
        sf.position.set(Math.sin(rad) * rSurf, shaftBaseY + sy, Math.cos(rad) * rSurf);
        sf.rotation.y = rad;
        const sg = makeMesh(`tower_arrow_slit_glow_${si}`, slitGlowGeo, matGlow, false);
        sg.position.set(Math.sin(rad) * (rSurf + 0.015 * S), shaftBaseY + sy, Math.cos(rad) * (rSurf + 0.015 * S));
        sg.rotation.y = rad;
        animGroup.add(sf, sg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    const upperWinY = L.shaftH * 0.84;
    const rUpperWin = evalShaftRadius(upperWinY) + 0.04 * S;
    const uFrameGeo = makeRecessedPanel(0.62 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.09 * S, 0.018 * S);
    const uGlowGeo = makeRoundedBox(0.42 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const uSillGeo = makeRoundedBox(0.74 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    for (const [wi, angDeg] of [[1, 0], [2, 90], [3, 180], [4, -90]]) {
        const rad = (angDeg * Math.PI) / 180;
        const wf = makeMesh(`tower_upper_win_${wi}`, uFrameGeo, matTimber);
        wf.position.set(Math.sin(rad) * rUpperWin, shaftBaseY + upperWinY, Math.cos(rad) * rUpperWin);
        wf.rotation.y = rad;
        const wg = makeMesh(`tower_upper_win_glow_${wi}`, uGlowGeo, matGlow, false);
        wg.position.set(Math.sin(rad) * (rUpperWin + 0.015 * S), shaftBaseY + upperWinY, Math.cos(rad) * (rUpperWin + 0.015 * S));
        wg.rotation.y = rad;
        const ws = makeMesh(`tower_upper_win_sill_${wi}`, uSillGeo, matStoneTrim);
        ws.position.set(Math.sin(rad) * (rUpperWin + 0.04 * S), shaftBaseY + upperWinY - 0.44 * S, Math.cos(rad) * (rUpperWin + 0.04 * S));
        ws.rotation.y = rad;
        animGroup.add(wf, wg, ws);
    }
    uFrameGeo.dispose();
    uGlowGeo.dispose();
    uSillGeo.dispose();

    // 5. Corbeled Machicolation Gallery & Crenellated Battlement Parapet
    const corbelBaseY = shaftBaseY + L.shaftH - 0.05 * S;
    const corbelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftTop - 0.02 * S, 0],
        [L.rGallery - 0.04 * S, L.corbelH * 0.72],
        [L.rGallery, L.corbelH * 0.78],
        [L.rGallery, L.corbelH],
        [0, L.corbelH]
    ], 16));
    const corbelCrown = markNamedPart(makeMesh('tower_corbel_crown', corbelGeo, matStoneTrim));
    corbelCrown.position.y = corbelBaseY;
    animGroup.add(corbelCrown);

    const corbelBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.38 * S, 0.32 * S, 0.03 * S, 2, 2.5));
    for (let ci = 0; ci < 8; ci++) {
        const ang = (ci / 8) * Math.PI * 2;
        const rB = (L.rShaftTop + L.rGallery) * 0.49;
        const cb = makeMesh(`tower_corbel_bracket_${ci + 1}`, corbelBracketGeo, matStoneDark);
        cb.position.set(Math.sin(ang) * rB, corbelBaseY + L.corbelH * 0.42, Math.cos(ang) * rB);
        cb.rotation.y = ang;
        animGroup.add(cb);
    }
    corbelBracketGeo.dispose();

    const parapetBaseY = corbelBaseY + L.corbelH - 0.02 * S;
    const parapetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGallery - 0.02 * S, 0],
        [L.rGallery - 0.02 * S, L.parapetH],
        [L.rGallery - 0.24 * S, L.parapetH],
        [L.rGallery - 0.24 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 16));
    const parapetWall = markNamedPart(makeMesh('tower_parapet_wall', parapetGeo, matStone));
    parapetWall.position.y = parapetBaseY;
    animGroup.add(parapetWall);

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, L.merlonH, 0.26 * S, 0.035 * S, 2, 2.45));
    const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.09 * S, 0.31 * S, 0.02 * S, 1, 2.5));
    const rMerlon = L.rGallery - 0.14 * S;
    for (let mi = 0; mi < 8; mi++) {
        const ang = (mi / 8) * Math.PI * 2 + Math.PI / 8;
        const merlon = makeMesh(`tower_merlon_${mi + 1}`, merlonGeo, matStone);
        merlon.position.set(Math.sin(ang) * rMerlon, parapetBaseY + L.parapetH + L.merlonH * 0.5 - 0.02 * S, Math.cos(ang) * rMerlon);
        merlon.rotation.y = ang;
        const mCap = makeMesh(`tower_merlon_cap_${mi + 1}`, merlonCapGeo, matStoneTrim);
        mCap.position.set(Math.sin(ang) * rMerlon, parapetBaseY + L.parapetH + L.merlonH + 0.02 * S, Math.cos(ang) * rMerlon);
        mCap.rotation.y = ang;
        animGroup.add(merlon, mCap);
    }
    merlonGeo.dispose();
    merlonCapGeo.dispose();

    // 6. Roof Structure Knob: Conical Spire vs Open Battlement Watch Deck + Watchfire Brazier
    const deckY = parapetBaseY + 0.14 * S;
    let roofMountY = parapetBaseY + L.parapetH + L.merlonH;

    if (hasSpire) {
        const spireBaseY = parapetBaseY + L.parapetH - 0.04 * S;
        const eavesCollar = makeMesh('tower_spire_eaves_collar', makeLatheProfile([
            [0, 0],
            [L.rEave - 0.06 * S, 0],
            [L.rEave - 0.06 * S, 0.14 * S],
            [0, 0.14 * S]
        ], 16), matTimber);
        eavesCollar.position.y = spireBaseY - 0.04 * S;
        animGroup.add(eavesCollar);

        const spireGeo = makeLatheProfile([
            [0, 0],
            [L.rEave, 0],
            [L.rEave * 0.72, L.spireH * 0.28],
            [L.rEave * 0.42, L.spireH * 0.62],
            [L.rEave * 0.16, L.spireH * 0.88],
            [0, L.spireH]
        ], 16);
        const spireMesh = markNamedPart(makeMesh('tower_conical_spire', spireGeo, matRoof));
        spireMesh.position.y = spireBaseY;
        animGroup.add(spireMesh);

        // Two Dormer Lookout Windows on Conical Spire (Front +Z and Back-Left)
        for (const [di, angDeg] of [[1, 0], [2, 135]]) {
            const rad = (angDeg * Math.PI) / 180;
            const dY = spireBaseY + L.spireH * 0.24;
            const rDormer = L.rEave * 0.66;
            const dormerBody = makeMesh(`spire_dormer_body_${di}`, makeRoundedBox(0.48 * S, 0.56 * S, 0.52 * S, 0.03 * S, 2, 2.5), matTimber);
            dormerBody.position.set(Math.sin(rad) * rDormer, dY, Math.cos(rad) * rDormer);
            dormerBody.rotation.y = rad;
            const dormerGlow = makeMesh(`spire_dormer_glow_${di}`, makeRoundedBox(0.30 * S, 0.34 * S, 0.05 * S, 0.01 * S, 1, 2.5), matGlow, false);
            dormerGlow.position.set(Math.sin(rad) * (rDormer + 0.25 * S), dY, Math.cos(rad) * (rDormer + 0.25 * S));
            dormerGlow.rotation.y = rad;
            const dormerCap = makeMesh(`spire_dormer_cap_${di}`, makeBeveledExtrude([[-0.32 * S, 0], [0, 0.30 * S], [0.32 * S, 0]], 0.62 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.02 * S }), matRoof);
            dormerCap.position.set(Math.sin(rad) * rDormer, dY + 0.24 * S, Math.cos(rad) * rDormer);
            dormerCap.rotation.y = rad;
            animGroup.add(dormerBody, dormerGlow, dormerCap);
        }

        // Brass Spire Finial & Weathervane
        const finialBaseY = spireBaseY + L.spireH - 0.06 * S;
        const finialGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0],
            [0.06 * S, 0.16 * S],
            [0.13 * S, 0.30 * S],
            [0.04 * S, 0.44 * S],
            [0.025 * S, 0.82 * S],
            [0, 0.88 * S]
        ], 10);
        const finialMesh = markNamedPart(makeMesh('tower_spire_finial', finialGeo, matBrass));
        finialMesh.position.y = finialBaseY;
        const vaneFlag = makeMesh('tower_weathervane', makeBeveledExtrude([[0, 0], [0.44 * S, 0.07 * S], [0.36 * S, 0.15 * S], [0.46 * S, 0.23 * S], [0, 0.24 * S]], 0.03 * S, 0.008 * S, { axis: 'z' }), matBrass);
        vaneFlag.position.set(0.02 * S, finialBaseY + 0.50 * S, 0);
        animGroup.add(finialMesh, vaneFlag);
        roofMountY = finialBaseY + 0.88 * S;
    } else {
        // Open Battlement Watch Deck + Central Watchfire Brazier + Offset Stair Hatch
        const deckMesh = markNamedPart(makeMesh('tower_watch_deck', makeLatheProfile([
            [0, 0],
            [L.rGallery - 0.22 * S, 0],
            [L.rGallery - 0.22 * S, 0.08 * S],
            [0, 0.08 * S]
        ], 16), matTimber));
        deckMesh.position.y = deckY;
        animGroup.add(deckMesh);

        const brazierPed = markNamedPart(makeMesh('tower_brazier_pedestal', bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBrazier * 1.15, 0],
            [L.rBrazier * 0.82, 0.42 * S],
            [L.rBrazier * 1.05, 0.50 * S],
            [0, 0.50 * S]
        ], 8)), matStoneTrim));
        brazierPed.position.y = deckY + 0.06 * S;
        const brazierBowl = makeMesh('tower_brazier_bowl', makeLatheProfile([
            [0, 0],
            [L.rBrazier * 0.76, 0],
            [L.rBrazier * 1.18, 0.28 * S],
            [L.rBrazier * 0.98, 0.30 * S],
            [L.rBrazier * 0.64, 0.08 * S],
            [0, 0.08 * S]
        ], 8), matIron);
        brazierBowl.position.y = deckY + 0.54 * S;
        const brazierEmber = makeMesh('tower_brazier_ember', makeFaceted(makeSmoothBlob(0.28 * S, { wSeg: 7, hSeg: 6, amp: 0.22, scaleX: 1.05, scaleY: 1.35, scaleZ: 1.05 })), matGlow, false);
        brazierEmber.position.y = deckY + 0.84 * S;
        animGroup.add(brazierPed, brazierBowl, brazierEmber);

        const stairHatch = markNamedPart(makeMesh('tower_stair_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.42 * S, 0.62 * S, 0.04 * S, 2, 2.4)), matTimber));
        stairHatch.position.set(-0.52 * S, deckY + 0.26 * S, -0.44 * S);
        stairHatch.rotation.y = 0.42;
        animGroup.add(stairHatch);
        roofMountY = deckY + 1.18 * S;
    }

    // 7. Hero Asymmetry Knob: Cantilevered Side Bartizan Turret (+X) & Skinned Waving Heraldic Banner (-X)
    if (hasSideTurretAndBanner) {
        const bartY = shaftBaseY + L.shaftH * 0.66;
        const bartAng = 72 * (Math.PI / 180);
        const rBartHost = evalShaftRadius(L.shaftH * 0.66);
        const bartX = Math.sin(bartAng) * (rBartHost + L.rBartizan * 0.48);
        const bartZ = Math.cos(bartAng) * (rBartHost + L.rBartizan * 0.48);

        const bartCorbel = makeMesh('bartizan_corbel_cone', bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.08 * S, 0],
            [L.rBartizan * 1.08, 0.54 * S],
            [0, 0.54 * S]
        ], 10)), matStoneTrim);
        bartCorbel.position.set(bartX, bartY - 0.52 * S, bartZ);

        const bartDrum = markNamedPart(makeMesh('bartizan_turret_drum', bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBartizan, 0],
            [L.rBartizan * 0.96, L.bartizanH],
            [0, L.bartizanH]
        ], 10)), matStone));
        bartDrum.position.set(bartX, bartY, bartZ);

        const bartRoof = makeMesh('bartizan_conical_cap', makeLatheProfile([
            [0, 0],
            [L.rBartizan * 1.24, 0],
            [L.rBartizan * 0.56, 0.52 * S],
            [0, 0.96 * S]
        ], 10), matRoof);
        bartRoof.position.set(bartX, bartY + L.bartizanH - 0.04 * S, bartZ);

        const bartWin = makeMesh('bartizan_window_glow', makeRoundedBox(0.14 * S, 0.34 * S, 0.06 * S, 0.01 * S, 1, 2.5), matGlow, false);
        bartWin.position.set(bartX + Math.sin(bartAng) * (L.rBartizan - 0.01 * S), bartY + L.bartizanH * 0.52, bartZ + Math.cos(bartAng) * (L.rBartizan - 0.01 * S));
        bartWin.rotation.y = bartAng;
        animGroup.add(bartCorbel, bartDrum, bartRoof, bartWin);

        // Wrought-iron banner bracket & skinned heraldic pennant on -X flank
        const poleY = shaftBaseY + L.shaftH * 0.88;
        const rPoleHost = evalShaftRadius(L.shaftH * 0.88);
        const poleStartX = -(rPoleHost - 0.14 * S);
        const poleEndX = -(rPoleHost + 0.84 * S);
        const poleZ = 0.24 * S;
        makeStrutBetween('banner_pole_arm', [poleStartX, poleY, poleZ], [poleEndX, poleY, poleZ], 0.03 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('banner_pole_brace', [poleStartX, poleY - 0.42 * S, poleZ], [poleEndX + 0.26 * S, poleY, poleZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const poleFinial = makeMesh('banner_pole_finial', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
        poleFinial.position.set(poleEndX - 0.04 * S, poleY, poleZ);
        animGroup.add(poleFinial);

        const bannerGeo = makeSubdividedSheet(0.56 * S, 1.48 * S, 0.024 * S, {
            segX: 6,
            segY: 12,
            topWidthRatio: 1.0,
            bottomWidthRatio: 0.72,
            pleatAmp: 0.028 * S,
            pleatCount: 2,
            centered: false
        });
        bannerGeo.translate(0, -1.48 * S, 0);
        const bannerRig = bindAutoSkinByAxis('tower_heraldic_banner', bannerGeo, matBanner, {
            boneCount: 3,
            bonePrefix: 'flag',
            axis: 'y',
            invert: true,
            pinRoot: true,
            parent: animGroup,
            ignoreGroundAlign: true,
            shadow: true
        });
        bannerRig.group.position.set((poleStartX + poleEndX) * 0.5 - 0.12 * S, poleY - 0.02 * S, poleZ);
        bannerRig.mesh.receiveShadow = false;
        markNamedPart(bannerRig.mesh);
        for (const b of bannerRig.bones) {
            registerJoint(b, {
                role: 'cloth_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-18, 18], z: [-14, 14] }
            });
        }
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth - 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, plaqueY, evalShaftRadius(2.46 * S) + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, plinthStep], { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_tower_shaft',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, shaftBaseY + L.shaftH * 0.5, 0],
        radius: L.rShaftLow,
        height: L.shaftH,
        axis: 'y',
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, parapetBaseY + (hasSpire ? L.spireH * 0.5 : L.parapetH * 0.6), 0],
        halfExtents: [L.rGallery, hasSpire ? (L.spireH + L.parapetH) * 0.5 : (L.parapetH + L.merlonH) * 0.5, L.rGallery],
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