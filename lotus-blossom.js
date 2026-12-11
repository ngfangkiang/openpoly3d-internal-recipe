// Asset: lotus_blossom | Pack: nature | OpenPoly3D V1.0 Recipe
// Sacred Pond Lotus — Sculpted Vinyl-Chibi Nature Diorama (3-Tier Cupped Petals, V-Notch Lily Pad, Seed Pod & Companion Bud)
// Archetype: #15 nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'lotus_blossom',
    name: 'Sacred Pond Lotus',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_flora', 'water_accent', 'night_glow'],
    sceneTags: ['lotus', 'flower', 'pond', 'lily_pad', 'nature', 'botanical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sacred_pink', options: ['sacred_pink', 'ivory_jade', 'imperial_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bloomOpen: { type: 'number', group: 'proportion', default: 0.65, min: 0.25, max: 1.0, step: 0.15 },
        padSpread: { type: 'number', group: 'proportion', default: 0.95, min: 0.75, max: 1.20, step: 0.05 },
        hasCompanionBud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sacred Pink Lotus', values: { colorway: 'sacred_pink', accentColor: '', bloomOpen: 0.65, padSpread: 0.95, hasCompanionBud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Jade Bud', values: { colorway: 'ivory_jade', accentColor: '', bloomOpen: 0.30, padSpread: 0.75, hasCompanionBud: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Full Bloom', values: { colorway: 'imperial_gold', accentColor: '', bloomOpen: 0.95, padSpread: 1.20, hasCompanionBud: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Moonlit Spirit Lotus', values: { colorway: 'sacred_pink', accentColor: '#FF9E2C', bloomOpen: 0.75, padSpread: 1.00, hasCompanionBud: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Ivory Blossom', values: { colorway: 'ivory_jade', accentColor: '#00E5FF', bloomOpen: 0.85, padSpread: 1.10, hasCompanionBud: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['koi_pond_lantern', 'mossy_stepping_stone', 'cattail_reed_cluster', 'wooden_garden_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sacred_pink', 'ivory_jade', 'imperial_gold'], 'sacred_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bloomOpen = clamp(options.bloomOpen, 0.25, 1.0, 0.65);
    const padSpread = clamp(options.padSpread, 0.75, 1.20, 0.95);
    const hasCompanionBud = options.hasCompanionBud !== undefined ? Boolean(options.hasCompanionBud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.30, 1.0);

    setAppliedOptions({ colorway, accentColor, bloomOpen, padSpread, hasCompanionBud, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sacred_pink: {
            petalOuter: '#E86892', petalInner: '#F9B4C8', pad: '#3E8E4E', padVein: '#66B862',
            stem: '#2E6F40', pod: '#E8B838', water: '#4CAFD6', stone: '#6E7782', glow: '#FF9E2C'
        },
        ivory_jade: {
            petalOuter: '#F4EDE1', petalInner: '#FFF8EE', pad: '#2E7D5B', padVein: '#58B488',
            stem: '#256046', pod: '#DFB03A', water: '#48B8C8', stone: '#68737A', glow: '#00E5FF'
        },
        imperial_gold: {
            petalOuter: '#E89B3C', petalInner: '#FDE08D', pad: '#458B42', padVein: '#7BC468',
            stem: '#326A34', pod: '#D48A28', water: '#3C9EC4', stone: '#73767E', glow: '#FFCE44'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sacred_pink;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bloomOpen,
        padSpread,
        hasCompanionBud,
        rPond: 0.56 * padSpread * S,
        pondBaseH: 0.045 * S,
        waterH: 0.032 * S,
        waterTopY: 0.068 * S,
        rPad: 0.42 * padSpread * S,
        padThick: 0.024 * S,
        padY: 0.074 * S,
        rSidePad: 0.23 * padSpread * S,
        stemH: 0.145 * S,
        rStem: 0.024 * S,
        rCalyx: 0.075 * S,
        calyxY: 0.195 * S,
        rPod: 0.068 * S,
        podH: 0.078 * S,
        petalLenOuter: 0.24 * S,
        petalLenMid: 0.215 * S,
        petalLenInner: 0.18 * S,
        bloomTopY: 0.34 * S,
        rBud: 0.058 * S,
        rDew: 0.018 * S
    });

    const petalCrossSec = [
        [-0.50, 0.06], [-0.34, -0.08], [-0.14, -0.14], [0.0, -0.15],
        [0.14, -0.14], [0.34, -0.08], [0.50, 0.06], [0.30, 0.10],
        [0.0, 0.08], [-0.30, 0.10]
    ];

    const matStone = makeMat('mat_lotus_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matWater = makeMat('mat_lotus_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matPad = makeMat('mat_lotus_pad', 'primary_surface', { color: pal.pad, roughness: 0.62, metalness: 0.02 });
    const matVein = makeMat('mat_lotus_vein', 'secondary_trim', { color: pal.padVein, roughness: 0.56, metalness: 0.02 });
    const matStem = makeMat('mat_lotus_stem', 'primary_surface', { color: pal.stem, roughness: 0.66, metalness: 0.02 });
    const matPetalOuter = makeMat('mat_lotus_petal_outer', 'organic_skin', { color: pal.petalOuter, roughness: 0.44, metalness: 0.02 });
    const matPetalInner = makeMat('mat_lotus_petal_inner', 'cloth_accent', { color: pal.petalInner, roughness: 0.40, metalness: 0.02 });
    const matPod = makeMat('mat_lotus_pod', 'secondary_trim', { color: pal.pod, roughness: 0.52, metalness: 0.04 });
    const matSeed = makeMat('mat_lotus_seed', 'wood_natural', { color: '#6A4A28', roughness: 0.34, metalness: 0.05 });
    const matDew = makeMat('mat_lotus_dew', 'glass_clear', {
        color: '#DCF6FF', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.82, depthWrite: false
    });
    const matGlow = makeMat('mat_lotus_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sacred_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lotus_petal_outer) matByName.mat_lotus_petal_outer.color.set(p.petalOuter);
        if (matByName.mat_lotus_petal_inner) matByName.mat_lotus_petal_inner.color.set(p.petalInner);
        if (matByName.mat_lotus_pad) matByName.mat_lotus_pad.color.set(p.pad);
        if (matByName.mat_lotus_vein) matByName.mat_lotus_vein.color.set(p.padVein);
        if (matByName.mat_lotus_stem) matByName.mat_lotus_stem.color.set(p.stem);
        if (matByName.mat_lotus_pod) matByName.mat_lotus_pod.color.set(p.pod);
        if (matByName.mat_lotus_water) matByName.mat_lotus_water.color.set(p.water);
        if (matByName.mat_lotus_stone) matByName.mat_lotus_stone.color.set(p.stone);
        if (matByName.mat_lotus_glow) {
            matByName.mat_lotus_glow.color.set(g);
            setDayEmissive(matByName.mat_lotus_glow, g, 0.16);
            setNightEmissive(matByName.mat_lotus_glow, g, 1.55);
        }
    });

    const pondBaseGeo = makeLatheProfile([
        [0, 0], [L.rPond * 0.94, 0], [L.rPond, L.pondBaseH * 0.45],
        [L.rPond * 0.97, L.pondBaseH], [0, L.pondBaseH]
    ], lodSeg(28, 16));
    const pondBase = markNamedPart(makeMesh('lotus_pond_base', pondBaseGeo, matStone));
    animGroup.add(pondBase);

    const waterGeo = makeLatheProfile([
        [0, L.pondBaseH - 0.008 * S], [L.rPond * 0.92, L.pondBaseH - 0.008 * S],
        [L.rPond * 0.94, L.waterTopY - 0.006 * S], [L.rPond * 0.90, L.waterTopY], [0, L.waterTopY]
    ], lodSeg(28, 16));
    const waterDisc = markNamedPart(makeMesh('lotus_water_disc', waterGeo, matWater, false));
    animGroup.add(waterDisc);

    for (const [ri, rFrac] of [[1, 0.66], [2, 0.84]]) {
        const ringPts = [];
        const segs = lodSeg(24, 14);
        for (let k = 0; k < segs; k++) {
            const a = (k / segs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rPond * rFrac, L.waterTopY + 0.002 * S, Math.sin(a) * L.rPond * rFrac]);
        }
        const rippleMesh = makeMesh(`lotus_ripple_${ri}`, makeTaperedTube(ringPts, 0.005 * S, lodSeg(24, 14), 6, { closed: true }), matDew, false);
        animGroup.add(rippleMesh);
    }

    const pebbleGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.05, seed: 11 });
    for (const [pi, px, pz, pScale, pYaw] of [
        [1, -L.rPond * 0.68, L.rPond * 0.44, 1.0, 0.45],
        [2, -L.rPond * 0.56, L.rPond * 0.58, 0.72, -0.65],
        [3, L.rPond * 0.64, -L.rPond * 0.48, 0.84, 1.2]
    ]) {
        const pebble = makeMesh(`lotus_pebble_${pi}`, pebbleGeo, matStone);
        pebble.position.set(px, L.pondBaseH + 0.018 * S, pz);
        pebble.scale.setScalar(pScale);
        pebble.rotation.set(0.06 * (rand() - 0.5), pYaw, 0.06 * (rand() - 0.5));
        animGroup.add(pebble);
    }
    pebbleGeo.dispose();

    const mainPadPts = [];
    const padSegs = lodSeg(28, 18);
    const notchCenter = 0.72;
    const notchHalf = 0.24;
    mainPadPts.push([Math.cos(notchCenter) * L.rPad * 0.18, Math.sin(notchCenter) * L.rPad * 0.18]);
    for (let i = 0; i <= padSegs; i++) {
        const a = notchCenter + notchHalf + (i / padSegs) * (Math.PI * 2 - notchHalf * 2);
        const wave = 1.0 + 0.025 * Math.sin(a * 7);
        mainPadPts.push([Math.cos(a) * L.rPad * wave, Math.sin(a) * L.rPad * wave]);
    }
    const mainPad = markNamedPart(makeMesh(
        'lotus_pad_main',
        makeBeveledExtrude(mainPadPts, L.padThick, 0.008 * S, { axis: 'y', cornerRadius: 0.012 * S }),
        matPad
    ));
    mainPad.position.set(0, L.padY, 0);
    animGroup.add(mainPad);

    for (let vi = 0; vi < 6; vi++) {
        const va = notchCenter + notchHalf + 0.36 + (vi / 5) * (Math.PI * 2 - notchHalf * 2 - 0.72);
        const veinPts = [
            [Math.cos(va) * 0.03 * S, L.padY + L.padThick * 0.52, Math.sin(va) * 0.03 * S],
            [Math.cos(va) * L.rPad * 0.48, L.padY + L.padThick * 0.58, Math.sin(va) * L.rPad * 0.48],
            [Math.cos(va) * L.rPad * 0.86, L.padY + L.padThick * 0.48, Math.sin(va) * L.rPad * 0.86]
        ];
        const vein = makeMesh(`lotus_pad_vein_${vi + 1}`, makeTaperedTube(veinPts, [0.009 * S, 0.006 * S, 0.0025 * S], 6, 6), matVein);
        animGroup.add(vein);
    }

    const stemPts = [
        [0, L.pondBaseH - 0.01 * S, 0],
        [0.012 * S, L.padY + L.stemH * 0.45, -0.008 * S],
        [0, L.calyxY + 0.01 * S, 0]
    ];
    const mainStem = markNamedPart(makeMesh('lotus_stem_main', makeTaperedTube(stemPts, [L.rStem * 1.25, L.rStem, L.rStem * 1.15], 8, 10), matStem));
    animGroup.add(mainStem);

    const calyxGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rStem * 1.15, -0.022 * S],
        [L.rCalyx * 0.85, -0.006 * S], [L.rCalyx, 0.018 * S], [0, 0.022 * S]
    ], lodSeg(16, 12));
    const calyx = markNamedPart(makeMesh('lotus_calyx', calyxGeo, matStem));
    calyx.position.set(0, L.calyxY, 0);
    animGroup.add(calyx);

    const petalTiers = [
        { tag: 'outer', count: 7, len: L.petalLenOuter, width: 0.115 * S, thick: 0.024 * S, tiltRad: 0.42 + L.bloomOpen * 0.72, yOff: 0.0, rBase: L.rCalyx * 0.72, phase: 0, mat: matPetalOuter },
        { tag: 'mid', count: 7, len: L.petalLenMid, width: 0.104 * S, thick: 0.022 * S, tiltRad: 0.24 + L.bloomOpen * 0.54, yOff: 0.012 * S, rBase: L.rCalyx * 0.56, phase: Math.PI / 7, mat: matPetalOuter },
        { tag: 'inner', count: 6, len: L.petalLenInner, width: 0.092 * S, thick: 0.020 * S, tiltRad: 0.12 + L.bloomOpen * 0.34, yOff: 0.022 * S, rBase: L.rCalyx * 0.42, phase: Math.PI / 6, mat: matPetalInner }
    ];

    for (const tier of petalTiers) {
        const sTilt = Math.sin(tier.tiltRad);
        const cTilt = Math.cos(tier.tiltRad);
        const pPath = [
            [0, 0, tier.rBase * 0.45],
            [0, tier.len * 0.26 * cTilt + 0.012 * S, tier.rBase + tier.len * 0.28 * sTilt],
            [0, tier.len * 0.58 * cTilt + 0.026 * S, tier.rBase + tier.len * 0.56 * sTilt],
            [0, tier.len * 0.85 * cTilt + 0.020 * S, tier.rBase + tier.len * 0.82 * sTilt],
            [0, tier.len * 1.00 * cTilt + 0.008 * S, tier.rBase + tier.len * 0.98 * sTilt]
        ];
        const pStations = [
            { t: 0.00, profile: petalCrossSec, scaleX: tier.width * 0.42, scaleY: tier.thick * 0.90 },
            { t: 0.28, profile: petalCrossSec, scaleX: tier.width * 0.92, scaleY: tier.thick * 1.05 },
            { t: 0.58, profile: petalCrossSec, scaleX: tier.width * 1.00, scaleY: tier.thick * 0.95 },
            { t: 0.84, profile: petalCrossSec, scaleX: tier.width * 0.58, scaleY: tier.thick * 0.68 },
            { t: 1.00, profile: petalCrossSec, scaleX: tier.width * 0.10, scaleY: tier.thick * 0.32 }
        ];
        const petalGeo = makeLoftSurface(pPath, pStations, {
            tubularSeg: lodSeg(8, 6), radialSeg: lodSeg(10, 8),
            normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        for (let i = 0; i < tier.count; i++) {
            const ang = tier.phase + (i / tier.count) * Math.PI * 2;
            const petal = makeMesh(`lotus_petal_${tier.tag}_${i + 1}`, petalGeo, tier.mat);
            petal.position.set(0, L.calyxY + tier.yOff, 0);
            petal.rotation.set(0.03 * (rand() - 0.5), ang, 0.03 * (rand() - 0.5));
            animGroup.add(petal);
        }
        petalGeo.dispose();
    }

    const podGeo = makeLatheProfile([
        [0, 0], [L.rPod * 0.45, 0], [L.rPod * 0.82, L.podH * 0.55],
        [L.rPod, L.podH * 0.92], [L.rPod * 0.92, L.podH], [0, L.podH]
    ], lodSeg(18, 12));
    const seedPod = markNamedPart(makeMesh('lotus_seed_pod', podGeo, matPod));
    seedPod.position.set(0, L.calyxY + 0.012 * S, 0);
    animGroup.add(seedPod);

    const podDecalMat = makeCanvasDecal('mat_lotus_pod_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.pod;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B87A18';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#5A3E1E';
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5 + Math.cos(a) * w * 0.24, h * 0.5 + Math.sin(a) * h * 0.24, w * 0.075, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.46, metalness: 0.04, clipCircle: true });
    mountSurfaceDecal('lotus_pod_decal', seedPod, podDecalMat, [L.rPod * 1.68, L.rPod * 1.68], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const seedGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.72 });
    const seedCenter = makeMesh('lotus_seed_center', seedGeo, matSeed);
    seedCenter.position.set(0, L.calyxY + 0.012 * S + L.podH + 0.003 * S, 0);
    animGroup.add(seedCenter);
    for (let si = 0; si < 5; si++) {
        const sa = (si / 5) * Math.PI * 2;
        const sb = makeMesh(`lotus_seed_${si + 1}`, seedGeo, matSeed);
        sb.position.set(Math.cos(sa) * L.rPod * 0.50, L.calyxY + 0.012 * S + L.podH + 0.002 * S, Math.sin(sa) * L.rPod * 0.50);
        animGroup.add(sb);
    }
    seedGeo.dispose();

    const coreRingPts = [];
    for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        coreRingPts.push([Math.cos(a) * (L.rPod + 0.016 * S), L.calyxY + L.podH * 0.72, Math.sin(a) * (L.rPod + 0.016 * S)]);
    }
    const coreRing = markNamedPart(makeMesh('lotus_core_ring', makeTaperedTube(coreRingPts, 0.008 * S, 16, 6, { closed: true }), matGlow, false));
    animGroup.add(coreRing);

    const stamenTipGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.35 });
    for (let ti = 0; ti < 8; ti++) {
        const ta = (ti / 8) * Math.PI * 2 + 0.2;
        const rSt = L.rPod + 0.024 * S;
        const stTip = makeMesh(`lotus_stamen_${ti + 1}`, stamenTipGeo, matGlow, false);
        stTip.position.set(Math.cos(ta) * rSt, L.calyxY + L.podH + 0.022 * S, Math.sin(ta) * rSt);
        stTip.rotation.set(Math.sin(ta) * 0.24, 0, -Math.cos(ta) * 0.24);
        animGroup.add(stTip);
    }
    stamenTipGeo.dispose();

    if (L.hasCompanionBud) {
        const sidePadX = L.rPond * 0.44;
        const sidePadZ = L.rPond * 0.34;
        const sidePadPts = [];
        const sSegs = lodSeg(20, 14);
        const sNotch = -2.2;
        sidePadPts.push([Math.cos(sNotch) * L.rSidePad * 0.18, Math.sin(sNotch) * L.rSidePad * 0.18]);
        for (let i = 0; i <= sSegs; i++) {
            const a = sNotch + 0.26 + (i / sSegs) * (Math.PI * 2 - 0.52);
            sidePadPts.push([Math.cos(a) * L.rSidePad, Math.sin(a) * L.rSidePad]);
        }
        const sidePad = markNamedPart(makeMesh(
            'lotus_pad_side',
            makeBeveledExtrude(sidePadPts, L.padThick * 0.88, 0.007 * S, { axis: 'y', cornerRadius: 0.01 * S }),
            matPad
        ));
        sidePad.position.set(sidePadX, L.padY + 0.008 * S, sidePadZ);
        sidePad.rotation.set(0.04, 0.3, -0.05);
        animGroup.add(sidePad);

        const budX = -L.rPond * 0.36;
        const budZ = -L.rPond * 0.32;
        const budBaseY = L.calyxY + 0.095 * S;
        const budStemPts = [
            [budX * 0.35, L.pondBaseH - 0.01 * S, budZ * 0.35],
            [budX * 0.85, L.padY + 0.09 * S, budZ * 0.85],
            [budX, budBaseY + 0.01 * S, budZ]
        ];
        const budStem = markNamedPart(makeMesh('lotus_bud_stem', makeTaperedTube(budStemPts, [L.rStem * 0.9, L.rStem * 0.72, L.rStem * 0.68], 8, 8), matStem));
        animGroup.add(budStem);

        const budGeo = makeLatheProfile([
            [0, 0], [L.rBud * 0.42, 0.01 * S], [L.rBud, 0.055 * S],
            [L.rBud * 0.78, 0.115 * S], [L.rBud * 0.25, 0.155 * S], [0, 0.172 * S]
        ], lodSeg(16, 12));
        const budCore = markNamedPart(makeMesh('lotus_bud_core', budGeo, matPetalInner));
        budCore.position.set(budX, budBaseY, budZ);
        budCore.rotation.set(-0.14, 0, 0.16);
        animGroup.add(budCore);

        const budPath = [
            [0, 0, L.rBud * 0.35],
            [0, 0.05 * S, L.rBud * 1.05],
            [0, 0.11 * S, L.rBud * 0.82],
            [0, 0.162 * S, L.rBud * 0.14]
        ];
        const budStations = [
            { t: 0.0, profile: petalCrossSec, scaleX: 0.044 * S, scaleY: 0.016 * S },
            { t: 0.38, profile: petalCrossSec, scaleX: 0.072 * S, scaleY: 0.018 * S },
            { t: 0.74, profile: petalCrossSec, scaleX: 0.052 * S, scaleY: 0.014 * S },
            { t: 1.0, profile: petalCrossSec, scaleX: 0.010 * S, scaleY: 0.008 * S }
        ];
        const budPetalGeo = makeLoftSurface(budPath, budStations, {
            tubularSeg: 6, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        for (let bi = 0; bi < 4; bi++) {
            const bp = makeMesh(`lotus_bud_petal_${bi + 1}`, budPetalGeo, matPetalOuter);
            bp.position.set(budX, budBaseY, budZ);
            bp.rotation.set(-0.14, (bi / 4) * Math.PI * 2 + 0.4, 0.16);
            animGroup.add(bp);
        }
        budPetalGeo.dispose();

        const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 0.68 });
        for (const [di, dx, dz, dScale] of [
            [1, L.rPad * 0.56, -L.rPad * 0.22, 1.0],
            [2, L.rPad * 0.44, -L.rPad * 0.38, 0.68],
            [3, -L.rPad * 0.52, L.rPad * 0.18, 0.82]
        ]) {
            const dew = makeMesh(`lotus_dew_${di}`, dewGeo, matDew, false);
            dew.position.set(dx, L.padY + L.padThick * 0.52 + L.rDew * 0.22 * dScale, dz);
            dew.scale.setScalar(dScale);
            animGroup.add(dew);
        }
        dewGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.waterTopY, L.rPond * 0.92], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.bloomTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pondBase, { name: 'col_lotus_pond_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_lotus_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}