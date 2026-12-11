// Asset: ranger_broadhead_arrow | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo (#7) | Rig: projectile_flight | Pivot: center (locked, +Z flight)

export const meta = {
    id: 'ranger_broadhead_arrow',
    name: 'Ranger Broadhead Arrow',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'arrow', 'broadhead', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_ranger', options: ['forest_ranger', 'royal_gilded', 'shadow_obsidian'] },
        warheadStyle: { type: 'select', group: 'structure', default: 'broadhead', options: ['broadhead', 'armor_piercing', 'arcane_crystal'] },
        shaftLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.04, step: 0.06 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        energyRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Broadhead', values: { colorway: 'forest_ranger', warheadStyle: 'broadhead', shaftLength: 0.86, finCount: 3, energyRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bodkin Bolt', values: { colorway: 'shadow_obsidian', warheadStyle: 'armor_piercing', shaftLength: 0.68, finCount: 3, energyRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand War Arrow', values: { colorway: 'royal_gilded', warheadStyle: 'broadhead', shaftLength: 1.04, finCount: 4, energyRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Crystal Arrow', values: { colorway: 'royal_gilded', warheadStyle: 'arcane_crystal', shaftLength: 0.92, finCount: 3, energyRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Quad-Fletch Piercer', values: { colorway: 'shadow_obsidian', warheadStyle: 'armor_piercing', shaftLength: 0.80, finCount: 4, energyRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ranger_recurve_bow', 'leather_arrow_quiver', 'elven_scout_ranger', 'arcane_impact_burst'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_ranger', 'royal_gilded', 'shadow_obsidian'], 'forest_ranger');
    const warheadStyle = pick(options.warheadStyle, ['broadhead', 'armor_piercing', 'arcane_crystal'], 'broadhead');
    const shaftLength = clamp(options.shaftLength, 0.68, 1.04, 0.86);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const energyRings = options.energyRings !== undefined ? Boolean(options.energyRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, warheadStyle, shaftLength, finCount, energyRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: colorway === 'royal_gilded' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        forest_ranger: { head: '#B8C4D0', collar: '#D4A24C', shaft: '#7D522D', wrap: '#4E311E', vane: '#3B8C5A', glass: '#8FD3F4', glow: '#00E5FF' },
        royal_gilded: { head: '#E2E9F0', collar: '#E6B84C', shaft: '#6E4726', wrap: '#C93B4B', vane: '#FFF6E5', glass: '#B5E6FF', glow: '#FF9E2C' },
        shadow_obsidian: { head: '#48505C', collar: '#8E99A8', shaft: '#463226', wrap: '#2C2522', vane: '#C93B4B', glass: '#D08CFF', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_ranger;

    const halfL = shaftLength * 0.5 * S;
    const headLen = (warheadStyle === 'armor_piercing' ? 0.23 : 0.21) * S;
    const L = strictLayout({
        S,
        len: shaftLength * S,
        halfL,
        rShaft: 0.0145 * S,
        headLen,
        collarLen: 0.082 * S,
        vaneLen: 0.19 * S,
        shaftStartZ: -halfL + 0.04 * S,
        shaftEndZ: halfL - headLen
    });

    const matHead = makeMat('mat_proj_head', 'metal_hardware', {
        color: pal.head, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCollar = makeMat('mat_proj_collar', 'metal_hardware', {
        color: pal.collar, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matShaft = makeMat('mat_proj_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_y'
    });
    const matWrap = makeMat('mat_proj_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.80, metalness: 0.03, microKind: 'leather', aoAxis: 'uniform'
    });
    const matVane = makeMat('mat_proj_vane', 'cloth_accent', {
        color: pal.vane, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_proj_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_proj_core', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.36,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_ranger;
        if (matByName.mat_proj_head) matByName.mat_proj_head.color.set(p.head);
        if (matByName.mat_proj_collar) matByName.mat_proj_collar.color.set(p.collar);
        if (matByName.mat_proj_shaft) matByName.mat_proj_shaft.color.set(p.shaft);
        if (matByName.mat_proj_wrap) matByName.mat_proj_wrap.color.set(p.wrap);
        if (matByName.mat_proj_vane) matByName.mat_proj_vane.color.set(p.vane);
        if (matByName.mat_proj_glass) matByName.mat_proj_glass.color.set(p.glass);
        if (matByName.mat_proj_core) {
            matByName.mat_proj_core.color.set(p.glow);
            setDayEmissive(matByName.mat_proj_core, p.glow, 0.36);
            setNightEmissive(matByName.mat_proj_core, p.glow, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 3: Tapered wooden shaft (watertight lathe, rotation-invariant radial_y AO)
    const shaftGeo = makeLatheProfile([
        [0, L.shaftStartZ],
        [L.rShaft * 0.90, L.shaftStartZ],
        [L.rShaft, L.shaftStartZ + 0.08 * S],
        [L.rShaft * 1.04, 0],
        [L.rShaft * 1.12, L.shaftEndZ + 0.01 * S],
        [0, L.shaftEndZ + 0.01 * S]
    ], 14);
    shaftGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('proj_main_shaft', shaftGeo, matShaft)));
    shaftGeo.dispose();

    // Stage 2: Sculpted ferrule collar, stepped flange & 4 recessed cooling vents
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.05, 0],
        [L.rShaft * 1.76, 0.016 * S],
        [L.rShaft * 1.92, L.collarLen * 0.52],
        [L.rShaft * 1.52, L.collarLen],
        [0, L.collarLen]
    ], 12));
    collarGeo.rotateX(Math.PI * 0.5);
    const collar = markNamedPart(makeMesh('proj_ferrule_collar', collarGeo, matCollar));
    collar.position.set(0, 0, L.shaftEndZ - L.collarLen * 0.58);
    spinPivot.add(collar);
    collarGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.12, 0],
        [L.rShaft * 1.54, 0.006 * S],
        [L.rShaft * 1.54, 0.018 * S],
        [L.rShaft * 1.12, 0.024 * S],
        [0, 0.024 * S]
    ], 12));
    flangeGeo.rotateX(Math.PI * 0.5);
    const flange = makeMesh('proj_collar_flange', flangeGeo, matHead);
    flange.position.set(0, 0, L.shaftEndZ - L.collarLen * 0.58 - 0.020 * S);
    spinPivot.add(flange);
    flangeGeo.dispose();

    const ventGeo = makeRecessedPanel(0.020 * S, 0.048 * S, 0.015 * S, 0.004 * S, 0.007 * S, 0.002 * S);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const vent = makeMesh(`proj_collar_vent_${i + 1}`, ventGeo, matCollar);
        vent.position.set(Math.cos(a) * L.rShaft * 1.66, Math.sin(a) * L.rShaft * 1.66, L.shaftEndZ - 0.014 * S);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    // Stage 1: Warhead / Tip (3 distinct sculpted silhouettes)
    if (warheadStyle === 'broadhead') {
        const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen, 0.064 * S, 0.088 * S, 0.022 * S, 0.40), 0.18);
        bladeGeo.rotateX(Math.PI * 0.5);
        const mainBlade = markNamedPart(makeMesh('proj_warhead_blade', bladeGeo, matHead));
        mainBlade.position.set(0, 0, L.shaftEndZ);
        spinPivot.add(mainBlade);
        bladeGeo.dispose();

        const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.020 * S], [0.062 * S, -0.038 * S], [0.046 * S, 0.032 * S], [0, 0.088 * S]
        ], 0.013 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.004 * S }), 0.16);
        barbGeo.rotateX(Math.PI * 0.5);
        for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
            const barb = makeMesh(`proj_warhead_barb_${tag}`, barbGeo, matHead);
            barb.rotation.set(0, 0, sgn > 0 ? 0 : Math.PI);
            barb.position.set(0, 0, L.shaftEndZ + 0.052 * S);
            spinPivot.add(barb);
        }
        barbGeo.dispose();

        const ridgeGeo = makeRoundedBox(0.010 * S, 0.008 * S, L.headLen * 0.62, 0.003 * S, 1, 2.4);
        for (const [sgn, tag] of [[1, 'top'], [-1, 'bot']]) {
            const ridge = makeMesh(`proj_warhead_fuller_${tag}`, ridgeGeo, matCollar);
            ridge.position.set(0, sgn * 0.010 * S, L.shaftEndZ + L.headLen * 0.36);
            spinPivot.add(ridge);
        }
        ridgeGeo.dispose();

        const pinGeo = makeLatheProfile([[0, -0.026 * S], [0.005 * S, -0.026 * S], [0.005 * S, 0.026 * S], [0, 0.026 * S]], 8);
        const pin = makeMesh('proj_warhead_collar_pin', pinGeo, matCollar);
        pin.position.set(0, 0, L.shaftEndZ + 0.012 * S);
        spinPivot.add(pin);
        pinGeo.dispose();
    } else if (warheadStyle === 'armor_piercing') {
        const bodkinGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [0.024 * S, 0.010 * S],
            [0.032 * S, L.headLen * 0.24],
            [0.020 * S, L.headLen * 0.64],
            [0.003 * S, L.headLen],
            [0, L.headLen]
        ], 4)), 0.18);
        bodkinGeo.rotateX(Math.PI * 0.5);
        const bodkin = markNamedPart(makeMesh('proj_bodkin_core', bodkinGeo, matHead));
        bodkin.position.set(0, 0, L.shaftEndZ);
        spinPivot.add(bodkin);
        bodkinGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.044 * S, -0.012 * S], [0.034 * S, 0.048 * S], [0, L.headLen * 0.58]
        ], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S }), 0.16);
        finGeo.rotateX(Math.PI * 0.5);
        for (let i = 0; i < 4; i++) {
            const fin = makeMesh(`proj_bodkin_fin_${i + 1}`, finGeo, matHead);
            fin.rotation.set(0, 0, i * Math.PI * 0.5);
            fin.position.set(0, 0, L.shaftEndZ + 0.020 * S);
            spinPivot.add(fin);
        }
        finGeo.dispose();

        const pinGeo = makeLatheProfile([[0, -0.026 * S], [0.005 * S, -0.026 * S], [0.005 * S, 0.026 * S], [0, 0.026 * S]], 8);
        const pin = makeMesh('proj_warhead_collar_pin', pinGeo, matCollar);
        pin.position.set(0, 0, L.shaftEndZ + 0.012 * S);
        spinPivot.add(pin);
        pinGeo.dispose();
    } else {
        const outerCrystalGeo = makeFaceted(makeLatheProfile([
            [0, 0],
            [0.026 * S, 0.016 * S],
            [0.044 * S, L.headLen * 0.34],
            [0.028 * S, L.headLen * 0.72],
            [0.003 * S, L.headLen],
            [0, L.headLen]
        ], 6));
        outerCrystalGeo.rotateX(Math.PI * 0.5);
        const outerCrystal = markNamedPart(makeMesh('proj_crystal_shell', outerCrystalGeo, matGlass, false));
        outerCrystal.position.set(0, 0, L.shaftEndZ);
        spinPivot.add(outerCrystal);
        outerCrystalGeo.dispose();

        const innerCrystalGeo = makeFaceted(makeLatheProfile([
            [0, 0.018 * S],
            [0.024 * S, L.headLen * 0.34],
            [0.015 * S, L.headLen * 0.68],
            [0, L.headLen * 0.88]
        ], 6));
        innerCrystalGeo.rotateX(Math.PI * 0.5);
        const innerCrystal = markNamedPart(makeMesh('proj_crystal_core', innerCrystalGeo, matGlow, false));
        innerCrystal.position.set(0, 0, L.shaftEndZ);
        spinPivot.add(innerCrystal);
        innerCrystalGeo.dispose();

        const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.014 * S, 0], [0.048 * S, 0.024 * S], [0.046 * S, 0.088 * S], [0.032 * S, 0.098 * S], [0.024 * S, 0.028 * S]
        ], 0.009 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S }), 0.14);
        clawGeo.rotateX(Math.PI * 0.5);
        for (let i = 0; i < 4; i++) {
            const claw = makeMesh(`proj_crystal_claw_${i + 1}`, clawGeo, matCollar);
            claw.rotation.set(0, 0, i * Math.PI * 0.5);
            claw.position.set(0, 0, L.shaftEndZ - 0.006 * S);
            spinPivot.add(claw);
        }
        clawGeo.dispose();
    }

    // Stage 3 Detailing: Forward leather grip wrap, aft fletching whipping, 3 ferrule bands & 4 longitudinal ribs
    const fwdWrapPts = [];
    for (let k = 0; k <= 24; k++) {
        const t = k / 24;
        const ang = t * Math.PI * 6;
        const r = L.rShaft + 0.0032 * S;
        fwdWrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, -0.08 * S + t * 0.21 * S]);
    }
    const fwdWrapGeo = makeTaperedTube(fwdWrapPts, 0.0058 * S, 24, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('proj_shaft_wrap_fwd', fwdWrapGeo, matWrap)));
    fwdWrapGeo.dispose();

    const aftWrapPts = [];
    for (let k = 0; k <= 14; k++) {
        const t = k / 14;
        const ang = t * Math.PI * 4;
        const r = L.rShaft + 0.0028 * S;
        aftWrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, L.shaftStartZ + L.vaneLen + 0.006 * S + t * 0.044 * S]);
    }
    const aftWrapGeo = makeTaperedTube(aftWrapPts, 0.0046 * S, 14, 6, { profile: 'strap' });
    spinPivot.add(makeMesh('proj_shaft_wrap_aft', aftWrapGeo, matWrap));
    aftWrapGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, 0], [L.rShaft, 0], [L.rShaft * 1.34, 0.004 * S],
        [L.rShaft * 1.34, 0.020 * S], [L.rShaft, 0.024 * S], [0, 0.024 * S]
    ], 12);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bz] of [[1, -0.105 * S], [2, 0.135 * S], [3, L.shaftStartZ + L.vaneLen + 0.052 * S]]) {
        const band = makeMesh(`proj_shaft_band_${bi}`, bandGeo, matCollar);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    const ribGeo = makeRoundedBox(0.0048 * S, 0.0048 * S, 0.24 * S, 0.0018 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`proj_shaft_rib_${i + 1}`, ribGeo, matCollar);
        rib.position.set(Math.cos(a) * (L.rShaft + 0.0012 * S), Math.sin(a) * (L.rShaft + 0.0012 * S), 0.02 * S);
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    const matStencil = makeCanvasDecal('mat_proj_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h * 0.24);
        ctx2d.fillRect(0, h * 0.76, w, h * 0.24);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.30);
        ctx2d.lineTo(w * 0.82, h * 0.50);
        ctx2d.lineTo(w * 0.50, h * 0.70);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 128, height: 64, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('proj_caliber_stencil', collar, matStencil, [0.024 * S, 0.024 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 4: Helical-canted notched feather vanes, quill spines, nock bushing & recessed rear nock
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.vaneLen * 0.86, 0], [L.vaneLen, 0.044 * S],
        [L.vaneLen * 0.58, 0.058 * S], [L.vaneLen * 0.44, 0.036 * S],
        [L.vaneLen * 0.28, 0.052 * S], [0.018 * S, 0.020 * S]
    ], 0.0055 * S, 0.0018 * S, { axis: 'x', cornerRadius: 0.004 * S }), 0.10);
    const quillGeo = makeRoundedBox(0.0055 * S, 0.0055 * S, L.vaneLen * 0.88, 0.002 * S, 1, 2.4);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const rotZ = ang - Math.PI * 0.5;
        const vane = markNamedPart(makeMesh(`proj_fletching_vane_${i + 1}`, vaneGeo, matVane));
        vane.rotation.order = 'ZYX';
        vane.rotation.set(0.08, 0, rotZ);
        vane.position.set(Math.cos(ang) * L.rShaft * 0.82, Math.sin(ang) * L.rShaft * 0.82, L.shaftStartZ + 0.020 * S);
        spinPivot.add(vane);

        const quill = makeMesh(`proj_vane_quill_${i + 1}`, quillGeo, matWrap);
        quill.rotation.order = 'ZYX';
        quill.rotation.set(0.08, 0, rotZ);
        quill.position.set(Math.cos(ang) * (L.rShaft + 0.002 * S), Math.sin(ang) * (L.rShaft + 0.002 * S), L.shaftStartZ + 0.020 * S + L.vaneLen * 0.44);
        spinPivot.add(quill);
    }
    vaneGeo.dispose();
    quillGeo.dispose();

    const nockBushingGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 1.15, 0], [L.rShaft * 1.24, 0.018 * S], [L.rShaft * 0.96, 0.030 * S], [0, 0.030 * S]
    ], 12);
    nockBushingGeo.rotateX(Math.PI * 0.5);
    const nockBushing = makeMesh('proj_nock_collar', nockBushingGeo, matCollar);
    nockBushing.position.set(0, 0, L.shaftStartZ - 0.008 * S);
    spinPivot.add(nockBushing);
    nockBushingGeo.dispose();

    const nockGeo = makeRecessedPanel(L.rShaft * 2.15, L.rShaft * 2.15, 0.042 * S, 0.005 * S, 0.022 * S, 0.003 * S);
    const nock = markNamedPart(makeMesh('proj_rear_nock', nockGeo, matCollar));
    nock.rotation.y = Math.PI;
    nock.position.set(0, 0, L.shaftStartZ - 0.016 * S);
    spinPivot.add(nock);
    nockGeo.dispose();

    // Optional counter-rotating energy ring & rune shards
    if (energyRings) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.shaftEndZ - 0.030 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(0.046 * S, 0.0065 * S, 8, 18);
        corePivot.add(makeMesh('proj_energy_ring', ringGeo, matGlow, false));
        ringGeo.dispose();

        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const sh = makeMesh(`proj_energy_shard_${i + 1}`, shardGeo, matGlow, false);
            sh.position.set(Math.cos(a) * 0.055 * S, Math.sin(a) * 0.055 * S, 0);
            corePivot.add(sh);
        }
        shardGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, L.shaftEndZ + L.headLen], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.shaftStartZ - 0.037 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_projectile_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}