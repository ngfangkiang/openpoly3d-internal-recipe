// Asset: elven_white_marble_spire | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Spiraling White-Marble Elven Spire with double-helix gold filigree, cantilevered starlight observatory, and moon-well terrace.

export const meta = {
    id: 'elven_white_marble_spire',
    name: 'Spiraling White-Marble Elven Spire',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['elven', 'spire', 'tower', 'marble', 'fantasy', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_celestial', options: ['ivory_celestial', 'moonstone_silver', 'autumn_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        spiralTurns: { type: 'number', group: 'structure', default: 2.0, min: 1.0, max: 3.0, step: 0.5 },
        hasObservatoryWing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory Celestial Spire', values: { colorway: 'ivory_celestial', accentColor: '', spireHeight: 1.0, spiralTurns: 2.0, hasObservatoryWing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sanctum Watchtower', values: { colorway: 'ivory_celestial', accentColor: '', spireHeight: 0.85, spiralTurns: 1.0, hasObservatoryWing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High Citadels Spire', values: { colorway: 'autumn_gilded', accentColor: '', spireHeight: 1.2, spiralTurns: 3.0, hasObservatoryWing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Moonspire', values: { colorway: 'moonstone_silver', accentColor: '#00E5FF', spireHeight: 1.05, spiralTurns: 2.5, hasObservatoryWing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slender Silver Needle', values: { colorway: 'moonstone_silver', accentColor: '#FF3B6B', spireHeight: 1.15, spiralTurns: 1.5, hasObservatoryWing: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['elven_moonwell_fountain', 'elven_arched_bridge', 'elven_starlight_lantern', 'elven_crystal_waystone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_celestial', 'moonstone_silver', 'autumn_gilded'], 'ivory_celestial');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 0.85, 1.2, 1.0);
    const spiralTurns = clamp(options.spiralTurns, 1.0, 3.0, 2.0);
    const hasObservatoryWing = options.hasObservatoryWing !== undefined ? Boolean(options.hasObservatoryWing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, spiralTurns, hasObservatoryWing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ivory_celestial: { marble: '#F3EFE6', stone: '#DDD7CA', roof: '#1F6E7A', trim: '#D8AB4E', foliage: '#4B9B5B', glow: '#4DE8FF' },
        moonstone_silver: { marble: '#EDF2F7', stone: '#C9D3DF', roof: '#2C497F', trim: '#C2CEDB', foliage: '#3B8A70', glow: '#00E5FF' },
        autumn_gilded: { marble: '#F6EEE2', stone: '#D8C7B2', roof: '#2E6650', trim: '#E0A83E', foliage: '#C97B3A', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_celestial;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireHeight,
        spiralTurns,
        hasObservatoryWing,
        rPlinth1: 3.15 * S,
        hPlinth1: 0.36 * S,
        rPlinth2: 2.58 * S,
        hPlinth2: 0.44 * S,
        rTowerBase: 1.66 * S,
        rTowerTop: 0.78 * S,
        towerH: 7.20 * S * spireHeight,
        galleryH: 1.50 * S,
        rGallery: 1.32 * S,
        roofH: 2.75 * S * spireHeight,
        finialH: 0.82 * S
    });

    const matMarble = makeMat('mat_elven_marble', 'primary_surface', {
        color: pal.marble, roughness: 0.62, metalness: 0.03,
        aoMode: 'warm', aoBottom: 0.78, aoTop: 1.0, weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_elven_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.68, aoTop: 1.0
    });
    const matRoof = makeMat('mat_elven_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.34, metalness: 0.14,
        microKind: 'roof_tiles', clearcoat: 0.25, clearcoatRoughness: 0.28
    });
    const matGold = makeMat('mat_elven_gold', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFoliage = makeMat('mat_elven_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.84, metalness: 0.02, aoMode: 'warm', aoBottom: 0.62
    });
    const matGlow = makeMat('mat_elven_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_celestial;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_marble) matByName.mat_elven_marble.color.set(p.marble);
        if (matByName.mat_elven_stone) matByName.mat_elven_stone.color.set(p.stone);
        if (matByName.mat_elven_roof) matByName.mat_elven_roof.color.set(p.roof);
        if (matByName.mat_elven_gold) matByName.mat_elven_gold.color.set(p.trim);
        if (matByName.mat_elven_foliage) matByName.mat_elven_foliage.color.set(p.foliage);
        if (matByName.mat_elven_crystal) {
            matByName.mat_elven_crystal.color.set(g);
            setDayEmissive(matByName.mat_elven_crystal, g, 0.28);
            setNightEmissive(matByName.mat_elven_crystal, g, 1.55);
        }
    });

    const evalTowerR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const base = L.rTowerBase * (1 - t) + L.rTowerTop * t;
        return base - 0.17 * S * Math.sin(Math.PI * t) + 0.14 * S * Math.pow(1 - t, 3);
    };

    const plinth1Geo = makeLatheProfile([
        [0, 0], [L.rPlinth1, 0], [L.rPlinth1, L.hPlinth1 - 0.06 * S],
        [L.rPlinth1 - 0.08 * S, L.hPlinth1], [0, L.hPlinth1]
    ], 16, null, 28);
    const plinth1 = markNamedPart(makeMesh('elven_plinth_base', plinth1Geo, matStone));
    animGroup.add(plinth1);

    const plinth2Y = L.hPlinth1 - 0.02 * S;
    const plinth2Geo = makeLatheProfile([
        [0, 0], [L.rPlinth2 + 0.08 * S, 0], [L.rPlinth2, L.hPlinth2 - 0.06 * S],
        [L.rPlinth2 - 0.06 * S, L.hPlinth2], [0, L.hPlinth2]
    ], 16, null, 28);
    const plinth2 = markNamedPart(makeMesh('elven_plinth_terrace', plinth2Geo, matMarble));
    plinth2.position.set(0, plinth2Y, 0);
    animGroup.add(plinth2);

    const terraceY = plinth2Y + L.hPlinth2;
    const plinthTrimRing = makeMesh('elven_terrace_trim_ring', makeLatheProfile([
        [L.rPlinth2 - 0.12 * S, 0], [L.rPlinth2 + 0.03 * S, 0],
        [L.rPlinth2 + 0.03 * S, 0.08 * S], [L.rPlinth2 - 0.12 * S, 0.08 * S]
    ], 24), matGold);
    plinthTrimRing.position.set(0, terraceY - 0.04 * S, 0);
    animGroup.add(plinthTrimRing);

    const towerBaseY = terraceY - 0.04 * S;
    const towerPts = [[0, 0]];
    const towerSegs = 18;
    for (let i = 0; i <= towerSegs; i++) {
        const u = i / towerSegs;
        towerPts.push([evalTowerR(u), u * L.towerH]);
    }
    towerPts.push([0, L.towerH]);
    const towerGeo = bakeConvexEdgeHighlight(makeLatheProfile(towerPts, 24, null, 45));
    const towerDrum = markNamedPart(makeMesh('elven_marble_spire_drum', towerGeo, matMarble));
    towerDrum.position.set(0, towerBaseY, 0);
    animGroup.add(towerDrum);

    const evalRadiusAtY = (y) => evalTowerR((y - towerBaseY) / L.towerH);
    const marbleRibbonGeo = wrapRibbonOnSurface(
        (y) => evalRadiusAtY(y) + 0.08 * S,
        towerBaseY + 0.36 * S,
        towerBaseY + L.towerH - 0.32 * S,
        { turns: L.spiralTurns, samples: 44, thickness: 0.18 * S, width: 0.42 * S, embed: 0.04 * S, startDeg: 24, profile: 'strap' }
    );
    const marbleRibbon = markNamedPart(makeMesh('elven_spiral_marble_rib', marbleRibbonGeo, matMarble));
    animGroup.add(marbleRibbon);

    const goldRibbonGeo = wrapRibbonOnSurface(
        (y) => evalRadiusAtY(y) + 0.055 * S,
        towerBaseY + 0.42 * S,
        towerBaseY + L.towerH - 0.24 * S,
        { turns: L.spiralTurns, samples: 44, thickness: 0.10 * S, width: 0.16 * S, embed: 0.025 * S, startDeg: 204, profile: 'strap' }
    );
    const goldRibbon = markNamedPart(makeMesh('elven_spiral_gold_filigree', goldRibbonGeo, matGold));
    animGroup.add(goldRibbon);

    for (let stepIdx = 0; stepIdx < 3; stepIdx++) {
        const sW = (1.76 - stepIdx * 0.16) * S;
        const sH = (terraceY / 3) * (stepIdx + 1);
        const sD = (0.36 + (2 - stepIdx) * 0.26) * S;
        const stepMesh = makeMesh(`elven_entry_step_${stepIdx + 1}`, makeRoundedBox(sW, sH, sD, 0.03 * S, 1, 2.5), matStone);
        stepMesh.position.set(0, sH * 0.5, L.rPlinth2 + 0.14 * S + (2 - stepIdx) * 0.18 * S);
        animGroup.add(stepMesh);
    }

    const entryZ = evalTowerR(0.08) + 0.20 * S;
    const entryPortal = markNamedPart(makeMesh(
        'elven_entry_vestibule',
        makeRecessedPanel(1.34 * S, 1.88 * S, 0.54 * S, 0.18 * S, 0.32 * S, 0.04 * S),
        matMarble
    ));
    entryPortal.position.set(0, terraceY + 0.94 * S, entryZ);
    animGroup.add(entryPortal);

    const sanctumDoor = makeMesh('elven_sanctum_door_glow', makeRoundedBox(0.86 * S, 1.44 * S, 0.08 * S, 0.03 * S, 1, 2.4), matGlow, false);
    sanctumDoor.position.set(0, terraceY + 0.88 * S, entryZ - 0.04 * S);
    animGroup.add(sanctumDoor);

    const archPts = [
        [-0.86 * S, 0], [-0.86 * S, 0.32 * S], [-0.54 * S, 0.78 * S],
        [0, 1.18 * S], [0.54 * S, 0.78 * S], [0.86 * S, 0.32 * S], [0.86 * S, 0]
    ];
    const entryArch = markNamedPart(makeMesh(
        'elven_entry_gable_arch',
        bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.56 * S, 0.04 * S, { axis: 'z', cornerRadius: 0.03 * S })),
        matMarble
    ));
    entryArch.position.set(0, terraceY + 1.84 * S, entryZ);
    animGroup.add(entryArch);

    const colGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.15 * S, 0.14 * S], [0.105 * S, 0.22 * S],
        [0.095 * S, 1.66 * S], [0.15 * S, 1.78 * S], [0.16 * S, 1.88 * S], [0, 1.88 * S]
    ], 12, null, 32);
    for (const sgn of [-1, 1]) {
        const col = makeMesh(`elven_entry_column_${sgn > 0 ? 'l' : 'r'}`, colGeo, matMarble);
        col.position.set(sgn * 0.78 * S, terraceY - 0.02 * S, entryZ + 0.22 * S);
        animGroup.add(col);
    }
    colGeo.dispose();

    const matMedallion = makeCanvasDecal('mat_elven_filigree_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.roof, primaryColor: pal.trim, accentColor: glowHex
        });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.24, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('elven_lintel_medallion', entryArch, matMedallion, [0.54 * S, 0.54 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.04 * S], surfaceOffset: 0.015 * S, parent: animGroup
    });

    const pierGeo = makeRoundedBox(0.36 * S, 1.56 * S, 0.44 * S, 0.05 * S, 2, 2.5, 0.86);
    const capGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.14 * S, 0.26 * S], [0, 0.48 * S]], 8, null, 24);
    const buttressAnglesDeg = [62, 122, 180, 238, 298];
    for (let bi = 0; bi < buttressAnglesDeg.length; bi++) {
        const ang = (buttressAnglesDeg[bi] * Math.PI) / 180;
        const rPier = 2.12 * S;
        const px = Math.sin(ang) * rPier;
        const pz = Math.cos(ang) * rPier;
        const pier = makeMesh(`elven_buttress_pier_${bi + 1}`, pierGeo, matMarble);
        pier.position.set(px, terraceY + 0.76 * S, pz);
        pier.rotation.y = ang;
        animGroup.add(pier);

        const cap = makeMesh(`elven_buttress_finial_${bi + 1}`, capGeo, matGold);
        cap.position.set(px, terraceY + 1.52 * S, pz);
        animGroup.add(cap);

        const uAttach = 0.36;
        const rAttach = evalTowerR(uAttach) - 0.08 * S;
        makeStrutBetween(
            `elven_flying_arch_${bi + 1}`,
            [px * 0.96, terraceY + 1.32 * S, pz * 0.96],
            [Math.sin(ang) * rAttach, towerBaseY + L.towerH * uAttach, Math.cos(ang) * rAttach],
            [0.10 * S, 0.085 * S],
            matMarble,
            { parent: animGroup, embed: 0.06 * S }
        );
    }
    pierGeo.dispose();
    capGeo.dispose();

    const winFrameGeo = makeRoundedBox(0.38 * S, 0.92 * S, 0.14 * S, 0.04 * S, 1, 2.4);
    const winGlassGeo = makeRoundedBox(0.24 * S, 0.74 * S, 0.08 * S, 0.02 * S, 1, 2.4);
    const windowSpecs = [
        { u: 0.28, deg: 180 }, { u: 0.42, deg: 90 }, { u: 0.42, deg: 270 },
        { u: 0.62, deg: 0 }, { u: 0.62, deg: 180 }, { u: 0.78, deg: 90 }, { u: 0.78, deg: 270 }
    ];
    for (let wi = 0; wi < windowSpecs.length; wi++) {
        const ws = windowSpecs[wi];
        const ang = (ws.deg * Math.PI) / 180;
        const wy = towerBaseY + L.towerH * ws.u;
        const wr = evalTowerR(ws.u) + 0.03 * S;
        const wf = makeMesh(`elven_lancet_frame_${wi + 1}`, winFrameGeo, matGold);
        wf.position.set(Math.sin(ang) * wr, wy, Math.cos(ang) * wr);
        wf.rotation.y = ang;
        const wg = makeMesh(`elven_lancet_glass_${wi + 1}`, winGlassGeo, matGlow, false);
        wg.position.set(Math.sin(ang) * (wr + 0.05 * S), wy, Math.cos(ang) * (wr + 0.05 * S));
        wg.rotation.y = ang;
        animGroup.add(wf, wg);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();

    const crownY = towerBaseY + L.towerH - 0.04 * S;
    const crownGeo = makeLatheProfile([
        [0, 0], [L.rTowerTop, 0], [L.rTowerTop + 0.16 * S, 0.14 * S],
        [L.rGallery, 0.34 * S], [L.rGallery - 0.04 * S, 0.44 * S], [0, 0.44 * S]
    ], 24, null, 28);
    const crownCornice = markNamedPart(makeMesh('elven_lotus_crown_deck', crownGeo, matMarble));
    crownCornice.position.set(0, crownY, 0);
    animGroup.add(crownCornice);

    const galleryY = crownY + 0.42 * S;
    const gColGeo = makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.08 * S, 0.14 * S],
        [0.075 * S, L.galleryH - 0.14 * S], [0.12 * S, L.galleryH], [0, L.galleryH]
    ], 10, null, 28);
    for (let ci = 0; ci < 6; ci++) {
        const ang = (ci / 6) * Math.PI * 2 + Math.PI / 6;
        const rCol = L.rGallery - 0.24 * S;
        const gCol = makeMesh(`elven_belfry_col_${ci + 1}`, gColGeo, matMarble);
        gCol.position.set(Math.sin(ang) * rCol, galleryY - 0.02 * S, Math.cos(ang) * rCol);
        animGroup.add(gCol);
    }
    gColGeo.dispose();

    const lanternCore = markNamedPart(makeMesh(
        'elven_starlight_lantern_core',
        makeLatheProfile([
            [0, 0], [0.46 * S, 0.12 * S], [0.52 * S, L.galleryH * 0.5],
            [0.44 * S, L.galleryH - 0.14 * S], [0, L.galleryH]
        ], 12, null, 36),
        matGlow,
        false
    ));
    lanternCore.position.set(0, galleryY, 0);
    animGroup.add(lanternCore);

    const roofBaseY = galleryY + L.galleryH - 0.04 * S;
    const roofRing = makeMesh('elven_belfry_architrave', makeLatheProfile([
        [0, 0], [L.rGallery - 0.12 * S, 0], [L.rGallery + 0.06 * S, 0.18 * S],
        [L.rGallery - 0.08 * S, 0.26 * S], [0, 0.26 * S]
    ], 24, null, 26), matGold);
    roofRing.position.set(0, roofBaseY - 0.06 * S, 0);
    animGroup.add(roofRing);

    const roofPts = [[0, 0]];
    for (let ri = 0; ri <= 12; ri++) {
        const u = ri / 12;
        const rr = (L.rGallery + 0.04 * S) * Math.pow(1 - u, 1.48) + 0.07 * S * (1 - u);
        roofPts.push([Math.max(0.06 * S, rr), u * L.roofH]);
    }
    roofPts.push([0, L.roofH]);
    const spireRoof = markNamedPart(makeMesh('elven_glazed_spire_roof', bakeConvexEdgeHighlight(makeLatheProfile(roofPts, 18, null, 34)), matRoof));
    spireRoof.position.set(0, roofBaseY + 0.16 * S, 0);
    animGroup.add(spireRoof);

    const roofTipY = roofBaseY + 0.16 * S + L.roofH;
    for (let rbi = 0; rbi < 6; rbi++) {
        const ang = (rbi / 6) * Math.PI * 2 + Math.PI / 6;
        makeStrutBetween(
            `elven_roof_rib_${rbi + 1}`,
            [Math.sin(ang) * (L.rGallery - 0.02 * S), roofBaseY + 0.22 * S, Math.cos(ang) * (L.rGallery - 0.02 * S)],
            [Math.sin(ang) * 0.09 * S, roofTipY - 0.08 * S, Math.cos(ang) * 0.09 * S],
            [0.045 * S, 0.025 * S],
            matGold,
            { parent: animGroup, embed: 0.04 * S }
        );
    }

    const calyx = makeMesh('elven_finial_calyx', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.24 * S, 0.22 * S], [0.12 * S, 0.34 * S], [0, 0.34 * S]
    ], 10), matGold);
    calyx.position.set(0, roofTipY - 0.06 * S, 0);
    animGroup.add(calyx);

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.28 * S, 0)));
    crystalGeo.scale(0.82, 1.55, 0.82);
    const finialCrystal = markNamedPart(makeMesh('elven_summit_crystal', crystalGeo, matGlow, false));
    finialCrystal.position.set(0, roofTipY + 0.56 * S, 0);
    animGroup.add(finialCrystal);
    crystalGeo.dispose();

    if (L.hasObservatoryWing) {
        const balcU = 0.54;
        const balcY = towerBaseY + L.towerH * balcU;
        const rBalcHost = evalTowerR(balcU);
        const balcX = rBalcHost + 0.56 * S;

        const balcDeck = markNamedPart(makeMesh(
            'elven_observatory_balcony',
            makeRoundedBox(1.24 * S, 0.22 * S, 1.38 * S, 0.05 * S, 2, 2.5),
            matMarble
        ));
        balcDeck.position.set(balcX, balcY, 0);
        animGroup.add(balcDeck);

        for (const dz of [-0.42 * S, 0.42 * S]) {
            makeStrutBetween(
                `elven_balcony_corbel_${dz > 0 ? 'f' : 'b'}`,
                [rBalcHost - 0.14 * S, balcY - 0.92 * S, dz * 0.72],
                [balcX + 0.36 * S, balcY - 0.06 * S, dz],
                [0.09 * S, 0.07 * S],
                matGold,
                { parent: animGroup, embed: 0.06 * S }
            );
        }

        const railPts = [
            [rBalcHost - 0.04 * S, balcY + 0.62 * S, -0.58 * S],
            [balcX + 0.46 * S, balcY + 0.62 * S, -0.56 * S],
            [balcX + 0.54 * S, balcY + 0.62 * S, 0],
            [balcX + 0.46 * S, balcY + 0.62 * S, 0.56 * S],
            [rBalcHost - 0.04 * S, balcY + 0.62 * S, 0.58 * S]
        ];
        const rail = makeMesh('elven_balcony_rail', makeTaperedTube(railPts, 0.045 * S, 20, 8), matGold);
        animGroup.add(rail);

        for (let pi = 1; pi <= 3; pi++) {
            const pt = railPts[pi];
            makeStrutBetween(
                `elven_balcony_baluster_${pi}`,
                [pt[0], balcY + 0.08 * S, pt[2]],
                [pt[0], pt[1], pt[2]],
                0.036 * S,
                matMarble,
                { parent: animGroup, embed: 0.03 * S }
            );
        }

        const astroBase = makeMesh('elven_astrolabe_pedestal', makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.12 * S, 0.42 * S], [0.18 * S, 0.52 * S], [0, 0.52 * S]
        ], 10), matGold);
        astroBase.position.set(balcX + 0.14 * S, balcY + 0.08 * S, 0);
        animGroup.add(astroBase);

        const ringGeo = new THREE.TorusGeometry(0.26 * S, 0.028 * S, 8, 20);
        const astroRing1 = makeMesh('elven_astrolabe_ring_a', ringGeo, matGold);
        astroRing1.position.set(balcX + 0.14 * S, balcY + 0.86 * S, 0);
        astroRing1.rotation.set(0.35, 0.4, 0.2);
        const astroRing2 = makeMesh('elven_astrolabe_ring_b', ringGeo, matGold);
        astroRing2.position.set(balcX + 0.14 * S, balcY + 0.86 * S, 0);
        astroRing2.rotation.set(-0.45, 1.2, 0.6);
        const astroOrb = makeMesh('elven_astrolabe_orb', new THREE.SphereGeometry(0.11 * S, 10, 8), matGlow, false);
        astroOrb.position.set(balcX + 0.14 * S, balcY + 0.86 * S, 0);
        animGroup.add(astroRing1, astroRing2, astroOrb);
        ringGeo.dispose();

        const wellX = -1.68 * S, wellZ = 1.26 * S;
        const wellBasin = markNamedPart(makeMesh('elven_moonwell_basin', makeLatheProfile([
            [0, 0], [0.54 * S, 0], [0.60 * S, 0.34 * S], [0.52 * S, 0.42 * S],
            [0.44 * S, 0.42 * S], [0.42 * S, 0.26 * S], [0, 0.26 * S]
        ], 14), matMarble));
        wellBasin.position.set(wellX, terraceY - 0.02 * S, wellZ);
        const wellWater = makeMesh('elven_moonwell_water', makeLatheProfile([
            [0, 0], [0.43 * S, 0], [0.43 * S, 0.06 * S], [0, 0.06 * S]
        ], 14), matGlow, false);
        wellWater.position.set(wellX, terraceY + 0.26 * S, wellZ);
        animGroup.add(wellBasin, wellWater);

        const archCurve = [
            [wellX - 0.46 * S, terraceY - 0.02 * S, wellZ],
            [wellX - 0.48 * S, terraceY + 1.15 * S, wellZ],
            [wellX - 0.12 * S, terraceY + 1.56 * S, wellZ],
            [wellX + 0.18 * S, terraceY + 1.48 * S, wellZ]
        ];
        animGroup.add(makeMesh('elven_lantern_arch', makeTaperedTube(archCurve, [0.055 * S, 0.045 * S, 0.036 * S, 0.03 * S], 18, 8), matGold));
        makeStrutBetween(
            'elven_lantern_chain',
            [wellX + 0.14 * S, terraceY + 1.48 * S, wellZ],
            [wellX + 0.14 * S, terraceY + 1.18 * S, wellZ],
            0.016 * S,
            matGold,
            { parent: animGroup, embed: 0.02 * S }
        );
        const hangLantern = makeMesh('elven_hanging_lantern', makeLatheProfile([
            [0, 0], [0.11 * S, 0.08 * S], [0.13 * S, 0.22 * S], [0.08 * S, 0.30 * S], [0, 0.34 * S]
        ], 8), matGlow, false);
        hangLantern.position.set(wellX + 0.14 * S, terraceY + 0.88 * S, wellZ);
        animGroup.add(hangLantern);
    }

    const brazierGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.14 * S, 0.26 * S], [0.24 * S, 0.56 * S],
        [0.18 * S, 0.62 * S], [0, 0.54 * S]
    ], 10);
    const emberGeo = new THREE.SphereGeometry(0.13 * S, 8, 6);
    for (const [bIdx, fx, fz] of [[1, -0.78, 0.72], [2, 0.78, 0.72], [3, -0.76, -0.76], [4, 0.76, -0.76]]) {
        const brazier = makeMesh(`elven_plinth_brazier_${bIdx}`, brazierGeo, matGold);
        placeOnPlinth(brazier, plinth1, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.03 * S });
        animGroup.add(brazier);
        const ember = makeMesh(`elven_brazier_ember_${bIdx}`, emberGeo, matGlow, false);
        ember.position.set(brazier.position.x, brazier.position.y + 0.60 * S, brazier.position.z);
        animGroup.add(ember);
    }
    brazierGeo.dispose();
    emberGeo.dispose();

    const shrubSpecs = [
        { x: 1.85 * S, z: 1.55 * S, r: 0.42 * S },
        { x: 2.15 * S, z: 1.18 * S, r: 0.30 * S },
        { x: -1.92 * S, z: -1.58 * S, r: 0.38 * S }
    ];
    for (let si = 0; si < shrubSpecs.length; si++) {
        const sp = shrubSpecs[si];
        const sGeo = makeSmoothBlob(sp.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15, seed: si + 7 });
        const shrub = makeMesh(`elven_terrace_shrub_${si + 1}`, sGeo, matFoliage);
        shrub.position.set(sp.x, terraceY + sp.r * 0.42, sp.z);
        shrub.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(shrub);
    }

    addSocket('front_entry', animGroup, [0, terraceY, L.rPlinth1 + 0.35 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, roofTipY + 0.96 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, roofTipY + 0.56 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinth1, { name: 'col_spire_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerDrum, { name: 'col_spire_shaft', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(spireRoof, { name: 'col_spire_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}