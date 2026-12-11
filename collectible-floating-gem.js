// Asset: collectible_floating_gem | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'collectible_floating_gem',
    name: 'Collectible Floating Gem',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_relic', 'floating_gem'],
    sceneTags: ['gem', 'crystal', 'powerup', 'pickup', 'relic', 'floating', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemCut: { type: 'select', group: 'structure', default: 'octa_prism', options: ['octa_prism', 'hex_bipyramid', 'star_cut'] },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        gemHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Prism', values: { rarity: 'epic', accentColor: '', gemCut: 'octa_prism', hasOrbitRings: true, gemHeight: 0.34, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shard', values: { rarity: 'rare', accentColor: '', gemCut: 'hex_bipyramid', hasOrbitRings: false, gemHeight: 0.26, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Astral Star', values: { rarity: 'legendary', accentColor: '', gemCut: 'star_cut', hasOrbitRings: true, gemHeight: 0.42, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Night Relic', values: { rarity: 'epic', accentColor: '#00E5FF', gemCut: 'octa_prism', hasOrbitRings: true, gemHeight: 0.38, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Hex Crystal', values: { rarity: 'legendary', accentColor: '#FF3B6B', gemCut: 'hex_bipyramid', hasOrbitRings: true, gemHeight: 0.30, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['floating_mana_orb', 'golden_star_powerup', 'arcane_rune_pedestal', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemCut = pick(options.gemCut, ['octa_prism', 'hex_bipyramid', 'star_cut'], 'octa_prism');
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const gemHeight = clamp(options.gemHeight, 0.26, 0.42, 0.34);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, gemCut, hasOrbitRings, gemHeight, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { core: '#00C8FF', shell: '#9CEBFF', metal: '#B8C4D0', stone: '#687382', velvet: '#244A7A' },
        epic: { core: '#A35BFF', shell: '#D9B8FF', metal: '#D4A24C', stone: '#636A78', velvet: '#4A266A' },
        legendary: { core: '#FF3B6B', shell: '#FFB3C6', metal: '#E6B84C', stone: '#5B6270', velvet: '#6E1E34' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const facetSegs = gemCut === 'hex_bipyramid' ? 6 : (gemCut === 'star_cut' ? 10 : 8);
    const L = strictLayout({
        S,
        plinthH: 0.068 * S,
        rPlinth: 0.155 * S,
        rVelvet: 0.106 * S,
        gemH: gemHeight * S,
        rGem: (gemCut === 'hex_bipyramid' ? 0.098 : (gemCut === 'star_cut' ? 0.112 : 0.106)) * S,
        rCore: 0.062 * S,
        coreY: 0.068 * S + (gemHeight * S) * 0.5 + 0.066 * S,
        rRing1: 0.158 * S,
        rRing2: 0.188 * S,
        facetSegs
    });

    const matStone = makeMat('mat_gem_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_gem_cloth_inlay', 'cloth_accent', {
        color: pal.velvet, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_gem_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matShell = makeMat('mat_gem_shell', 'glass_clear', {
        color: pal.shell, roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_gem_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_gem_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = Math.max(4, w * 0.024);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) * 0.25;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.28, cy + Math.sin(a) * r * 0.28);
            ctx.lineTo(cx + Math.cos(a) * r * 0.94, cy + Math.sin(a) * r * 0.94);
            ctx.stroke();
        }
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) * 0.25;
            const rad = i % 2 === 0 ? r * 0.36 : r * 0.18;
            const px = cx + Math.cos(a) * rad, py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.15,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_gem_plinth_stone) matByName.mat_gem_plinth_stone.color.set(p.stone);
        if (matByName.mat_gem_cloth_inlay) matByName.mat_gem_cloth_inlay.color.set(p.velvet);
        if (matByName.mat_gem_hardware) matByName.mat_gem_hardware.color.set(p.metal);
        if (matByName.mat_gem_shell) matByName.mat_gem_shell.color.set(p.shell);
        if (matByName.mat_gem_core) {
            matByName.mat_gem_core.color.set(cHex);
            setDayEmissive(matByName.mat_gem_core, cHex, 0.38);
            setNightEmissive(matByName.mat_gem_core, cHex, 1.45);
        }
        if (matByName.mat_gem_rune_decal) {
            setDayEmissive(matByName.mat_gem_rune_decal, cHex, 0.28);
            setNightEmissive(matByName.mat_gem_rune_decal, cHex, 1.15);
        }
    });

    // ---- Grounded Runic Levitation Plinth (y = 0) ----
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.38],
        [L.rPlinth * 0.84, L.plinthH * 0.72],
        [L.rPlinth * 0.76, L.plinthH],
        [0, L.plinthH]
    ], 8)));
    const plinthMesh = markNamedPart(makeMesh('gem_plinth_stone', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const velvetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.008 * S],
        [L.rVelvet, L.plinthH - 0.008 * S],
        [L.rVelvet * 0.96, L.plinthH + 0.010 * S],
        [0, L.plinthH + 0.010 * S]
    ], 16));
    const velvetMesh = makeMesh('gem_plinth_velvet', velvetGeo, matVelvet);
    animGroup.add(velvetMesh);
    velvetGeo.dispose();

    mountSurfaceDecal('gem_plinth_rune_decal', velvetMesh, matRuneDecal, [L.rVelvet * 1.66, L.rVelvet * 1.66], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.80, L.plinthH * 0.34],
        [L.rPlinth * 1.03, L.plinthH * 0.36],
        [L.rPlinth * 1.03, L.plinthH * 0.56],
        [L.rPlinth * 0.80, L.plinthH * 0.58]
    ], 16));
    animGroup.add(makeMesh('gem_plinth_rim', rimGeo, matHardware));
    rimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const rivet = makeMesh(`gem_plinth_rivet_${i + 1}`, rivetGeo, matHardware);
        rivet.position.set(Math.cos(ang) * L.rPlinth * 1.01, L.plinthH * 0.46, Math.sin(ang) * L.rPlinth * 1.01);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const clawPts = [
            [c * (L.rPlinth * 0.72), L.plinthH * 0.52, s * (L.rPlinth * 0.72)],
            [c * (L.rPlinth * 0.94), L.plinthH * 0.86, s * (L.rPlinth * 0.94)],
            [c * (L.rPlinth * 1.04), L.plinthH + 0.036 * S, s * (L.rPlinth * 1.04)],
            [c * (L.rPlinth * 0.92), L.plinthH + 0.068 * S, s * (L.rPlinth * 0.92)]
        ];
        const clawGeo = makeTaperedTube(clawPts, [0.013 * S, 0.011 * S, 0.008 * S, 0.005 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`gem_plinth_claw_${i + 1}`, clawGeo, matHardware));
        clawGeo.dispose();
    }

    // ---- Floating Hero Crystal (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.85 }
    });

    const halfH = L.gemH * 0.5;
    const crownH = halfH * 0.52;
    const pavH = -halfH * 0.58;

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -halfH * 0.68],
        [L.rCore * 0.78, -halfH * 0.26],
        [L.rCore, 0],
        [L.rCore * 0.76, halfH * 0.28],
        [0, halfH * 0.66]
    ], L.facetSegs)));
    const coreMesh = markNamedPart(makeMesh('gem_inner_core', coreGeo, matCore, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const shellProfile = gemCut === 'star_cut'
        ? [
            [0, -halfH],
            [L.rGem * 0.56, pavH * 1.15],
            [L.rGem * 0.86, pavH * 0.42],
            [L.rGem, 0],
            [L.rGem * 0.88, crownH * 0.44],
            [L.rGem * 0.54, crownH * 1.12],
            [0, halfH]
        ]
        : [
            [0, -halfH],
            [L.rGem * 0.68, pavH],
            [L.rGem, -halfH * 0.08],
            [L.rGem, halfH * 0.08],
            [L.rGem * 0.66, crownH],
            [0, halfH]
        ];
    const shellGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shellProfile, L.facetSegs)));
    const shellMesh = markNamedPart(makeMesh('gem_outer_crystal', shellGeo, matShell, false));
    shellMesh.userData.allowFloat = true;
    corePivot.add(shellMesh);
    shellGeo.dispose();

    const girdleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGem * 0.96, -0.013 * S],
        [L.rGem + 0.011 * S, -0.008 * S],
        [L.rGem + 0.011 * S, 0.008 * S],
        [L.rGem * 0.96, 0.013 * S]
    ], L.facetSegs));
    const girdleMesh = markNamedPart(makeMesh('gem_girdle_band', girdleGeo, matHardware));
    girdleMesh.userData.allowFloat = true;
    corePivot.add(girdleMesh);
    girdleGeo.dispose();

    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, halfH - 0.018 * S],
        [L.rGem * 0.30, halfH - 0.016 * S],
        [L.rGem * 0.18, halfH + 0.014 * S],
        [0, halfH + 0.022 * S]
    ], L.facetSegs));
    const crownCap = makeMesh('gem_crown_cap', crownCapGeo, matHardware);
    crownCap.userData.allowFloat = true;
    corePivot.add(crownCap);
    crownCapGeo.dispose();

    const pavCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfH - 0.022 * S],
        [L.rGem * 0.16, -halfH - 0.012 * S],
        [L.rGem * 0.28, -halfH + 0.018 * S],
        [0, -halfH + 0.018 * S]
    ], L.facetSegs));
    const pavCap = makeMesh('gem_pavilion_tip', pavCapGeo, matHardware);
    pavCap.userData.allowFloat = true;
    corePivot.add(pavCap);
    pavCapGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const c = Math.cos(ang), s = Math.sin(ang);
        const finPts = [
            [c * (L.rGem + 0.006 * S), -halfH * 0.32, s * (L.rGem + 0.006 * S)],
            [c * (L.rGem + 0.014 * S), 0, s * (L.rGem + 0.014 * S)],
            [c * (L.rGem + 0.006 * S), halfH * 0.32, s * (L.rGem + 0.006 * S)]
        ];
        const finGeo = makeTaperedTube(finPts, [0.005 * S, 0.009 * S, 0.005 * S], 8, 6, { profile: 'strap' });
        const finMesh = makeMesh(`gem_crest_fin_${i + 1}`, finGeo, matHardware);
        finMesh.userData.allowFloat = true;
        corePivot.add(finMesh);
        finGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.024 * S], [0.011 * S, 0], [0, 0.028 * S]
    ], 5)));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const rOrbit = L.rGem + 0.032 * S;
        const yOff = (i % 2 === 0 ? 1 : -1) * halfH * 0.42;
        const shard = makeMesh(`gem_shard_${i + 1}`, shardGeo, matCore, false);
        shard.position.set(Math.cos(ang) * rOrbit, yOff, Math.sin(ang) * rOrbit);
        shard.rotation.set(0.28 * (i % 2 === 0 ? 1 : -1), ang, 0.18);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // ---- Orbiting Pickup Rings (hasOrbitRings structure toggle) ----
    if (hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 26, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.36, 0, 0.22] });
        const ring1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing1, -0.006 * S],
            [L.rRing1 + 0.011 * S, -0.004 * S],
            [L.rRing1 + 0.011 * S, 0.004 * S],
            [L.rRing1, 0.006 * S],
            [L.rRing1, -0.006 * S]
        ], 24));
        const ring1Mesh = markNamedPart(makeMesh('gem_orbit_ring_1', ring1Geo, matHardware));
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const nodeBoxGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const node = makeMesh(`gem_ring1_node_${i + 1}`, nodeBoxGeo, i % 2 === 0 ? matCore : matHardware, false);
            node.position.set(Math.cos(a) * (L.rRing1 + 0.005 * S), 0, Math.sin(a) * (L.rRing1 + 0.005 * S));
            node.rotation.y = -a;
            node.userData.allowFloat = true;
            ring1Offset.add(node);
        }
        nodeBoxGeo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.40, 0, -0.26] });
        const ring2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing2, -0.0045 * S],
            [L.rRing2 + 0.008 * S, -0.003 * S],
            [L.rRing2 + 0.008 * S, 0.003 * S],
            [L.rRing2, 0.0045 * S],
            [L.rRing2, -0.0045 * S]
        ], 24));
        const ring2Mesh = markNamedPart(makeMesh('gem_orbit_ring_2', ring2Geo, matHardware));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const pipGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI;
            const pip = makeMesh(`gem_ring2_node_${i + 1}`, pipGeo, matCore, false);
            pip.position.set(Math.cos(a) * (L.rRing2 + 0.004 * S), 0, Math.sin(a) * (L.rRing2 + 0.004 * S));
            pip.userData.allowFloat = true;
            ring2Offset.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(plinthMesh, { name: 'col_gem_plinth', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(corePivot, { name: 'col_gem_crystal', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}