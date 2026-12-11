// Asset: nexus_crystal_core | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Gyroscopic sci-fi nexus crystal reactor with counter-rotating rings, pylons, and telemetry console.

export const meta = {
    id: 'nexus_crystal_core',
    name: 'Nexus Crystal Core',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'energy_core', 'pipe_ports'],
    sceneTags: ['nexus', 'crystal', 'core', 'reactor', 'space', 'machinery', 'energy', 'sci-fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aether_cyan', options: ['aether_cyan', 'solar_amber', 'void_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasOuterRing: { type: 'boolean', group: 'structure', default: true },
        hasCrownCollector: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aether Cyan Nexus',
            values: { colorway: 'aether_cyan', accentColor: '', pylonCount: 4, hasOuterRing: true, hasCrownCollector: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tri-Pylon Core',
            values: { colorway: 'solar_amber', accentColor: '', pylonCount: 3, hasOuterRing: false, hasCrownCollector: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Hex-Pylon Array',
            values: { colorway: 'void_magenta', accentColor: '', pylonCount: 6, hasOuterRing: true, hasCrownCollector: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Overdrive Core',
            values: { colorway: 'aether_cyan', accentColor: '#00E5FF', pylonCount: 4, hasOuterRing: true, hasCrownCollector: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Penta-Crown Array',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', pylonCount: 5, hasOuterRing: false, hasCrownCollector: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['plasma_conduit_relay', 'orbital_shield_pylon', 'quantum_capacitor_bank', 'starport_power_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aether_cyan', 'solar_amber', 'void_magenta'], 'aether_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasOuterRing = options.hasOuterRing !== undefined ? Boolean(options.hasOuterRing) : true;
    const hasCrownCollector = options.hasCrownCollector !== undefined ? Boolean(options.hasCrownCollector) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pylonCount, hasOuterRing, hasCrownCollector, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aether_cyan: {
            base: '#2B313B',
            housing: '#4A5568',
            trim: '#323A46',
            metal: '#C5D1DE',
            ringInner: '#D4A24C',
            ringOuter: '#B8C4D0',
            glow: '#00E5FF',
            glass: '#8FD3F4'
        },
        solar_amber: {
            base: '#2D2A2E',
            housing: '#524B47',
            trim: '#38343A',
            metal: '#D4A24C',
            ringInner: '#E2B86B',
            ringOuter: '#B8C4D0',
            glow: '#FF9E2C',
            glass: '#FFE0A3'
        },
        void_magenta: {
            base: '#242230',
            housing: '#443E5C',
            trim: '#2D2940',
            metal: '#B8C4D0',
            ringInner: '#D4A24C',
            ringOuter: '#9AA8BA',
            glow: '#FF3B6B',
            glass: '#F4A3C8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aether_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pylonCount,
        hasOuterRing,
        hasCrownCollector,
        rPlinthBot: 1.08 * S,
        rPlinthTop: 0.98 * S,
        plinthH: 0.20 * S,
        stepH: 0.12 * S,
        rStep: 0.72 * S,
        deckY: 0.32 * S,
        coreY: 1.24 * S,
        rCore: 0.22 * S,
        coreHalfH: 0.36 * S,
        rInnerRing: 0.48 * S,
        rInnerTube: 0.030 * S,
        rOuterRing: 0.65 * S,
        rOuterTube: 0.036 * S,
        rPylon: 0.90 * S,
        pylonH: 1.48 * S,
        crownY: 2.08 * S,
        rCrown: 0.34 * S,
        portX: 1.04 * S,
        portY: 0.14 * S
    });

    const matBase = makeMat('mat_nexus_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_nexus_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_nexus_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.40,
        metalness: 0.50,
        hdrMetalness: 0.84
    });
    const matMetal = makeMat('mat_nexus_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matRingInner = makeMat('mat_nexus_ring_inner', 'metal_hardware', {
        color: pal.ringInner,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matRingOuter = makeMat('mat_nexus_ring_outer', 'metal_hardware', {
        color: pal.ringOuter,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matCrystal = makeMat('mat_nexus_crystal', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.16,
        aoAxis: 'radial_y',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });
    const matNodeGlow = makeMat('mat_nexus_node_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_nexus_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.44,
        depthWrite: false,
        side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aether_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nexus_base) matByName.mat_nexus_base.color.set(p.base);
        if (matByName.mat_nexus_housing) matByName.mat_nexus_housing.color.set(p.housing);
        if (matByName.mat_nexus_trim) matByName.mat_nexus_trim.color.set(p.trim);
        if (matByName.mat_nexus_metal) matByName.mat_nexus_metal.color.set(p.metal);
        if (matByName.mat_nexus_ring_inner) matByName.mat_nexus_ring_inner.color.set(p.ringInner);
        if (matByName.mat_nexus_ring_outer) matByName.mat_nexus_ring_outer.color.set(p.ringOuter);
        if (matByName.mat_nexus_glass) matByName.mat_nexus_glass.color.set(p.glass);
        if (matByName.mat_nexus_crystal) {
            matByName.mat_nexus_crystal.color.set(g);
            setDayEmissive(matByName.mat_nexus_crystal, g, 0.42);
            setNightEmissive(matByName.mat_nexus_crystal, g, 1.60);
        }
        if (matByName.mat_nexus_node_glow) {
            matByName.mat_nexus_node_glow.color.set(g);
            setDayEmissive(matByName.mat_nexus_node_glow, g, 0.30);
            setNightEmissive(matByName.mat_nexus_node_glow, g, 1.45);
        }
    });

    // ---- 1. Primary Plinth & Emitter Well ----
    const plinthGroup = makeGroup('nexus_plinth_group');
    animGroup.add(plinthGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthH * 0.55],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('nexus_plinth_tier', plinthGeo, matBase));
    plinthGroup.add(plinthMesh);
    plinthGeo.dispose();

    const stepGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [L.rStep, L.plinthH - 0.015 * S],
        [L.rStep, L.plinthH + L.stepH * 0.65],
        [L.rStep * 0.88, L.deckY],
        [0, L.deckY]
    ], 8));
    const stepMesh = markNamedPart(makeMesh('nexus_upper_deck', stepGeo, matHousing));
    plinthGroup.add(stepMesh);
    stepGeo.dispose();

    const wellCollarGeo = makeLatheProfile([
        [0, L.deckY - 0.015 * S],
        [0.42 * S, L.deckY - 0.015 * S],
        [0.42 * S, L.deckY + 0.055 * S],
        [0.34 * S, L.deckY + 0.085 * S],
        [0.24 * S, L.deckY + 0.085 * S],
        [0.20 * S, L.deckY + 0.020 * S],
        [0, L.deckY + 0.020 * S]
    ], lodSeg(16, 12));
    const wellCollar = markNamedPart(makeMesh('nexus_emitter_well', wellCollarGeo, matTrim));
    plinthGroup.add(wellCollar);
    wellCollarGeo.dispose();

    const wellEmitterGeo = makeLatheProfile([
        [0, L.deckY + 0.015 * S],
        [0.21 * S, L.deckY + 0.015 * S],
        [0.19 * S, L.deckY + 0.055 * S],
        [0, L.deckY + 0.055 * S]
    ], lodSeg(14, 10));
    plinthGroup.add(makeMesh('nexus_well_core_disc', wellEmitterGeo, matNodeGlow, false));
    wellEmitterGeo.dispose();

    const wellLensGeo = makeLatheProfile([
        [0, L.deckY + 0.050 * S],
        [0.25 * S, L.deckY + 0.050 * S],
        [0.22 * S, L.deckY + 0.092 * S],
        [0, L.deckY + 0.105 * S]
    ], lodSeg(16, 12));
    plinthGroup.add(makeMesh('nexus_well_lens', wellLensGeo, matGlass, false));
    wellLensGeo.dispose();

    const boltGeo = makeRoundedBox(0.060 * S, 0.038 * S, 0.060 * S, 0.010 * S, 1, 2.5);
    for (let b = 0; b < 8; b++) {
        const ang = (b / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`nexus_plinth_bolt_${b + 1}`, boltGeo, matMetal);
        bolt.position.set(Math.cos(ang) * (L.rPlinthTop * 0.90), L.plinthH + 0.012 * S, Math.sin(ang) * (L.rPlinthTop * 0.90));
        bolt.rotation.y = -ang;
        plinthGroup.add(bolt);
    }
    boltGeo.dispose();

    // ---- 2. Flanged Side Pipe Ports (port_a / port_b) ----
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.045 * S],
        [0.115 * S, 0.045 * S],
        [0.115 * S, 0.22 * S],
        [0.155 * S, 0.22 * S],
        [0.155 * S, 0.26 * S],
        [0, 0.26 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`nexus_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.portX - 0.26 * S), L.portY, 0);
        plinthGroup.add(portMesh);

        const collarRing = new THREE.TorusGeometry(0.128 * S, 0.018 * S, 8, lodSeg(14, 10));
        collarRing.rotateY(Math.PI * 0.5);
        const collarMesh = makeMesh(`nexus_port_collar_${sgn > 0 ? 'l' : 'r'}`, collarRing, matMetal);
        collarMesh.position.set(sgn * (L.portX - 0.14 * S), L.portY, 0);
        plinthGroup.add(collarMesh);
        collarRing.dispose();
    }
    flangeGeo.dispose();

    // ---- 3. Perimeter Containment Pylons & Optional Crown Collector ----
    const pylonButtressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.28 * S, 0.025 * S, 2, 2.4, 0.82));
    const pylonCapGeo = makeRoundedBox(0.15 * S, 0.14 * S, 0.20 * S, 0.022 * S, 2, 2.5);
    const pylonTipGeo = makeLatheProfile([
        [0, 0],
        [0.045 * S, 0],
        [0.052 * S, 0.04 * S],
        [0.024 * S, 0.11 * S],
        [0, 0.12 * S]
    ], 8);
    const conduitGeo = makeRoundedBox(0.10 * S, 0.055 * S, 0.36 * S, 0.012 * S, 1, 2.4);

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI / 4;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const pylonHolder = makeGroup(`nexus_pylon_unit_${i + 1}`);
        pylonHolder.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pylonHolder);

        const conduit = makeMesh(`nexus_floor_conduit_${i + 1}`, conduitGeo, matTrim);
        conduit.position.set(0, L.deckY + 0.010 * S, L.rStep * 0.78);
        pylonHolder.add(conduit);

        const buttress = makeMesh(`nexus_pylon_buttress_${i + 1}`, pylonButtressGeo, matTrim);
        buttress.position.set(0, L.plinthH + 0.15 * S, L.rPylon);
        pylonHolder.add(buttress);

        const spinePts = [
            [0, L.plinthH + 0.10 * S, L.rPylon + 0.04 * S],
            [0, L.coreY - 0.30 * S, L.rPylon + 0.06 * S],
            [0, L.coreY + 0.18 * S, L.rPylon - 0.02 * S],
            [0, L.plinthH + L.pylonH, L.rPylon - 0.10 * S]
        ];
        const spineGeo = makeTaperedTube(spinePts, [0.10 * S, 0.088 * S, 0.072 * S, 0.056 * S], lodSeg(14, 10), 8, {
            profile: 'rect',
            aspect: 1.25,
            normalHint: [0, 0, 1]
        });
        pylonHolder.add(makeMesh(`nexus_pylon_column_${i + 1}`, spineGeo, matHousing));
        spineGeo.dispose();

        const emitterHead = makeMesh(`nexus_pylon_emitter_${i + 1}`, pylonCapGeo, matMetal);
        emitterHead.position.set(0, L.coreY + 0.04 * S, L.rPylon - 0.07 * S);
        pylonHolder.add(emitterHead);

        const glowTip = makeMesh(`nexus_pylon_tip_${i + 1}`, pylonTipGeo, matNodeGlow, false);
        glowTip.rotation.x = -Math.PI * 0.5;
        glowTip.position.set(0, L.coreY + 0.04 * S, L.rPylon - 0.15 * S);
        pylonHolder.add(glowTip);

        if (L.hasCrownCollector) {
            const archPts = [
                [0, L.plinthH + L.pylonH - 0.05 * S, L.rPylon - 0.09 * S],
                [0, L.crownY - 0.10 * S, L.rPylon * 0.72],
                [0, L.crownY + 0.02 * S, L.rCrown * 0.94]
            ];
            const archGeo = makeTaperedTube(archPts, [0.054 * S, 0.046 * S, 0.040 * S], lodSeg(10, 8), 8, {
                profile: 'rect',
                aspect: 1.1,
                normalHint: [0, 1, 0]
            });
            pylonHolder.add(makeMesh(`nexus_crown_arch_${i + 1}`, archGeo, matTrim));
            archGeo.dispose();
        }

        // Prevent unused warning while keeping explicit radial coordinates clear
        void cosA;
        void sinA;
    }
    pylonButtressGeo.dispose();
    pylonCapGeo.dispose();
    pylonTipGeo.dispose();
    conduitGeo.dispose();

    if (L.hasCrownCollector) {
        const crownRingGeo = new THREE.TorusGeometry(L.rCrown, 0.042 * S, 8, lodSeg(18, 12));
        crownRingGeo.rotateX(Math.PI * 0.5);
        const crownRing = markNamedPart(makeMesh('nexus_crown_ring', crownRingGeo, matMetal));
        crownRing.position.set(0, L.crownY, 0);
        animGroup.add(crownRing);
        crownRingGeo.dispose();

        const crownSpireGeo = makeLatheProfile([
            [0, -0.14 * S],
            [0.045 * S, -0.06 * S],
            [0.14 * S, 0],
            [0.16 * S, 0.06 * S],
            [0.09 * S, 0.14 * S],
            [0.03 * S, 0.24 * S],
            [0, 0.28 * S]
        ], 8);
        const crownSpire = markNamedPart(makeMesh('nexus_crown_collector', crownSpireGeo, matHousing));
        crownSpire.position.set(0, L.crownY, 0);
        animGroup.add(crownSpire);
        crownSpireGeo.dispose();

        const crownLensGeo = new THREE.SphereGeometry(0.065 * S, 10, 8);
        const crownLens = makeMesh('nexus_crown_emitter', crownLensGeo, matNodeGlow, false);
        crownLens.position.set(0, L.crownY - 0.11 * S, 0);
        animGroup.add(crownLens);
        crownLensGeo.dispose();
    }

    // ---- 4. Levitating Nexus Crystal Core (float_pivot -> core_pivot) ----
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_float',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.05 * S, bobHz: 0.65 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rawCrystalGeo = makeLatheProfile([
        [0, -L.coreHalfH],
        [L.rCore * 0.72, -L.coreHalfH * 0.42],
        [L.rCore, -L.coreHalfH * 0.08],
        [L.rCore * 1.04, L.coreHalfH * 0.14],
        [L.rCore * 0.68, L.coreHalfH * 0.56],
        [0, L.coreHalfH]
    ], 6);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystalGeo), 0.22);
    const crystalMesh = markNamedPart(makeMesh('nexus_crystal_heart', crystalGeo, matCrystal, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const coreCapGeo = makeLatheProfile([
        [0, 0],
        [0.09 * S, 0],
        [0.11 * S, 0.05 * S],
        [0.06 * S, 0.10 * S],
        [0, 0.10 * S]
    ], 6);
    for (const sgn of [-1, 1]) {
        const capMesh = makeMesh(`nexus_crystal_cap_${sgn > 0 ? 'top' : 'bot'}`, coreCapGeo, matRingInner);
        capMesh.position.set(0, sgn * (L.coreHalfH * 0.84), 0);
        if (sgn < 0) capMesh.rotation.x = Math.PI;
        capMesh.userData.allowFloat = true;
        corePivot.add(capMesh);
    }
    coreCapGeo.dispose();

    const rawShardGeo = makeLatheProfile([
        [0, -0.095 * S],
        [0.036 * S, -0.02 * S],
        [0.042 * S, 0.03 * S],
        [0, 0.105 * S]
    ], 5);
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(rawShardGeo), 0.18);
    for (let s = 0; s < 3; s++) {
        const sAng = (s / 3) * Math.PI * 2;
        const shard = makeMesh(`nexus_orbit_shard_${s + 1}`, shardGeo, matCrystal, false);
        shard.position.set(Math.cos(sAng) * (L.rCore * 1.48), (s - 1) * 0.06 * S, Math.sin(sAng) * (L.rCore * 1.48));
        shard.rotation.z = 0.18 * (s % 2 === 0 ? 1 : -1);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // ---- 5. Inner Vertical Gimbal Ring (ring_inner_pivot, Z-spin) ----
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerTorusGeo = new THREE.TorusGeometry(L.rInnerRing, L.rInnerTube, 8, lodSeg(24, 16));
    const innerRingMesh = markNamedPart(makeMesh('nexus_inner_gimbal_ring', innerTorusGeo, matRingInner));
    innerRingMesh.userData.allowFloat = true;
    ringInnerPivot.add(innerRingMesh);
    innerTorusGeo.dispose();

    const innerNodeGeo = makeRoundedBox(0.085 * S, 0.085 * S, 0.095 * S, 0.015 * S, 1, 2.4);
    for (let n = 0; n < 4; n++) {
        const nAng = (n / 4) * Math.PI * 2;
        const coil = makeMesh(`nexus_inner_coil_${n + 1}`, innerNodeGeo, matRingInner);
        coil.position.set(Math.cos(nAng) * L.rInnerRing, Math.sin(nAng) * L.rInnerRing, 0);
        coil.rotation.z = nAng;
        coil.userData.allowFloat = true;
        ringInnerPivot.add(coil);
    }
    innerNodeGeo.dispose();

    // ---- 6. Optional Outer Horizontal Gimbal Ring (ring_outer_pivot, Y-spin) ----
    if (L.hasOuterRing) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const outerTorusGeo = new THREE.TorusGeometry(L.rOuterRing, L.rOuterTube, 8, lodSeg(28, 18));
        outerTorusGeo.rotateX(Math.PI * 0.5);
        const outerRingMesh = markNamedPart(makeMesh('nexus_outer_gimbal_ring', outerTorusGeo, matRingOuter));
        outerRingMesh.userData.allowFloat = true;
        ringOuterPivot.add(outerRingMesh);
        outerTorusGeo.dispose();

        const finGeo = makeRoundedBox(0.11 * S, 0.085 * S, 0.14 * S, 0.016 * S, 1, 2.5);
        for (let k = 0; k < 4; k++) {
            const kAng = (k / 4) * Math.PI * 2 + Math.PI / 4;
            const clampMesh = makeMesh(`nexus_outer_stabilizer_${k + 1}`, finGeo, matRingOuter);
            clampMesh.position.set(Math.cos(kAng) * L.rOuterRing, 0, Math.sin(kAng) * L.rOuterRing);
            clampMesh.rotation.y = -kAng + Math.PI * 0.5;
            clampMesh.userData.allowFloat = true;
            ringOuterPivot.add(clampMesh);
        }
        finGeo.dispose();
    }

    // ---- 7. Hero Asymmetry #1: Front-Right Diagnostic Telemetry Console ----
    const consoleGroup = makeGroup('nexus_telemetry_console');
    consoleGroup.position.set(-0.62 * S, 0, 0.74 * S);
    consoleGroup.rotation.y = -0.58;
    animGroup.add(consoleGroup);

    const consoleStandGeo = makeRoundedBox(0.24 * S, 0.44 * S, 0.20 * S, 0.025 * S, 2, 2.5);
    const consoleStand = makeMesh('nexus_console_pedestal', consoleStandGeo, matTrim);
    consoleStand.position.set(0, L.plinthH + 0.18 * S, 0);
    consoleGroup.add(consoleStand);
    consoleStandGeo.dispose();

    const consoleHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.22 * S, 0.026 * S, 2, 2.5));
    const consoleHead = markNamedPart(makeMesh('nexus_console_housing', consoleHeadGeo, matHousing));
    consoleHead.position.set(0, L.plinthH + 0.44 * S, 0.02 * S);
    consoleGroup.add(consoleHead);
    consoleHeadGeo.dispose();

    const matWaveScreen = makeCanvasDecal('mat_nexus_waveform', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#25354A';
        ctx2d.lineWidth = 4;
        for (let g = 1; g < 4; g++) {
            ctx2d.beginPath();
            ctx2d.moveTo(0, (h / 4) * g);
            ctx2d.lineTo(w, (h / 4) * g);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        for (let x = 16; x <= w - 16; x += 8) {
            const t = (x - 16) / (w - 32);
            const y = h * 0.54 + Math.sin(t * Math.PI * 5) * h * 0.24;
            if (x === 16) ctx2d.moveTo(x, y);
            else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('FLUX 98.4%', 18, 42, w - 36);
    }, {
        width: 256,
        height: 192,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    mountSurfaceDecal('nexus_console_screen', consoleHead, matWaveScreen, [0.24 * S, 0.14 * S], {
        face: '+z',
        offsetUV: [0, 0.01 * S],
        surfaceOffset: 0.005 * S,
        parent: consoleGroup
    });

    const dialGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.068 * S, 0.036 * S],
        [0.056 * S, 0.046 * S],
        [0, 0.046 * S]
    ], 14);
    const dialBezel = makeMesh('nexus_flux_dial_bezel', dialGeo, matMetal);
    dialBezel.position.set(0.08 * S, L.plinthH + 0.55 * S, 0.02 * S);
    consoleGroup.add(dialBezel);
    dialGeo.dispose();

    const matDialFace = makeCanvasDecal('mat_nexus_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.26);
        ctx2d.stroke();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });
    mountSurfaceDecal('nexus_flux_dial_face', dialBezel, matDialFace, [0.098 * S, 0.098 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: consoleGroup
    });

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.040 * S, 0.035 * S], [0, 0.035 * S]], 10);
    const beaconBase = makeMesh('nexus_beacon_socket', beaconBaseGeo, matTrim);
    beaconBase.position.set(-0.10 * S, L.plinthH + 0.55 * S, 0.02 * S);
    consoleGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
    const beaconDome = makeMesh('nexus_status_beacon', beaconDomeGeo, matNodeGlow, false);
    beaconDome.position.set(-0.10 * S, L.plinthH + 0.595 * S, 0.02 * S);
    consoleGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    // ---- 8. Hero Asymmetry #2: Rear-Left Harmonic Telemetry Mast ----
    const mastX = 0.68 * S;
    const mastZ = -0.68 * S;
    const mastFootGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.09 * S, 0.09 * S], [0.05 * S, 0.14 * S], [0, 0.14 * S]], 10);
    const mastFoot = makeMesh('nexus_antenna_mount', mastFootGeo, matTrim);
    mastFoot.position.set(mastX, L.plinthH - 0.015 * S, mastZ);
    animGroup.add(mastFoot);
    mastFootGeo.dispose();

    makeStrutBetween('nexus_antenna_mast', [mastX, L.plinthH + 0.08 * S, mastZ], [mastX + 0.04 * S, L.plinthH + 1.02 * S, mastZ - 0.04 * S], [0.028 * S, 0.018 * S], matMetal, {
        embed: 0.02 * S,
        radialSeg: 8,
        parent: animGroup
    });

    const dishGeo = makeLatheProfile([
        [0, 0],
        [0.05 * S, 0.01 * S],
        [0.13 * S, 0.055 * S],
        [0.14 * S, 0.070 * S],
        [0.12 * S, 0.075 * S],
        [0.02 * S, 0.030 * S],
        [0, 0.030 * S]
    ], lodSeg(14, 10));
    const dishMesh = markNamedPart(makeMesh('nexus_telemetry_dish', dishGeo, matHousing));
    dishMesh.position.set(mastX + 0.04 * S, L.plinthH + 0.96 * S, mastZ - 0.04 * S);
    dishMesh.rotation.set(-0.65, 0.78, 0);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_nexus_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(corePivot, { name: 'col_nexus_core', type: 'sphere', parentNode: corePivot, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_nexus_chamber', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}