// Asset: mech_docking_clamp | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_docking_clamp',
    name: 'Mech Docking Clamp',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'docking_clamp'],
    sceneTags: ['mech', 'docking', 'clamp', 'gantry', 'hangar', 'factory', 'machinery', 'hydraulic', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'orbital_white', 'gunmetal_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        jawOpenRatio: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasOverheadLock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Bay Clamp',
            values: { colorway: 'hazard_yellow', accentColor: '', jawOpenRatio: 0.35, teethCount: 12, hasOverheadLock: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Locked Gunmetal Clamp',
            values: { colorway: 'gunmetal_ops', accentColor: '', jawOpenRatio: 0.0, teethCount: 8, hasOverheadLock: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Wide Orbital Gantry',
            values: { colorway: 'orbital_white', accentColor: '', jawOpenRatio: 0.85, teethCount: 16, hasOverheadLock: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Dock',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', jawOpenRatio: 0.5, teethCount: 12, hasOverheadLock: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Frame Clamp',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', jawOpenRatio: 0.7, teethCount: 14, hasOverheadLock: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_rearm_crane', 'mech_fuel_umbilical', 'mech_diagnostic_console', 'heavy_assault_mech'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween, buildTelescopingPiston,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'orbital_white', 'gunmetal_ops'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const jawOpenRatio = clamp(options.jawOpenRatio, 0.0, 1.0, 0.35);
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const hasOverheadLock = options.hasOverheadLock !== undefined ? Boolean(options.hasOverheadLock) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, jawOpenRatio, teethCount, hasOverheadLock, nightMode, scale: S });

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
        hazard_yellow: { armor: '#D89B2B', trim: '#2E343E', frame: '#3B424D', gear: '#C8A252', base: '#252A32', glow: '#FF9E2C' },
        orbital_white: { armor: '#D6DEE6', trim: '#394656', frame: '#47515E', gear: '#B8C4D0', base: '#262C36', glow: '#00E5FF' },
        gunmetal_ops: { armor: '#4E5866', trim: '#262C35', frame: '#343B46', gear: '#A8B6C4', base: '#1E232A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 2.24 * S,
        baseH: 0.22 * S,
        baseD: 1.72 * S,
        deckH: 0.08 * S,
        gantryW: 1.56 * S,
        gantryH: 1.38 * S,
        gantryD: 0.72 * S,
        gantryZ: -0.34 * S,
        gearY: 1.02 * S,
        gearZ: 0.08 * S,
        rGear: 0.32 * S,
        jawPivotX: 0.64 * S,
        jawPivotY: 0.98 * S,
        jawPivotZ: 0.06 * S,
        jawOpenRad: (jawOpenRatio * 34) * Math.PI / 180,
        pistonAnchorX: 0.88 * S,
        pistonAnchorZ: -0.24 * S,
        rPin: 0.105 * S,
        rGauge: 0.125 * S,
        rFlange: 0.125 * S,
        rBeacon: 0.062 * S,
        rValve: 0.14 * S,
        dockBayZ: 0.66 * S,
        topDeckY: (0.22 + 0.08 + 1.38) * S
    });

    const matBase = makeMat('mat_clamp_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_clamp_rubber', 'secondary_trim', {
        color: '#1F2329', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_clamp_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_clamp_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.32, hdrMetalness: 0.55, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_clamp_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matGearZ = makeMat('mat_clamp_gear_z', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matValveY = makeMat('mat_clamp_valve_y', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_clamp_chrome', 'metal_hardware', {
        color: '#D8E2EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_clamp_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_clamp_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clamp_armor) matByName.mat_clamp_armor.color.set(p.armor);
        if (matByName.mat_clamp_trim) matByName.mat_clamp_trim.color.set(p.trim);
        if (matByName.mat_clamp_frame) matByName.mat_clamp_frame.color.set(p.frame);
        if (matByName.mat_clamp_gear_z) matByName.mat_clamp_gear_z.color.set(p.gear);
        if (matByName.mat_clamp_valve_y) matByName.mat_clamp_valve_y.color.set(p.gear);
        if (matByName.mat_clamp_base) matByName.mat_clamp_base.color.set(p.base);
        if (matByName.mat_clamp_beacon) {
            matByName.mat_clamp_beacon.color.set(g);
            setDayEmissive(matByName.mat_clamp_beacon, g, 0.32);
            setNightEmissive(matByName.mat_clamp_beacon, g, 1.65);
        }
    });

    // ---- 1. Primary Anchored Plinth & Stepped Docking Pad ----
    const baseGroup = makeGroup('clamp_base_assembly');
    animGroup.add(baseGroup);

    const basePlinth = markNamedPart(makeMesh(
        'clamp_anchor_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.45)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(basePlinth);

    const deckPlate = markNamedPart(makeMesh(
        'clamp_docking_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.18 * S, L.deckH, L.baseD - 0.16 * S, 0.024 * S, 2, 2.5)),
        matTrim
    ));
    deckPlate.position.set(0, L.baseH + L.deckH * 0.5, 0);
    baseGroup.add(deckPlate);

    const matHazardDeck = makeCanvasDecal('mat_clamp_hazard_deck', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A42B';
        for (let i = -h; i < w + h; i += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 24, 0);
            ctx2d.lineTo(i - h + 24, h);
            ctx2d.lineTo(i - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#191D24';
        ctx2d.fillRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56);
        ctx2d.strokeStyle = '#E0A42B';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MECH BAY 04', w * 0.5, h * 0.5, w * 0.50);
    }, { width: 512, height: 192, roughness: 0.72, metalness: 0.06, transparent: false });

    mountSurfaceDecal('clamp_hazard_strip', deckPlate, matHazardDeck, [1.56 * S, 0.44 * S], {
        face: '+y',
        offsetUV: [0, -0.44 * S],
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.025 * S], [0.036 * S, 0.036 * S], [0.036 * S, 0.055 * S], [0, 0.055 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`clamp_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH - 0.008 * S, sz * (L.baseD * 0.41));
            baseGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // ---- 2. Heavy Twin-Column Gantry & Recessed Hydraulic Core ----
    const gantryGroup = makeGroup('clamp_gantry_structure');
    animGroup.add(gantryGroup);

    const coreHousing = markNamedPart(makeMesh(
        'clamp_core_housing',
        bakeConvexEdgeHighlight(makeRecessedPanel(1.04 * S, 1.16 * S, L.gantryD, 0.11 * S, 0.10 * S, 0.022 * S, { upAxis: '+z' })),
        matFrame
    ));
    coreHousing.position.set(0, L.baseH + L.deckH + 0.56 * S, L.gantryZ);
    gantryGroup.add(coreHousing);

    const colProfile = [
        [-0.36 * S, 0],
        [0.34 * S, 0],
        [0.30 * S, 0.84 * S],
        [0.18 * S, L.gantryH],
        [-0.24 * S, L.gantryH],
        [-0.36 * S, 0.42 * S]
    ];
    const colGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(colProfile, 0.30 * S, 0.022 * S, {
        axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const col = markNamedPart(makeMesh(`clamp_gantry_column_${tag}`, colGeo, matArmor));
        col.position.set(sgn * 0.62 * S, L.baseH + L.deckH - 0.02 * S, L.gantryZ);
        gantryGroup.add(col);

        const gusset = makeMesh(
            `clamp_front_gusset_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.34 * S, 0.32 * S, 0.02 * S, 2, 2.4, 0.72)),
            matTrim
        );
        gusset.position.set(sgn * 0.62 * S, L.baseH + L.deckH + 0.15 * S, L.gantryZ + 0.34 * S);
        gantryGroup.add(gusset);
    }
    colGeo.dispose();

    const bridgeHeader = markNamedPart(makeMesh(
        'clamp_bridge_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.gantryW + 0.06 * S, 0.24 * S, 0.56 * S, 0.032 * S, 2, 2.5)),
        matArmor
    ));
    bridgeHeader.position.set(0, L.topDeckY - 0.10 * S, L.gantryZ - 0.02 * S);
    gantryGroup.add(bridgeHeader);

    // Rear radiator fins & armored power box (Back 3/4 polish)
    const rearPowerBox = markNamedPart(makeMesh(
        'clamp_rear_power_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.76 * S, 0.26 * S, 0.028 * S, 2, 2.5)),
        matTrim
    ));
    rearPowerBox.position.set(0, L.baseH + L.deckH + 0.44 * S, L.gantryZ - L.gantryD * 0.5 - 0.10 * S);
    gantryGroup.add(rearPowerBox);

    const finGeo = makeRoundedBox(0.72 * S, 0.032 * S, 0.09 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const fin = makeMesh(`clamp_radiator_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + L.deckH + 0.18 * S + i * 0.115 * S, L.gantryZ - L.gantryD * 0.5 - 0.23 * S);
        gantryGroup.add(fin);
    }
    finGeo.dispose();

    const matRearStencil = makeCanvasDecal('mat_clamp_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E0A42B';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E0A42B';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH PRESSURE', w * 0.5, h * 0.40, w * 0.84);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('420 BAR · LOCK', w * 0.5, h * 0.70, w * 0.84);
    }, { width: 384, height: 192, roughness: 0.62, metalness: 0.08, transparent: false });

    mountSurfaceDecal('clamp_rear_warning_plate', bridgeHeader, matRearStencil, [0.58 * S, 0.16 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // Top lifting lugs (Top-down polish)
    const lugGeo = new THREE.TorusGeometry(0.055 * S, 0.016 * S, 8, 14);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`clamp_lifting_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matChrome);
        lug.position.set(sx * 0.60 * S, L.topDeckY + 0.03 * S, L.gantryZ - 0.02 * S);
        gantryGroup.add(lug);
    }
    lugGeo.dispose();

    // ---- 3. Central Continuous Rotary Drive Gear (Mandatory gear_pivot) ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearY, L.gearZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rGear, L.rGear * 0.78, 0.46),
        0.11 * S,
        0.014 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('clamp_drive_gear', cogGeo, matGearZ)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.09 * S], [0.125 * S, -0.09 * S], [0.125 * S, 0.075 * S], [0.085 * S, 0.10 * S], [0, 0.10 * S]
    ], 14);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('clamp_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    const gearRingGeo = new THREE.TorusGeometry(L.rGear * 0.52, 0.018 * S, 8, 18);
    const gearRing = makeMesh('clamp_gear_inner_ring', gearRingGeo, matTrim);
    gearRing.position.set(0, 0, 0.056 * S);
    gearPivot.add(gearRing);
    gearRingGeo.dispose();

    // ---- 4. Articulated Twin Docking Claws + Telescoping Hydraulic Pistons ----
    const trunnionGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rPin, -0.22 * S], [L.rPin, 0.22 * S], [0, 0.22 * S]
    ], 14);
    const jawHosts = {};

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jawPivot = markNamedPart(mountPivotAtLocal(`clamp_jaw_${tag}_pivot`, animGroup, [sgn * L.jawPivotX, L.jawPivotY, L.jawPivotZ], {
            role: 'clamp_jaw',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [-12, 38] } : { y: [-38, 12] }
        }));
        const jawHost = makeOffsetGroup(jawPivot, `clamp_jaw_${tag}_offset`, {
            rot: [0, sgn * L.jawOpenRad, 0]
        });
        jawHosts[tag] = jawHost;

        const trunnion = makeMesh(`clamp_trunnion_${tag}`, trunnionGeo, matChrome);
        jawHost.add(trunnion);

        const armShoulder = markNamedPart(makeMesh(
            `clamp_jaw_arm_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.34 * S, 0.56 * S, 0.03 * S, 2, 2.5)),
            matArmor
        ));
        armShoulder.position.set(sgn * 0.04 * S, 0, 0.28 * S);
        jawHost.add(armShoulder);

        const armFore = markNamedPart(makeMesh(
            `clamp_jaw_fore_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.28 * S, 0.44 * S, 0.026 * S, 2, 2.5)),
            matFrame
        ));
        armFore.position.set(-sgn * 0.08 * S, 0, 0.66 * S);
        armFore.rotation.y = -sgn * 0.44;
        jawHost.add(armFore);

        const gripPad = makeMesh(
            `clamp_grip_pad_${tag}`,
            makeRoundedBox(0.08 * S, 0.24 * S, 0.34 * S, 0.016 * S, 2, 2.4),
            matRubber
        );
        gripPad.position.set(-sgn * 0.16 * S, 0, 0.64 * S);
        gripPad.rotation.y = -sgn * 0.44;
        jawHost.add(gripPad);

        const sensorStrip = makeMesh(
            `clamp_jaw_sensor_${tag}`,
            makeRoundedBox(0.032 * S, 0.18 * S, 0.14 * S, 0.008 * S, 1, 2.5),
            matGlow,
            false
        );
        sensorStrip.position.set(sgn * 0.15 * S, 0, 0.36 * S);
        jawHost.add(sensorStrip);

        const pistonBracket = makeMesh(
            `clamp_piston_mount_${tag}`,
            makeRoundedBox(0.14 * S, 0.16 * S, 0.16 * S, 0.02 * S, 1, 2.5),
            matTrim
        );
        pistonBracket.position.set(sgn * L.pistonAnchorX, L.jawPivotY, L.pistonAnchorZ);
        animGroup.add(pistonBracket);
    }
    trunnionGeo.dispose();

    animGroup.updateMatrixWorld(true);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `jaw_piston_${tag}`,
            animGroup,
            [sgn * L.pistonAnchorX, L.jawPivotY, L.pistonAnchorZ],
            jawHosts[tag],
            [sgn * 0.14 * S, 0, 0.34 * S],
            [0.052 * S, 0.032 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.45 }
        );
    }

    // ---- 5. Asymmetric Focal Details: Left Telemetry Console & Right Hydraulic Manifold ----
    // Left (+X): Diagnostic Control Console & Status Beacon
    const consolePedestal = markNamedPart(makeMesh(
        'clamp_console_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.72 * S, 0.30 * S, 0.026 * S, 2, 2.5)),
        matTrim
    ));
    consolePedestal.position.set(0.98 * S, L.baseH + L.deckH + 0.35 * S, 0.24 * S);
    animGroup.add(consolePedestal);

    const consoleHead = markNamedPart(makeMesh(
        'clamp_console_head',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.28 * S, 0.24 * S, 0.024 * S, 2, 2.5)),
        matArmor
    ));
    consoleHead.position.set(0.98 * S, L.baseH + L.deckH + 0.78 * S, 0.26 * S);
    consoleHead.rotation.x = -0.34;
    animGroup.add(consoleHead);

    const matScreen = makeCanvasDecal('mat_clamp_console_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CLAMP LOCK', 24, 52, w - 48);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(24, 78, w * 0.58, 22);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('HYD: 98% OK', 24, 146, w - 48);
    }, {
        width: 256, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('clamp_console_display', consoleHead, matScreen, [0.28 * S, 0.19 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        parent: consoleHead
    });

    const mastPole = makeStrutBetween(
        'clamp_telemetry_mast',
        [1.06 * S, L.baseH + L.deckH + 0.66 * S, 0.16 * S],
        [1.06 * S, L.topDeckY + 0.26 * S, 0.16 * S],
        [0.022 * S, 0.014 * S],
        matChrome,
        { parent: animGroup, embed: 0.02 * S }
    );
    const mastBeacon = makeMesh('clamp_mast_beacon', new THREE.SphereGeometry(L.rBeacon * 0.72, 10, 8), matGlow, false);
    mastBeacon.position.set(1.06 * S, L.topDeckY + 0.29 * S, 0.16 * S);
    animGroup.add(mastBeacon);

    // Right (-X): Hydraulic Manifold, Circular Pressure Gauge, Pipe Flanges & Override Valve Wheel
    const manifoldBox = markNamedPart(makeMesh(
        'clamp_hydraulic_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.56 * S, 0.44 * S, 0.028 * S, 2, 2.5)),
        matFrame
    ));
    manifoldBox.position.set(-0.92 * S, L.baseH + L.deckH + 0.30 * S, -0.20 * S);
    animGroup.add(manifoldBox);

    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.06 * S], [L.rGauge * 0.90, 0.072 * S], [0, 0.072 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('clamp_pressure_gauge_body', gaugeBodyGeo, matTrim);
    gaugeBody.position.set(-0.92 * S, L.baseH + L.deckH + 0.42 * S, 0.02 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matDial = makeCanvasDecal('mat_clamp_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E0A42B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.85, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const dialSize = L.rGauge * 2 * 0.88;
    mountSurfaceDecal('clamp_pressure_dial', gaugeBody, matDial, [dialSize, dialSize], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const pipeFlangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange * 1.28, 0], [L.rFlange * 1.28, 0.04 * S],
        [L.rFlange, 0.04 * S], [L.rFlange, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const portL = makeMesh('clamp_pipe_port_a', pipeFlangeGeo, matFrame);
    portL.rotation.z = Math.PI * 0.5;
    portL.position.set(-1.06 * S, L.baseH + L.deckH + 0.22 * S, -0.32 * S);
    const portR = makeMesh('clamp_pipe_port_b', pipeFlangeGeo, matFrame);
    portR.rotation.z = Math.PI * 0.5;
    portR.position.set(-1.06 * S, L.baseH + L.deckH + 0.22 * S, -0.06 * S);
    animGroup.add(portL, portR);
    pipeFlangeGeo.dispose();

    // Curved hydraulic conduit hose connecting manifold into main gantry
    const hoseGeo = makeTaperedTube([
        [-0.92 * S, L.baseH + L.deckH + 0.54 * S, -0.26 * S],
        [-0.92 * S, L.baseH + L.deckH + 0.78 * S, -0.34 * S],
        [-0.72 * S, L.baseH + L.deckH + 0.84 * S, -0.36 * S]
    ], [0.036 * S, 0.036 * S, 0.036 * S], 10, 8);
    animGroup.add(makeMesh('clamp_hydraulic_hose', hoseGeo, matRubber));
    hoseGeo.dispose();

    // Secondary Rotary Node: Manual Override Valve Wheel (rotor_pivot)
    const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-0.92 * S, L.baseH + L.deckH + 0.66 * S, -0.14 * S], {
        role: 'valve_wheel',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 8, 16);
    valveRimGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(makeMesh('clamp_valve_rim', valveRimGeo, matValveY));
    valveRimGeo.dispose();
    const valveSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    const spokeA = makeMesh('clamp_valve_spoke_a', valveSpokeGeo, matFrame);
    const spokeB = makeMesh('clamp_valve_spoke_b', valveSpokeGeo, matFrame);
    spokeB.rotation.y = Math.PI * 0.5;
    valvePivot.add(spokeA, spokeB);
    valveSpokeGeo.dispose();
    const valveStem = makeStrutBetween(
        'clamp_valve_stem',
        [-0.92 * S, L.baseH + L.deckH + 0.54 * S, -0.14 * S],
        [-0.92 * S, L.baseH + L.deckH + 0.66 * S, -0.14 * S],
        [0.024 * S, 0.024 * S],
        matChrome,
        { parent: animGroup, embed: 0.015 * S }
    );

    // ---- 6. Optional Structure Knob: Overhead Magnetic Lock Arch & Beacons ----
    if (hasOverheadLock) {
        const archGroup = makeGroup('clamp_overhead_arch');
        animGroup.add(archGroup);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const riser = makeMesh(
                `clamp_arch_riser_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.42 * S, 0.24 * S, 0.024 * S, 2, 2.5)),
                matTrim
            );
            riser.position.set(sgn * 0.48 * S, L.topDeckY + 0.18 * S, L.gantryZ + 0.04 * S);
            archGroup.add(riser);
        }

        const canopyBeam = markNamedPart(makeMesh(
            'clamp_overhead_lock_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.18 * S, 0.62 * S, 0.028 * S, 2, 2.5)),
            matArmor
        ));
        canopyBeam.position.set(0, L.topDeckY + 0.40 * S, L.gantryZ + 0.22 * S);
        archGroup.add(canopyBeam);

        const magClamp = makeMesh(
            'clamp_overhead_mag_pad',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.12 * S, 0.34 * S, 0.02 * S, 2, 2.5)),
            matFrame
        );
        magClamp.position.set(0, L.topDeckY + 0.28 * S, L.gantryZ + 0.34 * S);
        archGroup.add(magClamp);

        const beaconBaseGeo = makeLatheProfile([
            [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.036 * S], [L.rBeacon * 0.85, 0.055 * S], [0, 0.055 * S]
        ], 12);
        const beaconBase = makeMesh('clamp_top_beacon_base', beaconBaseGeo, matTrim);
        beaconBase.position.set(0, L.topDeckY + 0.48 * S, L.gantryZ + 0.26 * S);
        archGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconCore = makeMesh('clamp_top_beacon_core', new THREE.SphereGeometry(L.rBeacon * 0.78, 10, 8), matGlow, false);
        beaconCore.position.set(0, L.topDeckY + 0.56 * S, L.gantryZ + 0.26 * S);
        const beaconDome = makeMesh('clamp_top_beacon_dome', new THREE.SphereGeometry(L.rBeacon * 1.06, 12, 8), matGlass, false);
        beaconDome.position.set(0, L.topDeckY + 0.56 * S, L.gantryZ + 0.26 * S);
        archGroup.add(beaconCore, beaconDome);
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-1.24 * S, L.baseH + L.deckH + 0.22 * S, -0.32 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-1.24 * S, L.baseH + L.deckH + 0.22 * S, -0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', animGroup, [0, L.jawPivotY, L.dockBayZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([baseGroup, gantryGroup], { name: 'col_clamp_gantry', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(jawHosts.l, { name: 'col_clamp_jaw_l', type: 'box', parentNode: jawHosts.l, layer: 'mechanism' });
    addAutoCollider(jawHosts.r, { name: 'col_clamp_jaw_r', type: 'box', parentNode: jawHosts.r, layer: 'mechanism' });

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