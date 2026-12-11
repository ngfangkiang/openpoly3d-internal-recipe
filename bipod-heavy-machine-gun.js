// Asset: bipod_heavy_machine_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'bipod_heavy_machine_gun',
    name: 'Bipod Heavy Machine Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed', 'bipod_support', 'recoil_slide'],
    sceneTags: ['weapon', 'firearm', 'machine_gun', 'hmg', 'bipod', 'heavy', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'gunmetal_spec', 'desert_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.06 },
        ammoFeed: { type: 'select', group: 'structure', default: 'box_belt', options: ['box_belt', 'drum_mag', 'dual_drum'] },
        bipodDeployed: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Field Support HMG',
            values: { finish: 'tactical_olive', accentColor: '', barrelLength: 0.48, ammoFeed: 'box_belt', bipodDeployed: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Assault Drum SAW',
            values: { finish: 'gunmetal_spec', accentColor: '', barrelLength: 0.36, ammoFeed: 'drum_mag', bipodDeployed: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Heavy Siege Suppressor',
            values: { finish: 'tactical_olive', accentColor: '#FF9E2C', barrelLength: 0.62, ammoFeed: 'dual_drum', bipodDeployed: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Overwatch',
            values: { finish: 'gunmetal_spec', accentColor: '#00E5FF', barrelLength: 0.54, ammoFeed: 'box_belt', bipodDeployed: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Twin-Drum',
            values: { finish: 'desert_sand', accentColor: '#FF9E2C', barrelLength: 0.42, ammoFeed: 'dual_drum', bipodDeployed: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_ammo_crate', 'heavy_combat_helmet', 'armored_sandbag_barricade', 'tactical_trooper_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tactical_olive', 'gunmetal_spec', 'desert_sand'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.36, 0.62, 0.48);
    const ammoFeed = pick(options.ammoFeed, ['box_belt', 'drum_mag', 'dual_drum'], 'box_belt');
    const bipodDeployed = options.bipodDeployed !== undefined ? Boolean(options.bipodDeployed) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barrelLength, ammoFeed, bipodDeployed, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'scifi_trooper' });

    const PALETTES = {
        tactical_olive: { primary: '#495647', barrel: '#7C8794', dark: '#2E343C', grip: '#242930', ammo: '#55684A', brass: '#D4A24C', glow: '#00E5FF' },
        gunmetal_spec: { primary: '#434B56', barrel: '#9BA6B4', dark: '#262B33', grip: '#1F2329', ammo: '#3B424D', brass: '#D4A24C', glow: '#38BDF8' },
        desert_sand: { primary: '#B39B78', barrel: '#6E7782', dark: '#393530', grip: '#2E2A26', ammo: '#8D7758', brass: '#D9A74A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const recStartZ = -0.06 * S;
    const recLen = 0.34 * S;
    const recEndZ = recStartZ + recLen;
    const recW = 0.104 * S;
    const recH = 0.128 * S;
    const recCenterY = 0.126 * S;
    const barrelY = recCenterY + 0.016 * S;
    const shroudLen = barrelLength * 0.56 * S;
    const shroudEndZ = recEndZ + shroudLen;
    const barrelLenTotal = barrelLength * S;
    const brakeLen = 0.088 * S;
    const barrelTipZ = recEndZ + barrelLenTotal;
    const muzzleZ = barrelTipZ + brakeLen;

    const L = strictLayout({
        S,
        recStartZ,
        recLen,
        recEndZ,
        recMidZ: recStartZ + recLen * 0.5,
        recW,
        recH,
        recCenterY,
        recTopY: recCenterY + recH * 0.5,
        recBotY: recCenterY - recH * 0.5,
        barrelY,
        rBarrel: 0.022 * S,
        rGasTube: 0.013 * S,
        shroudLen,
        shroudEndZ,
        shroudMidZ: recEndZ + shroudLen * 0.5,
        barrelLenTotal,
        brakeLen,
        barrelTipZ,
        muzzleZ,
        bipodZ: shroudEndZ - 0.024 * S,
        bipodLegLen: 0.255 * S,
        rLegUpper: 0.015 * S,
        rLegLower: 0.011 * S,
        recoilStroke: 0.062 * S,
        rDrum: 0.072 * S,
        rRivet: 0.0075 * S
    });

    const matPrimary = makeMat('mat_hmg_receiver', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matBarrel = makeMat('mat_hmg_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDark = makeMat('mat_hmg_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGrip = makeMat('mat_hmg_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matAmmo = makeMat('mat_hmg_ammo', 'cloth_accent', {
        color: pal.ammo, roughness: 0.68, metalness: 0.08, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_hmg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_hmg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_hmg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hmg_receiver) matByName.mat_hmg_receiver.color.set(p.primary);
        if (matByName.mat_hmg_barrel) matByName.mat_hmg_barrel.color.set(p.barrel);
        if (matByName.mat_hmg_dark) matByName.mat_hmg_dark.color.set(p.dark);
        if (matByName.mat_hmg_grip) matByName.mat_hmg_grip.color.set(p.grip);
        if (matByName.mat_hmg_ammo) matByName.mat_hmg_ammo.color.set(p.ammo);
        if (matByName.mat_hmg_brass) matByName.mat_hmg_brass.color.set(p.brass);
        if (matByName.mat_hmg_glow) {
            matByName.mat_hmg_glow.color.set(g);
            setDayEmissive(matByName.mat_hmg_glow, g, 0.35);
            setNightEmissive(matByName.mat_hmg_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip & Trigger Group (centered strictly at [0, 0, 0])
    const gripProfile = [
        [-0.032 * S, -0.072 * S],
        [0.026 * S, -0.072 * S],
        [0.034 * S, 0.015 * S],
        [0.028 * S, 0.078 * S],
        [-0.026 * S, 0.078 * S],
        [-0.042 * S, -0.012 * S]
    ];
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gripProfile, 0.046 * S, 0.009 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.08);
    const gripMesh = markNamedPart(makeMesh('hmg_pistol_grip', gripGeo, matGrip));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.072 * S, 0.007 * S, 2, 2.5));
    const gripCap = makeMesh('hmg_grip_baseplate', gripCapGeo, matDark);
    gripCap.position.set(0, -0.076 * S, -0.003 * S);
    animGroup.add(gripCap);
    gripCapGeo.dispose();

    const trigGuardPts = [
        [0.024 * S, 0.068 * S], [0.098 * S, 0.068 * S], [0.106 * S, 0.056 * S],
        [0.088 * S, 0.004 * S], [0.022 * S, 0.004 * S], [0.022 * S, 0.018 * S],
        [0.076 * S, 0.018 * S], [0.088 * S, 0.056 * S], [0.024 * S, 0.056 * S]
    ];
    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trigGuardPts, 0.024 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.12);
    const trigGuard = makeMesh('hmg_trigger_guard', trigGuardGeo, matDark);
    animGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.058 * S, 0.064 * S], [0.070 * S, 0.064 * S], [0.058 * S, 0.026 * S], [0.048 * S, 0.030 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const triggerMesh = makeMesh('hmg_trigger', triggerGeo, matBarrel);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    // 2. Heavy Club-Foot Buttstock (strictly z < 0)
    const stockPts = [
        [-0.048 * S, L.recCenterY + 0.046 * S],
        [-0.048 * S, L.recCenterY - 0.036 * S],
        [-0.145 * S, L.recCenterY - 0.048 * S],
        [-0.278 * S, L.recCenterY - 0.092 * S],
        [-0.296 * S, L.recCenterY - 0.082 * S],
        [-0.296 * S, L.recCenterY + 0.038 * S],
        [-0.155 * S, L.recCenterY + 0.044 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, 0.068 * S, 0.011 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.10);
    const stockMesh = markNamedPart(makeMesh('hmg_buttstock', stockGeo, matPrimary));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const cheekPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.034 * S, 0.145 * S, 0.011 * S, 2, 2.4));
    const cheekPad = makeMesh('hmg_cheek_rest', cheekPadGeo, matGrip);
    cheekPad.position.set(0, L.recCenterY + 0.048 * S, -0.195 * S);
    animGroup.add(cheekPad);
    cheekPadGeo.dispose();

    const buttPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.136 * S, 0.028 * S, 0.010 * S, 2, 2.4));
    const buttPad = makeMesh('hmg_recoil_pad', buttPadGeo, matGrip);
    buttPad.position.set(0, L.recCenterY - 0.026 * S, -0.304 * S);
    animGroup.add(buttPad);
    buttPadGeo.dispose();

    const shoulderPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.016 * S, 0.084 * S, 0.005 * S, 2, 2.5));
    const shoulderPlate = makeMesh('hmg_shoulder_rest', shoulderPlateGeo, matDark);
    shoulderPlate.position.set(0, L.recCenterY + 0.050 * S, -0.278 * S);
    animGroup.add(shoulderPlate);
    shoulderPlateGeo.dispose();

    // 3. Heavy Receiver, Top Feed Cover & Recessed Side Pockets
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recLen, 0.016 * S, 2, 2.55), 0.12);
    const recMesh = markNamedPart(makeMesh('hmg_receiver', recGeo, matPrimary));
    recMesh.position.set(0, L.recCenterY, L.recMidZ);
    animGroup.add(recMesh);
    recGeo.dispose();

    const lowerRecGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.84, 0.044 * S, L.recLen * 0.72, 0.010 * S, 2, 2.5));
    const lowerRec = makeMesh('hmg_lower_housing', lowerRecGeo, matDark);
    lowerRec.position.set(0, L.recBotY - 0.008 * S, L.recMidZ - 0.02 * S);
    animGroup.add(lowerRec);
    lowerRecGeo.dispose();

    const feedCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.88, 0.036 * S, L.recLen * 0.86, 0.010 * S, 2, 2.5));
    const feedCover = markNamedPart(makeMesh('hmg_feed_cover', feedCoverGeo, matDark));
    feedCover.position.set(0, L.recTopY + 0.010 * S, L.recMidZ - 0.01 * S);
    animGroup.add(feedCover);
    feedCoverGeo.dispose();

    // Right-side (-X) ejection port recess & Left-side (+X) lightening recess
    const ejectRecessGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.020 * S, 0.056 * S, 0.145 * S, 0.012 * S, 0.009 * S, 0.003 * S, { upAxis: '-x' }));
    const ejectRecess = makeMesh('hmg_ejection_port', ejectRecessGeo, matDark);
    ejectRecess.position.set(-(L.recW * 0.5 + 0.006 * S), L.recCenterY + 0.010 * S, L.recMidZ + 0.028 * S);
    animGroup.add(ejectRecess);
    ejectRecessGeo.dispose();

    // Top Picatinny Rail Spine + Chunky Lugs
    const railSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, L.recLen * 0.74, 0.004 * S, 2, 2.6));
    const railSpine = makeMesh('hmg_top_rail', railSpineGeo, matDark);
    railSpine.position.set(0, L.recTopY + 0.028 * S, L.recMidZ - 0.014 * S);
    animGroup.add(railSpine);
    railSpineGeo.dispose();

    const lugGeo = makeRoundedBox(0.040 * S, 0.010 * S, 0.018 * S, 0.003 * S, 2, 2.6);
    for (let i = 0; i < 6; i++) {
        const lug = makeMesh(`hmg_rail_lug_${i}`, lugGeo, matBarrel);
        lug.position.set(0, L.recTopY + 0.034 * S, L.recStartZ + (0.048 + i * 0.038) * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Chunky Oversized Receiver Rivets (Left & Right)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [iz, zOff] of [0.025, 0.115, 0.205, 0.295].entries()) {
            const riv = makeMesh(`hmg_rec_rivet_${sx > 0 ? 'l' : 'r'}_${iz}`, rivetGeo, matBarrel);
            riv.position.set(sx * (L.recW * 0.5 + 0.002 * S), L.recCenterY - 0.038 * S, L.recStartZ + zOff * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 4. Recoil Slide Pivot (prismatic_slide strictly backward -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [-(L.recW * 0.5 + 0.012 * S), L.recCenterY + 0.012 * S, L.recMidZ + 0.045 * S], {
        role: 'recoil_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] },
        slideAxis: [0, 0, 1]
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const boltCarrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.030 * S, 0.088 * S, 0.004 * S, 2, 2.6));
    const boltCarrier = makeMesh('hmg_bolt_carrier', boltCarrierGeo, matBarrel);
    boltCarrier.position.set(0.004 * S, 0, 0);
    recoilOffset.add(boltCarrier);
    boltCarrierGeo.dispose();

    const chargeStemGeo = makeRoundedBox(0.042 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.5);
    const chargeStem = makeMesh('hmg_charging_stem', chargeStemGeo, matDark);
    chargeStem.position.set(-0.020 * S, 0, 0.014 * S);
    recoilOffset.add(chargeStem);
    chargeStemGeo.dispose();

    const chargeKnobGeo = makeLatheProfile([
        [0, -0.020 * S], [0.012 * S, -0.020 * S], [0.015 * S, -0.012 * S],
        [0.015 * S, 0.012 * S], [0.012 * S, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const chargeKnob = makeMesh('hmg_charging_knob', chargeKnobGeo, matGrip);
    chargeKnob.position.set(-0.042 * S, 0, 0.014 * S);
    recoilOffset.add(chargeKnob);
    chargeKnobGeo.dispose();

    // 5. Asymmetric Top-Right Heavy Carrying Handle (Hero Asymmetry)
    const carryArmA = makeStrutBetween('hmg_carry_strut_rear',
        [-0.036 * S, L.recTopY + 0.004 * S, L.recEndZ - 0.078 * S],
        [-0.086 * S, L.recTopY + 0.076 * S, L.recEndZ - 0.062 * S],
        0.0085 * S, matDark, { embed: 0.012 * S, parent: animGroup }
    );
    markNamedPart(carryArmA);
    makeStrutBetween('hmg_carry_strut_front',
        [-0.036 * S, L.recTopY + 0.004 * S, L.recEndZ - 0.014 * S],
        [-0.086 * S, L.recTopY + 0.076 * S, L.recEndZ + 0.036 * S],
        0.0085 * S, matDark, { embed: 0.012 * S, parent: animGroup }
    );
    const carryGripGeo = makeLatheProfile([
        [0, -0.056 * S], [0.014 * S, -0.056 * S], [0.019 * S, -0.042 * S],
        [0.017 * S, -0.014 * S], [0.019 * S, 0.014 * S], [0.019 * S, 0.042 * S],
        [0.014 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const carryGrip = markNamedPart(makeMesh('hmg_carry_handle_grip', carryGripGeo, matGrip));
    carryGrip.rotation.x = Math.PI * 0.5;
    carryGrip.position.set(-0.086 * S, L.recTopY + 0.076 * S, L.recEndZ - 0.013 * S);
    animGroup.add(carryGrip);
    carryGripGeo.dispose();

    // 6. Heavy Tactical Reflex Optic (well above bore axis)
    const opticBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.118 * S, 0.006 * S, 2, 2.5));
    const opticBase = markNamedPart(makeMesh('hmg_optic_mount', opticBaseGeo, matDark));
    opticBase.position.set(0, L.recTopY + 0.048 * S, L.recMidZ - 0.024 * S);
    animGroup.add(opticBase);
    opticBaseGeo.dispose();

    const opticHoodGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.062 * S, 0.054 * S, 0.098 * S, 0.011 * S, 0.040 * S, 0.005 * S, { upAxis: '+z' }));
    const opticHood = makeMesh('hmg_optic_hood', opticHoodGeo, matPrimary);
    opticHood.position.set(0, L.recTopY + 0.082 * S, L.recMidZ - 0.024 * S);
    animGroup.add(opticHood);
    opticHoodGeo.dispose();

    const opticLensGeo = makeRoundedBox(0.040 * S, 0.032 * S, 0.006 * S, 0.002 * S, 2, 2.4);
    const opticLens = makeMesh('hmg_optic_lens', opticLensGeo, matGlass, false);
    opticLens.position.set(0, L.recTopY + 0.082 * S, L.recMidZ + 0.006 * S);
    animGroup.add(opticLens);
    opticLensGeo.dispose();

    const reticleGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const reticle = makeMesh('hmg_optic_reticle', reticleGeo, matGlow, false);
    reticle.position.set(0, L.recTopY + 0.082 * S, L.recMidZ - 0.018 * S);
    animGroup.add(reticle);
    reticleGeo.dispose();

    // 7. Side Tactical Stencil Decal on Left (+X) Unobstructed Receiver Face
    const decalMat = makeCanvasDecal('mat_hmg_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('HMG-50', 28, 78, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 100, w - 56, 14);
        ctx2d.fillStyle = '#C8D2DC';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('12.7MM HEAVY', 28, 152, w - 56);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('hmg_receiver_stencil', recMesh, decalMat, [0.165 * S, 0.062 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.015 * S, 0.008 * S], parent: animGroup
    });

    // 8. Heavy Ventilated Cooling Jacket, Fluted Barrel, Gas Tube & Muzzle Brake (+Z)
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.098 * S, L.shroudLen, 0.016 * S, 2, 2.55), 0.14);
    const shroudMesh = markNamedPart(makeMesh('hmg_barrel_shroud', shroudGeo, matPrimary));
    shroudMesh.position.set(0, L.barrelY - 0.012 * S, L.shroudMidZ);
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    const ventCount = Math.max(2, Math.round(L.shroudLen / (0.072 * S)));
    const ventW = (L.shroudLen - 0.056 * S) / ventCount;
    const ventGeoX = bakeConvexEdgeHighlight(makeRecessedPanel(0.016 * S, 0.036 * S, ventW * 0.72, 0.007 * S, 0.008 * S, 0.002 * S, { upAxis: '+x' }));
    const ventGeoNegX = bakeConvexEdgeHighlight(makeRecessedPanel(0.016 * S, 0.036 * S, ventW * 0.72, 0.007 * S, 0.008 * S, 0.002 * S, { upAxis: '-x' }));
    for (let i = 0; i < ventCount; i++) {
        const vz = L.recEndZ + 0.028 * S + (i + 0.5) * ventW;
        const vL = makeMesh(`hmg_vent_l_${i}`, ventGeoX, matDark);
        vL.position.set(0.046 * S + 0.004 * S, L.barrelY + 0.006 * S, vz);
        animGroup.add(vL);
        const vR = makeMesh(`hmg_vent_r_${i}`, ventGeoNegX, matDark);
        vR.position.set(-(0.046 * S + 0.004 * S), L.barrelY + 0.006 * S, vz);
        animGroup.add(vR);
    }
    ventGeoX.dispose();
    ventGeoNegX.dispose();

    // Heavy Barrel (Lathe along +Y rotated +90 deg X -> +Z)
    const bLen = L.barrelLenTotal + 0.03 * S;
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.48, 0],
        [L.rBarrel * 1.48, bLen * 0.14],
        [L.rBarrel * 1.24, bLen * 0.18],
        [L.rBarrel * 1.24, bLen * 0.58],
        [L.rBarrel * 1.05, bLen * 0.62],
        [L.rBarrel * 1.05, bLen * 0.94],
        [L.rBarrel * 1.18, bLen * 0.96],
        [L.rBarrel * 1.18, bLen],
        [0, bLen]
    ], 16), 0.14);
    const barrelMesh = markNamedPart(makeMesh('hmg_heavy_barrel', barrelGeo, matBarrel));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.recEndZ - 0.03 * S);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // Underslung Gas Piston Tube & Forward Gas Block
    const gasLen = L.shroudLen + 0.055 * S;
    const gasGeo = makeLatheProfile([
        [0, 0], [L.rGasTube, 0], [L.rGasTube, gasLen], [0, gasLen]
    ], 12);
    const gasTube = makeMesh('hmg_gas_tube', gasGeo, matDark);
    gasTube.rotation.x = Math.PI * 0.5;
    gasTube.position.set(0, L.barrelY - 0.044 * S, L.recEndZ - 0.01 * S);
    animGroup.add(gasTube);
    gasGeo.dispose();

    const gasBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.092 * S, 0.054 * S, 0.010 * S, 2, 2.5));
    const gasBlock = markNamedPart(makeMesh('hmg_gas_block', gasBlockGeo, matDark));
    gasBlock.position.set(0, L.barrelY - 0.022 * S, L.shroudEndZ + 0.018 * S);
    animGroup.add(gasBlock);
    gasBlockGeo.dispose();

    // Front Sight Hood (strictly above barrel and behind muzzleZ)
    const frontSightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.042 * S, 0.030 * S, 0.006 * S, 2, 2.5));
    const frontSight = makeMesh('hmg_front_sight', frontSightGeo, matDark);
    frontSight.position.set(0, L.barrelY + 0.040 * S, L.shroudEndZ + 0.018 * S);
    animGroup.add(frontSight);
    frontSightGeo.dispose();

    // Chunky Multi-Baffle Heavy Muzzle Brake (ends strictly at muzzleZ)
    const brakePts = [
        [0, -0.028 * S], [L.brakeLen, -0.028 * S],
        [L.brakeLen, 0.028 * S], [0, 0.028 * S]
    ];
    const brakeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(brakePts, 0.064 * S, 0.007 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.16);
    const brakeMesh = markNamedPart(makeMesh('hmg_muzzle_brake', brakeGeo, matDark));
    brakeMesh.position.set(0, L.barrelY, L.barrelTipZ);
    animGroup.add(brakeMesh);
    brakeGeo.dispose();

    const baffleGeo = makeRoundedBox(0.070 * S, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.5);
    for (const [ib, bz] of [0.024, 0.058].entries()) {
        const baf = makeMesh(`hmg_brake_baffle_${ib}`, baffleGeo, matBarrel);
        baf.position.set(0, L.barrelY, L.barrelTipZ + bz * S);
        animGroup.add(baf);
    }
    baffleGeo.dispose();

    // 9. Tactical Laser Core Module under core_pivot (role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-(0.046 * S + 0.018 * S), L.barrelY - 0.012 * S, L.shroudMidZ + 0.02 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const laserBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.036 * S, 0.092 * S, 0.007 * S, 2, 2.5));
    corePivot.add(makeMesh('hmg_laser_module', laserBodyGeo, matDark));
    laserBodyGeo.dispose();

    const laserLensGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const laserLens = makeMesh('hmg_laser_emitter', laserLensGeo, matGlow, false);
    laserLens.rotation.x = Math.PI * 0.5;
    laserLens.position.set(0, 0, 0.044 * S);
    corePivot.add(laserLens);
    laserLensGeo.dispose();

    // 10. Structure Knob: Ammo Feed System (box_belt | drum_mag | dual_drum)
    if (ammoFeed === 'box_belt') {
        const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.148 * S, 0.158 * S, 0.014 * S, 2, 2.45), 0.10);
        const ammoBox = markNamedPart(makeMesh('hmg_ammo_box', boxGeo, matAmmo));
        ammoBox.position.set(0.048 * S, L.recBotY - 0.068 * S, L.recMidZ + 0.056 * S);
        animGroup.add(ammoBox);
        boxGeo.dispose();

        const ribGeo = makeRoundedBox(0.126 * S, 0.014 * S, 0.164 * S, 0.004 * S, 2, 2.5);
        for (const [ir, ry] of [-0.038, 0.036].entries()) {
            const rib = makeMesh(`hmg_ammo_box_rib_${ir}`, ribGeo, matDark);
            rib.position.set(0.048 * S, L.recBotY - 0.068 * S + ry * S, L.recMidZ + 0.056 * S);
            animGroup.add(rib);
        }
        ribGeo.dispose();

        // Curved Linked Brass Cartridge Belt feeding into Left (+X) Receiver
        const shellGeo = makeLatheProfile([
            [0, -0.028 * S], [0.0085 * S, -0.028 * S], [0.0085 * S, 0.010 * S],
            [0.0055 * S, 0.022 * S], [0, 0.032 * S]
        ], 10);
        const linkGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.016 * S, 0.003 * S, 2, 2.5);
        for (let i = 0; i < 6; i++) {
            const t = i / 5;
            const bx = (0.098 - t * 0.044) * S + Math.sin(t * Math.PI) * 0.018 * S;
            const by = (L.recBotY - 0.012 + t * 0.096) * S;
            const bz = L.recMidZ + (0.052 + (t - 0.5) * 0.014) * S;
            const shell = makeMesh(`hmg_belt_round_${i}`, shellGeo, matBrass);
            shell.rotation.x = Math.PI * 0.5;
            shell.position.set(bx, by, bz);
            animGroup.add(shell);

            const link = makeMesh(`hmg_belt_link_${i}`, linkGeo, matDark);
            link.position.set(bx, by, bz - 0.004 * S);
            animGroup.add(link);
        }
        shellGeo.dispose();
        linkGeo.dispose();
    } else if (ammoFeed === 'drum_mag') {
        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.052 * S], [L.rDrum * 0.92, -0.052 * S], [L.rDrum, -0.042 * S],
            [L.rDrum, 0.042 * S], [L.rDrum * 0.92, 0.052 * S], [0, 0.052 * S]
        ], 18), 0.12);
        const drum = markNamedPart(makeMesh('hmg_drum_mag', drumGeo, matAmmo));
        drum.rotation.x = Math.PI * 0.5;
        drum.position.set(0, L.recBotY - 0.068 * S, L.recMidZ + 0.068 * S);
        animGroup.add(drum);
        drumGeo.dispose();

        const neckGeo = makeRoundedBox(0.056 * S, 0.054 * S, 0.072 * S, 0.008 * S, 2, 2.5);
        const neck = makeMesh('hmg_drum_neck', neckGeo, matDark);
        neck.position.set(0, L.recBotY - 0.018 * S, L.recMidZ + 0.068 * S);
        animGroup.add(neck);
        neckGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.026 * S, 0.016 * S], [0, 0.016 * S]
        ], 12);
        const cap = makeMesh('hmg_drum_hub', capGeo, matBrass);
        cap.rotation.x = Math.PI * 0.5;
        cap.position.set(0, L.recBotY - 0.068 * S, L.recMidZ + 0.118 * S);
        animGroup.add(cap);
        capGeo.dispose();
    } else {
        const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.088 * S, 0.084 * S, 0.009 * S, 2, 2.5));
        const tower = markNamedPart(makeMesh('hmg_dual_drum_tower', towerGeo, matDark));
        tower.position.set(0, L.recBotY - 0.034 * S, L.recMidZ + 0.064 * S);
        animGroup.add(tower);
        towerGeo.dispose();

        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.044 * S], [L.rDrum * 0.88, -0.044 * S], [L.rDrum * 0.94, -0.036 * S],
            [L.rDrum * 0.94, 0.036 * S], [L.rDrum * 0.88, 0.044 * S], [0, 0.044 * S]
        ], 16), 0.12);
        const hubGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0, 0.014 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const dMesh = markNamedPart(makeMesh(`hmg_saddle_drum_${tag}`, drumGeo, matAmmo));
            dMesh.rotation.x = Math.PI * 0.5;
            dMesh.position.set(sx * 0.084 * S, L.recBotY - 0.062 * S, L.recMidZ + 0.064 * S);
            animGroup.add(dMesh);

            const hMesh = makeMesh(`hmg_saddle_hub_${tag}`, hubGeo, matBrass);
            hMesh.rotation.x = Math.PI * 0.5;
            hMesh.position.set(sx * 0.084 * S, L.recBotY - 0.062 * S, L.recMidZ + 0.106 * S);
            animGroup.add(hMesh);
        }
        drumGeo.dispose();
        hubGeo.dispose();
    }

    // 11. Articulated Bipod Yoke & Twin Telescoping Legs (Zeroed Pivots + Offset Sink)
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.044 * S, 0.056 * S, 0.010 * S, 2, 2.5));
    const bipodYoke = markNamedPart(makeMesh('hmg_bipod_yoke', yokeGeo, matDark));
    bipodYoke.position.set(0, L.barrelY - 0.064 * S, L.bipodZ);
    animGroup.add(bipodYoke);
    yokeGeo.dispose();

    const upperLegGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rLegUpper * 1.15, 0], [L.rLegUpper * 1.15, -0.024 * S],
        [L.rLegUpper, -0.032 * S], [L.rLegUpper, -L.bipodLegLen * 0.56],
        [L.rLegUpper * 1.25, -L.bipodLegLen * 0.58], [L.rLegUpper * 1.25, -L.bipodLegLen * 0.64],
        [0, -L.bipodLegLen * 0.64]
    ], 12), 0.12);
    const lowerLegGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.bipodLegLen * 0.58], [L.rLegLower, -L.bipodLegLen * 0.58],
        [L.rLegLower, -L.bipodLegLen], [0, -L.bipodLegLen]
    ], 10), 0.12);
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.054 * S, 0.006 * S, 2, 2.4));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const legPivot = markNamedPart(mountPivotAtLocal(`bipod_${tag}_pivot`, animGroup, [sx * 0.032 * S, L.barrelY - 0.072 * S, L.bipodZ], {
            role: 'bipod_leg',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-20, 90], z: [-35, 35] }
        }));
        // Positive X folds hanging -Y legs backward (-Z), keeping +Z muzzle corridor 100% clear
        const pitchRad = bipodDeployed ? -0.18 : 1.48;
        const splayRad = bipodDeployed ? sx * 0.42 : sx * 0.08;
        const legOffset = makeOffsetGroup(legPivot, `bipod_${tag}_offset`, { rot: [pitchRad, 0, splayRad], pos: [0, 0, 0] });

        const uLeg = makeMesh(`hmg_bipod_upper_${tag}`, upperLegGeo, matDark);
        legOffset.add(uLeg);
        const lLeg = makeMesh(`hmg_bipod_lower_${tag}`, lowerLegGeo, matBarrel);
        legOffset.add(lLeg);
        const foot = makeMesh(`hmg_bipod_foot_${tag}`, footGeo, matGrip);
        foot.position.set(0, -L.bipodLegLen - 0.004 * S, 0.006 * S);
        legOffset.add(foot);
    }
    upperLegGeo.dispose();
    lowerLegGeo.dispose();
    footGeo.dispose();

    // 12. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.barrelY - 0.056 * S, L.shroudMidZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.recTopY + 0.036 * S, L.recMidZ - 0.024 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider([recMesh, stockMesh, shroudMesh, barrelMesh, brakeMesh], {
        name: 'col_hmg_body', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider(animGroup, {
        name: 'col_hmg_full', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment'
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