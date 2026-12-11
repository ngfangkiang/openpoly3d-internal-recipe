// Asset: mech_chest_core_reactor | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Concentric counter-rotating mech chest core reactor with articulated blast shutters, dorsal coolant manifolds, and diagnostic telemetry.

export const meta = {
    id: 'mech_chest_core_reactor',
    name: 'Mech Chest Core Reactor',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['mech', 'reactor', 'core', 'chest', 'scifi', 'machinery', 'turbine', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_titan', options: ['titanium_titan', 'crimson_striker', 'industrial_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasBlastShutters: { type: 'boolean', group: 'structure', default: true },
        shutterOpen: { type: 'number', group: 'state', default: 0.65, min: 0, max: 1, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titanium Titan Core', values: { colorway: 'titanium_titan', accentColor: '', coilCount: 6, hasBlastShutters: true, shutterOpen: 0.65, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Exposed 4-Coil Unit', values: { colorway: 'industrial_hazard', accentColor: '', coilCount: 4, hasBlastShutters: false, shutterOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Overdrive Core', values: { colorway: 'crimson_striker', accentColor: '', coilCount: 8, hasBlastShutters: true, shutterOpen: 0.85, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Meltdown Active', values: { colorway: 'titanium_titan', accentColor: '#00E5FF', coilCount: 6, hasBlastShutters: true, shutterOpen: 1.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Bay 8-Coil Rig', values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', coilCount: 8, hasBlastShutters: false, shutterOpen: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_shoulder_plasma_cannon', 'mech_hydraulic_leg_actuator', 'mech_cockpit_head_module', 'mech_reactor_cooling_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_titan', 'crimson_striker', 'industrial_hazard'], 'titanium_titan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilCount = clampInt(options.coilCount, 4, 8, 6);
    const hasBlastShutters = options.hasBlastShutters !== undefined ? Boolean(options.hasBlastShutters) : true;
    const shutterOpen = clamp(options.shutterOpen, 0, 1, 0.65);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilCount, hasBlastShutters, shutterOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        titanium_titan: { armor: '#DCE4EC', trim: '#2F6FD6', frame: '#3A414A', metal: '#B8C4D0', brass: '#D4A24C', base: '#252932', glow: '#00E5FF' },
        crimson_striker: { armor: '#C93B4B', trim: '#EEF5FB', frame: '#2E333B', metal: '#C6D0DC', brass: '#D4A24C', base: '#20242C', glow: '#FF9E2C' },
        industrial_hazard: { armor: '#D99B26', trim: '#3A414A', frame: '#2C313A', metal: '#B8C4D0', brass: '#8E99A8', base: '#22262E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_titan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilCount,
        baseW: 1.48 * S,
        baseH: 0.18 * S,
        baseD: 0.96 * S,
        chassisW: 1.24 * S,
        chassisH: 0.96 * S,
        chassisD: 0.56 * S,
        chassisZ: -0.06 * S,
        coreY: 0.68 * S,
        bayW: 0.88 * S,
        bayH: 0.78 * S,
        bayD: 0.20 * S,
        bayRecess: 0.13 * S,
        rOuterRing: 0.31 * S,
        rInnerRing: 0.21 * S,
        rCore: 0.125 * S,
        rGlass: 0.168 * S,
        rPort: 0.13 * S,
        rGauge: 0.085 * S,
        shutterW: 0.34 * S,
        shutterH: 0.56 * S,
        shutterD: 0.055 * S,
        openRad: shutterOpen * (Math.PI * 0.54)
    });

    const bayCenterZ = L.chassisZ + L.chassisD * 0.5 + L.bayD * 0.5 - 0.01 * S;
    const coreCenterZ = bayCenterZ + L.bayD * 0.5 - L.bayRecess + 0.055 * S;
    const shutterZ = bayCenterZ + L.bayD * 0.5 + 0.042 * S;

    const matArmor = makeMat('mat_reactor_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.32, hdrMetalness: 0.68,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_reactor_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.46, metalness: 0.22, hdrMetalness: 0.52
    });
    const matFrame = makeMat('mat_reactor_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.48, hdrMetalness: 0.78,
        microKind: 'panel_lines'
    });
    const matBase = makeMat('mat_reactor_base', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matRingOuter = makeMat('mat_reactor_ring_outer', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRingInner = makeMat('mat_reactor_ring_inner', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matHardware = makeMat('mat_reactor_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_reactor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matCoreGlow = makeMat('mat_reactor_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_z',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_reactor_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerMaterialEffect(matCoreGlow, { pulseHz: 1.15, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_titan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reactor_armor) matByName.mat_reactor_armor.color.set(p.armor);
        if (matByName.mat_reactor_trim) matByName.mat_reactor_trim.color.set(p.trim);
        if (matByName.mat_reactor_frame) matByName.mat_reactor_frame.color.set(p.frame);
        if (matByName.mat_reactor_ring_outer) matByName.mat_reactor_ring_outer.color.set(p.metal);
        if (matByName.mat_reactor_ring_inner) matByName.mat_reactor_ring_inner.color.set(p.brass);
        if (matByName.mat_reactor_hardware) matByName.mat_reactor_hardware.color.set(p.brass);
        if (matByName.mat_reactor_base) matByName.mat_reactor_base.color.set(p.base);
        if (matByName.mat_reactor_core_glow) {
            matByName.mat_reactor_core_glow.color.set(g);
            setDayEmissive(matByName.mat_reactor_core_glow, g, 0.38);
            setNightEmissive(matByName.mat_reactor_core_glow, g, 1.65);
        }
        if (matByName.mat_reactor_beacon) {
            matByName.mat_reactor_beacon.color.set(g);
            setDayEmissive(matByName.mat_reactor_beacon, g, 0.28);
            setNightEmissive(matByName.mat_reactor_beacon, g, 1.45);
        }
    });

    // 1. Shock-mounted cradle base & rubber feet
    const basePlinth = markNamedPart(makeMesh(
        'reactor_cradle_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const padGeo = makeRoundedBox(0.24 * S, 0.05 * S, 0.22 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.038 * S, 0.052 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`reactor_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matFrame);
            pad.position.set(sx * (L.baseW * 0.40), L.baseH + 0.018 * S, sz * (L.baseD * 0.36));
            animGroup.add(pad);
            const bolt = makeMesh(`reactor_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.40), L.baseH + 0.048 * S, sz * (L.baseD * 0.36));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Sculpted V-tapered mech chest bulkhead & pectoral armor cheeks
    const mainChassis = markNamedPart(makeMesh(
        'reactor_chest_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.045 * S, 2, 2.45, 1.12)),
        matFrame
    ));
    mainChassis.position.set(0, L.baseH + L.chassisH * 0.5 - 0.015 * S, L.chassisZ);
    animGroup.add(mainChassis);

    const cheekProfile = [
        [0.0, 0.0], [0.22 * S, 0.04 * S], [0.28 * S, 0.52 * S],
        [0.16 * S, 0.72 * S], [0.0, 0.68 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, 0.52 * S, 0.024 * S, { axis: 'z', bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`reactor_pectoral_armor_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sx * 0.46 * S, L.baseH + 0.16 * S, L.chassisZ + 0.02 * S);
        if (sx < 0) cheek.rotation.y = Math.PI;
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const collarYoke = markNamedPart(makeMesh(
        'reactor_collar_yoke',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.14 * S, 0.46 * S, 0.028 * S, 2, 2.4, 0.90)),
        matArmor
    ));
    collarYoke.position.set(0, L.baseH + L.chassisH + 0.03 * S, L.chassisZ + 0.02 * S);
    animGroup.add(collarYoke);

    const trimCap = makeMesh(
        'reactor_collar_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.06 * S, 0.34 * S, 0.016 * S, 2, 2.5)),
        matTrim
    );
    trimCap.position.set(0, L.baseH + L.chassisH + 0.115 * S, L.chassisZ + 0.03 * S);
    animGroup.add(trimCap);

    // 3. Recessed front reactor cavity (true recessed bay, zero Z-fighting)
    const reactorBay = markNamedPart(makeMesh(
        'reactor_recessed_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.075 * S, L.bayRecess, 0.018 * S, { face: '+z' })),
        matArmor
    ));
    reactorBay.position.set(0, L.coreY, bayCenterZ);
    animGroup.add(reactorBay);

    const backPlateGeo = makeLatheProfile([
        [0, 0], [L.rOuterRing * 1.06, 0], [L.rOuterRing * 1.06, 0.028 * S],
        [L.rInnerRing * 0.72, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(20, 12));
    backPlateGeo.rotateX(Math.PI * 0.5);
    const backPlate = makeMesh('reactor_bay_backplate', backPlateGeo, matFrame);
    backPlate.position.set(0, L.coreY, bayCenterZ + L.bayD * 0.5 - L.bayRecess - 0.006 * S);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    // 4. Concentric counter-rotating containment rings & energy core
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, coreCenterZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.coilCount * 2, L.rOuterRing, L.rOuterRing * 0.84, 0.44),
        0.068 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }
    ));
    ringOuterPivot.add(markNamedPart(makeMesh('reactor_outer_gear_ring', outerCogGeo, matRingOuter)));
    outerCogGeo.dispose();

    const coilGeo = makeRoundedBox(0.056 * S, 0.088 * S, 0.086 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < L.coilCount; i++) {
        const ang = (i / L.coilCount) * Math.PI * 2;
        const rMid = L.rOuterRing * 0.78;
        const coil = makeMesh(`reactor_field_coil_${i + 1}`, coilGeo, matRingInner);
        coil.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0.014 * S);
        coil.rotation.z = ang - Math.PI * 0.5;
        ringOuterPivot.add(coil);
    }
    coilGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, coreCenterZ + 0.022 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -26, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerRimGeo = new THREE.TorusGeometry(L.rInnerRing, 0.026 * S, lodSeg(10, 6), lodSeg(24, 14));
    ringInnerPivot.add(markNamedPart(makeMesh('reactor_inner_stabilizer_ring', innerRimGeo, matRingInner)));
    innerRimGeo.dispose();

    const vaneGeo = makeRoundedBox(0.024 * S, 0.085 * S, 0.044 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < L.coilCount; i++) {
        const ang = (i / L.coilCount) * Math.PI * 2 + Math.PI / L.coilCount;
        const vane = makeMesh(`reactor_turbine_vane_${i + 1}`, vaneGeo, matRingOuter);
        vane.position.set(Math.cos(ang) * (L.rInnerRing * 0.84), Math.sin(ang) * (L.rInnerRing * 0.84), 0);
        vane.rotation.z = ang + 0.35;
        ringInnerPivot.add(vane);
    }
    vaneGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, coreCenterZ + 0.028 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    corePivot.add(markNamedPart(makeMesh('reactor_plasma_core', coreCrystalGeo, matCoreGlow, false)));
    coreCrystalGeo.dispose();

    const coreHaloGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.012 * S, 8, lodSeg(20, 12));
    corePivot.add(makeMesh('reactor_core_flux_ring', coreHaloGeo, matCoreGlow, false));
    coreHaloGeo.dispose();

    const domeGeo = new THREE.SphereGeometry(L.rGlass, lodSeg(18, 12), lodSeg(12, 8), 0, Math.PI * 2, 0, Math.PI * 0.56);
    domeGeo.rotateX(Math.PI * 0.5);
    const glassDome = markNamedPart(makeMesh('reactor_containment_dome', domeGeo, matGlass, false));
    glassDome.position.set(0, L.coreY, coreCenterZ + 0.018 * S);
    animGroup.add(glassDome);
    domeGeo.dispose();

    // 5. Optional articulated armored blast shutters (zeroed pivots + offset preview)
    if (hasBlastShutters) {
        const knuckleGeo = makeLatheProfile([[0, -0.06 * S], [0.036 * S, -0.06 * S], [0.036 * S, 0.06 * S], [0, 0.06 * S]], 10);
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW, L.shutterH, L.shutterD, 0.016 * S, 2, 2.5));
        const ribGeo = makeRoundedBox(L.shutterW * 0.72, 0.044 * S, 0.024 * S, 0.008 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hingeX = sgn * (L.bayW * 0.44);
            const sPivot = markNamedPart(mountPivotAtLocal(`shutter_${tag}_pivot`, animGroup, [hingeX, L.coreY, shutterZ], {
                role: 'blast_shutter', order: 'XYZ', axes: ['y'],
                limitsDeg: { y: sgn > 0 ? [0, 105] : [-105, 0] },
                defaultOpenRatio: shutterOpen
            }));
            const sOffset = makeOffsetGroup(sPivot, `shutter_${tag}_offset`, { rot: [0, sgn * L.openRad, 0] });

            const plate = makeMesh(`reactor_shutter_plate_${tag}`, plateGeo, matArmor);
            plate.position.set(-sgn * (L.shutterW * 0.5), 0, 0);
            sOffset.add(plate);

            for (const sy of [-0.15 * S, 0.15 * S]) {
                const rib = makeMesh(`reactor_shutter_rib_${tag}_${sy > 0 ? 'top' : 'bot'}`, ribGeo, matTrim);
                rib.position.set(-sgn * (L.shutterW * 0.5), sy, L.shutterD * 0.5 + 0.008 * S);
                sOffset.add(rib);
            }

            for (const sy of [-0.19 * S, 0.19 * S]) {
                const knuckle = makeMesh(`reactor_shutter_hinge_${tag}_${sy > 0 ? 'top' : 'bot'}`, knuckleGeo, matHardware);
                knuckle.position.set(hingeX, L.coreY + sy, shutterZ - 0.012 * S);
                animGroup.add(knuckle);
            }
        }
        knuckleGeo.dispose();
        plateGeo.dispose();
        ribGeo.dispose();
    }

    // 6. Side coolant ports (port_a / port_b) & structural braces
    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rPort * 1.24, 0], [L.rPort * 1.24, 0.042 * S],
        [L.rPort * 0.92, 0.042 * S], [L.rPort * 0.92, 0.18 * S],
        [L.rPort * 1.16, 0.18 * S], [L.rPort * 1.16, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(16, 10));
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`reactor_coolant_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHardware));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.chassisW * 0.48), L.coreY, L.chassisZ);
        animGroup.add(port);

        makeStrutBetween(
            `reactor_side_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.baseW * 0.42), L.baseH + 0.02 * S, L.chassisZ],
            [sgn * (L.chassisW * 0.50), L.coreY - 0.16 * S, L.chassisZ],
            [0.036 * S, 0.028 * S], matFrame, { embed: 0.02 * S, parent: animGroup }
        );
    }
    flangeGeo.dispose();

    // 7. Back-3/4 & Top-Down Polish + Hero Asymmetry (cooling fins, dorsal pipes, pressure gauge, left telemetry mast)
    const finGeo = makeRoundedBox(0.76 * S, 0.034 * S, 0.12 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`reactor_heat_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.22 * S + f * 0.145 * S, L.chassisZ - L.chassisD * 0.5 - 0.045 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sgn of [-1, 1]) {
        const pipeGeo = makeTaperedTube([
            [sgn * 0.34 * S, L.baseH + 0.86 * S, L.chassisZ - L.chassisD * 0.44],
            [sgn * 0.44 * S, L.baseH + 0.78 * S, L.chassisZ - L.chassisD * 0.5 - 0.14 * S],
            [sgn * 0.44 * S, L.baseH + 0.28 * S, L.chassisZ - L.chassisD * 0.5 - 0.14 * S],
            [sgn * 0.34 * S, L.baseH + 0.18 * S, L.chassisZ - L.chassisD * 0.44]
        ], 0.042 * S, 16, 10);
        animGroup.add(makeMesh(`reactor_dorsal_coolant_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matRingOuter));
        pipeGeo.dispose();
    }

    // Asymmetric top-left telemetry mast & status beacon (outside front rotary sweep)
    const mastBase = makeMesh(
        'reactor_beacon_pedestal',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.048 * S, 0.065 * S], [0, 0.065 * S]], 12),
        matFrame
    );
    mastBase.position.set(0.34 * S, L.baseH + L.chassisH + 0.09 * S, L.chassisZ - 0.04 * S);
    animGroup.add(mastBase);

    const beaconLamp = markNamedPart(makeMesh('reactor_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 8), matBeacon, false));
    beaconLamp.position.set(0.34 * S, L.baseH + L.chassisH + 0.18 * S, L.chassisZ - 0.04 * S);
    animGroup.add(beaconLamp);

    makeStrutBetween(
        'reactor_comms_antenna',
        [0.44 * S, L.baseH + L.chassisH + 0.08 * S, L.chassisZ - 0.12 * S],
        [0.48 * S, L.baseH + L.chassisH + 0.38 * S, L.chassisZ - 0.16 * S],
        [0.016 * S, 0.008 * S], matHardware, { embed: 0.02 * S, parent: animGroup }
    );

    // Rear-right circular pressure gauge housing + circle-clipped decal
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.055 * S], [0, 0.055 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('reactor_pressure_gauge_body', gaugeBodyGeo, matHardware);
    gaugeBody.position.set(-0.28 * S, L.baseH + 0.94 * S, L.chassisZ - L.chassisD * 0.5 - 0.02 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_reactor_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, -Math.PI * 0.25, Math.PI * 0.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('reactor_pressure_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 8. Front diagnostic telemetry decal on cradle plinth
    const matTelemetryDecal = makeCanvasDecal('mat_reactor_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CORE-09  98.4%', 28, 76, w - 56);
        for (let b = 0; b < 8; b++) {
            ctx2d.fillStyle = b < 6 ? glowHex : '#FF9E2C';
            ctx2d.fillRect(28 + b * 54, 102, 40, 32);
        }
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('reactor_front_telemetry', basePlinth, matTelemetryDecal, [0.46 * S, 0.13 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 9. Standard Sockets & Colliders
    addSocket('port_a', animGroup, [-(L.chassisW * 0.48 + 0.22 * S), L.coreY, L.chassisZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.chassisW * 0.48 + 0.22 * S, L.coreY, L.chassisZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.baseH + 0.52 * S, L.chassisZ - L.chassisD * 0.5 - 0.11 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(basePlinth, { name: 'col_reactor_cradle', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(mainChassis, { name: 'col_reactor_bulkhead', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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