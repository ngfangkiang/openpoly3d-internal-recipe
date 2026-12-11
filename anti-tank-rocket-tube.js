// Asset: anti_tank_rocket_tube | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (ranged_firearm) | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'anti_tank_rocket_tube',
    name: 'Anti-Tank Rocket Tube',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'recoil_slide', 'optic_rail'],
    sceneTags: ['weapon', 'launcher', 'rocket_tube', 'anti_tank', 'ranged', 'tactical', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.04, min: 0.84, max: 1.24, step: 0.08 },
        tubeCaliber: { type: 'number', group: 'proportion', default: 0.14, min: 0.11, max: 0.18, step: 0.01 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'standard', options: ['minimal', 'standard', 'shielded'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Anti-Tank Tube', values: { rarity: 'rare', accentColor: '', barrelLength: 1.04, tubeCaliber: 0.14, attachmentStyle: 'standard', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Disposable LAW', values: { rarity: 'rare', accentColor: '', barrelLength: 0.84, tubeCaliber: 0.11, attachmentStyle: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Launcher', values: { rarity: 'legendary', accentColor: '', barrelLength: 1.24, tubeCaliber: 0.18, attachmentStyle: 'shielded', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Lock-On Tube', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 1.08, tubeCaliber: 0.15, attachmentStyle: 'standard', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bunker-Buster Shielded', values: { rarity: 'legendary', accentColor: '#FF9E2C', barrelLength: 0.96, tubeCaliber: 0.16, attachmentStyle: 'shielded', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_rocket_warhead', 'ammo_crate_military', 'combat_trooper_chibi', 'tactical_ammo_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.84, 1.24, 1.04);
    const tubeCaliber = clamp(options.tubeCaliber, 0.11, 0.18, 0.14);
    const attachmentStyle = pick(options.attachmentStyle, ['minimal', 'standard', 'shielded'], 'standard');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, tubeCaliber, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { tube: '#4A5D3F', rubber: '#282C32', steel: '#464E59', trim: '#D4A24C', stripe: '#E8B838', glow: '#34E87A' },
        epic: { tube: '#3C4654', rubber: '#22262C', steel: '#6A7686', trim: '#4F9EE8', stripe: '#00E5FF', glow: '#00E5FF' },
        legendary: { tube: '#9E855E', rubber: '#2E2A26', steel: '#3D424A', trim: '#D4A24C', stripe: '#FF9E2C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rTubeVal = tubeCaliber * 0.5 * S;
    const tubeRearZVal = -barrelLength * 0.46 * S;
    const tubeFrontZVal = barrelLength * 0.54 * S;
    const L = strictLayout({
        S,
        barrelLen: barrelLength * S,
        rTube: rTubeVal,
        rBumper: rTubeVal * 1.34,
        rVenturi: rTubeVal * 1.46,
        rGrip: 0.025 * S,
        gripLen: 0.21 * S,
        housingTopY: 0.16 * S,
        tubeY: 0.16 * S + rTubeVal * 0.88,
        tubeRearZ: tubeRearZVal,
        tubeFrontZ: tubeFrontZVal,
        venturiRearZ: tubeRearZVal - 0.145 * S,
        muzzleZ: tubeFrontZVal + 0.068 * S,
        foregripZ: Math.min(0.28 * S, tubeFrontZVal - 0.18 * S),
        recoilStroke: 0.065 * S,
        isMinimal: attachmentStyle === 'minimal',
        isShielded: attachmentStyle === 'shielded',
        hasOpticPod: attachmentStyle !== 'minimal'
    });

    const matTube = makeMat('mat_launcher_tube', 'primary_surface', {
        color: pal.tube, roughness: 0.52, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_launcher_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_launcher_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_launcher_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBore = makeMat('mat_launcher_bore', 'secondary_trim', {
        color: '#16191F', roughness: 0.90, metalness: 0.04
    });
    const matGlass = makeMat('mat_launcher_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_launcher_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_launcher_tube) matByName.mat_launcher_tube.color.set(p.tube);
        if (matByName.mat_launcher_rubber) matByName.mat_launcher_rubber.color.set(p.rubber);
        if (matByName.mat_launcher_steel) matByName.mat_launcher_steel.color.set(p.steel);
        if (matByName.mat_launcher_trim) matByName.mat_launcher_trim.color.set(p.trim);
        if (matByName.mat_launcher_glow) {
            matByName.mat_launcher_glow.color.set(g);
            setDayEmissive(matByName.mat_launcher_glow, g, 0.35);
            setNightEmissive(matByName.mat_launcher_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Tactical Grip & Trigger Housing (Locked at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matRubber, metal: matSteel, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'launcher_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const housingH = L.tubeY - (gripRes.topY - 0.018 * S) + 0.015 * S;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, housingH, 0.19 * S, 0.014 * S, 2, 2.5));
    const triggerHousing = markNamedPart(makeMesh('trigger_housing', housingGeo, matSteel));
    triggerHousing.position.set(0, (gripRes.topY - 0.018 * S) + housingH * 0.5, 0.015 * S);
    animGroup.add(triggerHousing);
    housingGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, 0.095 * S], [0.105 * S, 0.095 * S], [0.115 * S, 0.022 * S],
        [0.088 * S, -0.012 * S], [0.015 * S, -0.012 * S], [0.015 * S, 0.008 * S],
        [0.078 * S, 0.008 * S], [0.092 * S, 0.028 * S], [0.085 * S, 0.078 * S], [0.018 * S, 0.078 * S]
    ], 0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const triggerGuard = markNamedPart(makeMesh('trigger_guard', guardGeo, matSteel));
    triggerGuard.position.set(0, 0, 0);
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.052 * S, 0.024 * S, 0.005 * S, 2, 2.4));
    const firingTrigger = makeMesh('firing_trigger', trigGeo, matTrim);
    firingTrigger.position.set(0, 0.058 * S, 0.056 * S);
    firingTrigger.rotation.x = 0.24;
    animGroup.add(firingTrigger);
    trigGeo.dispose();

    const safetyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, 0.048 * S, 0.006 * S, 2, 2.4));
    const safetyLever = makeMesh('safety_lever', safetyGeo, matTrim);
    safetyLever.position.set(0.038 * S, 0.118 * S, -0.018 * S);
    safetyLever.rotation.x = -0.35;
    animGroup.add(safetyLever);
    safetyGeo.dispose();

    // 2. Main Composite Launch Tube (Watertight Stepped Lathe along +Z)
    const segC = lodSeg(22, 14);
    const rT = L.rTube;
    const mainTubeGeo = makeLatheProfile([
        [0, L.tubeRearZ],
        [rT * 0.96, L.tubeRearZ],
        [rT * 1.04, L.tubeRearZ + 0.035 * S],
        [rT * 1.00, L.tubeRearZ + 0.07 * S],
        [rT * 1.00, L.tubeFrontZ - 0.07 * S],
        [rT * 1.06, L.tubeFrontZ - 0.035 * S],
        [rT * 0.96, L.tubeFrontZ],
        [0, L.tubeFrontZ]
    ], segC);
    const mainTube = markNamedPart(makeMesh('main_launch_tube', mainTubeGeo, matTube));
    mainTube.position.set(0, L.tubeY, 0);
    mainTube.rotation.x = Math.PI * 0.5;
    animGroup.add(mainTube);
    mainTubeGeo.dispose();

    // 3. Recoil Slide Sleeve (Prismatic -Z Recoil Joint)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.tubeY, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const sleeveStart = L.tubeFrontZ - 0.30 * S;
    const sleeveEnd = L.tubeFrontZ - 0.05 * S;
    const rSlv = rT + 0.010 * S;
    const sleeveGeo = makeLatheProfile([
        [0, sleeveStart],
        [rSlv * 0.96, sleeveStart],
        [rSlv * 1.08, sleeveStart + 0.022 * S],
        [rSlv * 1.04, sleeveStart + 0.045 * S],
        [rSlv * 1.04, sleeveEnd - 0.045 * S],
        [rSlv * 1.10, sleeveEnd - 0.022 * S],
        [rSlv * 0.96, sleeveEnd],
        [0, sleeveEnd]
    ], segC);
    const recoilSleeve = markNamedPart(makeMesh('recoil_barrel_sleeve', sleeveGeo, matSteel));
    recoilSleeve.rotation.x = Math.PI * 0.5;
    recoilOffset.add(recoilSleeve);
    sleeveGeo.dispose();

    // Front Muzzle Bumper & Deep Recessed Steel Crown (Mounted on recoilOffset, zero +Z bore obstruction)
    const fBumpStart = L.tubeFrontZ - 0.045 * S;
    const fBumpGeo = makeLatheProfile([
        [0, fBumpStart],
        [rT * 1.12, fBumpStart],
        [L.rBumper, fBumpStart + 0.022 * S],
        [L.rBumper * 1.03, L.muzzleZ - 0.024 * S],
        [L.rBumper * 0.92, L.muzzleZ - 0.004 * S],
        [rT * 0.78, L.muzzleZ - 0.004 * S],
        [rT * 0.78, fBumpStart + 0.015 * S],
        [0, fBumpStart + 0.015 * S]
    ], segC);
    const frontBumper = markNamedPart(makeMesh('front_muzzle_bumper', fBumpGeo, matRubber));
    frontBumper.rotation.x = Math.PI * 0.5;
    recoilOffset.add(frontBumper);
    fBumpGeo.dispose();

    const crownGeo = makeLatheProfile([
        [0, L.muzzleZ - 0.058 * S],
        [rT * 0.88, L.muzzleZ - 0.058 * S],
        [rT * 0.92, L.muzzleZ],
        [rT * 0.72, L.muzzleZ],
        [rT * 0.68, L.muzzleZ - 0.048 * S],
        [0, L.muzzleZ - 0.048 * S]
    ], segC);
    const muzzleCrown = markNamedPart(makeMesh('muzzle_steel_crown', crownGeo, matTrim));
    muzzleCrown.rotation.x = Math.PI * 0.5;
    recoilOffset.add(muzzleCrown);
    crownGeo.dispose();

    const boreGeo = makeLatheProfile([
        [0, L.muzzleZ - 0.054 * S],
        [rT * 0.66, L.muzzleZ - 0.054 * S],
        [rT * 0.66, L.muzzleZ - 0.036 * S],
        [0, L.muzzleZ - 0.036 * S]
    ], lodSeg(16, 10));
    const muzzleBore = makeMesh('muzzle_bore_throat', boreGeo, matBore, false);
    muzzleBore.rotation.x = Math.PI * 0.5;
    recoilOffset.add(muzzleBore);
    boreGeo.dispose();

    // 4. Rear Flared Venturi Exhaust Cone & Shock Bumper (-Z)
    const vStart = L.tubeRearZ + 0.025 * S;
    const venturiGeo = makeLatheProfile([
        [0, L.venturiRearZ + 0.055 * S],
        [rT * 0.72, L.venturiRearZ + 0.055 * S],
        [rT * 1.12, L.venturiRearZ],
        [L.rVenturi * 0.94, L.venturiRearZ],
        [L.rVenturi * 0.84, L.venturiRearZ + 0.065 * S],
        [rT * 0.86, vStart - 0.035 * S],
        [rT * 1.06, vStart],
        [0, vStart]
    ], segC);
    const venturiCone = markNamedPart(makeMesh('venturi_exhaust_cone', venturiGeo, matSteel));
    venturiCone.position.set(0, L.tubeY, 0);
    venturiCone.rotation.x = Math.PI * 0.5;
    animGroup.add(venturiCone);
    venturiGeo.dispose();

    const rearBumpGeo = makeLatheProfile([
        [0, L.venturiRearZ - 0.012 * S],
        [L.rVenturi * 0.92, L.venturiRearZ - 0.012 * S],
        [L.rVenturi * 1.05, L.venturiRearZ + 0.016 * S],
        [L.rVenturi * 1.02, L.venturiRearZ + 0.054 * S],
        [L.rVenturi * 0.84, L.venturiRearZ + 0.058 * S],
        [0, L.venturiRearZ + 0.058 * S]
    ], segC);
    const rearBumper = markNamedPart(makeMesh('rear_venturi_bumper', rearBumpGeo, matRubber));
    rearBumper.position.set(0, L.tubeY, 0);
    rearBumper.rotation.x = Math.PI * 0.5;
    animGroup.add(rearBumper);
    rearBumpGeo.dispose();

    const rearThroatGeo = makeLatheProfile([
        [0, L.venturiRearZ + 0.048 * S],
        [rT * 0.70, L.venturiRearZ + 0.048 * S],
        [rT * 0.70, L.venturiRearZ + 0.066 * S],
        [0, L.venturiRearZ + 0.066 * S]
    ], lodSeg(16, 10));
    const rearThroat = makeMesh('venturi_inner_throat', rearThroatGeo, matBore, false);
    rearThroat.position.set(0, L.tubeY, 0);
    rearThroat.rotation.x = Math.PI * 0.5;
    animGroup.add(rearThroat);
    rearThroatGeo.dispose();

    // 5. Shoulder Rest Saddle & Forward Offhand Foregrip
    const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.14 * S, 0.04 * S], [0.06 * S, 0.04 * S], [0.05 * S, -0.025 * S],
        [-0.01 * S, -0.052 * S], [-0.095 * S, -0.058 * S], [-0.145 * S, -0.028 * S]
    ], 0.078 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const shoulderSaddle = markNamedPart(makeMesh('shoulder_rest_saddle', saddleGeo, matSteel));
    shoulderSaddle.position.set(0, L.tubeY - rT * 0.92, -0.17 * S);
    animGroup.add(shoulderSaddle);
    saddleGeo.dispose();

    const padGeo = makeRoundedBox(0.088 * S, 0.028 * S, 0.145 * S, 0.010 * S, 2, 2.4);
    const shoulderPad = makeMesh('shoulder_pad_cushion', padGeo, matRubber);
    shoulderPad.position.set(0, L.tubeY - rT * 0.92 - 0.052 * S, -0.22 * S);
    animGroup.add(shoulderPad);
    padGeo.dispose();

    const fgBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.058 * S, 0.115 * S, 0.012 * S, 2, 2.5));
    const foregripBlock = markNamedPart(makeMesh('foregrip_mount_block', fgBlockGeo, matSteel));
    foregripBlock.position.set(0, L.tubeY - rT * 0.95, L.foregripZ);
    animGroup.add(foregripBlock);
    fgBlockGeo.dispose();

    const fgHandleGeo = makeLatheProfile([
        [0, -0.135 * S],
        [0.026 * S, -0.135 * S],
        [0.030 * S, -0.118 * S],
        [0.022 * S, -0.095 * S],
        [0.026 * S, -0.055 * S],
        [0.022 * S, -0.018 * S],
        [0.029 * S, 0.012 * S],
        [0, 0.012 * S]
    ], lodSeg(14, 10));
    const foregripHandle = markNamedPart(makeMesh('foregrip_handle', fgHandleGeo, matRubber));
    foregripHandle.position.set(0, L.tubeY - rT * 0.95 - 0.022 * S, L.foregripZ);
    foregripHandle.rotation.x = 0.14;
    animGroup.add(foregripHandle);
    fgHandleGeo.dispose();

    // 6. Clamped Structural Collars, Rivets & Top Picatinny Rail
    const clampZs = [L.tubeRearZ + 0.14 * S, -0.02 * S, L.foregripZ - 0.02 * S];
    const clampGeo = makeLatheProfile([
        [0, -0.024 * S],
        [rT + 0.014 * S, -0.024 * S],
        [rT + 0.018 * S, -0.014 * S],
        [rT + 0.018 * S, 0.014 * S],
        [rT + 0.014 * S, 0.024 * S],
        [0, 0.024 * S]
    ], segC);
    const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [idx, cz] of clampZs.entries()) {
        const collar = makeMesh(`tube_clamp_${idx + 1}`, clampGeo, idx === 1 ? matTrim : matSteel);
        collar.position.set(0, L.tubeY, cz);
        collar.rotation.x = Math.PI * 0.5;
        animGroup.add(collar);
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`clamp_bolt_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matTrim);
            bolt.position.set(sx * (rT + 0.016 * S), L.tubeY + 0.018 * S, cz);
            animGroup.add(bolt);
        }
    }
    clampGeo.dispose();
    boltGeo.dispose();

    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.030 * S, 0.28 * S, 0.006 * S, 2, 2.6));
    const topRail = markNamedPart(makeMesh('top_picatinny_rail', railBaseGeo, matSteel));
    topRail.position.set(0, L.tubeY + rT + 0.012 * S, 0.05 * S);
    animGroup.add(topRail);
    railBaseGeo.dispose();

    // 7. Flip-Up Iron Sights & Asymmetric Left-Side Sling Loops
    const sightPivot = markNamedPart(mountPivotAtLocal('front_sight_pivot', animGroup, [0, L.tubeY + rT + 0.014 * S, L.tubeFrontZ - 0.085 * S], {
        role: 'sight_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-90, 0] }
    }));
    const frontSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, -0.008 * S], [0.026 * S, -0.008 * S], [0.030 * S, 0.056 * S],
        [0.018 * S, 0.056 * S], [0.015 * S, 0.014 * S], [-0.015 * S, 0.014 * S],
        [-0.018 * S, 0.056 * S], [-0.030 * S, 0.056 * S]
    ], 0.024 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const frontSight = markNamedPart(makeMesh('flip_front_sight', frontSightGeo, matSteel));
    sightPivot.add(frontSight);
    frontSightGeo.dispose();

    const sightPostGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0055 * S, 0.034 * S, 8);
    const sightPost = makeMesh('front_sight_post', sightPostGeo, matGlow, false);
    sightPost.position.set(0, 0.028 * S, 0);
    sightPivot.add(sightPost);
    sightPostGeo.dispose();

    const rearSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.050 * S, 0.028 * S, 0.008 * S, 2, 2.5));
    const rearSight = makeMesh('rear_peep_sight', rearSightGeo, matSteel);
    rearSight.position.set(0, L.tubeY + rT + 0.026 * S, L.tubeRearZ + 0.14 * S);
    animGroup.add(rearSight);
    rearSightGeo.dispose();

    const slingGeo = new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 6, 12);
    for (const [tag, sz] of [['rear', L.tubeRearZ + 0.14 * S], ['front', L.foregripZ - 0.02 * S]]) {
        const loop = makeMesh(`sling_loop_${tag}`, slingGeo, matTrim);
        loop.position.set(-(rT + 0.020 * S), L.tubeY - 0.018 * S, sz);
        loop.rotation.y = Math.PI * 0.5;
        animGroup.add(loop);
    }
    slingGeo.dispose();

    // 8. Asymmetric Right-Side (+X) Rangefinder Optic Pod & core_pivot
    const opticGroup = makeGroup('tactical_optic_assembly');
    animGroup.add(markNamedPart(opticGroup));

    const podX = rT + (L.hasOpticPod ? 0.058 * S : 0.032 * S);
    const podY = L.tubeY + 0.024 * S;
    const podZ = 0.03 * S;

    const bracket = makeStrutBetween('optic_mount_bracket', [rT * 0.72, L.tubeY + 0.014 * S, podZ], [podX, podY, podZ], 0.018 * S, matSteel, { parent: opticGroup });
    markNamedPart(bracket);

    if (L.hasOpticPod) {
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.088 * S, 0.21 * S, 0.015 * S, 2, 2.5));
        const opticPod = markNamedPart(makeMesh('optic_pod_housing', podGeo, matSteel));
        opticPod.position.set(podX, podY, podZ);
        opticGroup.add(opticPod);
        podGeo.dispose();

        const bayGeo = makeRecessedPanel(0.022 * S, 0.058 * S, 0.135 * S, 0.009 * S, 0.007 * S, 0.004 * S, { upAxis: '+x' });
        const telemetryBay = makeMesh('optic_telemetry_bay', bayGeo, matRubber);
        telemetryBay.position.set(podX + 0.034 * S, podY, podZ);
        opticGroup.add(telemetryBay);
        bayGeo.dispose();

        const lensRimGeo = makeLatheProfile([
            [0, -0.022 * S], [0.032 * S, -0.022 * S], [0.036 * S, 0.018 * S],
            [0.026 * S, 0.018 * S], [0.024 * S, -0.008 * S], [0, -0.008 * S]
        ], lodSeg(16, 10));
        const frontRim = makeMesh('optic_front_bezel', lensRimGeo, matTrim);
        frontRim.position.set(podX, podY, podZ + 0.105 * S);
        frontRim.rotation.x = Math.PI * 0.5;
        opticGroup.add(frontRim);
        const rearRim = makeMesh('optic_rear_eyepiece', lensRimGeo, matRubber);
        rearRim.position.set(podX, podY, podZ - 0.105 * S);
        rearRim.rotation.x = -Math.PI * 0.5;
        opticGroup.add(rearRim);
        lensRimGeo.dispose();

        const glassGeo = new THREE.SphereGeometry(0.024 * S, 12, 8);
        const frontGlass = makeMesh('optic_front_lens', glassGeo, matGlass, false);
        frontGlass.scale.set(1, 1, 0.35);
        frontGlass.position.set(podX, podY, podZ + 0.112 * S);
        opticGroup.add(frontGlass);
        glassGeo.dispose();

        const hudMat = makeCanvasDecal('mat_optic_hud', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 5;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.beginPath();
            ctx2d.arc(w * 0.28, h * 0.5, h * 0.28, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('LOCK 240M', w * 0.48, h * 0.36, w * 0.46);
            ctx2d.fillStyle = pal.stripe;
            ctx2d.fillText('HEAT RDY', w * 0.48, h * 0.68, w * 0.46);
        }, { width: 256, height: 128, roughness: 0.22, metalness: 0.10, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true });
        mountSurfaceDecal('optic_hud_screen', telemetryBay, hudMat, [0.11 * S, 0.042 * S], { face: '+x', surfaceOffset: 0.003 * S, insideRecess: true, recessDepth: 0.006 * S, parent: opticGroup });

        // Top Carry Handle Arch
        const handlePts = [
            [0, L.tubeY + rT + 0.010 * S, -0.02 * S],
            [0, L.tubeY + rT + 0.072 * S, 0.02 * S],
            [0, L.tubeY + rT + 0.078 * S, 0.16 * S],
            [0, L.tubeY + rT + 0.010 * S, 0.20 * S]
        ];
        const carryGeo = makeTaperedTube(handlePts, 0.013 * S, 16, 10, { profile: 'd_trim', aspect: 1.2, normalHint: [0, 1, 0] });
        const carryHandle = markNamedPart(makeMesh('top_carry_handle', carryGeo, matRubber));
        opticGroup.add(carryHandle);
        carryGeo.dispose();
    } else {
        const miniPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.11 * S, 0.010 * S, 2, 2.5));
        const miniPod = makeMesh('compact_range_pod', miniPodGeo, matSteel);
        miniPod.position.set(podX, podY, podZ);
        opticGroup.add(miniPod);
        miniPodGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', opticGroup, [podX, podY, podZ + (L.hasOpticPod ? 0.102 * S : 0.052 * S)], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    corePivot.add(makeMesh('targeting_core_prism', coreGeo, matGlow, false));
    coreGeo.dispose();

    // 9. Optional Shielded Mode: Octagonal Blast Deflector Collar & Side Heat Fins
    if (L.isShielded) {
        const rOut = rT * 2.15;
        const rIn = rT * 1.14;
        const outerOct = [];
        const innerHole = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            outerOct.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
        }
        for (let i = 0; i < 12; i++) {
            const a = -(i / 12) * Math.PI * 2;
            innerHole.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
        }
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerOct, 0.024 * S, 0.008 * S, {
            axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2, holes: [innerHole]
        }), 0.15);
        const blastShield = markNamedPart(makeMesh('forward_blast_shield', shieldGeo, matTube));
        blastShield.position.set(0, L.tubeY, L.tubeFrontZ - 0.16 * S);
        animGroup.add(blastShield);
        shieldGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.24 * S, 0.006 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            makeStrutBetween(`shield_strut_${sx > 0 ? 'l' : 'r'}`, [sx * rT * 0.92, L.tubeY, L.tubeFrontZ - 0.28 * S], [sx * rOut * 0.72, L.tubeY, L.tubeFrontZ - 0.16 * S], 0.011 * S, matTrim, { parent: animGroup });
            const fin = makeMesh(`side_heat_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matTrim);
            fin.position.set(sx * (rT + 0.018 * S), L.tubeY - 0.012 * S, L.tubeRearZ + 0.28 * S);
            animGroup.add(fin);
        }
        finGeo.dispose();
    }

    // 10. High-Contrast Tactical Stencil Decal on Unobstructed Left Flank (-X)
    const stencilMat = makeCanvasDecal('mat_tube_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, h * 0.16);
        ctx2d.fillRect(0, h * 0.84, w, h * 0.16);
        ctx2d.fillStyle = '#181C22';
        for (let i = 0; i < 8; i++) {
            ctx2d.fillRect(i * (w / 8), 0, w / 16, h * 0.16);
            ctx2d.fillRect(i * (w / 8) + w / 32, h * 0.84, w / 16, h * 0.16);
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AT-84 ROCKET', w * 0.5, h * 0.44, w * 0.92);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CAUTION: BACKBLAST AREA', w * 0.5, h * 0.70, w * 0.92);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.06 });
    mountSurfaceDecal('tube_stencil_flank_l', mainTube, stencilMat, [0.28 * S, rT * 1.15], {
        face: '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', offsetUV: [0.06 * S, 0], parent: animGroup
    });

    // 11. Standard Hardware Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.tubeY - rT * 0.95 - 0.09 * S, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilOffset, [0, 0, L.muzzleZ + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('thruster_fx', animGroup, [0, L.tubeY, L.venturiRearZ - 0.016 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('optic_rail', animGroup, [0, L.tubeY + rT + 0.028 * S, 0.05 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(mainTube, { name: 'col_launcher_tube', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(gripRes.group, { name: 'col_launcher_grip', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}