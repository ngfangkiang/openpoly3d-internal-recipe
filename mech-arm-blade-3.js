// Asset: mech_arm_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Forearm-mounted mecha energy blade with recessed gauntlet vents, articulated slide rail, and plasma core.

export const meta = {
    id: 'mech_arm_blade',
    name: 'Valkyrie Mech Arm Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'blade', 'mech', 'scifi', 'cyber', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.66, max: 1.06, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.42, step: 0.04 },
        hasStabilizerFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Valkyrie Plasma Blade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, guardWidth: 0.32, hasStabilizerFins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Wrist Cutter', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, guardWidth: 0.24, hasStabilizerFins: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Beam Cleaver', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.06, guardWidth: 0.42, hasStabilizerFins: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overdrive Night Edge', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.90, guardWidth: 0.32, hasStabilizerFins: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Siege Thermal Breaker', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, guardWidth: 0.40, hasStabilizerFins: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_plasma_shield', 'mech_shoulder_railgun', 'mech_thruster_pack', 'cyber_trooper_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.06, 0.86);
    const guardWidth = clamp(options.guardWidth, 0.24, 0.42, 0.32);
    const hasStabilizerFins = options.hasStabilizerFins !== undefined ? Boolean(options.hasStabilizerFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasStabilizerFins, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C2CEDB', armor: '#4E6B8A', trim: '#9AA8B8', core: '#2E3440', grip: '#383E48', glow: '#00E5FF' },
        epic: { blade: '#B8C4D8', armor: '#4C3D6E', trim: '#C8A860', core: '#232732', grip: '#343844', glow: '#FF3B6B' },
        legendary: { blade: '#DCE6F0', armor: '#E6ECF2', trim: '#D4A24C', core: '#2C323C', grip: '#363C46', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardThickX: 0.076 * S,
        housingX: 0.064 * S,
        housingY: 0.135 * S,
        housingZ: 0.175 * S,
        gauntletW: 0.118 * S,
        gauntletH: 0.22 * S,
        gauntletD: 0.145 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.176 * S,
        bladeThickX: 0.050 * S,
        rRivet: 0.011 * S,
        rCore: 0.038 * S,
        slideStroke: 0.10 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matArmor = makeMat('mat_wpn_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.40, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_armor) matByName.mat_wpn_armor.color.set(p.armor);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.40);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.50);
        }
    });

    // Layer 1: Sculpted tactical grip anchored at [0, 0, 0] + forearm gauntlet cuff
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'mech_blade_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const cuffY = -0.055 * S;
    const cuffZ = -0.068 * S;
    const cuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gauntletW, L.gauntletH, L.gauntletD, 0.018 * S, 2, 2.55, 1.12), 0.12);
    const cuffMesh = markNamedPart(makeMesh('gauntlet_cuff', cuffGeo, matArmor));
    cuffMesh.position.set(0, cuffY, cuffZ);
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    const spinePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gauntletW * 0.72, L.gauntletH * 0.82, 0.042 * S, 0.012 * S, 2, 2.5), 0.12);
    const spinePlate = markNamedPart(makeMesh('gauntlet_backplate', spinePlateGeo, matCore));
    spinePlate.position.set(0, cuffY + 0.012 * S, cuffZ - L.gauntletD * 0.5 - 0.010 * S);
    animGroup.add(spinePlate);
    spinePlateGeo.dispose();

    const ventSideDepth = 0.022 * S;
    for (const sx of [-1, 1]) {
        const upAxis = sx > 0 ? '+x' : '-x';
        const ventGeo = makeRecessedPanel(ventSideDepth, 0.115 * S, 0.088 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis });
        const vent = makeMesh(`gauntlet_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matCore);
        vent.position.set(sx * (L.gauntletW * 0.5 + 0.004 * S), cuffY + 0.012 * S, cuffZ);
        animGroup.add(vent);
        ventGeo.dispose();

        makeStrutBetween(
            `gauntlet_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.gauntletW * 0.42), cuffY + 0.065 * S, cuffZ + 0.025 * S],
            [sx * (L.guardThickX * 0.42), gripRes.topY + 0.025 * S, 0.020 * S],
            [0.012 * S, 0.010 * S], matTrim, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const wristBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gauntletW * 0.78, 0.054 * S, 0.095 * S, 0.012 * S, 2, 2.5), 0.10);
    const wristBridge = makeMesh('gauntlet_wrist_bridge', wristBridgeGeo, matCore);
    wristBridge.position.set(0, gripRes.topY - 0.012 * S, cuffZ * 0.48);
    animGroup.add(wristBridge);
    wristBridgeGeo.dispose();

    // Layer 2: Oversized mecha emitter crossguard & housing
    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.020 * S], [-hw * 0.72, -0.032 * S], [0, -0.044 * S],
        [hw * 0.72, -0.032 * S], [hw, 0.026 * S], [hw * 0.86, 0.064 * S],
        [hw * 0.34, 0.046 * S], [0, 0.066 * S], [-hw * 0.34, 0.046 * S], [-hw * 0.86, 0.064 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('emitter_crossguard', guardGeo, matArmor));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const housingY = guardY + 0.088 * S;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingX, L.housingY, L.housingZ, 0.014 * S, 2, 2.55, 0.92), 0.12);
    const emitterHousing = markNamedPart(makeMesh('emitter_housing', housingGeo, matCore));
    emitterHousing.position.set(0, housingY, 0);
    animGroup.add(emitterHousing);
    housingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.050 * S, 0.048 * S, 0.012 * S, 2, 2.5), 0.12);
        const cap = makeMesh(`guard_bumper_${sz > 0 ? 'f' : 'b'}`, capGeo, matTrim);
        cap.position.set(0, guardY + 0.030 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);
        capGeo.dispose();

        const edgeVentGeo = makeRecessedPanel(L.housingX * 0.66, 0.078 * S, 0.022 * S, 0.010 * S, 0.009 * S, 0.004 * S, { upAxis: sz > 0 ? '+z' : '-z' });
        const edgeVent = makeMesh(`emitter_vent_${sz > 0 ? 'f' : 'b'}`, edgeVentGeo, matTrim);
        edgeVent.position.set(0, housingY + 0.006 * S, sz * (L.housingZ * 0.5 + 0.004 * S));
        animGroup.add(edgeVent);
        edgeVentGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.010 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Asymmetric tactical sensor pod & whip antenna on -X side of gauntlet (keeps +X decal unobstructed)
    const sensorBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.056 * S, 0.010 * S, 2, 2.5), 0.12);
    const sensorBase = markNamedPart(makeMesh('tactical_sensor_pod', sensorBaseGeo, matTrim));
    sensorBase.position.set(-(L.gauntletW * 0.5 + 0.012 * S), cuffY - 0.042 * S, cuffZ + 0.022 * S);
    animGroup.add(sensorBase);
    sensorBaseGeo.dispose();

    const lensGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.015 * S, 0.010 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]], 12);
    const sensorLens = makeMesh('tactical_sensor_lens', lensGeo, matGem, false);
    sensorLens.rotation.x = Math.PI * 0.5;
    sensorLens.position.set(-(L.gauntletW * 0.5 + 0.014 * S), cuffY - 0.042 * S, cuffZ + 0.046 * S);
    animGroup.add(sensorLens);
    lensGeo.dispose();

    const antennaGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.006 * S, 0.06 * S], [0.003 * S, 0.145 * S], [0, 0.15 * S]], 8);
    const sensorAntenna = makeMesh('tactical_sensor_antenna', antennaGeo, matBlade);
    sensorAntenna.position.set(-(L.gauntletW * 0.5 + 0.016 * S), cuffY - 0.012 * S, cuffZ - 0.004 * S);
    sensorAntenna.rotation.x = -0.18;
    animGroup.add(sensorAntenna);
    antennaGeo.dispose();

    // 512px Mecha serial stencil decal mounted on unobstructed +X face of emitterHousing
    const decalMat = makeCanvasDecal('mat_mech_blade_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(44, 48, w - 88, 34);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VK-09', w * 0.5, h * 0.52, w - 72);
        ctx2d.fillStyle = pal.trim;
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(52 + i * 106, h - 108, 68, 36);
        }
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('emitter_serial_decal', emitterHousing, decalMat, [L.housingZ * 0.60, L.housingY * 0.60], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Layer 3: Energy core reactor under standard core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('reactor_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rCore * 1.15, 0.008 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`reactor_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matTrim);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.48), guardY + 0.008 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    // Layer 4: Articulated prismatic blade rail + faceted hero blade + mecha spine shroud
    const bladeSlidePivot = markNamedPart(mountPivotAtLocal('blade_slide_pivot', animGroup, [0, housingY + 0.030 * S, 0], {
        role: 'blade_extend', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-L.slideStroke, 0] }, defaultOpenRatio: 1
    }));
    const bladeSlideOffset = makeOffsetGroup(bladeSlidePivot, 'blade_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'mech_energy_blade'
    });
    bladeSlideOffset.add(markNamedPart(bladeRes.group));

    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.62, -0.015 * S], [L.bladeWBase * 0.52, -0.015 * S],
        [L.bladeWBase * 0.36, 0.14 * S], [-L.bladeWBase * 0.18, 0.24 * S],
        [-L.bladeWBase * 0.64, 0.18 * S]
    ], L.bladeThickX * 1.36, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const bladeShroud = markNamedPart(makeMesh('blade_spine_shroud', shroudGeo, matArmor));
    bladeShroud.position.set(0, 0.028 * S, 0);
    bladeSlideOffset.add(bladeShroud);
    shroudGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, 0.022 * S, L.bladeWBase * 0.56, 0.006 * S, 2, 2.5), 0.12);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`blade_capacitor_rib_${i + 1}`, ribGeo, i === 1 ? matGem : matTrim, i !== 1);
        rib.position.set(0, (0.24 + i * 0.115) * S, -L.bladeWBase * 0.22);
        bladeSlideOffset.add(rib);
    }
    ribGeo.dispose();

    // Layer 5: Optional swept mecha stabilizer fins & rear counterweight thruster pod
    if (hasStabilizerFins) {
        for (const sz of [-1, 1]) {
            const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, -0.012 * S], [sz * 0.095 * S, 0.055 * S],
                [sz * 0.112 * S, 0.145 * S], [sz * 0.042 * S, 0.112 * S],
                [0, 0.048 * S]
            ], L.guardThickX * 0.54, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
            const fin = markNamedPart(makeMesh(`stabilizer_fin_${sz > 0 ? 'f' : 'b'}`, finGeo, matArmor));
            fin.position.set(0, guardY + 0.046 * S, sz * (hw * 0.72));
            animGroup.add(fin);
            finGeo.dispose();

            makeStrutBetween(
                `stabilizer_strut_${sz > 0 ? 'f' : 'b'}`,
                [0, housingY + 0.015 * S, sz * (L.housingZ * 0.42)],
                [0, guardY + 0.115 * S, sz * (hw * 0.72 + 0.048 * S)],
                [0.010 * S, 0.008 * S], matTrim, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const podGeo = makeLatheProfile([
            [0, -0.045 * S], [0.026 * S, -0.045 * S], [0.036 * S, -0.010 * S],
            [0.030 * S, 0.042 * S], [0, 0.048 * S]
        ], 12);
        const rearPod = markNamedPart(makeMesh('gauntlet_thruster_pod', podGeo, matTrim));
        rearPod.position.set(0, cuffY - L.gauntletH * 0.48, cuffZ - 0.018 * S);
        animGroup.add(rearPod);
        podGeo.dispose();

        const glowGeo = makeLatheProfile([[0, -0.008 * S], [0.018 * S, -0.008 * S], [0.014 * S, 0.008 * S], [0, 0.008 * S]], 10);
        const rearGlow = makeMesh('gauntlet_thruster_glow', glowGeo, matGem, false);
        rearGlow.position.set(0, cuffY - L.gauntletH * 0.48 - 0.042 * S, cuffZ - 0.018 * S);
        animGroup.add(rearGlow);
        glowGeo.dispose();
    }

    // Standard hardware sockets & analytical physics collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', bladeSlideOffset, [0, bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_mech_arm_blade', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}