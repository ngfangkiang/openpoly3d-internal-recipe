// Asset: industrial_pile_bunker | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi hydraulic pile bunker melee weapon with telescoping tungsten stake,
// rotary thermal charge core, knuckle-guard frame, and optional twin side booster canisters.

export const meta = {
    id: 'industrial_pile_bunker',
    name: 'Hydraulic Pile Bunker',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'prismatic_strike', 'energy_core', 'two_handed_optional'],
    sceneTags: ['weapon', 'melee', 'pile_bunker', 'hydraulic', 'scifi', 'mecha', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_industrial', options: ['hazard_industrial', 'tactical_stealth', 'crimson_mecha'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spikeLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        hasSideBoosters: { type: 'boolean', group: 'structure', default: true },
        spikeExtend: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Bunker Mk-IX', values: { colorway: 'hazard_industrial', accentColor: '', spikeLength: 0.56, hasSideBoosters: true, spikeExtend: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Breacher', values: { colorway: 'tactical_stealth', accentColor: '', spikeLength: 0.44, hasSideBoosters: false, spikeExtend: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Overdrive', values: { colorway: 'crimson_mecha', accentColor: '', spikeLength: 0.72, hasSideBoosters: true, spikeExtend: 1.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Plasma Thermal Core', values: { colorway: 'tactical_stealth', accentColor: '#00E5FF', spikeLength: 0.60, hasSideBoosters: true, spikeExtend: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Piston Ram', values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', spikeLength: 0.52, hasSideBoosters: false, spikeExtend: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_breacher_trooper', 'hydraulic_tower_shield', 'heavy_mech_thruster_pack', 'industrial_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeDiamondBlade, makeTaperedTube, makeCogPoints, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_industrial', 'tactical_stealth', 'crimson_mecha'], 'hazard_industrial');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spikeLength = clamp(options.spikeLength, 0.44, 0.72, 0.56);
    const hasSideBoosters = options.hasSideBoosters !== undefined ? Boolean(options.hasSideBoosters) : true;
    const spikeExtend = clamp(options.spikeExtend, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spikeLength, hasSideBoosters, spikeExtend, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: hasSideBoosters ? 'epic' : 'rare', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        hazard_industrial: { armor: '#E6A82E', steel: '#B8C4D0', core: '#363D47', brass: '#D4A24C', grip: '#2D3138', rubber: '#262A30', glow: '#FF9E2C' },
        tactical_stealth: { armor: '#46505E', steel: '#A8B5C4', core: '#252A32', brass: '#8E99A8', grip: '#22262C', rubber: '#1E2228', glow: '#00E5FF' },
        crimson_mecha: { armor: '#C93B4B', steel: '#DCE4EC', core: '#2C313A', brass: '#D4A24C', grip: '#34282C', rubber: '#24272D', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_industrial;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.025 * S,
        breechBotY: 0.115 * S,
        breechLen: 0.42 * S,
        breechTopY: 0.535 * S,
        housingW: 0.155 * S,
        housingD: 0.215 * S,
        coreY: 0.285 * S,
        rCore: 0.044 * S,
        spikeBaseY: 0.34 * S,
        strokeLen: 0.22 * S,
        spikeShaftLen: spikeLength * 0.46 * S,
        spikeHeadLen: spikeLength * 0.54 * S,
        rStake: 0.036 * S,
        rAccum: 0.046 * S,
        accumLen: 0.18 * S,
        rBooster: 0.034 * S,
        boosterLen: 0.26 * S,
        rRivet: 0.011 * S,
        rHose: 0.010 * S,
        hasSideBoosters
    });

    const matArmor = makeMat('mat_bunker_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.38, metalness: 0.22, hdrMetalness: 0.45,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_bunker_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matBrass = makeMat('mat_bunker_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_bunker_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_bunker_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matEmissive = makeMat('mat_bunker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_industrial;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_core) matByName.mat_bunker_core.color.set(p.core);
        if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
        if (matByName.mat_bunker_glow) {
            matByName.mat_bunker_glow.color.set(g);
            setDayEmissive(matByName.mat_bunker_glow, g, 0.32);
            setNightEmissive(matByName.mat_bunker_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Knurled Grip & Knuckle-Guard Cage (centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matCore, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const knuckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.015 * S, gripRes.pommelBottomY + 0.01 * S],
        [0.095 * S, gripRes.pommelBottomY + 0.025 * S],
        [0.118 * S, 0.0],
        [0.102 * S, L.breechBotY + 0.025 * S],
        [-0.015 * S, L.breechBotY + 0.025 * S],
        [-0.015 * S, L.breechBotY - 0.012 * S],
        [0.068 * S, L.breechBotY - 0.012 * S],
        [0.082 * S, 0.0],
        [0.064 * S, gripRes.pommelBottomY + 0.048 * S],
        [-0.015 * S, gripRes.pommelBottomY + 0.042 * S]
    ], 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const knuckleGuard = markNamedPart(makeMesh('bunker_knuckle_guard', knuckleGeo, matCore));
    animGroup.add(knuckleGuard);
    knuckleGeo.dispose();

    // 2. Rear Forearm Brace & Pneumatic Accumulator (-Y counterweight)
    const rearCapY = gripRes.pommelBottomY - 0.024 * S;
    const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.86, 0.068 * S, L.housingD * 0.78, 0.014 * S, 2, 2.4));
    const rearCap = markNamedPart(makeMesh('bunker_rear_block', rearCapGeo, matCore));
    rearCap.position.set(0, rearCapY, -0.028 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    const accumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rAccum * 0.82, 0],
        [L.rAccum, 0.016 * S],
        [L.rAccum, L.accumLen * 0.32],
        [L.rAccum * 1.12, L.accumLen * 0.36],
        [L.rAccum * 1.12, L.accumLen * 0.48],
        [L.rAccum, L.accumLen * 0.52],
        [L.rAccum, L.accumLen * 0.86],
        [L.rAccum * 0.78, L.accumLen],
        [0, L.accumLen]
    ], 14, null, 38), 0.12);
    const accumMesh = markNamedPart(makeMesh('bunker_rear_accumulator', accumGeo, matArmor));
    accumMesh.position.set(0, rearCapY - L.accumLen + 0.018 * S, -0.048 * S);
    animGroup.add(accumMesh);
    accumGeo.dispose();

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.014 * S], [0.023 * S, 0.016 * S], [0, 0.016 * S]
    ], 14, null, 35);
    const gaugeBezel = markNamedPart(makeMesh('bunker_pressure_gauge', gaugeBezelGeo, matBrass));
    gaugeBezel.rotation.x = -Math.PI * 0.5;
    gaugeBezel.position.set(0, rearCapY, -0.028 * S - L.housingD * 0.39);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const gaugeDecalMat = makeCanvasDecal('mat_bunker_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1A1F26';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.38, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B30';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.38, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.20);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.12 });
    mountSurfaceDecal('bunker_gauge_face', gaugeBezel, gaugeDecalMat, [0.044 * S, 0.044 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: gaugeBezel
    });

    const cushionGeo = makeRoundedBox(L.housingW * 0.72, 0.14 * S, 0.036 * S, 0.012 * S, 2, 2.5);
    const cushion = makeMesh('bunker_forearm_cushion', cushionGeo, matRubber);
    cushion.position.set(0, rearCapY - 0.075 * S, 0.018 * S);
    animGroup.add(cushion);
    cushionGeo.dispose();

    for (const sx of [-1, 1]) {
        const brace = makeStrutBetween(`bunker_brace_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.housingW * 0.38, rearCapY, -0.02 * S],
            [sx * L.housingW * 0.44, L.breechBotY + 0.04 * S, -0.045 * S],
            [0.014 * S, 0.016 * S], matSteel, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
        markNamedPart(brace);
    }

    // 3. Heavy Breech Receiver & Stepped Armored Cowling (+Y body)
    const receiverMidY = L.breechBotY + L.breechLen * 0.5;
    const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.88, L.breechLen, L.housingD * 0.86, 0.016 * S, 2, 2.5));
    const receiverCore = markNamedPart(makeMesh('bunker_receiver_core', coreGeo, matCore));
    receiverCore.position.set(0, receiverMidY, 0);
    animGroup.add(receiverCore);
    coreGeo.dispose();

    const cowlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.housingD * 0.52, L.breechBotY],
        [L.housingD * 0.54, L.breechBotY + 0.02 * S],
        [L.housingD * 0.58, L.breechBotY + 0.14 * S],
        [L.housingD * 0.50, L.breechTopY - 0.04 * S],
        [L.housingD * 0.36, L.breechTopY + 0.01 * S],
        [-L.housingD * 0.38, L.breechTopY + 0.01 * S],
        [-L.housingD * 0.54, L.breechTopY - 0.08 * S],
        [-L.housingD * 0.58, L.breechBotY + 0.12 * S]
    ], L.housingW, 0.014 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.15);
    const armorCowling = markNamedPart(makeMesh('bunker_armor_cowling', cowlGeo, matArmor));
    animGroup.add(armorCowling);
    cowlGeo.dispose();

    const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.78, 0.18 * S, 0.032 * S, 0.008 * S, 2, 2.5));
    const frontPlate = markNamedPart(makeMesh('bunker_front_armor_plate', frontPlateGeo, matArmor));
    frontPlate.position.set(0, L.breechBotY + 0.24 * S, L.housingD * 0.52 + 0.008 * S);
    animGroup.add(frontPlate);
    frontPlateGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_bunker_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 30, 0);
            ctx2d.lineTo(i * 64 - 16, 48);
            ctx2d.lineTo(i * 64 - 46, 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PB-09', w * 0.5, h * 0.54, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('HYDRAULIC RAM', w * 0.5, h * 0.82, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('bunker_front_stencil', frontPlate, stencilMat, [L.housingW * 0.64, 0.11 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.024 * S, 0.125 * S, 0.105 * S, 0.012 * S, 0.013 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const vent = markNamedPart(makeMesh(`bunker_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matCore));
        vent.position.set(sx * (L.housingW * 0.5 + 0.008 * S), L.breechBotY + 0.15 * S, 0.018 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // Rear Spine Assist Handle (for two-handed bracing / grip_offhand)
    const assistGeo = makeTaperedTube([
        [0, L.breechBotY + 0.08 * S, -L.housingD * 0.44],
        [0, L.breechBotY + 0.11 * S, -L.housingD * 0.72],
        [0, L.breechBotY + 0.27 * S, -L.housingD * 0.72],
        [0, L.breechBotY + 0.30 * S, -L.housingD * 0.44]
    ], 0.016 * S, 16, 10, { profile: 'round', capEnds: true });
    const assistHandle = markNamedPart(makeMesh('bunker_assist_handle', assistGeo, matGrip));
    animGroup.add(assistHandle);
    assistGeo.dispose();

    // 4. Heavy Impact Collar & 4 Corner Brace Fangs at Muzzle
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 1.18, 0.072 * S, L.housingD * 1.06, 0.014 * S, 2, 2.5));
    const muzzleCollar = markNamedPart(makeMesh('bunker_muzzle_collar', collarGeo, matSteel));
    muzzleCollar.position.set(0, L.breechTopY + 0.018 * S, 0);
    animGroup.add(muzzleCollar);
    collarGeo.dispose();

    const fangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0.022 * S, 0], [0.014 * S, 0.068 * S], [-0.006 * S, 0.068 * S]
    ], 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.15);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fang = makeMesh(`bunker_impact_fang_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, fangGeo, matCore);
            fang.position.set(sx * L.housingW * 0.42, L.breechTopY + 0.036 * S, sz * L.housingD * 0.36);
            if (sz < 0) fang.rotation.y = Math.PI;
            animGroup.add(fang);
        }
    }
    fangGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const ry of [L.breechBotY + 0.05 * S, L.breechTopY - 0.04 * S]) {
            for (const rz of [-L.housingD * 0.34, L.housingD * 0.34]) {
                const riv = makeMesh(`bunker_rivet_${sx > 0 ? 'l' : 'r'}_${ry.toFixed(2)}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(sx * (L.housingW * 0.50), ry, rz);
                animGroup.add(riv);
            }
        }
    }
    rivetGeo.dispose();

    // 5. Rotary Energy Core & Brass Heat-Sink Cog (`core_pivot`)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, -0.025 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(8, L.housingW * 0.56, L.housingW * 0.45, 0.45),
        0.032 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 }
    ), 0.14);
    corePivot.add(makeMesh('bunker_core_cog', cogGeo, matBrass));
    cogGeo.dispose();

    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGemGeo.scale(1.9, 0.72, 1.9);
    corePivot.add(makeMesh('bunker_thermal_core', coreGemGeo, matEmissive, false));
    coreGemGeo.dispose();

    // 6. Telescoping Pile Bunker Stake (`spike_slide_pivot` prismatic_slide + faceted diamond head)
    const spikePivot = markNamedPart(mountPivotAtLocal('spike_slide_pivot', animGroup, [0, L.spikeBaseY, 0], {
        role: 'bunker_spike', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.strokeLen] }, defaultOpenRatio: spikeExtend
    }));
    const spikeOffset = makeOffsetGroup(spikePivot, 'spike_slide_offset', [0, 0, 0], [0, L.strokeLen * spikeExtend, 0]);

    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rStake * 1.15, 0],
        [L.rStake * 1.15, 0.04 * S],
        [L.rStake, 0.055 * S],
        [L.rStake, L.spikeShaftLen * 0.45],
        [L.rStake * 1.18, L.spikeShaftLen * 0.48],
        [L.rStake * 1.18, L.spikeShaftLen * 0.56],
        [L.rStake * 0.94, L.spikeShaftLen * 0.60],
        [L.rStake * 0.94, L.spikeShaftLen],
        [0, L.spikeShaftLen]
    ], 12, null, 34), 0.16);
    const spikeShaft = markNamedPart(makeMesh('bunker_stake_shaft', shaftGeo, matSteel));
    spikeOffset.add(spikeShaft);
    shaftGeo.dispose();

    const stakeRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rStake * 1.38, 0], [L.rStake * 1.38, 0.028 * S], [L.rStake * 1.12, 0.046 * S], [0, 0.046 * S]
    ], 12, null, 35), 0.14);
    const stakeCollar = markNamedPart(makeMesh('bunker_stake_collar', stakeRingGeo, matBrass));
    stakeCollar.position.set(0, L.spikeShaftLen - 0.015 * S, 0);
    spikeOffset.add(stakeCollar);
    stakeRingGeo.dispose();

    const headGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.spikeHeadLen, L.rStake * 2.55, L.rStake * 2.85, L.rStake * 1.95, 0.62
    ), 0.18);
    const spikeHead = markNamedPart(makeMesh('bunker_stake_head', headGeo, matSteel));
    spikeHead.position.set(0, L.spikeShaftLen + 0.015 * S, 0);
    spikeOffset.add(spikeHead);
    headGeo.dispose();

    const thermalStripGeo = makeRoundedBox(L.rStake * 2.02, L.spikeHeadLen * 0.44, 0.016 * S, 0.004 * S, 2, 2.4);
    const thermalStrip = makeMesh('bunker_stake_glow_strip', thermalStripGeo, matEmissive, false);
    thermalStrip.position.set(0, L.spikeShaftLen + L.spikeHeadLen * 0.34, 0);
    spikeOffset.add(thermalStrip);
    thermalStripGeo.dispose();

    // 7. Structure Knob: Optional Twin Side Hydraulic Boosters & Braided Hoses
    if (L.hasSideBoosters) {
        const boosterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBooster * 0.78, 0],
            [L.rBooster, 0.018 * S],
            [L.rBooster, L.boosterLen * 0.22],
            [L.rBooster * 1.14, L.boosterLen * 0.26],
            [L.rBooster * 1.14, L.boosterLen * 0.34],
            [L.rBooster, L.boosterLen * 0.38],
            [L.rBooster, L.boosterLen * 0.84],
            [L.rBooster * 0.72, L.boosterLen],
            [0, L.boosterLen]
        ], 12, null, 36), 0.13);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const bx = sx * (L.housingW * 0.5 + L.rBooster * 1.25);
            const by = L.breechBotY + 0.11 * S;
            const bz = -0.02 * S;

            const booster = markNamedPart(makeMesh(`bunker_booster_${sideTag}`, boosterGeo, matArmor));
            booster.position.set(bx, by, bz);
            animGroup.add(booster);

            for (const mountY of [by + 0.05 * S, by + L.boosterLen - 0.05 * S]) {
                makeStrutBetween(`bunker_booster_clamp_${sideTag}_${mountY.toFixed(2)}`,
                    [sx * L.housingW * 0.38, mountY, bz],
                    [bx, mountY, bz],
                    0.013 * S, matBrass, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
            }

            const hoseGeo = makeTaperedTube([
                [sx * L.rAccum * 0.75, rearCapY - 0.04 * S, -0.05 * S],
                [sx * (L.housingW * 0.62), 0.02 * S, -0.095 * S],
                [bx, by + 0.015 * S, bz]
            ], L.rHose, 14, 8, { profile: 'round', capEnds: true });
            const hose = markNamedPart(makeMesh(`bunker_hydraulic_hose_${sideTag}`, hoseGeo, matRubber));
            animGroup.add(hose);
            hoseGeo.dispose();
        }
        boosterGeo.dispose();

        // Hero Asymmetry: Left-side external thermal exhaust shroud + glowing vent cell
        const exhaustGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.13 * S, 0.064 * S, 0.008 * S, 2, 2.4));
        const exhaustShroud = markNamedPart(makeMesh('bunker_exhaust_manifold_l', exhaustGeo, matCore));
        exhaustShroud.position.set(L.housingW * 0.5 + L.rBooster * 2.1, L.breechBotY + 0.25 * S, 0.015 * S);
        animGroup.add(exhaustShroud);
        exhaustGeo.dispose();

        const cellGeo = makeRoundedBox(0.014 * S, 0.088 * S, 0.036 * S, 0.004 * S, 2, 2.2);
        const exhaustCell = makeMesh('bunker_exhaust_glow_l', cellGeo, matEmissive, false);
        exhaustCell.position.set(L.housingW * 0.5 + L.rBooster * 2.1 + 0.014 * S, L.breechBotY + 0.25 * S, 0.015 * S);
        animGroup.add(exhaustCell);
        cellGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.breechBotY + 0.19 * S, -L.housingD * 0.72], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', spikeOffset, [0, L.spikeShaftLen + L.spikeHeadLen + 0.015 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_bunker_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(spikeOffset, { name: 'col_bunker_spike', type: 'box', parentNode: spikeOffset, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}