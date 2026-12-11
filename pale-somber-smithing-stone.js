// Asset: pale_somber_smithing_stone | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Faceted pale alabaster-ash mineral spire in a dark basalt slag bed,
// glowing somber crystal core + fissures, forged-iron rune collar, optional claw cradle & orbiting halo.

export const meta = {
    id: 'pale_somber_smithing_stone',
    name: 'Pale Somber Smithing Stone',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'upgrade_material', 'smithing_relic'],
    sceneTags: ['smithing_stone', 'somber', 'pale', 'mineral', 'crystal', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'somber_ancient', options: ['somber_faint', 'somber_pure', 'somber_ancient'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stoneHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.02 },
        shardCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasForgeCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ancient Pale Somber Stone',
            values: { tier: 'somber_ancient', accentColor: '', stoneHeight: 0.42, shardCount: 5, hasForgeCradle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Faint Somber Shard',
            values: { tier: 'somber_faint', accentColor: '', stoneHeight: 0.32, shardCount: 3, hasForgeCradle: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Somber Monolith',
            values: { tier: 'somber_ancient', accentColor: '#C8F4FF', stoneHeight: 0.54, shardCount: 7, hasForgeCradle: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Moonlit Stone',
            values: { tier: 'somber_pure', accentColor: '#9FE8FF', stoneHeight: 0.44, shardCount: 6, hasForgeCradle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Raw Unbound Cluster',
            values: { tier: 'somber_pure', accentColor: '#D6B8FF', stoneHeight: 0.38, shardCount: 4, hasForgeCradle: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ancient_dragon_smithing_stone', 'runic_blacksmith_anvil', 'golden_elixir_flask', 'forged_iron_whetblade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['somber_faint', 'somber_pure', 'somber_ancient'], 'somber_ancient');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stoneHeight = clamp(options.stoneHeight, 0.32, 0.54, 0.42);
    const shardCount = clampInt(options.shardCount, 3, 7, 5);
    const hasForgeCradle = options.hasForgeCradle !== undefined ? Boolean(options.hasForgeCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ tier, accentColor, stoneHeight, shardCount, hasForgeCradle, nightMode, scale: S });

    const rarityMap = { somber_faint: 'rare', somber_pure: 'epic', somber_ancient: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[tier] || 'epic'
    });

    const PALETTES = {
        somber_faint: { stone: '#CFD5DE', basalt: '#4A505A', iron: '#4B5461', core: '#A8D8F0', shell: '#DCEEFF' },
        somber_pure: { stone: '#E0E5EC', basalt: '#3F454F', iron: '#5B626E', core: '#C8B8FF', shell: '#ECE8FF' },
        somber_ancient: { stone: '#EAECEF', basalt: '#363C45', iron: '#6A6358', core: '#B8ECFF', shell: '#E8F7FF' }
    };
    const pal = PALETTES[tier] || PALETTES.somber_ancient;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        baseH: 0.068 * S,
        rBase: 0.148 * S,
        stoneH: stoneHeight * S,
        rSpire: 0.092 * S,
        waistY: (0.068 + stoneHeight * 0.28) * S,
        rWaist: 0.096 * S,
        rCore: 0.032 * S,
        rHalo: 0.146 * S,
        medDiam: 0.056 * S,
        shardCount,
        hasForgeCradle
    });

    const matPaleStone = makeMat('mat_pale_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'cool'
    });
    const matBasalt = makeMat('mat_basalt_matrix', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.90,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle',
        aoMode: 'cool'
    });
    const matForgeIron = makeMat('mat_forge_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        weathering: 'subtle'
    });
    const matHaloRing = makeMat('mat_halo_ring', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matSomberCore = makeMat('mat_somber_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.14,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.50 : 0.36,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.36,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matCrystalShell = makeMat('mat_crystal_shell', 'glass_clear', {
        color: pal.shell,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matRuneDecal = makeCanvasDecal('mat_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.06, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D8E6F2';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#9FE8FF';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.68);
        ctx.lineTo(cx + r * 0.40, cy);
        ctx.lineTo(cx, cy + r * 0.68);
        ctx.lineTo(cx - r * 0.40, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.72);
        ctx.lineTo(cx, cy + r * 0.72);
        ctx.moveTo(cx - r * 0.54, cy - r * 0.16);
        ctx.lineTo(cx + r * 0.54, cy - r * 0.16);
        ctx.moveTo(cx - r * 0.34, cy + r * 0.24);
        ctx.lineTo(cx + r * 0.34, cy + r * 0.24);
        ctx.stroke();

        ctx.fillStyle = '#E8F7FF';
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.16, r * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.24,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerMaterialEffect(matSomberCore, {
        pulseHz: roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 0.85,
        pulseAmpRange: [0.85, 1.15]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.tier] || PALETTES.somber_ancient;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_pale_stone) matByName.mat_pale_stone.color.set(p.stone);
        if (matByName.mat_basalt_matrix) matByName.mat_basalt_matrix.color.set(p.basalt);
        if (matByName.mat_forge_iron) matByName.mat_forge_iron.color.set(p.iron);
        if (matByName.mat_halo_ring) matByName.mat_halo_ring.color.set(p.iron);
        if (matByName.mat_crystal_shell) matByName.mat_crystal_shell.color.set(p.shell);
        if (matByName.mat_somber_core) {
            matByName.mat_somber_core.color.set(g);
            setDayEmissive(matByName.mat_somber_core, g, 0.36);
            setNightEmissive(matByName.mat_somber_core, g, 1.50);
        }
        if (matByName.mat_rune_decal) {
            setDayEmissive(matByName.mat_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_rune_decal, g, 1.25);
        }
    });

    const makeHexProfile = (sides, jitterAmp, phase) => {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const a = phase + (i / sides) * Math.PI * 2;
            const r = 1.0 + Math.sin(a * 2.0 + phase) * jitterAmp;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const basaltRaw = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.94, 0],
        [L.rBase * 1.02, L.baseH * 0.42],
        [L.rBase * 0.86, L.baseH * 0.84],
        [L.rBase * 0.68, L.baseH],
        [0, L.baseH]
    ], 7);
    const basaltGeo = bakeConvexEdgeHighlight(makeFaceted(basaltRaw), 0.14);
    animGroup.add(markNamedPart(makeMesh('stone_basalt_base', basaltGeo, matBasalt)));
    basaltGeo.dispose();

    const spireProfile = makeHexProfile(6, 0.08, 0.25);
    const spirePath = [
        [0, L.baseH * 0.24, 0],
        [0.004 * S, L.baseH + L.stoneH * 0.26, -0.003 * S],
        [0.009 * S, L.baseH + L.stoneH * 0.62, -0.006 * S],
        [0.012 * S, L.baseH + L.stoneH * 0.88, -0.004 * S],
        [0.014 * S, L.baseH + L.stoneH, -0.002 * S]
    ];
    const spireRaw = makeLoftSurface(spirePath, [
        { t: 0.0, profile: spireProfile, scaleX: L.rSpire * 1.02, scaleY: L.rSpire * 0.94 },
        { t: 0.28, profile: spireProfile, scaleX: L.rSpire * 0.96, scaleY: L.rSpire * 0.90, twistDeg: 6 },
        { t: 0.65, profile: spireProfile, scaleX: L.rSpire * 0.72, scaleY: L.rSpire * 0.66, twistDeg: 14 },
        { t: 0.88, profile: spireProfile, scaleX: L.rSpire * 0.42, scaleY: L.rSpire * 0.38, twistDeg: 20 },
        { t: 1.0, profile: spireProfile, scaleX: L.rSpire * 0.08, scaleY: L.rSpire * 0.08, twistDeg: 24 }
    ], { tubularSeg: 10, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(spireRaw), 0.16);
    animGroup.add(markNamedPart(makeMesh('stone_hero_spire', spireGeo, matPaleStone)));
    spireGeo.dispose();

    const secProfile = makeHexProfile(5, 0.09, 0.9);
    const secH = L.stoneH * 0.72;
    const secRaw = makeLoftSurface([
        [-0.036 * S, L.baseH * 0.30, -0.032 * S],
        [-0.062 * S, L.baseH + secH * 0.45, -0.050 * S],
        [-0.084 * S, L.baseH + secH * 0.84, -0.064 * S],
        [-0.092 * S, L.baseH + secH, -0.070 * S]
    ], [
        { t: 0.0, profile: secProfile, scaleX: L.rSpire * 0.64, scaleY: L.rSpire * 0.60 },
        { t: 0.48, profile: secProfile, scaleX: L.rSpire * 0.56, scaleY: L.rSpire * 0.52, twistDeg: -10 },
        { t: 0.86, profile: secProfile, scaleX: L.rSpire * 0.30, scaleY: L.rSpire * 0.28, twistDeg: -16 },
        { t: 1.0, profile: secProfile, scaleX: L.rSpire * 0.06, scaleY: L.rSpire * 0.06, twistDeg: -20 }
    ], { tubularSeg: 8, radialSeg: 5, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const secGeo = bakeConvexEdgeHighlight(makeFaceted(secRaw), 0.16);
    animGroup.add(markNamedPart(makeMesh('stone_secondary_spire', secGeo, matPaleStone)));
    secGeo.dispose();

    const coreY = L.baseH + L.stoneH * 0.52;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [-0.028 * S, coreY, 0.044 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    });
    const coreHeartGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    const coreHeart = markNamedPart(makeMesh('somber_core_heart', coreHeartGeo, matSomberCore, false));
    coreHeart.scale.set(0.86, 1.38, 0.86);
    coreHeart.userData.allowFloat = true;
    corePivot.add(coreHeart);
    coreHeartGeo.dispose();

    const coreShellGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore * 1.32, 0));
    const coreShell = markNamedPart(makeMesh('somber_core_shell', coreShellGeo, matCrystalShell, false));
    coreShell.scale.set(0.88, 1.42, 0.88);
    coreShell.userData.allowFloat = true;
    corePivot.add(coreShell);
    coreShellGeo.dispose();

    const evalSpireR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.baseH) / L.stoneH));
        return L.rSpire * (0.98 * (1 - u * 0.72));
    };

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.18) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const vPts = [];
        const vRads = [];
        for (let k = 0; k <= 5; k++) {
            const frac = k / 5;
            const y = L.baseH + L.stoneH * (0.14 + frac * 0.68);
            const r = evalSpireR(y) * 0.96 + 0.004 * S;
            const jag = Math.sin(frac * Math.PI * 2.2 + i) * 0.006 * S;
            vPts.push([c * r + s * jag, y, s * r - c * jag]);
            vRads.push((0.0075 - Math.abs(frac - 0.48) * 0.008) * S);
        }
        const veinGeo = makeTaperedTube(vPts, vRads, 8, 5, { profile: 'blade_lock', capEnds: true });
        animGroup.add(makeMesh(`stone_vein_${i + 1}`, veinGeo, matSomberCore, false));
        veinGeo.dispose();
    }

    const shardProfile = makeHexProfile(5, 0.10, 0.5);
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2 + 0.35;
        const dist = L.rBase * (0.58 + (i % 2) * 0.14);
        const hShard = L.stoneH * (0.28 + ((i * 37) % 10) * 0.022);
        const rShard = L.rSpire * (0.30 + ((i * 19) % 5) * 0.03);
        const tilt = 0.24 + (rand() - 0.5) * 0.12;
        const sx = Math.cos(ang) * dist;
        const sz = Math.sin(ang) * dist;
        const tipX = sx + Math.cos(ang) * Math.sin(tilt) * hShard;
        const tipZ = sz + Math.sin(ang) * Math.sin(tilt) * hShard;
        const sRaw = makeLoftSurface([
            [sx * 0.84, L.baseH * 0.36, sz * 0.84],
            [(sx + tipX) * 0.5, L.baseH + hShard * 0.52, (sz + tipZ) * 0.5],
            [tipX, L.baseH + hShard, tipZ]
        ], [
            { t: 0.0, profile: shardProfile, scaleX: rShard, scaleY: rShard * 0.92 },
            { t: 0.58, profile: shardProfile, scaleX: rShard * 0.74, scaleY: rShard * 0.70, twistDeg: 10 },
            { t: 1.0, profile: shardProfile, scaleX: rShard * 0.10, scaleY: rShard * 0.10, twistDeg: 18 }
        ], { tubularSeg: 6, radialSeg: 5, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(sRaw), 0.14);
        animGroup.add(makeMesh(`stone_shard_${i + 1}`, sGeo, matPaleStone));
        sGeo.dispose();
    }

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.62) * Math.PI;
        const outGeo = bakeConvexEdgeHighlight(makeFaceted(
            makeRoundedBox(0.056 * S, 0.044 * S, 0.048 * S, 0.010 * S, 1, 2.2, 0.78)
        ), 0.10);
        const outcrop = makeMesh(`basalt_outcrop_${i + 1}`, outGeo, matBasalt);
        outcrop.position.set(Math.cos(ang) * L.rBase * 0.76, L.baseH * 0.54, Math.sin(ang) * L.rBase * 0.76);
        outcrop.rotation.set((rand() - 0.5) * 0.12, ang + 0.4, (rand() - 0.5) * 0.12);
        animGroup.add(outcrop);
        outGeo.dispose();
    }

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWaist * 0.78, L.waistY - 0.018 * S],
        [L.rWaist * 1.06, L.waistY - 0.016 * S],
        [L.rWaist * 1.12, L.waistY],
        [L.rWaist * 1.06, L.waistY + 0.018 * S],
        [L.rWaist * 0.78, L.waistY + 0.018 * S],
        [L.rWaist * 0.78, L.waistY - 0.018 * S]
    ], 12), 0.12);
    animGroup.add(markNamedPart(makeMesh('stone_waist_band', bandGeo, matForgeIron)));
    bandGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [L.medDiam * 0.50, -0.008 * S],
        [L.medDiam * 0.54, 0],
        [L.medDiam * 0.48, 0.009 * S],
        [0, 0.009 * S]
    ], 14), 0.12);
    medGeo.rotateX(Math.PI * 0.5);

    const frontMed = markNamedPart(makeMesh('stone_front_medallion', medGeo, matForgeIron));
    frontMed.position.set(0, L.waistY, L.rWaist * 1.08);
    animGroup.add(frontMed);
    mountSurfaceDecal('decal_front_rune', frontMed, matRuneDecal, [L.medDiam * 0.84, L.medDiam * 0.84], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const backMed = markNamedPart(makeMesh('stone_back_medallion', medGeo, matForgeIron));
    backMed.position.set(0, L.waistY, -L.rWaist * 1.08);
    animGroup.add(backMed);
    mountSurfaceDecal('decal_back_rune', backMed, matRuneDecal, [L.medDiam * 0.84, L.medDiam * 0.84], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });
    medGeo.dispose();

    if (L.hasForgeCradle) {
        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 0.84, 0.006 * S],
            [L.rBase * 1.06, 0.008 * S],
            [L.rBase * 1.08, 0.032 * S],
            [L.rBase * 0.92, 0.038 * S],
            [L.rBase * 0.84, 0.034 * S],
            [L.rBase * 0.84, 0.006 * S]
        ], 8), 0.14);
        animGroup.add(markNamedPart(makeMesh('cradle_base_rim', rimGeo, matForgeIron)));
        rimGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const clawPts = [
                [c * L.rBase * 0.98, 0.022 * S, s * L.rBase * 0.98],
                [c * (L.rWaist * 1.24), L.baseH + (L.waistY - L.baseH) * 0.42, s * (L.rWaist * 1.24)],
                [c * (L.rWaist * 1.12), L.waistY, s * (L.rWaist * 1.12)],
                [c * (evalSpireR(L.waistY + 0.068 * S) + 0.012 * S), L.waistY + 0.068 * S, s * (evalSpireR(L.waistY + 0.068 * S) + 0.012 * S)]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.006 * S], 10, 6, { profile: 'strap', capEnds: true });
            animGroup.add(makeMesh(`cradle_claw_${i + 1}`, clawGeo, matForgeIron));
            clawGeo.dispose();

            const rivet = makeMesh(`cradle_rivet_${i + 1}`, rivetGeo, matForgeIron);
            rivet.position.set(c * (L.rWaist * 1.14), L.waistY, s * (L.rWaist * 1.14));
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        const haloY = L.baseH + L.stoneH * 0.58;
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, haloY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.30, 0, -0.18], pos: [0, 0, 0] });

        const haloGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rHalo - 0.010 * S, -0.007 * S],
            [L.rHalo + 0.010 * S, -0.005 * S],
            [L.rHalo + 0.012 * S, 0],
            [L.rHalo + 0.010 * S, 0.005 * S],
            [L.rHalo - 0.010 * S, 0.007 * S],
            [L.rHalo - 0.010 * S, -0.007 * S]
        ], 16), 0.12);
        const haloMesh = markNamedPart(makeMesh('cradle_runic_halo', haloGeo, matHaloRing));
        haloMesh.userData.allowFloat = true;
        ring1Offset.add(haloMesh);
        haloGeo.dispose();

        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const nodeMesh = makeMesh(`halo_crystal_node_${i + 1}`, nodeGeo, matSomberCore, false);
            nodeMesh.position.set(Math.cos(ang) * L.rHalo, 0, Math.sin(ang) * L.rHalo);
            nodeMesh.scale.set(0.85, 1.30, 0.85);
            nodeMesh.userData.allowFloat = true;
            ring1Offset.add(nodeMesh);
        }
        nodeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.baseH + L.stoneH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_somber_stone_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}