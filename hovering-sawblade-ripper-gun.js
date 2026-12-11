// Asset: hovering_sawblade_ripper_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi sci-fi magnetic-rail ripper launcher with hovering sawblade core_pivot & -Z recoil_slide_pivot.
// Strict +Z bore corridor, grip-center [0,0,0], dual-side telemetry/hazard decals, and 3-tier attachment structure.

export const meta = {
    id: 'hovering_sawblade_ripper_gun',
    name: 'Hovering Sawblade Ripper Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'prismatic_recoil'],
    sceneTags: ['weapon', 'gun', 'ripper', 'sawblade', 'scifi', 'cyber', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.04 },
        bladeDiameter: { type: 'number', group: 'proportion', default: 0.27, min: 0.20, max: 0.34, step: 0.02 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'holo_mag', options: ['stripped', 'holo_optic', 'holo_mag'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apex Mag-Ripper',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.42, bladeDiameter: 0.27, attachmentStyle: 'holo_mag', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scrap Saw Carbine',
            values: { rarity: 'rare', accentColor: '', barrelLength: 0.32, bladeDiameter: 0.20, attachmentStyle: 'stripped', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Siege Shredder',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.54, bladeDiameter: 0.34, attachmentStyle: 'holo_mag', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Neon Plasma Ripper',
            values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.46, bladeDiameter: 0.28, attachmentStyle: 'holo_mag', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide-Disc Recon',
            values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.38, bladeDiameter: 0.32, attachmentStyle: 'holo_optic', nightMode: false, scale: 1.02 }
        }
    },
    relatedAssets: ['scifi_cyber_trooper', 'plasma_saw_disc_projectile', 'energy_cell_pickup', 'industrial_weapon_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeVolumetricShellPair,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.32, 0.54, 0.42);
    const bladeDiameter = clamp(options.bladeDiameter, 0.20, 0.34, 0.27);
    const attachmentStyle = pick(options.attachmentStyle, ['stripped', 'holo_optic', 'holo_mag'], 'holo_mag');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, bladeDiameter, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { chassis: '#6D7A89', frame: '#2E3440', blade: '#C8D4E0', coil: '#9AA4B2', grip: '#252930', glow: '#2F81F7' },
        epic: { chassis: '#4C446E', frame: '#242733', blade: '#C2CEE0', coil: '#C99748', grip: '#22212B', glow: '#FF3B6B' },
        legendary: { chassis: '#D88D2B', frame: '#2B313B', blade: '#DCE5EE', coil: '#D4A24C', grip: '#23272E', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasHoloOptic = attachmentStyle === 'holo_optic' || attachmentStyle === 'holo_mag';
    const hasSideMag = attachmentStyle === 'holo_mag';
    const rBladeOuter = bladeDiameter * 0.5 * S;
    const forkLen = barrelLength * S;
    const forkBaseZ = 0.27 * S;
    const forkTipZ = forkBaseZ + forkLen;
    const bladeCenterZ = forkBaseZ + forkLen * 0.56;
    const muzzleZ = Math.max(forkTipZ, bladeCenterZ + rBladeOuter) + 0.036 * S;

    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.024 * S,
        receiverW: 0.114 * S,
        receiverH: 0.138 * S,
        receiverLen: 0.37 * S,
        receiverY: 0.145 * S,
        receiverMidZ: 0.095 * S,
        barrelY: 0.156 * S,
        topRailY: 0.222 * S,
        forkBaseZ,
        forkLen,
        forkTipZ,
        forkHalfX: rBladeOuter + 0.044 * S,
        forkThickX: 0.038 * S,
        forkH: 0.064 * S,
        rBladeOuter,
        rBladeInner: rBladeOuter * 0.72,
        bladeThickY: 0.014 * S,
        bladeCenterZ,
        rHub: rBladeOuter * 0.30,
        recoilStroke: 0.056 * S,
        foregripZ: 0.255 * S,
        foregripY: 0.022 * S,
        muzzleZ,
        hasHoloOptic,
        hasSideMag
    });

    const matChassis = makeMat('mat_ripper_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.32, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_ripper_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBlade = makeMat('mat_ripper_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCoil = makeMat('mat_ripper_coil', 'metal_hardware', {
        color: pal.coil, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_ripper_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_ripper_glass', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ripper_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matHalo = makeMat('mat_ripper_halo', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        transparent: true, opacity: nightMode ? 0.58 : 0.36, depthWrite: false, side: THREE.DoubleSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.8, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        const isNight = Boolean(applied.nightMode);
        if (matByName.mat_ripper_chassis) matByName.mat_ripper_chassis.color.set(p.chassis);
        if (matByName.mat_ripper_frame) matByName.mat_ripper_frame.color.set(p.frame);
        if (matByName.mat_ripper_blade) matByName.mat_ripper_blade.color.set(p.blade);
        if (matByName.mat_ripper_coil) matByName.mat_ripper_coil.color.set(p.coil);
        if (matByName.mat_ripper_glass) matByName.mat_ripper_glass.color.set(g);
        if (matByName.mat_ripper_glow) {
            matByName.mat_ripper_glow.color.set(g);
            setDayEmissive(matByName.mat_ripper_glow, g, 0.42);
            setNightEmissive(matByName.mat_ripper_glow, g, 1.50);
        }
        if (matByName.mat_ripper_halo) {
            matByName.mat_ripper_halo.color.set(g);
            matByName.mat_ripper_halo.opacity = isNight ? 0.58 : 0.36;
            setDayEmissive(matByName.mat_ripper_halo, g, 0.35);
            setNightEmissive(matByName.mat_ripper_halo, g, 1.35);
        }
    });

    // 1. Primary Ergonomic Grip centered strictly at [0, 0, 0] + Trigger Guard
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matFrame, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'ripper_grip'
    });
    gripRes.group.rotation.x = -0.15;
    animGroup.add(markNamedPart(gripRes.group));

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.088 * S], [0.115 * S, 0.088 * S], [0.105 * S, 0.022 * S],
        [0.022 * S, 0.012 * S], [0.022 * S, 0.030 * S], [0.088 * S, 0.036 * S],
        [0.094 * S, 0.072 * S], [0.012 * S, 0.072 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.10);
    animGroup.add(markNamedPart(makeMesh('ripper_trigger_guard', trigGuardGeo, matFrame)));
    trigGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.056 * S, 0.082 * S], [0.070 * S, 0.082 * S], [0.058 * S, 0.044 * S], [0.048 * S, 0.046 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    animGroup.add(makeMesh('ripper_trigger', triggerGeo, matCoil));
    triggerGeo.dispose();

    // 2. Sculpted Buttstock (-Z rear)
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.075 * S, 0.195 * S], [-0.265 * S, 0.185 * S], [-0.275 * S, 0.062 * S],
        [-0.215 * S, 0.062 * S], [-0.155 * S, 0.110 * S], [-0.075 * S, 0.092 * S]
    ], 0.074 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.12);
    animGroup.add(markNamedPart(makeMesh('ripper_buttstock', stockGeo, matChassis)));
    stockGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.136 * S, 0.028 * S, 0.010 * S, 2, 2.5));
    const buttpad = markNamedPart(makeMesh('ripper_buttpad', buttpadGeo, matGrip));
    buttpad.position.set(0, 0.124 * S, -0.274 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.032 * S, 0.125 * S, 0.010 * S, 2, 2.5));
    const cheek = makeMesh('ripper_cheek_rest', cheekGeo, matGrip);
    cheek.position.set(0, 0.198 * S, -0.172 * S);
    animGroup.add(cheek);
    cheekGeo.dispose();

    // 3. Multi-Layer Armored Receiver (Dark Core + Chassis + Side Recessed Vents)
    const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.86, L.receiverH * 0.90, L.receiverLen * 1.04, 0.014 * S, 2, 2.5));
    const receiverCore = markNamedPart(makeMesh('ripper_receiver_core', coreGeo, matFrame));
    receiverCore.position.set(0, L.receiverY, L.receiverMidZ);
    animGroup.add(receiverCore);
    coreGeo.dispose();

    const shellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH * 0.74, L.receiverLen * 0.84, 0.016 * S, 2, 2.55));
    const receiverShell = markNamedPart(makeMesh('ripper_receiver_armor', shellGeo, matChassis));
    receiverShell.position.set(0, L.receiverY + 0.008 * S, L.receiverMidZ + 0.008 * S);
    animGroup.add(receiverShell);
    shellGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventFace = sx > 0 ? '+x' : '-x';
        const ventGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.018 * S, 0.052 * S, 0.115 * S, 0.009 * S, 0.009 * S, 0.004 * S, { upAxis: ventFace }
        ), 0.10);
        const vent = makeMesh(`receiver_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        vent.position.set(sx * (L.receiverW * 0.5 + 0.005 * S), L.receiverY - 0.020 * S, L.receiverMidZ + 0.075 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // 4. Dual-Side 512px Telemetry HUD (+X) & Industrial Hazard Plate (-X)
    const hudMat = makeCanvasDecal('mat_ripper_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 58px monospace';
        ctx2d.fillText('RPM 8400', 26, 86, w - 52);
        ctx2d.fillStyle = '#FFE08A';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('MAG-LOCK OK', 26, 138, w - 52);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#2D3A4A';
            ctx2d.fillRect(26 + i * 74, 168, 58, 54);
        }
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.10, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('ripper_hud_decal', receiverShell, hudMat, [0.115 * S, 0.056 * S], {
        face: '+x', offsetUV: [-0.045 * S, 0.012 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const hazardMat = makeCanvasDecal('mat_ripper_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B632';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 24, h);
            ctx2d.lineTo(x + 24 + h * 0.55, 0);
            ctx2d.lineTo(x + h * 0.55, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#14181F';
        ctx2d.fillRect(24, 54, w - 48, h - 108);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('MK-IV RIPPER', 46, 146, w - 92);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.12, transparent: false });
    mountSurfaceDecal('ripper_hazard_decal', receiverShell, hazardMat, [0.115 * S, 0.054 * S], {
        face: '-x', offsetUV: [0.045 * S, 0.012 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Reciprocating Charging Slide (Prismatic -Z Recoil Joint)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.topRailY, L.receiverMidZ + 0.015 * S], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const slideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.66, 0.030 * S, 0.23 * S, 0.008 * S, 2, 2.5));
    recoilPivot.add(makeMesh('ripper_recoil_slide', slideGeo, matFrame));
    slideGeo.dispose();

    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.96, 0.018 * S, 0.032 * S, 0.006 * S, 2, 2.4));
    const chargeHandle = makeMesh('ripper_charging_handle', handleGeo, matCoil);
    chargeHandle.position.set(0, 0.002 * S, -0.068 * S);
    recoilPivot.add(chargeHandle);
    handleGeo.dispose();

    // 6. Asymmetric Right-Side Power Conduit & Underbarrel Foregrip
    const cableGeo = makeTaperedTube([
        [-L.receiverW * 0.48, L.receiverY - 0.025 * S, L.receiverMidZ - 0.08 * S],
        [-L.receiverW * 0.66, L.receiverY - 0.055 * S, L.receiverMidZ + 0.04 * S],
        [-L.receiverW * 0.64, L.receiverY - 0.030 * S, L.forkBaseZ - 0.01 * S],
        [-L.forkHalfX * 0.85, L.barrelY - 0.018 * S, L.forkBaseZ + 0.06 * S]
    ], 0.011 * S, 14, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('ripper_power_conduit', cableGeo, matGrip)));
    cableGeo.dispose();

    const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.21 * S, 0.009 * S, 2, 2.5));
    const lowerRail = markNamedPart(makeMesh('ripper_lower_rail', lowerRailGeo, matFrame));
    lowerRail.position.set(0, L.receiverY - 0.072 * S, L.foregripZ - 0.01 * S);
    animGroup.add(lowerRail);
    lowerRailGeo.dispose();

    const fgGeo = makeLatheProfile([
        [0, -0.055 * S], [0.018 * S, -0.052 * S], [0.023 * S, -0.028 * S],
        [0.019 * S, 0.0], [0.024 * S, 0.032 * S], [0.021 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);
    const foregrip = markNamedPart(makeMesh('ripper_foregrip', fgGeo, matGrip));
    foregrip.position.set(0, L.foregripY, L.foregripZ);
    foregrip.rotation.x = 0.14;
    animGroup.add(foregrip);
    fgGeo.dispose();

    // 7. Twin Magnetic Accelerator Fork Rails (±X flanking the hovering sawblade)
    const coilGeo = makeLatheProfile([
        [0.016 * S, -0.012 * S], [0.028 * S, -0.012 * S], [0.031 * S, 0],
        [0.028 * S, 0.012 * S], [0.016 * S, 0.012 * S]
    ], 12);
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

    const railBodyLen = L.forkLen * 0.84;
    const railMidZ = L.forkBaseZ + L.forkLen * 0.54;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const yoke = makeStrutBetween(
            `fork_yoke_${tag}`,
            [sx * (L.receiverW * 0.36), L.barrelY, L.forkBaseZ - 0.025 * S],
            [sx * L.forkHalfX, L.barrelY, L.forkBaseZ + 0.075 * S],
            [0.028 * S, 0.024 * S], matFrame, { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
        );
        markNamedPart(yoke);

        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forkThickX, L.forkH, railBodyLen, 0.010 * S, 2, 2.55));
        const railMesh = markNamedPart(makeMesh(`mag_fork_rail_${tag}`, railGeo, matChassis));
        railMesh.position.set(sx * L.forkHalfX, L.barrelY, railMidZ);
        animGroup.add(railMesh);
        railGeo.dispose();

        const emitterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, railBodyLen * 0.72, 0.004 * S, 2, 2.4));
        const emitter = makeMesh(`mag_emitter_strip_${tag}`, emitterGeo, matGlow, false);
        emitter.position.set(sx * (L.forkHalfX - L.forkThickX * 0.48), L.barrelY, railMidZ + 0.012 * S);
        animGroup.add(emitter);
        emitterGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forkThickX * 1.12, L.forkH * 1.14, 0.044 * S, 0.010 * S, 2, 2.5));
        const cap = makeMesh(`mag_fork_tip_${tag}`, capGeo, matFrame);
        cap.position.set(sx * L.forkHalfX, L.barrelY, L.forkTipZ - 0.018 * S);
        animGroup.add(cap);
        capGeo.dispose();

        for (let ci = 0; ci < 3; ci++) {
            const cz = L.forkBaseZ + L.forkLen * (0.28 + ci * 0.24);
            const coil = makeMesh(`mag_coil_${tag}_${ci}`, coilGeo, matCoil);
            coil.rotation.x = Math.PI * 0.5;
            coil.position.set(sx * L.forkHalfX, L.barrelY, cz);
            animGroup.add(coil);

            const riv = makeMesh(`fork_rivet_${tag}_${ci}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.forkHalfX + L.forkThickX * 0.50), L.barrelY + L.forkH * 0.22, cz);
            animGroup.add(riv);
        }
    }
    coilGeo.dispose();
    rivetGeo.dispose();

    // Front receiver breech plate behind the hovering sawblade
    const breechGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.94, L.receiverH * 0.78, 0.036 * S, 0.010 * S, 2, 2.5));
    const breech = makeMesh('ripper_front_breech', breechGeo, matFrame);
    breech.position.set(0, L.barrelY, L.forkBaseZ + 0.008 * S);
    animGroup.add(breech);
    breechGeo.dispose();

    // 8. Hovering Sawblade Core Assembly under core_pivot (role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY, L.bladeCenterZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 145, spinAxis: 'y', bobAmpMeters: 0.006, bobHz: 2.2 }
    }));

    const cogPts = makeCogPoints(12, L.rBladeOuter, L.rBladeInner, 0.52);
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, L.bladeThickY, 0.004 * S, {
        axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('hover_sawblade_disc', bladeGeo, matBlade));
    bladeMesh.userData.allowFloat = true;
    corePivot.add(bladeMesh);
    bladeGeo.dispose();

    const hubCapGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rHub * 0.72, -0.022 * S], [L.rHub, -0.010 * S],
        [L.rHub, 0.010 * S], [L.rHub * 0.72, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const hubCap = makeMesh('hover_sawblade_hub', hubCapGeo, matFrame);
    hubCap.userData.allowFloat = true;
    corePivot.add(hubCap);
    hubCapGeo.dispose();

    const plasmaRingGeo = new THREE.TorusGeometry(L.rHub * 1.18, 0.008 * S, 8, 24);
    plasmaRingGeo.rotateX(Math.PI * 0.5);
    const plasmaPair = makeVolumetricShellPair('hover_plasma_ring', plasmaRingGeo, matGlow, matHalo, { coreScale: 0.72 });
    plasmaPair.coreMesh.userData.allowFloat = true;
    plasmaPair.haloMesh.userData.allowFloat = true;
    corePivot.add(plasmaPair.group);
    plasmaRingGeo.dispose();

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHub * 0.58, 0)));
    const coreCrystal = makeMesh('hover_core_crystal', coreCrystalGeo, matGlow, false);
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    // Counter-rotating Magnetic Containment Halo under ring_1_pivot
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.barrelY, L.bladeCenterZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -52, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const arcGeo = new THREE.TorusGeometry(L.rBladeOuter * 0.62, 0.006 * S, 6, 18, Math.PI * 0.55);
    arcGeo.rotateX(Math.PI * 0.5);
    for (let ai = 0; ai < 2; ai++) {
        const arc = makeMesh(`mag_containment_arc_${ai}`, arcGeo, matHalo, false);
        arc.rotation.y = ai * Math.PI + 0.35;
        arc.position.y = (ai === 0 ? 1 : -1) * 0.026 * S;
        arc.userData.allowFloat = true;
        ringPivot.add(arc);
    }
    arcGeo.dispose();

    // 9. Structure Knob Attachments: Holo Optic & Left-Side Spare Disc Drum Magazine
    if (L.hasHoloOptic) {
        const opticBaseY = L.topRailY + 0.022 * S;
        const opticZ = L.receiverMidZ - 0.015 * S;
        const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.112 * S, 0.006 * S, 2, 2.5));
        const riser = markNamedPart(makeMesh('ripper_optic_riser', riserGeo, matFrame));
        riser.position.set(0, opticBaseY, opticZ);
        animGroup.add(riser);
        riserGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.038 * S, 0], [0.038 * S, 0], [0.044 * S, 0.056 * S], [0.032 * S, 0.068 * S],
            [-0.032 * S, 0.068 * S], [-0.044 * S, 0.056 * S]
        ], 0.088 * S, 0.005 * S, {
            axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2,
            holes: [[[-0.026 * S, 0.012 * S], [0.026 * S, 0.012 * S], [0.030 * S, 0.052 * S], [-0.030 * S, 0.052 * S]]]
        }), 0.12);
        const hood = markNamedPart(makeMesh('ripper_holo_hood', hoodGeo, matChassis));
        hood.position.set(0, opticBaseY + 0.008 * S, opticZ);
        animGroup.add(hood);
        hoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.050 * S, 0.038 * S, 0.006 * S, 0.002 * S, 1, 2.2);
        const lens = makeMesh('ripper_holo_lens', lensGeo, matGlass, false);
        lens.position.set(0, opticBaseY + 0.040 * S, opticZ);
        animGroup.add(lens);
        lensGeo.dispose();
    }

    if (L.hasSideMag) {
        const magX = L.receiverW * 0.56 + 0.022 * S;
        const magY = L.receiverY - 0.032 * S;
        const magZ = L.receiverMidZ + 0.088 * S;

        makeStrutBetween(
            'mag_drum_mount',
            [L.receiverW * 0.36, magY, magZ],
            [magX, magY, magZ],
            [0.022 * S, 0.022 * S], matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
        );

        const drumGeo = makeLatheProfile([
            [0, -0.028 * S], [0.056 * S, -0.028 * S], [0.064 * S, -0.018 * S],
            [0.064 * S, 0.018 * S], [0.056 * S, 0.028 * S], [0, 0.028 * S]
        ], 16);
        const drum = markNamedPart(makeMesh('ripper_disc_magazine', drumGeo, matFrame));
        drum.rotation.z = Math.PI * 0.5;
        drum.position.set(magX, magY, magZ);
        animGroup.add(drum);
        drumGeo.dispose();

        const drumCoreGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.064 * S, 10);
        const drumCore = makeMesh('ripper_disc_mag_core', drumCoreGeo, matGlow, false);
        drumCore.rotation.z = Math.PI * 0.5;
        drumCore.position.set(magX, magY, magZ);
        animGroup.add(drumCore);
        drumCoreGeo.dispose();
    }

    // 10. Strongly-Bound Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.topRailY + 0.018 * S, L.receiverMidZ - 0.015 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_ripper_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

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