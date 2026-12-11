// Asset: mech_thermal_lance | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky mecha-scale thermal jousting lance with conical blast guard, sliding overdrive shroud,
// rotating plasma core, optional rear coolant tank, and industrial caution telemetry decals.

export const meta = {
    id: 'mech_thermal_lance',
    name: 'Mech Thermal Lance',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'thermal_overdrive'],
    sceneTags: ['weapon', 'lance', 'polearm', 'mech', 'mecha', 'scifi', 'thermal', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'titan_cobalt', 'crimson_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lanceLength: { type: 'number', group: 'proportion', default: 1.02, min: 0.80, max: 1.24, step: 0.08 },
        guardRadius: { type: 'number', group: 'proportion', default: 0.21, min: 0.16, max: 0.27, step: 0.03 },
        hasCoolantTank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Thermal Lance', values: { colorway: 'industrial_amber', accentColor: '', lanceLength: 1.02, guardRadius: 0.21, hasCoolantTank: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Shock Pike', values: { colorway: 'titan_cobalt', accentColor: '', lanceLength: 0.80, guardRadius: 0.16, hasCoolantTank: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Breaker Lance', values: { colorway: 'crimson_hazard', accentColor: '', lanceLength: 1.24, guardRadius: 0.27, hasCoolantTank: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overdrive Meltdown', values: { colorway: 'industrial_amber', accentColor: '#FF5500', lanceLength: 1.08, guardRadius: 0.21, hasCoolantTank: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aegis Heavy Joust', values: { colorway: 'titan_cobalt', accentColor: '#00E5FF', lanceLength: 0.94, guardRadius: 0.25, hasCoolantTank: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['mecha_assault_frame', 'plasma_tower_shield', 'orbital_jump_pack', 'mech_repair_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'titan_cobalt', 'crimson_hazard'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lanceLength = clamp(options.lanceLength, 0.80, 1.24, 1.02);
    const guardRadius = clamp(options.guardRadius, 0.16, 0.27, 0.21);
    const hasCoolantTank = options.hasCoolantTank !== undefined ? Boolean(options.hasCoolantTank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, lanceLength, guardRadius, hasCoolantTank, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: nightMode ? 'legendary' : 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        industrial_amber: { armor: '#E2A02E', trim: '#39404A', frame: '#2B3038', blade: '#B8C5D4', brass: '#D49A42', grip: '#323842', tank: '#C8CED6', glow: '#FF6B1A' },
        titan_cobalt: { armor: '#2E67B8', trim: '#D8E0E8', frame: '#262C36', blade: '#C6D4E2', brass: '#C49A52', grip: '#2D343E', tank: '#8E9AA8', glow: '#00E5FF' },
        crimson_hazard: { armor: '#C23842', trim: '#2E333C', frame: '#252930', blade: '#B2BECB', brass: '#D6A44C', grip: '#362D2E', tank: '#B6BCC4', glow: '#FF8A2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.028 * S,
        shaftTailLen: 0.44 * S,
        rShaft: 0.024 * S,
        recW: 0.115 * S,
        recH: 0.175 * S,
        recD: 0.145 * S,
        rGuard: guardRadius * S,
        guardH: 0.165 * S,
        manifoldH: 0.155 * S,
        rManifold: 0.072 * S,
        lanceLen: lanceLength * S,
        lanceWBase: 0.155 * S,
        lanceWShoulder: 0.185 * S,
        lanceThickX: 0.064 * S,
        rTank: 0.044 * S,
        tankH: 0.185 * S,
        ventStroke: 0.055 * S,
        ventPreviewOffset: nightMode ? -0.042 * S : 0
    });

    const matArmor = makeMat('mat_lance_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.26, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_lance_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.62, weathering: 'subtle'
    });
    const matFrame = makeMat('mat_lance_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBlade = makeMat('mat_lance_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_lance_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_lance_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matHose = makeMat('mat_lance_hose', 'secondary_trim', {
        color: '#2A2F36', roughness: 0.76, metalness: 0.04, microKind: 'rubber'
    });
    const matTank = makeMat('mat_lance_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.32, metalness: 0.42, hdrMetalness: 0.72
    });
    const matCore = makeMat('mat_lance_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lance_armor) matByName.mat_lance_armor.color.set(p.armor);
        if (matByName.mat_lance_trim) matByName.mat_lance_trim.color.set(p.trim);
        if (matByName.mat_lance_blade) matByName.mat_lance_blade.color.set(p.blade);
        if (matByName.mat_lance_brass) matByName.mat_lance_brass.color.set(p.brass);
        if (matByName.mat_lance_tank) matByName.mat_lance_tank.color.set(p.tank);
        if (matByName.mat_lance_core) {
            matByName.mat_lance_core.color.set(g);
            setDayEmissive(matByName.mat_lance_core, g, 0.42);
            setNightEmissive(matByName.mat_lance_core, g, 1.65);
        }
    });

    // 1. Primary Ergonomic Grip (locked at [0,0,0]) + Rear Polearm Shaft & Hydraulic Counterweight
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matFrame, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'lance_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const shaftTopY = gripRes.pommelBottomY + 0.025 * S;
    const shaftBotY = shaftTopY - L.shaftTailLen;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, shaftBotY], [L.rShaft * 0.55, shaftBotY + 0.015 * S], [L.rShaft * 1.48, shaftBotY + 0.075 * S],
        [L.rShaft * 1.62, shaftBotY + 0.135 * S], [L.rShaft * 1.08, shaftBotY + 0.165 * S],
        [L.rShaft * 1.02, shaftTopY - 0.08 * S], [L.rShaft * 1.24, shaftTopY - 0.03 * S], [0, shaftTopY]
    ], 12), 0.12);
    const rearShaft = markNamedPart(makeMesh('lance_rear_shaft', shaftGeo, matFrame));
    animGroup.add(rearShaft);
    shaftGeo.dispose();

    const offhandY = shaftTopY - 0.18 * S;
    const offhandGripGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rShaft * 1.26, -0.095 * S], [L.rShaft * 1.36, -0.075 * S],
        [L.rShaft * 1.32, 0.075 * S], [L.rShaft * 1.26, 0.095 * S], [0, 0.095 * S]
    ], 12);
    const offhandGrip = makeMesh('lance_offhand_grip', offhandGripGeo, matGrip);
    offhandGrip.position.set(0, offhandY, 0);
    animGroup.add(offhandGrip);
    offhandGripGeo.dispose();

    const finPommelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.05 * S], [0.068 * S, -0.015 * S], [0.056 * S, 0.075 * S], [0, 0.095 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const fin = makeMesh(`lance_counterweight_fin_${sz > 0 ? 'f' : 'b'}`, finPommelGeo, matArmor);
        fin.position.set(0, shaftBotY + 0.085 * S, sz * (L.rShaft * 1.05));
        if (sz < 0) fin.rotation.y = Math.PI;
        animGroup.add(fin);
    }
    finPommelGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.085 * S], [L.rShaft * 0.65, -0.018 * S], [L.rShaft * 0.95, 0.015 * S], [0, 0.015 * S]
    ], 8), 0.14);
    const pommelSpike = makeMesh('lance_pommel_spike', spikeGeo, matBlade);
    pommelSpike.position.set(0, shaftBotY + 0.008 * S, 0);
    animGroup.add(pommelSpike);
    spikeGeo.dispose();

    // 2. Industrial Receiver Housing & Side Recessed Heat Vents
    const recY = gripRes.topY + L.recH * 0.46;
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recD, 0.018 * S, 2, 2.55), 0.12);
    const receiver = markNamedPart(makeMesh('lance_receiver_housing', recGeo, matFrame));
    receiver.position.set(0, recY, 0);
    animGroup.add(receiver);
    recGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.024 * S, L.recH * 0.62, L.recD * 0.66, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`lance_receiver_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
        vent.position.set(sx * (L.recW * 0.5 + 0.006 * S), recY, 0);
        animGroup.add(vent);
        ventGeo.dispose();

        const louverCoreGeo = makeRoundedBox(0.008 * S, L.recH * 0.34, L.recD * 0.42, 0.003 * S, 1, 2.3);
        const louverCore = makeMesh(`lance_receiver_glow_${sx > 0 ? 'l' : 'r'}`, louverCoreGeo, matCore, false);
        louverCore.position.set(sx * (L.recW * 0.5 + 0.010 * S), recY, 0);
        animGroup.add(louverCore);
        louverCoreGeo.dispose();
    }

    // Asymmetric Armored Knuckle-Bow Handguard (+Z side around grip)
    const bowPts = [
        [0, gripRes.pommelBottomY + 0.03 * S, 0.012 * S],
        [0, gripRes.pommelBottomY + 0.015 * S, 0.088 * S],
        [0, 0.0, 0.105 * S],
        [0, gripRes.topY + 0.015 * S, 0.095 * S],
        [0, recY - 0.015 * S, L.recD * 0.42]
    ];
    const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.015 * S, 0.018 * S, 0.020 * S, 0.018 * S, 0.016 * S], 14, 8, {
        profile: 'strap', aspect: 1.55, widthHint: [1, 0, 0]
    }), 0.14);
    const knuckleBow = markNamedPart(makeMesh('lance_knuckle_guard', bowGeo, matArmor));
    animGroup.add(knuckleBow);
    bowGeo.dispose();

    // 3. Iconic Conical Mecha Blast Guard (Vamplate) + Stabilizer Fins + Rivets
    const guardBaseY = recY + L.recH * 0.42;
    const guardTopY = guardBaseY + L.guardH;
    const vamplateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGuard * 0.64, 0], [L.rGuard * 1.0, 0.028 * S],
        [L.rGuard * 0.96, 0.058 * S], [L.rGuard * 0.72, L.guardH * 0.72],
        [L.rGuard * 0.54, L.guardH], [0, L.guardH]
    ], 10, [0.86, 1.0, 1.12]), 0.15);
    const blastGuard = markNamedPart(makeMesh('lance_blast_guard', vamplateGeo, matArmor));
    blastGuard.position.set(0, guardBaseY, 0);
    animGroup.add(blastGuard);
    vamplateGeo.dispose();

    const guardLipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rGuard * 1.05, -0.018 * S], [L.rGuard * 1.06, 0.014 * S],
        [L.rGuard * 0.92, 0.024 * S], [0, 0.024 * S]
    ], 10, [0.86, 1.0, 1.12]), 0.12);
    const guardLip = makeMesh('lance_blast_guard_rim', guardLipGeo, matTrim);
    guardLip.position.set(0, guardBaseY + 0.022 * S, 0);
    animGroup.add(guardLip);
    guardLipGeo.dispose();

    const wingFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.015 * S, -0.02 * S], [L.rGuard * 0.52, -0.01 * S],
        [L.rGuard * 0.36, L.guardH * 0.92], [-0.015 * S, L.guardH * 1.08]
    ], 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const wFin = makeMesh(`lance_guard_fin_${sz > 0 ? 'f' : 'b'}`, wingFinGeo, matTrim);
        wFin.position.set(0, guardBaseY + 0.025 * S, sz * (L.rGuard * 0.78));
        if (sz < 0) wFin.rotation.y = Math.PI;
        animGroup.add(wFin);
    }
    wingFinGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const riv = makeMesh(`lance_guard_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(
            Math.cos(ang) * L.rGuard * 0.72 * 0.86,
            guardBaseY + 0.068 * S,
            Math.sin(ang) * L.rGuard * 0.72 * 1.12
        );
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 4. Open Thermal Reactor Bay + Rotating Energy Core + Radial Copper Heat-Sink Fins
    const manifoldY = guardTopY + L.manifoldH * 0.45;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, manifoldY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)), 0.12);
    corePivot.add(makeMesh('lance_thermal_core', coreGemGeo, matCore, false));
    coreGemGeo.dispose();

    const inductionRingGeo = new THREE.TorusGeometry(0.062 * S, 0.009 * S, 8, 16);
    const inductionRing = makeMesh('lance_induction_ring', inductionRingGeo, matBrass);
    inductionRing.rotation.x = Math.PI * 0.5;
    corePivot.add(inductionRing);
    inductionRingGeo.dispose();

    // 4 Structural Corner Cage Struts spanning Blast Guard -> Upper Emitter Collar
    const emitterCollarY = guardTopY + L.manifoldH;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `lance_cage_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * 0.064 * S, guardTopY - 0.018 * S, sz * 0.074 * S],
                [sx * 0.056 * S, emitterCollarY + 0.018 * S, sz * 0.066 * S],
                [0.013 * S, 0.011 * S], matFrame, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    // Stepped Copper Heat-Sink Cooling Fins around the Reactor Bay
    const finRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.007 * S], [L.rManifold * 1.18, -0.007 * S], [L.rManifold * 1.24, 0],
        [L.rManifold * 1.18, 0.007 * S], [0, 0.007 * S]
    ], 12, [0.90, 1.0, 1.08]), 0.10);
    for (let i = 0; i < 3; i++) {
        const fy = guardTopY + (0.032 + i * 0.044) * S;
        const finDisk = makeMesh(`lance_cooling_fin_${i + 1}`, finRingGeo, matBrass);
        finDisk.position.set(0, fy, 0);
        animGroup.add(finDisk);
    }
    finRingGeo.dispose();

    const emitterCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.062 * S, 0.148 * S, 0.014 * S, 2, 2.5), 0.14);
    const emitterCollar = markNamedPart(makeMesh('lance_emitter_collar', emitterCollarGeo, matTrim));
    emitterCollar.position.set(0, emitterCollarY + 0.022 * S, 0);
    animGroup.add(emitterCollar);
    emitterCollarGeo.dispose();

    // 5. Prismatic Sliding Overdrive Heat-Shroud Cheeks + 256px Industrial Caution Decals
    const shroudBaseY = emitterCollarY + 0.048 * S;
    const ventSlidePivot = markNamedPart(mountPivotAtLocal('vent_slide_pivot', animGroup, [0, shroudBaseY, 0], {
        role: 'thermal_vent', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-L.ventStroke, 0] }, defaultOpenRatio: nightMode ? 0.76 : 0
    }));
    const ventSlideOffset = makeOffsetGroup(ventSlidePivot, 'vent_slide_offset', [0, 0, 0], [0, L.ventPreviewOffset, 0]);

    const cautionDecalMat = makeCanvasDecal('mat_lance_caution', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.armor;
        ctx2d.fillRect(0, 0, w, h * 0.24);
        ctx2d.fillStyle = '#1E2229';
        for (let x = -h; x < w + h; x += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 18, 0);
            ctx2d.lineTo(x + 4, h * 0.24);
            ctx2d.lineTo(x - 14, h * 0.24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, h * 0.30, w - 20, h * 0.62);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TH-09', w * 0.5, h * 0.62, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('4200K MAX', w * 0.5, h * 0.84, w - 36);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.20 });

    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.22 * S, 0.145 * S, 0.008 * S, 2, 2.55, 0.82), 0.14);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`lance_shroud_cheek_${sx > 0 ? 'l' : 'r'}`, shroudGeo, matArmor);
        cheek.position.set(sx * (L.lanceThickX * 0.5 + 0.016 * S), 0.105 * S, 0);
        ventSlideOffset.add(cheek);
        mountSurfaceDecal(`lance_caution_decal_${sx > 0 ? 'l' : 'r'}`, cheek, cautionDecalMat, [0.105 * S, 0.105 * S], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: ventSlideOffset
        });
    }
    shroudGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lanceThickX + 0.048 * S, 0.036 * S, 0.165 * S, 0.008 * S, 2, 2.4), 0.12);
    const shroudBridge = makeMesh('lance_shroud_bridge', bridgeGeo, matTrim);
    shroudBridge.position.set(0, 0.022 * S, 0);
    ventSlideOffset.add(shroudBridge);
    bridgeGeo.dispose();

    // 6. Hero Faceted Thermal Lance Spire + Flanking Emitter Prongs + Localized Plasma Coils
    const bladeBaseY = emitterCollarY + 0.042 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matFrame, emissive: matCore }, {
        scale: S, length: L.lanceLen, widthBase: L.lanceWBase, widthShoulder: L.lanceWShoulder,
        thickX: L.lanceThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'lance_thermal_spire'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    const prongLen = L.lanceLen * 0.44;
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.048 * S, 0.035 * S], [0.038 * S, prongLen * 0.72],
        [0.010 * S, prongLen], [-0.006 * S, prongLen * 0.85], [-0.010 * S, 0]
    ], 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.15);
    for (const sz of [-1, 1]) {
        const prong = makeMesh(`lance_emitter_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matTrim);
        prong.position.set(0, bladeBaseY + 0.035 * S, sz * (L.lanceWBase * 0.46));
        if (sz < 0) prong.rotation.y = Math.PI;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const coilGeo = makeRoundedBox(L.lanceThickX * 0.78, 0.022 * S, L.lanceWBase * 0.86, 0.005 * S, 1, 2.3);
    for (let i = 0; i < 2; i++) {
        const coil = makeMesh(`lance_plasma_coil_${i + 1}`, coilGeo, matCore, false);
        coil.position.set(0, bladeBaseY + (0.095 + i * 0.088) * S, 0);
        animGroup.add(coil);
    }
    coilGeo.dispose();

    // 7. Optional Asymmetric Rear Coolant Tank + Braided Hoses + Circular Pressure Gauge
    if (hasCoolantTank) {
        const tankZ = -(L.recD * 0.5 + L.rTank + 0.018 * S);
        const tankY = recY + 0.015 * S;
        const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.tankH * 0.5], [L.rTank * 0.76, -L.tankH * 0.5], [L.rTank, -L.tankH * 0.36],
            [L.rTank, L.tankH * 0.36], [L.rTank * 0.78, L.tankH * 0.5], [0, L.tankH * 0.5]
        ], 14), 0.12);
        const coolantTank = markNamedPart(makeMesh('lance_coolant_tank', tankGeo, matTank));
        coolantTank.position.set(0, tankY, tankZ);
        animGroup.add(coolantTank);
        tankGeo.dispose();

        const bandGeo = makeRoundedBox(L.rTank * 2.25, 0.024 * S, L.rTank * 2.35, 0.006 * S, 2, 2.4);
        for (const sy of [-1, 1]) {
            const band = makeMesh(`lance_tank_bracket_${sy > 0 ? 'top' : 'bot'}`, bandGeo, matFrame);
            band.position.set(0, tankY + sy * (L.tankH * 0.26), tankZ + L.rTank * 0.35);
            animGroup.add(band);
        }
        bandGeo.dispose();

        const gaugeMat = makeCanvasDecal('mat_lance_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E242C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D8E0E8';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.85, Math.PI * 1.85);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FFFFFF';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.72, h * 0.28);
            ctx2d.stroke();
        }, { width: 128, height: 128, clipCircle: true, roughness: 0.16, metalness: 0.12 });
        mountSurfaceDecal('lance_tank_gauge', coolantTank, gaugeMat, [L.rTank * 1.38, L.rTank * 1.38], {
            face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
        });

        for (const sx of [-1, 1]) {
            const hoseGeo = makeTaperedTube([
                [sx * 0.018 * S, tankY + L.tankH * 0.44, tankZ],
                [sx * 0.052 * S, guardBaseY + 0.04 * S, tankZ - 0.025 * S],
                [sx * 0.062 * S, guardTopY + 0.02 * S, -0.045 * S],
                [sx * 0.044 * S, manifoldY, -0.028 * S]
            ], [0.011 * S, 0.012 * S, 0.011 * S, 0.010 * S], 14, 8, { profile: 'round' });
            animGroup.add(makeMesh(`lance_coolant_hose_${sx > 0 ? 'l' : 'r'}`, hoseGeo, matHose));
            hoseGeo.dispose();
        }
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_lance_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(blastGuard, { name: 'col_lance_guard', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}