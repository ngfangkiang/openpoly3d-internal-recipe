// Asset: mech_plasma_cannon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)
export const meta = {
    id: 'mech_plasma_cannon',
    name: 'Mech Plasma Cannon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'recoil_slide'],
    sceneTags: ['weapon', 'cannon', 'plasma', 'mech', 'scifi', 'rifle', 'heavy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.38, max: 0.72, step: 0.06 },
        shroudWidth: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.04 },
        hasTwinCapacitors: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Titan Plasma Cannon',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.54, shroudWidth: 0.26, hasTwinCapacitors: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Plasma Carbine',
            values: { rarity: 'rare', accentColor: '', barrelLength: 0.38, shroudWidth: 0.20, hasTwinCapacitors: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Siege Overcharge Cannon',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', barrelLength: 0.72, shroudWidth: 0.34, hasTwinCapacitors: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Core Overdrive',
            values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.58, shroudWidth: 0.28, hasTwinCapacitors: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Striker Assault Variant',
            values: { rarity: 'epic', accentColor: '#FF3B6B', barrelLength: 0.46, shroudWidth: 0.32, hasTwinCapacitors: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['heavy_mech_walker', 'plasma_bolt_projectile', 'mech_power_cell_pickup', 'scifi_armory_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.38, 0.72, 0.54);
    const shroudWidth = clamp(options.shroudWidth, 0.20, 0.34, 0.26);
    const hasTwinCapacitors = options.hasTwinCapacitors !== undefined ? Boolean(options.hasTwinCapacitors) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, shroudWidth, hasTwinCapacitors, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { armor: '#C4D0DC', trim: '#525964', frame: '#363D47', brass: '#B8C4D0', grip: '#2B3038', glow: '#00E5FF' },
        epic: { armor: '#485266', trim: '#7A869A', frame: '#292E38', brass: '#D4A24C', grip: '#252930', glow: '#A371F7' },
        legendary: { armor: '#DCE4EC', trim: '#3A414A', frame: '#2E3440', brass: '#D4A24C', grip: '#2A2F36', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLenScaled = barrelLength * S;
    const shroudW = shroudWidth * S;
    const barrelStartZ = 0.24 * S;
    const barrelY = 0.165 * S;
    const muzzleZ = barrelStartZ + barrelLenScaled;

    const L = strictLayout({
        S,
        gripLen: 0.19 * S,
        rGrip: 0.028 * S,
        barrelY,
        barrelLen: barrelLenScaled,
        barrelStartZ,
        muzzleZ,
        recoilStroke: 0.065 * S,
        shroudW,
        recvW: shroudW * 0.84,
        recvH: 0.195 * S,
        recvLen: 0.44 * S,
        recvCenterZ: 0.04 * S,
        coreZ: 0.145 * S,
        rCore: 0.044 * S,
        rBarrel: 0.032 * S,
        rCoil: 0.056 * S,
        rCell: 0.052 * S,
        rCap: 0.044 * S,
        foregripZ: barrelStartZ + barrelLenScaled * 0.34,
        foregripY: 0.012 * S,
        railTopY: barrelY + 0.118 * S,
        opticZ: 0.06 * S,
        hasTwinCapacitors
    });

    const matArmor = makeMat('mat_cannon_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_cannon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.28, hdrMetalness: 0.56
    });
    const matFrame = makeMat('mat_cannon_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_cannon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGrip = makeMat('mat_cannon_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matCable = makeMat('mat_cannon_cable', 'secondary_trim', {
        color: '#232830', roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cannon_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matPlasma = makeMat('mat_cannon_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matPlasma, { pulseHz: 1.6, pulseAmpRange: [0.82, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cannon_armor) matByName.mat_cannon_armor.color.set(p.armor);
        if (matByName.mat_cannon_trim) matByName.mat_cannon_trim.color.set(p.trim);
        if (matByName.mat_cannon_frame) matByName.mat_cannon_frame.color.set(p.frame);
        if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
        if (matByName.mat_cannon_plasma) {
            matByName.mat_cannon_plasma.color.set(g);
            setDayEmissive(matByName.mat_cannon_plasma, g, 0.45);
            setNightEmissive(matByName.mat_cannon_plasma, g, 1.65);
        }
        if (matByName.mat_cannon_hud) {
            setDayEmissive(matByName.mat_cannon_hud, g, 0.25);
            setNightEmissive(matByName.mat_cannon_hud, g, 1.05);
        }
    });

    // 1. Ergonomic Pistol Grip (Locked to grip-center [0, 0, 0]) + Trigger Guard
    const gripRes = buildSculptedWeaponGrip(
        { grip: matGrip, metal: matFrame, gem: matPlasma },
        { scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'cannon_pistol_grip' }
    );
    gripRes.group.rotation.x = -0.22;
    animGroup.add(markNamedPart(gripRes.group));

    const gripCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.135 * S, 0.014 * S, 2, 2.5));
    const gripCollar = makeMesh('grip_receiver_collar', gripCollarGeo, matFrame);
    gripCollar.position.set(0, 0.072 * S, 0.012 * S);
    animGroup.add(gripCollar);
    gripCollarGeo.dispose();

    const tGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.015 * S, 0.068 * S], [0.115 * S, 0.068 * S], [0.125 * S, 0.008 * S],
        [0.095 * S, -0.048 * S], [0.008 * S, -0.052 * S], [0.008 * S, -0.032 * S],
        [0.082 * S, -0.028 * S], [0.098 * S, 0.012 * S], [0.092 * S, 0.048 * S], [0.015 * S, 0.048 * S]
    ], 0.034 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const triggerGuard = makeMesh('cannon_trigger_guard', tGuardGeo, matFrame);
    triggerGuard.position.set(0, 0, 0);
    animGroup.add(triggerGuard);
    tGuardGeo.dispose();

    const triggerGeo = makeRoundedBox(0.016 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    const triggerMesh = makeMesh('cannon_trigger', triggerGeo, matBrass);
    triggerMesh.position.set(0, 0.024 * S, 0.058 * S);
    triggerMesh.rotation.x = 0.28;
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Main Armored Receiver Chassis + Rear Buttstock & Fusion Power Cell
    const recvCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.78, L.recvH * 0.84, L.recvLen, 0.018 * S, 2, 2.55));
    const recvCore = markNamedPart(makeMesh('cannon_receiver_core', recvCoreGeo, matFrame));
    recvCore.position.set(0, L.barrelY, L.recvCenterZ);
    animGroup.add(recvCore);
    recvCoreGeo.dispose();

    const cheekPts = [
        [-0.22 * S, -0.072 * S], [0.22 * S, -0.088 * S], [0.28 * S, -0.042 * S],
        [0.28 * S, 0.068 * S], [0.18 * S, 0.105 * S], [-0.14 * S, 0.105 * S], [-0.22 * S, 0.055 * S]
    ];
    const upperShellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.recvW, 0.018 * S, {
        axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.14);
    const upperShell = markNamedPart(makeMesh('cannon_receiver_armor', upperShellGeo, matArmor));
    upperShell.position.set(0, L.barrelY, 0.015 * S);
    animGroup.add(upperShell);
    upperShellGeo.dispose();

    const spineCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW * 0.68, 0.036 * S, 0.42 * S, 0.010 * S, 2, 2.5));
    const spineCap = makeMesh('cannon_top_spine', spineCapGeo, matTrim);
    spineCap.position.set(0, L.barrelY + 0.108 * S, 0.03 * S);
    animGroup.add(spineCap);
    spineCapGeo.dispose();

    // Rear Mech Buttstock + Back-3/4 Fusion Power Cell
    const stockPts = [
        [-0.38 * S, -0.095 * S], [-0.16 * S, -0.068 * S], [-0.16 * S, 0.062 * S],
        [-0.36 * S, 0.072 * S], [-0.39 * S, 0.035 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, L.recvW * 0.56, 0.014 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.12);
    const buttstock = markNamedPart(makeMesh('cannon_buttstock', stockGeo, matTrim));
    buttstock.position.set(0, L.barrelY - 0.012 * S, 0);
    animGroup.add(buttstock);
    stockGeo.dispose();

    const buttpadGeo = makeRoundedBox(L.recvW * 0.64, 0.172 * S, 0.034 * S, 0.012 * S, 2, 2.4);
    const buttpad = makeMesh('cannon_buttpad', buttpadGeo, matGrip);
    buttpad.position.set(0, L.barrelY - 0.018 * S, -0.388 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const cellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.085 * S], [L.rCell * 0.72, -0.085 * S], [L.rCell, -0.068 * S],
        [L.rCell, 0.068 * S], [L.rCell * 0.76, 0.085 * S], [0, 0.085 * S]
    ], lodSeg(16, 10)), 0.12);
    const fusionCell = markNamedPart(makeMesh('rear_fusion_cell', cellGeo, matArmor));
    fusionCell.position.set(0, L.barrelY + 0.028 * S, -0.245 * S);
    fusionCell.rotation.x = Math.PI * 0.5;
    animGroup.add(fusionCell);
    cellGeo.dispose();

    const cellBandGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rCell * 1.07, -0.018 * S], [L.rCell * 1.07, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(16, 10));
    const cellBand = makeMesh('rear_fusion_band', cellBandGeo, matBrass);
    cellBand.position.set(0, L.barrelY + 0.028 * S, -0.245 * S);
    cellBand.rotation.x = Math.PI * 0.5;
    animGroup.add(cellBand);
    cellBandGeo.dispose();

    const rearPipGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const rearPip = makeMesh('rear_charge_indicator', rearPipGeo, matPlasma, false);
    rearPip.position.set(0, L.barrelY + 0.028 * S, -0.332 * S);
    animGroup.add(rearPip);
    rearPipGeo.dispose();

    // 3. Asymmetric Left Telemetry Screen (+X) & Right Cooling Vent (-X)
    const hudPanelGeo = makeRecessedPanel(0.024 * S, 0.082 * S, 0.145 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+x' });
    const hudPanel = markNamedPart(makeMesh('receiver_hud_housing', hudPanelGeo, matFrame));
    hudPanel.position.set(L.recvW * 0.5 + 0.010 * S, L.barrelY + 0.012 * S, -0.025 * S);
    animGroup.add(hudPanel);
    hudPanelGeo.dispose();

    const hudDecalMat = makeCanvasDecal('mat_cannon_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('PLASMA MK-IV', 28, 66, w - 56);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px monospace';
        ctx2d.fillText('98%', 28, 146, 170);
        const bars = 6;
        for (let i = 0; i < bars; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#26384C';
            ctx2d.fillRect(215 + i * 44, 96, 32, 60);
        }
        ctx2d.fillStyle = '#8FD3F4';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('CORE TEMP: NOMINAL', 28, 218, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.05 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_hud_decal', hudPanel, hudDecalMat, [0.118 * S, 0.056 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const ventPanelGeo = makeRecessedPanel(0.026 * S, 0.088 * S, 0.155 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '-x' });
    const ventPanel = markNamedPart(makeMesh('receiver_exhaust_vent', ventPanelGeo, matFrame));
    ventPanel.position.set(-(L.recvW * 0.5 + 0.010 * S), L.barrelY + 0.010 * S, -0.02 * S);
    animGroup.add(ventPanel);
    ventPanelGeo.dispose();

    const louverGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.118 * S, 0.003 * S, 2, 2.3);
    for (let i = 0; i < 3; i++) {
        const lv = makeMesh(`exhaust_louver_${i + 1}`, louverGeo, matBrass);
        lv.position.set(-(L.recvW * 0.5 + 0.016 * S), L.barrelY - 0.016 * S + i * 0.024 * S, -0.02 * S);
        animGroup.add(lv);
    }
    louverGeo.dispose();

    const hoseGeo = makeTaperedTube([
        [-L.recvW * 0.34, L.barrelY + 0.02 * S, -0.21 * S],
        [-(L.recvW * 0.58), L.barrelY - 0.055 * S, -0.08 * S],
        [-(L.recvW * 0.54), L.barrelY - 0.048 * S, 0.075 * S],
        [-L.recvW * 0.32, L.barrelY - 0.022 * S, L.coreZ]
    ], [0.015 * S, 0.017 * S, 0.016 * S, 0.014 * S], lodSeg(14, 8), lodSeg(8, 6));
    animGroup.add(makeMesh('right_coolant_hose', hoseGeo, matCable));
    hoseGeo.dispose();

    // 4. Open-Frame Plasma Energy Core Chamber + Rotating `core_pivot`
    const glassGeo = makeLatheProfile([
        [0, -0.068 * S], [L.rCore * 1.48, -0.068 * S], [L.rCore * 1.54, 0], [L.rCore * 1.48, 0.068 * S], [0, 0.068 * S]
    ], lodSeg(18, 12));
    const chamberGlass = markNamedPart(makeMesh('plasma_chamber_glass', glassGeo, matGlass, false));
    chamberGlass.position.set(0, L.barrelY + 0.032 * S, L.coreZ);
    chamberGlass.rotation.x = Math.PI * 0.5;
    animGroup.add(chamberGlass);
    glassGeo.dispose();

    const ringCapGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rCore * 1.68, -0.016 * S], [L.rCore * 1.68, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(16, 10));
    for (const [idx, dz] of [-0.074 * S, 0.074 * S].entries()) {
        const capRing = makeMesh(`chamber_collar_${idx + 1}`, ringCapGeo, matBrass);
        capRing.position.set(0, L.barrelY + 0.032 * S, L.coreZ + dz);
        capRing.rotation.x = Math.PI * 0.5;
        animGroup.add(capRing);
    }
    ringCapGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.barrelY + 0.032 * S, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    crystalGeo.scale(0.86, 0.86, 1.38);
    corePivot.add(makeMesh('plasma_core_crystal', crystalGeo, matPlasma, false));
    crystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.15, 0.008 * S, 6, lodSeg(16, 10));
    const coreRing = makeMesh('plasma_core_halo_ring', coreRingGeo, matBrass);
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // 5. Top Optic Rail + Open-Frame Holographic Sight (Behind Muzzle)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.28 * S, 0.005 * S, 2, 2.4));
    const topRail = markNamedPart(makeMesh('cannon_optic_rail', railGeo, matFrame));
    topRail.position.set(0, L.railTopY - 0.008 * S, L.opticZ);
    animGroup.add(topRail);
    railGeo.dispose();

    const sightBaseGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.095 * S, 0.006 * S, 2, 2.5);
    const sightBase = makeMesh('holo_sight_base', sightBaseGeo, matTrim);
    sightBase.position.set(0, L.railTopY + 0.012 * S, L.opticZ);
    animGroup.add(sightBase);
    sightBaseGeo.dispose();

    const hoodPts = [
        [-0.038 * S, 0], [-0.038 * S, 0.064 * S], [-0.022 * S, 0.076 * S],
        [0.022 * S, 0.076 * S], [0.038 * S, 0.064 * S], [0.038 * S, 0],
        [0.026 * S, 0], [0.026 * S, 0.056 * S], [0.016 * S, 0.064 * S],
        [-0.016 * S, 0.064 * S], [-0.026 * S, 0.056 * S], [-0.026 * S, 0]
    ];
    const sightHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.052 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.12);
    const sightHood = markNamedPart(makeMesh('holo_sight_hood', sightHoodGeo, matArmor));
    sightHood.position.set(0, L.railTopY + 0.020 * S, L.opticZ);
    animGroup.add(sightHood);
    sightHoodGeo.dispose();

    const sightLensGeo = makeRoundedBox(0.048 * S, 0.048 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const sightLens = makeMesh('holo_sight_lens', sightLensGeo, matGlass, false);
    sightLens.position.set(0, L.railTopY + 0.052 * S, L.opticZ);
    animGroup.add(sightLens);
    sightLensGeo.dispose();

    // 6. Forward Under-Barrel Handguard + Offhand Foregrip
    const handguardLen = L.barrelLen * 0.56;
    const handguardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.72, 0.068 * S, handguardLen, 0.014 * S, 2, 2.5));
    const handguard = markNamedPart(makeMesh('cannon_lower_handguard', handguardGeo, matTrim));
    handguard.position.set(0, L.barrelY - 0.088 * S, L.barrelStartZ + handguardLen * 0.48);
    animGroup.add(handguard);
    handguardGeo.dispose();

    const foregripGeo = makeLatheProfile([
        [0, -0.062 * S], [0.024 * S, -0.062 * S], [0.028 * S, -0.044 * S],
        [0.022 * S, 0.005 * S], [0.027 * S, 0.058 * S], [0, 0.058 * S]
    ], lodSeg(14, 8));
    const foregrip = markNamedPart(makeMesh('cannon_offhand_foregrip', foregripGeo, matGrip));
    foregrip.position.set(0, L.foregripY + 0.018 * S, L.foregripZ);
    foregrip.rotation.x = 0.14;
    animGroup.add(foregrip);
    foregripGeo.dispose();

    // 7. Structure Knob: Optional Twin Side Plasma Capacitor Pods (`hasTwinCapacitors`)
    if (L.hasTwinCapacitors) {
        const capBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.115 * S], [L.rCap * 0.72, -0.115 * S], [L.rCap, -0.092 * S],
            [L.rCap, 0.092 * S], [L.rCap * 0.76, 0.115 * S], [0, 0.115 * S]
        ], lodSeg(16, 10)), 0.12);
        const capCowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.098 * S, 0.18 * S, 0.014 * S, 2, 2.5));
        const capGlowGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.11 * S, 0.006 * S, 2, 2.4);

        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const podX = sx * (L.shroudW * 0.54 + 0.022 * S);
            const podY = L.barrelY - 0.018 * S;
            const podZ = L.barrelStartZ + 0.075 * S;

            const podGroup = makeGroup(`capacitor_pod_${side}`);
            const podCyl = makeMesh(`capacitor_cyl_${side}`, capBodyGeo, matFrame);
            podCyl.position.set(podX, podY, podZ);
            podCyl.rotation.x = Math.PI * 0.5;
            podGroup.add(podCyl);

            const podCowl = makeMesh(`capacitor_cowl_${side}`, capCowlGeo, matArmor);
            podCowl.position.set(podX + sx * 0.014 * S, podY + 0.012 * S, podZ - 0.01 * S);
            podGroup.add(podCowl);

            const podGlow = makeMesh(`capacitor_glow_${side}`, capGlowGeo, matPlasma, false);
            podGlow.position.set(podX + sx * 0.044 * S, podY + 0.012 * S, podZ - 0.01 * S);
            podGroup.add(podGlow);

            makeStrutBetween(`capacitor_mount_f_${side}`, [sx * (L.recvW * 0.36), podY, podZ + 0.05 * S], [podX, podY, podZ + 0.05 * S], 0.016 * S, matBrass, { embed: 0.016 * S, parent: podGroup });
            makeStrutBetween(`capacitor_mount_b_${side}`, [sx * (L.recvW * 0.36), podY, podZ - 0.05 * S], [podX, podY, podZ - 0.05 * S], 0.016 * S, matBrass, { embed: 0.016 * S, parent: podGroup });

            const conduitGeo = makeTaperedTube([
                [podX, podY + 0.032 * S, podZ - 0.095 * S],
                [podX * 0.88, podY + 0.056 * S, L.coreZ + 0.015 * S],
                [sx * (L.rCore * 1.15), L.barrelY + 0.032 * S, L.coreZ]
            ], [0.013 * S, 0.013 * S, 0.011 * S], lodSeg(10, 6), lodSeg(8, 6));
            podGroup.add(makeMesh(`capacitor_conduit_${side}`, conduitGeo, matCable));
            conduitGeo.dispose();

            animGroup.add(markNamedPart(podGroup));
        }
        capBodyGeo.dispose();
        capCowlGeo.dispose();
        capGlowGeo.dispose();
    }

    // 8. Recoil Slide Barrel Assembly (`recoil_slide_pivot`, prismatic_slide backward -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelStartZ], {
        role: 'recoil_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] },
        defaultOpenRatio: 0
    }));

    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.04 * S], [L.rBarrel * 1.38, -0.04 * S], [L.rBarrel * 1.38, 0.08 * S],
        [L.rBarrel * 1.12, 0.11 * S], [L.rBarrel * 1.02, L.barrelLen * 0.84],
        [L.rBarrel * 1.24, L.barrelLen * 0.90], [L.rBarrel * 1.24, L.barrelLen],
        [L.rBarrel * 0.72, L.barrelLen], [0, L.barrelLen - 0.025 * S]
    ], lodSeg(18, 12)), 0.14);
    const mainBarrel = markNamedPart(makeMesh('plasma_inner_barrel', barrelGeo, matFrame));
    mainBarrel.rotation.x = Math.PI * 0.5;
    recoilPivot.add(mainBarrel);
    barrelGeo.dispose();

    // Accelerator Magnetic Coils + Emissive Plasma Vent Slits
    const coilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rCoil * 0.92, -0.022 * S], [L.rCoil, -0.012 * S],
        [L.rCoil, 0.012 * S], [L.rCoil * 0.92, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(16, 10)), 0.12);
    const slitGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rCoil * 0.84, -0.008 * S], [L.rCoil * 0.84, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(16, 10));

    const coilCount = roleProfile.rarityTier >= 4 ? 3 : 2;
    for (let i = 0; i < coilCount; i++) {
        const cz = L.barrelLen * (0.24 + i * 0.24);
        const coilMesh = makeMesh(`accelerator_coil_${i + 1}`, coilGeo, matBrass);
        coilMesh.position.set(0, 0, cz);
        coilMesh.rotation.x = Math.PI * 0.5;
        recoilPivot.add(coilMesh);

        const slitMesh = makeMesh(`plasma_vent_ring_${i + 1}`, slitGeo, matPlasma, false);
        slitMesh.position.set(0, 0, cz + 0.028 * S);
        slitMesh.rotation.x = Math.PI * 0.5;
        recoilPivot.add(slitMesh);
    }
    coilGeo.dispose();
    slitGeo.dispose();

    // Upper Ventilated Barrel Shroud (Clears +Z Bore Corridor)
    const upperShroudLen = L.barrelLen * 0.82;
    const upperShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.64, 0.052 * S, upperShroudLen, 0.012 * S, 2, 2.5));
    const upperShroud = markNamedPart(makeMesh('barrel_upper_shroud', upperShroudGeo, matArmor));
    upperShroud.position.set(0, L.rCoil + 0.018 * S, upperShroudLen * 0.5);
    recoilPivot.add(upperShroud);
    upperShroudGeo.dispose();

    // Flared Dual-Prong Muzzle Brake Flanking ±X (Zero +Z Bore Obstruction)
    const prongPts = [
        [L.barrelLen * 0.72, -0.044 * S], [L.barrelLen * 0.99, -0.058 * S],
        [L.barrelLen * 0.99, 0.058 * S], [L.barrelLen * 0.72, 0.044 * S]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.028 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const prong = makeMesh(`muzzle_prong_${side}`, prongGeo, matArmor);
        prong.position.set(sx * (L.rCoil + 0.010 * S), 0, 0);
        recoilPivot.add(prong);

        makeStrutBetween(`muzzle_bridge_${side}`, [sx * (L.rBarrel * 0.9), 0, L.barrelLen * 0.78], [sx * (L.rCoil + 0.010 * S), 0, L.barrelLen * 0.84], 0.014 * S, matFrame, {
            embed: 0.014 * S, parent: recoilPivot
        });
    }
    prongGeo.dispose();

    // Chunky Domed Hardware Rivets
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, rz] of [-0.14 * S, 0.18 * S].entries()) {
            const riv = makeMesh(`receiver_rivet_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.recvW * 0.50), L.barrelY - 0.042 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 9. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ + 0.016 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + 0.024 * S, L.opticZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([recvCore, upperShell, buttstock, recoilPivot], {
        name: 'col_cannon_body', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([gripRes.group, foregrip], {
        name: 'col_cannon_grips', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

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