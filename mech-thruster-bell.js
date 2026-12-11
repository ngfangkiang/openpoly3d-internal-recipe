// Asset: mech_thruster_bell | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Parabolic double-walled mech thruster bell with counter-rotating containment ring, throat impeller, vectoring petals & cryo manifold.

export const meta = {
    id: 'mech_thruster_bell',
    name: 'Mech Thruster Bell',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['mech', 'thruster', 'nozzle', 'rocket', 'propulsion', 'space', 'machinery', 'sci-fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titan', options: ['orbital_titan', 'hazard_forge', 'stealth_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        petalCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        bellLengthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Titan Thruster',
            values: { colorway: 'orbital_titan', accentColor: '', petalCount: 8, bellLengthRatio: 1.0, hasArmorShroud: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Vernier',
            values: { colorway: 'hazard_forge', accentColor: '', petalCount: 6, bellLengthRatio: 0.85, hasArmorShroud: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 12-Petal Booster',
            values: { colorway: 'stealth_cobalt', accentColor: '', petalCount: 12, bellLengthRatio: 1.2, hasArmorShroud: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Afterburner Active',
            values: { colorway: 'orbital_titan', accentColor: '#00E5FF', petalCount: 8, bellLengthRatio: 1.05, hasArmorShroud: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Cryo Test Rig',
            values: { colorway: 'hazard_forge', accentColor: '#FF9E2C', petalCount: 10, bellLengthRatio: 0.95, hasArmorShroud: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_reactor_core', 'mech_hydraulic_shoulder', 'orbital_cryo_manifold', 'mech_stabilizer_fin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titan', 'hazard_forge', 'stealth_cobalt'], 'orbital_titan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const petalCount = clampInt(options.petalCount, 6, 12, 8);
    const bellLengthRatio = clamp(options.bellLengthRatio, 0.85, 1.2, 1.0);
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, petalCount, bellLengthRatio, hasArmorShroud, nightMode, scale: S });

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
        orbital_titan: { armor: '#DCE4EC', bell: '#7B8898', frame: '#3A414A', chrome: '#D4A24C', base: '#252932', glow: '#00E5FF' },
        hazard_forge: { armor: '#D9822B', bell: '#687382', frame: '#343A42', chrome: '#B8C4D0', base: '#22262E', glow: '#FF9E2C' },
        stealth_cobalt: { armor: '#2F5588', bell: '#5A677A', frame: '#2B313B', chrome: '#C8D4E0', base: '#1E222A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bellLen = 0.86 * bellLengthRatio * S;
    const L = strictLayout({
        S,
        petalCount,
        hasArmorShroud,
        baseW: 1.38 * S,
        baseH: 0.16 * S,
        baseD: 1.42 * S,
        axleY: 0.78 * S,
        housingW: 0.86 * S,
        housingH: 0.74 * S,
        housingD: 0.62 * S,
        housingZ: -0.34 * S,
        housingFrontZ: -0.03 * S,
        housingRearZ: -0.65 * S,
        bellStartZ: -0.06 * S,
        bellLen,
        bellExitZ: -0.06 * S + bellLen,
        rThroatInner: 0.20 * S,
        rThroatOuter: 0.29 * S,
        rExitInner: 0.44 * S,
        rExitOuter: 0.50 * S,
        rotorZ: 0.14 * S,
        coreZ: 0.04 * S,
        ringZ: -0.06 * S + bellLen * 0.34,
        collarZ: -0.06 * S + bellLen * 0.22,
        rRingInner: 0.38 * S,
        rRingOuter: 0.45 * S,
        rFlange: 0.15 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_thruster_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_thruster_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_thruster_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.30, hdrMetalness: 0.58, microKind: 'panel_lines'
    });
    const matBell = makeMat('mat_thruster_bell', 'secondary_trim', {
        color: pal.bell, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z', microKind: 'metal'
    });
    const matChrome = makeMat('mat_thruster_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_thruster_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_thruster_armor) matByName.mat_thruster_armor.color.set(p.armor);
        if (matByName.mat_thruster_bell) matByName.mat_thruster_bell.color.set(p.bell);
        if (matByName.mat_thruster_frame) matByName.mat_thruster_frame.color.set(p.frame);
        if (matByName.mat_thruster_chrome) matByName.mat_thruster_chrome.color.set(p.chrome);
        if (matByName.mat_thruster_core) {
            matByName.mat_thruster_core.color.set(g);
            setDayEmissive(matByName.mat_thruster_core, g, 0.38);
            setNightEmissive(matByName.mat_thruster_core, g, 1.65);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'thruster_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth, 0.96)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, -0.08 * S);
    animGroup.add(baseSlab);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.09 * S, L.baseD * 0.84, 0.018 * S, 2, L.smooth));
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`thruster_skid_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matFrame);
        rail.position.set(sx * 0.46 * S, L.baseH + 0.035 * S, -0.08 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const boltGeo = makeRoundedBox(0.062 * S, 0.038 * S, 0.062 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`thruster_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.015 * S, -0.08 * S + sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const cradlePoints = [
        [-0.36 * S, 0], [0.36 * S, 0], [0.44 * S, 0.14 * S], [0.32 * S, 0.44 * S],
        [0.18 * S, 0.44 * S], [0.14 * S, 0.30 * S], [-0.14 * S, 0.30 * S],
        [-0.18 * S, 0.44 * S], [-0.32 * S, 0.44 * S], [-0.44 * S, 0.14 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePoints, 0.12 * S, 0.014 * S, { axis: 'z', bevelSegments: 2 }));
    for (const [idx, zPos] of [-0.50 * S, -0.14 * S].entries()) {
        const cradle = makeMesh(`thruster_cradle_saddle_${idx + 1}`, cradleGeo, matFrame);
        cradle.position.set(0, L.baseH - 0.01 * S, zPos);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const housing = markNamedPart(makeMesh(
        'thruster_combustion_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.055 * S, 2, L.smooth)),
        matFrame
    ));
    housing.position.set(0, L.axleY, L.housingZ);
    animGroup.add(housing);

    const rearBulkhead = markNamedPart(makeMesh(
        'thruster_rear_bulkhead',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.68 * S, 0.56 * S, 0.10 * S, 0.065 * S, 0.042 * S, 0.014 * S, { upAxis: '-z' })),
        matArmor
    ));
    rearBulkhead.position.set(0, L.axleY, L.housingRearZ - 0.035 * S);
    animGroup.add(rearBulkhead);

    const matStencil = makeCanvasDecal('mat_thruster_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93C';
        for (let i = -4; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 16, 42);
            ctx2d.lineTo(i * 44 - 38, 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 56, w - 36, h - 74);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('VT-09 BELL', w * 0.5, 134, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('EXHAUST CLEAR', w * 0.5, 188, w - 64);
    }, { width: 384, height: 256, roughness: 0.55, metalness: 0.10 });
    mountSurfaceDecal('thruster_rear_stencil', rearBulkhead, matStencil, [0.46 * S, 0.30 * S], {
        face: '-z', surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.042 * S, parent: animGroup
    });

    const finGeo = makeRoundedBox(0.66 * S, 0.028 * S, 0.068 * S, 0.007 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`thruster_dorsal_heatsink_${i + 1}`, finGeo, matBell);
        fin.position.set(0, L.axleY + L.housingH * 0.5 + 0.024 * S, L.housingZ - 0.16 * S + i * 0.105 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange, 0], [L.rFlange, 0.042 * S],
        [L.rFlange * 0.74, 0.042 * S], [L.rFlange * 0.74, 0.17 * S],
        [L.rFlange * 0.92, 0.17 * S], [L.rFlange * 0.92, 0.21 * S], [0, 0.21 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`thruster_intake_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.housingW * 0.48), L.axleY - 0.04 * S, L.housingZ - 0.04 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const bellSeg = lodSeg(24, 14);
    const bellProfile = [
        [0, 0],
        [L.rThroatInner, 0],
        [L.rThroatInner * 0.92, L.bellLen * 0.14],
        [L.rThroatInner * 1.15, L.bellLen * 0.34],
        [L.rExitInner * 0.80, L.bellLen * 0.62],
        [L.rExitInner * 0.94, L.bellLen * 0.86],
        [L.rExitInner, L.bellLen - 0.012 * S],
        [L.rExitOuter, L.bellLen],
        [L.rExitOuter * 0.96, L.bellLen * 0.84],
        [L.rExitOuter * 0.86, L.bellLen * 0.68],
        [L.rExitOuter * 0.90, L.bellLen * 0.64],
        [L.rExitOuter * 0.82, L.bellLen * 0.58],
        [L.rExitOuter * 0.72, L.bellLen * 0.40],
        [L.rThroatOuter * 1.16, L.bellLen * 0.26],
        [L.rThroatOuter * 1.24, L.bellLen * 0.20],
        [L.rThroatOuter * 1.14, L.bellLen * 0.14],
        [L.rThroatOuter, 0.02 * S],
        [L.rThroatOuter * 1.12, 0],
        [0, 0]
    ];
    const bellGeo = makeLatheProfile(bellProfile, bellSeg, null, 28);
    bellGeo.rotateX(Math.PI * 0.5);
    const bellMesh = markNamedPart(makeMesh('thruster_parabolic_bell', bellGeo, matBell));
    bellMesh.position.set(0, L.axleY, L.bellStartZ);
    animGroup.add(bellMesh);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axleY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rThroatInner * 0.72, 0.024 * S, 8, lodSeg(18, 12));
    corePivot.add(makeMesh('thruster_plasma_ring', coreRingGeo, matGlow, false));
    coreRingGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const noseConeGeo = makeLatheProfile([
        [0, -0.08 * S], [0.075 * S, -0.08 * S], [0.068 * S, 0.03 * S], [0.036 * S, 0.12 * S], [0, 0.16 * S]
    ], lodSeg(12, 8));
    noseConeGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('thruster_impeller_cone', noseConeGeo, matChrome)));
    noseConeGeo.dispose();

    const bladeGeo = makeRoundedBox(0.024 * S, L.rThroatInner * 0.74, 0.065 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < petalCount; i++) {
        const ang = (i / petalCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.name = `thruster_impeller_slot_${i + 1}`;
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`thruster_impeller_blade_${i + 1}`, bladeGeo, matChrome);
        blade.position.set(0, L.rThroatInner * 0.44, 0);
        blade.rotation.y = 0.42;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.axleY, L.ringZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringBandGeo = new THREE.TorusGeometry(L.rRingOuter, 0.032 * S, 8, lodSeg(24, 14));
    ringOuterPivot.add(markNamedPart(makeMesh('thruster_containment_ring', ringBandGeo, matChrome)));
    ringBandGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.085 * S, 0.095 * S, 0.012 * S, 1, 2.5));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const lug = makeMesh(`thruster_ring_lug_${i + 1}`, lugGeo, matBell);
        lug.position.set(Math.cos(ang) * L.rRingOuter, Math.sin(ang) * L.rRingOuter, 0);
        lug.rotation.z = ang - Math.PI * 0.5;
        ringOuterPivot.add(lug);
    }
    lugGeo.dispose();

    const petalLen = L.bellLen * 0.46;
    const petalW = Math.min(0.24 * S, (Math.PI * 2 * L.rExitOuter * 0.72) / petalCount);
    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(petalW, 0.038 * S, petalLen, 0.010 * S, 2, L.smooth, 0.82));
    const petalMidZ = L.bellStartZ + L.bellLen * 0.70;
    const petalRadius = L.rExitOuter * 0.90;
    const bellSlope = Math.atan2(L.rExitOuter - L.rThroatOuter * 1.24, L.bellLen * 0.76);
    for (let i = 0; i < petalCount; i++) {
        const ang = (i / petalCount) * Math.PI * 2 + Math.PI / petalCount;
        const holder = new THREE.Group();
        holder.name = `thruster_petal_mount_${i + 1}`;
        holder.position.set(0, L.axleY, petalMidZ);
        holder.rotation.z = ang;
        const petal = makeMesh(`thruster_vector_petal_${i + 1}`, petalGeo, matArmor);
        petal.position.set(0, petalRadius, 0);
        petal.rotation.x = -bellSlope;
        holder.add(petal);
        animGroup.add(holder);
    }
    petalGeo.dispose();

    for (const [idx, angDeg] of [40, 140, 220, 320].entries()) {
        const rad = (angDeg * Math.PI) / 180;
        const pA = [Math.cos(rad) * 0.36 * S, L.axleY + Math.sin(rad) * 0.31 * S, L.housingFrontZ - 0.02 * S];
        const pB = [Math.cos(rad) * (L.rThroatOuter * 1.15), L.axleY + Math.sin(rad) * (L.rThroatOuter * 1.15), L.collarZ];
        makeStrutBetween(`thruster_gimbal_actuator_${idx + 1}`, pA, pB, [0.034 * S, 0.024 * S], matChrome, {
            embed: 0.022 * S, radialSeg: 10, parent: animGroup
        });
    }

    const teleBox = markNamedPart(makeMesh(
        'thruster_telemetry_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.34 * S, 0.34 * S, 0.024 * S, 2, L.smooth)),
        matArmor
    ));
    teleBox.position.set(L.housingW * 0.5 + 0.08 * S, L.axleY + 0.16 * S, L.housingZ + 0.06 * S);
    animGroup.add(teleBox);

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.028 * S], [0.095 * S, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(16, 10));
    gaugeBezelGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBezel = makeMesh('thruster_pressure_bezel', gaugeBezelGeo, matChrome);
    gaugeBezel.position.set(L.housingW * 0.5 + 0.175 * S, L.axleY + 0.18 * S, L.housingZ + 0.06 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_thruster_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.22); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20
    });
    mountSurfaceDecal('thruster_pressure_gauge', gaugeBezel, matGauge, [0.17 * S, 0.17 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const cryoPipeGeo = makeTaperedTube([
        [-L.housingW * 0.46, L.axleY + 0.22 * S, L.housingZ + 0.04 * S],
        [-L.housingW * 0.58, L.axleY + 0.20 * S, L.housingFrontZ + 0.02 * S],
        [-L.rThroatOuter * 1.48, L.axleY + 0.14 * S, L.collarZ - 0.02 * S],
        [-L.rThroatOuter * 1.12, L.axleY + 0.12 * S, L.collarZ + 0.04 * S]
    ], 0.036 * S, lodSeg(16, 10), 10);
    animGroup.add(markNamedPart(makeMesh('thruster_cryo_feed_pipe', cryoPipeGeo, matChrome)));
    cryoPipeGeo.dispose();

    const beaconBase = makeMesh(
        'thruster_beacon_mount',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.038 * S], [0.048 * S, 0.062 * S], [0, 0.062 * S]], 10),
        matFrame
    );
    beaconBase.position.set(-0.28 * S, L.axleY + L.housingH * 0.5 - 0.01 * S, L.housingZ - 0.18 * S);
    const beaconDome = makeMesh('thruster_status_beacon', new THREE.SphereGeometry(0.056 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.28 * S, L.axleY + L.housingH * 0.5 + 0.068 * S, L.housingZ - 0.18 * S);
    animGroup.add(beaconBase, beaconDome);

    if (hasArmorShroud) {
        const cowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.16 * S, L.bellLen * 0.62, 0.036 * S, 2, L.smooth, 0.86));
        const dorsalCowl = markNamedPart(makeMesh('thruster_dorsal_cowl', cowlGeo, matArmor));
        dorsalCowl.position.set(0, L.axleY + L.rExitOuter + 0.05 * S, L.bellStartZ + L.bellLen * 0.38);
        dorsalCowl.rotation.x = -0.10;
        animGroup.add(dorsalCowl);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `thruster_cowl_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.30 * S, L.axleY + L.housingH * 0.44, L.housingFrontZ - 0.04 * S],
                [sx * 0.28 * S, L.axleY + L.rExitOuter + 0.04 * S, L.bellStartZ + L.bellLen * 0.24],
                0.028 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const vanePoints = [[0, 0], [0.22 * S, 0.04 * S], [0.26 * S, 0.28 * S], [0.06 * S, 0.36 * S], [0, 0.32 * S]];
        const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vanePoints, 0.036 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
        for (const sx of [-1, 1]) {
            const vane = makeMesh(`thruster_side_vane_${sx > 0 ? 'l' : 'r'}`, vaneGeo, matArmor);
            vane.position.set(sx * (L.rExitOuter + 0.06 * S), L.axleY - 0.16 * S, L.bellStartZ + L.bellLen * 0.34);
            animGroup.add(vane);
        }
        vaneGeo.dispose();
    }

    addSocket('port_a', animGroup, [-L.housingW * 0.48 - 0.21 * S, L.axleY - 0.04 * S, L.housingZ - 0.04 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.housingW * 0.48 + 0.21 * S, L.axleY - 0.04 * S, L.housingZ - 0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.axleY, L.bellExitZ], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([baseSlab, housing], { name: 'col_thruster_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bellMesh, { name: 'col_thruster_bell', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'mechanism' });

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