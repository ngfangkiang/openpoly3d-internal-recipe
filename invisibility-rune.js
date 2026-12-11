// Asset: invisibility_rune | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'invisibility_rune',
    name: 'Invisibility Rune',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'stealth_buff_rune'],
    sceneTags: ['rune', 'invisibility', 'stealth', 'powerup', 'pickup', 'relic', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        hasRunicCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Phantom Shroud Rune', values: { rarity: 'epic', accentColor: '', crystalHeight: 0.36, hasOrbitRings: true, hasRunicCradle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Veil Shard', values: { rarity: 'rare', accentColor: '', crystalHeight: 0.28, hasOrbitRings: false, hasRunicCradle: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Astral Cloak', values: { rarity: 'legendary', accentColor: '', crystalHeight: 0.44, hasOrbitRings: true, hasRunicCradle: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Midnight Shadow Pulse', values: { rarity: 'epic', accentColor: '#A855F7', crystalHeight: 0.38, hasOrbitRings: true, hasRunicCradle: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Unbound Frost Veil', values: { rarity: 'legendary', accentColor: '#38BDF8', crystalHeight: 0.32, hasOrbitRings: true, hasRunicCradle: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['haste_rune_relic', 'arcane_regeneration_rune', 'shadow_cloak_amulet', 'stealth_smoke_vial'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.28, 0.44, 0.36);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const hasRunicCradle = options.hasRunicCradle !== undefined ? Boolean(options.hasRunicCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crystalHeight, hasOrbitRings, hasRunicCradle, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { stone: '#3F4654', metal: '#A8B7C9', accent: '#7C93B0', core: '#38BDF8', glass: '#CBEFFF' },
        epic: { stone: '#36334A', metal: '#B8C4D4', accent: '#D4A24C', core: '#9353FF', glass: '#DFD2FF' },
        legendary: { stone: '#2B2E3D', metal: '#DCE4EE', accent: '#E8B94F', core: '#00E5FF', glass: '#CCF6FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rCrystal = 0.105 * S;
    const crystalH = crystalHeight * S;
    const plinthH = 0.088 * S;
    const floatGap = 0.056 * S;
    const coreCenterY = plinthH + floatGap + crystalH * 0.5;
    const rPlinth = 0.148 * S;
    const rRing1 = rCrystal + 0.058 * S;
    const rRing2 = rRing1 + 0.036 * S;

    const L = strictLayout({
        S,
        rPlinth,
        plinthH,
        floatGap,
        rCrystal,
        crystalH,
        coreCenterY,
        rMedallion: 0.036 * S,
        rRing1,
        rRing2,
        hasOrbitRings,
        hasRunicCradle
    });

    const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matVelvet = makeMat('mat_rune_velvet', 'cloth_accent', {
        color: '#232036', roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_rune_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matAccent = makeMat('mat_rune_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_rune_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_rune_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_rune_emblem_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E1B30';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6D6FF';
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.044;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.58, cy);
        ctx.quadraticCurveTo(cx, cy - r * 0.48, cx + r * 0.58, cy);
        ctx.quadraticCurveTo(cx, cy + r * 0.48, cx - r * 0.58, cy);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#1E1B30';
        ctx.lineWidth = w * 0.075;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.52, cy + r * 0.52);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.52);
        ctx.stroke();

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.042;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.52, cy + r * 0.52);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.52);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        transparent: true,
        roughness: 0.24,
        metalness: 0.12,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
        if (matByName.mat_rune_metal) matByName.mat_rune_metal.color.set(p.metal);
        if (matByName.mat_rune_accent) matByName.mat_rune_accent.color.set(p.accent);
        if (matByName.mat_rune_glass) matByName.mat_rune_glass.color.set(p.glass);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(g);
            setDayEmissive(matByName.mat_rune_core, g, 0.42);
            setNightEmissive(matByName.mat_rune_core, g, 1.55);
        }
        if (matByName.mat_rune_emblem_decal) {
            setDayEmissive(matByName.mat_rune_emblem_decal, g, 0.30);
            setNightEmissive(matByName.mat_rune_emblem_decal, g, 1.25);
        }
    });

    // ---- 1. Grounded Octagonal Obsidian Plinth & Emitter Well ----
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.34],
        [L.rPlinth * 0.84, L.plinthH * 0.44],
        [L.rPlinth * 0.78, L.plinthH * 0.86],
        [L.rPlinth * 0.68, L.plinthH],
        [0, L.plinthH]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('rune_plinth_base', plinthGeo, matStone)));
    plinthGeo.dispose();

    const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.76, L.plinthH * 0.56],
        [L.rPlinth * 0.86, L.plinthH * 0.60],
        [L.rPlinth * 0.86, L.plinthH * 0.74],
        [L.rPlinth * 0.76, L.plinthH * 0.78]
    ], 16));
    animGroup.add(makeMesh('rune_plinth_trim_ring', trimRingGeo, matAccent));
    trimRingGeo.dispose();

    const wellLinerGeo = makeLatheProfile([
        [0, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.56, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.52, L.plinthH + 0.008 * S],
        [0, L.plinthH + 0.008 * S]
    ], 14);
    animGroup.add(makeMesh('rune_plinth_well_liner', wellLinerGeo, matVelvet));
    wellLinerGeo.dispose();

    const emitterGeo = makeLatheProfile([
        [0, L.plinthH + 0.004 * S],
        [L.rPlinth * 0.34, L.plinthH + 0.004 * S],
        [L.rPlinth * 0.24, L.plinthH + 0.018 * S],
        [0, L.plinthH + 0.022 * S]
    ], 12);
    animGroup.add(makeMesh('rune_plinth_well_emitter', emitterGeo, matCore, false));
    emitterGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.052 * S, 0.010 * S, 2, 2.35, 0.84));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`rune_plinth_foot_${i + 1}`, footGeo, matMetal);
        foot.position.set(Math.cos(ang) * L.rPlinth * 0.84, 0.022 * S, Math.sin(ang) * L.rPlinth * 0.84);
        foot.rotation.y = -ang + Math.PI * 0.25;
        animGroup.add(foot);
    }
    footGeo.dispose();

    if (L.hasRunicCradle) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const rBase = L.rPlinth * 0.78;
            const rMid = L.rCrystal + 0.036 * S;
            const rTip = L.rCrystal + 0.024 * S;
            const prongPts = [
                [c * rBase, L.plinthH * 0.55, s * rBase],
                [c * (rBase + 0.018 * S), L.plinthH + 0.045 * S, s * (rBase + 0.018 * S)],
                [c * rMid, L.coreCenterY - L.crystalH * 0.18, s * rMid],
                [c * rTip, L.coreCenterY + L.crystalH * 0.04, s * rTip]
            ];
            const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.014 * S, 0.012 * S, 0.010 * S, 0.006 * S], 12, 6, { profile: 'strap' }));
            animGroup.add(makeMesh(`rune_cradle_prong_${i + 1}`, prongGeo, matMetal));
            prongGeo.dispose();

            const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
            const rivet = makeMesh(`rune_cradle_rivet_${i + 1}`, rivetGeo, matAccent);
            rivet.position.set(c * (rBase + 0.010 * S), L.plinthH + 0.012 * S, s * (rBase + 0.010 * S));
            animGroup.add(rivet);
            rivetGeo.dispose();
        }
    }

    // ---- 2. Levitating Crystal Core Pivot (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.8 }
    });

    const halfH = L.crystalH * 0.5;
    const innerCoreGeo = makeFaceted(makeLatheProfile([
        [0, -halfH * 0.84],
        [L.rCrystal * 0.62, -halfH * 0.24],
        [L.rCrystal * 0.74, halfH * 0.08],
        [L.rCrystal * 0.48, halfH * 0.54],
        [0, halfH * 0.86]
    ], 6));
    const innerCoreMesh = markNamedPart(makeMesh('rune_core_inner_crystal', innerCoreGeo, matCore, false));
    innerCoreMesh.userData.allowFloat = true;
    corePivot.add(innerCoreMesh);
    innerCoreGeo.dispose();

    const outerShellGeo = makeFaceted(makeLatheProfile([
        [0, -halfH],
        [L.rCrystal * 0.82, -halfH * 0.30],
        [L.rCrystal, halfH * 0.08],
        [L.rCrystal * 0.68, halfH * 0.56],
        [0, halfH]
    ], 6));
    const outerShellMesh = markNamedPart(makeMesh('rune_core_outer_shell', outerShellGeo, matGlass, false));
    outerShellMesh.userData.allowFloat = true;
    corePivot.add(outerShellMesh);
    outerShellGeo.dispose();

    const waistY = halfH * 0.08;
    const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCrystal * 0.96, waistY - 0.018 * S],
        [L.rCrystal * 1.09, waistY - 0.014 * S],
        [L.rCrystal * 1.09, waistY + 0.014 * S],
        [L.rCrystal * 0.96, waistY + 0.018 * S]
    ], 6));
    const waistBandMesh = makeMesh('rune_core_waist_band', waistBandGeo, matMetal);
    waistBandMesh.userData.allowFloat = true;
    corePivot.add(waistBandMesh);
    waistBandGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const ribPts = [
            [c * (L.rCrystal * 0.72), -halfH * 0.46, s * (L.rCrystal * 0.72)],
            [c * (L.rCrystal * 1.08), waistY, s * (L.rCrystal * 1.08)],
            [c * (L.rCrystal * 0.68), halfH * 0.58, s * (L.rCrystal * 0.68)]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.005 * S, 0.008 * S, 0.005 * S], 10, 6, { profile: 'd_trim' });
        const ribMesh = makeMesh(`rune_core_facet_rib_${i + 1}`, ribGeo, matAccent);
        ribMesh.userData.allowFloat = true;
        corePivot.add(ribMesh);
        ribGeo.dispose();
    }

    const apexCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, halfH * 0.76],
        [L.rCrystal * 0.42, halfH * 0.78],
        [L.rCrystal * 0.24, halfH * 1.02],
        [0, halfH * 1.12]
    ], 6)));
    const apexCapMesh = makeMesh('rune_apex_cap', apexCapGeo, matAccent);
    apexCapMesh.userData.allowFloat = true;
    corePivot.add(apexCapMesh);
    apexCapGeo.dispose();

    const botFinialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -halfH * 1.10],
        [L.rCrystal * 0.24, -halfH * 0.96],
        [L.rCrystal * 0.44, -halfH * 0.74],
        [0, -halfH * 0.72]
    ], 6)));
    const botFinialMesh = makeMesh('rune_bottom_finial', botFinialGeo, matMetal);
    botFinialMesh.userData.allowFloat = true;
    corePivot.add(botFinialMesh);
    botFinialGeo.dispose();

    // Front (+Z) & Back (-Z) Invisibility Eye Medallions + Conformal Circular Decals
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S],
        [L.rMedallion, -0.006 * S],
        [L.rMedallion * 1.04, 0.006 * S],
        [L.rMedallion * 0.88, 0.010 * S],
        [0, 0.010 * S]
    ], 16));
    const decalDiam = L.rMedallion * 1.72;
    for (const [tag, zDir, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const bezel = makeMesh(`rune_medallion_bezel_${tag}`, bezelGeo, matAccent);
        bezel.rotation.x = zDir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        bezel.position.set(0, waistY, zDir * (L.rCrystal * 1.06));
        bezel.userData.allowFloat = true;
        corePivot.add(bezel);

        const decalMesh = mountSurfaceDecal(
            `rune_medallion_decal_${tag}`,
            bezel,
            matEmblemDecal,
            [decalDiam, decalDiam],
            { face: faceName, shape: 'circle', surfaceOffset: 0.0045, parent: corePivot }
        );
        if (decalMesh) decalMesh.userData.allowFloat = true;
    }
    bezelGeo.dispose();

    // Asymmetric Floating Micro-Shards Flanking Upper Crystal
    const microShardGeo = makeFaceted(makeLatheProfile([
        [0, -0.032 * S],
        [0.016 * S, -0.004 * S],
        [0.012 * S, 0.018 * S],
        [0, 0.038 * S]
    ], 5));
    for (const [idx, mx, my, mz, tiltX, tiltZ] of [
        [1, 0.118, 0.115, 0.048, 0.18, -0.24],
        [2, -0.105, 0.072, -0.064, -0.22, 0.20]
    ]) {
        const shard = makeMesh(`rune_micro_shard_${idx}`, microShardGeo, matCore, false);
        shard.position.set(mx * S, my * S, mz * S);
        shard.rotation.set(tiltX + (rand() - 0.5) * 0.06, idx * 1.1, tiltZ + (rand() - 0.5) * 0.06);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    microShardGeo.dispose();

    // ---- 3. Orbiting Arcane Gyro Rings (ring_1_pivot, ring_2_pivot) ----
    if (L.hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.6 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, 0.22] });

        const ring1Pts = [];
        for (let k = 0; k < 24; k++) {
            const a = (k / 24) * Math.PI * 2;
            ring1Pts.push([Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1]);
        }
        const ring1Geo = bakeConvexEdgeHighlight(makeTaperedTube(ring1Pts, 0.009 * S, 24, 6, { profile: 'd_trim', closed: true }));
        const ring1Mesh = markNamedPart(makeMesh('rune_orbit_ring_inner', ring1Geo, matMetal));
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.3));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const node = makeMesh(`rune_ring1_node_${i + 1}`, nodeGeo, i % 2 === 0 ? matAccent : matCore, i % 2 === 0);
            node.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            node.rotation.y = -a;
            node.userData.allowFloat = true;
            ring1Offset.add(node);
        }
        nodeGeo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.38, 0.45, -0.26] });

        const ring2Pts = [];
        for (let k = 0; k < 28; k++) {
            const a = (k / 28) * Math.PI * 2;
            ring2Pts.push([Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2]);
        }
        const ring2Geo = bakeConvexEdgeHighlight(makeTaperedTube(ring2Pts, 0.006 * S, 28, 6, { profile: 'strap', closed: true }));
        const ring2Mesh = markNamedPart(makeMesh('rune_orbit_ring_outer', ring2Geo, matAccent));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const pipGeo = makeFaceted(makeLatheProfile([
            [0, -0.020 * S],
            [0.011 * S, 0],
            [0, 0.020 * S]
        ], 4));
        for (let i = 0; i < 3; i++) {
            const a = (i * 2 * Math.PI) / 3 + 0.4;
            const pip = makeMesh(`rune_ring2_pip_${i + 1}`, pipGeo, matCore, false);
            pip.position.set(Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2);
            pip.rotation.z = 0.25;
            pip.userData.allowFloat = true;
            ring2Offset.add(pip);
        }
        pipGeo.dispose();
    }

    // ---- 4. Strongly-Bound Pickup Socket & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_invisibility_rune', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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