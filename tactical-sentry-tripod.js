// Asset: tactical_sentry_tripod | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Automated 3-legged tactical sentry turret with 360° slew, elevation piston, and reciprocating autocannon.
export const meta = {
    id: 'tactical_sentry_tripod',
    name: 'Tactical Sentry Tripod',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['automated_turret', 'rotating_turret', 'articulated_tripod'],
    sceneTags: ['sentry', 'turret', 'tripod', 'military', 'tactical', 'defense', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'desert_sand', 'urban_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasBallisticShield: { type: 'boolean', group: 'structure', default: true },
        hasAmmoDrum: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Olive Sentry', values: { colorway: 'tactical_olive', accentColor: '', legSpread: 1.0, hasBallisticShield: true, hasAmmoDrum: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Recon Tripod', values: { colorway: 'urban_slate', accentColor: '', legSpread: 0.85, hasBallisticShield: false, hasAmmoDrum: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Desert Bastion', values: { colorway: 'desert_sand', accentColor: '', legSpread: 1.2, hasBallisticShield: true, hasAmmoDrum: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Overwatch', values: { colorway: 'urban_slate', accentColor: '#00E5FF', legSpread: 1.05, hasBallisticShield: true, hasAmmoDrum: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Drum Suppressor', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', legSpread: 1.15, hasBallisticShield: false, hasAmmoDrum: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'mobile_radar_trailer', 'sandbag_bunker_wall', 'recon_drone_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        buildMechanicalLeg, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'desert_sand', 'urban_slate'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const hasBallisticShield = options.hasBallisticShield !== undefined ? Boolean(options.hasBallisticShield) : true;
    const hasAmmoDrum = options.hasAmmoDrum !== undefined ? Boolean(options.hasAmmoDrum) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, hasBallisticShield, hasAmmoDrum, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { armor: '#4E6142', frame: '#2E343D', brass: '#C79B4B', rubber: '#22252A', glow: '#FF3B4E', stencil: '#E6DFC5' },
        desert_sand: { armor: '#B59B74', frame: '#363A40', brass: '#D4A24C', rubber: '#26282C', glow: '#FF9E2C', stencil: '#2B2822' },
        urban_slate: { armor: '#4C5866', frame: '#252A32', brass: '#A9B6C4', rubber: '#1E2126', glow: '#00E5FF', stencil: '#DCE4EC' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 0.72 * S,
        rHub: 0.24 * S,
        hubH: 0.20 * S,
        rCoxa: 0.22 * S,
        rKnee: 0.54 * S * legSpread,
        rFoot: 0.82 * S * legSpread,
        turretY: 0.22 * S,
        trunnionY: 0.22 * S,
        cradleInnerHalfW: 0.165 * S,
        receiverW: 0.26 * S,
        receiverH: 0.21 * S,
        receiverD: 0.54 * S,
        barrelLen: 0.78 * S,
        rDrum: 0.135 * S,
        hasBallisticShield,
        hasAmmoDrum
    });

    const sm = roleProfile.smoothness || 2.5;
    const matArmor = makeMat('mat_sentry_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.18, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_sentry_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_sentry_chrome', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_sentry_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_sentry_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_sentry_lens', 'glass_clear', {
        color: '#7EC8E3', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_sentry_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sentry_armor) matByName.mat_sentry_armor.color.set(p.armor);
        if (matByName.mat_sentry_frame) matByName.mat_sentry_frame.color.set(p.frame);
        if (matByName.mat_sentry_brass) matByName.mat_sentry_brass.color.set(p.brass);
        if (matByName.mat_sentry_rubber) matByName.mat_sentry_rubber.color.set(p.rubber);
        if (matByName.mat_sentry_glow) {
            matByName.mat_sentry_glow.color.set(g);
            setDayEmissive(matByName.mat_sentry_glow, g, 0.35);
            setNightEmissive(matByName.mat_sentry_glow, g, 1.55);
        }
    });

    // 1. Central Tripod Chassis Hub & Slew Ring
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-8, 8], y: [-10, 10], z: [-8, 8] }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.10 * S], [0.16 * S, -0.10 * S], [L.rHub, -0.05 * S],
        [L.rHub, 0.07 * S], [0.21 * S, 0.11 * S], [0, 0.11 * S]
    ], 16);
    chassisPivot.add(markNamedPart(makeMesh('tripod_central_hub', bakeConvexEdgeHighlight(hubGeo), matFrame)));
    hubGeo.dispose();

    const batteryPack = markNamedPart(makeMesh('tripod_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.24 * S, 0.025 * S, 2, sm)), matArmor));
    batteryPack.position.set(0, -0.16 * S, 0);
    chassisPivot.add(batteryPack);

    const batteryBumper = makeMesh('tripod_battery_bumper', makeRoundedBox(0.26 * S, 0.04 * S, 0.26 * S, 0.012 * S, 1, sm), matRubber);
    batteryBumper.position.set(0, -0.23 * S, 0);
    chassisPivot.add(batteryBumper);

    const slewRingGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.045 * S], [0.19 * S, 0.075 * S], [0, 0.075 * S]
    ], 18);
    const slewRing = markNamedPart(makeMesh('tripod_slew_ring', slewRingGeo, matBrass));
    slewRing.position.set(0, 0.105 * S, 0);
    chassisPivot.add(slewRing);
    slewRingGeo.dispose();

    const hubBoltGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, sm);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI / 6;
        const bolt = makeMesh(`hub_ring_bolt_${i + 1}`, hubBoltGeo, matChrome);
        bolt.position.set(Math.sin(ang) * 0.185 * S, 0.118 * S, Math.cos(ang) * 0.185 * S);
        bolt.rotation.y = ang;
        chassisPivot.add(bolt);
    }
    hubBoltGeo.dispose();

    // 2. Three Articulated Tripod Legs (2 Forward-Splayed + 1 Heavy Rear Recoil Brace)
    let sampleLegLen = 0.85 * S;
    const legSpecs = [
        ['l', 1, 56],
        ['r', 1, -56],
        ['b', 1, 180]
    ];
    for (const [side, idx, degA] of legSpecs) {
        const rad = (degA * Math.PI) / 180;
        const sx = Math.sin(rad);
        const cz = Math.cos(rad);
        const isRear = side === 'b';
        const rFootCur = isRear ? L.rFoot * 1.08 : L.rFoot;
        const rKneeCur = isRear ? L.rKnee * 1.06 : L.rKnee;

        const gusset = makeMesh(`hub_gusset_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, 0.16 * S, 0.018 * S, 2, sm)), matArmor);
        gusset.position.set(sx * 0.19 * S, -0.01 * S, cz * 0.19 * S);
        gusset.rotation.y = rad;
        chassisPivot.add(gusset);

        const leg = buildMechanicalLeg(`leg_${side}${idx}`, chassisPivot, {
            coxaPos: [sx * L.rCoxa, -0.02 * S, cz * L.rCoxa],
            kneePos: [sx * rKneeCur, 0.10 * S, cz * rKneeCur],
            footPos: [sx * rFootCur, -L.hipY + 0.045 * S, cz * rFootCur]
        });
        sampleLegLen = leg.legLength;

        const coxaCap = makeMesh(`coxa_housing_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.12 * S, 0.14 * S, 0.022 * S, 2, sm)), matFrame);
        leg.coxaPivot.add(coxaCap);

        makeStrutBetween(`femur_strut_${side}${idx}`, [0, 0, 0], leg.femurEndLocal, [0.052 * S, 0.044 * S], matFrame, { parent: leg.femurHost });
        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const fArmor = makeMesh(`femur_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.095 * S, leg.femurLength * 0.68, 0.018 * S, 2, sm)), matArmor);
        fArmor.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.024 * S, leg.femurEndLocal[2] * 0.5);
        fArmor.rotation.x = femurPitch;
        leg.femurHost.add(fArmor);

        const kneeCap = makeMesh(`knee_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.13 * S, 0.14 * S, 0.022 * S, 2, sm)), matArmor);
        kneeCap.position.set(0, 0.025 * S, 0.02 * S);
        const kneeAxle = makeMesh(`knee_bolt_${side}${idx}`, makeRoundedBox(0.155 * S, 0.045 * S, 0.045 * S, 0.010 * S, 1, sm), matChrome);
        leg.kneePivot.add(kneeCap, kneeAxle);

        makeStrutBetween(`tibia_strut_${side}${idx}`, [0, 0, 0], leg.footEndLocal, [0.046 * S, 0.036 * S], matFrame, { parent: leg.kneePivot });
        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaPlate = makeMesh(`tibia_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, leg.tibiaLength * 0.54, 0.105 * S, 0.018 * S, 2, sm)), matArmor);
        tibiaPlate.position.set(leg.footEndLocal[0] * 0.5, leg.footEndLocal[1] * 0.5, leg.footEndLocal[2] * 0.5 + 0.032 * S);
        tibiaPlate.rotation.x = -tibiaTilt;

        const footBase = makeMesh(`foot_rubber_pad_${side}${idx}`, makeRoundedBox(0.18 * S, 0.09 * S, 0.22 * S, 0.022 * S, 2, sm), matRubber);
        footBase.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);
        const footAnchor = makeMesh(`foot_steel_cap_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.045 * S, 0.16 * S, 0.012 * S, 2, sm)), matFrame);
        footAnchor.position.set(leg.footEndLocal[0], leg.footEndLocal[1] + 0.045 * S, leg.footEndLocal[2]);
        const footSpade = makeMesh(`foot_spade_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.065 * S, 0.08 * S, 0.014 * S, 2, sm)), matBrass);
        footSpade.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.008 * S, leg.footEndLocal[2] + 0.11 * S);
        leg.kneePivot.add(tibiaPlate, footBase, footAnchor, footSpade);

        buildTelescopingPiston(
            `knee_piston_${side}${idx}`,
            leg.femurHost, [0, leg.femurEndLocal[1] * 0.45 - 0.055 * S, leg.femurEndLocal[2] * 0.45],
            leg.kneePivot, [0, leg.footEndLocal[1] * 0.36, leg.footEndLocal[2] * 0.36],
            [0.026 * S, 0.015 * S],
            { cylinder: matFrame, rod: matChrome }
        );
    }

    // 3. 360-Degree Turret Yaw Cradle & Asymmetric Sensor Suite
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, -0.04 * S], [0.23 * S, -0.04 * S], [0.25 * S, 0.01 * S], [0.23 * S, 0.055 * S], [0, 0.055 * S]
    ], 18);
    turretYaw.add(markNamedPart(makeMesh('turret_deck', bakeConvexEdgeHighlight(deckGeo), matFrame)));
    deckGeo.dispose();

    const cradleBase = makeMesh('turret_cradle_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.06 * S, 0.38 * S, 0.015 * S, 2, sm)), matArmor);
    cradleBase.position.set(0, 0.06 * S, -0.02 * S);
    turretYaw.add(cradleBase);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_trunnion_cheek_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.24 * S, 0.24 * S, 0.016 * S, 2, sm)), matArmor);
        cheek.position.set(sgn * (L.cradleInnerHalfW + 0.032 * S), 0.16 * S, 0.02 * S);
        const cap = makeMesh(`turret_trunnion_cap_${sideTag}`, makeRoundedBox(0.082 * S, 0.082 * S, 0.082 * S, 0.016 * S, 1, sm), matChrome);
        cap.position.set(sgn * (L.cradleInnerHalfW + 0.034 * S), L.trunnionY, 0.02 * S);
        turretYaw.add(cheek, cap);
    }

    const counterweight = markNamedPart(makeMesh('turret_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, 0.26 * S, 0.028 * S, 2, sm)), matArmor));
    counterweight.position.set(0, 0.17 * S, -0.25 * S);
    turretYaw.add(counterweight);

    const rearVent = makeMesh('turret_rear_vent', makeRecessedPanel(0.20 * S, 0.11 * S, 0.05 * S, 0.018 * S, 0.024 * S, 0.006 * S), matFrame);
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(-0.06 * S, 0.15 * S, -0.375 * S);
    turretYaw.add(rearVent);

    const finGeo = makeRoundedBox(0.16 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, sm);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`turret_cooling_fin_${f + 1}`, finGeo, matChrome);
        fin.position.set(-0.06 * S, 0.12 * S + f * 0.032 * S, -0.382 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    const matDial = makeCanvasDecal('mat_sentry_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9FB2C6';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, -Math.PI * 0.75, Math.PI * 0.25);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.32);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('turret_status_dial', counterweight, matDial, [0.095 * S, 0.095 * S], {
        face: '-z', shape: 'circle', offsetUV: [-0.105 * S, 0.015 * S], surfaceOffset: 0.005 * S, parent: turretYaw
    });

    const dialRimGeo = new THREE.TorusGeometry(0.052 * S, 0.007 * S, 8, 16);
    const dialRim = makeMesh('turret_dial_rim', dialRimGeo, matBrass);
    dialRim.position.set(0.105 * S, 0.185 * S, -0.382 * S);
    turretYaw.add(dialRim);
    dialRimGeo.dispose();

    const matStencil = makeCanvasDecal('mat_sentry_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stencil;
        ctx2d.fillRect(24, 34, w - 48, 14);
        ctx2d.fillRect(24, h - 48, w - 48, 10);
        ctx2d.font = 'bold 74px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SENTRY-04', w * 0.5, h * 0.44, w - 56);
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('AUTO-TRACK', w * 0.5, h * 0.72, w - 56);
    }, { width: 512, height: 256, roughness: 0.55 });
    mountSurfaceDecal('turret_unit_stencil', counterweight, matStencil, [0.18 * S, 0.09 * S], {
        face: '+x', offsetUV: [0, 0.01 * S], surfaceOffset: 0.005 * S, parent: turretYaw
    });

    // Asymmetric Left-Side Optical Targeting & Thermal Sensor Pod
    const opticBracket = makeMesh('turret_optic_bracket', makeRoundedBox(0.09 * S, 0.07 * S, 0.11 * S, 0.012 * S, 1, sm), matFrame);
    opticBracket.position.set(0.24 * S, 0.25 * S, 0.02 * S);
    const opticPod = markNamedPart(makeMesh('turret_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.22 * S, 0.022 * S, 2, sm)), matFrame));
    opticPod.position.set(0.28 * S, 0.30 * S, 0.06 * S);
    const opticHood = makeMesh('turret_optic_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.045 * S, 0.16 * S, 0.010 * S, 2, sm)), matArmor);
    opticHood.position.set(0.28 * S, 0.375 * S, 0.08 * S);
    const opticLensGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.025 * S], [0.036 * S, 0.035 * S], [0, 0.035 * S]], 14);
    opticLensGeo.rotateX(Math.PI * 0.5);
    const opticLens = makeMesh('turret_optic_lens', opticLensGeo, matGlass, false);
    opticLens.position.set(0.28 * S, 0.305 * S, 0.165 * S);
    opticLensGeo.dispose();
    const opticLaser = makeMesh('turret_laser_emitter', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
    opticLaser.position.set(0.28 * S, 0.255 * S, 0.168 * S);
    turretYaw.add(opticBracket, opticPod, opticHood, opticLens, opticLaser);

    // Asymmetric Right-Side IFF Status Beacon & Comms Mast
    const beaconStem = makeMesh('turret_beacon_stem', makeLatheProfile([[0, 0], [0.034 * S, 0], [0.026 * S, 0.05 * S], [0, 0.05 * S]], 10), matFrame);
    beaconStem.position.set(-0.13 * S, 0.275 * S, -0.28 * S);
    const beaconDome = makeMesh('turret_iff_beacon', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.13 * S, 0.33 * S, -0.28 * S);
    const antennaBase = makeMesh('turret_antenna_base', makeRoundedBox(0.046 * S, 0.05 * S, 0.046 * S, 0.008 * S, 1, sm), matBrass);
    antennaBase.position.set(-0.15 * S, 0.285 * S, -0.18 * S);
    const antennaMast = makeMesh('turret_comms_mast', makeRoundedBox(0.016 * S, 0.36 * S, 0.016 * S, 0.004 * S, 1, sm), matFrame);
    antennaMast.position.set(-0.15 * S, 0.47 * S, -0.18 * S);
    turretYaw.add(beaconStem, beaconDome, antennaBase, antennaMast);

    // 4. Pitching Autocannon Receiver & Elevation Hydraulic Piston
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionY, 0.02 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 12] }
    }));

    const receiver = markNamedPart(makeMesh('sentry_receiver', bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverD, 0.028 * S, 2, sm)), matArmor));
    receiver.position.set(0, 0.01 * S, 0.02 * S);
    barrelPitch.add(receiver);

    const topRail = makeMesh('sentry_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.036 * S, 0.38 * S, 0.008 * S, 1, sm)), matFrame);
    topRail.position.set(0, L.receiverH * 0.5 + 0.022 * S, 0.02 * S);
    const ejectPort = makeMesh('sentry_eject_port', makeRecessedPanel(0.04 * S, 0.075 * S, 0.14 * S, 0.014 * S, 0.02 * S, 0.005 * S, { upAxis: '+x' }), matFrame);
    ejectPort.position.set(L.receiverW * 0.5 - 0.01 * S, 0.02 * S, 0.05 * S);
    const rearCap = makeMesh('sentry_receiver_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.15 * S, 0.07 * S, 0.016 * S, 2, sm)), matFrame);
    rearCap.position.set(0, 0.01 * S, -L.receiverD * 0.5 - 0.02 * S);
    barrelPitch.add(topRail, ejectPort, rearCap);

    buildTelescopingPiston(
        'elevation_piston',
        turretYaw, [0, 0.07 * S, 0.14 * S],
        barrelPitch, [0, -0.08 * S, 0.18 * S],
        [0.026 * S, 0.016 * S],
        { cylinder: matFrame, rod: matChrome }
    );

    if (L.hasAmmoDrum) {
        const drumGeo = makeLatheProfile([
            [0, -0.09 * S], [L.rDrum * 0.88, -0.09 * S], [L.rDrum, -0.065 * S],
            [L.rDrum, 0.065 * S], [L.rDrum * 0.88, 0.09 * S], [0, 0.09 * S]
        ], 16);
        drumGeo.rotateX(Math.PI * 0.5);
        const ammoDrum = markNamedPart(makeMesh('sentry_ammo_drum', bakeConvexEdgeHighlight(drumGeo), matArmor));
        ammoDrum.position.set(-0.26 * S, -0.03 * S, 0.01 * S);
        drumGeo.dispose();

        const drumHubGeo = makeLatheProfile([[0, -0.105 * S], [0.052 * S, -0.105 * S], [0.052 * S, 0.105 * S], [0, 0.105 * S]], 12);
        drumHubGeo.rotateX(Math.PI * 0.5);
        const drumHub = makeMesh('sentry_ammo_drum_hub', drumHubGeo, matBrass);
        drumHub.position.set(-0.26 * S, -0.03 * S, 0.01 * S);
        drumHubGeo.dispose();

        const drumBracket = makeMesh('sentry_drum_bracket', makeRoundedBox(0.11 * S, 0.07 * S, 0.14 * S, 0.012 * S, 1, sm), matFrame);
        drumBracket.position.set(-0.17 * S, -0.03 * S, 0.01 * S);

        const feedChuteGeo = makeTaperedTube([
            [-0.24 * S, 0.06 * S, 0.03 * S],
            [-0.20 * S, 0.095 * S, 0.03 * S],
            [-0.12 * S, 0.045 * S, 0.03 * S]
        ], [0.038 * S, 0.042 * S, 0.036 * S], 10, 8, { profile: 'rect', aspect: 1.6, normalHint: [0, 0, 1] });
        const feedChute = makeMesh('sentry_ammo_feed_chute', feedChuteGeo, matBrass);
        feedChuteGeo.dispose();

        barrelPitch.add(ammoDrum, drumHub, drumBracket, feedChute);
    }

    if (L.hasBallisticShield) {
        const shieldCenter = markNamedPart(makeMesh('sentry_shield_center', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.30 * S, 0.042 * S, 0.014 * S, 2, sm)), matArmor));
        shieldCenter.position.set(0, 0.03 * S, 0.28 * S);
        barrelPitch.add(shieldCenter);

        for (const sgn of [-1, 1]) {
            const wing = makeMesh(`sentry_shield_wing_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.27 * S, 0.036 * S, 0.012 * S, 2, sm)), matArmor);
            wing.position.set(sgn * 0.20 * S, 0.03 * S, 0.245 * S);
            wing.rotation.y = -sgn * 0.42;
            const bolt = makeMesh(`sentry_shield_bolt_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.032 * S, 0.052 * S, 0.008 * S, 1, sm), matChrome);
            bolt.position.set(sgn * 0.11 * S, 0.11 * S, 0.282 * S);
            barrelPitch.add(wing, bolt);
        }

        const matHazard = makeCanvasDecal('mat_sentry_hazard', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#D99B26';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#1E2228';
            for (let i = -h; i < w + h; i += 48) {
                ctx2d.beginPath();
                ctx2d.moveTo(i, 0);
                ctx2d.lineTo(i + 24, 0);
                ctx2d.lineTo(i - h + 24, h);
                ctx2d.lineTo(i - h, h);
                ctx2d.closePath();
                ctx2d.fill();
            }
        }, { width: 256, height: 64, roughness: 0.5 });
        mountSurfaceDecal('sentry_shield_hazard', shieldCenter, matHazard, [0.24 * S, 0.046 * S], {
            face: '+z', offsetUV: [0, -0.095 * S], surfaceOffset: 0.005 * S, parent: barrelPitch
        });
    }

    // 5. Reciprocating Autocannon Barrel Assembly (Prismatic Slide)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0.01 * S, 0.26 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.14 * S, 0] }
    }));

    const shroudGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.28 * S], [0.058 * S, 0.30 * S], [0, 0.30 * S]
    ], 14);
    shroudGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(makeMesh('sentry_barrel_shroud', bakeConvexEdgeHighlight(shroudGeo), matFrame));
    shroudGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, 0.26 * S], [0.042 * S, 0.26 * S], [0.036 * S, L.barrelLen - 0.09 * S],
        [0.052 * S, L.barrelLen - 0.07 * S], [0.052 * S, L.barrelLen + 0.05 * S],
        [0.024 * S, L.barrelLen + 0.05 * S], [0, L.barrelLen + 0.01 * S]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('sentry_autocannon_barrel', barrelGeo, matFrame)));
    barrelGeo.dispose();

    const gasTubeGeo = makeLatheProfile([[0, 0.02 * S], [0.020 * S, 0.02 * S], [0.020 * S, 0.52 * S], [0, 0.52 * S]], 10);
    gasTubeGeo.rotateX(Math.PI * 0.5);
    const gasTube = makeMesh('sentry_gas_tube', gasTubeGeo, matChrome);
    gasTube.position.set(0, -0.058 * S, 0);
    recoilPivot.add(gasTube);
    gasTubeGeo.dispose();

    const gasClamp = makeMesh('sentry_barrel_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.115 * S, 0.065 * S, 0.012 * S, 1, sm)), matBrass);
    gasClamp.position.set(0, -0.024 * S, 0.48 * S);
    recoilPivot.add(gasClamp);

    for (const sgn of [-1, 1]) {
        const baffle = makeMesh(`sentry_muzzle_baffle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.095 * S, 0.09 * S, 0.006 * S, 1, sm), matBrass);
        baffle.position.set(sgn * 0.048 * S, 0, L.barrelLen - 0.01 * S);
        recoilPivot.add(baffle);
    }

    // 6. Standard Sockets & Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.07 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('optic_rail', barrelPitch, [0, L.receiverH * 0.5 + 0.042 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('power_port', chassisPivot, [0, -0.14 * S, -0.13 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(chassisPivot, { name: 'col_tripod_chassis', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_sentry_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(barrelPitch, { name: 'col_sentry_barrel', type: 'capsule', axis: 'z', parentNode: barrelPitch, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { legLength: Number(sampleLegLen.toFixed(4)), hipHeight: Number(L.hipY.toFixed(4)), stridePhaseCount: 3 }
    });
}