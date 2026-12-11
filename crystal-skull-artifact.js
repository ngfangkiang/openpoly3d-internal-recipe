// Asset: crystal_skull_artifact | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted quartz crystal skull relic with glowing inner core, Mesoamerican stepped plinth, and orbiting rune halo.

export const meta = {
    id: 'crystal_skull_artifact',
    name: 'Crystal Skull Artifact',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic', 'treasure_artifact'],
    sceneTags: ['crystal', 'skull', 'artifact', 'relic', 'loot', 'pickup', 'arcane', 'treasure', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        craniumScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasCrownAndPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitingHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Astral Relic Skull',
            values: { rarity: 'legendary', accentColor: '', craniumScale: 1.0, hasCrownAndPedestal: true, hasOrbitingHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Quartz Skull',
            values: { rarity: 'rare', accentColor: '', craniumScale: 0.88, hasCrownAndPedestal: false, hasOrbitingHalo: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Sovereign Relic',
            values: { rarity: 'legendary', accentColor: '', craniumScale: 1.15, hasCrownAndPedestal: true, hasOrbitingHalo: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Awakened Night Core',
            values: { rarity: 'epic', accentColor: '#00E5FF', craniumScale: 1.05, hasCrownAndPedestal: true, hasOrbitingHalo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crowned Crimson Relic',
            values: { rarity: 'epic', accentColor: '#FF3B6B', craniumScale: 0.95, hasCrownAndPedestal: true, hasOrbitingHalo: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'mesoamerican_sun_idol', 'arcane_rune_pedestal', 'cursed_obsidian_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const craniumScale = clamp(options.craniumScale, 0.85, 1.18, 1.0);
    const hasCrownAndPedestal = options.hasCrownAndPedestal !== undefined ? Boolean(options.hasCrownAndPedestal) : true;
    const hasOrbitingHalo = options.hasOrbitingHalo !== undefined ? Boolean(options.hasOrbitingHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, craniumScale, hasCrownAndPedestal, hasOrbitingHalo, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: {
            crystal: '#BCE8FF',
            core: '#2F81F7',
            metal: '#B8C4D0',
            stone: '#6B7482',
            obsidian: '#2B313B',
            velvet: '#2A4E8C'
        },
        epic: {
            crystal: '#DFC5FF',
            core: '#A371F7',
            metal: '#D4A24C',
            stone: '#5E5869',
            obsidian: '#282330',
            velvet: '#6D2E5E'
        },
        legendary: {
            crystal: '#CCF8FF',
            core: '#00E5FF',
            metal: '#E2B34B',
            stone: '#6E665C',
            obsidian: '#2B2926',
            velvet: '#8F2637'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);

    const crS = S * craniumScale;
    const plinthH = hasCrownAndPedestal ? 0.092 * S : 0.028 * S;
    const skullCenterY = plinthH + 0.114 * crS;
    const maxBodyOuterR = Math.max(0.132 * crS, hasCrownAndPedestal ? 0.146 * S : 0.120 * crS);
    const rHaloInner = maxBodyOuterR + 0.036 * S;
    const rHaloOuter = rHaloInner + 0.020 * S;

    const L = strictLayout({
        S, crS, plinthH, skullCenterY, maxBodyOuterR, rHaloInner, rHaloOuter,
        rPlinthBot: (hasCrownAndPedestal ? 0.146 : 0.092) * S,
        rPlinthTop: (hasCrownAndPedestal ? 0.112 : 0.076) * S,
        rEye: 0.017 * crS,
        rCore: 0.044 * crS,
        jawY: skullCenterY - 0.088 * crS,
        crownY: skullCenterY + 0.098 * crS
    });

    const matCrystal = makeMat('mat_skull_crystal', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.54,
        side: THREE.FrontSide,
        depthWrite: false,
        clearcoat: 0.85,
        hdrClearcoat: 1.0,
        aoAxis: 'uniform'
    });
    const matQuartzSolid = makeMat('mat_skull_quartz_solid', 'primary_surface', {
        color: pal.crystal,
        roughness: 0.22,
        metalness: 0.12,
        aoMode: 'cool'
    });
    const matCore = makeMat('mat_arcane_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.14,
        metalness: 0.10,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true,
        aoAxis: 'uniform'
    });
    const matMetal = makeMat('mat_relic_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRingMetal = makeMat('mat_halo_ring_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matObsidian = makeMat('mat_obsidian_inlay', 'secondary_trim', {
        color: pal.obsidian,
        roughness: 0.36,
        metalness: 0.14
    });
    const matVelvet = makeMat('mat_relic_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });

    const drawGlyphSeal = (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = pal.obsidian;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.34, cy + Math.sin(a) * r * 0.34);
            ctx.lineTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.36);
        ctx.lineTo(cx + r * 0.30, cy);
        ctx.lineTo(cx, cy + r * 0.36);
        ctx.lineTo(cx - r * 0.30, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    };

    const matGlyphDecal = makeCanvasDecal('mat_glyph_seal_decal', drawGlyphSeal, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.35,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_skull_crystal) matByName.mat_skull_crystal.color.set(p.crystal);
        if (matByName.mat_skull_quartz_solid) matByName.mat_skull_quartz_solid.color.set(p.crystal);
        if (matByName.mat_relic_metal) matByName.mat_relic_metal.color.set(p.metal);
        if (matByName.mat_halo_ring_metal) matByName.mat_halo_ring_metal.color.set(p.metal);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_obsidian_inlay) matByName.mat_obsidian_inlay.color.set(p.obsidian);
        if (matByName.mat_relic_velvet) matByName.mat_relic_velvet.color.set(p.velvet);
        if (matByName.mat_arcane_core) {
            matByName.mat_arcane_core.color.set(g);
            setDayEmissive(matByName.mat_arcane_core, g, 0.45);
            setNightEmissive(matByName.mat_arcane_core, g, 1.55);
        }
        if (matByName.mat_glyph_seal_decal) {
            setDayEmissive(matByName.mat_glyph_seal_decal, g, 0.18);
            setNightEmissive(matByName.mat_glyph_seal_decal, g, 0.95);
        }
    });

    const bodyGroup = makeGroup('relic_body_group');
    animGroup.add(bodyGroup);

    // 1. Base Cushion or Stepped Mesoamerican Relic Plinth
    if (hasCrownAndPedestal) {
        const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [L.rPlinthBot, 0],
            [L.rPlinthBot, 0.026 * S],
            [L.rPlinthBot * 0.88, 0.032 * S],
            [L.rPlinthBot * 0.86, 0.062 * S],
            [L.rPlinthTop, 0.068 * S],
            [L.rPlinthTop, L.plinthH],
            [0, L.plinthH]
        ], 8)), 0.18);
        const plinthMesh = markNamedPart(makeMesh('relic_stepped_plinth', plinthGeo, matStone));
        bodyGroup.add(plinthMesh);
        plinthGeo.dispose();

        const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlinthBot * 0.85, 0.028 * S],
            [L.rPlinthBot * 0.92, 0.032 * S],
            [L.rPlinthBot * 0.92, 0.044 * S],
            [L.rPlinthBot * 0.85, 0.048 * S]
        ], 8), 0.20);
        bodyGroup.add(makeMesh('plinth_gold_band', trimRingGeo, matMetal));
        trimRingGeo.dispose();

        const cushionGeo = makeLatheProfile([
            [0, L.plinthH - 0.004 * S],
            [L.rPlinthTop * 0.82, L.plinthH - 0.004 * S],
            [L.rPlinthTop * 0.86, L.plinthH + 0.012 * S],
            [L.rPlinthTop * 0.72, L.plinthH + 0.020 * S],
            [0, L.plinthH + 0.020 * S]
        ], lodSeg(16, 10));
        bodyGroup.add(makeMesh('plinth_velvet_pad', cushionGeo, matVelvet));
        cushionGeo.dispose();

        // Front & Rear Brass Medallion Plates with Sun Glyph Decals
        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.032 * S, 0.008 * S], [0.026 * S, 0.014 * S], [0, 0.014 * S]
        ], 14), 0.18);
        medGeo.rotateX(Math.PI * 0.5);
        const frontMed = makeMesh('plinth_front_medallion', medGeo, matMetal);
        frontMed.position.set(0, 0.046 * S, L.rPlinthBot * 0.80);
        bodyGroup.add(frontMed);
        mountSurfaceDecal('plinth_front_glyph', frontMed, matGlyphDecal, [0.046 * S, 0.046 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        medGeo.dispose();

        // 4 Stepped Cradle Claws hugging the lower plinth & skull base
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const clawPts = [
                [c * L.rPlinthBot * 0.78, 0.022 * S, s * L.rPlinthBot * 0.78],
                [c * L.rPlinthTop * 0.94, L.plinthH + 0.006 * S, s * L.rPlinthTop * 0.94],
                [c * L.rPlinthTop * 0.74, L.plinthH + 0.042 * S, s * L.rPlinthTop * 0.74]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.013 * S, 0.010 * S, 0.006 * S], 10, 6, { profile: 'strap' });
            bodyGroup.add(makeMesh(`plinth_cradle_claw_${i + 1}`, clawGeo, matMetal));
            clawGeo.dispose();
        }

        // Corner Quartz Shards (Asymmetric cluster layout covering front_34 & back_34)
        const shardSpecs = [
            { x: 0.098, z: 0.072, h: 0.068, r: 0.017, rx: 0.18, rz: -0.24 },
            { x: 0.114, z: 0.052, h: 0.044, r: 0.012, rx: 0.28, rz: -0.42 },
            { x: -0.102, z: -0.068, h: 0.062, r: 0.016, rx: -0.22, rz: 0.28 },
            { x: -0.082, z: 0.088, h: 0.046, r: 0.013, rx: 0.26, rz: 0.20 },
            { x: 0.088, z: -0.084, h: 0.052, r: 0.014, rx: -0.20, rz: -0.26 }
        ];
        for (const [idx, sp] of shardSpecs.entries()) {
            const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [sp.r * S, 0], [sp.r * 0.85 * S, sp.h * 0.68 * S], [0, sp.h * S]
            ], 6)), 0.22);
            const shMesh = makeMesh(`plinth_quartz_shard_${idx + 1}`, shGeo, matQuartzSolid);
            shMesh.position.set(sp.x * S, 0.018 * S, sp.z * S);
            shMesh.rotation.set(sp.rx + (rand() - 0.5) * 0.06, idx * 0.9, sp.rz + (rand() - 0.5) * 0.06);
            bodyGroup.add(shMesh);
            shGeo.dispose();
        }
    } else {
        const lowPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot * 0.96, 0.018 * S],
            [L.rPlinthTop, L.plinthH], [0, L.plinthH]
        ], 12), 0.16);
        bodyGroup.add(markNamedPart(makeMesh('skull_base_collar', lowPadGeo, matStone)));
        lowPadGeo.dispose();

        const velvetRingGeo = makeLatheProfile([
            [0, L.plinthH - 0.004 * S], [L.rPlinthTop * 0.86, L.plinthH - 0.004 * S],
            [L.rPlinthTop * 0.82, L.plinthH + 0.010 * S], [0, L.plinthH + 0.010 * S]
        ], 12);
        bodyGroup.add(makeMesh('skull_velvet_seat', velvetRingGeo, matVelvet));
        velvetRingGeo.dispose();
    }

    // 2. Sculpted Translucent Crystal Skull Cranium (Implicit CSG with carved eye/nasal sockets)
    const craniumGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.032 * L.crS, -0.014 * L.crS], rx: 0.098 * L.crS, ry: 0.094 * L.crS, rz: 0.112 * L.crS },
        { op: 'add', pos: [0, 0.018 * L.crS, -0.056 * L.crS], rx: 0.078 * L.crS, ry: 0.072 * L.crS, rz: 0.068 * L.crS },
        { op: 'add', pos: [0, 0.034 * L.crS, 0.076 * L.crS], rx: 0.076 * L.crS, ry: 0.028 * L.crS, rz: 0.036 * L.crS },
        { op: 'add', pos: [0.066 * L.crS, -0.018 * L.crS, 0.056 * L.crS], rx: 0.042 * L.crS, ry: 0.036 * L.crS, rz: 0.044 * L.crS },
        { op: 'add', pos: [-0.066 * L.crS, -0.018 * L.crS, 0.056 * L.crS], rx: 0.042 * L.crS, ry: 0.036 * L.crS, rz: 0.044 * L.crS },
        { op: 'add', pos: [0, -0.060 * L.crS, 0.064 * L.crS], rx: 0.054 * L.crS, ry: 0.038 * L.crS, rz: 0.048 * L.crS },
        { op: 'add', pos: [0, -0.048 * L.crS, -0.012 * L.crS], rx: 0.072 * L.crS, ry: 0.046 * L.crS, rz: 0.076 * L.crS },
        { op: 'sub', pos: [0.038 * L.crS, 0.002 * L.crS, 0.094 * L.crS], rx: 0.029 * L.crS, ry: 0.027 * L.crS, rz: 0.038 * L.crS, k: 0.012 * L.crS },
        { op: 'sub', pos: [-0.038 * L.crS, 0.002 * L.crS, 0.094 * L.crS], rx: 0.029 * L.crS, ry: 0.027 * L.crS, rz: 0.038 * L.crS, k: 0.012 * L.crS },
        { op: 'sub', pos: [0, -0.028 * L.crS, 0.104 * L.crS], rx: 0.015 * L.crS, ry: 0.022 * L.crS, rz: 0.030 * L.crS, k: 0.008 * L.crS },
        { op: 'sub', pos: [0.102 * L.crS, 0.008 * L.crS, 0.024 * L.crS], rx: 0.024 * L.crS, ry: 0.038 * L.crS, rz: 0.036 * L.crS, k: 0.014 * L.crS },
        { op: 'sub', pos: [-0.102 * L.crS, 0.008 * L.crS, 0.024 * L.crS], rx: 0.024 * L.crS, ry: 0.038 * L.crS, rz: 0.036 * L.crS, k: 0.014 * L.crS }
    ], { resolution: lodSeg(24, 16), blend: 0.022 * L.crS, creaseAO: 0.18, seed: 41 });

    const skullMesh = markNamedPart(makeMesh('skull_cranium_crystal', craniumGeo, matCrystal, false));
    skullMesh.position.set(0, L.skullCenterY, 0);
    skullMesh.renderOrder = 2;
    bodyGroup.add(skullMesh);
    craniumGeo.dispose();

    // 3. Mandible Jaw & Chunky Sculpted Dental Arch
    const jawPts = [
        [-0.066 * L.crS, L.jawY + 0.036 * L.crS, -0.006 * L.crS],
        [-0.056 * L.crS, L.jawY + 0.006 * L.crS, 0.042 * L.crS],
        [-0.034 * L.crS, L.jawY - 0.004 * L.crS, 0.082 * L.crS],
        [0, L.jawY - 0.006 * L.crS, 0.094 * L.crS],
        [0.034 * L.crS, L.jawY - 0.004 * L.crS, 0.082 * L.crS],
        [0.056 * L.crS, L.jawY + 0.006 * L.crS, 0.042 * L.crS],
        [0.066 * L.crS, L.jawY + 0.036 * L.crS, -0.006 * L.crS]
    ];
    const jawGeo = bakeConvexEdgeHighlight(makeTaperedTube(jawPts, [
        0.018 * L.crS, 0.020 * L.crS, 0.022 * L.crS, 0.024 * L.crS, 0.022 * L.crS, 0.020 * L.crS, 0.018 * L.crS
    ], 18, 8, { profile: 'd_trim' }), 0.16);
    bodyGroup.add(markNamedPart(makeMesh('skull_mandible_arch', jawGeo, matQuartzSolid)));
    jawGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * L.crS, 0.024 * L.crS, 0.012 * L.crS, 0.003 * L.crS, 1, 2.3), 0.14);
    for (let i = 0; i < 6; i++) {
        const u = (i - 2.5) / 2.5;
        const ang = u * 0.58;
        const tMesh = makeMesh(`skull_tooth_${i + 1}`, toothGeo, matQuartzSolid);
        tMesh.position.set(
            Math.sin(ang) * 0.052 * L.crS,
            L.jawY + 0.018 * L.crS,
            0.052 * L.crS + Math.cos(ang) * 0.044 * L.crS
        );
        tMesh.rotation.y = ang;
        bodyGroup.add(tMesh);
    }
    toothGeo.dispose();

    // 4. Recessed Eye Sockets, Glowing Arcane Eye Gems & Nasal Cavity Backing
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rEye * 0.85, 0], [L.rEye * 1.38, 0], [L.rEye * 1.44, 0.010 * L.crS], [L.rEye * 0.92, 0.012 * L.crS]
    ], 12), 0.16);
    bezelGeo.rotateX(Math.PI * 0.5);

    const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEye * 0.88, 1)), 0.24);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const bezel = makeMesh(`skull_eye_bezel_${side}`, bezelGeo, matObsidian);
        bezel.position.set(sgn * 0.038 * L.crS, L.skullCenterY + 0.002 * L.crS, 0.072 * L.crS);
        bezel.rotation.y = sgn * 0.24;
        bodyGroup.add(bezel);

        const eyeGem = markNamedPart(makeMesh(`skull_eye_core_${side}`, eyeGemGeo, matCore, false));
        eyeGem.position.set(sgn * 0.038 * L.crS, L.skullCenterY + 0.002 * L.crS, 0.077 * L.crS);
        eyeGem.scale.set(0.95, 1.0, 0.72);
        bodyGroup.add(eyeGem);
    }
    bezelGeo.dispose();
    eyeGemGeo.dispose();

    const nasalGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.012 * L.crS, 0.004 * L.crS], [0.010 * L.crS, 0.018 * L.crS], [0, 0.028 * L.crS]
    ], 6));
    const nasalMesh = makeMesh('skull_nasal_cavity', nasalGeo, matObsidian);
    nasalMesh.position.set(0, L.skullCenterY - 0.042 * L.crS, 0.086 * L.crS);
    nasalMesh.rotation.x = -0.18;
    bodyGroup.add(nasalMesh);
    nasalGeo.dispose();

    // 5. Back-of-Skull Occipital Seal, Cranial Seam & Asymmetric Temple Ornaments (Back-3/4 & Top-Down Polish)
    const occiputGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.036 * L.crS, 0], [0.038 * L.crS, 0.010 * L.crS], [0.032 * L.crS, 0.016 * L.crS], [0, 0.016 * L.crS]
    ], 14), 0.18);
    occiputGeo.rotateX(-Math.PI * 0.5);
    const occiputMed = markNamedPart(makeMesh('skull_occiput_medallion', occiputGeo, matMetal));
    occiputMed.position.set(0, L.skullCenterY + 0.018 * L.crS, -0.112 * L.crS);
    bodyGroup.add(occiputMed);
    mountSurfaceDecal('skull_occiput_glyph', occiputMed, matGlyphDecal, [0.052 * L.crS, 0.052 * L.crS], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    occiputGeo.dispose();

    const spinePts = [
        [0, L.skullCenterY + 0.118 * L.crS, 0.022 * L.crS],
        [0, L.skullCenterY + 0.122 * L.crS, -0.028 * L.crS],
        [0, L.skullCenterY + 0.098 * L.crS, -0.082 * L.crS],
        [0, L.skullCenterY + 0.054 * L.crS, -0.112 * L.crS]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, [0.008 * L.crS, 0.010 * L.crS, 0.009 * L.crS, 0.007 * L.crS], 12, 6, { profile: 'strap' }), 0.18);
    bodyGroup.add(makeMesh('skull_cranial_seam_ridge', spineGeo, matMetal));
    spineGeo.dispose();

    // Asymmetric Left Temple Crystal Cluster + Gold Ear-Spool
    const spoolGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.016 * L.crS, 0], [0.018 * L.crS, 0.008 * L.crS], [0.012 * L.crS, 0.014 * L.crS], [0, 0.014 * L.crS]
    ], 10), 0.18);
    spoolGeo.rotateZ(-Math.PI * 0.5);
    const spoolL = makeMesh('skull_temple_spool_l', spoolGeo, matMetal);
    spoolL.position.set(0.088 * L.crS, L.skullCenterY - 0.008 * L.crS, -0.008 * L.crS);
    bodyGroup.add(spoolL);

    const spoolR = makeMesh('skull_temple_spool_r', spoolGeo, matMetal);
    spoolR.position.set(-0.088 * L.crS, L.skullCenterY - 0.008 * L.crS, -0.008 * L.crS);
    spoolR.rotation.z = Math.PI;
    bodyGroup.add(spoolR);
    spoolGeo.dispose();

    const templeShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.012 * L.crS, 0], [0.010 * L.crS, 0.036 * L.crS], [0, 0.052 * L.crS]
    ], 6)), 0.22);
    const templeShard = makeMesh('skull_temple_crystal_l', templeShardGeo, matQuartzSolid);
    templeShard.position.set(0.078 * L.crS, L.skullCenterY + 0.048 * L.crS, -0.014 * L.crS);
    templeShard.rotation.set(-0.18, 0.22, -0.56);
    bodyGroup.add(templeShard);
    templeShardGeo.dispose();

    // 6. Gilded Mesoamerican Crown Diadem (when hasCrownAndPedestal is enabled)
    if (hasCrownAndPedestal) {
        const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.068 * L.crS, 0], [0.086 * L.crS, 0.004 * L.crS],
            [0.082 * L.crS, 0.022 * L.crS], [0.064 * L.crS, 0.020 * L.crS]
        ], 14), 0.22);
        const crownBand = markNamedPart(makeMesh('skull_crown_diadem', crownBandGeo, matMetal));
        crownBand.position.set(0, L.crownY, -0.010 * L.crS);
        crownBand.rotation.x = -0.14;
        bodyGroup.add(crownBand);
        crownBandGeo.dispose();

        const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * L.crS, 0.046 * L.crS, 0.014 * L.crS, 0.004 * L.crS, 1, 2.3, 0.72), 0.22);
        const crestMesh = makeMesh('skull_crown_front_crest', crestGeo, matMetal);
        crestMesh.position.set(0, L.crownY + 0.022 * L.crS, 0.068 * L.crS);
        crestMesh.rotation.x = -0.18;
        bodyGroup.add(crestMesh);
        crestGeo.dispose();

        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * L.crS, 0)), 0.24);
        const crownGem = makeMesh('skull_crown_gem', crownGemGeo, matCore, false);
        crownGem.position.set(0, L.crownY + 0.024 * L.crS, 0.075 * L.crS);
        crownGem.scale.set(0.85, 1.25, 0.65);
        bodyGroup.add(crownGem);
        crownGemGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * L.crS, 0.030 * L.crS, 0.012 * L.crS, 0.003 * L.crS, 1, 2.2, 0.65), 0.20);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const fin = makeMesh(`skull_crown_finial_${side}`, finialGeo, matMetal);
            fin.position.set(sgn * 0.056 * L.crS, L.crownY + 0.016 * L.crS, 0.046 * L.crS);
            fin.rotation.set(-0.16, sgn * 0.58, -sgn * 0.18);
            bodyGroup.add(fin);
        }
        finialGeo.dispose();
    }

    // 7. Inner Floating Arcane Crystal Core (core_pivot, opaque faceted heart)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.skullCenterY + 0.022 * L.crS, -0.010 * L.crS], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.9 }
    });
    const coreHeartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.28);
    const coreHeart = markNamedPart(makeMesh('arcane_crystal_core', coreHeartGeo, matCore, false));
    coreHeart.scale.set(0.82, 1.28, 0.82);
    coreHeart.renderOrder = 1;
    corePivot.add(coreHeart);
    coreHeartGeo.dispose();

    const innerShardGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.42, 0));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const innerShard = makeMesh(`arcane_core_shard_${side}`, innerShardGeo, matCore, false);
        innerShard.position.set(sgn * L.rCore * 0.62, -0.006 * L.crS, -0.008 * L.crS);
        innerShard.rotation.set(0.24, sgn * 0.5, -sgn * 0.36);
        innerShard.scale.set(0.65, 1.45, 0.65);
        innerShard.renderOrder = 1;
        corePivot.add(innerShard);
    }
    innerShardGeo.dispose();

    // 8. Orbiting Arcane Rune Halo (ring_1_pivot, guaranteed radial clearance >= maxBodyOuterR + 0.025*S)
    if (hasOrbitingHalo) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.skullCenterY + 0.008 * L.crS, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, -0.14] });

        const haloGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rHaloInner, -0.005 * S],
            [L.rHaloOuter, -0.007 * S],
            [L.rHaloOuter + 0.004 * S, 0],
            [L.rHaloOuter, 0.007 * S],
            [L.rHaloInner, 0.005 * S],
            [L.rHaloInner, -0.005 * S]
        ], lodSeg(24, 16)), 0.22);
        const haloMesh = markNamedPart(makeMesh('arcane_halo_ring', haloGeo, matRingMetal));
        haloMesh.userData.allowFloat = true;
        ring1Offset.add(haloMesh);
        haloGeo.dispose();

        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.24);
        const orbMidR = (L.rHaloInner + L.rHaloOuter) * 0.5;
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const orb = makeMesh(`halo_rune_orb_${i + 1}`, orbGeo, matCore, false);
            orb.position.set(Math.cos(a) * orbMidR, 0, Math.sin(a) * orbMidR);
            orb.scale.set(0.85, 1.35, 0.85);
            orb.userData.allowFloat = true;
            ring1Offset.add(orb);
        }
        orbGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.skullCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(bodyGroup, { name: 'col_crystal_skull_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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