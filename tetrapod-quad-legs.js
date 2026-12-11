// Asset: tetrapod_quad_legs | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: rotary_mechanism (4-Leg Articulated Tetrapod)
// Features: 4 Mechanical Legs + Telescoping Knee Pistons + Elevated Rotary Turret + Hover Thrusters

export const meta = {
    id: 'tetrapod_quad_legs',
    name: 'Tetrapod Quad-Leg Mech',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'rotating_turret', 'articulated_walker', 'quad_leg_platform'],
    sceneTags: ['mech', 'tetrapod', 'quad_legs', 'spider', 'walker', 'scifi', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'arctic_titan', 'crimson_ace', 'sandstorm_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        hasHoverThrusters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Tetrapod',
            values: { colorway: 'tactical_olive', accentColor: '', legSpread: 1.0, hasMissilePods: true, hasHoverThrusters: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Recon Quad',
            values: { colorway: 'tactical_olive', accentColor: '', legSpread: 0.85, hasMissilePods: false, hasHoverThrusters: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Siege Tetrapod',
            values: { colorway: 'crimson_ace', accentColor: '', legSpread: 1.2, hasMissilePods: true, hasHoverThrusters: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Ops Hover',
            values: { colorway: 'arctic_titan', accentColor: '#00E5FF', legSpread: 1.05, hasMissilePods: true, hasHoverThrusters: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Striker',
            values: { colorway: 'sandstorm_siege', accentColor: '#FF9E2C', legSpread: 1.15, hasMissilePods: false, hasHoverThrusters: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['scifi_energy_cell', 'cyber_neon_highway', 'golden_patrol_cruiser', 'defense_radar_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        buildMechanicalLeg, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'arctic_titan', 'crimson_ace', 'sandstorm_siege'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const hasHoverThrusters = options.hasHoverThrusters !== undefined ? Boolean(options.hasHoverThrusters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, hasMissilePods, hasHoverThrusters, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16B_combat_walker_mech',
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        tactical_olive: { armor: '#556B45', trim: '#3D4C34', frame: '#2E343E', chrome: '#B8C4D0', rubber: '#23272E', glow: '#FF9E2C', decal: '#E2C285' },
        arctic_titan: { armor: '#DCE4EC', trim: '#7A828E', frame: '#323944', chrome: '#C8D4E0', rubber: '#22262C', glow: '#00E5FF', decal: '#2F6FD6' },
        crimson_ace: { armor: '#B8333D', trim: '#4A252C', frame: '#252932', chrome: '#D4A24C', rubber: '#1F2228', glow: '#FF3B6B', decal: '#FFF6E5' },
        sandstorm_siege: { armor: '#C9A875', trim: '#7D6342', frame: '#36322E', chrome: '#B8C4D0', rubber: '#262422', glow: '#FF9E2C', decal: '#3A414A' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 1.12 * S,
        hullW: 1.18 * S,
        hullH: 0.44 * S,
        hullD: 1.34 * S,
        rCoxa: 0.64 * S,
        rKnee: 1.22 * S * legSpread,
        rFoot: 1.66 * S * legSpread,
        footH: 0.12 * S,
        slewTopY: 0.30 * S,
        turretY: 0.48 * S,
        turretW: 0.80 * S,
        turretH: 0.36 * S,
        turretD: 0.94 * S,
        barrelLen: 1.32 * S,
        hasMissilePods,
        hasHoverThrusters
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.25, metalness: 0.24, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.28, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mech_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.55, depthWrite: false
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecalBadge = makeCanvasDecal('mat_tetrapod_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decal;
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.decal;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.24);
        ctx.lineTo(w * 0.50, h * 0.12);
        ctx.lineTo(w * 0.82, h * 0.24);
        ctx.lineTo(w * 0.82, h * 0.32);
        ctx.lineTo(w * 0.50, h * 0.20);
        ctx.lineTo(w * 0.18, h * 0.32);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('QP-04', w * 0.5, h * 0.62, w * 0.78);
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('TETRAPOD UNIT', w * 0.5, h * 0.84, w * 0.78);
    }, { size: 512, roughness: 0.36, metalness: 0.12, transparent: true, fallbackColor: pal.decal });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_chrome) matByName.mat_mech_chrome.color.set(p.chrome);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.35);
            setNightEmissive(matByName.mat_mech_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Chassis Pivot & Armored Pelvic Hull ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-12, 12], y: [-15, 15], z: [-12, 12] }
    }));

    const hullCore = markNamedPart(makeMesh('mech_hull_core', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.055 * S, 2, 2.55), 0.12), matArmor));
    chassisPivot.add(hullCore);

    const underBelly = makeMesh('mech_hull_underbelly', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.82, 0.14 * S, L.hullD * 0.84, 0.03 * S, 2, 2.45)), matFrame);
    underBelly.position.set(0, -L.hullH * 0.5 - 0.02 * S, 0);
    chassisPivot.add(underBelly);

    const glacisPlate = makeMesh('mech_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.14 * S, 0.44 * S, 0.025 * S, 2, 2.55), 0.12), matTrim);
    glacisPlate.position.set(0, L.hullH * 0.34, L.hullD * 0.30);
    glacisPlate.rotation.x = 0.24;
    chassisPivot.add(glacisPlate);

    const frontSensorBay = makeMesh('mech_front_sensor_bay', makeRecessedPanel(0.42 * S, 0.18 * S, 0.10 * S, 0.028 * S, 0.05 * S, 0.01 * S), matFrame);
    frontSensorBay.position.set(0, -0.02 * S, L.hullD * 0.5 + 0.01 * S);
    chassisPivot.add(frontSensorBay);

    const frontSensorLens = makeMesh('mech_front_sensor_lens', makeRoundedBox(0.32 * S, 0.075 * S, 0.04 * S, 0.012 * S, 2, 2.5), matGlow, false);
    frontSensorLens.position.set(0, -0.02 * S, L.hullD * 0.5 + 0.022 * S);
    chassisPivot.add(frontSensorLens);

    const frontBumper = makeMesh('mech_front_bumper_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.07 * S, 0.12 * S, 0.016 * S, 2, 2.5)), matFrame);
    frontBumper.position.set(0, -L.hullH * 0.38, L.hullD * 0.5 + 0.035 * S);
    chassisPivot.add(frontBumper);

    const rearReactor = makeMesh('mech_rear_reactor_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.30 * S, 0.28 * S, 0.04 * S, 2, 2.55), 0.12), matTrim);
    rearReactor.position.set(0, 0.02 * S, -L.hullD * 0.5 - 0.08 * S);
    chassisPivot.add(rearReactor);

    const rearVent = makeMesh('mech_rear_exhaust_vent', makeRecessedPanel(0.52 * S, 0.16 * S, 0.08 * S, 0.024 * S, 0.04 * S, 0.008 * S, { upAxis: '-z' }), matFrame);
    rearVent.position.set(0, 0.02 * S, -L.hullD * 0.5 - 0.21 * S);
    chassisPivot.add(rearVent);

    const rearGlowCore = makeMesh('mech_rear_core_glow', makeRoundedBox(0.38 * S, 0.05 * S, 0.03 * S, 0.008 * S, 1, 2.4), matGlow, false);
    rearGlowCore.position.set(0, 0.02 * S, -L.hullD * 0.5 - 0.22 * S);
    chassisPivot.add(rearGlowCore);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`mech_side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.62 * S, 0.026 * S, 2, 2.55), 0.12), matTrim);
        skirt.position.set(sgn * (L.hullW * 0.5 + 0.04 * S), -0.02 * S, 0);
        chassisPivot.add(skirt);

        const topVent = makeMesh(`mech_top_vent_${tag}`, makeRecessedPanel(0.22 * S, 0.06 * S, 0.32 * S, 0.02 * S, 0.03 * S, 0.008 * S, { upAxis: '+y' }), matFrame);
        topVent.position.set(sgn * 0.36 * S, L.hullH * 0.5 + 0.015 * S, -0.32 * S);
        chassisPivot.add(topVent);
    }

    const slewRingGeo = makeLatheProfile([
        [0, 0], [0.38 * S, 0], [0.38 * S, 0.055 * S], [0.33 * S, 0.095 * S], [0, 0.095 * S]
    ], 16);
    const slewRing = makeMesh('turret_slew_ring', slewRingGeo, matFrame);
    slewRing.position.set(0, L.hullH * 0.5 - 0.01 * S, -0.04 * S);
    chassisPivot.add(slewRing);

    mountSurfaceDecal('decal_hull_insignia', glacisPlate, matDecalBadge, [0.30 * S, 0.30 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    if (L.hasHoverThrusters) {
        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.08 * S, 0.14 * S], [0, 0.14 * S]
        ], 12);
        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pod = makeMesh(`hover_thruster_pod_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.36 * S, 0.035 * S, 2, 2.55), 0.12), matArmor);
            pod.position.set(sgn * (L.hullW * 0.5 + 0.12 * S), 0.04 * S, -L.hullD * 0.34);
            const nozzle = makeMesh(`hover_thruster_nozzle_${tag}`, nozzleGeo, matFrame);
            nozzle.position.set(sgn * (L.hullW * 0.5 + 0.12 * S), -0.14 * S, -L.hullD * 0.34);
            const thrustGlow = makeMesh(`hover_thruster_glow_${tag}`, makeRoundedBox(0.12 * S, 0.03 * S, 0.12 * S, 0.008 * S, 1, 2.4), matGlow, false);
            thrustGlow.position.set(sgn * (L.hullW * 0.5 + 0.12 * S), -0.145 * S, -L.hullD * 0.34);
            chassisPivot.add(pod, nozzle, thrustGlow);
            addSocket(`thruster_fx_${idx + 1}`, chassisPivot, [sgn * (L.hullW * 0.5 + 0.12 * S), -0.18 * S, -L.hullD * 0.34], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
        }
    }

    // ---- 2. Four Articulated Tetrapod Quad Legs (buildMechanicalLeg + Telescoping Pistons) ----
    let sampleLegLen = 1.25 * S;
    const legSpecs = [
        ['l', 1, 42],
        ['l', 2, 134],
        ['r', 1, -42],
        ['r', 2, -134]
    ];

    const kneeDrumGeo = makeLatheProfile([
        [0, -0.11 * S], [0.105 * S, -0.11 * S], [0.105 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    kneeDrumGeo.rotateZ(Math.PI * 0.5);

    for (const [side, idx, degA] of legSpecs) {
        const rad = (degA * Math.PI) / 180;
        const sx = Math.sin(rad);
        const cz = Math.cos(rad);

        const leg = buildMechanicalLeg(`leg_${side}${idx}`, chassisPivot, {
            coxaPos: [sx * L.rCoxa, -0.04 * S, cz * L.rCoxa],
            kneePos: [sx * L.rKnee, 0.34 * S, cz * L.rKnee],
            footPos: [sx * L.rFoot, -L.hipY + L.footH * 0.5, cz * L.rFoot]
        });
        sampleLegLen = leg.legLength;

        const coxaHousing = makeMesh(`coxa_housing_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.035 * S, 2, 2.55)), matFrame);
        const coxaArmor = makeMesh(`coxa_armor_cap_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.12 * S, 0.28 * S, 0.028 * S, 2, 2.55), 0.12), matArmor);
        coxaArmor.position.set(0, 0.10 * S, 0.02 * S);
        leg.coxaPivot.add(coxaHousing, coxaArmor);

        makeStrutBetween(`femur_strut_${side}${idx}`, [0, 0, 0], leg.femurEndLocal, [0.095 * S, 0.078 * S], matFrame, { parent: leg.femurHost });
        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurArmor = makeMesh(`femur_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.18 * S, leg.femurLength * 0.74, 0.032 * S, 2, 2.55), 0.12), matArmor);
        femurArmor.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.055 * S, leg.femurEndLocal[2] * 0.5);
        femurArmor.rotation.x = femurPitch;
        const femurTrim = makeMesh(`femur_trim_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S, 0.06 * S, leg.femurLength * 0.42, 0.014 * S, 2, 2.5)), matTrim);
        femurTrim.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.12 * S, leg.femurEndLocal[2] * 0.5);
        femurTrim.rotation.x = femurPitch;
        leg.femurHost.add(femurArmor, femurTrim);

        const kneeDrum = makeMesh(`knee_drum_${side}${idx}`, kneeDrumGeo, matFrame);
        const kneeArmor = makeMesh(`knee_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.26 * S, 0.038 * S, 2, 2.55), 0.12), matArmor);
        kneeArmor.position.set(0, 0.055 * S, 0.055 * S);
        leg.kneePivot.add(kneeDrum, kneeArmor);

        makeStrutBetween(`tibia_strut_${side}${idx}`, [0, 0, 0], leg.footEndLocal, [0.078 * S, 0.058 * S], matFrame, { parent: leg.kneePivot });
        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaArmor = makeMesh(`tibia_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, leg.tibiaLength * 0.60, 0.20 * S, 0.028 * S, 2, 2.55), 0.12), matArmor);
        tibiaArmor.position.set(leg.footEndLocal[0] * 0.5, leg.footEndLocal[1] * 0.5 + 0.02 * S, leg.footEndLocal[2] * 0.5 + 0.06 * S);
        tibiaArmor.rotation.x = -tibiaTilt;

        const footPad = makeMesh(`foot_pad_${side}${idx}`, makeRoundedBox(0.28 * S, L.footH, 0.34 * S, 0.028 * S, 2, 2.45), matRubber);
        footPad.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);

        const footToe = makeMesh(`foot_toe_front_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.09 * S, 0.16 * S, 0.02 * S, 2, 2.5), 0.12), matArmor);
        footToe.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.01 * S, leg.footEndLocal[2] + 0.17 * S);

        const footSpur = makeMesh(`foot_spur_rear_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.08 * S, 0.14 * S, 0.018 * S, 2, 2.5)), matTrim);
        footSpur.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.012 * S, leg.footEndLocal[2] - 0.16 * S);

        leg.kneePivot.add(tibiaArmor, footPad, footToe, footSpur);

        buildTelescopingPiston(
            `knee_piston_${side}${idx}`,
            leg.femurHost,
            [0, leg.femurEndLocal[1] * 0.45 - 0.09 * S, leg.femurEndLocal[2] * 0.45],
            leg.kneePivot,
            [0, leg.footEndLocal[1] * 0.36, leg.footEndLocal[2] * 0.36],
            [0.040 * S, 0.024 * S],
            { cylinder: matFrame, rod: matChrome }
        );
    }

    // ---- 3. Rotary Combat Turret, Asymmetric Optics & Recoiling Heavy Cannon ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, -0.04 * S], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretHousing = markNamedPart(makeMesh('turret_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.052 * S, 2, 2.55), 0.12), matArmor));
    turretYaw.add(turretHousing);

    const turretBrow = makeMesh('turret_brow_armor', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.88, 0.12 * S, 0.34 * S, 0.024 * S, 2, 2.55), 0.12), matTrim);
    turretBrow.position.set(0, L.turretH * 0.42, L.turretD * 0.26);
    turretBrow.rotation.x = 0.18;
    turretYaw.add(turretBrow);

    const turretBustle = makeMesh('turret_bustle_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.24 * S, 0.28 * S, 0.032 * S, 2, 2.55)), matTrim);
    turretBustle.position.set(0, 0.03 * S, -L.turretD * 0.5 - 0.10 * S);
    turretYaw.add(turretBustle);

    const turretRearVent = makeMesh('turret_rear_vent', makeRecessedPanel(0.46 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.04 * S, 0.008 * S, { upAxis: '-z' }), matFrame);
    turretRearVent.position.set(0, 0.03 * S, -L.turretD * 0.5 - 0.23 * S);
    turretYaw.add(turretRearVent);

    const cupolaGeo = makeLatheProfile([[0, 0], [0.18 * S, 0], [0.16 * S, 0.07 * S], [0, 0.07 * S]], 12);
    const turretCupola = makeMesh('turret_hatch_cupola', cupolaGeo, matTrim);
    turretCupola.position.set(-0.14 * S, L.turretH * 0.5 - 0.01 * S, -0.10 * S);
    turretYaw.add(turretCupola);

    const opticPod = makeMesh('turret_optic_housing', makeRecessedPanel(0.20 * S, 0.15 * S, 0.22 * S, 0.025 * S, 0.05 * S, 0.01 * S), matFrame);
    opticPod.position.set(0.24 * S, L.turretH * 0.5 + 0.055 * S, 0.18 * S);
    const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.12 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.4), matGlow, false);
    opticLens.position.set(0.24 * S, L.turretH * 0.5 + 0.055 * S, 0.275 * S);
    const opticVisor = makeMesh('turret_optic_visor', makeRoundedBox(0.14 * S, 0.09 * S, 0.02 * S, 0.008 * S, 1, 2.4), matGlass, false);
    opticVisor.position.set(0.24 * S, L.turretH * 0.5 + 0.055 * S, 0.295 * S);
    turretYaw.add(opticPod, opticLens, opticVisor);

    const commsMast = makeMesh('turret_comms_mast', makeRoundedBox(0.032 * S, 0.48 * S, 0.032 * S, 0.008 * S, 1, 2.5), matFrame);
    commsMast.position.set(-0.30 * S, L.turretH * 0.5 + 0.21 * S, -0.32 * S);
    const commsBeacon = makeMesh('turret_comms_beacon', makeRoundedBox(0.048 * S, 0.048 * S, 0.048 * S, 0.012 * S, 1, 2.4), matGlow, false);
    commsBeacon.position.set(-0.30 * S, L.turretH * 0.5 + 0.46 * S, -0.32 * S);
    turretYaw.add(commsMast, commsBeacon);

    mountSurfaceDecal('decal_turret_side_l', turretHousing, matDecalBadge, [0.24 * S, 0.24 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0], parent: turretYaw
    });

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.04 * S, L.turretD * 0.44], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));
    const mantlet = makeMesh('turret_cannon_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.24 * S, 0.03 * S, 2, 2.55)), matFrame);
    barrelPitch.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0.06 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.24 * S, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.072 * S, 0.35 * S], [0.056 * S, L.barrelLen], [0.076 * S, L.barrelLen + 0.09 * S], [0, L.barrelLen + 0.09 * S]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    const mainCannon = makeMesh('main_cannon_barrel', barrelGeo, matFrame);
    const barrelShroud = makeMesh('cannon_barrel_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, L.barrelLen * 0.48, 0.024 * S, 2, 2.55), 0.12), matArmor);
    barrelShroud.position.set(0, 0, L.barrelLen * 0.26);
    const muzzleRing = makeMesh('cannon_muzzle_brake', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.18 * S, 0.022 * S, 2, 2.5)), matChrome);
    muzzleRing.position.set(0, 0, L.barrelLen + 0.02 * S);
    recoilPivot.add(mainCannon, barrelShroud, muzzleRing);

    if (L.hasMissilePods) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`missile_pylon_${tag}`, makeRoundedBox(0.14 * S, 0.12 * S, 0.22 * S, 0.018 * S, 2, 2.5), matFrame);
            pylon.position.set(sgn * (L.turretW * 0.5 + 0.04 * S), 0.04 * S, -0.06 * S);
            const pod = makeMesh(`missile_pod_${tag}`, makeRecessedPanel(0.26 * S, 0.26 * S, 0.44 * S, 0.032 * S, 0.08 * S, 0.012 * S), matArmor);
            pod.position.set(sgn * (L.turretW * 0.5 + 0.20 * S), 0.08 * S, -0.04 * S);
            const warheadRow = makeMesh(`missile_warheads_${tag}`, makeRoundedBox(0.16 * S, 0.16 * S, 0.06 * S, 0.015 * S, 2, 2.4), matTrim);
            warheadRow.position.set(sgn * (L.turretW * 0.5 + 0.20 * S), 0.08 * S, 0.14 * S);
            turretYaw.add(pylon, pod, warheadRow);
        }
    }

    // ---- 4. Sockets & Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.12 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(chassisPivot, { name: 'col_mech_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_mech_turret', type: 'box', parentNode: turretYaw, layer: 'vehicle' });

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
            legLength: Number(sampleLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            stridePhaseCount: 4
        }
    });
}