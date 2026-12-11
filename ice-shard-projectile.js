// Asset: ice_shard_projectile | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'ice_shard_projectile',
    name: 'Ice Shard Projectile',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'ice', 'crystal', 'arcane', 'mage', 'frost', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_cyan', options: ['glacial_cyan', 'abyssal_frost', 'aurora_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shardLength: { type: 'number', group: 'proportion', default: 0.84, min: 0.66, max: 1.02, step: 0.06 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasFrostRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Lance', values: { colorway: 'glacial_cyan', accentColor: '', shardLength: 0.84, finCount: 3, hasFrostRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frost Dart', values: { colorway: 'abyssal_frost', accentColor: '', shardLength: 0.66, finCount: 3, hasFrostRing: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Aurora Cryo Spear', values: { colorway: 'aurora_violet', accentColor: '', shardLength: 1.02, finCount: 4, hasFrostRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Luminous Frost Bolt', values: { colorway: 'glacial_cyan', accentColor: '#00E5FF', shardLength: 0.90, finCount: 3, hasFrostRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Quad-Fin Ice Quarrel', values: { colorway: 'abyssal_frost', accentColor: '#7CE8FF', shardLength: 0.78, finCount: 4, hasFrostRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['frost_mage_staff', 'glacial_rune_vortex', 'cryo_elixir_vial', 'arctic_crystal_quiver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeVolumetricShellPair, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_cyan', 'abyssal_frost', 'aurora_violet'], 'glacial_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shardLength = clamp(options.shardLength, 0.66, 1.02, 0.84);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const hasFrostRing = options.hasFrostRing !== undefined ? Boolean(options.hasFrostRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shardLength, finCount, hasFrostRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        glacial_cyan: {
            glass: '#9BE7FF', vane: '#6FD3F5', stone: '#364A5E',
            metal: '#C6D4E1', wrap: '#2A384A', glow: '#00E5FF', halo: '#80F2FF'
        },
        abyssal_frost: {
            glass: '#7CC6FE', vane: '#4A9EE8', stone: '#273549',
            metal: '#A9BACB', wrap: '#1F2B3D', glow: '#38BDF8', halo: '#7DD3FC'
        },
        aurora_violet: {
            glass: '#C4B5FD', vane: '#8B7CF6', stone: '#373252',
            metal: '#D4D0E8', wrap: '#2A2542', glow: '#A855F7', halo: '#D8B4FE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = shardLength * S;
    const halfL = totalLen * 0.5;
    const headLen = 0.24 * S;
    const collarLen = 0.088 * S;
    const vaneLen = 0.18 * S;
    const shaftStartZ = -halfL + 0.05 * S;
    const shaftEndZ = halfL - headLen;

    const L = strictLayout({
        S,
        len: totalLen,
        halfL,
        rShaft: 0.017 * S,
        rRing: 0.056 * S,
        headLen,
        collarLen,
        vaneLen,
        shaftStartZ,
        shaftEndZ
    });

    const matCrystal = makeMat('mat_ice_crystal', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.60, depthWrite: false, side: THREE.FrontSide,
        aoAxis: 'radial_y'
    });
    const matVane = makeMat('mat_ice_vane', 'primary_surface', {
        color: pal.vane, roughness: 0.36, metalness: 0.08, aoAxis: 'uniform'
    });
    const matStone = makeMat('mat_glacier_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_frost_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matWrap = makeMat('mat_rime_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.74, metalness: 0.05, microKind: 'cloth_fold', aoAxis: 'uniform'
    });
    const matCore = makeMat('mat_frost_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plumeGradTex = makeVfxAlphaGradient('vertical_fade', {
        size: 128, colorRamp: ['#FFFFFF', pal.halo, glowHex, pal.stone]
    });
    const matPlumeCore = makeMat('mat_plume_core', 'emissive_core', {
        color: '#E6FAFF', roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });
    const matPlumeHalo = makeMat('mat_plume_halo', 'glass_clear', {
        color: pal.halo, map: plumeGradTex, roughness: 0.18, metalness: 0.05,
        transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ice_crystal) matByName.mat_ice_crystal.color.set(p.glass);
        if (matByName.mat_ice_vane) matByName.mat_ice_vane.color.set(p.vane);
        if (matByName.mat_glacier_stone) matByName.mat_glacier_stone.color.set(p.stone);
        if (matByName.mat_frost_metal) matByName.mat_frost_metal.color.set(p.metal);
        if (matByName.mat_rime_wrap) matByName.mat_rime_wrap.color.set(p.wrap);
        if (matByName.mat_frost_core) {
            matByName.mat_frost_core.color.set(g);
            setDayEmissive(matByName.mat_frost_core, g, 0.48);
            setNightEmissive(matByName.mat_frost_core, g, 1.65);
        }
        if (matByName.mat_plume_core) {
            setDayEmissive(matByName.mat_plume_core, g, 0.45);
            setNightEmissive(matByName.mat_plume_core, g, 1.40);
        }
        if (matByName.mat_plume_halo) {
            matByName.mat_plume_halo.color.set(p.halo);
            setDayEmissive(matByName.mat_plume_halo, g, 0.25);
            setNightEmissive(matByName.mat_plume_halo, g, 0.85);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 3: Faceted glacial-stone shaft fuselage
    const shaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.shaftStartZ],
        [L.rShaft * 0.90, L.shaftStartZ],
        [L.rShaft * 1.02, L.shaftStartZ + 0.09 * S],
        [L.rShaft * 0.96, 0],
        [L.rShaft * 1.14, L.shaftEndZ],
        [0, L.shaftEndZ]
    ], 8)), 0.10);
    shaftGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('ice_main_shaft', shaftGeo, matStone)));
    shaftGeo.dispose();

    // Stage 2: Sculpted frosted-silver ferrule collar & cryo vents
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.05, 0],
        [L.rShaft * 1.82, 0.018 * S],
        [L.rShaft * 1.98, L.collarLen * 0.56],
        [L.rShaft * 1.56, L.collarLen],
        [0, L.collarLen]
    ], 8), 0.14);
    collarGeo.rotateX(Math.PI * 0.5);
    const collar = markNamedPart(makeMesh('ice_ferrule_collar', collarGeo, matMetal));
    collar.position.set(0, 0, L.shaftEndZ - L.collarLen * 0.56);
    spinPivot.add(collar);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.020 * S, 0.048 * S, 0.016 * S, 0.004 * S, 0.007 * S, 0.002 * S);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const vent = makeMesh(`ice_collar_vent_${i + 1}`, ventGeo, matMetal);
        vent.position.set(Math.cos(a) * L.rShaft * 1.72, Math.sin(a) * L.rShaft * 1.72, L.shaftEndZ - 0.012 * S);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    // Stage 1: Dual-layer crystalline warhead (inner emissive heart + outer translucent ice spearhead + 4 ice barbs)
    const coreHeadGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeDiamondBlade(L.headLen * 0.80, 0.036 * S, 0.048 * S, 0.022 * S, 0.36)
    ), 0.12);
    coreHeadGeo.rotateX(Math.PI * 0.5);
    const warheadCore = markNamedPart(makeMesh('ice_warhead_core', coreHeadGeo, matCore));
    warheadCore.position.set(0, 0, L.shaftEndZ + 0.006 * S);
    spinPivot.add(warheadCore);
    coreHeadGeo.dispose();

    const shellHeadGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeDiamondBlade(L.headLen, 0.068 * S, 0.094 * S, 0.046 * S, 0.38)
    ), 0.18);
    shellHeadGeo.rotateX(Math.PI * 0.5);
    const warheadShell = markNamedPart(makeMesh('ice_warhead_shell', shellHeadGeo, matCrystal));
    warheadShell.position.set(0, 0, L.shaftEndZ - 0.010 * S);
    spinPivot.add(warheadShell);
    shellHeadGeo.dispose();

    const barbGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
        [0, -0.026 * S], [0.066 * S, -0.046 * S], [0.048 * S, 0.026 * S], [0, 0.092 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S })), 0.15);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const barb = makeMesh(`ice_warhead_barb_${i + 1}`, barbGeo, matVane);
        barb.rotation.set(Math.PI * 0.5, 0, ang);
        barb.position.set(0, 0, L.shaftEndZ + 0.048 * S);
        spinPivot.add(barb);
    }
    barbGeo.dispose();

    // Stage 3 Detail: Spiral rime-cord wrap, metallic bands, longitudinal ribs, rune decal
    const wrapPts = [];
    for (let k = 0; k <= 24; k++) {
        const t = k / 24;
        const ang = t * Math.PI * 6;
        const r = L.rShaft + 0.0035 * S;
        wrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, -0.10 * S + t * 0.21 * S]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.006 * S, 24, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('ice_shaft_wrap', wrapGeo, matWrap)));
    wrapGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, 0], [L.rShaft, 0], [L.rShaft * 1.36, 0.004 * S],
        [L.rShaft * 1.36, 0.022 * S], [L.rShaft, 0.026 * S], [0, 0.026 * S]
    ], 10);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bz] of [[1, -0.12 * S], [2, 0.11 * S], [3, L.shaftStartZ + L.vaneLen + 0.018 * S]]) {
        const band = makeMesh(`ice_shaft_band_${bi}`, bandGeo, matMetal);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    const ribGeo = makeRoundedBox(0.006 * S, 0.006 * S, 0.24 * S, 0.002 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`ice_shaft_rib_${i + 1}`, ribGeo, matVane);
        rib.position.set(Math.cos(a) * (L.rShaft + 0.0015 * S), Math.sin(a) * (L.rShaft + 0.0015 * S), -0.015 * S);
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    const matRune = makeCanvasDecal('mat_ice_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6FAFF';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.10);
        ctx2d.lineTo(w * 0.85, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.90);
        ctx2d.lineTo(w * 0.15, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.moveTo(w * 0.28, h * 0.50);
        ctx2d.lineTo(w * 0.72, h * 0.50);
        ctx2d.stroke();
    }, { width: 128, height: 128, roughness: 0.24, metalness: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });
    mountSurfaceDecal('ice_rune_stencil', collar, matRune, [0.026 * S, 0.026 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 4: Canted crystalline stabilizer vanes & recessed cryo-exhaust nozzle + volumetric frost plume
    const vaneGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
        [0, 0], [L.vaneLen * 0.86, 0], [L.vaneLen, 0.048 * S],
        [L.vaneLen * 0.56, 0.062 * S], [L.vaneLen * 0.40, 0.038 * S],
        [L.vaneLen * 0.24, 0.052 * S], [0.018 * S, 0.022 * S]
    ], 0.007 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S })), 0.15);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const vane = markNamedPart(makeMesh(`ice_stabilizer_vane_${i + 1}`, vaneGeo, matVane));
        vane.rotation.order = 'ZYX';
        vane.rotation.set(0.075, 0, ang);
        vane.position.set(Math.cos(ang) * L.rShaft * 0.84, Math.sin(ang) * L.rShaft * 0.84, L.shaftStartZ + 0.018 * S);
        spinPivot.add(vane);
    }
    vaneGeo.dispose();

    const nozzleGeo = makeRecessedPanel(L.rShaft * 2.25, L.rShaft * 2.25, 0.044 * S, 0.005 * S, 0.024 * S, 0.003 * S);
    const nozzle = markNamedPart(makeMesh('ice_rear_nozzle', nozzleGeo, matMetal));
    nozzle.rotation.y = Math.PI;
    nozzle.position.set(0, 0, L.shaftStartZ - 0.014 * S);
    spinPivot.add(nozzle);
    nozzleGeo.dispose();

    const nozzleCoreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rShaft * 0.72, 0));
    const nozzleCore = makeMesh('ice_nozzle_core', nozzleCoreGeo, matCore, false);
    nozzleCore.position.set(0, 0, L.shaftStartZ - 0.020 * S);
    spinPivot.add(nozzleCore);
    nozzleCoreGeo.dispose();

    const plumeGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.024 * S], [0.014 * S, 0.085 * S], [0, 0.155 * S]
    ], 10);
    plumeGeo.rotateX(-Math.PI * 0.5);
    const plumePair = makeVolumetricShellPair('ice_exhaust_plume', plumeGeo, matPlumeCore, matPlumeHalo, {
        coreScale: 0.56, gltfSafeOpaqueCore: true
    });
    plumePair.group.position.set(0, 0, L.shaftStartZ - 0.016 * S);
    spinPivot.add(plumePair.group);
    plumeGeo.dispose();

    // Optional Stage 2 Orbiting Cryo Rune Ring & Crystal Splinters
    if (hasFrostRing) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.shaftEndZ - 0.028 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -38, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0065 * S, 8, 18);
        const frostRing = makeMesh('ice_frost_ring', ringGeo, matCore, false);
        frostRing.userData.allowFloat = true;
        corePivot.add(frostRing);
        ringGeo.dispose();

        const splinterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), 0.14);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const splinter = makeMesh(`ice_orbit_splinter_${i + 1}`, splinterGeo, matVane, false);
            splinter.position.set(Math.cos(a) * (L.rRing + 0.010 * S), Math.sin(a) * (L.rRing + 0.010 * S), 0);
            splinter.scale.set(0.75, 0.75, 1.8);
            splinter.userData.allowFloat = true;
            corePivot.add(splinter);
        }
        splinterGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, L.shaftEndZ + L.headLen - 0.010 * S], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.shaftStartZ - 0.036 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_ice_shard_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}