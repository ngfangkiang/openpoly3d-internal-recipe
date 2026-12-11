// Asset: artificial_gravity_core | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Concentric dual-axis gyroscopic gravity generator with containment pylons, telemetry console, and coolant manifold.

export const meta = {
    id: 'artificial_gravity_core',
    name: 'Artificial Gravity Core',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['gravity', 'reactor', 'core', 'gyroscope', 'scifi', 'space', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_space_slate', 'aegis_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasContainmentCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Quad-Pylon Core',
            values: { colorway: 'orbital_white', accentColor: '', ringScale: 1.0, pylonCount: 4, hasContainmentCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Tri-Gimbal',
            values: { colorway: 'deep_space_slate', accentColor: '', ringScale: 0.85, pylonCount: 3, hasContainmentCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Station Core',
            values: { colorway: 'aegis_brass', accentColor: '', ringScale: 1.15, pylonCount: 4, hasContainmentCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Singularity Active',
            values: { colorway: 'deep_space_slate', accentColor: '#00E5FF', ringScale: 1.05, pylonCount: 4, hasContainmentCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tri-Pylon Brass Stabilizer',
            values: { colorway: 'aegis_brass', accentColor: '#FF9E2C', ringScale: 0.95, pylonCount: 3, hasContainmentCage: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_coolant_manifold', 'quantum_gyro_stabilizer', 'plasma_conduit_junction', 'starship_reactor_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_space_slate', 'aegis_brass'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringScale = clamp(options.ringScale, 0.85, 1.18, 1.0);
    const pylonCount = clampInt(options.pylonCount, 3, 4, 4);
    const hasContainmentCage = options.hasContainmentCage !== undefined ? Boolean(options.hasContainmentCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ringScale, pylonCount, hasContainmentCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: {
            housing: '#DCE4EC', frame: '#3A414A', outerRing: '#B8C4D0', innerRing: '#D4A24C',
            base: '#282E38', glass: '#8FD3F4', glow: '#00E5FF'
        },
        deep_space_slate: {
            housing: '#4A5260', frame: '#2E333B', outerRing: '#8FA0B2', innerRing: '#C98A4B',
            base: '#20242C', glass: '#7BC8F6', glow: '#38BDF8'
        },
        aegis_brass: {
            housing: '#525964', frame: '#343A42', outerRing: '#D4A24C', innerRing: '#B8C4D0',
            base: '#262A30', glass: '#A2E0F8', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rOuter = 0.56 * S * ringScale;
    const rInner = 0.41 * S * ringScale;
    const rCore = 0.16 * S * ringScale;
    const rGlass = 0.25 * S * ringScale;
    const baseH = 0.22 * S;
    const coreY = baseH + 0.36 * S + rOuter;
    const rPylon = rOuter + 0.20 * S;
    const crownY = coreY + rOuter + 0.22 * S;

    const L = strictLayout({
        S,
        ringScale,
        pylonCount,
        rBase: Math.max(0.96 * S, rPylon + 0.18 * S),
        baseH,
        rWell: 0.44 * S,
        coreY,
        rOuter,
        rInner,
        rCore,
        rGlass,
        rPylon,
        crownY,
        ringTubeOuter: 0.048 * S,
        ringTubeInner: 0.036 * S,
        portY: baseH + 0.18 * S,
        consoleX: 0.68 * S,
        consoleZ: 0.64 * S,
        manifoldX: -0.66 * S,
        manifoldZ: -0.58 * S
    });

    const matBase = makeMat('mat_grav_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_grav_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.32,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_grav_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matRingOuter = makeMat('mat_grav_ring_outer', 'metal_hardware', {
        color: pal.outerRing, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matRingInner = makeMat('mat_grav_ring_inner', 'metal_hardware', {
        color: pal.innerRing, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_grav_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_grav_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grav_base) matByName.mat_grav_base.color.set(p.base);
        if (matByName.mat_grav_housing) matByName.mat_grav_housing.color.set(p.housing);
        if (matByName.mat_grav_frame) matByName.mat_grav_frame.color.set(p.frame);
        if (matByName.mat_grav_ring_outer) matByName.mat_grav_ring_outer.color.set(p.outerRing);
        if (matByName.mat_grav_ring_inner) matByName.mat_grav_ring_inner.color.set(p.innerRing);
        if (matByName.mat_grav_glass) matByName.mat_grav_glass.color.set(p.glass);
        if (matByName.mat_grav_core) {
            matByName.mat_grav_core.color.set(g);
            setDayEmissive(matByName.mat_grav_core, g, 0.38);
            setNightEmissive(matByName.mat_grav_core, g, 1.55);
        }
    });

    // 1. Heavy Stepped Deck Plinth & Induction Well
    const baseGroup = makeGroup('grav_base_group');
    animGroup.add(baseGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.08 * S],
        [L.rBase - 0.05 * S, 0.15 * S],
        [L.rBase - 0.09 * S, L.baseH],
        [L.rWell + 0.08 * S, L.baseH],
        [L.rWell + 0.04 * S, L.baseH - 0.04 * S],
        [0, L.baseH - 0.04 * S]
    ], lodSeg(24, 16)));
    const plinthMesh = markNamedPart(makeMesh('grav_deck_plinth', plinthGeo, matBase));
    baseGroup.add(plinthMesh);
    plinthGeo.dispose();

    const deckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.045 * S],
        [L.rWell + 0.06 * S, L.baseH - 0.045 * S],
        [L.rWell + 0.06 * S, L.baseH + 0.04 * S],
        [L.rWell - 0.02 * S, L.baseH + 0.07 * S],
        [0, L.baseH + 0.07 * S]
    ], lodSeg(20, 14)));
    baseGroup.add(markNamedPart(makeMesh('grav_induction_collar', deckCollarGeo, matFrame)));
    deckCollarGeo.dispose();

    const emitterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH + 0.05 * S],
        [0.24 * S, L.baseH + 0.05 * S],
        [0.21 * S, L.baseH + 0.18 * S],
        [0.14 * S, L.baseH + 0.25 * S],
        [0.11 * S, L.baseH + 0.34 * S],
        [0, L.baseH + 0.34 * S]
    ], lodSeg(18, 12)));
    baseGroup.add(markNamedPart(makeMesh('grav_lower_emitter', emitterGeo, matHousing)));
    emitterGeo.dispose();

    const lowerGlowRingGeo = new THREE.TorusGeometry(0.185 * S, 0.016 * S, 8, lodSeg(20, 14));
    lowerGlowRingGeo.rotateX(Math.PI * 0.5);
    const lowerGlowRing = makeMesh('grav_emitter_coil_ring', lowerGlowRingGeo, matCore, false);
    lowerGlowRing.position.set(0, L.baseH + 0.21 * S, 0);
    baseGroup.add(lowerGlowRing);
    lowerGlowRingGeo.dispose();

    // 8 Perimeter Anchor Clamps (Top-down & base silhouette detail)
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.22 * S, 0.02 * S, 2, 2.4));
    const boltGeo = makeRoundedBox(0.05 * S, 0.04 * S, 0.05 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rClamp = L.rBase - 0.06 * S;
        const clampMesh = makeMesh(`grav_anchor_clamp_${i + 1}`, clampGeo, matFrame);
        clampMesh.position.set(Math.cos(ang) * rClamp, 0.06 * S, Math.sin(ang) * rClamp);
        clampMesh.rotation.y = -ang + Math.PI * 0.5;
        baseGroup.add(clampMesh);

        const bolt = makeMesh(`grav_anchor_bolt_${i + 1}`, boltGeo, matRingInner);
        bolt.position.set(Math.cos(ang) * (rClamp - 0.04 * S), 0.13 * S, Math.sin(ang) * (rClamp - 0.04 * S));
        bolt.rotation.y = -ang;
        baseGroup.add(bolt);
    }
    clampGeo.dispose();
    boltGeo.dispose();

    // 2. Containment Pylons & Optional Upper Stabilizer Crown (Strictly Outside 360° Gyro Sweep)
    const pylonGroup = makeGroup('grav_pylon_assembly');
    animGroup.add(pylonGroup);

    const yokeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.18 * S, 0.024 * S, 2, 2.5));
    const padFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.24 * S, 0.022 * S, 2, 2.4));
    const phaseOffset = pylonCount === 3 ? Math.PI * 0.5 : Math.PI * 0.25;

    for (let i = 0; i < pylonCount; i++) {
        const ang = phaseOffset + (i / pylonCount) * Math.PI * 2;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);

        const foot = makeMesh(`grav_pylon_foot_${i + 1}`, padFootGeo, matHousing);
        foot.position.set(cx * (L.rPylon + 0.02 * S), L.baseH + 0.04 * S, cz * (L.rPylon + 0.02 * S));
        foot.rotation.y = -ang;
        pylonGroup.add(foot);

        const pts = hasContainmentCage
            ? [
                [cx * (L.rPylon + 0.02 * S), L.baseH + 0.04 * S, cz * (L.rPylon + 0.02 * S)],
                [cx * (L.rPylon + 0.08 * S), L.coreY - 0.28 * S, cz * (L.rPylon + 0.08 * S)],
                [cx * (L.rPylon + 0.10 * S), L.coreY, cz * (L.rPylon + 0.10 * S)],
                [cx * (L.rPylon + 0.04 * S), L.coreY + 0.34 * S, cz * (L.rPylon + 0.04 * S)],
                [cx * (0.28 * S), L.crownY, cz * (0.28 * S)]
            ]
            : [
                [cx * (L.rPylon + 0.02 * S), L.baseH + 0.04 * S, cz * (L.rPylon + 0.02 * S)],
                [cx * (L.rPylon + 0.08 * S), L.coreY - 0.26 * S, cz * (L.rPylon + 0.08 * S)],
                [cx * (L.rPylon + 0.06 * S), L.coreY + 0.04 * S, cz * (L.rPylon + 0.06 * S)]
            ];
        const radii = hasContainmentCage
            ? [0.072 * S, 0.064 * S, 0.058 * S, 0.052 * S, 0.046 * S]
            : [0.072 * S, 0.062 * S, 0.054 * S];

        const pylonGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, radii, lodSeg(18, 12), 8, { profile: 'rect', aspect: 1.35 }));
        pylonGroup.add(markNamedPart(makeMesh(`grav_containment_pylon_${i + 1}`, pylonGeo, matHousing)));
        pylonGeo.dispose();

        const yoke = makeMesh(`grav_pylon_emitter_node_${i + 1}`, yokeCapGeo, matFrame);
        yoke.position.set(cx * (L.rPylon + 0.05 * S), L.coreY, cz * (L.rPylon + 0.05 * S));
        yoke.rotation.y = -ang + Math.PI * 0.5;
        pylonGroup.add(yoke);
    }
    yokeCapGeo.dispose();
    padFootGeo.dispose();

    if (hasContainmentCage) {
        const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.crownY - 0.06 * S],
            [0.34 * S, L.crownY - 0.06 * S],
            [0.38 * S, L.crownY + 0.02 * S],
            [0.28 * S, L.crownY + 0.12 * S],
            [0.14 * S, L.crownY + 0.16 * S],
            [0.06 * S, L.crownY + 0.24 * S],
            [0, L.crownY + 0.24 * S]
        ], lodSeg(20, 14)));
        pylonGroup.add(markNamedPart(makeMesh('grav_upper_crown', crownGeo, matFrame)));
        crownGeo.dispose();

        const haloRingGeo = new THREE.TorusGeometry(L.rPylon * 0.86, 0.024 * S, 8, lodSeg(24, 16));
        haloRingGeo.rotateX(Math.PI * 0.5);
        const haloRing = markNamedPart(makeMesh('grav_harmonic_cage_ring', haloRingGeo, matRingOuter));
        haloRing.position.set(0, L.coreY + L.rOuter * 0.72, 0);
        pylonGroup.add(haloRing);
        haloRingGeo.dispose();

        const crownBeacon = makeMesh('grav_crown_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matCore, false);
        crownBeacon.position.set(0, L.crownY + 0.27 * S, 0);
        pylonGroup.add(crownBeacon);
    }

    // 3. Concentric Dual-Axis Gyroscopic Gimbal Rig (Zero-Eccentricity Pivots + Mechanical Trunnions)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerTorusGeo = new THREE.TorusGeometry(L.rOuter, L.ringTubeOuter, 10, lodSeg(32, 20));
    ringOuterPivot.add(markNamedPart(makeMesh('grav_outer_gimbal_ring', outerTorusGeo, matRingOuter)));
    outerTorusGeo.dispose();

    // Lower drive spindle bridging outer gimbal down into lower emitter pedestal (centered on Y spin axis)
    makeStrutBetween('grav_lower_drive_spindle', [0, -L.rOuter, 0], [0, -(L.coreY - (L.baseH + 0.30 * S)), 0], [0.048 * S, 0.062 * S], matFrame, { embed: 0.02 * S, radialSeg: 10, parent: ringOuterPivot });
    if (hasContainmentCage) {
        makeStrutBetween('grav_upper_guide_spindle', [0, L.rOuter, 0], [0, L.crownY - L.coreY - 0.04 * S, 0], [0.044 * S, 0.052 * S], matFrame, { embed: 0.02 * S, radialSeg: 10, parent: ringOuterPivot });
    }

    // Outer ring magnetic counterweights & field cleats
    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.11 * S, 0.11 * S, 0.016 * S, 1, 2.5));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const cleat = makeMesh(`grav_outer_cleat_${i + 1}`, cleatGeo, matFrame);
        cleat.position.set(Math.cos(ang) * L.rOuter, Math.sin(ang) * L.rOuter, 0);
        cleat.rotation.z = ang;
        ringOuterPivot.add(cleat);
    }
    cleatGeo.dispose();

    // Horizontal X-axis trunnion pins physically bridging ring_outer_pivot -> ring_inner_pivot
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `grav_gimbal_trunnion_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * L.rOuter, 0, 0],
            [sgn * L.rInner, 0, 0],
            0.032 * S,
            matFrame,
            { embed: 0.02 * S, radialSeg: 10, parent: ringOuterPivot }
        );
    }

    // Nested Inner Ring Pivot (Rotates on X along the trunnion axis)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 20, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerTorusGeo = new THREE.TorusGeometry(L.rInner, L.ringTubeInner, 10, lodSeg(28, 18));
    innerTorusGeo.rotateY(Math.PI * 0.5);
    ringInnerPivot.add(markNamedPart(makeMesh('grav_inner_gimbal_ring', innerTorusGeo, matRingInner)));
    innerTorusGeo.dispose();

    // 4 Radial Stator Emitters on Inner Ring + Y-axis Core Spindle Pins
    const innerNodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.07 * S, 0.09 * S, 0.014 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const node = makeMesh(`grav_inner_emitter_${i + 1}`, innerNodeGeo, matHousing);
        node.position.set(0, Math.sin(ang) * L.rInner, Math.cos(ang) * L.rInner);
        node.rotation.x = -ang;
        ringInnerPivot.add(node);
    }
    innerNodeGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `grav_core_spindle_${sgn > 0 ? 'top' : 'bot'}`,
            [0, sgn * L.rInner, 0],
            [0, sgn * L.rGlass, 0],
            0.024 * S,
            matRingOuter,
            { embed: 0.02 * S, radialSeg: 8, parent: ringInnerPivot }
        );
    }

    // 4. Central Singularity Energy Core Pivot (Hardware Contract: core_pivot, role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ringInnerPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1)));
    corePivot.add(markNamedPart(makeMesh('grav_singularity_core', coreCrystalGeo, matCore, false)));
    coreCrystalGeo.dispose();

    const coreEquatGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.018 * S, 8, lodSeg(20, 14));
    coreEquatGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('grav_core_equator_band', coreEquatGeo, matRingInner));
    coreEquatGeo.dispose();

    const glassShellGeo = new THREE.SphereGeometry(L.rGlass, lodSeg(20, 14), lodSeg(14, 10));
    corePivot.add(markNamedPart(makeMesh('grav_containment_sphere', glassShellGeo, matGlass, false)));
    glassShellGeo.dispose();

    // 5. Hero Asymmetry #1: Front-Right Telemetry Control Console (Strictly Outside Gyro Sweep)
    const consoleGroup = makeGroup('grav_console_unit');
    consoleGroup.position.set(L.consoleX, L.baseH - 0.02 * S, L.consoleZ);
    consoleGroup.rotation.y = Math.PI * 0.22;
    animGroup.add(consoleGroup);

    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.56 * S, 0.22 * S, 0.024 * S, 2, 2.4, 0.88));
    const pedMesh = makeMesh('grav_console_pedestal', pedGeo, matFrame);
    pedMesh.position.set(0, 0.28 * S, 0);
    consoleGroup.add(pedMesh);
    pedGeo.dispose();

    const headGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.38 * S, 0.28 * S, 0.14 * S, 0.032 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' }));
    const headMesh = markNamedPart(makeMesh('grav_console_screen_frame', headGeo, matHousing));
    headMesh.position.set(0, 0.60 * S, 0.04 * S);
    headMesh.rotation.x = -0.34;
    consoleGroup.add(headMesh);
    headGeo.dispose();

    const matScreen = makeCanvasDecal('mat_grav_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.24)';
        ctx2d.lineWidth = 2;
        for (let gx = 48; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 24); ctx2d.lineTo(gx, h - 24); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.28, h * 0.54, h * 0.26, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.62);
        for (let i = 0; i <= 18; i++) {
            const px = w * 0.50 + (i / 18) * (w * 0.42);
            const py = h * 0.62 + Math.sin(i * 0.9) * h * 0.16;
            ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8F4FA';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('1.00 G', w * 0.50, h * 0.34, w * 0.44);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('GRAV-LOCK OK', w * 0.08, h * 0.18, w * 0.84);
    }, {
        width: 512, height: 384, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('grav_console_display', headMesh, matScreen, [0.30 * S, 0.20 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.0045 * S, parent: consoleGroup
    });

    // 6. Hero Asymmetry #2: Rear-Left Coolant Manifold, Heat-Sink Fins & Circular Pressure Gauge (back_34 Polish)
    const manifoldGroup = makeGroup('grav_coolant_manifold');
    manifoldGroup.position.set(L.manifoldX, L.baseH - 0.02 * S, L.manifoldZ);
    manifoldGroup.rotation.y = -Math.PI * 0.78;
    animGroup.add(manifoldGroup);

    const manBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.26 * S, 0.028 * S, 2, 2.5));
    const manBlock = markNamedPart(makeMesh('grav_manifold_block', manBlockGeo, matFrame));
    manBlock.position.set(0, 0.21 * S, 0);
    manifoldGroup.add(manBlock);
    manBlockGeo.dispose();

    const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.48 * S], [0.068 * S, 0.54 * S], [0, 0.54 * S]
    ], lodSeg(14, 10)));
    for (const sx of [-1, 1]) {
        const tank = makeMesh(`grav_coolant_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matHousing);
        tank.position.set(sx * 0.13 * S, 0.04 * S, -0.10 * S);
        manifoldGroup.add(tank);
    }
    tankGeo.dispose();

    const finGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.06 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`grav_heatsink_fin_${f + 1}`, finGeo, matRingOuter);
        fin.position.set(0, 0.10 * S + f * 0.075 * S, 0.14 * S);
        manifoldGroup.add(fin);
    }
    finGeo.dispose();

    // Circular Pressure Gauge Dial on Top of Manifold
    const dialHousingGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.05 * S], [0.085 * S, 0.06 * S], [0, 0.06 * S]
    ], lodSeg(16, 12));
    const dialMesh = makeMesh('grav_pressure_dial_body', dialHousingGeo, matRingInner);
    dialMesh.position.set(0, 0.42 * S, 0.04 * S);
    manifoldGroup.add(dialMesh);
    dialHousingGeo.dispose();

    const matDial = makeCanvasDecal('mat_grav_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.4, Math.PI * 1.9); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('grav_pressure_dial_face', dialMesh, matDial, [0.15 * S, 0.15 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: manifoldGroup
    });

    // Flanged Side Coolant Ports (port_a on -X, port_b on +X)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.045 * S], [0.125 * S, 0.045 * S], [0.125 * S, 0.20 * S], [0, 0.20 * S]
    ], lodSeg(14, 10));
    const portPosX = L.rBase - 0.06 * S;
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`grav_pipe_flange_${sgn > 0 ? 'b' : 'a'}`, flangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (portPosX - 0.06 * S), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(portPosX + 0.14 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [portPosX + 0.14 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_core', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_grav_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([pylonGroup, ringOuterPivot], { name: 'col_grav_core_assembly', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(consoleGroup, { name: 'col_grav_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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