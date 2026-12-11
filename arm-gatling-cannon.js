// Asset: arm_gatling_cannon | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Forearm-Mounted Rotary Gatling Cannon
// Features: Recoil prismatic slide, spinning multi-barrel cluster, optional helical ammo drum & feed chute, energy core

export const meta = {
    id: 'arm_gatling_cannon',
    name: 'Arm Gatling Cannon',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'rotary_barrel', 'energy_core'],
    sceneTags: ['weapon', 'gatling', 'cannon', 'arm_cannon', 'scifi', 'cyber', 'mecha', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.34, max: 0.64, step: 0.06 },
        barrelCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasAmmoDrum: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Valkyrie Rotary Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.48, barrelCount: 6, hasAmmoDrum: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Breacher', values: { rarity: 'rare', accentColor: '', barrelLength: 0.34, barrelCount: 4, hasAmmoDrum: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan 8-Barrel Vulcan', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.64, barrelCount: 8, hasAmmoDrum: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Plasma Gatling', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.54, barrelCount: 6, hasAmmoDrum: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Assault Chaingun', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.42, barrelCount: 6, hasAmmoDrum: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['scifi_trooper_hero', 'tactical_power_pack', 'plasma_ammo_drum', 'cyber_riot_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.34, 0.64, 0.48);
    const barrelCount = clampInt(Math.round(clamp(options.barrelCount, 4, 8, 6) / 2) * 2, 4, 8, 6);
    const hasAmmoDrum = options.hasAmmoDrum !== undefined ? Boolean(options.hasAmmoDrum) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, barrelCount, hasAmmoDrum, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#4B5B6E', steel: '#B8C4D0', brass: '#8E99A8', dark: '#2E3440', rubber: '#262B32', glow: '#00E5FF' },
        epic: { armor: '#493D66', steel: '#B4C0D2', brass: '#D4A24C', dark: '#232632', rubber: '#22202B', glow: '#A371F7' },
        legendary: { armor: '#3D5245', steel: '#C6D2DC', brass: '#D4A24C', dark: '#2A3038', rubber: '#24282E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLenScaled = barrelLength * S;
    const receiverW = 0.21 * S;
    const receiverH = 0.20 * S;
    const receiverD = 0.27 * S;
    const receiverCenterZ = 0.145 * S;
    const barrelY = 0.024 * S;
    const clusterStartZ = receiverCenterZ + receiverD * 0.5 - 0.015 * S;
    const rRing = (barrelCount >= 8 ? 0.056 : barrelCount <= 4 ? 0.044 : 0.050) * S;
    const rBarrel = (barrelCount >= 8 ? 0.014 : barrelCount <= 4 ? 0.019 : 0.0165) * S;
    const rDrum = 0.078 * S;
    const drumLen = 0.19 * S;

    const L = strictLayout({
        S,
        rGrip: 0.021 * S,
        gripLen: 0.135 * S,
        rCuff: 0.082 * S,
        cuffLen: 0.25 * S,
        cuffRearZ: -0.235 * S,
        receiverW,
        receiverH,
        receiverD,
        receiverCenterZ,
        receiverTopY: barrelY + receiverH * 0.5,
        receiverBotY: barrelY - receiverH * 0.5,
        barrelY,
        barrelLen: barrelLenScaled,
        barrelCount,
        hasAmmoDrum,
        clusterStartZ,
        muzzleZ: clusterStartZ + barrelLenScaled + 0.012 * S,
        rRing,
        rBarrel,
        rClusterOuter: rRing + rBarrel + 0.018 * S,
        rDrum,
        drumLen,
        drumX: -(receiverW * 0.5 + rDrum * 0.84),
        drumY: barrelY - 0.042 * S,
        drumZ: receiverCenterZ - 0.012 * S,
        recoilStroke: 0.042 * S
    });

    const matArmor = makeMat('mat_gatling_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.38, metalness: 0.34, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_gatling_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_gatling_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matDark = makeMat('mat_gatling_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.50, metalness: 0.44, hdrMetalness: 0.76
    });
    const matRubber = makeMat('mat_gatling_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matGlow = makeMat('mat_gatling_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gatling_armor) matByName.mat_gatling_armor.color.set(p.armor);
        if (matByName.mat_gatling_steel) matByName.mat_gatling_steel.color.set(p.steel);
        if (matByName.mat_gatling_brass) matByName.mat_gatling_brass.color.set(p.brass);
        if (matByName.mat_gatling_glow) {
            matByName.mat_gatling_glow.color.set(g);
            setDayEmissive(matByName.mat_gatling_glow, g, 0.38);
            setNightEmissive(matByName.mat_gatling_glow, g, 1.55);
        }
    });

    // 1. Internal Ergonomic Grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matRubber, metal: matDark, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'arm_internal_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Forearm Gauntlet Housing & Rear Locking Bracer (z < 0, cradling grip at [0,0,0])
    const cuffSeg = lodSeg(20, 12);
    const cuffGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCuff * 0.72, 0],
        [L.rCuff * 0.72, 0.025 * S],
        [L.rCuff * 0.96, 0.025 * S],
        [L.rCuff * 1.06, 0.055 * S],
        [L.rCuff * 1.02, L.cuffLen * 0.58],
        [L.rCuff * 1.14, L.cuffLen * 0.88],
        [L.rCuff * 1.08, L.cuffLen],
        [0, L.cuffLen]
    ], cuffSeg), 0.12);
    cuffGeo.rotateX(Math.PI * 0.5);
    const cuffMesh = markNamedPart(makeMesh('forearm_gauntlet_cuff', cuffGeo, matArmor));
    cuffMesh.position.set(0, L.barrelY - 0.008 * S, L.cuffRearZ);
    animGroup.add(cuffMesh);
    cuffGeo.dispose();

    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rCuff * 0.64, 0],
        [L.rCuff * 0.76, 0.018 * S],
        [L.rCuff * 0.76, 0.042 * S],
        [0, 0.042 * S]
    ], cuffSeg);
    padGeo.rotateX(Math.PI * 0.5);
    const padMesh = makeMesh('gauntlet_wrist_pad', padGeo, matRubber);
    padMesh.position.set(0, L.barrelY - 0.008 * S, L.cuffRearZ - 0.014 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const shieldProfile = [
        [-0.12 * S, 0.015 * S],
        [0.12 * S, 0.032 * S],
        [0.105 * S, 0.072 * S],
        [-0.085 * S, 0.058 * S]
    ];
    const dorsalShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldProfile, L.rCuff * 1.65, 0.012 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.14);
    const dorsalShield = markNamedPart(makeMesh('gauntlet_dorsal_shield', dorsalShieldGeo, matArmor));
    dorsalShield.position.set(0, L.barrelY + L.rCuff * 0.78, L.cuffRearZ + L.cuffLen * 0.52);
    animGroup.add(dorsalShield);
    dorsalShieldGeo.dispose();

    for (const sx of [-1, 1]) {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.16 * S, 0.010 * S, 2, 2.5));
        const clampMesh = makeMesh(`gauntlet_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matBrass);
        clampMesh.position.set(sx * (L.rCuff * 1.02), L.barrelY - 0.012 * S, L.cuffRearZ + L.cuffLen * 0.48);
        animGroup.add(clampMesh);
        clampGeo.dispose();

        makeStrutBetween(
            `gauntlet_hydraulic_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.rCuff * 0.96), L.barrelY + 0.032 * S, L.cuffRearZ + 0.05 * S],
            [sx * (L.receiverW * 0.42), L.barrelY + 0.048 * S, L.receiverCenterZ - L.receiverD * 0.42],
            [0.014 * S, 0.016 * S],
            matSteel,
            { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
        );
    }

    // 3. Heavy Chamfered Receiver & Cooling Louvers
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverD, 0.026 * S, 2, 2.55), 0.13);
    const receiverMesh = markNamedPart(makeMesh('cannon_receiver_body', receiverGeo, matArmor));
    receiverMesh.position.set(0, L.barrelY, L.receiverCenterZ);
    animGroup.add(receiverMesh);
    receiverGeo.dispose();

    const breechCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.88, L.receiverH * 0.88, 0.068 * S, 0.018 * S, 2, 2.45));
    const breechCollar = markNamedPart(makeMesh('cannon_breech_collar', breechCollarGeo, matDark));
    breechCollar.position.set(0, L.barrelY, L.clusterStartZ - 0.008 * S);
    animGroup.add(breechCollar);
    breechCollarGeo.dispose();

    const upperCowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.74, 0.054 * S, 0.14 * S, 0.014 * S, 2, 2.5));
    const upperCowl = markNamedPart(makeMesh('barrel_upper_cowl', upperCowlGeo, matArmor));
    upperCowl.position.set(0, L.barrelY + L.rClusterOuter + 0.030 * S, L.clusterStartZ + 0.055 * S);
    animGroup.add(upperCowl);
    upperCowlGeo.dispose();

    const ventD = 0.028 * S;
    const ventH = L.receiverH * 0.56;
    const ventLen = L.receiverD * 0.58;
    const ventGeoPos = makeRecessedPanel(ventD, ventH, ventLen, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+x' });
    const ventPos = makeMesh('receiver_vent_l', ventGeoPos, matDark);
    ventPos.position.set(L.receiverW * 0.5 + 0.004 * S, L.barrelY - 0.006 * S, L.receiverCenterZ + 0.012 * S);
    animGroup.add(ventPos);
    ventGeoPos.dispose();

    const ventGeoNeg = makeRecessedPanel(ventD, ventH, ventLen, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' });
    const ventNeg = makeMesh('receiver_vent_r', ventGeoNeg, matDark);
    ventNeg.position.set(-(L.receiverW * 0.5 + 0.004 * S), L.barrelY - 0.006 * S, L.receiverCenterZ + 0.012 * S);
    animGroup.add(ventNeg);
    ventGeoNeg.dispose();

    // Brass cooling coils tucked inside +X vent bay
    const coilGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0.011 * S, 0.026 * S],
        [0.016 * S, 0.032 * S], [0.016 * S, 0.054 * S], [0.011 * S, 0.058 * S],
        [0.016 * S, 0.064 * S], [0.016 * S, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(12, 8));
    coilGeo.rotateX(Math.PI * 0.5);
    const coilMesh = makeMesh('receiver_heat_coil_l', coilGeo, matBrass);
    coilMesh.position.set(L.receiverW * 0.5 + 0.008 * S, L.barrelY - 0.006 * S, L.receiverCenterZ - 0.035 * S);
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Top Optic Rail & Stabilizer Carry Handle (offhand grip)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.024 * S, L.receiverD * 0.72, 0.006 * S, 2, 2.4));
    const railMesh = makeMesh('receiver_optic_rail', railGeo, matDark);
    railMesh.position.set(0, L.receiverTopY + 0.008 * S, L.receiverCenterZ + 0.012 * S);
    animGroup.add(railMesh);
    railGeo.dispose();

    const handleArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, 0],
        [-0.062 * S, 0.092 * S],
        [0.062 * S, 0.092 * S],
        [0.088 * S, 0],
        [0.058 * S, 0],
        [0.042 * S, 0.056 * S],
        [-0.042 * S, 0.056 * S],
        [-0.058 * S, 0]
    ], 0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const handleArch = markNamedPart(makeMesh('stabilizer_handle_frame', handleArchGeo, matSteel));
    handleArch.position.set(0, L.receiverTopY + 0.012 * S, L.receiverCenterZ + 0.015 * S);
    animGroup.add(handleArch);
    handleArchGeo.dispose();

    const handleGripGeo = makeRoundedBox(0.048 * S, 0.038 * S, 0.105 * S, 0.014 * S, 2, 2.5);
    const handleGrip = makeMesh('stabilizer_handle_grip', handleGripGeo, matRubber);
    handleGrip.position.set(0, L.receiverTopY + 0.088 * S, L.receiverCenterZ + 0.015 * S);
    animGroup.add(handleGrip);
    handleGripGeo.dispose();

    // Tactical Receiver Decal on +X upper plate (unobstructed above vent)
    const stencilMat = makeCanvasDecal('mat_gatling_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(28 + i * 36, 26, 20, 24);
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 74px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M-61X', 28, h * 0.56, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('AMMO 999', 28, h * 0.82, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.30, metalness: 0.20,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_stencil_decal', receiverMesh, stencilMat, [0.135 * S, 0.068 * S], {
        face: '+x', offsetUV: [0, 0.048 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Oversized Rivets along receiver top & rear edges
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const dz of [-0.095 * S, 0.095 * S]) {
            const riv = makeMesh(`receiver_rivet_${sx > 0 ? 'l' : 'r'}_${dz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.receiverW * 0.44), L.receiverTopY + 0.002 * S, L.receiverCenterZ + dz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 4. Energy Core Capacitor (core_pivot) nestled at rear top deck
    const coreHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.072 * S, 0.012 * S, 2, 2.4));
    const coreHousing = makeMesh('energy_core_housing', coreHousingGeo, matDark);
    coreHousing.position.set(0, L.receiverTopY + 0.012 * S, L.receiverCenterZ - 0.105 * S);
    animGroup.add(coreHousing);
    coreHousingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.receiverTopY + 0.036 * S, L.receiverCenterZ - 0.105 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    corePivot.add(makeMesh('gatling_energy_core', gemGeo, matGlow, false));
    gemGeo.dispose();

    // 5. Recoil Prismatic Slide (-Z only) -> Spinning Rotary Barrel Cluster (+Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.clusterStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelClusterPivot = markNamedPart(mountPivotAtLocal('barrel_cluster_pivot', recoilPivot, [0, 0, 0], {
        role: 'rotary_barrel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 160, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Central Drive Spindle (symmetric on Z axis)
    const spindleSeg = lodSeg(14, 10);
    const spindleGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.022 * S, L.barrelLen * 0.90],
        [0.014 * S, L.barrelLen * 0.96],
        [0, L.barrelLen * 0.96]
    ], spindleSeg);
    spindleGeo.rotateX(Math.PI * 0.5);
    const spindleMesh = makeMesh('rotary_drive_spindle', spindleGeo, matDark);
    barrelClusterPivot.add(spindleMesh);
    spindleGeo.dispose();

    // Individual Sculpted Rotary Barrels (all symmetric around local [0, 0, z])
    const bSeg = lodSeg(12, 8);
    const singleBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.15, 0],
        [L.rBarrel * 1.15, L.barrelLen * 0.14],
        [L.rBarrel * 0.92, L.barrelLen * 0.18],
        [L.rBarrel * 0.88, L.barrelLen * 0.84],
        [L.rBarrel * 1.16, L.barrelLen * 0.88],
        [L.rBarrel * 1.16, L.barrelLen * 0.96],
        [L.rBarrel * 0.96, L.barrelLen],
        [0, L.barrelLen]
    ], bSeg), 0.10);
    singleBarrelGeo.rotateX(Math.PI * 0.5);

    const boreCapGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.56, 0],
        [L.rBarrel * 0.56, 0.008 * S],
        [0, 0.008 * S]
    ], 10);
    boreCapGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < L.barrelCount; i++) {
        const ang = (i / L.barrelCount) * Math.PI * 2;
        const bx = Math.cos(ang) * L.rRing;
        const by = Math.sin(ang) * L.rRing;
        const bMesh = makeMesh(`rotary_barrel_${i + 1}`, singleBarrelGeo, matSteel);
        bMesh.position.set(bx, by, 0);
        barrelClusterPivot.add(bMesh);

        const boreMesh = makeMesh(`rotary_bore_${i + 1}`, boreCapGeo, matDark, false);
        boreMesh.position.set(bx, by, L.barrelLen - 0.004 * S);
        barrelClusterPivot.add(boreMesh);
    }
    singleBarrelGeo.dispose();
    boreCapGeo.dispose();

    // 3 Scalloped Barrel Clamp Collars (rear, mid, muzzle stabilizer)
    const clampPts = makeCogPoints(L.barrelCount, L.rClusterOuter, L.rClusterOuter * 0.80, 0.52);
    const clampMidGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, 0.032 * S, 0.006 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    const clampPositions = [
        { name: 'barrel_clamp_rear', z: L.barrelLen * 0.14, mat: matDark },
        { name: 'barrel_clamp_mid', z: L.barrelLen * 0.52, mat: matBrass },
        { name: 'barrel_clamp_front', z: L.barrelLen * 0.86, mat: matBrass }
    ];
    for (const cp of clampPositions) {
        const cMesh = markNamedPart(makeMesh(cp.name, clampMidGeo, cp.mat));
        cMesh.position.set(0, 0, cp.z);
        barrelClusterPivot.add(cMesh);
    }
    clampMidGeo.dispose();

    // Localized glowing thermal ring inside mid clamp collar
    const heatRingGeo = new THREE.TorusGeometry(L.rRing * 0.68, 0.009 * S, 8, lodSeg(18, 12));
    const heatRing = makeMesh('barrel_thermal_ring', heatRingGeo, matGlow, false);
    heatRing.position.set(0, 0, L.barrelLen * 0.52);
    barrelClusterPivot.add(heatRing);
    heatRingGeo.dispose();

    // 6. Asymmetric Side-Mounted Helical Ammo Drum + Feed Chute (-X Flank) OR Compact Side Battery
    if (L.hasAmmoDrum) {
        const drumSeg = lodSeg(20, 12);
        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rDrum * 0.86, 0],
            [L.rDrum * 1.02, 0.020 * S],
            [L.rDrum * 1.02, L.drumLen * 0.28],
            [L.rDrum * 0.94, L.drumLen * 0.34],
            [L.rDrum * 0.94, L.drumLen * 0.66],
            [L.rDrum * 1.02, L.drumLen * 0.72],
            [L.rDrum * 1.02, L.drumLen - 0.020 * S],
            [L.rDrum * 0.86, L.drumLen],
            [0, L.drumLen]
        ], drumSeg), 0.12);
        drumGeo.rotateX(Math.PI * 0.5);
        const drumMesh = markNamedPart(makeMesh('ammo_drum_housing', drumGeo, matArmor));
        drumMesh.position.set(L.drumX, L.drumY, L.drumZ - L.drumLen * 0.5);
        animGroup.add(drumMesh);
        drumGeo.dispose();

        const drumHubGeo = makeLatheProfile([
            [0, 0], [L.rDrum * 0.34, 0], [L.rDrum * 0.30, 0.022 * S], [0, 0.022 * S]
        ], 12);
        drumHubGeo.rotateX(Math.PI * 0.5);
        const drumHubRear = makeMesh('ammo_drum_hub_rear', drumHubGeo, matBrass);
        drumHubRear.position.set(L.drumX, L.drumY, L.drumZ - L.drumLen * 0.5 - 0.016 * S);
        animGroup.add(drumHubRear);
        drumHubGeo.dispose();

        // Circular Gauge Decal on front face of ammo drum
        const dialMat = makeCanvasDecal('mat_ammo_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.dark;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, -Math.PI * 0.75, Math.PI * 0.55);
            ctx2d.stroke();
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 64px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('100%', w * 0.5, h * 0.52, w * 0.56);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.22 });
        mountSurfaceDecal('ammo_drum_dial_decal', drumMesh, dialMat, [L.rDrum * 1.48, L.rDrum * 1.48], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Curved Bullet Feed Chute connecting drum top cleanly into receiver -X breech
        const chutePts = [
            [L.drumX, L.drumY + L.rDrum * 0.78, L.drumZ + 0.01 * S],
            [L.drumX * 0.78, L.barrelY + 0.042 * S, L.drumZ + 0.015 * S],
            [-(L.receiverW * 0.42), L.barrelY + 0.026 * S, L.drumZ + 0.02 * S]
        ];
        const chuteGeo = bakeConvexEdgeHighlight(makeTaperedTube(chutePts, [0.026 * S, 0.028 * S, 0.026 * S], 10, 8, {
            profile: 'rect', aspect: 1.55, normalHint: [0, 0, 1]
        }), 0.10);
        const chuteMesh = markNamedPart(makeMesh('ammo_feed_chute', chuteGeo, matDark));
        animGroup.add(chuteMesh);
        chuteGeo.dispose();

        const shellGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.042 * S, 0.004 * S, 2, 2.3);
        for (let k = 0; k < 4; k++) {
            const t = 0.22 + k * 0.20;
            const sx = L.drumX * (1 - t) + (-(L.receiverW * 0.46)) * t;
            const sy = (L.drumY + L.rDrum * 0.92) * (1 - t) + (L.barrelY + 0.042 * S) * t + Math.sin(t * Math.PI) * 0.018 * S;
            const shell = makeMesh(`ammo_cartridge_${k + 1}`, shellGeo, matBrass);
            shell.position.set(sx, sy, L.drumZ + 0.015 * S);
            animGroup.add(shell);
        }
        shellGeo.dispose();

        // Lower structural mounting bracket locking drum to receiver
        makeStrutBetween(
            'ammo_drum_mount_strut',
            [L.drumX + L.rDrum * 0.52, L.drumY - 0.024 * S, L.drumZ],
            [-(L.receiverW * 0.36), L.receiverBotY + 0.024 * S, L.drumZ],
            [0.020 * S, 0.022 * S],
            matDark,
            { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
        );
    } else {
        const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.11 * S, 0.16 * S, 0.012 * S, 2, 2.5));
        const cellMesh = markNamedPart(makeMesh('compact_power_cell', cellGeo, matDark));
        cellMesh.position.set(-(L.receiverW * 0.5 + 0.018 * S), L.barrelY - 0.010 * S, L.receiverCenterZ);
        animGroup.add(cellMesh);
        cellGeo.dispose();

        const cellStripGeo = makeRoundedBox(0.012 * S, 0.022 * S, 0.11 * S, 0.004 * S, 2, 2.2);
        const cellStrip = makeMesh('compact_cell_glow', cellStripGeo, matGlow, false);
        cellStrip.position.set(-(L.receiverW * 0.5 + 0.040 * S), L.barrelY - 0.010 * S, L.receiverCenterZ);
        animGroup.add(cellStrip);
        cellStripGeo.dispose();
    }

    // 7. Standard Hardware Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.receiverTopY + 0.088 * S, L.receiverCenterZ + 0.015 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.receiverTopY + 0.020 * S, L.receiverCenterZ + 0.068 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_arm_gatling_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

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