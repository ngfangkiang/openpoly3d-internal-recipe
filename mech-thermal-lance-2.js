// Asset: mech_thermal_lance | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Mecha Heavy Polearm (Thermal Jousting Lance · 5-Layer Vinyl-Chibi Chunky Hero Anatomy)
// Rig: handheld_showcase | Pivot: grip-center | Sockets: grip, grip_offhand, tip_fx, thruster_fx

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
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'thermal_boost'],
    sceneTags: ['weapon', 'lance', 'mech', 'scifi', 'thermal', 'polearm', 'mecha', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lanceLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.30, step: 0.05 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.40, min: 0.30, max: 0.50, step: 0.04 },
        hasCoolingFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Solaris Vanguard Lance',
            values: { rarity: 'legendary', accentColor: '', lanceLength: 1.05, guardWidth: 0.40, hasCoolingFins: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Thermal Pike',
            values: { rarity: 'rare', accentColor: '', lanceLength: 0.80, guardWidth: 0.30, hasCoolingFins: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Titan Siege Lance',
            values: { rarity: 'legendary', accentColor: '', lanceLength: 1.30, guardWidth: 0.50, hasCoolingFins: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overdrive Plasma Lance',
            values: { rarity: 'epic', accentColor: '#FF5E00', lanceLength: 1.10, guardWidth: 0.40, hasCoolingFins: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cryo-Breacher Joust',
            values: { rarity: 'epic', accentColor: '#00E5FF', lanceLength: 0.95, guardWidth: 0.48, hasCoolingFins: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mecha_vanguard_walker', 'mech_tower_shield', 'thermal_booster_pack', 'plasma_cell_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeDiamondBlade, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lanceLength = clamp(options.lanceLength, 0.80, 1.30, 1.05);
    const guardWidth = clamp(options.guardWidth, 0.30, 0.50, 0.40);
    const hasCoolingFins = options.hasCoolingFins !== undefined ? Boolean(options.hasCoolingFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, lanceLength, guardWidth, hasCoolingFins, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { armor: '#4B6584', frame: '#2E3440', blade: '#B8C4D0', brass: '#A8B2BD', grip: '#30363D', glow: '#00E5FF' },
        epic: { armor: '#5A4A78', frame: '#262A34', blade: '#C4D0DC', brass: '#D4A24C', grip: '#2C2832', glow: '#FF3B6B' },
        legendary: { armor: '#C93B4B', frame: '#2F3542', blade: '#DCE4EC', brass: '#D4A24C', grip: '#2E333B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.30 * S,
        rGrip: 0.028 * S,
        guardW: guardWidth * S,
        guardThickX: 0.116 * S,
        receiverW: guardWidth * 0.66 * S,
        receiverH: 0.22 * S,
        receiverThickX: 0.132 * S,
        chamberH: 0.20 * S,
        rCore: 0.050 * S,
        spireLen: lanceLength * S,
        bladeWBase: 0.162 * S,
        bladeWShoulder: 0.194 * S,
        bladeThickX: 0.064 * S,
        rCell: 0.056 * S,
        hasCoolingFins
    });

    const matArmor = makeMat('mat_lance_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.62,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_lance_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82
    });
    const matBlade = makeMat('mat_lance_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_lance_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_lance_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matLens = makeMat('mat_lance_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.25, transparent: true, opacity: 0.82, depthWrite: false
    });
    const matCore = makeMat('mat_lance_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.6, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lance_armor) matByName.mat_lance_armor.color.set(p.armor);
        if (matByName.mat_lance_frame) matByName.mat_lance_frame.color.set(p.frame);
        if (matByName.mat_lance_blade) matByName.mat_lance_blade.color.set(p.blade);
        if (matByName.mat_lance_brass) matByName.mat_lance_brass.color.set(p.brass);
        if (matByName.mat_lance_core) {
            matByName.mat_lance_core.color.set(g);
            setDayEmissive(matByName.mat_lance_core, g, 0.45);
            setNightEmissive(matByName.mat_lance_core, g, 1.65);
        }
    });

    // 1. Sculpted Tactical Grip (locked at origin [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'lance_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Rear Fusion Battery Counterweight & Boost Thruster (-Y)
    const cellTopY = gripRes.pommelBottomY + 0.018 * S;
    const cellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCell * 0.72, 0.008 * S],
        [L.rCell * 0.94, 0.026 * S],
        [L.rCell * 1.04, 0.075 * S],
        [L.rCell * 1.00, 0.145 * S],
        [L.rCell * 0.78, 0.176 * S],
        [L.rGrip * 1.25, 0.195 * S],
        [0, 0.195 * S]
    ], 14, null, 38), 0.12);
    const rearCell = markNamedPart(makeMesh('lance_rear_cell', cellGeo, matFrame));
    rearCell.position.set(0, cellTopY - 0.195 * S, 0);
    animGroup.add(rearCell);
    cellGeo.dispose();

    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCell * 0.78, 0],
        [L.rCell * 0.86, 0.014 * S],
        [L.rCell * 0.62, 0.068 * S],
        [L.rCell * 0.56, 0.082 * S],
        [0, 0.082 * S]
    ], 14, null, 35), 0.14);
    const nozzleBottomY = cellTopY - 0.258 * S;
    const rearNozzle = markNamedPart(makeMesh('lance_boost_nozzle', nozzleGeo, matBrass));
    rearNozzle.position.set(0, nozzleBottomY, 0);
    animGroup.add(rearNozzle);
    nozzleGeo.dispose();

    const nozzleCoreGeo = makeLatheProfile([
        [0, 0], [L.rCell * 0.52, 0.006 * S], [L.rCell * 0.36, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const nozzleGlow = makeMesh('lance_nozzle_glow', nozzleCoreGeo, matCore, false);
    nozzleGlow.position.set(0, nozzleBottomY + 0.008 * S, 0);
    animGroup.add(nozzleGlow);
    nozzleCoreGeo.dispose();

    for (const sz of [-1, 1]) {
        const bandGeo = makeRoundedBox(L.rCell * 1.85, 0.026 * S, 0.028 * S, 0.008 * S, 2, 2.4);
        const band = makeMesh(`cell_clamp_${sz > 0 ? 'f' : 'b'}`, bandGeo, matArmor);
        band.position.set(0, cellTopY - 0.095 * S, sz * (L.rCell * 0.88));
        animGroup.add(band);
        bandGeo.dispose();

        makeStrutBetween(
            `cell_strut_${sz > 0 ? 'f' : 'b'}`,
            [0, cellTopY - 0.085 * S, sz * (L.rCell * 0.72)],
            [0, gripRes.pommelBottomY + 0.055 * S, sz * (L.rGrip * 1.15)],
            [0.011 * S, 0.009 * S], matBlade, { embed: 0.014 * S, parent: animGroup }
        );
    }

    // 3. Oversized Vamplate Thermal Shroud & Armored Receiver (+Y above grip)
    const guardY = gripRes.topY + 0.028 * S;
    const hw = L.guardW * 0.5;
    const vamplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.036 * S],
        [-hw * 0.76, -0.032 * S],
        [0, -0.048 * S],
        [hw * 0.76, -0.032 * S],
        [hw, 0.036 * S],
        [hw * 0.90, 0.145 * S],
        [hw * 0.56, 0.242 * S],
        [0, 0.260 * S],
        [-hw * 0.56, 0.242 * S],
        [-hw * 0.90, 0.145 * S]
    ], L.guardThickX, 0.014 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.15);
    const vamplate = markNamedPart(makeMesh('lance_vamplate_guard', vamplateGeo, matArmor));
    vamplate.position.set(0, guardY, 0);
    animGroup.add(vamplate);
    vamplateGeo.dispose();

    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.receiverThickX, L.receiverH, L.receiverW, 0.018 * S, 2, 2.5
    ), 0.12);
    const receiver = markNamedPart(makeMesh('lance_receiver_block', receiverGeo, matFrame));
    receiver.position.set(0, guardY + 0.112 * S, 0);
    animGroup.add(receiver);
    receiverGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(
            0.024 * S, 0.088 * S, L.receiverW * 0.56, 0.012 * S, 0.014 * S, 0.005 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        );
        const vent = makeMesh(`receiver_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matBrass);
        vent.position.set(sx * (L.receiverThickX * 0.5 + 0.006 * S), guardY + 0.068 * S, -0.024 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    const rRivet = 0.012 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.guardThickX * 0.84, 0.072 * S, 0.048 * S, 0.012 * S, 2, 2.5
        ), 0.14);
        const bumper = makeMesh(`guard_bumper_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matFrame);
        bumper.position.set(0, guardY + 0.056 * S, sz * (hw - 0.012 * S));
        animGroup.add(bumper);
        bumperGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.018 * S, sz * (hw * 0.66));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Hero Asymmetry: Side Targeting Sensor Pod (-X/+Z shoulder) + Braided Thermal Coolant Conduit (+Z)
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.078 * S, 0.068 * S, 0.012 * S, 2, 2.5), 0.12);
    const sensorPod = markNamedPart(makeMesh('lance_sensor_pod', podGeo, matArmor));
    sensorPod.position.set(-L.receiverThickX * 0.5 - 0.016 * S, guardY + 0.185 * S, L.receiverW * 0.28);
    animGroup.add(sensorPod);
    podGeo.dispose();

    const lensGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.020 * S, 12);
    const sensorLens = makeMesh('lance_sensor_lens', lensGeo, matLens, false);
    sensorLens.position.set(-L.receiverThickX * 0.5 - 0.016 * S, guardY + 0.225 * S, L.receiverW * 0.28);
    animGroup.add(sensorLens);
    lensGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [0.026 * S, cellTopY - 0.055 * S, L.rCell * 0.78],
        [0.048 * S, -0.06 * S, L.rCell * 1.48],
        [0.052 * S, guardY - 0.015 * S, L.receiverW * 0.44],
        [0.036 * S, guardY + 0.058 * S, L.receiverW * 0.36]
    ], [0.013 * S, 0.014 * S, 0.014 * S, 0.012 * S], 18, 10, { profile: 'round' });
    const conduit = markNamedPart(makeMesh('lance_coolant_conduit', conduitGeo, matBrass));
    animGroup.add(conduit);
    conduitGeo.dispose();

    // 512px Mecha Unit Stencil & Hazard Chevron Decal on Receiver (+X outer face)
    const decalMat = makeCanvasDecal('mat_lance_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            const x0 = 24 + i * 78;
            ctx2d.moveTo(x0, h - 78);
            ctx2d.lineTo(x0 + 42, h - 78);
            ctx2d.lineTo(x0 + 22, h - 28);
            ctx2d.lineTo(x0 - 20, h - 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TL-09', w * 0.5, h * 0.40, w - 72);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.24 });
    mountSurfaceDecal('lance_unit_decal', receiver, decalMat, [0.115 * S, 0.062 * S], {
        face: '+x', offsetUV: [0.015 * S, 0.055 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Open Thermal Plasma Condenser Chamber (core_pivot + ring_1_pivot + Roll-Cage Struts)
    const chamberBotY = guardY + 0.222 * S;
    const chamberTopY = chamberBotY + L.chamberH;
    const coreCenterY = (chamberBotY + chamberTopY) * 0.5;

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.094 * S, 0],
        [0.102 * S, 0.014 * S],
        [0.094 * S, 0.036 * S],
        [0.076 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 14, null, 35), 0.14);
    const botCollar = markNamedPart(makeMesh('chamber_collar_bot', collarGeo, matFrame));
    botCollar.position.set(0, chamberBotY - 0.014 * S, 0);
    animGroup.add(botCollar);

    const topCollar = markNamedPart(makeMesh('chamber_collar_top', collarGeo, matFrame));
    topCollar.position.set(0, chamberTopY - 0.018 * S, 0);
    animGroup.add(topCollar);
    collarGeo.dispose();

    const cageCorners = [
        [0.064 * S, 0.076 * S], [-0.064 * S, 0.076 * S],
        [0.064 * S, -0.076 * S], [-0.064 * S, -0.076 * S]
    ];
    for (let i = 0; i < cageCorners.length; i++) {
        const [cx, cz] = cageCorners[i];
        makeStrutBetween(
            `chamber_cage_strut_${i + 1}`,
            [cx, chamberBotY + 0.008 * S, cz],
            [cx * 0.88, chamberTopY + 0.008 * S, cz * 0.88],
            [0.013 * S, 0.011 * S], matBlade, { embed: 0.016 * S, parent: animGroup }
        );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('lance_plasma_core', coreGemGeo, matCore, false));
    coreGemGeo.dispose();

    const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.009 * S, 8, 16);
    const coreBand = makeMesh('lance_core_band', coreBandGeo, matBrass);
    coreBand.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBand);
    coreBandGeo.dispose();

    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const indRingGeo = new THREE.TorusGeometry(0.072 * S, 0.011 * S, 8, 18);
    const indRing = makeMesh('lance_induction_ring', indRingGeo, matBrass);
    indRing.rotation.x = Math.PI * 0.5;
    ring1Pivot.add(indRing);
    indRingGeo.dispose();

    const toothGeo = makeRoundedBox(0.018 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const tooth = makeMesh(`induction_tooth_${i + 1}`, toothGeo, matArmor);
        tooth.position.set(Math.cos(ang) * 0.072 * S, 0, Math.sin(ang) * 0.072 * S);
        ring1Pivot.add(tooth);
    }
    toothGeo.dispose();

    // 5. Multi-Stage Tapered Thermal Lance Spire (+Y)
    const spireBaseY = chamberTopY + 0.010 * S;
    const innerCoreGeo = makeLatheProfile([
        [0, 0],
        [0.056 * S, 0],
        [0.050 * S, L.spireLen * 0.35],
        [0.034 * S, L.spireLen * 0.72],
        [0.012 * S, L.spireLen * 0.90],
        [0, L.spireLen * 0.92]
    ], 12);
    const innerCore = markNamedPart(makeMesh('lance_inner_tang', innerCoreGeo, matFrame));
    innerCore.position.set(0, spireBaseY, 0);
    animGroup.add(innerCore);
    innerCoreGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.spireLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.24
    ), 0.16);
    const lanceBlade = markNamedPart(makeMesh('lance_thermal_blade', bladeGeo, matBlade));
    lanceBlade.position.set(0, spireBaseY, 0);
    animGroup.add(lanceBlade);
    bladeGeo.dispose();

    const cowlH = L.spireLen * 0.38;
    const cowlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.62, 0],
        [L.bladeWBase * 0.62, 0],
        [L.bladeWShoulder * 0.54, cowlH * 0.65],
        [L.bladeWBase * 0.36, cowlH],
        [-L.bladeWBase * 0.36, cowlH],
        [-L.bladeWShoulder * 0.54, cowlH * 0.65]
    ], L.bladeThickX * 1.48, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const lanceCowl = markNamedPart(makeMesh('lance_armor_cowling', cowlGeo, matArmor));
    lanceCowl.position.set(0, spireBaseY - 0.008 * S, 0);
    animGroup.add(lanceCowl);
    cowlGeo.dispose();

    for (const sz of [-1, 1]) {
        const filLen = L.spireLen * 0.44;
        const filGeo = makeRoundedBox(0.014 * S, filLen, 0.018 * S, 0.005 * S, 2, 2.3);
        const fil = makeMesh(`thermal_filament_${sz > 0 ? 'f' : 'b'}`, filGeo, matCore, false);
        fil.position.set(0, spireBaseY + cowlH + filLen * 0.42, sz * (L.bladeWBase * 0.34));
        fil.rotation.x = sz * -0.068;
        animGroup.add(fil);
        filGeo.dispose();
    }

    const coilHeights = [0.22, 0.46, 0.66];
    for (let i = 0; i < coilHeights.length; i++) {
        const frac = coilHeights[i];
        const wZ = L.bladeWShoulder * (1.0 - frac * 0.58);
        const wX = L.bladeThickX * (1.38 - frac * 0.42);
        const coilGeo = bakeConvexEdgeHighlight(makeRoundedBox(wX, 0.026 * S, wZ, 0.008 * S, 2, 2.4), 0.12);
        const coil = makeMesh(`lance_coil_collar_${i + 1}`, coilGeo, matBrass);
        coil.position.set(0, spireBaseY + L.spireLen * frac, 0);
        animGroup.add(coil);
        coilGeo.dispose();
    }

    // 6. Structure Knob: 4-Fin Thermal Radiator Array (adds/removes meshes)
    if (L.hasCoolingFins) {
        const finBaseY = spireBaseY + 0.06 * S;
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0],
            [0.105 * S, -0.045 * S],
            [0.118 * S, 0.055 * S],
            [0.062 * S, 0.245 * S],
            [0, 0.215 * S]
        ], 0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);

        const finAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
        for (let i = 0; i < finAngles.length; i++) {
            const ang = finAngles[i];
            const fin = markNamedPart(makeMesh(`lance_cooling_fin_${i + 1}`, finGeo, matArmor));
            fin.position.set(Math.sin(ang) * 0.048 * S, finBaseY, Math.cos(ang) * 0.062 * S);
            fin.rotation.y = ang;
            animGroup.add(fin);

            const brkGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.034 * S, 0.007 * S, 2, 2.4);
            const brk = makeMesh(`cooling_fin_bracket_${i + 1}`, brkGeo, matFrame);
            brk.position.set(Math.sin(ang) * 0.052 * S, finBaseY + 0.04 * S, Math.cos(ang) * 0.066 * S);
            brk.rotation.y = ang;
            animGroup.add(brk);
            brkGeo.dispose();
        }
        finGeo.dispose();
    }

    const tipY = spireBaseY + L.spireLen;

    // 7. Strongly-Bound Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.14 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('thruster_fx', animGroup, [0, nozzleBottomY, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(animGroup, { name: 'col_lance_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([vamplate, receiver], { name: 'col_lance_vamplate', type: 'box', parentNode: animGroup, layer: 'equipment' });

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