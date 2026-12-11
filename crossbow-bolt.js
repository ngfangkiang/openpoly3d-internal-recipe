// Asset: crossbow_bolt | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo (#7) | Rig: projectile_flight | Pivot: center (+Z flight)
// 4-Stage Heavy Siege Crossbow Quarrel with swappable warheads, helical fletching, and core_pivot.

export const meta = {
    id: 'crossbow_bolt',
    name: 'Heavy Siege Crossbow Bolt',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'crossbow_bolt', 'quarrel', 'medieval', 'siege', 'dwarf_veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_siege', options: ['iron_siege', 'royal_gilded', 'ranger_black'] },
        warheadStyle: { type: 'select', group: 'structure', default: 'broadhead', options: ['broadhead', 'armor_piercing', 'arcane_crystal'] },
        shaftLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.05 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        energyRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Siege Broadhead Quarrel',
            values: { colorway: 'iron_siege', warheadStyle: 'broadhead', shaftLength: 0.56, finCount: 3, energyRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bodkin Bolt',
            values: { colorway: 'ranger_black', warheadStyle: 'armor_piercing', shaftLength: 0.42, finCount: 2, energyRings: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Royal Siege Bolt',
            values: { colorway: 'royal_gilded', warheadStyle: 'broadhead', shaftLength: 0.72, finCount: 4, energyRings: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Arcane Crystal Quarrel',
            values: { colorway: 'iron_siege', warheadStyle: 'arcane_crystal', shaftLength: 0.62, finCount: 3, energyRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Quad-Vane Armor Piercer',
            values: { colorway: 'royal_gilded', warheadStyle: 'armor_piercing', shaftLength: 0.52, finCount: 4, energyRings: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['heavy_siege_crossbow', 'bolt_quiver_pack', 'paladin_tower_shield', 'iron_barbed_arrow'],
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

    const colorway = pick(options.colorway, ['iron_siege', 'royal_gilded', 'ranger_black'], 'iron_siege');
    const warheadStyle = pick(options.warheadStyle, ['broadhead', 'armor_piercing', 'arcane_crystal'], 'broadhead');
    const shaftLength = clamp(options.shaftLength, 0.42, 0.72, 0.56);
    const finCount = clampInt(options.finCount, 2, 4, 3);
    const energyRings = options.energyRings !== undefined ? Boolean(options.energyRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, warheadStyle, shaftLength, finCount, energyRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: colorway === 'royal_gilded' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        iron_siege: { head: '#B8C4D0', collar: '#D4A24C', shaft: '#7D512D', wrap: '#4E3220', vane: '#C93B4B', glass: '#8FD3F4', glow: '#FF9E2C' },
        royal_gilded: { head: '#DCE6F0', collar: '#E2B44B', shaft: '#6E4726', wrap: '#2F4D8F', vane: '#FFF6E5', glass: '#A2E3FF', glow: '#00E5FF' },
        ranger_black: { head: '#48525E', collar: '#8C96A4', shaft: '#5A3A22', wrap: '#38261C', vane: '#3B8C5A', glass: '#7CE8C8', glow: '#38E89E' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_siege;

    const totalLen = shaftLength * S;
    const headLen = 0.165 * S;
    const collarLen = 0.068 * S;
    const vaneLen = Math.min(0.145 * S, totalLen * 0.30);
    const halfL = totalLen * 0.5;
    const shaftStartZ = -halfL + 0.028 * S;
    const shaftEndZ = halfL - headLen;

    const L = strictLayout({
        S,
        totalLen,
        halfL,
        rShaft: 0.0145 * S,
        rCollar: 0.0245 * S,
        headLen,
        collarLen,
        vaneLen,
        shaftStartZ,
        shaftEndZ,
        collarZ: shaftEndZ - collarLen * 0.55,
        tipZ: shaftEndZ + headLen,
        tailZ: shaftStartZ - 0.026 * S
    });

    const matHead = makeMat('mat_bolt_head', 'metal_hardware', {
        color: pal.head, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y', weathering: 'subtle'
    });
    const matCollar = makeMat('mat_bolt_collar', 'metal_hardware', {
        color: pal.collar, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y', weathering: 'subtle'
    });
    const matShaft = makeMat('mat_bolt_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_y'
    });
    const matWrap = makeMat('mat_bolt_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.80, metalness: 0.04, microKind: 'leather', aoAxis: 'uniform'
    });
    const matVane = makeMat('mat_bolt_vane', 'cloth_accent', {
        color: pal.vane, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'uniform'
    });
    const matGlass = makeMat('mat_bolt_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide, aoAxis: 'uniform'
    });
    const matCore = makeMat('mat_bolt_core', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.14,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_bolt_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2F36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(0, 0, w, h * 0.20);
        ctx2d.fillRect(0, h * 0.80, w, h * 0.20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IV-Q', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_siege;
        if (matByName.mat_bolt_head) matByName.mat_bolt_head.color.set(p.head);
        if (matByName.mat_bolt_collar) matByName.mat_bolt_collar.color.set(p.collar);
        if (matByName.mat_bolt_shaft) matByName.mat_bolt_shaft.color.set(p.shaft);
        if (matByName.mat_bolt_wrap) matByName.mat_bolt_wrap.color.set(p.wrap);
        if (matByName.mat_bolt_vane) matByName.mat_bolt_vane.color.set(p.vane);
        if (matByName.mat_bolt_glass) matByName.mat_bolt_glass.color.set(p.glass);
        if (matByName.mat_bolt_core) {
            matByName.mat_bolt_core.color.set(p.glow);
            setDayEmissive(matByName.mat_bolt_core, p.glow, 0.35);
            setNightEmissive(matByName.mat_bolt_core, p.glow, 1.55);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 3: Tapered Hardwood Quarrel Shaft
    const shaftGeo = makeLatheProfile([
        [0, L.shaftStartZ],
        [L.rShaft * 0.88, L.shaftStartZ],
        [L.rShaft * 0.96, L.shaftStartZ + L.vaneLen * 0.6],
        [L.rShaft * 1.02, 0],
        [L.rShaft * 1.12, L.shaftEndZ + 0.012 * S],
        [0, L.shaftEndZ + 0.012 * S]
    ], 14);
    shaftGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('bolt_main_shaft', shaftGeo, matShaft)));
    shaftGeo.dispose();

    // Stage 2: Sculpted Ferrule Collar, Rear Flange, Cooling Vents & Rivets
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.06, 0],
        [L.rCollar * 0.96, L.collarLen * 0.18],
        [L.rCollar, L.collarLen * 0.58],
        [L.rCollar * 0.86, L.collarLen * 0.92],
        [L.rShaft * 0.95, L.collarLen],
        [0, L.collarLen]
    ], 12), 0.14);
    collarGeo.rotateX(Math.PI * 0.5);
    const collarMesh = markNamedPart(makeMesh('bolt_ferrule_collar', collarGeo, matCollar));
    collarMesh.position.set(0, 0, L.collarZ);
    spinPivot.add(collarMesh);
    collarGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaft * 1.10, 0], [L.rCollar * 1.12, 0.008 * S],
        [L.rCollar * 1.12, 0.018 * S], [L.rShaft * 1.08, 0.024 * S], [0, 0.024 * S]
    ], 12), 0.12);
    flangeGeo.rotateX(Math.PI * 0.5);
    const flangeMesh = markNamedPart(makeMesh('bolt_ferrule_flange', flangeGeo, matHead));
    flangeMesh.position.set(0, 0, L.collarZ - 0.014 * S);
    spinPivot.add(flangeMesh);
    flangeGeo.dispose();

    const ventGeo = makeRecessedPanel(0.016 * S, 0.036 * S, 0.012 * S, 0.0035 * S, 0.006 * S, 0.0018 * S);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`bolt_collar_vent_${i + 1}`, ventGeo, matHead);
        vent.position.set(Math.cos(a) * L.rCollar * 0.90, Math.sin(a) * L.rCollar * 0.90, L.collarZ + L.collarLen * 0.48);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.0038 * S, 0.0044 * S, 0.006 * S, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const riv = makeMesh(`bolt_ferrule_rivet_${i + 1}`, rivetGeo, matCollar);
        riv.position.set(Math.cos(a) * L.rCollar * 0.96, Math.sin(a) * L.rCollar * 0.96, L.collarZ + 0.014 * S);
        riv.rotation.set(0, 0, a - Math.PI * 0.5);
        spinPivot.add(riv);
    }
    rivetGeo.dispose();

    mountSurfaceDecal('bolt_caliber_decal', collarMesh, matStencil, [0.020 * S, 0.022 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 1: Swappable 4-Stage Warhead
    if (warheadStyle === 'broadhead') {
        const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen, 0.056 * S, 0.076 * S, 0.022 * S, 0.40), 0.16);
        bladeGeo.rotateX(Math.PI * 0.5);
        const mainBlade = markNamedPart(makeMesh('bolt_broadhead_blade', bladeGeo, matHead));
        mainBlade.position.set(0, 0, L.shaftEndZ);
        spinPivot.add(mainBlade);
        bladeGeo.dispose();

        const spineGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen * 0.88, 0.032 * S, 0.044 * S, 0.014 * S, 0.44), 0.14);
        spineGeo.rotateX(Math.PI * 0.5);
        spineGeo.rotateZ(Math.PI * 0.5);
        const spineBlade = makeMesh('bolt_broadhead_spine', spineGeo, matHead);
        spineBlade.position.set(0, 0, L.shaftEndZ + 0.006 * S);
        spinPivot.add(spineBlade);
        spineGeo.dispose();

        const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.016 * S], [0.054 * S, -0.032 * S], [0.040 * S, 0.028 * S], [0, 0.072 * S]
        ], 0.012 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.003 * S }), 0.14);
        for (const sgn of [-1, 1]) {
            const barb = makeMesh(`bolt_broadhead_barb_${sgn > 0 ? 'l' : 'r'}`, barbGeo, matHead);
            barb.rotation.set(Math.PI * 0.5, 0, sgn > 0 ? 0 : Math.PI);
            barb.position.set(0, 0, L.shaftEndZ + 0.042 * S);
            spinPivot.add(barb);
        }
        barbGeo.dispose();

        const pinGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.028 * S, 6);
        pinGeo.rotateZ(Math.PI * 0.5);
        const pin = makeMesh('bolt_broadhead_pin', pinGeo, matCollar);
        pin.position.set(0, 0, L.shaftEndZ + 0.022 * S);
        spinPivot.add(pin);
        pinGeo.dispose();
    } else if (warheadStyle === 'armor_piercing') {
        const bodkinGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [L.rCollar * 0.92, 0],
            [L.rCollar * 1.28, L.headLen * 0.24],
            [L.rCollar * 0.96, L.headLen * 0.58],
            [0.002 * S, L.headLen],
            [0, L.headLen]
        ], 4)), 0.18);
        bodkinGeo.rotateX(Math.PI * 0.5);
        bodkinGeo.rotateZ(Math.PI * 0.25);
        const bodkin = markNamedPart(makeMesh('bolt_bodkin_core', bodkinGeo, matHead));
        bodkin.position.set(0, 0, L.shaftEndZ);
        spinPivot.add(bodkin);
        bodkinGeo.dispose();

        const cutterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.036 * S, -0.012 * S], [0.024 * S, 0.046 * S], [0, 0.088 * S]
        ], 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S }), 0.14);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const fl = makeMesh(`bolt_bodkin_flange_${i + 1}`, cutterGeo, matHead);
            fl.rotation.set(Math.PI * 0.5, 0, a);
            fl.position.set(0, 0, L.shaftEndZ + 0.024 * S);
            spinPivot.add(fl);
        }
        cutterGeo.dispose();

        const shoulderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCollar * 1.15, 0], [L.rCollar * 1.32, 0.012 * S],
            [L.rCollar * 1.04, 0.028 * S], [0, 0.028 * S]
        ], 8), 0.14);
        shoulderGeo.rotateX(Math.PI * 0.5);
        const shoulder = makeMesh('bolt_bodkin_shoulder', shoulderGeo, matCollar);
        shoulder.position.set(0, 0, L.shaftEndZ - 0.004 * S);
        spinPivot.add(shoulder);
        shoulderGeo.dispose();
    } else {
        const innerCrystalGeo = makeFaceted(makeLatheProfile([
            [0, 0.012 * S],
            [L.rCollar * 0.55, 0.018 * S],
            [L.rCollar * 0.82, L.headLen * 0.42],
            [0.002 * S, L.headLen * 0.88],
            [0, L.headLen * 0.88]
        ], 6));
        innerCrystalGeo.rotateX(Math.PI * 0.5);
        const innerCrystal = markNamedPart(makeMesh('bolt_crystal_inner', innerCrystalGeo, matCore, false));
        innerCrystal.position.set(0, 0, L.shaftEndZ);
        spinPivot.add(innerCrystal);
        innerCrystalGeo.dispose();

        const outerCrystalGeo = makeFaceted(makeLatheProfile([
            [0, 0],
            [L.rCollar * 0.85, 0.006 * S],
            [L.rCollar * 1.24, L.headLen * 0.36],
            [L.rCollar * 0.72, L.headLen * 0.74],
            [0.002 * S, L.headLen],
            [0, L.headLen]
        ], 6));
        outerCrystalGeo.rotateX(Math.PI * 0.5);
        const outerCrystal = markNamedPart(makeMesh('bolt_crystal_outer', outerCrystalGeo, matGlass, false));
        outerCrystal.position.set(0, 0, L.shaftEndZ);
        spinPivot.add(outerCrystal);
        outerCrystalGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const c = Math.cos(a);
            const s = Math.sin(a);
            const r0 = L.rCollar * 0.82;
            const r1 = L.rCollar * 1.30;
            const r2 = L.rCollar * 0.88;
            const prongGeo = makeTaperedTube([
                [c * r0, s * r0, L.shaftEndZ - 0.010 * S],
                [c * r1, s * r1, L.shaftEndZ + L.headLen * 0.34],
                [c * r2, s * r2, L.shaftEndZ + L.headLen * 0.68]
            ], [0.0055 * S, 0.0045 * S, 0.0022 * S], 10, 6);
            spinPivot.add(makeMesh(`bolt_crystal_prong_${i + 1}`, prongGeo, matCollar));
            prongGeo.dispose();
        }
    }

    // Stage 3: Leather Spiral Wrap, Brass Clamping Bands & Longitudinal Ribs
    const wrapStartZ = L.shaftStartZ + L.vaneLen + 0.025 * S;
    const wrapEndZ = L.collarZ - 0.028 * S;
    const wrapSpan = Math.max(0.08 * S, wrapEndZ - wrapStartZ);
    const wrapPts = [];
    for (let k = 0; k <= 24; k++) {
        const t = k / 24;
        const ang = t * Math.PI * 6;
        const r = L.rShaft + 0.0025 * S;
        wrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, wrapStartZ + t * wrapSpan]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.0055 * S, 24, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('bolt_shaft_wrap', wrapGeo, matWrap)));
    wrapGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 0.98, 0], [L.rShaft * 1.28, 0.003 * S],
        [L.rShaft * 1.28, 0.015 * S], [L.rShaft * 0.98, 0.018 * S], [0, 0.018 * S]
    ], 12);
    bandGeo.rotateX(Math.PI * 0.5);
    const bandPositions = [wrapStartZ - 0.012 * S, wrapStartZ + wrapSpan * 0.5 - 0.009 * S, wrapEndZ - 0.004 * S];
    for (const [bi, bz] of bandPositions.entries()) {
        const band = makeMesh(`bolt_shaft_band_${bi + 1}`, bandGeo, matCollar);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    const ribLen = Math.max(0.07 * S, wrapSpan * 0.86);
    const ribGeo = makeRoundedBox(0.0048 * S, 0.0048 * S, ribLen, 0.0018 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`bolt_shaft_rib_${i + 1}`, ribGeo, matHead);
        rib.position.set(Math.cos(a) * (L.rShaft + 0.0012 * S), Math.sin(a) * (L.rShaft + 0.0012 * S), wrapStartZ + wrapSpan * 0.5);
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    // Stage 4: Helical Canted Fletching Vanes, Vane Spines, Tail Ferrule & Recessed Moon-Nock
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.vaneLen * 0.86, 0],
        [L.vaneLen, 0.036 * S],
        [L.vaneLen * 0.58, 0.048 * S],
        [L.vaneLen * 0.44, 0.030 * S],
        [L.vaneLen * 0.28, 0.042 * S],
        [0.016 * S, 0.018 * S]
    ], 0.0055 * S, 0.0018 * S, { axis: 'x', cornerRadius: 0.003 * S }), 0.12);
    const vaneSpineGeo = makeRoundedBox(0.0065 * S, 0.0065 * S, L.vaneLen * 0.88, 0.002 * S, 1, 2.4);
    for (let i = 0; i < finCount; i++) {
        const ang = finCount === 2 ? i * Math.PI : (i / finCount) * Math.PI * 2;
        const vane = markNamedPart(makeMesh(`bolt_fletching_vane_${i + 1}`, vaneGeo, matVane));
        vane.rotation.order = 'ZYX';
        vane.rotation.set(0.078, 0, ang);
        vane.position.set(Math.cos(ang) * L.rShaft * 0.82, Math.sin(ang) * L.rShaft * 0.82, L.shaftStartZ + 0.016 * S);
        spinPivot.add(vane);

        const vSpine = makeMesh(`bolt_fletching_spine_${i + 1}`, vaneSpineGeo, matCollar);
        vSpine.rotation.order = 'ZYX';
        vSpine.rotation.set(0, 0, ang);
        vSpine.position.set(Math.cos(ang) * (L.rShaft + 0.001 * S), Math.sin(ang) * (L.rShaft + 0.001 * S), L.shaftStartZ + 0.016 * S + L.vaneLen * 0.44);
        spinPivot.add(vSpine);
    }
    vaneGeo.dispose();
    vaneSpineGeo.dispose();

    const tailCollarGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 0.96, 0], [L.rShaft * 1.24, 0.006 * S],
        [L.rShaft * 1.24, 0.022 * S], [L.rShaft * 0.92, 0.028 * S], [0, 0.028 * S]
    ], 12);
    tailCollarGeo.rotateX(Math.PI * 0.5);
    const tailCollar = markNamedPart(makeMesh('bolt_tail_collar', tailCollarGeo, matCollar));
    tailCollar.position.set(0, 0, L.shaftStartZ - 0.006 * S);
    spinPivot.add(tailCollar);
    tailCollarGeo.dispose();

    const nockGeo = makeRecessedPanel(L.rShaft * 2.15, L.rShaft * 2.15, 0.032 * S, 0.0045 * S, 0.018 * S, 0.0025 * S);
    const nock = markNamedPart(makeMesh('bolt_rear_nock', nockGeo, matHead));
    nock.rotation.y = Math.PI;
    nock.position.set(0, 0, L.shaftStartZ - 0.010 * S);
    spinPivot.add(nock);
    nockGeo.dispose();

    // Optional Counter-Rotating Energy Core Ring
    if (energyRings) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.collarZ + L.collarLen * 0.45], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rCollar * 1.68, 0.0052 * S, 8, 18);
        corePivot.add(makeMesh('bolt_energy_ring', ringGeo, matCore, false));
        ringGeo.dispose();

        const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const pip = makeMesh(`bolt_energy_pip_${i + 1}`, pipGeo, matCore, false);
            pip.position.set(Math.cos(a) * L.rCollar * 1.92, Math.sin(a) * L.rCollar * 1.92, 0);
            corePivot.add(pip);
        }
        pipGeo.dispose();
    }

    // Strongly-Bound Sockets & Physics Collider
    addSocket('nose_hit', animGroup, [0, 0, L.tipZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_crossbow_bolt', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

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