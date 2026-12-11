// Asset: mech_stun_baton | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi tactical mech stun baton with telescoping arc emitter, rotating plasma capacitor core, and skinned wrist tether.

export const meta = {
    id: 'mech_stun_baton',
    name: 'Mech Stun Baton',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'telescopic_extension', 'energy_core', 'electric_stun'],
    sceneTags: ['weapon', 'baton', 'stun_baton', 'mech', 'scifi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        batonLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.46, max: 0.80, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasSideShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heavy Mech Enforcer', values: { rarity: 'epic', accentColor: '', batonLength: 0.62, guardWidth: 0.24, hasSideShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Riot Prod', values: { rarity: 'rare', accentColor: '', batonLength: 0.46, guardWidth: 0.18, hasSideShroud: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Breaker Pike', values: { rarity: 'legendary', accentColor: '', batonLength: 0.80, guardWidth: 0.32, hasSideShroud: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overdrive Arc Mode', values: { rarity: 'epic', accentColor: '#00E5FF', batonLength: 0.68, guardWidth: 0.26, hasSideShroud: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Recon Baton', values: { rarity: 'legendary', accentColor: '#FF9E2C', batonLength: 0.56, guardWidth: 0.22, hasSideShroud: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_riot_shield', 'heavy_mech_pilot', 'plasma_cutter_blade', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot,
        mountPivotAtLocal, makeOffsetGroup, inferEquipmentRoleProfile,
        buildSculptedWeaponGrip, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeFaceted, makeSkinnedTube,
        makeLightningBoltGeo, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const batonLength = clamp(options.batonLength, 0.46, 0.80, 0.62);
    const guardWidth = clamp(options.guardWidth, 0.18, 0.32, 0.24);
    const hasSideShroud = options.hasSideShroud !== undefined ? Boolean(options.hasSideShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, batonLength, guardWidth, hasSideShroud, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { armor: '#43556E', steel: '#B8C4D0', copper: '#D4A24C', core: '#2E3440', grip: '#2B3038', tether: '#2F6FD6', glow: '#00E5FF' },
        epic: { armor: '#E2A42B', steel: '#B8C4D0', copper: '#D96B2B', core: '#2C313A', grip: '#252930', tether: '#3A414A', glow: '#00E5FF' },
        legendary: { armor: '#DCE4EC', steel: '#C8D2DC', copper: '#D4A24C', core: '#272C36', grip: '#2D252C', tether: '#C93B4B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.026 * S,
        guardW: guardWidth * S,
        guardThickX: 0.088 * S,
        housingX: 0.096 * S,
        housingY: 0.115 * S,
        housingZ: 0.128 * S,
        coreGapH: 0.115 * S,
        rCore: 0.036 * S,
        rInductor: 0.052 * S,
        shaftLen: batonLength * S,
        rShaft: 0.032 * S,
        rCoil: 0.048 * S,
        slideMax: 0.14 * S,
        slideOffset: nightMode ? 0.075 * S : 0.0,
        prongH: 0.21 * S,
        prongSpanZ: 0.074 * S,
        prongThickX: 0.036 * S,
        hasSideShroud
    });

    const matArmor = makeMat('mat_baton_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_baton_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_baton_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_baton_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_baton_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matTether = makeMat('mat_baton_tether', 'cloth_accent', {
        color: pal.tether, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matArc = makeMat('mat_baton_arc', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_baton_armor) matByName.mat_baton_armor.color.set(p.armor);
        if (matByName.mat_baton_steel) matByName.mat_baton_steel.color.set(p.steel);
        if (matByName.mat_baton_copper) matByName.mat_baton_copper.color.set(p.copper);
        if (matByName.mat_baton_tether) matByName.mat_baton_tether.color.set(p.tether);
        if (matByName.mat_baton_arc) {
            matByName.mat_baton_arc.color.set(g);
            setDayEmissive(matByName.mat_baton_arc, g, 0.38);
            setNightEmissive(matByName.mat_baton_arc, g, 1.55);
        }
    });

    // Layer 4: Ergonomic tactical grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matCore, gem: matArc }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'baton_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Asymmetric +Z Mech Knuckle Bow bridging pommel to emitter collar
    const bowY0 = gripRes.pommelBottomY + 0.025 * S;
    const bowY1 = gripRes.topY + 0.022 * S;
    const bowZ = L.guardW * 0.42;
    const knuckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.015 * S, bowY0], [bowZ * 0.85, bowY0 - 0.008 * S], [bowZ, bowY0 + 0.036 * S],
        [bowZ, bowY1 - 0.036 * S], [bowZ * 0.88, bowY1 + 0.008 * S], [0.015 * S, bowY1],
        [0.015 * S, bowY1 - 0.024 * S], [bowZ - 0.028 * S, bowY1 - 0.040 * S],
        [bowZ - 0.028 * S, bowY0 + 0.040 * S], [0.015 * S, bowY0 + 0.024 * S]
    ], 0.034 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    animGroup.add(markNamedPart(makeMesh('baton_knuckle_guard', knuckleGeo, matCore)));
    knuckleGeo.dispose();

    // Skinned tactical wrist tether from pommel ring
    const pomRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pomRing = makeMesh('baton_pommel_ring', pomRingGeo, matSteel);
    pomRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pomRing);
    pomRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tether = makeSkinnedTube('baton_wrist_tether', [
        [0, 0, 0], [0.008 * S, -0.062 * S, -0.012 * S], [0.012 * S, -0.132 * S, -0.018 * S]
    ], [0.011 * S, 0.015 * S, 0.007 * S], matTether, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.38
    });
    for (const b of tether.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Layer 3: Oversized Emitter Collar & Capacitor Housing
    const collarY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.018 * S], [-hw * 0.72, -0.028 * S], [0, -0.036 * S],
        [hw * 0.72, -0.028 * S], [hw, 0.018 * S], [hw * 0.82, 0.052 * S],
        [0, 0.058 * S], [-hw * 0.82, 0.052 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const collarMesh = markNamedPart(makeMesh('baton_emitter_collar', collarGeo, matArmor));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const housingY = collarY + 0.095 * S;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingX, L.housingY, L.housingZ, 0.016 * S, 2, 2.55));
    const housingMesh = markNamedPart(makeMesh('baton_emitter_housing', housingGeo, matCore));
    housingMesh.position.set(0, housingY, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    // Side recessed heat-sink vents & chunky rivets
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ventGeo = makeRecessedPanel(0.026 * S, L.housingY * 0.62, L.housingZ * 0.58, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const ventMesh = makeMesh(`baton_vent_${tag}`, ventGeo, matSteel);
        ventMesh.position.set(sx * (L.housingX * 0.5 + 0.005 * S), housingY, 0);
        animGroup.add(ventMesh);
        ventGeo.dispose();

        for (const sz of [-1, 1]) {
            const riv = makeMesh(`baton_collar_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.guardThickX * 0.50), collarY + 0.012 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 512px Holographic Charge Gauge & Hazard Marking Decal on +Z face of housing
    const gaugeMat = makeCanvasDecal('mat_baton_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.armor;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(48 + i * 108, 66, 82, 120);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 44px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-90K', w * 0.5, h - 42, w - 48);
    }, {
        width: 512, height: 320, roughness: 0.16, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('baton_charge_gauge', housingMesh, gaugeMat, [L.housingX * 0.68, L.housingY * 0.52], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Optional Structural Extension: Forearm Deflector Shroud & Side Capacitor Pods
    if (L.hasSideShroud) {
        const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.022 * S, -0.055 * S], [0.022 * S, -0.055 * S],
            [0.036 * S, 0.035 * S], [0.018 * S, 0.095 * S], [-0.026 * S, 0.068 * S]
        ], 0.092 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
        const shroudMesh = markNamedPart(makeMesh('baton_forearm_shroud', shroudGeo, matArmor));
        shroudMesh.position.set(0, collarY - 0.018 * S, -(hw * 0.66));
        animGroup.add(shroudMesh);
        shroudGeo.dispose();

        const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.055 * S], [0.022 * S, -0.052 * S], [0.028 * S, -0.030 * S],
            [0.028 * S, 0.036 * S], [0.020 * S, 0.055 * S], [0, 0.058 * S]
        ], 12));
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const pod = makeMesh(`baton_cap_pod_${tag}`, podGeo, matCopper);
            pod.position.set(sx * (L.housingX * 0.5 + 0.026 * S), housingY + 0.008 * S, -0.018 * S);
            animGroup.add(pod);

            const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.088 * S, 0.048 * S, 0.005 * S, 2, 2.4));
            const fin = makeMesh(`baton_stabilizer_fin_${tag}`, finGeo, matArmor);
            fin.position.set(sx * (L.housingX * 0.5 + 0.024 * S), collarY + 0.022 * S, -0.022 * S);
            animGroup.add(fin);
            finGeo.dispose();
        }
        podGeo.dispose();
    }

    // Open Induction Chamber + Rotating Energy Core (`core_pivot`) & Inductor Ring (`ring_1_pivot`)
    const coreY = housingY + L.housingY * 0.5 + L.coreGapH * 0.5;
    const upperMountY = housingY + L.housingY * 0.5 + L.coreGapH;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `baton_core_bridge_${tag}`,
            [sx * (L.housingX * 0.42), housingY + L.housingY * 0.42, 0],
            [sx * (L.rShaft * 1.18), upperMountY + 0.018 * S, 0],
            [0.014 * S, 0.012 * S], matSteel, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('baton_plasma_core', gemGeo, matArc, false));
    gemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rInductor, 0.008 * S, 8, 18);
    ringGeo.rotateX(Math.PI * 0.5);
    ringPivot.add(makeMesh('baton_inductor_ring', ringGeo, matCopper));
    ringGeo.dispose();

    // Telescoping Stun Shaft (`baton_slide_pivot`, prismatic_slide along +Y)
    const slidePivot = markNamedPart(mountPivotAtLocal('baton_slide_pivot', animGroup, [0, upperMountY, 0], {
        role: 'telescopic_shaft', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.slideMax] }, defaultOpenRatio: nightMode ? 0.54 : 0
    }));
    const slideOffset = makeOffsetGroup(slidePivot, 'baton_slide_offset', { rot: [0, 0, 0], pos: [0, L.slideOffset, 0] });

    // Layer 1: Dark Metallic Stepped Core Shaft (watertight lathe)
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.025 * S], [L.rShaft * 1.48, -0.022 * S], [L.rShaft * 1.48, 0.032 * S],
        [L.rShaft * 1.12, 0.052 * S], [L.rShaft, 0.08 * S],
        [L.rShaft * 0.94, L.shaftLen * 0.72], [L.rShaft * 1.28, L.shaftLen * 0.84],
        [L.rShaft * 1.28, L.shaftLen], [0, L.shaftLen + 0.008 * S]
    ], 14));
    slideOffset.add(markNamedPart(makeMesh('baton_shaft_core', shaftGeo, matCore)));
    shaftGeo.dispose();

    // Layer 2: Armor Shroud Plates & Copper Induction Coils along shaft
    const shroudH = L.shaftLen * 0.56;
    const shroudY = L.shaftLen * 0.40;
    for (const sz of [-1, 1]) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaft * 1.46, shroudH, 0.024 * S, 0.007 * S, 2, 2.5));
        const plate = makeMesh(`baton_shaft_armor_${sz > 0 ? 'f' : 'b'}`, plateGeo, matArmor);
        plate.position.set(0, shroudY, sz * (L.rShaft * 0.96));
        slideOffset.add(plate);
        plateGeo.dispose();
    }

    const coilGeo = new THREE.TorusGeometry(L.rCoil, 0.011 * S, 8, 16);
    coilGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const cy = L.shaftLen * (0.24 + i * 0.24);
        const coil = makeMesh(`baton_coil_ring_${i + 1}`, coilGeo, matCopper);
        coil.position.set(0, cy, 0);
        slideOffset.add(coil);
    }
    coilGeo.dispose();

    // Emitter Crown Yoke & Twin Sculpted High-Voltage Arc Prongs (±Z plane)
    const yokeY = L.shaftLen + 0.012 * S;
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaft * 2.4, 0.072 * S, L.prongSpanZ * 2.15, 0.014 * S, 2, 2.5));
    const yokeMesh = markNamedPart(makeMesh('baton_emitter_yoke', yokeGeo, matArmor));
    yokeMesh.position.set(0, yokeY, 0);
    slideOffset.add(yokeMesh);
    yokeGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0.026 * S, 0], [0.036 * S, L.prongH * 0.58],
        [0.018 * S, L.prongH], [-0.014 * S, L.prongH * 0.92], [-0.026 * S, L.prongH * 0.45]
    ], L.prongThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.16);
    const tipNodeGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const prong = markNamedPart(makeMesh(`baton_arc_prong_${tag}`, prongGeo, matSteel));
        prong.position.set(0, yokeY + 0.018 * S, sz * L.prongSpanZ);
        if (sz < 0) prong.rotation.y = Math.PI;
        slideOffset.add(prong);

        const tipNode = makeMesh(`baton_electrode_tip_${tag}`, tipNodeGeo, matCopper);
        tipNode.position.set(0, yokeY + 0.018 * S + L.prongH * 0.86, sz * (L.prongSpanZ - 0.006 * S));
        slideOffset.add(tipNode);
    }
    prongGeo.dispose();
    tipNodeGeo.dispose();

    // High-Voltage Plasma Arc Bolt bridging inner electrode tips
    const arcY = yokeY + 0.018 * S + L.prongH * 0.86;
    const arcSpanZ = L.prongSpanZ - 0.010 * S;
    const arcGeo = makeLightningBoltGeo([0, arcY, -arcSpanZ], [0, arcY, arcSpanZ], {
        segments: 7, jaggedness: 0.020 * S, radius: 0.0085 * S, branches: 1, seed: 42
    });
    const arcMesh = markNamedPart(makeMesh('baton_arc_bolt', arcGeo, matArc, false));
    arcMesh.userData.allowFloat = true;
    slideOffset.add(arcMesh);
    arcGeo.dispose();

    const tipLocalY = yokeY + 0.018 * S + L.prongH;

    // Hardware Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', slideOffset, [0, tipLocalY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_baton_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}