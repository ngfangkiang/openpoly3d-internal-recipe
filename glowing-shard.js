// Asset: glowing_shard | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Faceted arcane crystal shard relic with opaque radiant inner core, stone-and-brass cradle, and optional gyroscopic rune rings.

export const meta = {
    id: 'glowing_shard',
    name: 'Glowing Shard',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_relic'],
    sceneTags: ['crystal', 'shard', 'glowing', 'gem', 'relic', 'powerup', 'pickup', 'magic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shardHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.02 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        hasRuneMedallion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Shard Relic', values: { rarity: 'epic', accentColor: '', shardHeight: 0.36, hasOrbitRings: true, hasRuneMedallion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raw Mana Sliver', values: { rarity: 'rare', accentColor: '', shardHeight: 0.26, hasOrbitRings: false, hasRuneMedallion: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Sovereign Prism Spire', values: { rarity: 'legendary', accentColor: '', shardHeight: 0.46, hasOrbitRings: true, hasRuneMedallion: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Abyss Shard', values: { rarity: 'rare', accentColor: '#00E5FF', shardHeight: 0.38, hasOrbitRings: true, hasRuneMedallion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Heart Crystal', values: { rarity: 'legendary', accentColor: '#FF3B6B', shardHeight: 0.42, hasOrbitRings: false, hasRuneMedallion: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_mana_orb', 'runic_treasure_chest', 'crystal_energy_pylon'],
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
    const shardHeight = clamp(options.shardHeight, 0.26, 0.48, 0.36);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const hasRuneMedallion = options.hasRuneMedallion !== undefined ? Boolean(options.hasRuneMedallion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, shardHeight, hasOrbitRings, hasRuneMedallion, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { core: '#00E5FF', glass: '#B8F4FF', spire: '#2F81F7', metal: '#B8C4D0', trim: '#3A414A', stone: '#687280' },
        epic: { core: '#B66DFF', glass: '#E3CCFF', spire: '#7A42D4', metal: '#D4A24C', trim: '#463C52', stone: '#6F7584' },
        legendary: { core: '#FF9E2C', glass: '#FFE2B8', spire: '#E6533C', metal: '#E6B84C', trim: '#4E3934', stone: '#78737A' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);
    const spireHex = resolveHex(accentColor, pal.spire);

    const L = strictLayout({
        S,
        baseH: 0.086 * S,
        rBase: 0.124 * S,
        rCollar: 0.094 * S,
        shardH: shardHeight * S,
        rShardOuter: 0.076 * S,
        rCore: 0.043 * S,
        coreY: (0.086 + shardHeight * 0.50) * S,
        rRing1: 0.172 * S,
        rRing2: 0.198 * S,
        rMote: 0.015 * S
    });

    const matStone = makeMat('mat_shard_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matMetal = makeMat('mat_shard_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRingMetal = makeMat('mat_shard_ring_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_shard_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.70
    });
    const matSpire = makeMat('mat_shard_spire', 'primary_surface', {
        color: spireHex, roughness: 0.14, metalness: 0.12, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matGlass = makeMat('mat_shard_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
    });
    const matCore = makeMat('mat_shard_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matRuneDecal = makeCanvasDecal('mat_shard_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B36';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6C36A';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.lineTo(cx + rad * 0.34, cy);
        ctx.lineTo(cx, cy + rad * 0.62);
        ctx.lineTo(cx - rad * 0.34, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.25,
        metalness: 0.15,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        const sHex = rHex(applied.accentColor, p.spire);
        if (matByName.mat_shard_stone) matByName.mat_shard_stone.color.set(p.stone);
        if (matByName.mat_shard_metal) matByName.mat_shard_metal.color.set(p.metal);
        if (matByName.mat_shard_ring_metal) matByName.mat_shard_ring_metal.color.set(p.metal);
        if (matByName.mat_shard_trim) matByName.mat_shard_trim.color.set(p.trim);
        if (matByName.mat_shard_spire) matByName.mat_shard_spire.color.set(sHex);
        if (matByName.mat_shard_glass) matByName.mat_shard_glass.color.set(p.glass);
        if (matByName.mat_shard_core) {
            matByName.mat_shard_core.color.set(cHex);
            setDayEmissive(matByName.mat_shard_core, cHex, 0.45);
            setNightEmissive(matByName.mat_shard_core, cHex, 1.55);
        }
        if (matByName.mat_shard_rune_decal) {
            setDayEmissive(matByName.mat_shard_rune_decal, cHex, 0.28);
            setNightEmissive(matByName.mat_shard_rune_decal, cHex, 1.15);
        }
    });

    // 1. Grounded Octagonal Stone & Brass Reliquary Pedestal
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase * 0.98, L.baseH * 0.28],
        [L.rCollar * 1.12, L.baseH * 0.72],
        [L.rCollar, L.baseH],
        [0, L.baseH]
    ], 8)), 0.16);
    const plinthMesh = markNamedPart(makeMesh('shard_base_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const baseBandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rBase * 0.96, L.baseH * 0.18],
        [L.rBase * 1.05, L.baseH * 0.22],
        [L.rBase * 1.05, L.baseH * 0.44],
        [L.rBase * 0.95, L.baseH * 0.48]
    ], 8)), 0.20);
    animGroup.add(makeMesh('shard_base_band', baseBandGeo, matTrim));
    baseBandGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.baseH - 0.012 * S],
        [L.rCollar * 1.04, L.baseH - 0.012 * S],
        [L.rCollar * 1.08, L.baseH + 0.012 * S],
        [L.rCollar * 0.92, L.baseH + 0.026 * S],
        [L.rCollar * 0.62, L.baseH + 0.014 * S],
        [0, L.baseH + 0.012 * S]
    ], 8)), 0.22);
    animGroup.add(markNamedPart(makeMesh('shard_base_collar', collarGeo, matMetal)));
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const rPos = L.rBase * 1.02;
        const rivet = makeMesh(`shard_base_rivet_${i + 1}`, rivetGeo, matMetal);
        rivet.position.set(Math.cos(a) * rPos, L.baseH * 0.33, Math.sin(a) * rPos);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // 2. Four Forged Retention Claws Cradling the Hero Shard (Strict Clearance)
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(a), s = Math.sin(a);
        const clawPts = [
            [c * (L.rCollar * 0.86), L.baseH * 0.72, s * (L.rCollar * 0.86)],
            [c * (L.rCollar * 1.08), L.baseH + 0.026 * S, s * (L.rCollar * 1.08)],
            [c * (L.rShardOuter + 0.024 * S), L.baseH + L.shardH * 0.20, s * (L.rShardOuter + 0.024 * S)],
            [c * (L.rShardOuter + 0.010 * S), L.baseH + L.shardH * 0.35, s * (L.rShardOuter + 0.010 * S)]
        ];
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(clawPts, [0.012 * S, 0.011 * S, 0.008 * S, 0.004 * S], 10, 6, { profile: 'strap' }), 0.18);
        animGroup.add(makeMesh(`shard_claw_${i + 1}`, clawGeo, matMetal));
        clawGeo.dispose();
    }

    // 3. Asymmetric Satellite Crystal Spires (Embedded in Cradle)
    const spireConfigs = [
        { id: 1, az: 0.26, len: 0.145 * S, rad: 0.024 * S, tilt: 0.36 },
        { id: 2, az: 2.52, len: 0.125 * S, rad: 0.021 * S, tilt: 0.40 },
        { id: 3, az: 4.46, len: 0.112 * S, rad: 0.019 * S, tilt: 0.34 }
    ];
    for (const cfg of spireConfigs) {
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [cfg.rad * 0.82, 0],
            [cfg.rad, cfg.len * 0.42],
            [cfg.rad * 0.72, cfg.len * 0.74],
            [0, cfg.len]
        ], 5)), 0.24);
        const spire = makeMesh(`shard_spire_${cfg.id}`, spireGeo, matSpire);
        const rMount = L.rCollar * 0.58;
        spire.position.set(Math.cos(cfg.az) * rMount, L.baseH - 0.006 * S, Math.sin(cfg.az) * rMount);
        spire.rotation.order = 'YXZ';
        spire.rotation.y = -cfg.az + Math.PI * 0.5;
        spire.rotation.x = cfg.tilt;
        animGroup.add(spire);
        spireGeo.dispose();
    }

    // 4. Articulated Energy Core & Hero Faceted Shard (core_pivot)
    const spinRpm = roleProfile.idleMotion?.spinRpm || 16;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.8 }
    });
    markNamedPart(corePivot);

    const outerShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.shardH * 0.46],
        [L.rShardOuter * 0.54, -L.shardH * 0.30],
        [L.rShardOuter, -L.shardH * 0.02],
        [L.rShardOuter * 0.82, L.shardH * 0.24],
        [0, L.shardH * 0.54]
    ], 6)), 0.26);
    const outerShardMesh = markNamedPart(makeMesh('shard_crystal_outer', outerShardGeo, matGlass, false));
    corePivot.add(outerShardMesh);
    outerShardGeo.dispose();

    const innerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.shardH * 0.33],
        [L.rCore * 0.62, -L.shardH * 0.18],
        [L.rCore, 0],
        [L.rCore * 0.72, L.shardH * 0.18],
        [0, L.shardH * 0.37]
    ], 6)), 0.20);
    const innerCoreMesh = markNamedPart(makeMesh('shard_energy_core', innerCoreGeo, matCore, false));
    corePivot.add(innerCoreMesh);
    innerCoreGeo.dispose();

    const equatorGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.016 * S],
        [L.rCore * 1.18, 0],
        [0, 0.016 * S]
    ], 6)), 0.22);
    const equatorMesh = makeMesh('shard_core_equator', equatorGeo, matSpire, false);
    equatorMesh.rotation.y = Math.PI / 6;
    corePivot.add(equatorMesh);
    equatorGeo.dispose();

    // 5. Three Levitating Micro-Mote Crystals (Marked allowFloat)
    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rMote * 1.6],
        [L.rMote, 0],
        [0, L.rMote * 1.8]
    ], 5)), 0.24);
    for (const [mi, az, rOff, yOff, sc] of [
        [1, 0.55, L.rShardOuter + 0.044 * S, L.shardH * 0.22, 1.0],
        [2, 2.75, L.rShardOuter + 0.052 * S, -L.shardH * 0.04, 0.85],
        [3, 4.90, L.rShardOuter + 0.040 * S, L.shardH * 0.34, 0.75]
    ]) {
        const mote = makeMesh(`shard_mote_${mi}`, moteGeo, matCore, false);
        mote.position.set(Math.cos(az) * rOff, yOff, Math.sin(az) * rOff);
        mote.scale.setScalar(sc);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 6. Optional Gyroscopic Orbit Rings (Strict Clearance >= maxBodyOuterR + 0.025*S)
    if (hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        });
        markNamedPart(ring1Pivot);
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.34, 0, 0.20] });

        const r1Pts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            r1Pts.push([Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1]);
        }
        const ring1Geo = bakeConvexEdgeHighlight(makeTaperedTube(r1Pts, 0.0075 * S, 24, 6, { closed: true, profile: 'strap', normalHint: [0, 1, 0] }), 0.20);
        const ring1Mesh = makeMesh('shard_orbit_ring_1', ring1Geo, matRingMetal, false);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.014 * S],
            [0.011 * S, 0],
            [0, 0.014 * S]
        ], 4)), 0.24);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const gem = makeMesh(`shard_ring_gem_${i + 1}`, gemGeo, matCore, false);
            gem.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            gem.userData.allowFloat = true;
            ring1Offset.add(gem);
        }
        gemGeo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: -18, spinAxis: 'y' }
        });
        markNamedPart(ring2Pivot);
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.28, 0, -0.30] });

        const r2Pts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            r2Pts.push([Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2]);
        }
        const ring2Geo = bakeConvexEdgeHighlight(makeTaperedTube(r2Pts, 0.005 * S, 24, 6, { closed: true, profile: 'round' }), 0.18);
        const ring2Mesh = makeMesh('shard_orbit_ring_2', ring2Geo, matRingMetal, false);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();
    }

    // 7. Optional Front Runic Medallion & Rear Counterbalance Clasp
    if (hasRuneMedallion) {
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S],
            [0.032 * S, -0.008 * S],
            [0.034 * S, 0.004 * S],
            [0.029 * S, 0.009 * S],
            [0, 0.009 * S]
        ], 14), 0.22);
        const bezelMesh = markNamedPart(makeMesh('shard_rune_bezel', bezelGeo, matMetal));
        bezelMesh.rotation.x = Math.PI * 0.5;
        bezelMesh.position.set(0, L.baseH * 0.44, L.rBase * 0.94);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        mountSurfaceDecal('shard_rune_sigil_decal', bezelMesh, matRuneDecal, [0.052 * S, 0.052 * S], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045
        });

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.4), 0.20);
        const claspMesh = makeMesh('shard_rear_clasp', claspGeo, matMetal);
        claspMesh.position.set(0, L.baseH * 0.44, -L.rBase * 0.93);
        animGroup.add(claspMesh);
        claspGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_shard_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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