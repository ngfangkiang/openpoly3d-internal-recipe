// Asset: stone_lighthouse | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Blueprint: Tapered coastal stone lighthouse on rocky plinth with rotating Fresnel beacon & optional keeper's cottage annex.

export const meta = {
    id: 'stone_lighthouse',
    name: 'Stone Lighthouse',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'rotating_beacon', 'equippable_sockets'],
    sceneTags: ['building', 'lighthouse', 'tower', 'coastal', 'stone', 'maritime', 'pirate_cove', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coastal_granite', options: ['coastal_granite', 'crimson_beacon', 'mossy_cliff'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 7.6, min: 6.2, max: 9.2, step: 0.5 },
        hasKeeperAnnex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coastal Granite Lighthouse', values: { colorway: 'coastal_granite', accentColor: '', towerHeight: 7.6, hasKeeperAnnex: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Harbor Watch Tower', values: { colorway: 'coastal_granite', accentColor: '', towerHeight: 6.2, hasKeeperAnnex: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crimson Spire', values: { colorway: 'crimson_beacon', accentColor: '', towerHeight: 9.2, hasKeeperAnnex: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Storm Night Beacon', values: { colorway: 'mossy_cliff', accentColor: '#FF9E2C', towerHeight: 8.2, hasKeeperAnnex: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Sea Beacon', values: { colorway: 'crimson_beacon', accentColor: '#00E5FF', towerHeight: 8.6, hasKeeperAnnex: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_wooden_pier', 'weathered_anchor_monument', 'coastal_signal_buoy', 'pirate_dock_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_granite', 'crimson_beacon', 'mossy_cliff'], 'coastal_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 6.2, 9.2, 7.6);
    const hasKeeperAnnex = options.hasKeeperAnnex !== undefined ? Boolean(options.hasKeeperAnnex) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasKeeperAnnex, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coastal_granite: {
            stone: '#7E8690', stoneTrim: '#5B626C', stripe: '#E8DFCF',
            roof: '#3C7A74', timber: '#6E4726', rock: '#646B73', grass: '#4D8E49', glow: '#FF9E2C'
        },
        crimson_beacon: {
            stone: '#E5DDD0', stoneTrim: '#6A7078', stripe: '#B8393E',
            roof: '#8E2F36', timber: '#5A3820', rock: '#5C636B', grass: '#529648', glow: '#FFB838'
        },
        mossy_cliff: {
            stone: '#737D74', stoneTrim: '#4E5851', stripe: '#C9C2AE',
            roof: '#2E625B', timber: '#5C4026', rock: '#555E58', grass: '#3F7D42', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.42 * S;
    const padH = 0.16 * S;
    const towerBaseY = plinthH + padH - 0.02 * S;
    const shaftH = towerHeight * 0.64 * S;
    const galleryY = towerBaseY + shaftH;
    const galleryH = 0.24 * S;
    const parapetH = 0.48 * S;
    const lanternH = 1.18 * S;
    const domeBaseY = galleryY + galleryH + parapetH + lanternH - 0.02 * S;
    const domeH = 0.88 * S;

    const L = strictLayout({
        S,
        hasKeeperAnnex: hasKeeperAnnex ? 1 : 0,
        plinthH, padH,
        rPlinthBot: (hasKeeperAnnex ? 2.85 : 2.35) * S,
        rPlinthTop: (hasKeeperAnnex ? 2.55 : 2.08) * S,
        rPad: (hasKeeperAnnex ? 2.36 : 1.90) * S,
        towerBaseY, shaftH,
        rBase: 1.38 * S,
        rTop: 0.94 * S,
        galleryY, galleryH,
        rGallery: 1.32 * S,
        parapetH,
        rParapet: 0.86 * S,
        lanternH,
        rLantern: 0.78 * S,
        lanternMidY: galleryY + galleryH + parapetH + lanternH * 0.5,
        domeBaseY, domeH,
        rDome: 0.92 * S,
        annexW: 1.85 * S, annexH: 1.88 * S, annexD: 1.95 * S,
        annexX: 1.62 * S, annexZ: -0.18 * S,
        annexPitchH: 0.92 * S, annexRoofThick: 0.12 * S, annexRoofSag: 0.07 * S
    });

    const evalTowerRadius = (y) => {
        const t = clamp((y - L.towerBaseY) / L.shaftH, 0, 1, 0);
        const flare = t < 0.16 ? Math.pow(1 - t / 0.16, 2) * 0.16 * S : 0;
        return L.rBase + (L.rTop - L.rBase) * t + flare;
    };

    const matStone = makeMat('mat_lh_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneTrim = makeMat('mat_lh_stone_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.03, microKind: 'stone'
    });
    const matRock = makeMat('mat_lh_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.92, metalness: 0.02, microKind: 'stone'
    });
    const matStripe = makeMat('mat_lh_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.78, metalness: 0.03, microKind: 'stone'
    });
    const matTimber = makeMat('mat_lh_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matRoof = makeMat('mat_lh_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.68, microKind: 'roof_tiles'
    });
    const matIron = makeMat('mat_lh_iron', 'metal_hardware', {
        color: '#343A42', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_lh_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGrass = makeMat('mat_lh_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.86, metalness: 0.02
    });
    const matGlass = makeMat('mat_lh_glass', 'glass_clear', {
        color: '#A8DEF5', roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lh_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeaconGlow = makeMat('mat_lh_beacon_core', 'emissive_core', {
        color: '#FFF6D8', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.25 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 2.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lh_stone) matByName.mat_lh_stone.color.set(p.stone);
        if (matByName.mat_lh_stone_trim) matByName.mat_lh_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_lh_rock) matByName.mat_lh_rock.color.set(p.rock);
        if (matByName.mat_lh_stripe) matByName.mat_lh_stripe.color.set(p.stripe);
        if (matByName.mat_lh_timber) matByName.mat_lh_timber.color.set(p.timber);
        if (matByName.mat_lh_roof) matByName.mat_lh_roof.color.set(p.roof);
        if (matByName.mat_lh_grass) matByName.mat_lh_grass.color.set(p.grass);
        if (matByName.mat_lh_window_glow) {
            matByName.mat_lh_window_glow.color.set(g);
            setDayEmissive(matByName.mat_lh_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_lh_window_glow, g, 1.55);
        }
        if (matByName.mat_lh_beacon_core) {
            setDayEmissive(matByName.mat_lh_beacon_core, g, 0.55);
            setNightEmissive(matByName.mat_lh_beacon_core, g, 2.25);
        }
    });

    const plinthOffsetX = hasKeeperAnnex ? 0.58 * S : 0;

    // 1. Stepped Coastal Rocky Plinth & Stone Terrace Pad
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot * 0.99, L.plinthH * 0.35],
        [L.rPlinthTop, L.plinthH * 0.88],
        [L.rPlinthTop - 0.08 * S, L.plinthH],
        [0, L.plinthH]
    ], 16, [1.06, 1.0, 0.94], 32);
    const plinthMesh = markNamedPart(makeMesh('lighthouse_rock_plinth', plinthGeo, matRock));
    plinthMesh.position.set(plinthOffsetX, 0, 0);
    animGroup.add(plinthMesh);

    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rPad, 0],
        [L.rPad * 0.98, L.padH * 0.78],
        [L.rPad - 0.06 * S, L.padH],
        [0, L.padH]
    ], 16, [1.04, 1.0, 0.94], 32);
    const padMesh = markNamedPart(makeMesh('lighthouse_terrace_pad', padGeo, matStoneTrim));
    padMesh.position.set(plinthOffsetX, L.plinthH - 0.015 * S, 0);
    animGroup.add(padMesh);

    // 2. Tapered Stone Lighthouse Shaft + Masonry Stringcourses + Painted Band
    const shaftPts = [[0, 0]];
    for (let i = 0; i <= 10; i++) {
        const y = (i / 10) * L.shaftH;
        shaftPts.push([evalTowerRadius(L.towerBaseY + y), y]);
    }
    shaftPts.push([0, L.shaftH]);
    const shaftMesh = markNamedPart(makeMesh('lighthouse_stone_shaft', makeLatheProfile(shaftPts, 20, null, 45), matStone));
    shaftMesh.position.set(0, L.towerBaseY, 0);
    animGroup.add(shaftMesh);

    const stripeY0 = L.towerBaseY + L.shaftH * 0.44;
    const stripeY1 = L.towerBaseY + L.shaftH * 0.66;
    const rSt0 = evalTowerRadius(stripeY0) + 0.022 * S;
    const rSt1 = evalTowerRadius(stripeY1) + 0.022 * S;
    const stripeGeo = makeLatheProfile([
        [0, 0],
        [rSt0 - 0.03 * S, 0],
        [rSt0, 0.03 * S],
        [rSt1, (stripeY1 - stripeY0) - 0.03 * S],
        [rSt1 - 0.03 * S, stripeY1 - stripeY0],
        [0, stripeY1 - stripeY0]
    ], 20, null, 35);
    const stripeMesh = markNamedPart(makeMesh('lighthouse_painted_band', stripeGeo, matStripe));
    stripeMesh.position.set(0, stripeY0, 0);
    animGroup.add(stripeMesh);

    for (const [bi, frac] of [[1, 0.24], [2, 0.78]]) {
        const by = L.towerBaseY + L.shaftH * frac;
        const rBand = evalTowerRadius(by) + 0.055 * S;
        const ringGeo = makeLatheProfile([
            [0, 0], [rBand - 0.04 * S, 0], [rBand, 0.05 * S],
            [rBand, 0.13 * S], [rBand - 0.04 * S, 0.17 * S], [0, 0.17 * S]
        ], 20, null, 30);
        const ring = makeMesh(`tower_stringcourse_${bi}`, ringGeo, matStoneTrim);
        ring.position.set(0, by, 0);
        animGroup.add(ring);
    }

    // Protruding Stone Quoin Relief Blocks (Front, Sides, Back)
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.20 * S, 0.14 * S, 0.03 * S, 1, 2.5));
    const quoinSpecs = [
        [0.14, 0.75], [0.20, 2.35], [0.34, -1.15], [0.38, 1.55],
        [0.52, -2.55], [0.68, 0.45], [0.72, -1.75], [0.86, 2.80]
    ];
    for (const [qi, [frac, ang]] of quoinSpecs.entries()) {
        const qy = L.towerBaseY + L.shaftH * frac;
        const rQ = evalTowerRadius(qy) - 0.02 * S;
        const qMesh = makeMesh(`tower_quoin_${qi + 1}`, quoinGeo, matStoneTrim);
        qMesh.position.set(Math.sin(ang) * rQ, qy, Math.cos(ang) * rQ);
        qMesh.rotation.set((rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.06);
        animGroup.add(qMesh);
    }
    quoinGeo.dispose();

    // 3. Recessed Front Entryway, Stone Steps, Hood & 512px Maritime Compass Medallion
    const doorH = 1.48 * S;
    const doorW = 0.88 * S;
    const doorD = 0.34 * S;
    const doorY = L.towerBaseY + doorH * 0.5 + 0.04 * S;
    const rAtDoorBot = evalTowerRadius(L.towerBaseY + 0.04 * S);
    const doorZ = rAtDoorBot + 0.06 * S;

    const doorPortal = markNamedPart(makeMesh('lighthouse_entry_door', makeRecessedPanel(doorW, doorH, doorD, 0.11 * S, 0.18 * S, 0.022 * S), matTimber));
    doorPortal.position.set(0, doorY, doorZ);
    animGroup.add(doorPortal);

    const doorStoneSurround = makeMesh('lighthouse_door_surround', makeRoundedBox(doorW + 0.24 * S, doorH + 0.16 * S, 0.26 * S, 0.04 * S, 2, 2.45), matStoneTrim);
    doorStoneSurround.position.set(0, doorY + 0.02 * S, doorZ - 0.08 * S);
    animGroup.add(doorStoneSurround);

    const doorHood = makeMesh('lighthouse_door_hood', makeRoundedBox(doorW + 0.38 * S, 0.14 * S, 0.52 * S, 0.03 * S, 2, 2.4), matRoof);
    doorHood.position.set(0, doorY + doorH * 0.5 + 0.14 * S, doorZ + 0.08 * S);
    doorHood.rotation.x = 0.22;
    animGroup.add(doorHood);

    const handleMesh = makeMesh('lighthouse_door_handle', makeRoundedBox(0.06 * S, 0.16 * S, 0.07 * S, 0.02 * S, 1, 2.5), matBrass);
    handleMesh.position.set(0.22 * S, doorY - 0.04 * S, doorZ + 0.03 * S);
    animGroup.add(handleMesh);

    const step1 = makeMesh('entry_step_lower', makeRoundedBox(1.16 * S, 0.14 * S, 0.36 * S, 0.03 * S, 1, 2.5), matStoneTrim);
    step1.position.set(0, L.plinthH + 0.07 * S, doorZ + 0.34 * S);
    const step2 = makeMesh('entry_step_upper', makeRoundedBox(1.04 * S, 0.12 * S, 0.26 * S, 0.03 * S, 1, 2.5), matStone);
    step2.position.set(0, L.plinthH + L.padH + 0.04 * S, doorZ + 0.14 * S);
    animGroup.add(step1, step2);

    const plaqueR = 0.26 * S;
    const plaqueY = doorY + doorH * 0.5 + 0.52 * S;
    const rAtPlaque = evalTowerRadius(plaqueY);
    const plaqueGeo = makeLatheProfile([
        [0, 0], [plaqueR, 0], [plaqueR * 0.96, 0.08 * S], [0, 0.08 * S]
    ], 16, null, 30);
    const plaqueMesh = markNamedPart(makeMesh('lighthouse_compass_plaque', plaqueGeo, matStoneTrim));
    plaqueMesh.position.set(0, plaqueY, rAtPlaque - 0.02 * S);
    plaqueMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(plaqueMesh);

    const compassDecalMat = makeCanvasDecal('mat_lh_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#2B3A4A', primaryColor: '#E6B84C', accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('lighthouse_compass_emblem', plaqueMesh, compassDecalMat, [plaqueR * 1.72, plaqueR * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 4. Spiral Tower Recessed Windows (Front, Side, Back)
    const winFrameGeo = makeRecessedPanel(0.46 * S, 0.64 * S, 0.20 * S, 0.065 * S, 0.10 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.30 * S, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.56 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const towerWinSpecs = [
        [1, 0.56, 0.0],
        [2, 0.34, -Math.PI * 0.68],
        [3, 0.76, Math.PI * 0.92]
    ];
    for (const [wi, frac, ang] of towerWinSpecs) {
        const wy = L.towerBaseY + L.shaftH * frac;
        const rWin = evalTowerRadius(wy) + 0.02 * S;
        const wx = Math.sin(ang) * rWin;
        const wz = Math.cos(ang) * rWin;
        const wf = makeMesh(`tower_win_frame_${wi}`, winFrameGeo, matStoneTrim);
        wf.position.set(wx, wy, wz);
        wf.rotation.y = ang;
        const wg = makeMesh(`tower_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(Math.sin(ang) * (rWin + 0.015 * S), wy, Math.cos(ang) * (rWin + 0.015 * S));
        wg.rotation.y = ang;
        const ws = makeMesh(`tower_win_sill_${wi}`, winSillGeo, matStoneTrim);
        ws.position.set(Math.sin(ang) * (rWin + 0.03 * S), wy - 0.33 * S, Math.cos(ang) * (rWin + 0.03 * S));
        ws.rotation.y = ang;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose();

    // 5. Corbelled Stone Gallery Deck & Wrought-Iron Balustrade
    const galleryGeo = makeLatheProfile([
        [0, 0],
        [L.rTop + 0.06 * S, 0],
        [L.rGallery * 0.94, L.galleryH * 0.45],
        [L.rGallery, L.galleryH * 0.72],
        [L.rGallery - 0.03 * S, L.galleryH],
        [0, L.galleryH]
    ], 20, null, 30);
    const galleryMesh = markNamedPart(makeMesh('lighthouse_gallery_deck', galleryGeo, matStoneTrim));
    galleryMesh.position.set(0, L.galleryY - 0.02 * S, 0);
    animGroup.add(galleryMesh);

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.34 * S, 0.32 * S, 0.03 * S, 1, 2.5));
    for (let c = 0; c < 8; c++) {
        const ang = (c / 8) * Math.PI * 2;
        const rCorb = L.rTop + 0.08 * S;
        const corb = makeMesh(`gallery_corbel_${c + 1}`, corbelGeo, matStoneTrim);
        corb.position.set(Math.sin(ang) * rCorb, L.galleryY - 0.14 * S, Math.cos(ang) * rCorb);
        corb.rotation.set(0, ang, 0);
        corb.rotateX(0.28);
        animGroup.add(corb);
    }
    corbelGeo.dispose();

    const rRail = L.rGallery - 0.10 * S;
    const railBaseY = L.galleryY + L.galleryH - 0.03 * S;
    const railH = 0.56 * S;
    const postGeo = makeRoundedBox(0.055 * S, railH, 0.055 * S, 0.014 * S, 1, 2.5);
    for (let p = 0; p < 12; p++) {
        const ang = (p / 12) * Math.PI * 2;
        const post = makeMesh(`gallery_post_${p + 1}`, postGeo, matIron);
        post.position.set(Math.sin(ang) * rRail, railBaseY + railH * 0.5, Math.cos(ang) * rRail);
        post.rotation.y = ang;
        animGroup.add(post);
    }
    postGeo.dispose();

    for (const [ri, ry] of [['top', railBaseY + railH - 0.03 * S], ['mid', railBaseY + railH * 0.45]]) {
        const railGeo = new THREE.TorusGeometry(rRail, 0.026 * S, 8, 24);
        railGeo.rotateX(Math.PI * 0.5);
        const rail = makeMesh(`gallery_handrail_${ri}`, railGeo, matIron);
        rail.position.set(0, ry, 0);
        animGroup.add(rail);
    }

    // 6. Lantern Room, Mullions, Glass Drum & Rotating Fresnel Beacon (rotor_pivot)
    const parapetGeo = makeLatheProfile([
        [0, 0], [L.rParapet, 0], [L.rParapet, L.parapetH * 0.88],
        [L.rParapet + 0.04 * S, L.parapetH], [0, L.parapetH]
    ], 18, null, 30);
    const parapetMesh = markNamedPart(makeMesh('lantern_parapet_base', parapetGeo, matStone));
    parapetMesh.position.set(0, L.galleryY + L.galleryH - 0.03 * S, 0);
    animGroup.add(parapetMesh);

    const glassBaseY = L.galleryY + L.galleryH + L.parapetH - 0.03 * S;
    const glassGeo = makeLatheProfile([
        [0, 0], [L.rLantern, 0], [L.rLantern, L.lanternH], [0, L.lanternH]
    ], 18, null, 40);
    const glassMesh = markNamedPart(makeMesh('lantern_glass_drum', glassGeo, matGlass, false));
    glassMesh.position.set(0, glassBaseY, 0);
    animGroup.add(glassMesh);

    const rMullion = L.rLantern + 0.025 * S;
    for (let m = 0; m < 8; m++) {
        const ang = (m / 8) * Math.PI * 2 + Math.PI / 8;
        const mx = Math.sin(ang) * rMullion;
        const mz = Math.cos(ang) * rMullion;
        makeStrutBetween(`lantern_mullion_${m + 1}`, [mx, glassBaseY, mz], [mx, glassBaseY + L.lanternH, mz], 0.028 * S, matIron, { parent: animGroup, embed: 0.04 * S });
    }

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [0, L.lanternMidY, 0], {
        role: 'beacon_rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y' }
    });

    const pedestalGeo = makeLatheProfile([
        [0, -L.lanternH * 0.48], [0.24 * S, -L.lanternH * 0.48],
        [0.18 * S, -0.22 * S], [0.26 * S, -0.18 * S], [0, -0.18 * S]
    ], 12, null, 30);
    const beaconPedestal = makeMesh('fresnel_pedestal', pedestalGeo, matBrass);
    rotorPivot.add(beaconPedestal);

    const coreGeo = makeLatheProfile([
        [0, -0.20 * S], [0.26 * S, -0.16 * S], [0.34 * S, 0],
        [0.26 * S, 0.16 * S], [0, 0.22 * S]
    ], 14, null, 35);
    const beaconCore = markNamedPart(makeMesh('fresnel_lamp_core', coreGeo, matBeaconGlow, false));
    rotorPivot.add(beaconCore);

    const bezelGeo = new THREE.TorusGeometry(0.24 * S, 0.036 * S, 8, 16);
    const lensGeo = makeLatheProfile([[0, 0], [0.21 * S, 0], [0.18 * S, 0.07 * S], [0, 0.09 * S]], 12, null, 30);
    for (const sgn of [-1, 1]) {
        const bezel = makeMesh(`fresnel_bezel_${sgn > 0 ? 'f' : 'b'}`, bezelGeo, matBrass);
        bezel.position.set(0, 0, sgn * 0.34 * S);
        const lens = makeMesh(`fresnel_lens_${sgn > 0 ? 'f' : 'b'}`, lensGeo, matBeaconGlow, false);
        lens.position.set(0, 0, sgn * 0.34 * S);
        lens.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        rotorPivot.add(bezel, lens);
    }
    bezelGeo.dispose(); lensGeo.dispose();

    // 7. Copper Cupola Dome, Cornice & Lightning Finial
    const cupolaGeo = makeLatheProfile([
        [0, 0],
        [L.rDome + 0.10 * S, 0],
        [L.rDome + 0.12 * S, 0.10 * S],
        [L.rDome * 0.94, 0.18 * S],
        [L.rDome * 0.78, L.domeH * 0.48],
        [L.rDome * 0.44, L.domeH * 0.80],
        [0.14 * S, L.domeH],
        [0, L.domeH]
    ], 20, null, 35);
    const cupolaMesh = markNamedPart(makeMesh('lighthouse_cupola_dome', cupolaGeo, matRoof));
    cupolaMesh.position.set(0, L.domeBaseY, 0);
    animGroup.add(cupolaMesh);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.13 * S, 0.16 * S], [0.18 * S, 0.28 * S],
        [0.06 * S, 0.40 * S], [0.025 * S, 0.82 * S], [0, 0.88 * S]
    ], 12, null, 30);
    const finialMesh = markNamedPart(makeMesh('lighthouse_finial_spire', finialGeo, matBrass));
    finialMesh.position.set(0, L.domeBaseY + L.domeH - 0.03 * S, 0);
    animGroup.add(finialMesh);

    // 8. Asymmetric Keeper's Cottage Annex (or Sleek Coastal Buttress Locker)
    let annexMesh = null;
    if (hasKeeperAnnex) {
        const annexBaseY = L.plinthH + L.padH - 0.02 * S;
        annexMesh = markNamedPart(makeMesh('keeper_cottage_walls', makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.06 * S, 2, 2.45, 0.94), matStone));
        annexMesh.position.set(L.annexX, annexBaseY + L.annexH * 0.5, L.annexZ);
        animGroup.add(annexMesh);

        const annexDado = makeMesh('keeper_cottage_dado', makeRoundedBox(L.annexW + 0.08 * S, 0.42 * S, L.annexD + 0.08 * S, 0.04 * S, 2, 2.5), matStoneTrim);
        annexDado.position.set(L.annexX, annexBaseY + 0.21 * S, L.annexZ);
        animGroup.add(annexDado);

        const aRoofW = L.annexW + 0.44 * S;
        const aRoofD = L.annexD + 0.46 * S;
        const aRoofBaseY = annexBaseY + L.annexH - 0.05 * S;
        const aRoof = markNamedPart(makeMesh('keeper_cottage_roof', makeFlaredRoof(aRoofW, L.annexPitchH, aRoofD, L.annexRoofThick, L.annexRoofSag, { ridgeAxis: 'x' }), matRoof));
        aRoof.position.set(L.annexX, aRoofBaseY, L.annexZ);
        animGroup.add(aRoof);

        const aRidge = makeMesh('keeper_cottage_ridge', makeRoundedBox(aRoofW + 0.08 * S, 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.5), matTimber);
        aRidge.position.set(L.annexX, aRoofBaseY + L.annexPitchH + 0.04 * S, L.annexZ);
        animGroup.add(aRidge);

        const gHalfD = L.annexD * 0.47;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -gHalfD + (k / 6) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.annexW * 0.47, gz, aRoofW, L.annexPitchH, aRoofD, L.annexRoofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableMesh = makeMesh('keeper_cottage_gable', makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S }), matStone);
        gableMesh.position.set(L.annexX + L.annexW * 0.44, aRoofBaseY, L.annexZ);
        animGroup.add(gableMesh);

        const chimX = L.annexX + L.annexW * 0.24;
        const chimZ = L.annexZ - L.annexD * 0.26;
        const chimH = L.annexH + L.annexPitchH + 0.28 * S;
        const chimney = markNamedPart(makeMesh('keeper_chimney', makeRoundedBox(0.42 * S, chimH, 0.42 * S, 0.04 * S, 2, 2.5, 0.90), matStoneTrim));
        chimney.position.set(chimX, annexBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('keeper_chimney_cap', makeRoundedBox(0.54 * S, 0.12 * S, 0.54 * S, 0.03 * S, 1, 2.5), matStoneTrim);
        chimCap.position.set(chimX, annexBaseY + chimH + 0.02 * S, chimZ);
        animGroup.add(chimney, chimCap);

        const cWinY = annexBaseY + 1.06 * S;
        const cWinZ = L.annexZ + L.annexD * 0.5 + 0.02 * S;
        const cWinFrame = makeMesh('keeper_win_frame', makeRecessedPanel(0.62 * S, 0.66 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S), matTimber);
        cWinFrame.position.set(L.annexX + 0.14 * S, cWinY, cWinZ);
        const cWinGlass = makeMesh('keeper_win_glass', makeRoundedBox(0.46 * S, 0.50 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        cWinGlass.position.set(L.annexX + 0.14 * S, cWinY, cWinZ + 0.015 * S);
        const cWinSill = makeMesh('keeper_win_sill', makeRoundedBox(0.74 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5), matStoneTrim);
        cWinSill.position.set(L.annexX + 0.14 * S, cWinY - 0.34 * S, cWinZ + 0.03 * S);
        animGroup.add(cWinFrame, cWinGlass, cWinSill);

        // Twin-Chain Hanging Harbor Lantern on Cottage Corner
        const armX = L.annexX + L.annexW * 0.44;
        const armY = annexBaseY + 1.56 * S;
        const armZ0 = L.annexZ + L.annexD * 0.44;
        const armZ1 = armZ0 + 0.44 * S;
        makeStrutBetween('harbor_lantern_arm', [armX, armY, armZ0], [armX, armY, armZ1], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const lampBody = markNamedPart(makeMesh('harbor_hanging_lantern', makeRoundedBox(0.18 * S, 0.26 * S, 0.18 * S, 0.03 * S, 1, 2.5), matGlow, false));
        lampBody.position.set(armX, armY - 0.28 * S, armZ1 - 0.08 * S);
        const lampCap = makeMesh('harbor_lantern_cap', makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
        lampCap.position.set(armX, armY - 0.13 * S, armZ1 - 0.08 * S);
        makeStrutBetween('harbor_lantern_chain', [armX, armY, armZ1 - 0.08 * S], [armX, armY - 0.12 * S, armZ1 - 0.08 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        animGroup.add(lampBody, lampCap);
    } else {
        const lockerBaseY = L.plinthH + L.padH - 0.02 * S;
        const locker = markNamedPart(makeMesh('coastal_oil_locker', makeRoundedBox(0.86 * S, 0.96 * S, 0.78 * S, 0.05 * S, 2, 2.45, 0.94), matStoneTrim));
        locker.position.set(L.rBase + 0.14 * S, lockerBaseY + 0.48 * S, -0.15 * S);
        const lockerLid = makeMesh('coastal_oil_locker_roof', makeRoundedBox(0.98 * S, 0.10 * S, 0.88 * S, 0.03 * S, 1, 2.5), matRoof);
        lockerLid.position.set(L.rBase + 0.14 * S, lockerBaseY + 0.98 * S, -0.15 * S);
        lockerLid.rotation.z = -0.16;
        animGroup.add(locker, lockerLid);
    }

    // 9. Coastal Boulders & Plump Vinyl Shrubs (Clamped Inside Plinth Footprint)
    const rockSpecs = [
        [1, -1.32 * S, 1.06 * S, 0.34 * S, 1.15, 0.78, 1.05],
        [2, -1.48 * S, -0.82 * S, 0.38 * S, 1.25, 0.85, 0.95],
        [3, plinthOffsetX + (hasKeeperAnnex ? 1.56 : 1.18) * S, 1.08 * S, 0.30 * S, 1.1, 0.75, 1.15]
    ];
    for (const [ri, rx, rz, rad, sx, sy, sz] of rockSpecs) {
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad, {
            wSeg: 8, hSeg: 6, amp: 0.16, scaleX: sx, scaleY: sy, scaleZ: sz, seed: ri * 17
        })));
        const rMesh = makeMesh(`coastal_boulder_${ri}`, rGeo, matRock);
        rMesh.position.set(rx, L.plinthH + rad * sy * 0.42, rz);
        rMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(rMesh);
    }

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.82, scaleZ: 1.12 });
    const bushCoords = [
        [-1.08 * S, 1.28 * S],
        [plinthOffsetX + (hasKeeperAnnex ? 1.22 : 1.05) * S, -1.24 * S]
    ];
    for (const [bi, [bx, bz]] of bushCoords.entries()) {
        const bush = makeMesh(`coastal_shrub_${bi + 1}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + L.padH + 0.12 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.padH, doorZ + 0.56 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.domeBaseY + L.domeH + 0.84 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('beacon_fx', rotorPivot, [0, 0, 0.42 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_lighthouse_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, galleryMesh, cupolaMesh], { name: 'col_lighthouse_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (annexMesh) {
        addAutoCollider(annexMesh, { name: 'col_keeper_annex', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}