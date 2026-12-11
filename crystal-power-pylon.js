// Asset: crystal_power_pylon | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Vinyl Chibi RTS Power Pylon
// Features: Faceted levitating crystal core, counter-rotating gyro rings, scalable buttress fins, telemetry console

export const meta = {
    id: 'crystal_power_pylon',
    name: 'Crystal Power Pylon',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['power_field', 'rotary_core', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['pylon', 'crystal', 'power', 'rts_base', 'scifi', 'energy', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aether_gold', options: ['aether_gold', 'void_obsidian', 'jade_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.6, step: 0.3 },
        pylonFinCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasGyroRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aether Gold Pylon',
            values: { colorway: 'aether_gold', accentColor: '', spireHeight: 4.6, pylonFinCount: 4, hasGyroRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tri-Fin Relay',
            values: { colorway: 'jade_citadel', accentColor: '', spireHeight: 3.8, pylonFinCount: 3, hasGyroRings: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Hex-Fin Spire',
            values: { colorway: 'void_obsidian', accentColor: '#FF3B6B', spireHeight: 5.6, pylonFinCount: 6, hasGyroRings: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overcharged Night Pylon',
            values: { colorway: 'aether_gold', accentColor: '#00E5FF', spireHeight: 4.9, pylonFinCount: 4, hasGyroRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Obsidian Penta-Cradle',
            values: { colorway: 'void_obsidian', accentColor: '#FF9E2C', spireHeight: 4.3, pylonFinCount: 5, hasGyroRings: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['crystal_nexus_command', 'plasma_defense_turret', 'aether_harvester_drone', 'shield_battery_node'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aether_gold', 'void_obsidian', 'jade_citadel'], 'aether_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 3.8, 5.6, 4.6);
    const pylonFinCount = clampInt(options.pylonFinCount, 3, 6, 4);
    const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, pylonFinCount, hasGyroRings, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aether_gold: { armor: '#D6A84E', trim: '#E6C97A', frame: '#3B4554', stone: '#495260', glow: '#00E5FF', glass: '#8FF0FF' },
        void_obsidian: { armor: '#383C4A', trim: '#B8C4D0', frame: '#252934', stone: '#363A46', glow: '#FF3B6B', glass: '#FF8FB1' },
        jade_citadel: { armor: '#3B7A62', trim: '#D8B25C', frame: '#2B3A38', stone: '#4B5654', glow: '#39F0A8', glass: '#9AFCE0' }
    };
    const pal = PALETTES[colorway] || PALETTES.aether_gold;
    const glowHex = resolveHex(accentColor, pal.glow);
    const rLad = roleProfile.roughnessLadder;

    const L = strictLayout({
        S,
        spireHeight: spireHeight * S,
        pylonFinCount,
        hasGyroRings,
        rPlinth: 1.62 * S,
        plinthH: 0.34 * S,
        rUpperTier: 1.26 * S,
        upperTierH: 0.22 * S,
        rPedestal: 0.68 * S,
        pedestalH: 0.36 * S,
        baseTopY: (0.34 + 0.22 + 0.36) * S,
        rCrystal: 0.36 * S,
        crystalHalfH: (spireHeight * 0.26) * S,
        coreCenterY: (0.92 + spireHeight * 0.38) * S,
        rInnerRing: 0.50 * S,
        rOuterRing: 0.64 * S,
        rFinInner: 0.80 * S,
        rFinOuter: 1.38 * S,
        finBaseY: (0.34 + 0.16) * S,
        finTopY: (spireHeight - 0.38) * S,
        collectorY: (0.92 + spireHeight * 0.69) * S,
        rCollector: 0.44 * S,
        crownTopY: spireHeight * S
    });

    const matStone = makeMat('mat_pylon_stone', 'stone_mineral', {
        color: pal.stone, roughness: Math.max(0.86, rLad.primary || 0.88), metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_pylon_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pylon_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGyro = makeMat('mat_pylon_gyro', 'metal_hardware', {
        color: pal.trim, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matFrame = makeMat('mat_pylon_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.52, metalness: 0.34, hdrMetalness: 0.64
    });
    const matCrystal = makeMat('mat_pylon_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matCrystal, { pulseHz: 0.85, pulseAmpRange: [0.35, 0.65] });

    const matCrystalShell = makeMat('mat_pylon_glass_shell', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide,
        aoAxis: 'radial_y'
    });
    const matBeacon = makeMat('mat_pylon_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aether_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pylon_stone) matByName.mat_pylon_stone.color.set(p.stone);
        if (matByName.mat_pylon_armor) matByName.mat_pylon_armor.color.set(p.armor);
        if (matByName.mat_pylon_trim) matByName.mat_pylon_trim.color.set(p.trim);
        if (matByName.mat_pylon_gyro) matByName.mat_pylon_gyro.color.set(p.trim);
        if (matByName.mat_pylon_frame) matByName.mat_pylon_frame.color.set(p.frame);
        if (matByName.mat_pylon_glass_shell) matByName.mat_pylon_glass_shell.color.set(p.glass);
        if (matByName.mat_pylon_crystal) {
            matByName.mat_pylon_crystal.color.set(g);
            setDayEmissive(matByName.mat_pylon_crystal, g, 0.48);
            setNightEmissive(matByName.mat_pylon_crystal, g, 1.65);
        }
        if (matByName.mat_pylon_beacon) {
            matByName.mat_pylon_beacon.color.set(g);
            setDayEmissive(matByName.mat_pylon_beacon, g, 0.32);
            setNightEmissive(matByName.mat_pylon_beacon, g, 1.50);
        }
    });

    // ---- 1. Stepped Octagonal Stone Plinth & Central Induction Well ----
    const plinthGroup = makeGroup('pylon_plinth_group');
    animGroup.add(plinthGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.68],
        [L.rPlinth - 0.08 * S, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('pylon_plinth_base', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    plinthGroup.add(plinthMesh);

    const upperTierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rUpperTier, L.plinthH - 0.02 * S],
        [L.rUpperTier - 0.04 * S, L.plinthH + L.upperTierH * 0.72],
        [L.rUpperTier - 0.10 * S, L.plinthH + L.upperTierH],
        [0, L.plinthH + L.upperTierH]
    ], 8));
    const upperTierMesh = markNamedPart(makeMesh('pylon_plinth_tier', upperTierGeo, matFrame));
    upperTierMesh.rotation.y = Math.PI / 8;
    plinthGroup.add(upperTierMesh);

    const pedY0 = L.plinthH + L.upperTierH - 0.02 * S;
    const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, pedY0],
        [L.rPedestal, pedY0],
        [L.rPedestal * 0.92, pedY0 + L.pedestalH * 0.55],
        [L.rPedestal * 0.76, pedY0 + L.pedestalH],
        [L.rPedestal * 0.54, pedY0 + L.pedestalH],
        [L.rPedestal * 0.44, pedY0 + L.pedestalH - 0.09 * S],
        [0, pedY0 + L.pedestalH - 0.09 * S]
    ], lodSeg(16, 12)));
    const pedestalMesh = markNamedPart(makeMesh('pylon_emitter_pedestal', pedestalGeo, matArmor));
    plinthGroup.add(pedestalMesh);

    const emitterLensGeo = makeLatheProfile([
        [0, pedY0 + L.pedestalH - 0.10 * S],
        [L.rPedestal * 0.42, pedY0 + L.pedestalH - 0.10 * S],
        [L.rPedestal * 0.36, pedY0 + L.pedestalH - 0.03 * S],
        [0, pedY0 + L.pedestalH - 0.01 * S]
    ], lodSeg(16, 10));
    const emitterLens = markNamedPart(makeMesh('pylon_emitter_lens', emitterLensGeo, matBeacon, false));
    plinthGroup.add(emitterLens);

    const trimRingGeo = new THREE.TorusGeometry(L.rPedestal * 0.74, 0.036 * S, 8, lodSeg(20, 14));
    trimRingGeo.rotateX(Math.PI * 0.5);
    const emitterRim = makeMesh('pylon_emitter_rim', trimRingGeo, matTrim);
    emitterRim.position.set(0, pedY0 + L.pedestalH + 0.01 * S, 0);
    plinthGroup.add(emitterRim);
    trimRingGeo.dispose();

    // Front heraldic/glyph crest plaque mounted proud of plinth front face
    const frontCrestFrame = markNamedPart(makeMesh(
        'pylon_front_crest_frame',
        makeRecessedPanel(0.56 * S, 0.30 * S, 0.12 * S, 0.045 * S, 0.05 * S, 0.012 * S),
        matTrim
    ));
    frontCrestFrame.position.set(0, L.plinthH + 0.08 * S, L.rUpperTier - 0.04 * S);
    plinthGroup.add(frontCrestFrame);

    const matCrestDecal = makeCanvasDecal('mat_pylon_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: '#1B222C', primaryColor: pal.trim, accentColor: glowHex });
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.20, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });
    mountSurfaceDecal('pylon_front_crest_decal', frontCrestFrame, matCrestDecal, [0.44 * S, 0.20 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.0045 * S, parent: plinthGroup
    });

    // ---- 2. Radial Armored Cradle Buttress Fins & Power Conduits ----
    const finH = L.finTopY - L.finBaseY;
    const finProfile = [
        [0.02 * S, 0],
        [0.54 * S, 0],
        [0.48 * S, finH * 0.26],
        [0.24 * S, finH * 0.62],
        [0.14 * S, finH * 0.88],
        [-0.24 * S, finH + 0.34 * S],
        [-0.36 * S, finH + 0.26 * S],
        [-0.08 * S, finH * 0.82],
        [0.02 * S, finH * 0.42]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finProfile, 0.20 * S, 0.024 * S, {
        axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2
    }));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.24 * S, 0.52 * S, 0.035 * S, 2, 2.45));
    const boltGeo = makeRoundedBox(0.075 * S, 0.048 * S, 0.075 * S, 0.012 * S, 1, 2.6);
    const tipPipGeo = new THREE.OctahedronGeometry(0.055 * S, 0);

    for (let i = 0; i < L.pylonFinCount; i++) {
        const ang = (i / L.pylonFinCount) * Math.PI * 2 + Math.PI / L.pylonFinCount;
        const finHolder = makeGroup(`pylon_fin_unit_${i + 1}`);
        finHolder.rotation.y = ang;
        animGroup.add(finHolder);

        const foot = makeMesh(`pylon_fin_foot_${i + 1}`, footGeo, matFrame);
        foot.position.set(0, L.plinthH + 0.12 * S, L.rFinInner + 0.30 * S);
        finHolder.add(foot);

        const finMesh = markNamedPart(makeMesh(`pylon_cradle_fin_${i + 1}`, finGeo, matArmor));
        finMesh.position.set(0, L.finBaseY, L.rFinInner);
        finHolder.add(finMesh);

        // Outer metallic spine strut reinforcing the armored fin
        makeStrutBetween(
            `pylon_fin_spine_${i + 1}`,
            [0, L.finBaseY + 0.18 * S, L.rFinInner + 0.50 * S],
            [0, L.finBaseY + finH * 0.86, L.rFinInner + 0.15 * S],
            [0.048 * S, 0.032 * S],
            matTrim,
            { parent: finHolder, embed: 0.03 * S, radialSeg: 8 }
        );

        // Grounded conduit tube linking fin base into central pedestal
        const conduitGeo = makeTaperedTube([
            [0, L.plinthH + 0.16 * S, L.rFinInner + 0.14 * S],
            [0, L.plinthH + 0.28 * S, L.rPedestal + 0.12 * S],
            [0, pedY0 + L.pedestalH * 0.52, L.rPedestal * 0.84]
        ], [0.055 * S, 0.048 * S, 0.044 * S], 10, 8);
        finHolder.add(makeMesh(`pylon_conduit_${i + 1}`, conduitGeo, matFrame));
        conduitGeo.dispose();

        // Tip beacon pip seated cleanly on crown prong
        const tipPip = makeMesh(`pylon_fin_tip_${i + 1}`, tipPipGeo, matBeacon, false);
        tipPip.position.set(0, L.finBaseY + finH + 0.30 * S, L.rFinInner - 0.31 * S);
        finHolder.add(tipPip);

        // Chunky vinyl anchor bolts flanking each fin foot
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`pylon_anchor_bolt_${i + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matTrim);
            bolt.position.set(sx * 0.24 * S, L.plinthH + 0.022 * S, L.rFinInner + 0.52 * S);
            finHolder.add(bolt);
        }
    }
    finGeo.dispose();
    footGeo.dispose();
    boltGeo.dispose();
    tipPipGeo.dispose();

    // ---- 3. Levitating Faceted Hero Crystal Core (`core_pivot`) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.6 }
    }));

    const rawCrystalGeo = makeLatheProfile([
        [0, -L.crystalHalfH * 0.88],
        [L.rCrystal * 0.52, -L.crystalHalfH * 0.52],
        [L.rCrystal, -L.crystalHalfH * 0.08],
        [L.rCrystal * 0.94, L.crystalHalfH * 0.22],
        [L.rCrystal * 0.44, L.crystalHalfH * 0.72],
        [0, L.crystalHalfH]
    ], 6);
    const crystalCoreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo, true), 0.16, 0.22);
    const crystalCoreMesh = markNamedPart(makeMesh('pylon_crystal_core', crystalCoreGeo, matCrystal));
    crystalCoreMesh.userData.allowFloat = true;
    corePivot.add(crystalCoreMesh);

    const rawShellGeo = makeLatheProfile([
        [0, -L.crystalHalfH * 0.94],
        [L.rCrystal * 0.58, -L.crystalHalfH * 0.54],
        [L.rCrystal * 1.12, -L.crystalHalfH * 0.06],
        [L.rCrystal * 1.05, L.crystalHalfH * 0.24],
        [L.rCrystal * 0.50, L.crystalHalfH * 0.75],
        [0, L.crystalHalfH * 1.07]
    ], 6);
    const crystalShellGeo = makeFaceted(rawShellGeo, true);
    const crystalShellMesh = makeMesh('pylon_crystal_aura_shell', crystalShellGeo, matCrystalShell, false);
    crystalShellMesh.userData.allowFloat = true;
    crystalShellMesh.rotation.y = Math.PI / 6;
    corePivot.add(crystalShellMesh);

    // 3 sculpted satellite crystal shards clustered around the hero crystal waist
    const shardRaw = makeLatheProfile([
        [0, -0.26 * S],
        [0.10 * S, -0.08 * S],
        [0.09 * S, 0.12 * S],
        [0, 0.34 * S]
    ], 5);
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRaw, true));
    for (let s = 0; s < 3; s++) {
        const sAng = (s / 3) * Math.PI * 2 + 0.45;
        const shard = makeMesh(`pylon_crystal_shard_${s + 1}`, shardGeo, matCrystal);
        shard.userData.allowFloat = true;
        shard.position.set(Math.cos(sAng) * L.rCrystal * 0.88, (s - 1) * 0.14 * S, Math.sin(sAng) * L.rCrystal * 0.88);
        shard.rotation.set(Math.sin(sAng) * 0.24, sAng, -Math.cos(sAng) * 0.24);
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // Equatorial containment girdle + 4 clasps around the core crystal
    const girdleGeo = new THREE.TorusGeometry(L.rCrystal * 1.04, 0.026 * S, 8, 12);
    girdleGeo.rotateX(Math.PI * 0.5);
    const girdleMesh = makeMesh('pylon_crystal_girdle', girdleGeo, matGyro);
    girdleMesh.userData.allowFloat = true;
    corePivot.add(girdleMesh);
    girdleGeo.dispose();

    const claspGeo = makeRoundedBox(0.08 * S, 0.16 * S, 0.09 * S, 0.016 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const cAng = (c / 4) * Math.PI * 2;
        const clasp = makeMesh(`pylon_crystal_clasp_${c + 1}`, claspGeo, matGyro);
        clasp.userData.allowFloat = true;
        clasp.position.set(Math.sin(cAng) * L.rCrystal * 1.04, 0, Math.cos(cAng) * L.rCrystal * 1.04);
        clasp.rotation.y = cAng;
        corePivot.add(clasp);
    }
    claspGeo.dispose();

    // ---- 4. Upper Collector Rotor (`rotor_pivot`) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.collectorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const collectorRingGeo = new THREE.TorusGeometry(L.rCollector, 0.038 * S, 8, lodSeg(18, 12));
    collectorRingGeo.rotateX(Math.PI * 0.5);
    const collectorRing = markNamedPart(makeMesh('pylon_collector_ring', collectorRingGeo, matGyro));
    collectorRing.userData.allowFloat = true;
    rotorPivot.add(collectorRing);
    collectorRingGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.24 * S, 0.14 * S, 0.018 * S, 2, 2.4));
    for (let v = 0; v < 4; v++) {
        const vAng = (v / 4) * Math.PI * 2;
        const vane = makeMesh(`pylon_collector_vane_${v + 1}`, vaneGeo, matArmor);
        vane.userData.allowFloat = true;
        vane.position.set(Math.sin(vAng) * L.rCollector, 0.04 * S, Math.cos(vAng) * L.rCollector);
        vane.rotation.y = vAng;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // ---- 5. Optional Dual Counter-Rotating Gyro Rings (`hasGyroRings`) ----
    if (L.hasGyroRings) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const outerOff = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.24, 0, 0.14] });
        const outerRingGeo = new THREE.TorusGeometry(L.rOuterRing, 0.032 * S, 8, lodSeg(24, 16));
        outerRingGeo.rotateX(Math.PI * 0.5);
        const outerRingMesh = markNamedPart(makeMesh('pylon_gyro_outer_ring', outerRingGeo, matGyro));
        outerRingMesh.userData.allowFloat = true;
        outerOff.add(outerRingMesh);
        outerRingGeo.dispose();

        const nodeGeo = makeRoundedBox(0.10 * S, 0.08 * S, 0.10 * S, 0.018 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const node = makeMesh(`pylon_gyro_outer_node_${sgn > 0 ? 'l' : 'r'}`, nodeGeo, matBeacon, false);
            node.userData.allowFloat = true;
            node.position.set(sgn * L.rOuterRing, 0, 0);
            outerOff.add(node);
        }

        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -30, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const innerOff = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [-0.28, 0, -0.18] });
        const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, 0.026 * S, 8, lodSeg(22, 14));
        innerRingGeo.rotateX(Math.PI * 0.5);
        const innerRingMesh = markNamedPart(makeMesh('pylon_gyro_inner_ring', innerRingGeo, matGyro));
        innerRingMesh.userData.allowFloat = true;
        innerOff.add(innerRingMesh);
        innerRingGeo.dispose();

        for (const sgn of [-1, 1]) {
            const node = makeMesh(`pylon_gyro_inner_node_${sgn > 0 ? 'f' : 'b'}`, nodeGeo, matArmor);
            node.userData.allowFloat = true;
            node.position.set(0, 0, sgn * L.rInnerRing);
            innerOff.add(node);
        }
        nodeGeo.dispose();
    }

    // ---- 6. Hero Asymmetric Ground Ancillaries (Strictly Inside Plinth & Below Gyro Sweep) ----
    // Front-Right: Power Regulator Telemetry Console + Aether Capacitor Tank
    const consoleX = 0.78 * S;
    const consoleZ = 0.92 * S;
    const consolePed = makeMesh('pylon_console_pedestal', makeRoundedBox(0.46 * S, 0.44 * S, 0.34 * S, 0.03 * S, 2, 2.5), matFrame);
    consolePed.position.set(consoleX, L.plinthH + 0.21 * S, consoleZ);
    consolePed.rotation.y = 0.42;
    plinthGroup.add(consolePed);

    const consoleHead = markNamedPart(makeMesh(
        'pylon_telemetry_console',
        makeRecessedPanel(0.42 * S, 0.30 * S, 0.16 * S, 0.035 * S, 0.045 * S, 0.012 * S),
        matArmor
    ));
    consoleHead.position.set(consoleX, L.plinthH + 0.50 * S, consoleZ);
    consoleHead.rotation.set(-0.24, 0.42, 0);
    plinthGroup.add(consoleHead);

    const matScreen = makeCanvasDecal('mat_pylon_screen', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#0E1520', primaryColor: glowHex, accentColor: pal.trim });
        ctx2d.fillStyle = '#E8F6FF';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PWR 98%', w * 0.5, h * 0.44, w * 0.82);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.14, h * 0.58, w * 0.72, h * 0.16);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('pylon_telemetry_screen', consoleHead, matScreen, [0.34 * S, 0.22 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.0045 * S, parent: plinthGroup
    });

    const capX = 1.12 * S;
    const capZ = 0.34 * S;
    const capTankGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.08 * S], [0.18 * S, 0.52 * S], [0.12 * S, 0.62 * S], [0, 0.64 * S]
    ], 12);
    const capTank = markNamedPart(makeMesh('pylon_capacitor_tank', capTankGeo, matArmor));
    capTank.position.set(capX, L.plinthH - 0.01 * S, capZ);
    plinthGroup.add(capTank);
    const capPipeGeo = makeTaperedTube([
        [capX, L.plinthH + 0.24 * S, capZ],
        [0.84 * S, L.plinthH + 0.30 * S, 0.18 * S],
        [L.rPedestal * 0.82, pedY0 + 0.16 * S, 0.08 * S]
    ], 0.042 * S, 8, 8);
    plinthGroup.add(makeMesh('pylon_capacitor_pipe', capPipeGeo, matTrim));
    capPipeGeo.dispose();

    // Rear-Left: Cooling Heat-Sink Manifold (Back-3/4 & Top-Down Detail)
    const rearX = -0.84 * S;
    const rearZ = -0.82 * S;
    const rearBox = markNamedPart(makeMesh('pylon_cooling_manifold', makeRoundedBox(0.52 * S, 0.46 * S, 0.38 * S, 0.035 * S, 2, 2.5), matFrame));
    rearBox.position.set(rearX, L.plinthH + 0.22 * S, rearZ);
    rearBox.rotation.y = Math.PI * 0.25;
    plinthGroup.add(rearBox);

    const heatFinGeo = makeRoundedBox(0.56 * S, 0.036 * S, 0.42 * S, 0.01 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const hf = makeMesh(`pylon_heatsink_fin_${f + 1}`, heatFinGeo, matTrim);
        hf.position.set(rearX, L.plinthH + 0.14 * S + f * 0.11 * S, rearZ);
        hf.rotation.y = Math.PI * 0.25;
        plinthGroup.add(hf);
    }
    heatFinGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.rPlinth * 0.88, L.plinthH + 0.26 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPlinth * 0.88, L.plinthH + 0.26 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinthGroup, { name: 'col_pylon_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_pylon_spire', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}