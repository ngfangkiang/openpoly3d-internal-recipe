// Asset: flintlock_boarding_pistol | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center ([0,0,0])
// Muzzle: +Z | Right Lockplate: -X | Left Sideplate & Boarding Hook: +X

export const meta = {
    id: 'flintlock_boarding_pistol',
    name: 'Flintlock Boarding Pistol',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'flintlock_hammer', 'boarding_pistol', 'energy_core'],
    sceneTags: ['weapon', 'pistol', 'flintlock', 'pirate', 'naval', 'firearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.46, step: 0.04 },
        muzzleFlare: { type: 'number', group: 'proportion', default: 1.35, min: 1.0, max: 1.75, step: 0.15 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'boarding_hook', options: ['classic', 'boarding_hook', 'underbarrel_ramrod'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Captain Boarding Pistol', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.34, muzzleFlare: 1.35, attachmentStyle: 'boarding_hook', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Sea Pistol', values: { rarity: 'common', accentColor: '', barrelLength: 0.24, muzzleFlare: 1.0, attachmentStyle: 'classic', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Blunderbuss Hand Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.46, muzzleFlare: 1.75, attachmentStyle: 'underbarrel_ramrod', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cursed Ember Flintlock', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.36, muzzleFlare: 1.45, attachmentStyle: 'boarding_hook', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Privateer Duelist', values: { rarity: 'rare', accentColor: '#FF9E2C', barrelLength: 0.42, muzzleFlare: 1.0, attachmentStyle: 'underbarrel_ramrod', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['corsair_cutlass_blade', 'pirate_captain_tricorn', 'brass_spyglass_prop', 'wooden_powder_keg'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.24, 0.46, 0.34);
    const muzzleFlare = clamp(options.muzzleFlare, 1.0, 1.75, 1.35);
    const attachmentStyle = pick(options.attachmentStyle, ['classic', 'boarding_hook', 'underbarrel_ramrod'], 'boarding_hook');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, muzzleFlare, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { wood: '#8B5E3C', grip: '#4F3422', steel: '#7D8792', brass: '#B69254', iron: '#3A414A', cloth: '#5B6C7A', glow: '#FF9E2C' },
        rare: { wood: '#7D4E2D', grip: '#3B2B20', steel: '#95A5B6', brass: '#C89B49', iron: '#303742', cloth: '#2F6FD6', glow: '#38BDF8' },
        epic: { wood: '#5E3828', grip: '#2D2130', steel: '#6F7A8C', brass: '#D09F52', iron: '#282C36', cloth: '#7E3FA0', glow: '#00E5FF' },
        legendary: { wood: '#7A4626', grip: '#4A2C1A', steel: '#8B9AA8', brass: '#D8A648', iron: '#343A44', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLenScaled = barrelLength * S;
    const barrelStartZ = 0.042 * S;
    const barrelMaxZ = barrelStartZ + barrelLenScaled;
    const rBreech = 0.032 * S;
    const rMidBarrel = 0.025 * S;
    const rMuzzle = rMidBarrel * muzzleFlare;
    const rBore = rMuzzle * 0.54;

    const L = strictLayout({
        S,
        barrelLen: barrelLenScaled,
        barrelStartZ,
        barrelMaxZ,
        barrelY: 0.092 * S,
        rBreech,
        rMidBarrel,
        rMuzzle,
        rBore,
        rGrip: 0.024 * S,
        rPommel: 0.036 * S,
        stockW: 0.056 * S,
        forestockEndZ: barrelMaxZ - 0.052 * S,
        hasBoardingHook: attachmentStyle === 'boarding_hook',
        hasRamrod: attachmentStyle === 'underbarrel_ramrod',
        hasTassel: attachmentStyle === 'boarding_hook'
    });

    const matWood = makeMat('mat_pistol_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matGrip = makeMat('mat_pistol_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matSteel = makeMat('mat_pistol_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_pistol_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_pistol_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matCloth = makeMat('mat_pistol_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFlint = makeMat('mat_pistol_flint', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pistol_wood) matByName.mat_pistol_wood.color.set(p.wood);
        if (matByName.mat_pistol_grip) matByName.mat_pistol_grip.color.set(p.grip);
        if (matByName.mat_pistol_steel) matByName.mat_pistol_steel.color.set(p.steel);
        if (matByName.mat_pistol_brass) matByName.mat_pistol_brass.color.set(p.brass);
        if (matByName.mat_pistol_iron) matByName.mat_pistol_iron.color.set(p.iron);
        if (matByName.mat_pistol_cloth) matByName.mat_pistol_cloth.color.set(p.cloth);
        if (matByName.mat_pistol_flint) {
            matByName.mat_pistol_flint.color.set(g);
            setDayEmissive(matByName.mat_pistol_flint, g, 0.30);
            setNightEmissive(matByName.mat_pistol_flint, g, 1.55);
        }
    });

    const gripPts = [
        [0, -0.104 * S, -0.098 * S],
        [0, -0.056 * S, -0.048 * S],
        [0, 0.0, 0.0],
        [0, 0.048 * S, 0.036 * S],
        [0, 0.068 * S, 0.088 * S]
    ];
    const gripGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        gripPts,
        [L.rPommel * 0.92, L.rGrip * 1.12, L.rGrip, L.rGrip * 1.06, L.rGrip * 1.18],
        18, 12, { profile: 'round', aspect: 1.24, normalHint: [0, 1, 0], capEnds: true }
    ), 0.10);
    animGroup.add(markNamedPart(makeMesh('pistol_grip_stock', gripGeo, matWood)));
    gripGeo.dispose();

    const wrapPts = [
        [0, -0.050 * S, -0.042 * S],
        [0, -0.022 * S, -0.018 * S],
        [0, 0.0, 0.0],
        [0, 0.026 * S, 0.019 * S]
    ];
    const wrapGeo = makeTaperedTube(
        wrapPts,
        [L.rGrip * 1.18, L.rGrip * 1.12, L.rGrip * 1.10, L.rGrip * 1.14],
        12, 12, { profile: 'round', aspect: 1.24, normalHint: [0, 1, 0], capEnds: true }
    );
    animGroup.add(markNamedPart(makeMesh('pistol_grip_wrap', wrapGeo, matGrip)));
    wrapGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.030 * S],
        [L.rPommel * 0.62, -0.028 * S],
        [L.rPommel * 1.06, -0.010 * S],
        [L.rPommel * 1.08, 0.014 * S],
        [L.rPommel * 0.94, 0.034 * S],
        [0, 0.036 * S]
    ], 14), 0.14);
    const pommelMesh = markNamedPart(makeMesh('pistol_pommel_cap', pommelGeo, matBrass));
    pommelMesh.position.set(0, -0.106 * S, -0.100 * S);
    pommelMesh.rotation.set(0.76, 0, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [0.016 * S, -0.010 * S], [0.020 * S, 0.0], [0.012 * S, 0.010 * S], [0, 0.012 * S]
    ], 10), 0.14);
    const finialMesh = makeMesh('pistol_pommel_finial', finialGeo, matBrass);
    finialMesh.position.set(0, -0.128 * S, -0.122 * S);
    finialMesh.rotation.set(0.76, 0, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const forestockLen = L.forestockEndZ - 0.048 * S;
    const forestockGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.stockW, 0.048 * S, forestockLen, 0.014 * S, { segments: 2, smoothness: 2.35, taper: 0.88 }
    ), 0.10);
    const forestockMesh = markNamedPart(makeMesh('pistol_forestock', forestockGeo, matWood));
    forestockMesh.position.set(0, L.barrelY - 0.032 * S, 0.048 * S + forestockLen * 0.5);
    animGroup.add(forestockMesh);
    forestockGeo.dispose();

    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.stockW * 1.12, 0.056 * S, 0.118 * S, 0.012 * S, 2, 2.4
    ), 0.10);
    const receiverMesh = markNamedPart(makeMesh('pistol_receiver_stock', receiverGeo, matWood));
    receiverMesh.position.set(0, L.barrelY - 0.024 * S, 0.088 * S);
    animGroup.add(receiverMesh);
    receiverGeo.dispose();

    const breechLen = 0.092 * S;
    const breechGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rBreech * 0.94, 0],
        [L.rBreech * 1.06, 0.010 * S],
        [L.rBreech * 1.04, breechLen - 0.012 * S],
        [L.rBreech * 0.88, breechLen],
        [0, breechLen]
    ], 8)), 0.16);
    const breechMesh = markNamedPart(makeMesh('pistol_barrel_breech', breechGeo, matIron));
    breechMesh.position.set(0, L.barrelY, L.barrelStartZ);
    breechMesh.rotation.set(Math.PI * 0.5, 0, Math.PI / 8);
    animGroup.add(breechMesh);
    breechGeo.dispose();

    const mainBarrelStart = breechLen - 0.014 * S;
    const boreDepth = 0.052 * S;
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, mainBarrelStart],
        [L.rBreech * 0.88, mainBarrelStart],
        [L.rMidBarrel * 1.08, mainBarrelStart + 0.018 * S],
        [L.rMidBarrel, L.barrelLen * 0.62],
        [L.rMidBarrel * 1.06, L.barrelLen * 0.78],
        [L.rMuzzle * 1.06, L.barrelLen - 0.016 * S],
        [L.rMuzzle * 1.12, L.barrelLen - 0.005 * S],
        [L.rMuzzle, L.barrelLen],
        [L.rBore, L.barrelLen],
        [L.rBore * 0.92, L.barrelLen - boreDepth],
        [0, L.barrelLen - boreDepth]
    ], 16), 0.14);
    const barrelMesh = markNamedPart(makeMesh('pistol_barrel_main', barrelGeo, matSteel));
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    barrelMesh.rotation.set(Math.PI * 0.5, 0, 0);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.020 * S, -0.008 * S], [0.032 * S, -0.006 * S], [0.058 * S, 0.014 * S],
        [0.058 * S, 0.024 * S], [0.022 * S, 0.008 * S], [-0.020 * S, 0.002 * S]
    ], 0.028 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const tangMesh = makeMesh('pistol_breech_tang', tangGeo, matBrass);
    tangMesh.position.set(0, L.barrelY + L.rBreech * 0.58, L.barrelStartZ - 0.010 * S);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const rearSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, 0], [0.014 * S, 0], [0.014 * S, 0.015 * S],
        [0.005 * S, 0.015 * S], [0, 0.007 * S], [-0.005 * S, 0.015 * S], [-0.014 * S, 0.015 * S]
    ], 0.014 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.14);
    const rearSight = makeMesh('pistol_rear_sight', rearSightGeo, matBrass);
    rearSight.position.set(0, L.barrelY + L.rBreech * 0.96, L.barrelStartZ + 0.020 * S);
    animGroup.add(rearSight);
    rearSightGeo.dispose();

    const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.5), 0.14);
    const frontSight = makeMesh('pistol_front_sight', frontSightGeo, matBrass);
    frontSight.position.set(0, L.barrelY + L.rMuzzle * 0.98, L.barrelMaxZ - 0.024 * S);
    animGroup.add(frontSight);
    frontSightGeo.dispose();

    const bandZList = L.hasBoardingHook || L.hasRamrod
        ? [L.barrelStartZ + breechLen + 0.032 * S, L.forestockEndZ - 0.020 * S]
        : [L.forestockEndZ - 0.020 * S];
    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

    for (const [idx, bz] of bandZList.entries()) {
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.stockW * 1.18, 0.072 * S, 0.026 * S, 0.008 * S, 2, 2.4
        ), 0.14);
        const bandMesh = markNamedPart(makeMesh(`pistol_barrel_band_${idx + 1}`, bandGeo, matBrass));
        bandMesh.position.set(0, L.barrelY - 0.014 * S, bz);
        animGroup.add(bandMesh);
        bandGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`pistol_band_${idx + 1}_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.stockW * 0.60), L.barrelY - 0.024 * S, bz);
            animGroup.add(riv);
        }
    }

    for (const sx of [-1, 1]) {
        const pRiv = makeMesh(`pistol_pommel_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
        pRiv.position.set(sx * (L.rPommel * 0.92), -0.094 * S, -0.088 * S);
        animGroup.add(pRiv);
    }

    const guardPts = [
        [0, 0.018 * S, 0.010 * S],
        [0, -0.014 * S, 0.030 * S],
        [0, -0.024 * S, 0.072 * S],
        [0, -0.010 * S, 0.114 * S],
        [0, 0.034 * S, 0.132 * S],
        [0, 0.044 * S, 0.162 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        guardPts, [0.007 * S, 0.009 * S, 0.010 * S, 0.009 * S, 0.008 * S, 0.006 * S],
        18, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0], capEnds: true }
    ), 0.14);
    animGroup.add(markNamedPart(makeMesh('pistol_trigger_guard', guardGeo, matBrass)));
    guardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.040 * S, 0.074 * S], {
        role: 'trigger_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 6] }
    }));
    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.006 * S, 0.008 * S], [0.006 * S, 0.008 * S], [0.002 * S, -0.018 * S],
        [-0.012 * S, -0.038 * S], [-0.020 * S, -0.034 * S], [-0.008 * S, -0.014 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    triggerPivot.add(makeMesh('pistol_trigger_blade', triggerGeo, matIron));
    triggerGeo.dispose();

    const lockX = -(L.stockW * 0.56);
    const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.056 * S, -0.016 * S], [0.052 * S, -0.018 * S], [0.074 * S, -0.002 * S],
        [0.054 * S, 0.018 * S], [-0.044 * S, 0.016 * S], [-0.072 * S, 0.002 * S]
    ], 0.014 * S, 0.0035 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const lockPlate = markNamedPart(makeMesh('pistol_lockplate', lockPlateGeo, matSteel));
    lockPlate.position.set(lockX, L.barrelY - 0.022 * S, 0.088 * S);
    animGroup.add(lockPlate);
    lockPlateGeo.dispose();

    for (const [i, lz] of [0.046 * S, 0.128 * S].entries()) {
        const lScrew = makeMesh(`pistol_lock_screw_${i + 1}`, rivetGeo, matBrass);
        lScrew.position.set(lockX - 0.008 * S, L.barrelY - 0.022 * S, lz);
        animGroup.add(lScrew);
    }

    const panGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.030 * S, 0.004 * S, 2, 2.4), 0.14);
    const panMesh = markNamedPart(makeMesh('pistol_flash_pan', panGeo, matBrass));
    panMesh.position.set(lockX - 0.010 * S, L.barrelY - 0.004 * S, 0.104 * S);
    animGroup.add(panMesh);
    panGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [lockX - 0.013 * S, L.barrelY + 0.008 * S, 0.104 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const flintGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), 0.18);
    corePivot.add(makeMesh('pistol_flint_ember', flintGeo, matFlint, false));
    flintGeo.dispose();

    const hammerPivot = markNamedPart(mountPivotAtLocal('hammer_pivot', animGroup, [lockX - 0.012 * S, L.barrelY - 0.022 * S, 0.070 * S], {
        role: 'flintlock_hammer', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 48] }
    }));
    const hammerOffset = makeOffsetGroup(hammerPivot, 'hammer_rest_offset', [-0.24, 0, 0]);
    const hammerArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.010 * S], [0.012 * S, -0.010 * S], [0.010 * S, 0.020 * S],
        [-0.014 * S, 0.044 * S], [0.008 * S, 0.068 * S], [0.024 * S, 0.064 * S],
        [0.016 * S, 0.048 * S], [-0.002 * S, 0.040 * S], [-0.006 * S, 0.018 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    hammerOffset.add(makeMesh('pistol_hammer_arm', hammerArmGeo, matIron));
    hammerArmGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.016 * S, 0.022 * S, 0.004 * S, 2, 2.4), 0.14);
    const jawMesh = makeMesh('pistol_hammer_jaw', jawGeo, matBrass);
    jawMesh.position.set(0, 0.064 * S, 0.014 * S);
    hammerOffset.add(jawMesh);
    jawGeo.dispose();

    const jawScrew = makeMesh('pistol_hammer_screw', rivetGeo, matSteel);
    jawScrew.position.set(0, 0.075 * S, 0.012 * S);
    hammerOffset.add(jawScrew);

    const frizzenPivot = markNamedPart(mountPivotAtLocal('frizzen_pivot', animGroup, [lockX - 0.012 * S, L.barrelY - 0.006 * S, 0.132 * S], {
        role: 'frizzen_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 68] }
    }));
    const frizzenGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.028 * S, 0.0], [0.006 * S, 0.0], [0.010 * S, 0.050 * S],
        [-0.004 * S, 0.056 * S], [-0.008 * S, 0.012 * S], [-0.028 * S, 0.009 * S]
    ], 0.014 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    frizzenPivot.add(makeMesh('pistol_frizzen_steel', frizzenGeo, matSteel));
    frizzenGeo.dispose();

    const sideX = L.stockW * 0.56;
    const sidePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.052 * S, -0.015 * S], [0.050 * S, -0.016 * S], [0.068 * S, 0.0],
        [0.048 * S, 0.016 * S], [-0.048 * S, 0.015 * S], [-0.066 * S, 0.0]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const sidePlate = markNamedPart(makeMesh('pistol_sideplate', sidePlateGeo, matBrass));
    sidePlate.position.set(sideX, L.barrelY - 0.022 * S, 0.088 * S);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    const crestMat = makeCanvasDecal('mat_pistol_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.moveTo(w * 0.34, h * 0.36);
        ctx2d.lineTo(w * 0.66, h * 0.36);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.58, w * 0.20, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.22, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('pistol_sideplate_crest', sidePlate, crestMat, [0.052 * S, 0.026 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    if (L.hasBoardingHook) {
        const hookPts = [
            [sideX + 0.004 * S, L.barrelY - 0.020 * S, 0.134 * S],
            [sideX + 0.022 * S, L.barrelY - 0.022 * S, 0.118 * S],
            [sideX + 0.026 * S, L.barrelY - 0.024 * S, 0.045 * S],
            [sideX + 0.024 * S, L.barrelY - 0.028 * S, -0.024 * S],
            [sideX + 0.012 * S, L.barrelY - 0.032 * S, -0.048 * S]
        ];
        const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            hookPts, [0.008 * S, 0.009 * S, 0.008 * S, 0.007 * S, 0.005 * S],
            16, 8, { profile: 'strap', aspect: 0.45, normalHint: [1, 0, 0], capEnds: true }
        ), 0.14);
        animGroup.add(markNamedPart(makeMesh('pistol_boarding_hook', hookGeo, matIron)));
        hookGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0048 * S, 6, 12);
        const pommelRing = makeMesh('pistol_lanyard_ring', ringGeo, matBrass);
        pommelRing.position.set(0, -0.140 * S, -0.132 * S);
        pommelRing.rotation.set(0, Math.PI * 0.5, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        if (L.hasTassel) {
            const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -0.152 * S, -0.136 * S], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
            }));
            const tassel = makeSkinnedTube('pistol_pommel_tassel', [
                [0, 0, 0], [0.006 * S, -0.056 * S, -0.008 * S], [0.010 * S, -0.118 * S, -0.014 * S]
            ], [0.012 * S, 0.019 * S, 0.006 * S], matCloth, {
                boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
            });
            for (const b of tassel.bones) {
                registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
            }
        }
    }

    if (L.hasRamrod) {
        const ramStartZ = 0.145 * S;
        const ramEndZ = L.barrelMaxZ - 0.018 * S;
        const ramLen = ramEndZ - ramStartZ;
        const ramY = L.barrelY - 0.056 * S;

        const ramGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.0065 * S, 0], [0.0072 * S, ramLen - 0.022 * S],
            [0.0115 * S, ramLen - 0.014 * S], [0.0120 * S, ramLen], [0, ramLen]
        ], 10), 0.12);
        const ramMesh = markNamedPart(makeMesh('pistol_ramrod', ramGeo, matWood));
        ramMesh.position.set(0, ramY, ramStartZ);
        ramMesh.rotation.set(Math.PI * 0.5, 0, 0);
        animGroup.add(ramMesh);
        ramGeo.dispose();

        const ramTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.0085 * S, 0], [0.0128 * S, 0.010 * S], [0.0132 * S, 0.024 * S], [0, 0.026 * S]
        ], 10), 0.14);
        const ramTip = makeMesh('pistol_ramrod_tip', ramTipGeo, matBrass);
        ramTip.position.set(0, ramY, ramEndZ - 0.024 * S);
        ramTip.rotation.set(Math.PI * 0.5, 0, 0);
        animGroup.add(ramTip);
        ramTipGeo.dispose();

        for (const [ti, tz] of [ramStartZ + 0.036 * S, ramEndZ - 0.064 * S].entries()) {
            const thimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.4), 0.14);
            const thim = makeMesh(`pistol_ramrod_thimble_${ti + 1}`, thimGeo, matBrass);
            thim.position.set(0, ramY + 0.004 * S, tz);
            animGroup.add(thim);
            thimGeo.dispose();
        }
    }

    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.barrelMaxZ + 0.004 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_pistol_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}