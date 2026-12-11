// Asset: alien_floating_boulder | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: rotary_mechanism | Pivot: bottom-center
// Blueprint: Crater emitter plinth + porous implicit levitating boulder + spinning energy core + orbiting shards.

export const meta = {
    id: 'alien_floating_boulder',
    name: 'Alien Floating Boulder',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['levitating_landmark', 'bioluminescent_core', 'orbiting_shards', 'equippable_sockets'],
    sceneTags: ['alien', 'exoplanet', 'boulder', 'floating_rock', 'crystal', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'xenon_basalt', options: ['xenon_basalt', 'crimson_nebula', 'verdant_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boulderRadius: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.15 },
        hoverHeight: { type: 'number', group: 'proportion', default: 0.62, min: 0.42, max: 0.86, step: 0.11 },
        hasOrbitingShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Xenon Basalt Monolith', values: { colorway: 'xenon_basalt', accentColor: '', boulderRadius: 1.05, hoverHeight: 0.62, hasOrbitingShards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Spore Driftrock', values: { colorway: 'verdant_spore', accentColor: '', boulderRadius: 0.85, hoverHeight: 0.42, hasOrbitingShards: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Titan Boulder', values: { colorway: 'crimson_nebula', accentColor: '', boulderRadius: 1.30, hoverHeight: 0.86, hasOrbitingShards: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Surge', values: { colorway: 'xenon_basalt', accentColor: '#00E5FF', boulderRadius: 1.10, hoverHeight: 0.72, hasOrbitingShards: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Nebula Boulder', values: { colorway: 'crimson_nebula', accentColor: '#FF3B6B', boulderRadius: 1.20, hoverHeight: 0.52, hasOrbitingShards: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alien_bioluminescent_tree', 'alien_crystal_spire', 'alien_research_pod', 'alien_spore_vent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeVfxAlphaGradient, makeFoliageAlphaTexture, makeGroundFoliageClump,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['xenon_basalt', 'crimson_nebula', 'verdant_spore'], 'xenon_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boulderRadius = clamp(options.boulderRadius, 0.85, 1.30, 1.05);
    const hoverHeight = clamp(options.hoverHeight, 0.42, 0.86, 0.62);
    const hasOrbitingShards = options.hasOrbitingShards !== undefined ? Boolean(options.hasOrbitingShards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boulderRadius, hoverHeight, hasOrbitingShards, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        xenon_basalt: { rock: '#4A5066', soil: '#363A4C', moss: '#3E8E88', alloy: '#5C667A', crystal: '#38D9F5', glow: '#00E5FF' },
        crimson_nebula: { rock: '#5A404B', soil: '#422E38', moss: '#9E4B64', alloy: '#645A68', crystal: '#FF5C8A', glow: '#FF3B6B' },
        verdant_spore: { rock: '#495854', soil: '#35423E', moss: '#58A85A', alloy: '#5A6862', crystal: '#6EF28C', glow: '#38F278' }
    };
    const pal = PALETTES[colorway] || PALETTES.xenon_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBoulderVal = boulderRadius * S;
    const plinthHVal = 0.28 * S;
    const hoverGapVal = hoverHeight * S;
    const floatCenterYVal = plinthHVal + hoverGapVal + rBoulderVal * 0.74;

    const L = strictLayout({
        S,
        rBoulder: rBoulderVal,
        rPlinth: Math.max(1.22 * S, rBoulderVal * 1.16),
        rCrater: Math.max(0.56 * S, rBoulderVal * 0.52),
        plinthH: plinthHVal,
        hoverGap: hoverGapVal,
        floatCenterY: floatCenterYVal,
        rCore: 0.20 * S,
        rOrbit: rBoulderVal * 1.38,
        hasOrbitingShards
    });

    const matRock = makeMat('mat_boulder_stone', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.03,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'cool', aoBottom: 0.56, aoTop: 1.05
    });
    const matSoil = makeMat('mat_crater_soil', 'primary_surface', {
        color: pal.soil, roughness: 0.91, metalness: 0.02, microKind: 'stone',
        aoMode: 'cool', aoBottom: 0.52, aoTop: 1.02
    });
    const matMoss = makeMat('mat_alien_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.80, metalness: 0.02, aoMode: 'warm', aoBottom: 0.62, aoTop: 1.06
    });
    const matAlloy = makeMat('mat_alien_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matCrystal = makeMat('mat_crystal_trim', 'secondary_trim', {
        color: pal.crystal, roughness: 0.14, metalness: 0.22, hdrClearcoat: 0.8,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const matCore = makeMat('mat_energy_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCoreGlass = makeMat('mat_core_lens', 'glass_clear', {
        color: '#BCEEFF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const gravTex = makeVfxAlphaGradient('arcane_glyph_band', {
        size: 256, wrap: 'repeat', colorRamp: [glowHex, '#FFFFFF', glowHex, '#204060']
    });
    const matGravArc = makeMat('mat_grav_arc', 'emissive_core', {
        color: glowHex, map: gravTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const floraTex = makeFoliageAlphaTexture('fern_frond', { size: 256, baseColor: pal.soil, tipColor: pal.moss });
    const matFlora = makeMat('mat_alien_flora', 'primary_surface', {
        color: pal.moss, map: floraTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.02, aoBottom: 0.48
    });
    const glyphMat = makeCanvasDecal('mat_alien_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: '#222634', primaryColor: glowHex, accentColor: '#FFFFFF'
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('EXO-09', w * 0.5, h * 0.86, w * 0.78);
    }, {
        width: 512, height: 512, roughness: 0.32, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 0.92, nightUseAccent: true
    });

    registerMaterialEffect(matCore, { pulseHz: 0.75, pulseAmpRange: [0.7, 1.35] });
    registerMaterialEffect(matGravArc, { scrollUV: [0.22, 0] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.xenon_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boulder_stone) matByName.mat_boulder_stone.color.set(p.rock);
        if (matByName.mat_crater_soil) matByName.mat_crater_soil.color.set(p.soil);
        if (matByName.mat_alien_moss) matByName.mat_alien_moss.color.set(p.moss);
        if (matByName.mat_alien_flora) matByName.mat_alien_flora.color.set(p.moss);
        if (matByName.mat_alien_alloy) matByName.mat_alien_alloy.color.set(p.alloy);
        if (matByName.mat_crystal_trim) {
            matByName.mat_crystal_trim.color.set(p.crystal);
            setDayEmissive(matByName.mat_crystal_trim, g, 0.20);
            setNightEmissive(matByName.mat_crystal_trim, g, 0.95);
        }
        if (matByName.mat_energy_core) {
            matByName.mat_energy_core.color.set(g);
            setDayEmissive(matByName.mat_energy_core, g, 0.36);
            setNightEmissive(matByName.mat_energy_core, g, 1.55);
        }
        if (matByName.mat_grav_arc) {
            matByName.mat_grav_arc.color.set(g);
            setDayEmissive(matByName.mat_grav_arc, g, 0.28);
            setNightEmissive(matByName.mat_grav_arc, g, 1.25);
        }
    });

    // ---- 1. Grounded Crater Emitter Plinth ----
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.22],
        [L.rPlinth * 0.94, L.plinthH * 0.72],
        [L.rPlinth * 0.78, L.plinthH],
        [L.rCrater * 1.12, L.plinthH * 0.96],
        [L.rCrater * 0.92, L.plinthH * 0.54],
        [0, L.plinthH * 0.50]
    ];
    const craterPlinth = markNamedPart(makeMesh(
        'crater_plinth_mound',
        bakeConvexEdgeHighlight(makeLatheProfile(plinthProfile, lodSeg(22, 14), null, 34), 0.10),
        matSoil
    ));
    animGroup.add(craterPlinth);

    const emitterWellProfile = [
        [0, 0],
        [L.rCrater * 0.84, 0],
        [L.rCrater * 0.88, 0.05 * S],
        [L.rCrater * 0.64, 0.07 * S],
        [0, 0.05 * S]
    ];
    const emitterWell = markNamedPart(makeMesh(
        'crater_emitter_well',
        makeLatheProfile(emitterWellProfile, lodSeg(18, 12)),
        matCore,
        false
    ));
    emitterWell.position.set(0, L.plinthH * 0.46, 0);
    animGroup.add(emitterWell);

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [0, L.plinthH * 0.62, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const ringPts = [];
    const ringSegs = 20;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        ringPts.push([Math.cos(a) * L.rCrater * 0.96, 0, Math.sin(a) * L.rCrater * 0.96]);
    }
    const emitterRing = markNamedPart(makeMesh(
        'emitter_rotor_ring',
        bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.042 * S, { closed: true, tubularSeg: lodSeg(24, 16), radialSeg: 8, profile: 'rect' }), 0.12),
        matAlloy
    ));
    rotorPivot.add(emitterRing);

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.07 * S, 0.15 * S, 0.018 * S, 1, 2.4));
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const lug = makeMesh(`emitter_rotor_lug_${i + 1}`, lugGeo, matAlloy);
        lug.position.set(Math.cos(a) * L.rCrater * 0.96, 0.015 * S, Math.sin(a) * L.rCrater * 0.96);
        lug.rotation.y = -a + Math.PI * 0.5;
        rotorPivot.add(lug);
    }
    lugGeo.dispose();

    // 3 inward-angled alien containment pylons embedded in plinth rim
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.18 * S, 0.025 * S, 2, 2.4, 0.72));
    const pylonCapGeo = makeRoundedBox(0.08 * S, 0.06 * S, 0.09 * S, 0.014 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.35;
        const rPylon = L.rPlinth * 0.72;
        const px = Math.cos(a) * rPylon;
        const pz = Math.sin(a) * rPylon;
        const pylon = markNamedPart(makeMesh(`crater_pylon_${i + 1}`, pylonGeo, matAlloy));
        pylon.position.set(px, L.plinthH * 0.88 + 0.10 * S, pz);
        pylon.rotation.set(0, -a + Math.PI * 0.5, 0);
        pylon.rotateX(0.24);
        const cap = makeMesh(`crater_pylon_tip_${i + 1}`, pylonCapGeo, matCrystal, false);
        cap.position.set(px * 0.92, L.plinthH * 0.88 + 0.27 * S, pz * 0.92);
        cap.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(pylon, cap);
    }
    pylonGeo.dispose();
    pylonCapGeo.dispose();

    // 5 chiseled rim rocks seated strictly inside plinth footprint (y >= 0.03 * S)
    const rimAngles = [0.15, 1.38, 2.55, 3.92, 5.18];
    const rimRadii = [0.22, 0.17, 0.25, 0.19, 0.16];
    for (let i = 0; i < rimAngles.length; i++) {
        const a = rimAngles[i];
        const rRock = rimRadii[i] * S;
        const dist = L.rPlinth * 0.78 - rRock * 0.35;
        const rGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(rRock, {
                wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.3,
                scaleX: 1.2, scaleY: 0.76, scaleZ: 1.05, seed: 101 + i * 17
            })),
            0.12
        );
        const rMesh = makeMesh(`crater_rim_rock_${i + 1}`, rGeo, matRock);
        rMesh.position.set(Math.cos(a) * dist, Math.max(0.06 * S, L.plinthH * 0.76 + rRock * 0.22), Math.sin(a) * dist);
        rMesh.rotation.set((rand() - 0.5) * 0.14, a + rand() * 0.6, (rand() - 0.5) * 0.14);
        animGroup.add(rMesh);
    }

    // Bioluminescent alien mushrooms + ground flora tufts on plinth
    const stemGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.026 * S, 0.12 * S], [0.034 * S, 0.20 * S], [0, 0.20 * S]], 10);
    const capGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.22, scaleY: 0.62, scaleZ: 1.18, seed: 77 });
    for (const [mi, ma, mr, ms] of [[1, 0.82, L.rPlinth * 0.68, 1.0], [2, 0.98, L.rPlinth * 0.74, 0.72]]) {
        const mx = Math.cos(ma) * mr;
        const mz = Math.sin(ma) * mr;
        const stem = makeMesh(`alien_shroom_stem_${mi}`, stemGeo, matMoss);
        stem.position.set(mx, L.plinthH * 0.74, mz);
        stem.scale.setScalar(ms);
        const cap = makeMesh(`alien_shroom_cap_${mi}`, capGeo, matCrystal);
        cap.position.set(mx, L.plinthH * 0.74 + 0.19 * S * ms, mz);
        cap.scale.setScalar(ms);
        animGroup.add(stem, cap);
    }
    stemGeo.dispose();
    capGeo.dispose();

    for (const [fi, fa] of [[1, 2.02], [2, 4.58]]) {
        const tuft = makeGroundFoliageClump(`alien_flora_tuft_${fi}`, matFlora, {
            blades: 7, width: 0.22 * S, height: 0.24 * S, tiltDeg: 26
        });
        tuft.position.set(Math.cos(fa) * L.rPlinth * 0.66, L.plinthH * 0.76, Math.sin(fa) * L.rPlinth * 0.66);
        animGroup.add(tuft);
    }

    // ---- 2. Levitating Hero Boulder Hierarchy (float_pivot -> core_pivot, ring_outer_pivot) ----
    const floatPivot = mountPivotAtLocal('float_pivot', animGroup, [0, L.floatCenterY, 0], {
        role: 'levitation_bob',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.06 * S, bobHz: 0.55 }
    });

    const rB = L.rBoulder;
    const boulderImplicit = makeImplicitBlob([
        { op: 'add', pos: [0, 0.08 * rB, 0], rx: rB * 0.94, ry: rB * 0.74, rz: rB * 0.88 },
        { op: 'add', pos: [0.34 * rB, 0.22 * rB, -0.14 * rB], rx: rB * 0.56, ry: rB * 0.46, rz: rB * 0.52 },
        { op: 'add', pos: [-0.36 * rB, 0.14 * rB, 0.20 * rB], rx: rB * 0.54, ry: rB * 0.44, rz: rB * 0.50 },
        { op: 'add', pos: [0.04 * rB, -0.34 * rB, 0.02 * rB], rx: rB * 0.58, ry: rB * 0.52, rz: rB * 0.54 },
        { op: 'sub', pos: [0.58 * rB, -0.05 * rB, 0.56 * rB], r: rB * 0.34, blend: 0.14 },
        { op: 'sub', pos: [-0.62 * rB, -0.10 * rB, -0.48 * rB], r: rB * 0.32, blend: 0.14 },
        { op: 'sub', pos: [0, -0.76 * rB, 0], r: rB * 0.30, blend: 0.12 }
    ], { resolution: 24, blend: 0.24, noiseAmp: 0.042 * rB, noiseFreq: 2.1, creaseAO: 0.32, seed: 42 });

    const boulderMass = markNamedPart(makeMesh(
        'boulder_monolith_mass',
        bakeConvexEdgeHighlight(makeFaceted(boulderImplicit), 0.14),
        matRock
    ));
    boulderMass.userData.allowFloat = true;
    floatPivot.add(boulderMass);

    // Underside tapered rock stalactite collar framing the energy core
    const underSpireProfile = [
        [0, -0.42 * rB],
        [0.14 * rB, -0.26 * rB],
        [0.34 * rB, -0.04 * rB],
        [0.44 * rB, 0.16 * rB],
        [0, 0.16 * rB]
    ];
    const underSpire = markNamedPart(makeMesh(
        'boulder_under_spire',
        bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(underSpireProfile, 7)), 0.12),
        matRock
    ));
    underSpire.position.set(0, -0.42 * rB, 0);
    underSpire.userData.allowFloat = true;
    floatPivot.add(underSpire);

    // Crown alien lichen moss cushion + hero asymmetric tilted stone spire (back-right +X/-Z)
    const crownMoss = markNamedPart(makeMesh(
        'boulder_crown_moss',
        makeSmoothBlob(rB * 0.48, { wSeg: 12, hSeg: 9, amp: 0.12, scaleX: 1.24, scaleY: 0.36, scaleZ: 1.12, seed: 55 }),
        matMoss
    ));
    crownMoss.position.set(-0.08 * rB, 0.68 * rB, 0.04 * rB);
    crownMoss.userData.allowFloat = true;
    floatPivot.add(crownMoss);

    const asymSpireProfile = [
        [0, 0],
        [0.24 * rB, 0],
        [0.20 * rB, 0.28 * rB],
        [0.11 * rB, 0.56 * rB],
        [0, 0.68 * rB]
    ];
    const asymSpire = markNamedPart(makeMesh(
        'boulder_asymmetric_spire',
        bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(asymSpireProfile, 6)), 0.14),
        matRock
    ));
    asymSpire.position.set(0.32 * rB, 0.48 * rB, -0.22 * rB);
    asymSpire.rotation.set(-0.18, 0.42, -0.24);
    asymSpire.userData.allowFloat = true;
    floatPivot.add(asymSpire);

    // 5 embedded glowing crystal clusters around 360 deg (front, back, sides, crown)
    const crystalProfile = [
        [0, 0],
        [0.095 * S, 0],
        [0.105 * S, 0.24 * S],
        [0.068 * S, 0.44 * S],
        [0, 0.54 * S]
    ];
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crystalProfile, 6)), 0.16);
    const crystalSpecs = [
        [1, [0.56 * rB, 0.16 * rB, 0.40 * rB], [0.58, 0.45, -0.62], 1.05],
        [2, [-0.62 * rB, 0.24 * rB, 0.26 * rB], [0.36, -0.42, 0.72], 0.92],
        [3, [0.22 * rB, 0.54 * rB, -0.34 * rB], [-0.46, 0.25, -0.28], 1.15],
        [4, [-0.48 * rB, -0.06 * rB, -0.54 * rB], [-0.72, -0.30, 0.55], 0.88],
        [5, [0.46 * rB, -0.18 * rB, -0.44 * rB], [-0.64, 0.35, -0.58], 0.78]
    ];
    for (const [ci, pos, rot, sc] of crystalSpecs) {
        const cMesh = makeMesh(`boulder_crystal_${ci}`, crystalGeo, matCrystal);
        cMesh.position.set(pos[0], pos[1], pos[2]);
        cMesh.rotation.set(rot[0], rot[1], rot[2]);
        cMesh.scale.setScalar(sc);
        cMesh.userData.allowFloat = true;
        floatPivot.add(cMesh);
    }
    crystalGeo.dispose();

    // Recessed ancient alien glyph tablet proud on front flank + 512px decal
    const glyphTablet = markNamedPart(makeMesh(
        'boulder_glyph_tablet',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.46 * S, 0.12 * S, 0.055 * S, 0.045 * S, 0.015 * S), 0.10),
        matAlloy
    ));
    glyphTablet.position.set(-0.08 * rB, 0.08 * rB, rB * 0.86);
    glyphTablet.rotation.set(-0.08, -0.10, 0.03);
    glyphTablet.userData.allowFloat = true;
    floatPivot.add(glyphTablet);

    const glyphDecal = mountSurfaceDecal('boulder_glyph_decal', glyphTablet, glyphMat, [0.32 * S, 0.32 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.006 * S, parent: floatPivot
    });
    if (glyphDecal) glyphDecal.userData.allowFloat = true;

    // 3 hanging alien mineral root tendrils under the boulder
    const tendrilAngles = [0.55, 2.65, 4.75];
    for (let i = 0; i < tendrilAngles.length; i++) {
        const a = tendrilAngles[i];
        const rx = Math.cos(a) * rB * 0.42;
        const rz = Math.sin(a) * rB * 0.42;
        const tLen = (0.34 + i * 0.06) * S;
        const tPts = [
            [rx, -0.28 * rB, rz],
            [rx * 1.12, -0.28 * rB - tLen * 0.45, rz * 1.12],
            [rx * 0.94, -0.28 * rB - tLen, rz * 0.94]
        ];
        const tMesh = makeMesh(
            `boulder_tendril_${i + 1}`,
            makeTaperedTube(tPts, [0.052 * S, 0.030 * S, 0.010 * S], { tubularSeg: 10, radialSeg: 7 }),
            matMoss
        );
        tMesh.userData.allowFloat = true;
        floatPivot.add(tMesh);
    }

    // ---- 3. Spinning Anti-Gravity Core (core_pivot under float_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', floatPivot, [0, -0.78 * rB, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    });

    const corePrismProfile = [
        [0, -L.rCore * 1.35],
        [L.rCore * 0.82, 0],
        [0, L.rCore * 1.35]
    ];
    const corePrism = markNamedPart(makeMesh(
        'energy_core_prism',
        makeFaceted(makeLatheProfile(corePrismProfile, 6)),
        matCore,
        false
    ));
    corePrism.userData.allowFloat = true;
    corePivot.add(corePrism);

    const coreLens = makeMesh(
        'energy_core_lens',
        makeLatheProfile([[0, -L.rCore * 1.48], [L.rCore * 0.96, 0], [0, L.rCore * 1.48]], 12),
        matCoreGlass,
        false
    );
    coreLens.userData.allowFloat = true;
    corePivot.add(coreLens);

    const gimbalPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        gimbalPts.push([Math.cos(a) * L.rCore * 1.24, Math.sin(a) * L.rCore * 0.34, Math.sin(a) * L.rCore * 1.24]);
    }
    const coreGimbal = markNamedPart(makeMesh(
        'energy_core_gimbal',
        bakeConvexEdgeHighlight(makeTaperedTube(gimbalPts, 0.024 * S, { closed: true, tubularSeg: 20, radialSeg: 6 }), 0.12),
        matAlloy
    ));
    coreGimbal.userData.allowFloat = true;
    corePivot.add(coreGimbal);

    // ---- 4. Orbiting Shards & Gravity Halo (ring_outer_pivot under float_pivot) ----
    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, -0.04 * rB, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y' }
    });

    if (L.hasOrbitingShards) {
        const shardCrystalGeo = makeFaceted(makeLatheProfile([[0, 0], [0.042 * S, 0], [0.048 * S, 0.10 * S], [0, 0.22 * S]], 5));
        const shardConfigs = [
            [1, 0.35, 0.18 * S, 0.18 * S, 1.0],
            [2, 1.92, -0.14 * S, 0.15 * S, 1.08],
            [3, 3.48, 0.24 * S, 0.19 * S, 0.96],
            [4, 5.05, -0.20 * S, 0.14 * S, 1.04]
        ];
        for (const [si, sa, sy, sr, rMul] of shardConfigs) {
            const dist = L.rOrbit * rMul;
            const sx = Math.cos(sa) * dist;
            const sz = Math.sin(sa) * dist;
            const sGeo = bakeConvexEdgeHighlight(
                makeFaceted(makeSmoothBlob(sr, {
                    wSeg: 8, hSeg: 6, amp: 0.22, freq: 2.5,
                    scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 200 + si * 23
                })),
                0.12
            );
            const sMesh = markNamedPart(makeMesh(`orbit_shard_${si}`, sGeo, matRock));
            sMesh.position.set(sx, sy, sz);
            sMesh.rotation.set(0.25 * si, sa, -0.18 * si);
            sMesh.userData.allowFloat = true;
            ringOuterPivot.add(sMesh);

            const scMesh = makeMesh(`orbit_shard_crystal_${si}`, shardCrystalGeo, matCrystal, false);
            scMesh.position.set(sx, sy + sr * 0.45, sz);
            scMesh.rotation.set(0.22, sa, -0.32);
            scMesh.userData.allowFloat = true;
            ringOuterPivot.add(scMesh);
        }
        shardCrystalGeo.dispose();

        // 3 segmented gravity ribbon arcs orbiting between boulder and shards
        for (let ai = 0; ai < 3; ai++) {
            const startAng = (ai / 3) * Math.PI * 2 + 0.20;
            const arcPts = [];
            for (let k = 0; k <= 10; k++) {
                const t = k / 10;
                const a = startAng + t * (Math.PI * 0.44);
                const rArc = L.rBoulder * 1.24;
                arcPts.push([Math.cos(a) * rArc, Math.sin(t * Math.PI) * 0.10 * S - 0.08 * S, Math.sin(a) * rArc]);
            }
            const arcGeo = makeTaperedTube(arcPts, [0.008 * S, 0.022 * S, 0.008 * S], {
                profile: 'ribbon', aspect: 2.2, normalHint: [0, 1, 0], tubularSeg: 12, radialSeg: 4, vfxFadeEnds: true
            });
            const arcMesh = makeMesh(`grav_energy_arc_${ai + 1}`, arcGeo, matGravArc, false);
            arcMesh.userData.allowFloat = true;
            ringOuterPivot.add(arcMesh);
        }
    }

    // ---- 5. Standard Sockets & Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.45, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('vfx_origin', animGroup, [0, L.plinthH * 0.65, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('roof_mount', floatPivot, [-0.08 * rB, 0.84 * rB, 0.04 * rB], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(craterPlinth, { name: 'col_crater_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(boulderMass, { name: 'col_floating_boulder', type: 'sphere', parentNode: floatPivot, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}