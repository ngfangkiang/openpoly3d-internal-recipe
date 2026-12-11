// Asset: mana_recharge_crystal | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Core + Orbiting Rune Rings

export const meta = {
    id: 'mana_recharge_crystal',
    name: 'Mana Recharge Crystal',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'mana_restore', 'energy_relic'],
    sceneTags: ['mana', 'crystal', 'powerup', 'pickup', 'relic', 'arcane', 'magic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.02 },
        shardCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Mana Crystal', values: { rarity: 'epic', accentColor: '', crystalHeight: 0.34, shardCount: 4, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minor Mana Shard', values: { rarity: 'rare', accentColor: '', crystalHeight: 0.24, shardCount: 0, hasOrbitRings: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Leyline Prism', values: { rarity: 'legendary', accentColor: '', crystalHeight: 0.44, shardCount: 6, hasOrbitRings: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Overcharged Night Core', values: { rarity: 'epic', accentColor: '#00E5FF', crystalHeight: 0.36, shardCount: 4, hasOrbitRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Siphon Spire', values: { rarity: 'legendary', accentColor: '#FF3B6B', crystalHeight: 0.38, shardCount: 2, hasOrbitRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['health_restore_orb', 'arcane_rune_pedestal', 'golden_elixir_flask', 'mage_spell_tome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.24, 0.44, 0.34);
    const shardCount = clampInt(options.shardCount, 0, 6, 4);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crystalHeight, shardCount, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { core: '#00C8FF', shell: '#9EEAFF', shard: '#2F81F7', metal: '#B8C4D0', stone: '#68717E', trim: '#3A414A' },
        epic: { core: '#00E5FF', shell: '#B6F0FF', shard: '#4F6DF5', metal: '#D4A24C', stone: '#5E6674', trim: '#363C47' },
        legendary: { core: '#FF6B9D', shell: '#FFD6E6', shard: '#A348F5', metal: '#E6B84C', stone: '#545B68', trim: '#323640' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);
    const shardHex = resolveHex(accentColor, pal.shard);

    const L = strictLayout({
        S,
        rPlinth: 0.136 * S,
        plinthH: 0.068 * S,
        crystalH: crystalHeight * S,
        rCrystal: 0.072 * S,
        crystalBotY: (0.068 + 0.056) * S,
        coreCenterY: (0.068 + 0.056) * S + (crystalHeight * S) * 0.46,
        rShardOrbit: (0.072 + 0.042) * S,
        rRing1: (0.072 + 0.098) * S,
        rRing2: (0.072 + 0.124) * S,
        shardCount,
        hasOrbitRings
    });

    const matStone = makeMat('mat_mana_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_mana_trim_dark', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.30, microKind: 'metal'
    });
    const matMetal = makeMat('mat_mana_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'y'
    });
    const matRing = makeMat('mat_mana_orbit_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'uniform'
    });
    const matCrystalOuter = makeMat('mat_mana_crystal_shell', 'glass_clear', {
        color: pal.shell, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matCrystalCore = makeMat('mat_mana_crystal_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matShard = makeMat('mat_mana_shard', 'primary_surface', {
        color: shardHex, roughness: 0.16, metalness: 0.14,
        emissive: shardHex, emissiveIntensity: nightMode ? 0.80 : 0.20,
        dayEmissive: shardHex, dayEmissiveIntensity: 0.20,
        nightEmissive: shardHex, nightEmissiveIntensity: 0.80, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_mana_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r * 0.72;
            const py = cy + Math.sin(a) * r * 0.72;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = coreHex;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88, w * 0.026, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.30, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        const sHex = rHex(applied.accentColor, p.shard);
        if (matByName.mat_mana_plinth_stone) matByName.mat_mana_plinth_stone.color.set(p.stone);
        if (matByName.mat_mana_trim_dark) matByName.mat_mana_trim_dark.color.set(p.trim);
        if (matByName.mat_mana_hardware) matByName.mat_mana_hardware.color.set(p.metal);
        if (matByName.mat_mana_orbit_ring) matByName.mat_mana_orbit_ring.color.set(p.metal);
        if (matByName.mat_mana_crystal_shell) matByName.mat_mana_crystal_shell.color.set(p.shell);
        if (matByName.mat_mana_crystal_core) {
            matByName.mat_mana_crystal_core.color.set(cHex);
            setDayEmissive(matByName.mat_mana_crystal_core, cHex, 0.45);
            setNightEmissive(matByName.mat_mana_crystal_core, cHex, 1.65);
        }
        if (matByName.mat_mana_shard) {
            matByName.mat_mana_shard.color.set(sHex);
            setDayEmissive(matByName.mat_mana_shard, sHex, 0.20);
            setNightEmissive(matByName.mat_mana_shard, sHex, 0.80);
        }
        if (matByName.mat_mana_rune_decal) {
            setDayEmissive(matByName.mat_mana_rune_decal, cHex, 0.35);
            setNightEmissive(matByName.mat_mana_rune_decal, cHex, 1.35);
        }
    });

    // ---- Grounded Octagonal Runic Plinth ----
    const plinthFootGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.96, L.plinthH * 0.48],
        [L.rPlinth * 0.86, L.plinthH * 0.62], [0, L.plinthH * 0.62]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('plinth_foot_base', plinthFootGeo, matStone)));
    plinthFootGeo.dispose();

    const plinthStepGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH * 0.54], [L.rPlinth * 0.78, L.plinthH * 0.54],
        [L.rPlinth * 0.72, L.plinthH], [0, L.plinthH]
    ], 8)));
    animGroup.add(makeMesh('plinth_step_tier', plinthStepGeo, matStone));
    plinthStepGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH * 0.44], [L.rPlinth * 0.92, L.plinthH * 0.44],
        [L.rPlinth * 0.94, L.plinthH * 0.55], [L.rPlinth * 0.84, L.plinthH * 0.64],
        [0, L.plinthH * 0.64]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('plinth_brass_collar', collarGeo, matMetal)));
    collarGeo.dispose();

    const wellLipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH * 0.92], [L.rPlinth * 0.64, L.plinthH * 0.92],
        [L.rPlinth * 0.62, L.plinthH + 0.014 * S], [L.rPlinth * 0.50, L.plinthH + 0.014 * S],
        [L.rPlinth * 0.48, L.plinthH + 0.004 * S], [0, L.plinthH + 0.004 * S]
    ], 16));
    animGroup.add(makeMesh('plinth_well_lip', wellLipGeo, matTrim));
    wellLipGeo.dispose();

    const runePlateGeo = makeLatheProfile([
        [0, L.plinthH - 0.002 * S], [L.rPlinth * 0.49, L.plinthH - 0.002 * S],
        [L.rPlinth * 0.49, L.plinthH + 0.006 * S], [0, L.plinthH + 0.006 * S]
    ], 16);
    const runePlateMesh = makeMesh('plinth_rune_plate', runePlateGeo, matTrim);
    animGroup.add(runePlateMesh);
    runePlateGeo.dispose();

    const decalSize = L.rPlinth * 0.84;
    mountSurfaceDecal('plinth_rune_decal', runePlateMesh, matRuneDecal, [decalSize, decalSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4 Sculpted Cradle Prongs + 4 Plinth Rivets + 4 Rim Indicator Gems
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rTip = L.rCrystal + 0.036 * S;
        const clawPts = [
            [c * L.rPlinth * 0.78, L.plinthH * 0.42, s * L.rPlinth * 0.78],
            [c * L.rPlinth * 1.04, L.plinthH * 0.96, s * L.rPlinth * 1.04],
            [c * (L.rPlinth * 0.98), L.crystalBotY + 0.022 * S, s * (L.rPlinth * 0.98)],
            [c * rTip, L.crystalBotY + L.crystalH * 0.24, s * rTip]
        ];
        const clawGeo = makeTaperedTube(clawPts, [0.015 * S, 0.013 * S, 0.010 * S, 0.005 * S], 10, 6, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh(`plinth_claw_${i + 1}`, clawGeo, matMetal)));
        clawGeo.dispose();

        const rivetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.3));
        const rivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matMetal);
        rivet.position.set(c * L.rPlinth * 0.90, L.plinthH * 0.30, s * L.rPlinth * 0.90);
        rivet.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(rivet);
        rivetGeo.dispose();

        const gemAng = i * Math.PI * 0.5;
        const cg = Math.cos(gemAng), sg = Math.sin(gemAng);
        const rimGemGeo = makeFaceted(makeLatheProfile([
            [0, -0.010 * S], [0.011 * S, 0], [0, 0.010 * S]
        ], 6));
        const rimGem = makeMesh(`plinth_rim_gem_${i + 1}`, rimGemGeo, matCrystalCore, false);
        rimGem.position.set(cg * L.rPlinth * 0.74, L.plinthH * 0.76, sg * L.rPlinth * 0.74);
        animGroup.add(rimGem);
        rimGemGeo.dispose();
    }

    // ---- Levitating Energy Core (`core_pivot`) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: roleProfile.idleMotion.spinRpm || 16, spinAxis: 'y', bobAmpMeters: 0.024 * S, bobHz: 0.85 }
    });
    markNamedPart(corePivot);

    const hDown = -L.crystalH * 0.46;
    const hUp = L.crystalH * 0.54;
    const outerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, hDown],
        [L.rCrystal * 0.58, hDown * 0.48],
        [L.rCrystal, 0],
        [L.rCrystal * 0.86, hUp * 0.34],
        [L.rCrystal * 0.44, hUp * 0.74],
        [0, hUp]
    ], 6)));
    const outerCrystalMesh = markNamedPart(makeMesh('mana_crystal_outer', outerCrystalGeo, matCrystalOuter, false));
    outerCrystalMesh.userData.allowFloat = true;
    corePivot.add(outerCrystalMesh);
    outerCrystalGeo.dispose();

    const innerHeartGeo = makeFaceted(makeLatheProfile([
        [0, hDown * 0.62],
        [L.rCrystal * 0.52, -0.008 * S],
        [L.rCrystal * 0.46, hUp * 0.28],
        [0, hUp * 0.66]
    ], 6));
    const innerHeartMesh = markNamedPart(makeMesh('mana_crystal_inner_heart', innerHeartGeo, matCrystalCore, false));
    innerHeartMesh.userData.allowFloat = true;
    corePivot.add(innerHeartMesh);
    innerHeartGeo.dispose();

    const waistBandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rCrystal * 0.94, -0.016 * S],
        [L.rCrystal * 1.12, -0.008 * S],
        [L.rCrystal * 1.12, 0.010 * S],
        [L.rCrystal * 0.94, 0.018 * S],
        [L.rCrystal * 0.88, 0.010 * S],
        [L.rCrystal * 0.88, -0.008 * S],
        [L.rCrystal * 0.94, -0.016 * S]
    ], 6)));
    const waistBandMesh = markNamedPart(makeMesh('mana_crystal_waist_band', waistBandGeo, matMetal));
    waistBandMesh.userData.allowFloat = true;
    corePivot.add(waistBandMesh);
    waistBandGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, hDown - 0.010 * S],
        [L.rCrystal * 0.34, hDown + 0.016 * S],
        [L.rCrystal * 0.28, hDown + 0.028 * S],
        [0, hDown + 0.020 * S]
    ], 6)));
    const capMesh = makeMesh('mana_crystal_lower_finial', capGeo, matMetal);
    capMesh.userData.allowFloat = true;
    corePivot.add(capMesh);
    capGeo.dispose();

    const apexPipGeo = makeFaceted(makeLatheProfile([
        [0, hUp + 0.016 * S], [0.014 * S, hUp + 0.032 * S], [0, hUp + 0.052 * S]
    ], 6));
    const apexPipMesh = makeMesh('mana_crystal_apex_spark', apexPipGeo, matCrystalCore, false);
    apexPipMesh.userData.allowFloat = true;
    corePivot.add(apexPipMesh);
    apexPipGeo.dispose();

    // ---- Structure Knob 1: Orbiting Satellite Crystal Shards ----
    if (L.shardCount > 0) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.036 * S], [0.015 * S, -0.006 * S], [0.012 * S, 0.016 * S], [0, 0.044 * S]
        ], 5)));
        for (let i = 0; i < L.shardCount; i++) {
            const ang = (i / L.shardCount) * Math.PI * 2 + 0.35;
            const yOff = ((i % 2 === 0 ? 1 : -1) * 0.022 + (rand() - 0.5) * 0.012) * S;
            const shardMesh = makeMesh(`mana_satellite_shard_${i + 1}`, shardGeo, matShard);
            shardMesh.position.set(Math.cos(ang) * L.rShardOrbit, yOff, Math.sin(ang) * L.rShardOrbit);
            shardMesh.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
            shardMesh.userData.allowFloat = true;
            corePivot.add(shardMesh);
        }
        shardGeo.dispose();
    }

    // ---- Structure Knob 2: Counter-Rotating Arcane Orbit Rings ----
    if (L.hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        });
        markNamedPart(ring1Pivot);
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.30, 0, 0.16] });

        const ring1Pts = [];
        for (let k = 0; k < 24; k++) {
            const a = (k / 24) * Math.PI * 2;
            ring1Pts.push([Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1]);
        }
        const ring1Geo = makeTaperedTube(ring1Pts, 0.0065 * S, 24, 6, { profile: 'd_trim', closed: true, normalHint: [0, 1, 0] });
        const ring1Mesh = makeMesh('orbit_ring_inner', ring1Geo, matRing);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const nodeGemGeo = makeFaceted(makeLatheProfile([
            [0, -0.013 * S], [0.012 * S, 0], [0, 0.013 * S]
        ], 6));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const gemNode = makeMesh(`orbit_ring_inner_node_${idx + 1}`, nodeGemGeo, matCrystalCore, false);
            gemNode.position.set(sgn * L.rRing1, 0, 0);
            gemNode.userData.allowFloat = true;
            ring1Offset.add(gemNode);
        }
        nodeGemGeo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -18, spinAxis: 'y' }
        });
        markNamedPart(ring2Pivot);
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.26, 0, -0.20] });

        const ring2Pts = [];
        for (let k = 0; k < 28; k++) {
            const a = (k / 28) * Math.PI * 2;
            ring2Pts.push([Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2]);
        }
        const ring2Geo = makeTaperedTube(ring2Pts, 0.0052 * S, 28, 6, { profile: 'd_trim', closed: true, normalHint: [0, 1, 0] });
        const ring2Mesh = makeMesh('orbit_ring_outer', ring2Geo, matRing);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.014 * S, 0.003 * S, 2, 2.3));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const clasp = makeMesh(`orbit_ring_outer_clasp_${idx + 1}`, claspGeo, matMetal);
            clasp.position.set(0, 0, sgn * L.rRing2);
            clasp.userData.allowFloat = true;
            ring2Offset.add(clasp);
        }
        claspGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mana_crystal_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}