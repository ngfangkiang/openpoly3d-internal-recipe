// Asset: zero_point_energy_core | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Dual-axis concentric gyroscope gimbals, levitating faceted zero-point crystal, asymmetric telemetry & cryo-tank

export const meta = {
    id: 'zero_point_energy_core',
    name: 'Zero Point Energy Core',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'energy_core', 'pipe_ports'],
    sceneTags: ['zero_point', 'energy_core', 'reactor', 'scifi', 'space', 'machinery', 'gyroscope'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'quantum_titanium', options: ['quantum_titanium', 'obsidian_aether', 'solar_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonCount: { type: 'number', group: 'proportion', default: 3, min: 3, max: 4, step: 1 },
        hasContainmentShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Quantum Titanium Core', values: { colorway: 'quantum_titanium', accentColor: '', pylonCount: 3, hasContainmentShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Open-Frame Compact Core', values: { colorway: 'obsidian_aether', accentColor: '', pylonCount: 3, hasContainmentShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 4-Pylon Vanguard', values: { colorway: 'solar_vanguard', accentColor: '', pylonCount: 4, hasContainmentShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Overdrive Core', values: { colorway: 'quantum_titanium', accentColor: '#00E5FF', pylonCount: 4, hasContainmentShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Exposed Aether Array', values: { colorway: 'obsidian_aether', accentColor: '#FF3B6B', pylonCount: 4, hasContainmentShield: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['quantum_plasma_conduit', 'orbital_fusion_turbine', 'cryo_coolant_manifold', 'antimatter_containment_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['quantum_titanium', 'obsidian_aether', 'solar_vanguard'], 'quantum_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonCount = clampInt(options.pylonCount, 3, 4, 3);
    const hasContainmentShield = options.hasContainmentShield !== undefined ? Boolean(options.hasContainmentShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pylonCount, hasContainmentShield, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        quantum_titanium: { armor: '#B8C4D0', frame: '#3A414A', ringOuter: '#D4A24C', ringInner: '#DCE4EC', base: '#252932', glow: '#00E5FF', glass: '#8FD3F4' },
        obsidian_aether: { armor: '#464D5B', frame: '#282D36', ringOuter: '#9BA8B8', ringInner: '#D4A24C', base: '#1E222A', glow: '#FF3B6B', glass: '#B39DDB' },
        solar_vanguard: { armor: '#DCE4EC', frame: '#3B424D', ringOuter: '#D4A24C', ringInner: '#B8C4D0', base: '#282C34', glow: '#FF9E2C', glass: '#FFE0A3' }
    };
    const pal = PALETTES[colorway] || PALETTES.quantum_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pylonCount,
        plinthH: 0.20 * S,
        pedestalH: 0.42 * S,
        rPlinth: 0.86 * S,
        rPedestal: 0.56 * S,
        coreY: 1.06 * S,
        rCore: 0.17 * S,
        rRingInner: 0.30 * S,
        rRingOuter: 0.43 * S,
        rPylonOrbit: 0.65 * S,
        rDome: 0.54 * S,
        crownY: 1.66 * S,
        portX: 0.86 * S,
        portY: 0.28 * S
    });

    const matBase = makeMat('mat_zpc_base', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_zpc_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_zpc_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.76, microKind: 'panel_lines'
    });
    const matRingOuter = makeMat('mat_zpc_ring_outer', 'secondary_trim', {
        color: pal.ringOuter, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRingInner = makeMat('mat_zpc_ring_inner', 'secondary_trim', {
        color: pal.ringInner, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matCoreGlow = makeMat('mat_zpc_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_zpc_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.quantum_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_zpc_base) matByName.mat_zpc_base.color.set(p.base);
        if (matByName.mat_zpc_frame) matByName.mat_zpc_frame.color.set(p.frame);
        if (matByName.mat_zpc_armor) matByName.mat_zpc_armor.color.set(p.armor);
        if (matByName.mat_zpc_ring_outer) matByName.mat_zpc_ring_outer.color.set(p.ringOuter);
        if (matByName.mat_zpc_ring_inner) matByName.mat_zpc_ring_inner.color.set(p.ringInner);
        if (matByName.mat_zpc_glass) matByName.mat_zpc_glass.color.set(p.glass);
        if (matByName.mat_zpc_core_glow) {
            matByName.mat_zpc_core_glow.color.set(g);
            setDayEmissive(matByName.mat_zpc_core_glow, g, 0.45);
            setNightEmissive(matByName.mat_zpc_core_glow, g, 1.65);
        }
    });

    const baseGroup = makeGroup('zpc_base_assembly');
    animGroup.add(baseGroup);

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.024 * S, { axis: 'y', bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('zpc_oct_plinth', plinthGeo, matBase));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinthMesh);
    plinthGeo.dispose();

    const deckRingGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.84, 0],
        [L.rPlinth * 0.84, 0.055 * S],
        [L.rPedestal * 1.08, 0.085 * S],
        [L.rPedestal, 0.16 * S],
        [L.rPedestal * 0.86, 0.22 * S],
        [0.16 * S, 0.24 * S],
        [0, 0.24 * S]
    ], lodSeg(24, 14));
    const deckRing = markNamedPart(makeMesh('zpc_emitter_pedestal', deckRingGeo, matFrame));
    deckRing.position.set(0, L.plinthH - 0.015 * S, 0);
    baseGroup.add(deckRing);
    deckRingGeo.dispose();

    const emitterCollarGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.26 * S, 0.04 * S],
        [0.21 * S, 0.08 * S],
        [0.14 * S, 0.08 * S],
        [0.14 * S, 0.02 * S],
        [0, 0.02 * S]
    ], lodSeg(20, 12));
    const emitterCollar = markNamedPart(makeMesh('zpc_lower_emitter_hub', emitterCollarGeo, matArmor));
    emitterCollar.position.set(0, L.pedestalH - 0.02 * S, 0);
    baseGroup.add(emitterCollar);
    emitterCollarGeo.dispose();

    const lowerLensGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.026 * S], [0.09 * S, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(16, 10));
    const lowerLens = makeMesh('zpc_lower_emitter_lens', lowerLensGeo, matCoreGlow, false);
    lowerLens.position.set(0, L.pedestalH + 0.02 * S, 0);
    baseGroup.add(lowerLens);
    lowerLensGeo.dispose();

    const boltGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`zpc_plinth_bolt_${i + 1}`, boltGeo, matRingOuter);
        bolt.position.set(Math.cos(a) * L.rPlinth * 0.86, L.plinthH + 0.012 * S, Math.sin(a) * L.rPlinth * 0.86);
        bolt.rotation.y = -a;
        baseGroup.add(bolt);
    }
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.045 * S], [0.115 * S, 0.045 * S],
        [0.115 * S, 0.22 * S], [0.145 * S, 0.22 * S], [0.145 * S, 0.26 * S], [0, 0.26 * S]
    ], lodSeg(16, 10));
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`zpc_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.portX - 0.24 * S), L.portY, 0);
        baseGroup.add(port);

        const collar = makeMesh(`zpc_port_collar_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.26 * S, 0.28 * S, 0.018 * S, 2, 2.5), matArmor);
        collar.position.set(sgn * (L.portX - 0.20 * S), L.portY, 0);
        baseGroup.add(collar);
    }
    flangeGeo.dispose();

    const pylonAngles = [];
    for (let i = 0; i < L.pylonCount; i++) {
        const baseOffset = L.pylonCount === 3 ? -Math.PI * 0.5 : Math.PI * 0.25;
        pylonAngles.push(baseOffset + (i / L.pylonCount) * Math.PI * 2);
    }

    const emitterTipGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.042 * S, 0.09 * S], [0.020 * S, 0.12 * S], [0, 0.12 * S]
    ], lodSeg(12, 8));

    pylonAngles.forEach((ang, idx) => {
        const pGroup = makeGroup(`zpc_pylon_group_${idx + 1}`);
        pGroup.rotation.y = ang;
        animGroup.add(pGroup);

        const foot = makeMesh(`zpc_pylon_foot_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.24 * S, 0.022 * S, 2, 2.5)), matFrame);
        foot.position.set(0, L.plinthH + 0.07 * S, L.rPylonOrbit + 0.02 * S);
        pGroup.add(foot);

        const spinePts = hasContainmentShield
            ? [
                [0, L.plinthH + 0.08 * S, L.rPylonOrbit + 0.02 * S],
                [0, L.coreY - 0.34 * S, L.rPylonOrbit + 0.05 * S],
                [0, L.coreY, L.rPylonOrbit + 0.06 * S],
                [0, L.coreY + 0.36 * S, L.rPylonOrbit + 0.02 * S],
                [0, L.crownY - 0.02 * S, 0.36 * S]
            ]
            : [
                [0, L.plinthH + 0.08 * S, L.rPylonOrbit + 0.02 * S],
                [0, L.coreY - 0.30 * S, L.rPylonOrbit + 0.05 * S],
                [0, L.coreY + 0.04 * S, L.rPylonOrbit + 0.06 * S],
                [0, L.coreY + 0.36 * S, L.rPylonOrbit - 0.06 * S]
            ];
        const spineGeo = makeTaperedTube(spinePts, [0.075 * S, 0.068 * S, 0.064 * S, 0.054 * S], {
            tubularSeg: lodSeg(18, 10), radialSeg: 8, profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1]
        });
        const spine = markNamedPart(makeMesh(`zpc_pylon_spine_${idx + 1}`, bakeConvexEdgeHighlight(spineGeo), matArmor));
        pGroup.add(spine);
        spineGeo.dispose();

        const brace = makeStrutBetween(
            `zpc_pylon_brace_${idx + 1}`,
            [0, L.pedestalH - 0.04 * S, L.rPedestal * 0.85],
            [0, L.coreY - 0.34 * S, L.rPylonOrbit + 0.03 * S],
            [0.032 * S, 0.026 * S], matFrame, { embed: 0.025 * S, parent: pGroup }
        );
        void brace;

        const fieldPod = makeMesh(`zpc_pylon_coil_${idx + 1}`, makeRoundedBox(0.14 * S, 0.24 * S, 0.10 * S, 0.018 * S, 2, 2.5), matFrame);
        fieldPod.position.set(0, L.coreY, L.rPylonOrbit + 0.01 * S);
        pGroup.add(fieldPod);

        const tip = makeMesh(`zpc_pylon_emitter_${idx + 1}`, emitterTipGeo, matCoreGlow, false);
        tip.rotation.x = -Math.PI * 0.5;
        tip.position.set(0, L.coreY, L.rPylonOrbit - 0.02 * S);
        pGroup.add(tip);

        if (!hasContainmentShield) {
            const prong = makeMesh(`zpc_pylon_prong_${idx + 1}`, makeRoundedBox(0.09 * S, 0.09 * S, 0.16 * S, 0.016 * S, 2, 2.5), matRingOuter);
            prong.position.set(0, L.coreY + 0.36 * S, L.rPylonOrbit - 0.10 * S);
            prong.rotation.x = 0.42;
            pGroup.add(prong);
        }
    });
    emitterTipGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerTorusGeo = new THREE.TorusGeometry(L.rRingOuter, 0.040 * S, lodSeg(12, 8), lodSeg(32, 18));
    const outerRingMesh = markNamedPart(makeMesh('zpc_gimbal_ring_outer', outerTorusGeo, matRingOuter));
    ringOuterPivot.add(outerRingMesh);
    outerTorusGeo.dispose();

    const driveSpindleGeo = makeLatheProfile([
        [0, -L.rRingOuter - 0.24 * S],
        [0.048 * S, -L.rRingOuter - 0.24 * S],
        [0.048 * S, -L.rRingOuter + 0.02 * S],
        [0, -L.rRingOuter + 0.02 * S]
    ], lodSeg(12, 8));
    ringOuterPivot.add(makeMesh('zpc_gimbal_drive_shaft', driveSpindleGeo, matFrame));
    driveSpindleGeo.dispose();

    const outerNodeGeo = makeRoundedBox(0.085 * S, 0.085 * S, 0.11 * S, 0.016 * S, 2, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const node = makeMesh(`zpc_outer_coil_${i + 1}`, outerNodeGeo, matFrame);
        node.position.set(Math.cos(a) * L.rRingOuter, Math.sin(a) * L.rRingOuter, 0);
        node.rotation.z = a;
        ringOuterPivot.add(node);
    }
    outerNodeGeo.dispose();

    const trunnionGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(10, 6));
    for (const sgn of [-1, 1]) {
        const pin = makeMesh(`zpc_gimbal_trunnion_${sgn > 0 ? 'l' : 'r'}`, trunnionGeo, matFrame);
        pin.rotation.z = sgn * Math.PI * 0.5;
        pin.position.set(sgn * (L.rRingOuter + 0.01 * S), 0, 0);
        ringOuterPivot.add(pin);
    }
    trunnionGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerTorusGeo = new THREE.TorusGeometry(L.rRingInner, 0.032 * S, lodSeg(10, 8), lodSeg(28, 16));
    innerTorusGeo.rotateY(Math.PI * 0.5);
    const innerRingMesh = markNamedPart(makeMesh('zpc_gimbal_ring_inner', innerTorusGeo, matRingInner));
    ringInnerPivot.add(innerRingMesh);
    innerTorusGeo.dispose();

    const innerLugGeo = makeRoundedBox(0.082 * S, 0.068 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const lug = makeMesh(`zpc_inner_focus_lug_${i + 1}`, innerLugGeo, matFrame);
        lug.position.set(0, Math.cos(a) * L.rRingInner, Math.sin(a) * L.rRingInner);
        lug.rotation.x = -a;
        ringInnerPivot.add(lug);
    }
    innerLugGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.85 }
    }));

    const crystalRaw = new THREE.OctahedronGeometry(L.rCore, 1);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalRaw));
    const coreCrystal = markNamedPart(makeMesh('zpc_singularity_crystal', crystalGeo, matCoreGlow, false));
    coreCrystal.scale.set(1.0, 1.32, 1.0);
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    crystalGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.014 * S, 8, lodSeg(20, 12));
    cageRingGeo.rotateX(Math.PI * 0.5);
    const cageRing = makeMesh('zpc_core_equator_cage', cageRingGeo, matRingOuter, false);
    cageRing.userData.allowFloat = true;
    corePivot.add(cageRing);
    cageRingGeo.dispose();

    const satGeo = new THREE.OctahedronGeometry(0.032 * S, 0);
    const satFacet = makeFaceted(satGeo);
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const sat = makeMesh(`zpc_quantum_node_${i + 1}`, satFacet, matRingInner, false);
        sat.position.set(Math.cos(a) * L.rCore * 1.34, Math.sin(a * 2) * 0.04 * S, Math.sin(a) * L.rCore * 1.34);
        sat.userData.allowFloat = true;
        corePivot.add(sat);
    }
    satFacet.dispose();

    if (hasContainmentShield) {
        const domeGeo = makeLatheProfile([
            [0, L.pedestalH + 0.02 * S],
            [L.rDome * 0.96, L.pedestalH + 0.02 * S],
            [L.rDome, L.coreY - 0.34 * S],
            [L.rDome, L.coreY + 0.34 * S],
            [L.rDome * 0.88, L.crownY - 0.02 * S],
            [0, L.crownY - 0.02 * S]
        ], lodSeg(24, 14));
        const domeMesh = markNamedPart(makeMesh('zpc_containment_dome', domeGeo, matGlass, false));
        animGroup.add(domeMesh);
        domeGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0],
            [0.44 * S, 0],
            [0.48 * S, 0.05 * S],
            [0.40 * S, 0.13 * S],
            [0.24 * S, 0.18 * S],
            [0.14 * S, 0.22 * S],
            [0, 0.22 * S]
        ], lodSeg(22, 12));
        const crownMesh = markNamedPart(makeMesh('zpc_collector_crown', crownGeo, matArmor));
        crownMesh.position.set(0, L.crownY - 0.04 * S, 0);
        animGroup.add(crownMesh);
        crownGeo.dispose();

        const topBeacon = makeMesh('zpc_apex_beacon', new THREE.SphereGeometry(0.062 * S, 12, 8), matCoreGlow, false);
        topBeacon.position.set(0, L.crownY + 0.20 * S, 0);
        animGroup.add(topBeacon);

        const ventGeo = makeRoundedBox(0.05 * S, 0.045 * S, 0.16 * S, 0.008 * S, 1, 2.5);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const vent = makeMesh(`zpc_crown_vent_${i + 1}`, ventGeo, matFrame);
            vent.position.set(Math.cos(a) * 0.31 * S, L.crownY + 0.10 * S, Math.sin(a) * 0.31 * S);
            vent.rotation.y = -a + Math.PI * 0.5;
            animGroup.add(vent);
        }
        ventGeo.dispose();
    }

    const consoleGroup = makeGroup('zpc_telemetry_console');
    consoleGroup.position.set(0.46 * S, L.plinthH - 0.01 * S, 0.58 * S);
    consoleGroup.rotation.y = 0.52;
    animGroup.add(consoleGroup);

    const consoleStand = makeMesh('zpc_console_pedestal', makeRoundedBox(0.24 * S, 0.32 * S, 0.18 * S, 0.020 * S, 2, 2.5), matFrame);
    consoleStand.position.set(0, 0.16 * S, 0);
    consoleGroup.add(consoleStand);

    const consoleHead = markNamedPart(makeMesh('zpc_console_head', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.12 * S, 0.018 * S, 2, 2.5)), matArmor));
    consoleHead.position.set(0, 0.36 * S, 0.02 * S);
    consoleHead.rotation.x = -0.38;
    consoleGroup.add(consoleHead);

    const matScreen = makeCanvasDecal('mat_zpc_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('ZPE-CORE 99.4%', 28, 66, w - 56);
        ctx2d.strokeStyle = '#E2F1FF';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let x = 32; x <= w - 32; x += 16) {
            const t = (x - 32) / (w - 64);
            const y = h * 0.58 + Math.sin(t * Math.PI * 6) * 34;
            if (x === 32) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(32, h - 54, (w - 64) * 0.78, 22);
    }, {
        width: 512, height: 320, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('zpc_telemetry_decal', consoleHead, matScreen, [0.25 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: consoleHead
    });

    const tankGroup = makeGroup('zpc_cryo_tank_assembly');
    tankGroup.position.set(-0.56 * S, L.plinthH - 0.01 * S, -0.44 * S);
    tankGroup.rotation.y = -0.68;
    animGroup.add(tankGroup);

    const tankBodyGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.15 * S, 0.04 * S], [0.15 * S, 0.42 * S],
        [0.12 * S, 0.48 * S], [0, 0.48 * S]
    ], lodSeg(16, 10));
    const tankBody = markNamedPart(makeMesh('zpc_cryo_tank', tankBodyGeo, matArmor));
    tankGroup.add(tankBody);
    tankBodyGeo.dispose();

    const tankGaugeCap = makeMesh('zpc_tank_gauge_bezel', makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.085 * S, 0.036 * S], [0, 0.036 * S]
    ], 14), matFrame);
    tankGaugeCap.rotation.x = Math.PI * 0.5;
    tankGaugeCap.position.set(0, 0.30 * S, 0.14 * S);
    tankGroup.add(tankGaugeCap);

    const matDial = makeCanvasDecal('mat_zpc_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('zpc_pressure_dial_decal', tankGaugeCap, matDial, [0.14 * S, 0.14 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: tankGaugeCap
    });

    const cryoHoseGeo = makeTaperedTube([
        [-0.50 * S, L.plinthH + 0.14 * S, -0.38 * S],
        [-0.44 * S, L.plinthH + 0.22 * S, -0.24 * S],
        [-0.36 * S, L.plinthH + 0.16 * S, -0.14 * S]
    ], 0.028 * S, { tubularSeg: 10, radialSeg: 8 });
    animGroup.add(makeMesh('zpc_cryo_hose', cryoHoseGeo, matFrame));
    cryoHoseGeo.dispose();

    const rearBus = markNamedPart(makeMesh('zpc_rear_radiator_bus', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.28 * S, 0.16 * S, 0.020 * S, 2, 2.5)), matFrame));
    rearBus.position.set(0, L.plinthH + 0.14 * S, -L.rPlinth * 0.74);
    animGroup.add(rearBus);

    const finGeo = makeRoundedBox(0.38 * S, 0.022 * S, 0.07 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`zpc_rear_fin_${f + 1}`, finGeo, matArmor);
        fin.position.set(0, L.plinthH + 0.06 * S + f * 0.046 * S, -L.rPlinth * 0.82);
        animGroup.add(fin);
    }
    finGeo.dispose();

    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_zpc_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([ringOuterPivot, corePivot], { name: 'col_zpc_core_chamber', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(consoleGroup, { name: 'col_zpc_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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