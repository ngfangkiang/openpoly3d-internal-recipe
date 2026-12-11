// Asset: hardlight_thruster | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'hardlight_thruster',
    name: 'Hardlight Thruster',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['thruster', 'hardlight', 'space', 'scifi', 'engine', 'propulsion', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_cyan', options: ['orbital_cyan', 'solar_amber', 'aegis_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vaneCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasFieldRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Cyan Drive',
            values: { colorway: 'orbital_cyan', accentColor: '', vaneCount: 6, hasFieldRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Vane Thruster',
            values: { colorway: 'solar_amber', accentColor: '', vaneCount: 4, hasFieldRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Vane Array',
            values: { colorway: 'aegis_crimson', accentColor: '', vaneCount: 8, hasFieldRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Ignition Burn',
            values: { colorway: 'orbital_cyan', accentColor: '#00E5FF', vaneCount: 6, hasFieldRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Unshrouded Solar Core',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', vaneCount: 8, hasFieldRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'orbital_plasma_conduit',
        'hardlight_shield_emitter',
        'magnetic_docking_clamp',
        'cryo_coolant_manifold'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_cyan', 'solar_amber', 'aegis_crimson'], 'orbital_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vaneCount = clampInt(options.vaneCount, 4, 8, 6);
    const hasFieldRing = options.hasFieldRing !== undefined ? Boolean(options.hasFieldRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, vaneCount, hasFieldRing, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_cyan: { hull: '#DCE4EC', frame: '#363E4A', metal: '#B8C4D0', base: '#252A33', glow: '#00E5FF' },
        solar_amber: { hull: '#D8C9B4', frame: '#3A3836', metal: '#D4A24C', base: '#282624', glow: '#FF9E2C' },
        aegis_crimson: { hull: '#C93B4B', frame: '#2E333B', metal: '#C6D0DC', base: '#20242C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        vaneCount,
        hasFieldRing,
        smooth: roleProfile.smoothness || 2.4,
        baseW: 1.38 * S,
        baseH: 0.16 * S,
        baseD: 1.18 * S,
        axleY: 0.82 * S,
        housingW: 0.88 * S,
        housingH: 0.78 * S,
        housingD: 0.74 * S,
        housingZ: -0.14 * S,
        nozzleZ: 0.22 * S,
        rNozzleBase: 0.36 * S,
        rNozzleMouth: 0.44 * S,
        nozzleLen: 0.46 * S,
        rotorZ: 0.48 * S,
        rRotor: 0.34 * S,
        ringZ: 0.62 * S,
        rRing: 0.50 * S,
        coreZ: 0.56 * S,
        rCore: 0.15 * S,
        portX: 0.60 * S,
        rGauge: 0.10 * S,
        valveX: -0.58 * S,
        valveY: 0.54 * S,
        valveZ: -0.34 * S,
        nozzleTipLocalZ: 0.28 * S
    });

    const matBase = makeMat('mat_ht_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_ht_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.42,
        metalness: 0.22,
        hdrMetalness: 0.58,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_ht_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.48,
        metalness: 0.46,
        hdrMetalness: 0.80,
        microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_ht_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_ht_hardware', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_ht_lens', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matCore = makeMat('mat_ht_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_ht_halo', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.04,
        transparent: true,
        opacity: nightMode ? 0.52 : 0.32,
        depthWrite: false,
        side: THREE.FrontSide,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.15] });
    registerMaterialEffect(matHalo, { pulseHz: 2.0, pulseAmpRange: [0.80, 1.20] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_cyan;
        const g = rHex(applied.accentColor, p.glow);
        const isNight = Boolean(applied.nightMode);
        if (matByName.mat_ht_hull) matByName.mat_ht_hull.color.set(p.hull);
        if (matByName.mat_ht_frame) matByName.mat_ht_frame.color.set(p.frame);
        if (matByName.mat_ht_metal) matByName.mat_ht_metal.color.set(p.metal);
        if (matByName.mat_ht_base) matByName.mat_ht_base.color.set(p.base);
        if (matByName.mat_ht_core) {
            matByName.mat_ht_core.color.set(g);
            setDayEmissive(matByName.mat_ht_core, g, 0.42);
            setNightEmissive(matByName.mat_ht_core, g, 1.65);
        }
        if (matByName.mat_ht_halo) {
            matByName.mat_ht_halo.color.set(g);
            matByName.mat_ht_halo.opacity = isNight ? 0.52 : 0.32;
            setDayEmissive(matByName.mat_ht_halo, g, 0.32);
            setNightEmissive(matByName.mat_ht_halo, g, 1.35);
        }
    });

    // ---- 1. Primary Structural Base Cradle & Mounting Plinth ----
    const baseSlab = markNamedPart(makeMesh(
        'ht_cradle_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, -0.02 * S);
    animGroup.add(baseSlab);

    const subDeck = makeMesh(
        'ht_cradle_subdeck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.82, 0.06 * S, L.baseD * 0.78, 0.018 * S, 2, L.smooth)),
        matFrame
    );
    subDeck.position.set(0, L.baseH + 0.024 * S, -0.06 * S);
    animGroup.add(subDeck);

    const anchorBoltGeo = makeRoundedBox(0.065 * S, 0.042 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`ht_base_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.016 * S, -0.02 * S + sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `ht_cradle_strut_fwd_${tag}`,
            [sx * 0.48 * S, L.baseH + 0.03 * S, 0.24 * S],
            [sx * 0.34 * S, L.axleY - 0.18 * S, 0.14 * S],
            [0.046 * S, 0.038 * S],
            matFrame,
            { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `ht_cradle_strut_aft_${tag}`,
            [sx * 0.48 * S, L.baseH + 0.03 * S, -0.38 * S],
            [sx * 0.34 * S, L.axleY - 0.16 * S, -0.30 * S],
            [0.046 * S, 0.038 * S],
            matFrame,
            { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // ---- 2. Primary Armored Reactor Housing & Recessed Cooling Louvers ----
    const housing = markNamedPart(makeMesh(
        'ht_reactor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.055 * S, 2, L.smooth)),
        matHull
    ));
    housing.position.set(0, L.axleY, L.housingZ);
    animGroup.add(housing);

    const dorsalSpine = markNamedPart(makeMesh(
        'ht_dorsal_heatsink',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.14 * S, 0.62 * S, 0.026 * S, 2, L.smooth)),
        matFrame
    ));
    dorsalSpine.position.set(0, L.axleY + L.housingH * 0.5 + 0.05 * S, L.housingZ - 0.02 * S);
    animGroup.add(dorsalSpine);

    const dorsalFinGeo = makeRoundedBox(0.28 * S, 0.055 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const fin = makeMesh(`ht_dorsal_fin_${i + 1}`, dorsalFinGeo, matMetal);
        fin.position.set(0, L.axleY + L.housingH * 0.5 + 0.135 * S, L.housingZ - 0.24 * S + i * 0.11 * S);
        animGroup.add(fin);
    }
    dorsalFinGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bay = makeMesh(
            `ht_side_intake_${tag}`,
            makeRecessedPanel(0.08 * S, 0.38 * S, 0.44 * S, 0.045 * S, 0.042 * S, 0.012 * S, { face: sx > 0 ? '+x' : '-x' }),
            matFrame
        );
        bay.position.set(sx * (L.housingW * 0.5 + 0.025 * S), L.axleY + 0.04 * S, L.housingZ);
        animGroup.add(bay);
    }

    // ---- 3. Rear Manifold Bulkhead & Side Flanged Pipe Ports ----
    const rearCapGeo = makeLatheProfile([
        [0, 0],
        [0.34 * S, 0],
        [0.34 * S, 0.06 * S],
        [0.28 * S, 0.14 * S],
        [0.18 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 16);
    rearCapGeo.rotateX(-Math.PI * 0.5);
    const rearCap = markNamedPart(makeMesh('ht_rear_manifold', bakeConvexEdgeHighlight(rearCapGeo), matFrame));
    rearCap.position.set(0, L.axleY, L.housingZ - L.housingD * 0.5 + 0.02 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    const rearRibGeo = makeRoundedBox(0.04 * S, 0.46 * S, 0.07 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`ht_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matMetal);
        rib.position.set(sx * 0.28 * S, L.axleY, L.housingZ - L.housingD * 0.5 - 0.02 * S);
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.155 * S, 0],
        [0.155 * S, 0.038 * S],
        [0.125 * S, 0.038 * S],
        [0.125 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`ht_pipe_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.housingW * 0.5 - 0.01 * S), L.axleY, L.housingZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 4. Sculpted Double-Walled Thruster Nozzle Bell ----
    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzleBase, 0],
        [L.rNozzleBase * 1.05, 0.08 * S],
        [L.rNozzleBase * 0.92, 0.18 * S],
        [L.rNozzleMouth, L.nozzleLen],
        [L.rNozzleMouth - 0.045 * S, L.nozzleLen + 0.02 * S],
        [L.rNozzleMouth - 0.065 * S, L.nozzleLen - 0.03 * S],
        [L.rNozzleBase * 0.72, 0.16 * S],
        [0, 0.14 * S]
    ], 24);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const nozzleBell = markNamedPart(makeMesh('ht_nozzle_bell', bakeConvexEdgeHighlight(nozzleGeo), matFrame));
    nozzleBell.position.set(0, L.axleY, L.nozzleZ);
    animGroup.add(nozzleBell);
    nozzleGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzleBase * 1.12, 0],
        [L.rNozzleBase * 1.12, 0.075 * S],
        [L.rNozzleBase * 0.96, 0.095 * S],
        [0, 0.095 * S]
    ], 20);
    collarGeo.rotateX(Math.PI * 0.5);
    const nozzleCollar = makeMesh('ht_nozzle_collar', collarGeo, matMetal);
    nozzleCollar.position.set(0, L.axleY, L.nozzleZ - 0.02 * S);
    animGroup.add(nozzleCollar);
    collarGeo.dispose();

    // ---- 5. Articulated Vectoring Emitter Vanes Around Nozzle ----
    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.14 * S, 0.34 * S, 0.012 * S, 2, 2.3));
    const slitGeo = makeRoundedBox(0.018 * S, 0.05 * S, 0.24 * S, 0.004 * S, 1, 2.2);
    for (let i = 0; i < L.vaneCount; i++) {
        const ang = (i / L.vaneCount) * Math.PI * 2 + Math.PI / L.vaneCount;
        const rMount = L.rNozzleMouth * 0.96;
        const vaneGroup = makeMesh(`ht_vector_vane_${i + 1}`, vaneGeo, matHull);
        vaneGroup.position.set(
            Math.cos(ang) * rMount,
            L.axleY + Math.sin(ang) * rMount,
            L.nozzleZ + L.nozzleLen * 0.72
        );
        vaneGroup.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(vaneGroup);

        const slit = makeMesh(`ht_vane_emissive_${i + 1}`, slitGeo, matCore, false);
        slit.position.set(
            Math.cos(ang) * (rMount + 0.026 * S),
            L.axleY + Math.sin(ang) * (rMount + 0.026 * S),
            L.nozzleZ + L.nozzleLen * 0.74
        );
        slit.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(slit);
    }
    vaneGeo.dispose();
    slitGeo.dispose();

    // ---- 6. Primary Spinning Hardlight Containment Rotor (`rotor_pivot`) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(L.vaneCount * 2, L.rRotor, L.rRotor * 0.80, 0.44), 0.075 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 })
    );
    rotorPivot.add(markNamedPart(makeMesh('ht_turbine_cog', cogGeo, matMetal)));
    cogGeo.dispose();

    const bladeGeo = makeRoundedBox(0.036 * S, L.rRotor * 0.58, 0.09 * S, 0.008 * S, 1, 2.3);
    for (let i = 0; i < L.vaneCount; i++) {
        const ang = (i / L.vaneCount) * Math.PI * 2;
        const blade = makeMesh(`ht_rotor_blade_${i + 1}`, bladeGeo, matMetal);
        blade.position.set(Math.cos(ang) * (L.rRotor * 0.48), Math.sin(ang) * (L.rRotor * 0.48), 0.01 * S);
        blade.rotation.z = ang + Math.PI * 0.5;
        blade.rotation.y = 0.28;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // ---- 7. Optional Counter-Rotating Hardlight Field Ring (`ring_outer_pivot`) ----
    if (L.hasFieldRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.axleY, L.ringZ], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const outerTorusGeo = new THREE.TorusGeometry(L.rRing, 0.028 * S, 10, 28);
        ringPivot.add(markNamedPart(makeMesh('ht_field_stator_ring', outerTorusGeo, matMetal)));
        outerTorusGeo.dispose();

        const glowArcGeo = new THREE.TorusGeometry(L.rRing - 0.032 * S, 0.012 * S, 8, 24);
        ringPivot.add(makeMesh('ht_field_hardlight_arc', glowArcGeo, matCore, false));
        glowArcGeo.dispose();

        const nodeGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.085 * S, 0.014 * S, 1, 2.4);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
            const node = makeMesh(`ht_field_emitter_node_${i + 1}`, nodeGeo, matBrass);
            node.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0);
            node.rotation.z = ang;
            ringPivot.add(node);

            makeStrutBetween(
                `ht_field_pylon_${i + 1}`,
                [Math.cos(ang) * (L.rNozzleMouth * 0.94), L.axleY + Math.sin(ang) * (L.rNozzleMouth * 0.94), L.nozzleZ + L.nozzleLen * 0.65],
                [Math.cos(ang) * (L.rRing - 0.02 * S), L.axleY + Math.sin(ang) * (L.rRing - 0.02 * S), L.ringZ - 0.04 * S],
                [0.024 * S, 0.018 * S],
                matFrame,
                { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
            );
        }
        nodeGeo.dispose();
    }

    // ---- 8. Standard Energy Core & Hardlight Exhaust Plume (`core_pivot`) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axleY, L.coreZ], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreSphereGeo = new THREE.SphereGeometry(L.rCore, 16, 12);
    const shellPair = makeVolumetricShellPair('ht_hardlight_core', coreSphereGeo, matCore, matHalo, {
        coreScale: 0.72,
        gltfSafeOpaqueCore: true
    });
    corePivot.add(shellPair.group);
    coreSphereGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(L.rCore * 1.18, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55);
    lensGeo.rotateX(Math.PI * 0.5);
    const lensMesh = makeMesh('ht_focus_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, 0, -0.02 * S);
    corePivot.add(lensMesh);
    lensGeo.dispose();

    const plumeGeo = makeLatheProfile([
        [0, 0],
        [L.rCore * 0.85, 0.02 * S],
        [L.rCore * 1.55, 0.16 * S],
        [L.rCore * 1.10, 0.34 * S],
        [0.02 * S, 0.44 * S],
        [0, 0.46 * S]
    ], 16);
    plumeGeo.rotateX(Math.PI * 0.5);
    const plumeMesh = makeMesh('ht_hardlight_plume', plumeGeo, matHalo, false);
    plumeMesh.userData.allowFloat = true;
    plumeMesh.position.set(0, 0, 0.04 * S);
    corePivot.add(plumeMesh);
    plumeGeo.dispose();

    // ---- 9. Asymmetric Narrative Accents (Coolant Conduit, Pressure Gauge, Beacon & Valve) ----
    const conduitGeo = makeTaperedTube([
        [-0.46 * S, L.axleY - 0.12 * S, -0.22 * S],
        [-0.56 * S, L.axleY - 0.16 * S, -0.34 * S],
        [-0.54 * S, L.axleY - 0.34 * S, -0.34 * S],
        [-0.44 * S, L.baseH + 0.08 * S, -0.24 * S]
    ], [0.036 * S, 0.034 * S, 0.034 * S, 0.040 * S], 14, 10);
    animGroup.add(markNamedPart(makeMesh('ht_coolant_conduit', conduitGeo, matBrass)));
    conduitGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.valveX, L.valveY, L.valveZ], {
        role: 'valve_wheel',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    }));
    const valveRimGeo = new THREE.TorusGeometry(0.085 * S, 0.015 * S, 8, 16);
    valveRimGeo.rotateY(Math.PI * 0.5);
    valvePivot.add(makeMesh('ht_valve_wheel_rim', valveRimGeo, matBrass));
    valveRimGeo.dispose();
    const valveSpokeGeo = makeRoundedBox(0.016 * S, 0.16 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const vSpoke1 = makeMesh('ht_valve_spoke_1', valveSpokeGeo, matFrame);
    const vSpoke2 = makeMesh('ht_valve_spoke_2', valveSpokeGeo, matFrame);
    vSpoke2.rotation.x = Math.PI * 0.5;
    valvePivot.add(vSpoke1, vSpoke2);
    valveSpokeGeo.dispose();

    const gaugePodGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.12, 0],
        [L.rGauge * 1.12, 0.06 * S],
        [L.rGauge * 0.98, 0.075 * S],
        [0, 0.075 * S]
    ], 16);
    gaugePodGeo.rotateX(Math.PI * 0.5);
    const gaugePod = makeMesh('ht_pressure_gauge_pod', gaugePodGeo, matMetal);
    gaugePod.position.set(-0.34 * S, L.axleY + 0.34 * S, L.housingZ + L.housingD * 0.5 - 0.02 * S);
    animGroup.add(gaugePod);
    gaugePodGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_ht_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HL-9', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('ht_gauge_dial_decal', gaugePod, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const matStencil = makeCanvasDecal('mat_ht_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A202B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(10, 10, w - 20, 14);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HARDLIGHT-V1', w * 0.5, h * 0.62, w * 0.86);
        ctx2d.fillStyle = '#9AA8B8';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('CAUTION // PLASMA FLUX', w * 0.5, h * 0.88, w * 0.88);
    }, {
        width: 256,
        height: 128,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('ht_rear_stencil_decal', housing, matStencil, [0.42 * S, 0.20 * S], {
        face: '-z',
        offsetUV: [0, 0.20 * S],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.036 * S], [0.044 * S, 0.056 * S], [0, 0.056 * S]], 10);
    const beaconBase = makeMesh('ht_beacon_pedestal', beaconBaseGeo, matFrame);
    beaconBase.position.set(0.30 * S, L.axleY + L.housingH * 0.5 - 0.01 * S, L.housingZ + 0.14 * S);
    const beaconOrb = makeMesh('ht_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matCore, false);
    beaconOrb.position.set(0.30 * S, L.axleY + L.housingH * 0.5 + 0.062 * S, L.housingZ + 0.14 * S);
    animGroup.add(beaconBase, beaconOrb);
    beaconBaseGeo.dispose();

    // ---- 10. Hardware Sockets & Analytical Physics Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.axleY, L.housingZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.axleY, L.housingZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', corePivot, [0, 0, L.nozzleTipLocalZ], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(baseSlab, { name: 'col_ht_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(housing, { name: 'col_ht_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(nozzleBell, { name: 'col_ht_nozzle', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'mechanism' });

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