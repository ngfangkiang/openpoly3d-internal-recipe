// Asset: mech_arm_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mech_arm_blade',
    name: 'Mecha Plasma Arm Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'retractable_blade', 'energy_core'],
    sceneTags: ['weapon', 'mech', 'arm_blade', 'scifi', 'cyber', 'plasma', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.82, min: 0.62, max: 1.04, step: 0.06 },
        gauntletWidth: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        hasSubBlade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Valkyrie Strike Blade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.82, gauntletWidth: 0.26, hasSubBlade: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Vibro-Katar', values: { rarity: 'rare', accentColor: '', bladeLength: 0.62, gauntletWidth: 0.20, hasSubBlade: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Siege Glaive', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.04, gauntletWidth: 0.34, hasSubBlade: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overdrive Plasma Edge', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.88, gauntletWidth: 0.26, hasSubBlade: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Aegis Gauntlet', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.74, gauntletWidth: 0.32, hasSubBlade: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_shoulder_railgun', 'mech_aegis_buckler', 'cyber_pilot_helmet', 'mech_thruster_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.62, 1.04, 0.82);
    const gauntletWidth = clamp(options.gauntletWidth, 0.20, 0.34, 0.26);
    const hasSubBlade = options.hasSubBlade !== undefined ? Boolean(options.hasSubBlade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, gauntletWidth, hasSubBlade, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { armor: '#4F6D8A', blade: '#C8D4E0', frame: '#2E3440', trim: '#9AA8B8', grip: '#2B3038', cable: '#3A414A', glow: '#2F81F7' },
        epic: { armor: '#4B4468', blade: '#BCC6DC', frame: '#242733', trim: '#A8B0C4', grip: '#282A36', cable: '#36324A', glow: '#FF3B6B' },
        legendary: { armor: '#E6ECF2', blade: '#DCE5EE', frame: '#2C323C', trim: '#D4A24C', grip: '#2E333B', cable: '#3E4552', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.024 * S,
        gauntletW: gauntletWidth * S,
        gauntletH: 0.30 * S,
        gauntletD: 0.22 * S,
        cuffBotY: -0.22 * S,
        emitterY: 0.145 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.135 * S,
        bladeWShoulder: 0.168 * S,
        bladeThickX: 0.048 * S,
        slideStroke: 0.12 * S,
        bladeMountY: 0.055 * S,
        rBolt: 0.011 * S,
        rCell: 0.028 * S,
        rLens: 0.014 * S
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.40, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matBlade = makeMat('mat_mech_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.80
    });
    const matTrim = makeMat('mat_mech_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGrip = makeMat('mat_mech_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matCable = makeMat('mat_mech_cable', 'secondary_trim', {
        color: pal.cable, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matCore = makeMat('mat_mech_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_blade) matByName.mat_mech_blade.color.set(p.blade);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_core) {
            matByName.mat_mech_core.color.set(g);
            setDayEmissive(matByName.mat_mech_core, g, 0.42);
            setNightEmissive(matByName.mat_mech_core, g, 1.50);
        }
    });

    // 1. Ergonomic Knurled Grip anchored at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'mech_tactical_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Forearm Gauntlet Chassis & Dorsal Armor Shroud
    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.gauntletW * 0.56, L.gauntletH * 0.92, L.gauntletD * 0.54, 0.016 * S, 2, 2.45
    ), 0.12);
    const chassisMesh = markNamedPart(makeMesh('mech_gauntlet_chassis', chassisGeo, matFrame));
    chassisMesh.position.set(0, -0.02 * S, -L.gauntletD * 0.36);
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.045 * S, -0.21 * S], [0.025 * S, -0.19 * S], [0.048 * S, 0.04 * S],
        [0.036 * S, 0.16 * S], [-0.032 * S, 0.18 * S], [-0.068 * S, 0.06 * S], [-0.064 * S, -0.14 * S]
    ], L.gauntletW * 0.68, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const dorsalShield = markNamedPart(makeMesh('mech_dorsal_shield', shieldGeo, matArmor));
    dorsalShield.position.set(0, 0.01 * S, -L.gauntletD * 0.44);
    animGroup.add(dorsalShield);
    shieldGeo.dispose();

    // Side forearm armor cuffs & recessed cooling bays
    const halfW = L.gauntletW * 0.36;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            0.036 * S, L.gauntletH * 0.72, L.gauntletD * 0.68, 0.010 * S, 2, 2.45
        ), 0.12);
        const cuff = markNamedPart(makeMesh(`mech_forearm_cuff_${tag}`, cuffGeo, matArmor));
        cuff.position.set(sx * halfW, -0.04 * S, -L.gauntletD * 0.18);
        animGroup.add(cuff);
        cuffGeo.dispose();

        const ventGeo = makeRecessedPanel(
            0.026 * S, 0.11 * S, 0.075 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }
        );
        const vent = makeMesh(`mech_vent_bay_${tag}`, ventGeo, matFrame);
        vent.position.set(sx * (halfW + 0.014 * S), -0.02 * S, -L.gauntletD * 0.22);
        animGroup.add(vent);
        ventGeo.dispose();

        makeStrutBetween(`mech_piston_${tag}`,
            [sx * (halfW - 0.012 * S), -0.14 * S, -L.gauntletD * 0.42],
            [sx * (halfW - 0.016 * S), L.emitterY - 0.015 * S, -L.gauntletD * 0.12],
            [0.011 * S, 0.009 * S], matTrim, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Wrist collar & knuckle guard bridge
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.gauntletW * 0.78, 0.068 * S, L.gauntletD * 0.84, 0.014 * S, 2, 2.5
    ), 0.12);
    const wristCollar = markNamedPart(makeMesh('mech_wrist_collar', collarGeo, matTrim));
    wristCollar.position.set(0, L.emitterY - 0.028 * S, -0.028 * S);
    animGroup.add(wristCollar);
    collarGeo.dispose();

    const knuckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, -0.115 * S], [0.068 * S, -0.075 * S], [0.074 * S, 0.065 * S],
        [0.018 * S, 0.115 * S], [-0.004 * S, 0.095 * S], [0.044 * S, 0.048 * S],
        [0.040 * S, -0.058 * S], [-0.006 * S, -0.095 * S]
    ], 0.036 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const knuckleGuard = markNamedPart(makeMesh('mech_knuckle_guard', knuckleGeo, matFrame));
    knuckleGuard.position.set(0, 0.012 * S, 0.015 * S);
    animGroup.add(knuckleGuard);
    knuckleGeo.dispose();

    // Rear thruster housing on forearm back
    const rearExhaustGeo = makeLatheProfile([
        [0, -0.022 * S], [0.032 * S, -0.022 * S], [0.042 * S, 0.0],
        [0.036 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const rearExhaust = markNamedPart(makeMesh('mech_rear_exhaust', rearExhaustGeo, matFrame));
    rearExhaust.position.set(0, L.cuffBotY + 0.028 * S, -L.gauntletD * 0.42);
    animGroup.add(rearExhaust);
    rearExhaustGeo.dispose();

    // 3. Asymmetric Hero Accents (Left Power Cell + Cable, Right Sensor Pod + Lens)
    const cellGeo = makeLatheProfile([
        [0, -0.065 * S], [L.rCell * 0.85, -0.065 * S], [L.rCell, -0.048 * S],
        [L.rCell, 0.048 * S], [L.rCell * 0.85, 0.065 * S], [0, 0.065 * S]
    ], 12);
    const batteryCell = markNamedPart(makeMesh('mech_battery_cell', cellGeo, matTrim));
    batteryCell.position.set(halfW + 0.022 * S, -0.105 * S, -L.gauntletD * 0.42);
    animGroup.add(batteryCell);
    cellGeo.dispose();

    const cableGeo = makeTaperedTube([
        [halfW + 0.022 * S, -0.045 * S, -L.gauntletD * 0.42],
        [halfW + 0.046 * S, 0.035 * S, -L.gauntletD * 0.34],
        [halfW + 0.028 * S, 0.115 * S, -L.gauntletD * 0.14],
        [halfW * 0.72, L.emitterY + 0.01 * S, -0.015 * S]
    ], [0.011 * S, 0.012 * S, 0.011 * S, 0.010 * S], 14, 8);
    animGroup.add(makeMesh('mech_power_cable', cableGeo, matCable));
    cableGeo.dispose();

    const sensorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.095 * S, 0.056 * S, 0.010 * S, 2, 2.4), 0.12);
    const sensorPod = markNamedPart(makeMesh('mech_sensor_pod', sensorGeo, matFrame));
    sensorPod.position.set(-(halfW + 0.018 * S), 0.055 * S, -L.gauntletD * 0.06);
    animGroup.add(sensorPod);
    sensorGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rLens, -0.008 * S], [L.rLens, 0.008 * S], [0, 0.012 * S]
    ], 10);
    const sensorLens = makeMesh('mech_sensor_lens', lensGeo, matCore, false);
    sensorLens.position.set(-(halfW + 0.018 * S), 0.098 * S, -L.gauntletD * 0.04);
    animGroup.add(sensorLens);
    lensGeo.dispose();

    // Chunky 1.5x mechanical hex bolts
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-0.11 * S, 0.055 * S]) {
            const bolt = makeMesh(`mech_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBlade);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(sx * (halfW + 0.018 * S), sy, -L.gauntletD * 0.04);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 512px Mecha Unit Stencil Decal on Dorsal Shield
    const stencilMat = makeCanvasDecal('mat_mech_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 34, w - 56, 22);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 64px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RX-09', w * 0.5, h * 0.56, w - 56);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('PLASMA EDGE', w * 0.5, h * 0.78, w - 56);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('mech_dorsal_stencil', dorsalShield, stencilMat, [0.088 * S, 0.088 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Emitter Housing & Energy Core Pivot
    const emitterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.085 * S, -0.025 * S], [0.095 * S, -0.025 * S], [0.115 * S, 0.032 * S],
        [0.082 * S, 0.072 * S], [-0.072 * S, 0.072 * S], [-0.105 * S, 0.024 * S]
    ], L.gauntletW * 0.44, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const emitterMesh = markNamedPart(makeMesh('mech_emitter_housing', emitterGeo, matArmor));
    emitterMesh.position.set(0, L.emitterY + 0.022 * S, 0);
    animGroup.add(emitterMesh);
    emitterGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emitterY + 0.042 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    corePivot.add(makeMesh('mech_core_gem', gemGeo, matCore, false));
    gemGeo.dispose();

    // 5. Retractable Prismatic Blade Carriage + Hero Blade + Armored Spine
    const bladeSlidePivot = markNamedPart(mountPivotAtLocal('blade_slide_pivot', animGroup, [0, L.emitterY + 0.035 * S, 0], {
        role: 'blade_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.slideStroke] }, defaultOpenRatio: 0.5
    }));
    const bladeSlideOffset = makeOffsetGroup(bladeSlidePivot, 'blade_slide_offset', [0, 0, 0], [0, L.slideStroke * 0.5, 0]);

    const bladeRes = buildHeroBlade({ blade: matBlade, core: matFrame, emissive: matCore }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'mech_plasma_blade'
    });
    bladeRes.group.position.set(0, L.bladeMountY, 0);
    bladeSlideOffset.add(markNamedPart(bladeRes.group));

    const spineLen = L.bladeLen * 0.64;
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, 0.0], [-0.032 * S, 0.0], [-0.018 * S, spineLen * 0.82],
        [-0.046 * S, spineLen], [-0.098 * S, spineLen * 0.86], [-0.104 * S, 0.14 * S]
    ], L.bladeThickX * 1.24, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('mech_blade_spine', spineGeo, matArmor));
    spineMesh.position.set(0, L.bladeMountY - 0.015 * S, 0);
    bladeSlideOffset.add(spineMesh);
    spineGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const finY = L.bladeMountY + (0.10 + i * 0.14) * L.bladeLen;
        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.48, 0.034 * S, 0.046 * S, 0.006 * S, 2, 2.4), 0.12);
        const fin = makeMesh(`mech_blade_vent_${i + 1}`, finGeo, matTrim);
        fin.position.set(0, finY, -0.072 * S);
        bladeSlideOffset.add(fin);
        finGeo.dispose();
    }

    // 6. Structure Knob: Secondary Kinetic Sub-Blade & Forearm Stabilizer Fin
    if (hasSubBlade) {
        const subLen = L.bladeLen * 0.34;
        const subBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.012 * S, 0.0], [0.082 * S, 0.024 * S], [0.105 * S, subLen * 0.42],
            [0.056 * S, subLen], [0.012 * S, subLen * 0.72]
        ], L.bladeThickX * 0.68, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
        const subBlade = markNamedPart(makeMesh('mech_sub_blade', subBladeGeo, matBlade));
        subBlade.position.set(0, L.bladeMountY + 0.02 * S, 0.048 * S);
        bladeSlideOffset.add(subBlade);
        subBladeGeo.dispose();

        const subClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.25, 0.058 * S, 0.064 * S, 0.008 * S, 2, 2.4), 0.12);
        const subClamp = makeMesh('mech_sub_mount', subClampGeo, matTrim);
        subClamp.position.set(0, L.bladeMountY + 0.028 * S, 0.062 * S);
        bladeSlideOffset.add(subClamp);
        subClampGeo.dispose();

        const tailFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.035 * S, -0.02 * S], [-0.115 * S, -0.095 * S], [-0.098 * S, -0.175 * S], [-0.024 * S, -0.11 * S]
        ], 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const tailFin = markNamedPart(makeMesh('mech_stabilizer_fin', tailFinGeo, matArmor));
        tailFin.position.set(0, -0.08 * S, -L.gauntletD * 0.44);
        animGroup.add(tailFin);
        tailFinGeo.dispose();
    }

    // 7. Standard Hardware Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', bladeSlideOffset, [0, L.bladeMountY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('thruster_fx', animGroup, [0, L.cuffBotY, -L.gauntletD * 0.42], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(animGroup, { name: 'col_mech_arm_blade', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}