// Asset: clay_strider_construct | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: biped_humanoid (lite_11 / standard_15)
// Silhouette: Kiln-fired terracotta & bronze bipedal strider construct with rune core hatch & knee pistons

export const meta = {
    id: 'clay_strider_construct',
    name: 'Clay Strider Construct',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'bipedal_walker', 'rune_core_hatch', 'articulated_strider'],
    sceneTags: ['mech', 'strider', 'construct', 'clay', 'terracotta', 'golem', 'walker'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_kiln', options: ['terracotta_kiln', 'celadon_jade', 'obsidian_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasShoulderBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Kiln Strider',
            values: { colorway: 'terracotta_kiln', accentColor: '', armorBulk: 1.0, hasShoulderBraziers: true, openAmount: 0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Potter',
            values: { colorway: 'terracotta_kiln', accentColor: '', armorBulk: 0.85, hasShoulderBraziers: false, openAmount: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Colossus Kiln',
            values: { colorway: 'obsidian_ash', accentColor: '#FF9E2C', armorBulk: 1.2, hasShoulderBraziers: true, openAmount: 0.3, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Ember Awakened',
            values: { colorway: 'celadon_jade', accentColor: '#00E5FF', armorBulk: 1.05, hasShoulderBraziers: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unburdened Striker',
            values: { colorway: 'celadon_jade', accentColor: '#FF3B6B', armorBulk: 0.95, hasShoulderBraziers: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['terracotta_kiln_beacon', 'bronze_rune_glaive', 'clay_sentinel_turret', 'ancient_kiln_forge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        buildHumanoidRigTrunk, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildTelescopingPiston, makeHelmetShell, makeHelmetVisor,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_kiln', 'celadon_jade', 'obsidian_ash'], 'terracotta_kiln');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasShoulderBraziers = options.hasShoulderBraziers !== undefined ? Boolean(options.hasShoulderBraziers) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasShoulderBraziers, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        terracotta_kiln: { glaze: '#C46442', rawClay: '#9B5A42', frame: '#363230', brass: '#D4A24C', glow: '#FF9E2C' },
        celadon_jade: { glaze: '#6FA394', rawClay: '#7A7F78', frame: '#2E3538', brass: '#C9A85C', glow: '#00E5FF' },
        obsidian_ash: { glaze: '#494E58', rawClay: '#6B625C', frame: '#25272C', brass: '#D49A4A', glow: '#FF5B36' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_kiln;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        armorBulk,
        hipY: 1.24 * S,
        hipHalfX: 0.23 * S,
        torsoLocalY: 0.14 * S,
        chestLocalY: 0.34 * S,
        torsoH: 0.68 * S,
        neckLocalY: 0.70 * S,
        torsoW: 0.72 * S * armorBulk,
        torsoD: 0.48 * S * armorBulk,
        headH: 0.62 * S,
        shoulderX: (0.44 + 0.06 * (armorBulk - 1)) * S,
        shoulderY: 0.56 * S,
        upperArmLen: 0.44 * S,
        lowerArmLen: 0.42 * S,
        rArmTop: 0.082 * S,
        rArmJoint: 0.070 * S,
        rArmEnd: 0.062 * S,
        upperLegLen: 0.56 * S,
        lowerLegLen: 0.56 * S,
        rLegTop: 0.105 * S,
        rLegJoint: 0.088 * S,
        rLegEnd: 0.074 * S,
        soleH: 0.12 * S,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matGlaze = makeMat('mat_clay_glaze', 'primary_surface', {
        color: pal.glaze,
        roughness: 0.28,
        metalness: 0.12,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matRawClay = makeMat('mat_clay_raw', 'stone_mineral', {
        color: pal.rawClay,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matFrame = makeMat('mat_bronze_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matVisor = makeMat('mat_visor_glass', 'glass_clear', {
        color: '#1C2630',
        roughness: 0.10,
        metalness: 0.28,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    const matGlow = makeMat('mat_rune_ember', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalSeal = makeCanvasDecal('decal_kiln_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.52);
        ctx.lineTo(cx + rOuter * 0.36, cy);
        ctx.lineTo(cx, cy + rOuter * 0.52);
        ctx.lineTo(cx - rOuter * 0.36, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#363230';
        ctx.font = `bold ${Math.round(w * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', cx, cy + w * 0.01, w * 0.55);
    }, { size: 512, clipCircle: true, roughness: 0.38, metalness: 0.18 });

    const decalChestBand = makeCanvasDecal('decal_chest_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(54, 50, 48, 0.85)';
        ctx.fillRect(w * 0.06, h * 0.18, w * 0.88, h * 0.64);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = h * 0.08;
        ctx.strokeRect(w * 0.08, h * 0.22, w * 0.84, h * 0.56);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KILN-IV', w * 0.5, h * 0.52, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.35, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_kiln;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clay_glaze) matByName.mat_clay_glaze.color.set(p.glaze);
        if (matByName.mat_clay_raw) matByName.mat_clay_raw.color.set(p.rawClay);
        if (matByName.mat_bronze_frame) matByName.mat_bronze_frame.color.set(p.frame);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_rune_ember) {
            matByName.mat_rune_ember.color.set(g);
            setDayEmissive(matByName.mat_rune_ember, g, 0.34);
            setNightEmissive(matByName.mat_rune_ember, g, 1.55);
        }
        if (matByName.mat_visor_glass) {
            setDayEmissive(matByName.mat_visor_glass, g, 0.24);
            setNightEmissive(matByName.mat_visor_glass, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // --- Pelvis & Waist Assembly ---
    const pelvisBlock = markNamedPart(makeMesh('pelvis_core', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S * armorBulk, 0.22 * S, 0.34 * S, 0.04 * S, 2, L.smoothness)), matFrame));
    pelvisBlock.position.set(0, 0.02 * S, 0);
    trunk.hipsPivot.add(pelvisBlock);

    const codpiece = makeMesh('pelvis_front_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, 0.26 * S, 0.16 * S, 0.032 * S, 2, L.smoothness, 0.82)), matGlaze);
    codpiece.position.set(0, -0.02 * S, 0.15 * S);
    trunk.hipsPivot.add(codpiece);

    const rearBustle = makeMesh('pelvis_rear_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S * armorBulk, 0.20 * S, 0.16 * S, 0.032 * S, 2, L.smoothness)), matRawClay);
    rearBustle.position.set(0, 0.02 * S, -0.16 * S);
    trunk.hipsPivot.add(rearBustle);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hipSkirt = makeMesh(`hip_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.30 * S, 0.024 * S, 2, L.smoothness)), matGlaze);
        hipSkirt.position.set(sgn * (0.29 * S * armorBulk), -0.03 * S, 0.01 * S);
        hipSkirt.rotation.z = sgn * 0.14;
        trunk.hipsPivot.add(hipSkirt);
    }

    const waistGeo = makeLatheProfile([[0, 0], [0.22 * S * armorBulk, 0], [0.20 * S * armorBulk, 0.14 * S], [0.24 * S * armorBulk, 0.22 * S], [0, 0.22 * S]], 16);
    const waistDrum = makeMesh('waist_column', waistGeo, matFrame);
    waistDrum.position.set(0, -0.02 * S, 0);
    trunk.lowerTorsoHost.add(waistDrum);
    waistGeo.dispose();

    const waistBelt = makeMesh('waist_clay_band', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S * armorBulk, 0.10 * S, 0.38 * S * armorBulk, 0.028 * S, 2, L.smoothness)), matRawClay);
    waistBelt.position.set(0, 0.14 * S, 0);
    trunk.lowerTorsoHost.add(waistBelt);

    // --- Upper Torso, Kiln Core & Articulated Chest Hatch ---
    const upperY = (y) => trunk.toUpperTorsoY(y);
    const chestCenterY = upperY(0.44 * S);

    const torsoInner = makeMesh('torso_inner_frame', makeRoundedBox(L.torsoW * 0.82, 0.44 * S, L.torsoD * 0.80, 0.035 * S, 2, 2.4), matFrame);
    torsoInner.position.set(0, chestCenterY, 0);
    trunk.upperTorsoHost.add(torsoInner);

    const chestCuirass = markNamedPart(makeMesh('chest_terracotta_cuirass', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, 0.42 * S, L.torsoD, 0.045 * S, 2, L.smoothness, 1.12)), matGlaze));
    chestCuirass.position.set(0, chestCenterY + 0.02 * S, 0.01 * S);
    trunk.upperTorsoHost.add(chestCuirass);

    const collarGorget = makeMesh('collar_clay_gorget', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S * armorBulk, 0.11 * S, 0.34 * S, 0.028 * S, 2, L.smoothness)), matRawClay);
    collarGorget.position.set(0, upperY(0.65 * S), -0.02 * S);
    trunk.upperTorsoHost.add(collarGorget);

    const neckGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.095 * S, 0.16 * S], [0, 0.16 * S]], 12);
    const neckCol = makeMesh('neck_column', neckGeo, matFrame);
    neckCol.position.set(0, upperY(L.torsoH - 0.03 * S), 0);
    trunk.upperTorsoHost.add(neckCol);
    neckGeo.dispose();

    const chestRecess = makeMesh('chest_kiln_recess', makeRecessedPanel(0.32 * S, 0.24 * S, 0.10 * S, 0.032 * S, 0.065 * S, 0.012 * S, { face: '+z' }), matFrame);
    chestRecess.position.set(0, chestCenterY + 0.01 * S, L.torsoD * 0.5 + 0.008 * S);
    trunk.upperTorsoHost.add(chestRecess);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, chestCenterY + 0.01 * S, L.torsoD * 0.5 - 0.01 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    }));
    const coreGeo = makeFaceted(makeRoundedBox(0.13 * S, 0.13 * S, 0.08 * S, 0.035 * S, 1, 2.0));
    const coreCrystal = makeMesh('kiln_ember_core', coreGeo, matGlow, false);
    coreCrystal.rotation.z = Math.PI * 0.25;
    corePivot.add(coreCrystal);
    const coreBezelGeo = makeLatheProfile([[0.09 * S, -0.02 * S], [0.115 * S, -0.02 * S], [0.115 * S, 0.025 * S], [0.085 * S, 0.025 * S], [0.085 * S, -0.02 * S]], 16);
    coreBezelGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('kiln_core_bezel', coreBezelGeo, matBrass));
    coreBezelGeo.dispose();

    const cockpitPivot = markNamedPart(mountPivotAtLocal('cockpit_pivot', trunk.upperTorsoHost, [0, chestCenterY - 0.11 * S, L.torsoD * 0.5 + 0.055 * S], {
        role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 72] }, defaultOpenRatio: openAmount
    }));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', { rot: [openAmount * (62 * Math.PI / 180), 0, 0] });
    const hatchDoor = makeMesh('kiln_hatch_door', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.22 * S, 0.05 * S, 0.018 * S, 2, L.smoothness)), matGlaze);
    hatchDoor.position.set(0, 0.11 * S, 0.02 * S);
    cockpitOffset.add(hatchDoor);
    const hatchClasp = makeMesh('kiln_hatch_clasp', makeRoundedBox(0.10 * S, 0.045 * S, 0.03 * S, 0.01 * S, 1, 2.4), matBrass);
    hatchClasp.position.set(0, 0.20 * S, 0.048 * S);
    cockpitOffset.add(hatchClasp);
    mountSurfaceDecal('decal_hatch_plate', hatchDoor, decalChestBand, [0.22 * S, 0.10 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // --- Backpack Kiln Furnace, Thrusters & Optional Shoulder Braziers ---
    const backPack = markNamedPart(makeMesh('backpack_kiln_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S * armorBulk, 0.42 * S, 0.24 * S, 0.04 * S, 2, L.smoothness)), matRawClay));
    backPack.position.set(0, chestCenterY + 0.02 * S, -(L.torsoD * 0.5 + 0.09 * S));
    trunk.upperTorsoHost.add(backPack);

    const backVent = makeMesh('backpack_rear_vent', makeRecessedPanel(0.30 * S, 0.16 * S, 0.07 * S, 0.024 * S, 0.04 * S, 0.008 * S, { face: '+z' }), matFrame);
    backVent.rotation.y = Math.PI;
    backVent.position.set(0, chestCenterY + 0.03 * S, -(L.torsoD * 0.5 + 0.205 * S));
    trunk.upperTorsoHost.add(backVent);

    mountSurfaceDecal('decal_back_seal', backPack, decalSeal, [0.18 * S, 0.18 * S], {
        face: '-z', shape: 'circle', offsetUV: [0, -0.09 * S], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const thrusterPivots = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${tag}_pivot`, trunk.upperTorsoHost, [sgn * 0.15 * S, chestCenterY - 0.16 * S, -(L.torsoD * 0.5 + 0.11 * S)], {
            role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const tOff = makeOffsetGroup(tPivot, `thruster_${tag}_offset`, { rot: [-0.24, 0, 0] });
        const bellGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.088 * S, -0.18 * S], [0.068 * S, -0.19 * S], [0.038 * S, -0.04 * S], [0, -0.04 * S]], 14);
        tOff.add(makeMesh(`thruster_bell_${tag}`, bellGeo, matFrame));
        bellGeo.dispose();
        const tGlowGeo = makeLatheProfile([[0, -0.05 * S], [0.052 * S, -0.16 * S], [0, -0.16 * S]], 12);
        tOff.add(makeMesh(`thruster_core_${tag}`, tGlowGeo, matGlow, false));
        tGlowGeo.dispose();
        thrusterPivots[tag] = tPivot;
    }

    if (hasShoulderBraziers) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (0.28 * S * armorBulk);
            const by = chestCenterY + 0.22 * S;
            const bz = -(L.torsoD * 0.5 + 0.10 * S);
            makeStrutBetween(`brazier_pylon_${tag}`, [sgn * 0.18 * S, chestCenterY + 0.14 * S, bz], [bx, by + 0.14 * S, bz - 0.03 * S], [0.038 * S, 0.030 * S], matFrame, { parent: trunk.upperTorsoHost });
            const bowlGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.115 * S, 0.14 * S], [0.10 * S, 0.18 * S], [0, 0.18 * S]], 14);
            const bowl = makeMesh(`brazier_pot_${tag}`, bowlGeo, matGlaze);
            bowl.position.set(bx, by + 0.09 * S, bz - 0.03 * S);
            trunk.upperTorsoHost.add(bowl);
            bowlGeo.dispose();
            const coal = makeMesh(`brazier_ember_${tag}`, makeFaceted(makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.03 * S, 1, 2.0)), matGlow, false);
            coal.position.set(bx, by + 0.27 * S, bz - 0.03 * S);
            trunk.upperTorsoHost.add(coal);
            const cap = makeMesh(`brazier_rim_${tag}`, makeRoundedBox(0.24 * S, 0.035 * S, 0.24 * S, 0.012 * S, 1, 2.4), matBrass);
            cap.position.set(bx, by + 0.24 * S, bz - 0.03 * S);
            trunk.upperTorsoHost.add(cap);
        }
    }

    // --- Head Assembly (Helmet Shell + Conformal Visor + Asymmetric Crest) ---
    const headCenterY = L.headH * 0.46;
    const headCore = makeMesh('head_inner_core', makeRoundedBox(L.headH * 0.64, L.headH * 0.68, L.headH * 0.64, 0.10 * S, 2, 2.4), matFrame);
    headCore.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headCore);

    const helmCfg = {
        style: 'combat_helm',
        expand: 0.030 * S,
        crownExpand: 0.044 * S,
        sideExpand: 0.036 * S,
        backExpand: 0.040 * S,
        wallThick: 0.026 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 30,
        faceBotElevDeg: -20,
        chinGuard: false,
        browPeak: 0.032 * S,
        browOverhang: 0.028 * S,
        crownRidge: 0.034 * S
    };
    const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
    const helmMesh = markNamedPart(makeMesh('head_terracotta_helm', helmGeo, matGlaze));
    helmMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(helmMesh);

    const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' });
    const visorMesh = markNamedPart(makeMesh('head_rune_visor', visorGeo, matVisor, false));
    visorMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(visorMesh);

    const chinPlate = makeMesh('head_chin_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.11 * S, 0.16 * S, 0.024 * S, 2, L.smoothness)), matRawClay);
    chinPlate.position.set(0, headCenterY - L.headH * 0.34, L.headH * 0.32);
    trunk.headPivot.add(chinPlate);

    const crestMesh = makeMesh('head_crown_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.14 * S, 0.34 * S, 0.018 * S, 2, L.smoothness)), matBrass);
    crestMesh.position.set(0, headCenterY + L.headH * 0.50, 0.02 * S);
    trunk.headPivot.add(crestMesh);

    const templeFin = makeMesh('head_left_sensor_fin', bakeConvexEdgeHighlight(makeRoundedBox(0.035 * S, 0.24 * S, 0.075 * S, 0.01 * S, 1, 2.5)), matBrass);
    templeFin.position.set(L.headH * 0.44, headCenterY + L.headH * 0.20, -0.02 * S);
    templeFin.rotation.z = -0.14;
    trunk.headPivot.add(templeFin);

    // --- Articulated Pauldrons (Hero Asymmetry, Clear of Head) ---
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${tag}_pivot`, trunk.upperTorsoHost, [
            sgn * (L.shoulderX + 0.02 * S),
            upperY(L.shoulderY + 0.06 * S),
            0
        ], {
            role: 'pauldron_hinge',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-8, 38] } : { z: [-38, 8] }
        }));
        const pShell = makeMesh(`pauldron_shell_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, 0.24 * S, 0.34 * S * armorBulk, 0.042 * S, 2, L.smoothness)), matGlaze);
        pShell.position.set(sgn * 0.09 * S, 0.03 * S, 0);
        pShell.rotation.z = -sgn * 0.22;
        pPivot.add(pShell);

        const pTrim = makeMesh(`pauldron_trim_${tag}`, makeRoundedBox(0.26 * S * armorBulk, 0.055 * S, 0.36 * S * armorBulk, 0.016 * S, 1, 2.4), matBrass);
        pTrim.position.set(sgn * 0.11 * S, -0.08 * S, 0);
        pTrim.rotation.z = -sgn * 0.22;
        pPivot.add(pTrim);

        if (sgn > 0) {
            const shieldPlate = makeMesh('pauldron_l_kiln_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.28 * S, 0.26 * S, 0.018 * S, 2, L.smoothness)), matRawClay);
            shieldPlate.position.set(0.22 * S * armorBulk, 0.01 * S, 0);
            shieldPlate.rotation.z = -0.16;
            pPivot.add(shieldPlate);
            mountSurfaceDecal('decal_pauldron_seal', shieldPlate, decalSeal, [0.18 * S, 0.18 * S], {
                face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        } else {
            const rangeMast = makeMesh('pauldron_r_rune_vane', makeRoundedBox(0.045 * S, 0.18 * S, 0.12 * S, 0.012 * S, 1, 2.5), matFrame);
            rangeMast.position.set(-0.11 * S, 0.19 * S, -0.02 * S);
            pPivot.add(rangeMast);
        }
    }

    // --- Arms (Hybrid Skinned Limbs + Gauntlets + Mitten Hands + Sockets) ---
    const armData = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = makeSkinnedLimb(`arm_${tag}`, matFrame, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: L.rArmTop,
            rJoint: L.rArmJoint,
            rEnd: L.rArmEnd,
            radialSeg: 12,
            origin: [sgn * L.shoulderX, upperY(L.shoulderY), 0],
            restAngleZDeg: sgn * 14,
            lowerBendXDeg: -16,
            upperBoneName: `arm_${tag}_pivot`,
            lowerBoneName: `forearm_${tag}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepArmor = makeMesh(`upper_arm_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.upperArmLen * 0.62, 0.18 * S, 0.03 * S, 2, L.smoothness)), matRawClay);
        bicepArmor.position.set(0, -L.upperArmLen * 0.50, 0);
        arm.upperAttachFrame.add(bicepArmor);

        const elbowDrumGeo = makeLatheProfile([[0, -0.075 * S], [0.088 * S, -0.075 * S], [0.088 * S, 0.075 * S], [0, 0.075 * S]], 12);
        elbowDrumGeo.rotateZ(Math.PI * 0.5);
        const elbowDrum = makeMesh(`elbow_drum_${tag}`, elbowDrumGeo, matBrass);
        elbowDrum.position.set(0, -L.upperArmLen, 0);
        arm.upperAttachFrame.add(elbowDrum);
        elbowDrumGeo.dispose();

        const cuffGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.90,
            clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.010 * S
        }), 0.10);
        arm.lowerAttachFrame.add(makeMesh(`forearm_gauntlet_${tag}`, cuffGeo, matGlaze));

        const gauntletCrest = makeMesh(`gauntlet_shield_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, L.lowerArmLen * 0.60, 0.15 * S, 0.016 * S, 2, L.smoothness)), matBrass);
        gauntletCrest.position.set(sgn * 0.095 * S, -L.lowerArmLen * 0.52, 0.01 * S);
        arm.lowerAttachFrame.add(gauntletCrest);

        const handPivot = trunk.attachHandPivot(tag, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(tag, handPivot ?? arm.lowerAttachFrame, matFrame, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S * 1.15,
            isWristPivot: Boolean(handPivot)
        });
        armData[tag] = { arm, mitten };
    }

    // --- Legs (Hybrid Skinned Limbs + Knee Pistons + Wide Dual-Toe Stabilizer Feet) ---
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leg = makeSkinnedLimb(`leg_${tag}`, matFrame, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: L.rLegTop,
            rJoint: L.rLegJoint,
            rEnd: L.rLegEnd,
            radialSeg: 14,
            isLeg: true,
            profile: 'anatomical_leg',
            origin: [sgn * L.hipHalfX, 0, 0],
            restAngleZDeg: 0,
            lowerBendXDeg: 0,
            upperBoneName: `leg_${tag}_pivot`,
            lowerBoneName: `shin_${tag}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighArmor = makeMesh(`thigh_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, L.upperLegLen * 0.70, 0.26 * S, 0.036 * S, 2, L.smoothness)), matGlaze);
        thighArmor.position.set(sgn * 0.01 * S, -L.upperLegLen * 0.48, 0.01 * S);
        leg.upperAttachFrame.add(thighArmor);

        const kneeGuard = makeMesh(`knee_shield_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, 0.14 * S, 0.032 * S, 2, L.smoothness)), matRawClay);
        kneeGuard.position.set(0, -0.02 * S, 0.11 * S);
        leg.lowerAttachFrame.add(kneeGuard);

        const shinCuffGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88,
            clearance: 0.020 * S, flareTop: 0.012 * S, flareBot: 0.022 * S
        }), 0.10);
        leg.lowerAttachFrame.add(makeMesh(`shin_greave_${tag}`, shinCuffGeo, matGlaze));

        const shinPlate = makeMesh(`shin_front_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.lowerLegLen * 0.56, 0.08 * S, 0.022 * S, 2, L.smoothness)), matBrass);
        shinPlate.position.set(0, -L.lowerLegLen * 0.50, 0.11 * S);
        leg.lowerAttachFrame.add(shinPlate);

        buildTelescopingPiston(
            `knee_piston_${tag}`,
            leg.upperAttachFrame,
            [0, -L.upperLegLen * 0.52, -L.rLegTop * 1.05],
            leg.lowerAttachFrame,
            [0, -L.lowerLegLen * 0.36, -L.rLegJoint * 1.12],
            [0.036 * S, 0.020 * S],
            { cylinder: matFrame, rod: matBrass }
        );

        const footPivot = trunk.attachFootPivot(tag, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot ?? leg.lowerAttachFrame;
        const footBaseY = footPivot ? 0 : -L.lowerLegLen;

        const footChassis = makeMesh(`foot_chassis_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.09 * S, 0.28 * S, 0.024 * S, 2, L.smoothness)), matFrame);
        footChassis.position.set(0, footBaseY - 0.035 * S, 0.02 * S);
        footHost.add(footChassis);

        const solePad = makeMesh(`foot_sole_${tag}`, makeRoundedBox(0.28 * S, 0.05 * S, 0.36 * S, 0.015 * S, 1, 2.4), matRawClay);
        solePad.position.set(0, footBaseY - 0.095 * S, 0.04 * S);
        footHost.add(solePad);

        for (const toeSgn of [-1, 1]) {
            const toe = makeMesh(`foot_toe_${tag}_${toeSgn > 0 ? 'in' : 'out'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.075 * S, 0.17 * S, 0.02 * S, 2, L.smoothness)), matGlaze);
            toe.position.set(toeSgn * 0.072 * S, footBaseY - 0.078 * S, 0.19 * S);
            footHost.add(toe);
        }

        const heelSpur = makeMesh(`foot_heel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.075 * S, 0.14 * S, 0.02 * S, 2, L.smoothness)), matGlaze);
        heelSpur.position.set(0, footBaseY - 0.078 * S, -0.14 * S);
        footHost.add(heelSpur);
    }

    // --- Standard Bipedal Mech Sockets ---
    if (armData.r?.mitten) {
        addSocket('hand_r', armData.r.mitten.host, armData.r.mitten.gripLocalPos, armData.r.arm.handSocketForwardRot, {
            accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
            tagRotOffsets: { weapon_ranged: [-Math.PI * 0.5, 0, 0] }
        });
    }
    if (armData.l?.mitten) {
        addSocket('hand_l', armData.l.mitten.host, armData.l.mitten.gripLocalPos, armData.l.arm.handSocketForwardRot, {
            accepts: ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: { shield: [-Math.PI * 0.5, 0, 0] }
        });
    }
    addSocket('head_top', trunk.headPivot, [0, L.headH * 1.02, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.44, headRz: L.headH * 0.44 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, chestCenterY + 0.02 * S, -(L.torsoD * 0.5 + 0.22 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: armorBulk, pauldronsTier: 3, shoulderHalfW: L.shoulderX, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderX + 0.10 * S), upperY(L.shoulderY + 0.24 * S), 0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx_l', thrusterPivots.l, [0, -0.20 * S, -0.04 * S], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', thrusterPivots.r, [0, -0.20 * S, -0.04 * S], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    // --- Analytical Physics Colliders ---
    addAutoCollider(trunk.hipsPivot, { name: 'col_mech_body', type: 'capsule', parentNode: trunk.hipsPivot, layer: 'character' });
    addAutoCollider(trunk.upperTorsoHost, { name: 'col_mech_torso', type: 'box', parentNode: trunk.upperTorsoHost, layer: 'character' });
    addAutoCollider(trunk.headPivot, { name: 'col_mech_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}