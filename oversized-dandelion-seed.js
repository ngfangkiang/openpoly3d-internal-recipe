// Asset: oversized_dandelion_seed | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Giant vinyl-chibi dandelion seed diorama with mossy meadow plinth, ribbed achene hull, curved rostrum stalk, and two-tier swaying silk pappus parachute.
// Rig: static_diorama with zeroed canopy_pappus_pivot sway joint, plinth emblem decal, and asymmetric crystal dewdrops & sprouts.

export const meta = {
    id: 'oversized_dandelion_seed',
    name: 'Oversized Dandelion Seed',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_landmark', 'ambient_sway', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['dandelion', 'seed', 'giant_plant', 'meadow', 'nature', 'fantasy_flora', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_cream', options: ['meadow_cream', 'golden_autumn', 'moonlit_fae'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 2.05, step: 0.15 },
        pappusSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.22, step: 0.08 },
        hasDewAndSprouts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Cream Seed', values: { colorway: 'meadow_cream', accentColor: '', stalkHeight: 1.55, pappusSpread: 1.0, hasDewAndSprouts: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sprout Seed', values: { colorway: 'meadow_cream', accentColor: '', stalkHeight: 1.15, pappusSpread: 0.78, hasDewAndSprouts: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Parachute', values: { colorway: 'golden_autumn', accentColor: '', stalkHeight: 2.05, pappusSpread: 1.22, hasDewAndSprouts: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Bioluminescent Seed', values: { colorway: 'moonlit_fae', accentColor: '#00E5FF', stalkHeight: 1.65, pappusSpread: 1.06, hasDewAndSprouts: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Amber Spire Seed', values: { colorway: 'golden_autumn', accentColor: '#FF9E2C', stalkHeight: 1.85, pappusSpread: 0.86, hasDewAndSprouts: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_clover_canopy', 'dewdropped_moss_boulder', 'glowing_meadow_mushroom_cluster', 'fairy_acorn_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_cream', 'golden_autumn', 'moonlit_fae'], 'meadow_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkHeight = clamp(options.stalkHeight, 1.15, 2.05, 1.55);
    const pappusSpread = clamp(options.pappusSpread, 0.78, 1.22, 1.0);
    const hasDewAndSprouts = options.hasDewAndSprouts !== undefined ? Boolean(options.hasDewAndSprouts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stalkHeight, pappusSpread, hasDewAndSprouts, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        meadow_cream: {
            soil: '#6E5038', moss: '#56A846', pebble: '#848C96',
            hull: '#9C6B3F', rib: '#C99B63', stalk: '#D8C79E',
            silk: '#F4EFE4', puff: '#FFFDF7', leaf: '#3B8C5A',
            dew: '#B8ECFF', glow: '#FFBE42'
        },
        golden_autumn: {
            soil: '#62422B', moss: '#8A9B3B', pebble: '#7F7870',
            hull: '#8A4E27', rib: '#D49A48', stalk: '#E0B979',
            silk: '#F7E7CE', puff: '#FFF3DC', leaf: '#B86E2E',
            dew: '#FFE4A8', glow: '#FF9E2C'
        },
        moonlit_fae: {
            soil: '#46495C', moss: '#3B7F78', pebble: '#687488',
            hull: '#5E5378', rib: '#9A8CC2', stalk: '#BFCBE0',
            silk: '#E4F3FF', puff: '#F4FAFF', leaf: '#2E6F6A',
            dew: '#9CEEFF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 0.96 * S,
        plinthH: 0.28 * S,
        plinthTopY: 0.24 * S,
        rAchene: 0.24 * S,
        acheneH: 0.72 * S,
        acheneBaseY: 0.20 * S,
        stalkH: stalkHeight * S,
        rStalkBase: 0.052 * S,
        rStalkTop: 0.036 * S,
        rCalyx: 0.16 * S,
        calyxH: 0.14 * S,
        rPappus: 1.08 * pappusSpread * S,
        pappusDomeH: 0.78 * pappusSpread * S,
        rPuffOuter: 0.145 * S,
        rPuffInner: 0.115 * S,
        rDew: 0.095 * S,
        emblemW: 0.42 * S,
        emblemH: 0.11 * S,
        emblemDecalSize: 0.30 * S,
        hasDewAndSprouts
    });

    const matSoil = makeMat('mat_seed_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matMoss = makeMat('mat_seed_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
    const matPebble = makeMat('mat_seed_pebble', 'stone_mineral', { color: pal.pebble, roughness: 0.84, metalness: 0.03, microKind: 'stone' });
    const matHull = makeMat('mat_seed_hull', 'wood_natural', { color: pal.hull, roughness: 0.74, metalness: 0.03, microKind: 'bark' });
    const matRib = makeMat('mat_seed_rib', 'secondary_trim', { color: pal.rib, roughness: 0.56, metalness: 0.08 });
    const matStalk = makeMat('mat_seed_stalk', 'organic_skin', { color: pal.stalk, roughness: 0.48, metalness: 0.04 });
    const matSilk = makeMat('mat_seed_silk', 'cloth_accent', { color: pal.silk, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matPuff = makeMat('mat_seed_puff', 'primary_surface', { color: pal.puff, roughness: 0.88, metalness: 0.01 });
    const matLeaf = makeMat('mat_seed_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.68, metalness: 0.02 });
    const matDew = makeMat('mat_seed_dew', 'glass_clear', {
        color: pal.dew, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_seed_pollen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seed_soil) matByName.mat_seed_soil.color.set(p.soil);
        if (matByName.mat_seed_moss) matByName.mat_seed_moss.color.set(p.moss);
        if (matByName.mat_seed_pebble) matByName.mat_seed_pebble.color.set(p.pebble);
        if (matByName.mat_seed_hull) matByName.mat_seed_hull.color.set(p.hull);
        if (matByName.mat_seed_rib) matByName.mat_seed_rib.color.set(p.rib);
        if (matByName.mat_seed_stalk) matByName.mat_seed_stalk.color.set(p.stalk);
        if (matByName.mat_seed_silk) matByName.mat_seed_silk.color.set(p.silk);
        if (matByName.mat_seed_puff) matByName.mat_seed_puff.color.set(p.puff);
        if (matByName.mat_seed_leaf) matByName.mat_seed_leaf.color.set(p.leaf);
        if (matByName.mat_seed_dew) matByName.mat_seed_dew.color.set(p.dew);
        if (matByName.mat_seed_pollen_glow) {
            matByName.mat_seed_pollen_glow.color.set(g);
            setDayEmissive(matByName.mat_seed_pollen_glow, g, 0.24);
            setNightEmissive(matByName.mat_seed_pollen_glow, g, 1.45);
        }
    });

    // 1. Mossy Meadow Plinth & Stepping Stones
    const soilGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.34],
        [L.rPlinth * 0.96, L.plinthH * 0.72],
        [L.rPlinth * 0.84, L.plinthH * 0.88],
        [0, L.plinthH * 0.92]
    ], 22);
    const soilPlinth = markNamedPart(makeMesh('meadow_soil_plinth', soilGeo, matSoil));
    animGroup.add(soilPlinth);

    const turfGeo = makeSmoothBlob(L.rPlinth * 0.88, { wSeg: 14, hSeg: 10, amp: 0.055, freq: 2.2, scaleX: 1.02, scaleY: 0.22, scaleZ: 0.98, seed: 11 });
    const turfCap = markNamedPart(makeMesh('meadow_moss_cap', turfGeo, matMoss));
    turfCap.position.set(0, L.plinthH * 0.78, 0);
    animGroup.add(turfCap);

    const pebbleConfigs = [
        [0.54 * S, 0.26 * S, 0.14 * S, 1.25, 0.56, 0.95, 0.25],
        [-0.58 * S, -0.22 * S, 0.16 * S, 1.15, 0.62, 1.10, -0.45],
        [0.36 * S, -0.52 * S, 0.12 * S, 1.20, 0.58, 0.88, 0.80]
    ];
    for (let i = 0; i < pebbleConfigs.length; i++) {
        const [px, pz, pr, sx, sy, sz, ry] = pebbleConfigs[i];
        const pGeo = makeSmoothBlob(pr, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + i });
        const peb = makeMesh(`meadow_pebble_${i + 1}`, pGeo, matPebble);
        peb.position.set(px, L.plinthTopY + pr * sy * 0.36, pz);
        peb.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
        animGroup.add(peb);
    }

    const emblemStone = markNamedPart(makeMesh(
        'meadow_emblem_stone',
        bakeConvexEdgeHighlight(makeRoundedBox(L.emblemW, L.emblemH, L.emblemW, 0.032 * S, 2, 2.4)),
        matPebble
    ));
    emblemStone.position.set(-0.36 * S, L.plinthTopY + L.emblemH * 0.36, 0.44 * S);
    emblemStone.rotation.y = 0.24;
    animGroup.add(emblemStone);

    const emblemMat = makeCanvasDecal('mat_dandelion_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#5B6470', primaryColor: '#F4EFE4', accentColor: glowHex
        });
        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.5);
        ctx2d.strokeStyle = '#FFFDF7';
        ctx2d.lineWidth = w * 0.022;
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(Math.cos(ang) * w * 0.08, Math.sin(ang) * h * 0.08);
            ctx2d.lineTo(Math.cos(ang) * w * 0.28, Math.sin(ang) * h * 0.28);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(0, 0, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.40, metalness: 0.16 });
    mountSurfaceDecal('dandelion_plinth_emblem', emblemStone, emblemMat, [L.emblemDecalSize, L.emblemDecalSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 2. Sculpted Giant Achene (Seed Hull) + Botanical Ribs + Collar
    const acheneGeo = makeLatheProfile([
        [0, 0],
        [L.rAchene * 0.42, L.acheneH * 0.06],
        [L.rAchene * 0.86, L.acheneH * 0.24],
        [L.rAchene, L.acheneH * 0.46],
        [L.rAchene * 0.90, L.acheneH * 0.70],
        [L.rAchene * 0.58, L.acheneH * 0.88],
        [L.rAchene * 0.34, L.acheneH],
        [0, L.acheneH * 1.02]
    ], 16);
    const acheneBody = markNamedPart(makeMesh('dandelion_achene_hull', acheneGeo, matHull));
    acheneBody.position.set(0, L.acheneBaseY, 0);
    animGroup.add(acheneBody);

    const evalAcheneRadius = (u) => {
        if (u < 0.46) return L.rAchene * (0.42 + 0.58 * Math.sin((u / 0.46) * Math.PI * 0.5));
        const t = (u - 0.46) / 0.54;
        return L.rAchene * (1.0 - 0.64 * t * t);
    };
    const ribCount = 8;
    for (let r = 0; r < ribCount; r++) {
        const ang = (r / ribCount) * Math.PI * 2;
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 5; k++) {
            const u = 0.08 + (k / 5) * 0.86;
            const rad = evalAcheneRadius(u) + 0.008 * S;
            pts.push([Math.cos(ang) * rad, L.acheneBaseY + u * L.acheneH, Math.sin(ang) * rad]);
            rads.push((0.020 + 0.012 * Math.sin(u * Math.PI)) * S);
        }
        const ribGeo = makeTaperedTube(pts, rads, 8, 6);
        const ribMesh = makeMesh(`achene_rib_${r + 1}`, ribGeo, matRib);
        animGroup.add(ribMesh);
    }

    const collarY = L.acheneBaseY + L.acheneH * 0.94;
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rAchene * 0.44, 0.02 * S],
        [L.rAchene * 0.54, 0.06 * S],
        [L.rAchene * 0.38, 0.11 * S],
        [L.rStalkBase * 1.15, 0.15 * S],
        [0, 0.16 * S]
    ], 14);
    const acheneCollar = markNamedPart(makeMesh('achene_crown_collar', collarGeo, matRib));
    acheneCollar.position.set(0, collarY, 0);
    animGroup.add(acheneCollar);

    // 3. Curved Rostrum Stalk (Beak)
    const stalkStartY = collarY + 0.10 * S;
    const stalkTopPos = [0.06 * S, stalkStartY + L.stalkH, 0.04 * S];
    const stalkPts = [
        [0, stalkStartY, 0],
        [-0.03 * S, stalkStartY + L.stalkH * 0.34, 0.02 * S],
        [0.04 * S, stalkStartY + L.stalkH * 0.68, 0.05 * S],
        stalkTopPos
    ];
    const stalkGeo = makeTaperedTube(
        stalkPts,
        [L.rStalkBase, L.rStalkBase * 0.86, L.rStalkTop * 1.06, L.rStalkTop],
        12, 8
    );
    const mainStalk = markNamedPart(makeMesh('dandelion_rostrum_stalk', stalkGeo, matStalk));
    animGroup.add(mainStalk);

    // 4. Zeroed Sway Pivot for Giant Pappus Parachute Canopy
    const canopyPappusPivot = mountPivotAtLocal('canopy_pappus_pivot', animGroup, stalkTopPos, {
        role: 'canopy_sway',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-360, 360], z: [-12, 12] },
        idleMotion: { swayAmpDeg: 4.2, swayHz: 0.45, spinRpm: 1.8, spinAxis: 'y' }
    });

    const calyxGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rStalkTop * 1.1, -0.03 * S],
        [L.rCalyx * 0.82, 0.02 * S],
        [L.rCalyx, L.calyxH * 0.56],
        [L.rCalyx * 0.74, L.calyxH],
        [0, L.calyxH * 0.88]
    ], 16);
    const calyxHub = markNamedPart(makeMesh('pappus_calyx_hub', calyxGeo, matRib));
    canopyPappusPivot.add(calyxHub);

    const pollenCoreGeo = makeSmoothBlob(L.rCalyx * 0.62, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.0, seed: 7 });
    const pollenCore = markNamedPart(makeMesh('pappus_pollen_core', pollenCoreGeo, matGlow, false));
    pollenCore.position.set(0, L.calyxH * 0.92, 0);
    canopyPappusPivot.add(pollenCore);

    // Outer Tier: 12 Arching Silk Filaments + Plump Vinyl-Chibi Cotton Puffs
    const outerCount = 12;
    const outerPuffGeo = makeSmoothBlob(L.rPuffOuter, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.08, scaleY: 0.86, scaleZ: 1.04, seed: 42 });
    for (let i = 0; i < outerCount; i++) {
        const ang = (i / outerCount) * Math.PI * 2 + (rand() - 0.5) * 0.06;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const jitterR = L.rPappus * (0.94 + (i % 2) * 0.08);
        const jitterH = L.pappusDomeH * (0.64 + (i % 3) * 0.05);
        const tipPos = [ca * jitterR, jitterH, sa * jitterR];
        const filPts = [
            [ca * L.rCalyx * 0.45, L.calyxH * 0.52, sa * L.rCalyx * 0.45],
            [ca * jitterR * 0.38, jitterH * 0.58, sa * jitterR * 0.38],
            [ca * jitterR * 0.74, jitterH * 0.92, sa * jitterR * 0.74],
            tipPos
        ];
        const filGeo = makeTaperedTube(filPts, [0.018 * S, 0.015 * S, 0.012 * S, 0.010 * S], 8, 5);
        const filMesh = makeMesh(`pappus_outer_rib_${i + 1}`, filGeo, matSilk);
        canopyPappusPivot.add(filMesh);

        const puff = makeMesh(`pappus_outer_puff_${i + 1}`, outerPuffGeo, matPuff);
        puff.position.set(tipPos[0], tipPos[1], tipPos[2]);
        puff.rotation.set((rand() - 0.5) * 0.25, ang, (rand() - 0.5) * 0.25);
        canopyPappusPivot.add(puff);
    }
    outerPuffGeo.dispose();

    // Inner Crown Tier: 8 Rising Filaments + Airy Crown Puffs
    const innerCount = 8;
    const innerPuffGeo = makeSmoothBlob(L.rPuffInner, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.1, scaleX: 1.05, scaleY: 0.90, scaleZ: 1.05, seed: 88 });
    for (let i = 0; i < innerCount; i++) {
        const ang = ((i + 0.5) / innerCount) * Math.PI * 2;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const radInner = L.rPappus * 0.54;
        const hInner = L.pappusDomeH * (0.96 + (i % 2) * 0.07);
        const tipPos = [ca * radInner, hInner, sa * radInner];
        const filPts = [
            [ca * L.rCalyx * 0.30, L.calyxH * 0.68, sa * L.rCalyx * 0.30],
            [ca * radInner * 0.45, hInner * 0.56, sa * radInner * 0.45],
            tipPos
        ];
        const filGeo = makeTaperedTube(filPts, [0.015 * S, 0.012 * S, 0.009 * S], 7, 5);
        const filMesh = makeMesh(`pappus_inner_rib_${i + 1}`, filGeo, matSilk);
        canopyPappusPivot.add(filMesh);

        const puff = makeMesh(`pappus_inner_puff_${i + 1}`, innerPuffGeo, matPuff);
        puff.position.set(tipPos[0], tipPos[1], tipPos[2]);
        puff.rotation.set((rand() - 0.5) * 0.22, ang, (rand() - 0.5) * 0.22);
        canopyPappusPivot.add(puff);
    }
    innerPuffGeo.dispose();

    // Central Top Plume Puff
    const crownPuff = markNamedPart(makeMesh(
        'pappus_crown_plume',
        makeSmoothBlob(L.rPuffInner * 1.18, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.08, scaleY: 0.92, scaleZ: 1.08, seed: 99 }),
        matPuff
    ));
    const crownStem = makeMesh(
        'pappus_crown_stem',
        makeTaperedTube([[0, L.calyxH * 0.72, 0], [0, L.pappusDomeH * 1.06, 0]], [0.016 * S, 0.011 * S], 6, 5),
        matSilk
    );
    crownPuff.position.set(0, L.pappusDomeH * 1.08, 0);
    canopyPappusPivot.add(crownStem, crownPuff);

    // 5. Optional Structure Knob: Asymmetric Crystal Dewdrops, Rosette Leaves & Mini Sprouts
    if (L.hasDewAndSprouts) {
        const dewGeo = makeLatheProfile([
            [0, 0],
            [L.rDew * 0.78, L.rDew * 0.35],
            [L.rDew, L.rDew * 0.95],
            [L.rDew * 0.68, L.rDew * 1.65],
            [L.rDew * 0.22, L.rDew * 2.25],
            [0, L.rDew * 2.45]
        ], 12);
        const hullDew = markNamedPart(makeMesh('achene_crystal_dewdrop', dewGeo, matDew, false));
        hullDew.position.set(L.rAchene * 0.88, L.acheneBaseY + L.acheneH * 0.38, L.rAchene * 0.36);
        hullDew.rotation.set(0.18, 0.4, -0.32);
        animGroup.add(hullDew);

        const canopyDew = makeMesh('pappus_crystal_dewdrop', dewGeo, matDew, false);
        canopyDew.scale.setScalar(0.68);
        canopyDew.position.set(-L.rPappus * 0.42, L.pappusDomeH * 0.42, L.rPappus * 0.24);
        canopyDew.rotation.set(0.2, -0.5, 0.25);
        canopyPappusPivot.add(canopyDew);
        dewGeo.dispose();

        // Asymmetric Rosette Leaves cradling the seed base
        const leafGeo = makeCurvedPatch(0.24 * S, 0.56 * S, 0.026 * S, 0.35, 0.85, { segX: 4, segY: 5, oval: 0.72 });
        const leafConfigs = [
            [0.32, 0.22 * S, 0.14 * S, 1.08],
            [2.45, -0.24 * S, 0.08 * S, 1.15],
            [4.35, -0.06 * S, -0.24 * S, 1.02]
        ];
        for (let lf = 0; lf < leafConfigs.length; lf++) {
            const [ry, lx, lz, tiltX] = leafConfigs[lf];
            const leaf = makeMesh(`rosette_leaf_${lf + 1}`, leafGeo, matLeaf);
            leaf.position.set(lx, L.plinthTopY + 0.12 * S, lz);
            leaf.rotation.set(tiltX, ry, (lf - 1) * 0.12);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        // 3 Mini Satellite Dandelion Sprouts anchored into the mossy plinth
        const miniPuffGeo = makeSmoothBlob(0.068 * S, { wSeg: 7, hSeg: 5, amp: 0.14, seed: 55 });
        const sproutCoords = [
            [0.44 * S, -0.18 * S, 0.42 * S, 0.08 * S],
            [-0.48 * S, 0.10 * S, 0.34 * S, -0.06 * S],
            [0.18 * S, 0.46 * S, 0.28 * S, 0.05 * S]
        ];
        for (let sp = 0; sp < sproutCoords.length; sp++) {
            const [sx, sz, sh, lean] = sproutCoords[sp];
            const sPts = [
                [sx, L.plinthTopY - 0.03 * S, sz],
                [sx + lean * 0.5, L.plinthTopY + sh * 0.55, sz + lean * 0.3],
                [sx + lean, L.plinthTopY + sh, sz + lean * 0.5]
            ];
            const sStem = makeMesh(`mini_sprout_stem_${sp + 1}`, makeTaperedTube(sPts, [0.014 * S, 0.011 * S, 0.008 * S], 6, 5), matStalk);
            const sPuff = makeMesh(`mini_sprout_puff_${sp + 1}`, miniPuffGeo, matPuff);
            sPuff.position.set(sx + lean, L.plinthTopY + sh, sz + lean * 0.5);
            animGroup.add(sStem, sPuff);
        }
        miniPuffGeo.dispose();

        // 4 Glowing Pollen Buds tethered on fine filaments inside the pappus canopy
        const budGeo = makeSmoothBlob(0.042 * S, { wSeg: 7, hSeg: 5, amp: 0.08, seed: 73 });
        for (let b = 0; b < 4; b++) {
            const bang = (b / 4) * Math.PI * 2 + 0.45;
            const br = L.rPappus * 0.36;
            const bh = L.pappusDomeH * (0.48 + (b % 2) * 0.16);
            const bPos = [Math.cos(bang) * br, bh, Math.sin(bang) * br];
            const bStem = makeMesh(
                `pollen_bud_tether_${b + 1}`,
                makeTaperedTube([[Math.cos(bang) * L.rCalyx * 0.35, L.calyxH * 0.65, Math.sin(bang) * L.rCalyx * 0.35], bPos], [0.009 * S, 0.007 * S], 5, 4),
                matSilk
            );
            const bOrb = makeMesh(`pollen_glow_bud_${b + 1}`, budGeo, matGlow, false);
            bOrb.position.set(bPos[0], bPos[1], bPos[2]);
            canopyPappusPivot.add(bStem, bOrb);
        }
        budGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinth * 0.82], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', canopyPappusPivot, [0, L.pappusDomeH * 1.18, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('familiar_perch', canopyPappusPivot, [L.rPappus * 0.44, L.pappusDomeH * 0.54, L.rPappus * 0.22], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });

    addAutoCollider([soilPlinth, acheneBody, mainStalk], {
        name: 'col_dandelion_stem', type: 'capsule', parentNode: animGroup, layer: 'foliage'
    });
    addAutoCollider(canopyPappusPivot, {
        name: 'col_dandelion_pappus', type: 'sphere', parentNode: canopyPappusPivot, layer: 'foliage'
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