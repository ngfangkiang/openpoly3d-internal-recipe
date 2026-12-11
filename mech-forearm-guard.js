// Asset: mech_forearm_guard | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Hard-surface mecha vambrace shield with deployable side armor flaps, energy projector core, and rear forearm cradle.

export const meta = {
    id: 'mech_forearm_guard',
    name: 'Mech Forearm Guard',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'deployable_flaps', 'energy_core'],
    sceneTags: ['shield', 'forearm_guard', 'mech', 'scifi', 'trooper', 'vambrace', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_white', options: ['aegis_white', 'vanguard_olive', 'crimson_ace'] },
        guardLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.50, max: 0.76, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.42, step: 0.04 },
        hasEnergyBlade: { type: 'boolean', group: 'structure', default: true },
        deployAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Unit-04', values: { colorway: 'aegis_white', guardLength: 0.62, guardWidth: 0.34, hasEnergyBlade: true, deployAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Vanguard Buckler', values: { colorway: 'vanguard_olive', guardLength: 0.50, guardWidth: 0.28, hasEnergyBlade: false, deployAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Crimson Assault Guard', values: { colorway: 'crimson_ace', guardLength: 0.76, guardWidth: 0.42, hasEnergyBlade: true, deployAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overdrive Night Guard', values: { colorway: 'aegis_white', guardLength: 0.68, guardWidth: 0.36, hasEnergyBlade: true, deployAmount: 1.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Breacher Plate', values: { colorway: 'vanguard_olive', guardLength: 0.56, guardWidth: 0.40, hasEnergyBlade: false, deployAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_trooper_helmet', 'mech_plasma_carbine', 'tactical_jetpack', 'cyber_mecha_walker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeCurvedPatch,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_white', 'vanguard_olive', 'crimson_ace'], 'aegis_white');
    const guardLength = clamp(options.guardLength, 0.50, 0.76, 0.62);
    const guardWidth = clamp(options.guardWidth, 0.28, 0.42, 0.34);
    const hasEnergyBlade = options.hasEnergyBlade !== undefined ? Boolean(options.hasEnergyBlade) : true;
    const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, guardLength, guardWidth, hasEnergyBlade, deployAmount, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });

    const PALETTES = {
        aegis_white: { armor: '#DCE4EC', trim: '#2F6FD6', frame: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#2E333B', leather: '#5A3A22', glow: '#00E5FF' },
        vanguard_olive: { armor: '#5C6F56', trim: '#D4A24C', frame: '#343A40', steel: '#A8B2BC', brass: '#C8923C', rubber: '#282C32', leather: '#4E3624', glow: '#FF9E2C' },
        crimson_ace: { armor: '#C93B4B', trim: '#FFF6E5', frame: '#2E323A', steel: '#C2CCD6', brass: '#D4A24C', rubber: '#262A30', leather: '#4B2E22', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_white;

    const L = strictLayout({
        S,
        guardLen: guardLength * S,
        guardW: guardWidth * S,
        halfL: guardLength * 0.5 * S,
        halfW: guardWidth * 0.5 * S,
        chassisZ: 0.058 * S,
        chassisThick: 0.036 * S,
        plateZ: 0.090 * S,
        plateThick: 0.026 * S,
        frontZ: 0.118 * S,
        rGrip: 0.019 * S,
        gripSpanX: Math.min(0.135 * S, guardWidth * 0.42 * S),
        flapSlideMax: 0.046 * S,
        hasEnergyBlade
    });

    const matArmor = makeMat('mat_mfg_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_mfg_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.40, metalness: 0.12
    });
    const matFrame = makeMat('mat_mfg_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_mfg_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_mfg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_mfg_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_mfg_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_mfg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matCore = makeMat('mat_mfg_core', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.38,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_white;
        if (matByName.mat_mfg_armor) matByName.mat_mfg_armor.color.set(p.armor);
        if (matByName.mat_mfg_trim) matByName.mat_mfg_trim.color.set(p.trim);
        if (matByName.mat_mfg_frame) matByName.mat_mfg_frame.color.set(p.frame);
        if (matByName.mat_mfg_steel) matByName.mat_mfg_steel.color.set(p.steel);
        if (matByName.mat_mfg_brass) matByName.mat_mfg_brass.color.set(p.brass);
        if (matByName.mat_mfg_core) {
            matByName.mat_mfg_core.color.set(p.glow);
            setDayEmissive(matByName.mat_mfg_core, p.glow, 0.38);
            setNightEmissive(matByName.mat_mfg_core, p.glow, 1.55);
        }
    });

    // 1. Primary Inner Mechanical Chassis & Prow/Elbow Spurs
    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.halfW * 0.56, L.halfL * 0.94],
        [0, L.halfL * 1.04],
        [L.halfW * 0.56, L.halfL * 0.94],
        [L.halfW * 0.90, L.halfL * 0.34],
        [L.halfW * 0.84, -L.halfL * 0.42],
        [L.halfW * 0.48, -L.halfL * 0.96],
        [0, -L.halfL * 1.02],
        [-L.halfW * 0.48, -L.halfL * 0.96],
        [-L.halfW * 0.84, -L.halfL * 0.42],
        [-L.halfW * 0.90, L.halfL * 0.34]
    ], L.chassisThick, 0.009 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.12);
    const chassisMesh = markNamedPart(makeMesh('guard_inner_chassis', chassisGeo, matFrame));
    chassisMesh.position.set(0, 0, L.chassisZ);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    const prowBumper = markNamedPart(makeMesh('guard_knuckle_prow', bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.halfW * 0.42, 0],
        [L.halfW * 0.42, 0],
        [L.halfW * 0.28, 0.072 * S],
        [0, 0.095 * S],
        [-L.halfW * 0.28, 0.072 * S]
    ], 0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14), matSteel));
    prowBumper.position.set(0, L.halfL * 0.84, L.chassisZ + 0.012 * S);
    animGroup.add(prowBumper);

    const elbowSpur = makeMesh('guard_elbow_spur', bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.halfW * 0.34, 0],
        [L.halfW * 0.34, 0],
        [L.halfW * 0.18, -0.078 * S],
        [0, -0.098 * S],
        [-L.halfW * 0.18, -0.078 * S]
    ], 0.036 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.12), matSteel);
    elbowSpur.position.set(0, -L.halfL * 0.86, L.chassisZ + 0.006 * S);
    animGroup.add(elbowSpur);

    // 2. Outer Ceramic Armor Plates (Upper Hero Shield + Lower Vambrace Skirt)
    const upperPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.halfW * 0.48, L.halfL * 0.78],
        [0, L.halfL * 0.90],
        [L.halfW * 0.48, L.halfL * 0.78],
        [L.halfW * 0.78, L.halfL * 0.24],
        [L.halfW * 0.68, -L.halfL * 0.08],
        [0, -L.halfL * 0.16],
        [-L.halfW * 0.68, -L.halfL * 0.08],
        [-L.halfW * 0.78, L.halfL * 0.24]
    ], L.plateThick, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const upperPlate = markNamedPart(makeMesh('guard_upper_armor', upperPlateGeo, matArmor));
    upperPlate.position.set(0, 0.012 * S, L.plateZ);
    animGroup.add(upperPlate);
    upperPlateGeo.dispose();

    const lowerPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.halfW * 0.62, -L.halfL * 0.16],
        [0, -L.halfL * 0.24],
        [L.halfW * 0.62, -L.halfL * 0.16],
        [L.halfW * 0.70, -L.halfL * 0.48],
        [L.halfW * 0.36, -L.halfL * 0.88],
        [0, -L.halfL * 0.94],
        [-L.halfW * 0.36, -L.halfL * 0.88],
        [-L.halfW * 0.70, -L.halfL * 0.48]
    ], L.plateThick * 0.92, 0.009 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const lowerPlate = markNamedPart(makeMesh('guard_lower_armor', lowerPlateGeo, matArmor));
    lowerPlate.position.set(0, 0, L.plateZ - 0.005 * S);
    animGroup.add(lowerPlate);
    lowerPlateGeo.dispose();

    const centerTrim = makeMesh('guard_center_trim', bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.halfW * 0.26, L.halfL * 0.66],
        [0, L.halfL * 0.74],
        [L.halfW * 0.26, L.halfL * 0.66],
        [L.halfW * 0.20, L.halfL * 0.36],
        [-L.halfW * 0.20, L.halfL * 0.36]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.12), matTrim);
    centerTrim.position.set(0, 0.012 * S, L.plateZ + L.plateThick * 0.5 + 0.006 * S);
    animGroup.add(centerTrim);

    const ventPanel = markNamedPart(makeMesh('guard_vent_bay', makeRecessedPanel(
        L.guardW * 0.46, L.guardLen * 0.16, 0.024 * S, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }
    ), matFrame));
    ventPanel.position.set(0, -L.halfL * 0.54, L.plateZ + 0.008 * S);
    animGroup.add(ventPanel);

    for (const vy of [-0.022, 0, 0.022]) {
        const fin = makeMesh(`guard_vent_fin_${vy > 0 ? 't' : vy < 0 ? 'b' : 'm'}`, makeRoundedBox(L.guardW * 0.32, 0.009 * S, 0.010 * S, 0.003 * S, 2, 2.4), matSteel);
        fin.position.set(0, -L.halfL * 0.54 + vy * S, L.plateZ + 0.014 * S);
        animGroup.add(fin);
    }

    // 3. Articulated Deployable Side Wing Flaps (Prismatic Slide via makeOffsetGroup)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flapPivot = markNamedPart(mountPivotAtLocal(`wing_flap_${side}_pivot`, animGroup, [sgn * L.halfW * 0.72, 0.01 * S, L.chassisZ + 0.018 * S], {
            role: 'armor_flap_slide',
            kind: 'prismatic_slide',
            axes: ['x'],
            limitsMeters: { x: side === 'l' ? [0, L.flapSlideMax] : [-L.flapSlideMax, 0] },
            defaultOpenRatio: deployAmount
        }));
        const flapHost = makeOffsetGroup(flapPivot, `wing_flap_${side}_offset`, [0, 0, 0], [sgn * deployAmount * L.flapSlideMax, 0, 0]);

        const flapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, L.halfL * 0.54],
            [sgn * 0.078 * S, L.halfL * 0.34],
            [sgn * 0.092 * S, -L.halfL * 0.18],
            [sgn * 0.064 * S, -L.halfL * 0.56],
            [0, -L.halfL * 0.64]
        ], 0.022 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
        const flapPlate = makeMesh(`wing_flap_plate_${side}`, flapGeo, matArmor);
        flapPlate.position.set(0, 0, 0.010 * S);
        flapHost.add(flapPlate);
        flapGeo.dispose();

        const flapTrim = makeMesh(`wing_flap_trim_${side}`, makeRoundedBox(0.024 * S, L.guardLen * 0.36, 0.016 * S, 0.005 * S, 2, 2.4), matTrim);
        flapTrim.position.set(sgn * 0.044 * S, 0.02 * S, 0.018 * S);
        flapHost.add(flapTrim);

        const railShoe = makeMesh(`wing_flap_rail_${side}`, makeRoundedBox(0.065 * S, 0.056 * S, 0.024 * S, 0.006 * S, 2, 2.4), matSteel);
        railShoe.position.set(-sgn * 0.024 * S, 0, -0.008 * S);
        flapHost.add(railShoe);

        const pin = makeMesh(`wing_flap_pin_${side}`, new THREE.SphereGeometry(0.012 * S, 8, 6), matBrass);
        pin.position.set(sgn * 0.018 * S, L.halfL * 0.24, 0.024 * S);
        flapHost.add(pin);
    }

    // 4. Central Energy Projector Core (core_pivot) & Optional Hardlight Blade
    const coreBezel = markNamedPart(makeMesh('guard_core_bezel', makeRecessedPanel(
        0.118 * S, 0.118 * S, 0.026 * S, 0.020 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }
    ), matSteel));
    coreBezel.position.set(0, L.halfL * 0.14, L.plateZ + 0.016 * S);
    animGroup.add(coreBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.halfL * 0.14, L.plateZ + 0.028 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 20, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('guard_energy_core', coreGemGeo, matCore, false));
    coreGemGeo.dispose();

    for (const [idx, [px, py]] of [[-1, 1], [1, 1], [-1, -1], [1, -1]].entries()) {
        const prong = makeMesh(`guard_core_prong_${idx}`, makeRoundedBox(0.018 * S, 0.032 * S, 0.018 * S, 0.004 * S, 2, 2.4), matBrass);
        prong.position.set(px * 0.046 * S, L.halfL * 0.14 + py * 0.046 * S, L.plateZ + 0.026 * S);
        prong.rotation.z = -px * py * Math.PI * 0.25;
        animGroup.add(prong);
    }

    if (L.hasEnergyBlade) {
        const emitterBase = markNamedPart(makeMesh('guard_blade_emitter', makeRoundedBox(0.11 * S, 0.056 * S, 0.036 * S, 0.008 * S, 2, 2.5), matFrame));
        emitterBase.position.set(0, L.halfL * 0.96, L.chassisZ + 0.016 * S);
        animGroup.add(emitterBase);

        for (const sx of [-1, 1]) {
            const emitterProng = makeMesh(`guard_emitter_prong_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.020 * S, 0.088 * S, 0.024 * S, 0.005 * S, 2, 2.4), matSteel);
            emitterProng.position.set(sx * 0.046 * S, L.halfL * 1.03, L.chassisZ + 0.018 * S);
            animGroup.add(emitterProng);
        }

        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.034 * S, 0],
            [0.034 * S, 0],
            [0.046 * S, 0.085 * S],
            [0, 0.175 * S],
            [-0.046 * S, 0.085 * S]
        ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
        const bladeMesh = markNamedPart(makeMesh('guard_hardlight_blade', bladeGeo, matCore, false));
        bladeMesh.position.set(0, L.halfL * 0.98, L.chassisZ + 0.018 * S);
        animGroup.add(bladeMesh);
        bladeGeo.dispose();
    }

    // 5. Hero Asymmetry: Outer Tactical Sensor Pod + Antenna + 512px Technical Stencil Decal
    const sensorPod = markNamedPart(makeMesh('guard_sensor_pod', makeRoundedBox(0.056 * S, 0.095 * S, 0.046 * S, 0.010 * S, 2, 2.5), matFrame));
    sensorPod.position.set(L.halfW * 0.56, L.halfL * 0.58, L.plateZ + 0.010 * S);
    animGroup.add(sensorPod);

    const sensorLens = makeMesh('guard_sensor_lens', makeRoundedBox(0.032 * S, 0.036 * S, 0.012 * S, 0.004 * S, 2, 2.4), matGlass, false);
    sensorLens.position.set(L.halfW * 0.56, L.halfL * 0.60, L.plateZ + 0.032 * S);
    animGroup.add(sensorLens);

    const sensorAntenna = makeMesh('guard_sensor_antenna', makeTaperedTube([
        [L.halfW * 0.60, L.halfL * 0.66, L.plateZ + 0.006 * S],
        [L.halfW * 0.68, L.halfL * 0.86, L.plateZ - 0.004 * S]
    ], [0.007 * S, 0.003 * S], 8, 6), matSteel);
    animGroup.add(sensorAntenna);

    const stencilMat = makeCanvasDecal('mat_mfg_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.frame;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(36, 36, w - 72, 42);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AEGIS // 04', w * 0.5, 58, w - 96);
        ctx2d.fillStyle = pal.frame;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('DEF-MK.IV', w * 0.5, h * 0.64, w - 96);
        ctx2d.fillStyle = pal.brass;
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(54 + i * 108, h - 62, 64, 18);
        }
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.16 });
    mountSurfaceDecal('guard_armor_stencil', upperPlate, stencilMat, [L.guardW * 0.50, L.guardLen * 0.16], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, L.halfL * 0.44], conformToSurface: 'auto', parent: animGroup
    });

    // Tertiary Domed Brass Rivets & Side Hydraulic Dampers
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const [rIdx, [rx, ry]] of [
        [-L.halfW * 0.50, L.halfL * 0.52], [L.halfW * 0.50, L.halfL * 0.52],
        [-L.halfW * 0.54, -L.halfL * 0.32], [L.halfW * 0.54, -L.halfL * 0.32],
        [-L.halfW * 0.30, -L.halfL * 0.78], [L.halfW * 0.30, -L.halfL * 0.78]
    ].entries()) {
        const riv = makeMesh(`guard_rivet_${rIdx}`, rivetGeo, matBrass);
        riv.position.set(rx, ry, L.plateZ + L.plateThick * 0.5 + 0.002 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `guard_side_damper_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.halfW * 0.58, L.halfL * 0.02, L.chassisZ + 0.016 * S],
            [sx * L.halfW * 0.52, -L.halfL * 0.30, L.chassisZ + 0.016 * S],
            [0.011 * S, 0.009 * S],
            matSteel,
            { embed: 0.014 * S, parent: animGroup }
        );
    }

    // 6. Rear (-Z) Forearm Cradle, Ergonomic Grip Bar at [0, 0, 0], Cushions & Clamping Straps
    const gripGeo = makeLatheProfile([
        [0, -L.gripSpanX * 0.5],
        [L.rGrip * 1.15, -L.gripSpanX * 0.48],
        [L.rGrip * 1.05, -L.gripSpanX * 0.34],
        [L.rGrip * 0.92, -L.gripSpanX * 0.16],
        [L.rGrip * 1.02, 0],
        [L.rGrip * 0.92, L.gripSpanX * 0.16],
        [L.rGrip * 1.05, L.gripSpanX * 0.34],
        [L.rGrip * 1.15, L.gripSpanX * 0.48],
        [0, L.gripSpanX * 0.5]
    ], 12);
    const gripBar = markNamedPart(makeMesh('guard_rear_grip', gripGeo, matLeather));
    gripBar.rotation.z = -Math.PI * 0.5;
    gripBar.position.set(0, 0, 0);
    animGroup.add(gripBar);
    gripGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `guard_grip_bracket_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.gripSpanX * 0.46, 0, 0],
            [sx * L.gripSpanX * 0.58, 0.012 * S, L.chassisZ],
            [0.013 * S, 0.015 * S],
            matFrame,
            { embed: 0.016 * S, parent: animGroup }
        );
    }

    const cradleTrough = markNamedPart(makeMesh('guard_forearm_cradle', makeCurvedPatch(
        L.guardW * 0.64, L.guardLen * 0.42, 0.016 * S, 4.2 / S, 0.4 / S, { segX: 12, segY: 8 }
    ), matRubber));
    cradleTrough.position.set(0, -L.halfL * 0.44, L.chassisZ - 0.026 * S);
    animGroup.add(cradleTrough);

    for (const [pIdx, py] of [-L.halfL * 0.28, -L.halfL * 0.44, -L.halfL * 0.60].entries()) {
        const padRib = makeMesh(`guard_cushion_rib_${pIdx}`, makeRoundedBox(L.guardW * 0.44, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4), matRubber);
        padRib.position.set(0, py, L.chassisZ - 0.030 * S);
        animGroup.add(padRib);
    }

    for (const [sIdx, sy] of [-L.halfL * 0.26, -L.halfL * 0.56].entries()) {
        const spanX = L.guardW * 0.34;
        const strapGeo = makeTaperedTube([
            [-spanX, sy, L.chassisZ - 0.006 * S],
            [-spanX * 0.88, sy, -0.042 * S],
            [0, sy, -0.068 * S],
            [spanX * 0.88, sy, -0.042 * S],
            [spanX, sy, L.chassisZ - 0.006 * S]
        ], 0.016 * S, 16, 8, { profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0] });
        const strapMesh = markNamedPart(makeMesh(`guard_forearm_strap_${sIdx}`, strapGeo, matLeather));
        animGroup.add(strapMesh);
        strapGeo.dispose();

        const buckle = makeMesh(`guard_strap_buckle_${sIdx}`, makeRoundedBox(0.032 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBrass);
        buckle.position.set(spanX * 0.86, sy, -0.036 * S);
        buckle.rotation.y = 0.55;
        animGroup.add(buckle);
    }

    const rearBattery = makeMesh('guard_rear_capacitor', makeRoundedBox(0.095 * S, 0.072 * S, 0.032 * S, 0.008 * S, 2, 2.4), matFrame);
    rearBattery.position.set(0, L.halfL * 0.42, L.chassisZ - 0.026 * S);
    animGroup.add(rearBattery);

    const rearLed = makeMesh('guard_rear_led', makeRoundedBox(0.042 * S, 0.012 * S, 0.010 * S, 0.003 * S, 2, 2.4), matCore, false);
    rearLed.position.set(0, L.halfL * 0.42, L.chassisZ - 0.044 * S);
    animGroup.add(rearLed);

    // 7. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.halfL + (L.hasEnergyBlade ? 0.16 * S : 0.04 * S), L.chassisZ + 0.018 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_mech_forearm_guard', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}