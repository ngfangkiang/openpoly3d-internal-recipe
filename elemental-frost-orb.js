// Asset: elemental_frost_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi powerup relic with frosted slate plinth, 4 curved cryo-metal claws, volumetric frost orb core_pivot, counter-rotating rune rings & floating crystal shards.

export const meta = {
    id: 'elemental_frost_orb',
    name: 'Elemental Frost Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'elemental_powerup', 'arcane_relic'],
    sceneTags: ['frost', 'ice', 'orb', 'elemental', 'powerup', 'relic', 'pickup', 'magic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadius: { type: 'number', group: 'proportion', default: 0.145, min: 0.115, max: 0.175, step: 0.015 },
        ringTiers: { type: 'select', group: 'structure', default: 'dual', options: ['none', 'single', 'dual'] },
        hasFrostShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacial Relic Orb',
            values: { rarity: 'epic', accentColor: '', orbRadius: 0.145, ringTiers: 'dual', hasFrostShards: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Frost Core',
            values: { rarity: 'rare', accentColor: '', orbRadius: 0.115, ringTiers: 'none', hasFrostShards: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Permafrost Orb',
            values: { rarity: 'legendary', accentColor: '', orbRadius: 0.175, ringTiers: 'dual', hasFrostShards: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Aurora Night Charge',
            values: { rarity: 'epic', accentColor: '#00E5FF', orbRadius: 0.145, ringTiers: 'single', hasFrostShards: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gilded Winter Sphere',
            values: { rarity: 'legendary', accentColor: '#7CE8FF', orbRadius: 0.160, ringTiers: 'single', hasFrostShards: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_frost_staff', 'glacial_rune_pedestal', 'cryo_crystal_shard_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadius = clamp(options.orbRadius, 0.115, 0.175, 0.145);
    const ringTiers = pick(options.ringTiers, ['none', 'single', 'dual'], 'dual');
    const hasFrostShards = options.hasFrostShards !== undefined ? Boolean(options.hasFrostShards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, orbRadius, ringTiers, hasFrostShards, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { stone: '#4F6175', metal: '#B8C4D0', core: '#2FB8FF', crystal: '#A6E9FF', halo: '#D2F5FF' },
        epic: { stone: '#3E4E66', metal: '#C6D4E4', core: '#00E5FF', crystal: '#98F0FF', halo: '#CCF7FF' },
        legendary: { stone: '#323E54', metal: '#D4A24C', core: '#5CEBFF', crystal: '#C2F7FF', halo: '#E2FBFF' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rOrb = orbRadius * S;
    const plinthH = 0.092 * S;
    const rPlinth = Math.max(0.145 * S, rOrb * 0.96);
    const maxBodyOuterR = rOrb + 0.016 * S;
    const rRing1Inner = maxBodyOuterR + 0.032 * S;
    const rRing1Outer = rRing1Inner + 0.015 * S;
    const rRing2Inner = rRing1Outer + 0.028 * S;
    const rRing2Outer = rRing2Inner + 0.014 * S;
    const orbCenterY = plinthH + rOrb + 0.072 * S;

    const L = strictLayout({
        S, rOrb, plinthH, rPlinth, maxBodyOuterR,
        rRing1Inner, rRing1Outer, rRing2Inner, rRing2Outer, orbCenterY,
        rBowl: rPlinth * 0.72,
        ringCount: ringTiers === 'dual' ? 2 : (ringTiers === 'single' ? 1 : 0)
    });

    const matStone = makeMat('mat_frost_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', aoMode: 'cool', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_frost_metal_trim', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoMode: 'cool'
    });
    const matRingMetal = makeMat('mat_frost_ring_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'uniform', aoMode: 'cool'
    });
    const matFrostCore = makeMat('mat_frost_orb_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true, aoAxis: 'uniform'
    });
    const matIceHalo = makeMat('mat_frost_orb_halo', 'glass_clear', {
        color: pal.halo, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matCrystal = makeMat('mat_frost_crystal_shard', 'secondary_trim', {
        color: pal.crystal, roughness: 0.16, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true, aoAxis: 'uniform'
    });

    registerMaterialEffect(matFrostCore, {
        pulseHz: roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.2,
        pulseAmpRange: [0.85, 1.28]
    });

    const matRuneDecal = makeCanvasDecal('mat_frost_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2A3A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.024;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const x1 = cx + Math.cos(a) * rad * 0.72;
            const y1 = cy + Math.sin(a) * rad * 0.72;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x1, y1);
            ctx.stroke();
            const bx = cx + Math.cos(a) * rad * 0.46;
            const by = cy + Math.sin(a) * rad * 0.46;
            for (const sgn of [-1, 1]) {
                const ba = a + sgn * 0.65;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ba) * rad * 0.22, by + Math.sin(ba) * rad * 0.22);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#E8FCFF';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.20,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const glow = rHex(applied.accentColor, p.core);
        if (matByName.mat_frost_plinth_stone) matByName.mat_frost_plinth_stone.color.set(p.stone);
        if (matByName.mat_frost_metal_trim) matByName.mat_frost_metal_trim.color.set(p.metal);
        if (matByName.mat_frost_ring_metal) matByName.mat_frost_ring_metal.color.set(p.metal);
        if (matByName.mat_frost_orb_halo) matByName.mat_frost_orb_halo.color.set(p.halo);
        if (matByName.mat_frost_orb_core) {
            matByName.mat_frost_orb_core.color.set(glow);
            setDayEmissive(matByName.mat_frost_orb_core, glow, 0.42);
            setNightEmissive(matByName.mat_frost_orb_core, glow, 1.45);
        }
        if (matByName.mat_frost_crystal_shard) {
            matByName.mat_frost_crystal_shard.color.set(p.crystal);
            setDayEmissive(matByName.mat_frost_crystal_shard, glow, 0.18);
            setNightEmissive(matByName.mat_frost_crystal_shard, glow, 0.85);
        }
        if (matByName.mat_frost_rune_decal) {
            setDayEmissive(matByName.mat_frost_rune_decal, glow, 0.22);
            setNightEmissive(matByName.mat_frost_rune_decal, glow, 1.05);
        }
    });

    // 1. Primary Pedestal & Cradle Base
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, 0.022 * S],
        [L.rPlinth * 0.90, 0.036 * S], [L.rPlinth * 0.84, 0.068 * S],
        [L.rBowl, L.plinthH], [0, L.plinthH]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('orb_plinth_base', plinthGeo, matStone)));
    plinthGeo.dispose();

    const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.88, 0.024 * S], [L.rPlinth * 0.99, 0.026 * S],
        [L.rPlinth * 0.99, 0.046 * S], [L.rPlinth * 0.84, 0.050 * S]
    ], 8));
    animGroup.add(makeMesh('orb_plinth_trim_ring', trimRingGeo, matMetal));
    trimRingGeo.dispose();

    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.008 * S], [L.rBowl * 0.92, L.plinthH - 0.008 * S],
        [L.rBowl * 1.04, L.plinthH + 0.024 * S], [L.rBowl * 0.82, L.plinthH + 0.032 * S],
        [L.rBowl * 0.42, L.plinthH + 0.012 * S], [0, L.plinthH + 0.010 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('orb_plinth_upper_bowl', bowlGeo, matStone)));
    bowlGeo.dispose();

    // Front & Back Rune Escutcheons (Front + Back 3/4 Polish)
    const escGeo = makeRoundedBox(0.058 * S, 0.052 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    for (const [tag, zSign, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const esc = makeMesh(`orb_${tag}_escutcheon`, escGeo, matMetal);
        esc.position.set(0, 0.044 * S, zSign * (L.rPlinth * 0.92));
        animGroup.add(esc);
        mountSurfaceDecal(`orb_${tag}_rune_decal`, esc, matRuneDecal, [0.040 * S, 0.040 * S], {
            face, shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    escGeo.dispose();

    // 4 Chunky Corner Rivets
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`orb_plinth_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(Math.cos(a) * L.rPlinth * 0.94, 0.036 * S, Math.sin(a) * L.rPlinth * 0.94);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 4 Sculpted Cryo-Metal Cradle Claws (Strictly outside rOrb + 0.014 * S)
    const clawTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const rBase = L.rBowl * 0.88;
        const rMid = L.rOrb + 0.022 * S;
        const rTip = L.rOrb + 0.014 * S;
        const yTip = L.orbCenterY - L.rOrb * 0.14;
        const pts = [
            [ca * rBase, L.plinthH - 0.008 * S, sa * rBase],
            [ca * (rMid + 0.008 * S), L.plinthH + 0.042 * S, sa * (rMid + 0.008 * S)],
            [ca * rMid, L.orbCenterY - L.rOrb * 0.52, sa * rMid],
            [ca * rTip, yTip, sa * rTip]
        ];
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            pts, [0.014 * S, 0.012 * S, 0.010 * S, 0.006 * S], 10, 6, { profile: 'd_trim' }
        ));
        animGroup.add(makeMesh(`orb_cradle_claw_${i + 1}`, clawGeo, matMetal));
        clawGeo.dispose();

        const tip = makeMesh(`orb_claw_tip_${i + 1}`, clawTipGeo, matCrystal);
        tip.position.set(ca * rTip, yTip + 0.008 * S, sa * rTip);
        tip.rotation.y = -ang;
        animGroup.add(tip);
    }
    clawTipGeo.dispose();

    // 2. Hero Volumetric Frost Core (`core_pivot`)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    });

    const sphereGeo = new THREE.SphereGeometry(L.rOrb, 22, 16);
    const volPair = makeVolumetricShellPair('frost_orb_shell', sphereGeo, matFrostCore, matIceHalo, {
        coreScale: 0.72, gltfSafeOpaqueCore: true
    });
    volPair.coreMesh.userData.allowFloat = true;
    volPair.haloMesh.userData.allowFloat = true;
    markNamedPart(volPair.coreMesh);
    markNamedPart(volPair.haloMesh);
    corePivot.add(volPair.group);
    sphereGeo.dispose();

    const innerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb * 0.50, 0)));
    const innerCrystal = makeMesh('frost_inner_crystal', innerCrystalGeo, matCrystal, false);
    innerCrystal.scale.set(0.86, 1.24, 0.86);
    innerCrystal.userData.allowFloat = true;
    corePivot.add(innerCrystal);
    innerCrystalGeo.dispose();

    // Polar Ice Finials (Top-down & Hero Silhouette Accent)
    const poleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rOrb * 0.24, 0.008 * S], [L.rOrb * 0.16, 0.026 * S], [0, 0.044 * S]
    ], 6)));
    const topPole = makeMesh('frost_pole_crown', poleGeo, matMetal);
    topPole.position.set(0, L.rOrb - 0.010 * S, 0);
    topPole.userData.allowFloat = true;
    corePivot.add(topPole);

    const botPole = makeMesh('frost_pole_nadir', poleGeo, matMetal);
    botPole.position.set(0, -(L.rOrb - 0.010 * S), 0);
    botPole.rotation.x = Math.PI;
    botPole.userData.allowFloat = true;
    corePivot.add(botPole);
    poleGeo.dispose();

    // 3. Counter-Rotating Orbiting Frost-Rune Gimbal Rings
    const buildOrbitalRing = (idx, rInner, rOuter, tiltRot, spinRpm) => {
        const ringPivot = mountPivotAtLocal(`ring_${idx}_pivot`, animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, `ring_${idx}_offset`, { rot: tiltRot });
        const halfH = (idx === 1 ? 0.010 : 0.008) * S;
        const rGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rInner, -halfH * 0.75], [rOuter, -halfH],
            [rOuter, halfH], [rInner, halfH * 0.75], [rInner, -halfH * 0.75]
        ], 24));
        const rMesh = markNamedPart(makeMesh(`orb_gimbal_ring_${idx}`, rGeo, matRingMetal));
        rMesh.userData.allowFloat = true;
        ringOffset.add(rMesh);
        rGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
        const rNode = (rInner + rOuter) * 0.5;
        for (let k = 0; k < 4; k++) {
            const a = (k * Math.PI) * 0.5;
            const node = makeMesh(`orb_ring_${idx}_gem_${k + 1}`, nodeGeo, matCrystal);
            node.position.set(Math.cos(a) * rNode, 0, Math.sin(a) * rNode);
            node.userData.allowFloat = true;
            ringOffset.add(node);
        }
        nodeGeo.dispose();
    };

    if (L.ringCount >= 1) {
        buildOrbitalRing(1, L.rRing1Inner, L.rRing1Outer, [0.36, 0, 0.22], 22);
    }
    if (L.ringCount >= 2) {
        buildOrbitalRing(2, L.rRing2Inner, L.rRing2Outer, [-0.44, 0.35, -0.26], -16);
    }

    // 4. Orbiting Faceted Frost Crystal Shards
    if (hasFrostShards) {
        const rBaseRing = L.ringCount === 2 ? L.rRing2Outer : (L.ringCount === 1 ? L.rRing1Outer : L.maxBodyOuterR);
        const rShard = rBaseRing + 0.028 * S;
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.028 * S], [0.016 * S, -0.005 * S], [0.013 * S, 0.012 * S], [0, 0.036 * S]
        ], 6)));
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + 0.22;
            const yOff = (i % 2 === 0 ? 1 : -1) * (0.042 * S) + (rand() - 0.5) * 0.016 * S;
            const shard = makeMesh(`orb_frost_shard_${i + 1}`, shardGeo, matCrystal);
            shard.position.set(Math.cos(a) * rShard, yOff, Math.sin(a) * rShard);
            shard.rotation.set((rand() - 0.5) * 0.35, -a, (rand() - 0.5) * 0.35);
            const sc = 0.82 + (i % 3) * 0.14;
            shard.scale.setScalar(sc);
            shard.userData.allowFloat = true;
            corePivot.add(shard);
        }
        shardGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_frost_orb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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