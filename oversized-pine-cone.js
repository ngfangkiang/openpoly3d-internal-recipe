// Asset: oversized_pine_cone | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi oversized woodland pine cone with Fibonacci-spiral scales,
// mossy stone plinth, amber resin droplets, and optional pine sprig & mushrooms.

export const meta = {
    id: 'oversized_pine_cone',
    name: 'Oversized Pine Cone',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_landmark', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['pine_cone', 'botanical', 'forest', 'woodland', 'oversized', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'autumn_cedar', options: ['autumn_cedar', 'frost_spruce', 'emerald_resin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coneHeight: { type: 'number', group: 'proportion', default: 2.3, min: 1.8, max: 2.8, step: 0.25 },
        scaleFlare: { type: 'number', group: 'proportion', default: 0.55, min: 0.25, max: 0.90, step: 0.15 },
        hasPineSprigAndMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Autumn Cedar Cone',
            values: { season: 'autumn_cedar', accentColor: '', coneHeight: 2.3, scaleFlare: 0.55, hasPineSprigAndMushrooms: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Closed Cone',
            values: { season: 'autumn_cedar', accentColor: '', coneHeight: 1.8, scaleFlare: 0.25, hasPineSprigAndMushrooms: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Giant Ancient Cone',
            values: { season: 'emerald_resin', accentColor: '', coneHeight: 2.8, scaleFlare: 0.90, hasPineSprigAndMushrooms: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Glowing Frost Resin',
            values: { season: 'frost_spruce', accentColor: '#FF9E2C', coneHeight: 2.3, scaleFlare: 0.70, hasPineSprigAndMushrooms: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Winter Spire',
            values: { season: 'frost_spruce', accentColor: '#00E5FF', coneHeight: 2.55, scaleFlare: 0.85, hasPineSprigAndMushrooms: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ancient_mossy_stump', 'giant_acorn_lantern', 'woodland_mushroom_cluster', 'hollow_oak_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['autumn_cedar', 'frost_spruce', 'emerald_resin'], 'autumn_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coneHeight = clamp(options.coneHeight, 1.8, 2.8, 2.3);
    const scaleFlare = clamp(options.scaleFlare, 0.25, 0.90, 0.55);
    const hasPineSprigAndMushrooms = options.hasPineSprigAndMushrooms !== undefined ? Boolean(options.hasPineSprigAndMushrooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, coneHeight, scaleFlare, hasPineSprigAndMushrooms, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        autumn_cedar: {
            scaleMain: '#9C6336', scaleDark: '#693E1E', coreBark: '#4E2E17',
            moss: '#56A846', pine: '#2E6F40', stone: '#78808C',
            mushroomCap: '#C9443A', mushroomStem: '#F5EAD6', glow: '#FF9E2C'
        },
        frost_spruce: {
            scaleMain: '#8A7464', scaleDark: '#5B493E', coreBark: '#42352D',
            moss: '#8CB89C', pine: '#3A7A68', stone: '#8B97A6',
            mushroomCap: '#4E7BB8', mushroomStem: '#EEF5FB', glow: '#5EE6FF'
        },
        emerald_resin: {
            scaleMain: '#7E5A34', scaleDark: '#4D371F', coreBark: '#3A2816',
            moss: '#4D9E42', pine: '#256638', stone: '#6D767E',
            mushroomCap: '#D48A32', mushroomStem: '#FFF4DE', glow: '#FFB833'
        }
    };
    const pal = PALETTES[season] || PALETTES.autumn_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.28 * S,
        plinthH: 0.26 * S,
        mossH: 0.16 * S,
        coneH: coneHeight * S,
        rCoreMax: (0.36 + 0.06 * scaleFlare) * S,
        scaleLen: (0.42 + 0.10 * scaleFlare) * S,
        scaleW: (0.28 + 0.04 * scaleFlare) * S,
        scaleT: 0.095 * S,
        coneTiltZ: -0.105,
        coneTiltX: 0.055,
        coneBaseY: 0.24 * S,
        scaleCount: Math.round(42 + (coneHeight - 1.8) * 14)
    });

    const matStone = makeMat('mat_cone_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matMoss = makeMat('mat_cone_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
    const matCoreBark = makeMat('mat_cone_core_bark', 'wood_natural', { color: pal.coreBark, roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    const matScaleMain = makeMat('mat_cone_scale_main', 'wood_natural', { color: pal.scaleMain, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matScaleDark = makeMat('mat_cone_scale_dark', 'wood_natural', { color: pal.scaleDark, roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matPine = makeMat('mat_cone_pine_needle', 'primary_surface', { color: pal.pine, roughness: 0.58, metalness: 0.03 });
    const matMushroomCap = makeMat('mat_cone_mushroom_cap', 'organic_skin', { color: pal.mushroomCap, roughness: 0.36, metalness: 0.04 });
    const matMushroomStem = makeMat('mat_cone_mushroom_stem', 'organic_skin', { color: pal.mushroomStem, roughness: 0.48, metalness: 0.02 });
    const matBronze = makeMat('mat_cone_bronze', 'metal_hardware', { color: '#C89B4B', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matAmberGlow = makeMat('mat_cone_amber_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.autumn_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cone_scale_main) matByName.mat_cone_scale_main.color.set(p.scaleMain);
        if (matByName.mat_cone_scale_dark) matByName.mat_cone_scale_dark.color.set(p.scaleDark);
        if (matByName.mat_cone_core_bark) matByName.mat_cone_core_bark.color.set(p.coreBark);
        if (matByName.mat_cone_moss) matByName.mat_cone_moss.color.set(p.moss);
        if (matByName.mat_cone_pine_needle) matByName.mat_cone_pine_needle.color.set(p.pine);
        if (matByName.mat_cone_stone) matByName.mat_cone_stone.color.set(p.stone);
        if (matByName.mat_cone_mushroom_cap) matByName.mat_cone_mushroom_cap.color.set(p.mushroomCap);
        if (matByName.mat_cone_mushroom_stem) matByName.mat_cone_mushroom_stem.color.set(p.mushroomStem);
        if (matByName.mat_cone_amber_glow) {
            matByName.mat_cone_amber_glow.color.set(g);
            setDayEmissive(matByName.mat_cone_amber_glow, g, 0.18);
            setNightEmissive(matByName.mat_cone_amber_glow, g, 1.55);
        }
    });

    // ---- 1. Grounded Woodland Plinth & Moss Mound ----
    const plinthGroup = makeGroup('woodland_plinth_group');
    animGroup.add(plinthGroup);

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.05 * S],
        [L.rPlinth * 0.98, L.plinthH * 0.68],
        [L.rPlinth * 0.91, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(24, 14), null, 45);
    const plinthMesh = markNamedPart(makeMesh('pine_cone_plinth', plinthGeo, matStone));
    plinthGroup.add(plinthMesh);

    const mossGeo = makeSmoothBlob(L.rPlinth * 0.84, {
        wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 7),
        amp: 0.08, freq: 2.2, scaleX: 1.0, scaleY: 0.24, scaleZ: 0.98, seed: 11
    });
    const mossMound = markNamedPart(makeMesh('forest_moss_mound', mossGeo, matMoss));
    mossMound.position.set(0, L.plinthH + 0.02 * S, 0);
    plinthGroup.add(mossMound);

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.16 * S, {
        wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.68, scaleZ: 1.0, seed: 23
    })), 0.10);
    for (const [pi, px, pz, pScale, pRotY] of [
        [1, 0.68 * S, 0.66 * S, 1.05, 0.4],
        [2, -0.78 * S, 0.42 * S, 0.85, 1.7],
        [3, 0.56 * S, -0.76 * S, 1.15, 2.8],
        [4, -0.62 * S, -0.68 * S, 0.92, 0.9]
    ]) {
        const peb = makeMesh(`plinth_pebble_${pi}`, pebbleGeo, matStone);
        peb.scale.setScalar(pScale);
        peb.position.set(px, L.plinthH + 0.06 * S * pScale, pz);
        peb.rotation.set(0.06, pRotY, -0.05);
        plinthGroup.add(peb);
    }
    pebbleGeo.dispose();

    const cradleRoot = makeMesh('cradle_bark_root', makeTaperedTube([
        [-0.58 * S, L.plinthH + 0.02 * S, -0.22 * S],
        [-0.36 * S, L.plinthH + 0.14 * S, 0.18 * S],
        [0.10 * S, L.plinthH + 0.16 * S, 0.44 * S],
        [0.48 * S, L.plinthH + 0.05 * S, 0.34 * S]
    ], [0.11 * S, 0.14 * S, 0.12 * S, 0.08 * S], lodSeg(12, 8), lodSeg(8, 6)), matCoreBark);
    plinthGroup.add(cradleRoot);

    // ---- 2. Oversized Pine Cone Core Spindle & Fibonacci Spiral Scales ----
    const coneBodyGroup = makeGroup('pine_cone_body_group');
    coneBodyGroup.position.set(0, L.coneBaseY, 0);
    coneBodyGroup.rotation.set(L.coneTiltX, 0, L.coneTiltZ);
    animGroup.add(coneBodyGroup);

    const evalCoreR = (t) => {
        const u = Math.max(0, Math.min(1, t));
        const profile = Math.sin(Math.pow(u, 0.72) * Math.PI);
        return L.rCoreMax * (0.18 + 0.82 * profile);
    };

    const corePts = [[0, -0.06 * S]];
    for (let k = 0; k <= 12; k++) {
        const t = k / 12;
        corePts.push([evalCoreR(t), t * L.coneH]);
    }
    corePts.push([0, L.coneH + 0.05 * S]);
    const coreMesh = markNamedPart(makeMesh('pine_cone_core', makeLatheProfile(corePts, lodSeg(16, 10), null, 50), matCoreBark));
    coneBodyGroup.add(coreMesh);

    const baseStem = markNamedPart(makeMesh('pine_cone_peduncle', makeTaperedTube([
        [0, 0.08 * S, 0],
        [0.03 * S, -0.04 * S, -0.04 * S],
        [0.08 * S, -0.14 * S, -0.10 * S]
    ], [0.15 * S, 0.13 * S, 0.10 * S], 6, 8), matCoreBark));
    coneBodyGroup.add(baseStem);

    const crownBud = markNamedPart(makeMesh('pine_cone_crown_bud', makeLatheProfile([
        [0, 0],
        [0.14 * S, 0.02 * S],
        [0.16 * S, 0.09 * S],
        [0.10 * S, 0.19 * S],
        [0.04 * S, 0.25 * S],
        [0, 0.27 * S]
    ], lodSeg(10, 8), null, 45), matScaleMain));
    crownBud.position.set(0, L.coneH - 0.05 * S, 0);
    coneBodyGroup.add(crownBud);

    const scalePath = [
        [0, 0, 0],
        [0, 0.02 * S, L.scaleLen * 0.36],
        [0, 0.055 * S, L.scaleLen * 0.78],
        [0, 0.022 * S, L.scaleLen]
    ];
    const scaleStations = [
        { t: 0.0, profile: 'rect', scaleX: L.scaleW * 0.36, scaleY: L.scaleT * 0.45 },
        { t: 0.42, profile: 'rect', scaleX: L.scaleW * 0.86, scaleY: L.scaleT * 0.74 },
        { t: 0.80, profile: 'rect', scaleX: L.scaleW * 1.0, scaleY: L.scaleT * 1.0 },
        { t: 1.0, profile: 'rect', scaleX: L.scaleW * 0.34, scaleY: L.scaleT * 0.50 }
    ];
    const scaleGeo = bakeConvexEdgeHighlight(makeLoftSurface(scalePath, scaleStations, {
        tubularSeg: lodSeg(5, 4),
        radialSeg: lodSeg(8, 6),
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    }), 0.14);

    const goldenAngle = 2.399963229728653;
    const amberAnchors = [];
    for (let i = 0; i < L.scaleCount; i++) {
        const t = 0.07 + (i / (L.scaleCount - 1)) * 0.86;
        const y = t * L.coneH;
        const rCore = evalCoreR(t);
        const ang = i * goldenAngle;

        const sizeEnvelope = 0.52 + 0.54 * Math.sin(Math.pow(t, 0.78) * Math.PI);
        const flareCurve = (1.0 - t) * (0.35 + 0.65 * scaleFlare) - 0.18;
        const pitchUpRad = -0.18 - t * 0.86 + flareCurve * 0.58;

        const rAttach = Math.max(0.04 * S, rCore - 0.06 * S);
        const scaleMat = (i % 3 === 0 || t < 0.22) ? matScaleDark : matScaleMain;
        const bract = makeMesh(`cone_scale_${i + 1}`, scaleGeo, scaleMat);
        bract.position.set(Math.sin(ang) * rAttach, y, Math.cos(ang) * rAttach);
        bract.rotation.order = 'YXZ';
        bract.rotation.y = ang + (rand() - 0.5) * 0.07;
        bract.rotation.x = pitchUpRad + (rand() - 0.5) * 0.05;
        bract.rotation.z = (rand() - 0.5) * 0.06;
        bract.scale.set(sizeEnvelope, sizeEnvelope * 0.92, sizeEnvelope);
        coneBodyGroup.add(bract);

        if (i === Math.floor(L.scaleCount * 0.28) ||
            i === Math.floor(L.scaleCount * 0.44) ||
            i === Math.floor(L.scaleCount * 0.56) ||
            i === Math.floor(L.scaleCount * 0.68) ||
            i === Math.floor(L.scaleCount * 0.79)) {
            const rDrop = rCore + L.scaleLen * sizeEnvelope * 0.58;
            amberAnchors.push([Math.sin(ang) * rDrop, y + 0.04 * S, Math.cos(ang) * rDrop, ang]);
        }
    }
    scaleGeo.dispose();

    // ---- 3. Localized Glowing Amber Resin Droplets (<= 10% Accent) ----
    const resinGeo = makeLatheProfile([
        [0, 0],
        [0.046 * S, 0.015 * S],
        [0.056 * S, 0.052 * S],
        [0.036 * S, 0.105 * S],
        [0.014 * S, 0.145 * S],
        [0, 0.16 * S]
    ], lodSeg(10, 6), null, 55);
    for (const [ai, [ax, ay, az, aang]] of amberAnchors.entries()) {
        const drop = makeMesh(`amber_resin_drop_${ai + 1}`, resinGeo, matAmberGlow, false);
        drop.position.set(ax, ay, az);
        drop.rotation.set(0.18, aang, -0.14);
        coneBodyGroup.add(drop);
    }
    resinGeo.dispose();

    // ---- 4. Carved Botanical Trail Marker Plaque (512px Canvas Decal) ----
    const markerX = -0.52 * S, markerZ = 0.72 * S;
    const markerStake = makeMesh('trail_marker_stake', makeTaperedTube([
        [markerX, L.plinthH - 0.02 * S, markerZ],
        [markerX, L.plinthH + 0.34 * S, markerZ - 0.02 * S]
    ], [0.055 * S, 0.042 * S], 6, 8), matCoreBark);
    plinthGroup.add(markerStake);

    const plaqueBezel = makeMesh('trail_marker_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.38 * S, 0.06 * S, 0.17 * S, 2, 2.4)), matBronze);
    plaqueBezel.position.set(markerX, L.plinthH + 0.36 * S, markerZ + 0.01 * S);
    plaqueBezel.rotation.set(-0.22, -0.34, 0);
    plinthGroup.add(plaqueBezel);

    const plaqueFace = markNamedPart(makeMesh('trail_marker_face', makeRoundedBox(0.33 * S, 0.33 * S, 0.05 * S, 0.14 * S, 2, 2.4), matScaleDark));
    plaqueFace.position.set(markerX - 0.008 * S, L.plinthH + 0.365 * S, markerZ + 0.032 * S);
    plaqueFace.rotation.set(-0.22, -0.34, 0);
    plinthGroup.add(plaqueFace);

    const botanicalDecalMat = makeCanvasDecal('mat_botanical_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#4B2E19';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 16;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#7ED96B';
        ctx2d.lineWidth = 10;
        ctx2d.lineCap = 'round';
        for (const aDeg of [-38, -18, 0, 18, 38]) {
            const rad = (aDeg - 90) * Math.PI / 180;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.62);
            ctx2d.lineTo(w * 0.5 + Math.cos(rad) * w * 0.28, h * 0.62 + Math.sin(rad) * h * 0.32);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PINUS', w * 0.5, h * 0.77, w * 0.62);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('trail_marker_emblem', plaqueFace, botanicalDecalMat, [0.27 * S, 0.27 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: plinthGroup
    });

    // ---- 5. Hero Asymmetric Pine Needle Sprig & Woodland Mushrooms ----
    if (hasPineSprigAndMushrooms) {
        const sprigGroup = makeGroup('pine_sprig_group');
        animGroup.add(sprigGroup);

        const twigPts = [
            [0.16 * S, L.plinthH + 0.08 * S, -0.06 * S],
            [0.54 * S, L.plinthH + 0.26 * S, 0.12 * S],
            [0.86 * S, L.plinthH + 0.56 * S, 0.28 * S],
            [1.04 * S, L.plinthH + 0.94 * S, 0.20 * S]
        ];
        const twigMesh = markNamedPart(makeMesh('pine_sprig_twig', makeTaperedTube(twigPts, [0.075 * S, 0.058 * S, 0.042 * S, 0.024 * S], lodSeg(10, 6), 8), matCoreBark));
        sprigGroup.add(twigMesh);

        const puffGeo = makeSmoothBlob(0.24 * S, {
            wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6),
            amp: 0.16, freq: 3.4, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.35, seed: 37
        });
        for (const [ni, nx, ny, nz, nScale, nRx, nRy] of [
            [1, 0.62 * S, L.plinthH + 0.34 * S, 0.24 * S, 1.05, -0.25, 0.45],
            [2, 0.82 * S, L.plinthH + 0.52 * S, 0.40 * S, 0.96, -0.35, 0.95],
            [3, 0.96 * S, L.plinthH + 0.72 * S, 0.18 * S, 1.10, -0.45, -0.35],
            [4, 1.06 * S, L.plinthH + 0.98 * S, 0.22 * S, 0.92, -0.60, 0.30],
            [5, 0.74 * S, L.plinthH + 0.66 * S, 0.06 * S, 0.84, -0.30, -0.90]
        ]) {
            const puff = makeMesh(`pine_needle_puff_${ni}`, puffGeo, matPine);
            puff.position.set(nx, ny, nz);
            puff.rotation.set(nRx, nRy, 0.12);
            puff.scale.setScalar(nScale);
            sprigGroup.add(puff);
        }
        puffGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0],
            [0.18 * S, 0.01 * S],
            [0.24 * S, 0.05 * S],
            [0.22 * S, 0.13 * S],
            [0.14 * S, 0.19 * S],
            [0, 0.21 * S]
        ], lodSeg(14, 10), null, 45);
        const spotGeo = makeSmoothBlob(0.032 * S, { wSeg: 6, hSeg: 5, amp: 0.06, scaleY: 0.55 });

        for (const [mi, mx, mz, mH, mS, leanX, leanZ] of [
            [1, -0.78 * S, -0.06 * S, 0.34 * S, 1.08, -0.08, 0.12],
            [2, -0.58 * S, -0.36 * S, 0.24 * S, 0.78, 0.10, -0.08],
            [3, -0.90 * S, 0.22 * S, 0.19 * S, 0.64, -0.14, -0.10]
        ]) {
            const stem = makeMesh(`mushroom_stem_${mi}`, makeTaperedTube([
                [mx, L.plinthH - 0.02 * S, mz],
                [mx + leanX * 0.25 * S, L.plinthH + mH * 0.55, mz + leanZ * 0.25 * S],
                [mx + leanX * 0.45 * S, L.plinthH + mH, mz + leanZ * 0.45 * S]
            ], [0.072 * S * mS, 0.055 * S * mS, 0.048 * S * mS], 6, 8), matMushroomStem);
            const cap = markNamedPart(makeMesh(`mushroom_cap_${mi}`, capGeo, matMushroomCap));
            cap.position.set(mx + leanX * 0.45 * S, L.plinthH + mH - 0.04 * S * mS, mz + leanZ * 0.45 * S);
            cap.rotation.set(leanZ * 0.8, mi * 1.1, -leanX * 0.8);
            cap.scale.setScalar(mS);
            sprigGroup.add(stem, cap);

            for (let si = 0; si < 3; si++) {
                const sa = si * 2.1 + mi * 0.7;
                const spot = makeMesh(`mushroom_spot_${mi}_${si + 1}`, spotGeo, matMushroomStem, false);
                spot.position.set(
                    cap.position.x + Math.cos(sa) * 0.13 * S * mS,
                    cap.position.y + 0.14 * S * mS,
                    cap.position.z + Math.sin(sa) * 0.13 * S * mS
                );
                spot.scale.setScalar(mS);
                sprigGroup.add(spot);
            }
        }
        capGeo.dispose();
        spotGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    const apexWorldX = -Math.sin(L.coneTiltZ) * (L.coneH + 0.22 * S);
    const apexWorldY = L.coneBaseY + Math.cos(L.coneTiltZ) * Math.cos(L.coneTiltX) * (L.coneH + 0.22 * S);
    const apexWorldZ = Math.sin(L.coneTiltX) * (L.coneH + 0.22 * S);

    addSocket('front_entry', animGroup, [0, L.plinthH + 0.04 * S, L.rPlinth * 0.88], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [apexWorldX, apexWorldY, apexWorldZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, [0.46 * S, L.coneBaseY + L.coneH * 0.56, 0.34 * S], [0, 0.65, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthGroup, { name: 'col_pine_cone_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(coneBodyGroup, { name: 'col_pine_cone_body', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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