// Asset: spider_bot | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: rotary_mechanism (6-leg articulated walker + 360 turret)
// Features: buildMechanicalLeg + buildTelescopingPiston, recessed arachnid optics, 512px unit decal, night glow

export const meta = {
    id: 'spider_bot',
    name: 'Tactical Spider Bot',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'rotating_turret', 'articulated_walker', 'recon_unit'],
    sceneTags: ['mech', 'spider', 'bot', 'walker', 'hexapod', 'scifi', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_recon', options: ['cobalt_recon', 'sandstorm_ops', 'obsidian_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        hasRadarArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cobalt Recon',
            values: { colorway: 'cobalt_recon', accentColor: '', legSpread: 1.0, hasMissilePods: true, hasRadarArray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout',
            values: { colorway: 'sandstorm_ops', accentColor: '', legSpread: 0.85, hasMissilePods: false, hasRadarArray: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Siege Arachnid',
            values: { colorway: 'obsidian_stealth', accentColor: '#FF3B6B', legSpread: 1.2, hasMissilePods: true, hasRadarArray: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Hunter',
            values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', legSpread: 1.05, hasMissilePods: true, hasRadarArray: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Striker',
            values: { colorway: 'sandstorm_ops', accentColor: '#FF9E2C', legSpread: 1.15, hasMissilePods: false, hasRadarArray: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cyber_drone_scout', 'heavy_mech_bay', 'scifi_energy_cell', 'defense_radar_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        buildMechanicalLeg, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_recon', 'sandstorm_ops', 'obsidian_stealth'], 'cobalt_recon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const hasRadarArray = options.hasRadarArray !== undefined ? Boolean(options.hasRadarArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, hasMissilePods, hasRadarArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cobalt_recon: { armor: '#355A8A', trim: '#DCE4EC', frame: '#2B313B', chrome: '#C2CEDB', rubber: '#22262D', glow: '#00E5FF', stripe: '#FF9E2C' },
        sandstorm_ops: { armor: '#B89B6A', trim: '#5B5446', frame: '#32363E', chrome: '#C8CFD6', rubber: '#26282C', glow: '#FF9E2C', stripe: '#C93B4B' },
        obsidian_stealth: { armor: '#363C47', trim: '#566070', frame: '#20242C', chrome: '#B8C4D0', rubber: '#1A1D22', glow: '#FF3B6B', stripe: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_recon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 0.96 * S,
        hullW: 1.08 * S,
        hullH: 0.36 * S,
        hullD: 1.18 * S,
        abdW: 0.82 * S,
        abdH: 0.32 * S,
        abdD: 0.72 * S,
        abdZ: -0.78 * S,
        rCoxa: 0.56 * S,
        rKnee: 1.08 * S * legSpread,
        rFoot: 1.48 * S * legSpread,
        turretY: 0.38 * S,
        turretZ: 0.04 * S,
        turretW: 0.74 * S,
        turretH: 0.32 * S,
        turretD: 0.86 * S,
        barrelLen: 1.16 * S,
        footSoleH: 0.045 * S,
        hasMissilePods,
        hasRadarArray
    });

    const smoothVal = roleProfile.smoothness || 2.55;
    const matArmor = makeMat('mat_spider_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.24, metalness: 0.24, hdrMetalness: 0.52,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_spider_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.55, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_spider_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_spider_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_spider_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matOptic = makeMat('mat_spider_optic', 'glass_clear', {
        color: '#182430', roughness: 0.10, metalness: 0.25, clearcoat: 0.9, clearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_spider_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matUnitDecal = makeCanvasDecal('mat_spider_unit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 26, 34, 0.86)';
        ctx.fillRect(16, 20, w - 32, h - 40);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 28, w - 48, h - 56);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(36 + i * 74, 34);
            ctx.lineTo(72 + i * 74, 34);
            ctx.lineTo(52 + i * 74, 72);
            ctx.lineTo(16 + i * 74, 72);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SP-06', w * 0.5, h * 0.52, w - 88);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('HEX-RECON', w * 0.5, h * 0.79, w - 96);
    }, { size: 512, roughness: 0.36, metalness: 0.12, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_recon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spider_armor) matByName.mat_spider_armor.color.set(p.armor);
        if (matByName.mat_spider_trim) matByName.mat_spider_trim.color.set(p.trim);
        if (matByName.mat_spider_frame) matByName.mat_spider_frame.color.set(p.frame);
        if (matByName.mat_spider_chrome) matByName.mat_spider_chrome.color.set(p.chrome);
        if (matByName.mat_spider_glow) {
            matByName.mat_spider_glow.color.set(g);
            setDayEmissive(matByName.mat_spider_glow, g, 0.38);
            setNightEmissive(matByName.mat_spider_glow, g, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-15, 15], z: [-12, 12] }
    }));

    const lowerFrame = makeMesh('chassis_inner_frame', makeRoundedBox(L.hullW * 0.90, L.hullH * 0.66, L.hullD * 0.92, 0.04 * S, 2, smoothVal), matFrame);
    lowerFrame.position.set(0, -0.06 * S, 0);
    const upperCarapace = markNamedPart(makeMesh('chassis_upper_carapace', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH * 0.62, L.hullD, 0.055 * S, 2, smoothVal, 0.88), 0.12), matArmor));
    upperCarapace.position.set(0, 0.08 * S, 0);
    const bellySkid = makeMesh('chassis_belly_skid', makeRoundedBox(L.hullW * 0.62, 0.08 * S, L.hullD * 0.72, 0.02 * S, 2, 2.4), matTrim);
    bellySkid.position.set(0, -L.hullH * 0.5 - 0.01 * S, 0.02 * S);
    chassisPivot.add(lowerFrame, upperCarapace, bellySkid);

    const frontVisorBay = makeMesh('front_sensor_bay', makeRecessedPanel(0.52 * S, 0.18 * S, 0.12 * S, 0.028 * S, 0.055 * S, 0.01 * S), matFrame);
    frontVisorBay.position.set(0, 0.02 * S, L.hullD * 0.5 - 0.015 * S);
    chassisPivot.add(frontVisorBay);

    const eyeSpecs = [
        ['main_l', 0.095 * S, 0.03 * S, 0.052 * S],
        ['main_r', -0.095 * S, 0.03 * S, 0.052 * S],
        ['aux_l', 0.195 * S, 0.01 * S, 0.032 * S],
        ['aux_r', -0.195 * S, 0.01 * S, 0.032 * S]
    ];
    for (const [tag, ex, ey, rEye] of eyeSpecs) {
        const bezelGeo = makeLatheProfile([[0, 0], [rEye * 1.18, 0], [rEye * 1.18, 0.032 * S], [rEye * 0.92, 0.042 * S], [0, 0.042 * S]], 12);
        bezelGeo.rotateX(Math.PI * 0.5);
        const bezel = makeMesh(`spider_eye_bezel_${tag}`, bezelGeo, matChrome);
        bezel.position.set(ex, ey, L.hullD * 0.5 + 0.012 * S);
        bezelGeo.dispose();
        const lens = makeMesh(`spider_eye_lens_${tag}`, new THREE.SphereGeometry(rEye * 0.88, 10, 8), matGlow, false);
        lens.scale.set(1, 1, 0.55);
        lens.position.set(ex, ey, L.hullD * 0.5 + 0.045 * S);
        chassisPivot.add(bezel, lens);
    }

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const browPlate = makeMesh(`front_brow_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.05 * S, 0.22 * S, 0.015 * S, 2, 2.5), 0.1), matTrim);
        browPlate.position.set(sgn * 0.22 * S, 0.14 * S, L.hullD * 0.5 - 0.06 * S);
        browPlate.rotation.z = -sgn * 0.18;
        const mandible = makeMesh(`front_mandible_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.09 * S, 0.26 * S, 0.018 * S, 2, 2.5), 0.1), matFrame);
        mandible.position.set(sgn * 0.16 * S, -0.08 * S, L.hullD * 0.5 + 0.08 * S);
        mandible.rotation.y = -sgn * 0.26;
        chassisPivot.add(browPlate, mandible);
    }

    const leftPannier = makeMesh('chassis_asymm_pannier_l', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.44 * S, 0.025 * S, 2, 2.5), 0.1), matTrim);
    leftPannier.position.set(L.hullW * 0.5 + 0.03 * S, 0.04 * S, -0.06 * S);
    chassisPivot.add(leftPannier);

    const abdomenShell = markNamedPart(makeMesh('abdomen_reactor_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.abdW, L.abdH, L.abdD, 0.06 * S, 2, smoothVal, 0.82), 0.12), matArmor));
    abdomenShell.position.set(0, 0.04 * S, L.abdZ);
    const abdomenSpine = makeMesh('abdomen_spine_trim', makeRoundedBox(0.24 * S, 0.07 * S, L.abdD * 0.78, 0.018 * S, 2, 2.5), matTrim);
    abdomenSpine.position.set(0, L.abdH * 0.5 + 0.035 * S, L.abdZ - 0.02 * S);
    const abdomenVent = makeMesh('abdomen_rear_vent', makeRecessedPanel(0.46 * S, 0.16 * S, 0.09 * S, 0.024 * S, 0.045 * S, 0.008 * S, { upAxis: '-z' }), matFrame);
    abdomenVent.position.set(0, 0.03 * S, L.abdZ - L.abdD * 0.5 - 0.01 * S);
    const rightCooler = makeMesh('abdomen_asymm_cooler_r', makeRecessedPanel(0.10 * S, 0.14 * S, 0.36 * S, 0.02 * S, 0.035 * S, 0.008 * S, { upAxis: '-x' }), matFrame);
    rightCooler.position.set(-L.abdW * 0.5 - 0.01 * S, 0.02 * S, L.abdZ);
    chassisPivot.add(abdomenShell, abdomenSpine, abdomenVent, rightCooler);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, 0.03 * S, L.abdZ - L.abdD * 0.5 + 0.02 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const reactorCore = makeMesh('reactor_core_cell', makeRoundedBox(0.32 * S, 0.09 * S, 0.06 * S, 0.018 * S, 2, 2.5), matGlow, false);
    corePivot.add(reactorCore);

    let sampleLegLen = 1.15 * S;
    const legSpecs = [
        ['l', 1, 38, 0.96],
        ['l', 2, 90, 1.02],
        ['l', 3, 142, 0.98],
        ['r', 1, -38, 0.96],
        ['r', 2, -90, 1.02],
        ['r', 3, -142, 0.98]
    ];

    for (const [side, idx, degA, reachMul] of legSpecs) {
        const rad = (degA * Math.PI) / 180;
        const sx = Math.sin(rad);
        const cz = Math.cos(rad);
        const leg = buildMechanicalLeg(`leg_${side}${idx}`, chassisPivot, {
            coxaPos: [sx * L.rCoxa, -0.04 * S, cz * L.rCoxa * 1.05],
            kneePos: [sx * L.rKnee * reachMul, 0.34 * S, cz * L.rKnee * reachMul],
            footPos: [sx * L.rFoot * reachMul, -L.hipY + L.footSoleH, cz * L.rFoot * reachMul]
        });
        sampleLegLen = leg.legLength;

        const coxaDrum = makeMesh(`coxa_drum_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.18 * S, 0.22 * S, 0.035 * S, 2, 2.5), 0.08), matFrame);
        leg.coxaPivot.add(coxaDrum);

        makeStrutBetween(`femur_strut_${side}${idx}`, [0, 0, 0], leg.femurEndLocal, [0.075 * S, 0.062 * S], matFrame, { parent: leg.femurHost });
        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurArmor = makeMesh(`femur_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.13 * S, leg.femurLength * 0.72, 0.028 * S, 2, smoothVal), 0.12), matArmor);
        femurArmor.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.042 * S, leg.femurEndLocal[2] * 0.5);
        femurArmor.rotation.x = femurPitch;
        const femurStrip = makeMesh(`femur_trim_${side}${idx}`, makeRoundedBox(0.06 * S, 0.035 * S, leg.femurLength * 0.48, 0.01 * S, 1, 2.4), matTrim);
        femurStrip.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.108 * S, leg.femurEndLocal[2] * 0.5);
        femurStrip.rotation.x = femurPitch;
        leg.femurHost.add(femurArmor, femurStrip);

        const kneeDrum = makeMesh(`knee_drum_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.17 * S, 0.19 * S, 0.035 * S, 2, 2.5), 0.08), matFrame);
        const kneeShield = makeMesh(`knee_shield_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.20 * S, 0.10 * S, 0.025 * S, 2, smoothVal, 0.78), 0.12), matArmor);
        kneeShield.position.set(0, 0.04 * S, 0.10 * S);
        leg.kneePivot.add(kneeDrum, kneeShield);

        makeStrutBetween(`tibia_strut_${side}${idx}`, [0, 0, 0], leg.footEndLocal, [0.065 * S, 0.046 * S], matFrame, { parent: leg.kneePivot });
        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaGreave = makeMesh(`tibia_greave_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, leg.tibiaLength * 0.56, 0.13 * S, 0.024 * S, 2, smoothVal, 0.82), 0.12), matArmor);
        tibiaGreave.position.set(leg.footEndLocal[0] * 0.5, leg.footEndLocal[1] * 0.52, leg.footEndLocal[2] * 0.5 + 0.045 * S);
        tibiaGreave.rotation.x = -tibiaTilt;

        const footAnkle = makeMesh(`foot_ankle_${side}${idx}`, makeRoundedBox(0.18 * S, 0.09 * S, 0.24 * S, 0.024 * S, 2, 2.4), matFrame);
        footAnkle.position.set(leg.footEndLocal[0], leg.footEndLocal[1] + 0.025 * S, leg.footEndLocal[2]);
        const footSole = makeMesh(`foot_rubber_sole_${side}${idx}`, makeRoundedBox(0.22 * S, L.footSoleH * 1.4, 0.28 * S, 0.018 * S, 2, 2.3), matRubber);
        footSole.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - L.footSoleH * 0.3, leg.footEndLocal[2]);
        const footClaw = makeMesh(`foot_toe_claw_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.07 * S, 0.14 * S, 0.016 * S, 2, 2.4, 0.72), 0.1), matTrim);
        footClaw.position.set(leg.footEndLocal[0], leg.footEndLocal[1] + 0.005 * S, leg.footEndLocal[2] + 0.14 * S);
        leg.kneePivot.add(tibiaGreave, footAnkle, footSole, footClaw);

        buildTelescopingPiston(
            `knee_piston_${side}${idx}`,
            leg.femurHost,
            [0, leg.femurEndLocal[1] * 0.44 - 0.07 * S, leg.femurEndLocal[2] * 0.44],
            leg.kneePivot,
            [0, leg.footEndLocal[1] * 0.36, leg.footEndLocal[2] * 0.36],
            [0.034 * S, 0.020 * S],
            { cylinder: matFrame, rod: matChrome }
        );
    }

    const slewGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.055 * S], [0.29 * S, 0.088 * S], [0, 0.088 * S]
    ], 18);
    const slewRing = makeMesh('turret_slew_ring', slewGeo, matFrame);
    slewRing.position.set(0, L.hullH * 0.5 + 0.02 * S, L.turretZ);
    chassisPivot.add(slewRing);
    slewGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretHull = markNamedPart(makeMesh('turret_main_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.05 * S, 2, smoothVal, 0.86), 0.12), matArmor));
    const turretDeck = makeMesh('turret_top_hatch', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.68, 0.065 * S, L.turretD * 0.64, 0.02 * S, 2, 2.5), 0.08), matTrim);
    turretDeck.position.set(0, L.turretH * 0.5 + 0.022 * S, -0.04 * S);
    const turretRearVent = makeMesh('turret_rear_radiator', makeRecessedPanel(0.44 * S, 0.16 * S, 0.09 * S, 0.022 * S, 0.04 * S, 0.008 * S, { upAxis: '-z' }), matFrame);
    turretRearVent.position.set(0, 0.01 * S, -L.turretD * 0.5 - 0.01 * S);

    const opticPod = makeMesh('turret_optic_housing', makeRoundedBox(0.18 * S, 0.14 * S, 0.24 * S, 0.025 * S, 2, 2.5), matFrame);
    opticPod.position.set(-0.24 * S, L.turretH * 0.5 + 0.075 * S, 0.18 * S);
    const opticGlass = makeMesh('turret_optic_lens', makeRoundedBox(0.12 * S, 0.08 * S, 0.04 * S, 0.012 * S, 1, 2.4), matOptic, false);
    opticGlass.position.set(-0.24 * S, L.turretH * 0.5 + 0.075 * S, 0.295 * S);
    const opticGlow = makeMesh('turret_optic_targeter', makeRoundedBox(0.05 * S, 0.03 * S, 0.02 * S, 0.006 * S, 1, 2.4), matGlow, false);
    opticGlow.position.set(-0.24 * S, L.turretH * 0.5 + 0.075 * S, 0.312 * S);
    turretYaw.add(turretHull, turretDeck, turretRearVent, opticPod, opticGlass, opticGlow);

    mountSurfaceDecal('turret_unit_marking', turretDeck, matUnitDecal, [0.34 * S, 0.34 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: turretYaw
    });

    if (hasRadarArray) {
        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', turretYaw, [0.24 * S, L.turretH * 0.5 + 0.04 * S, -0.24 * S], {
            role: 'radar_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        }));
        const radarOffset = makeOffsetGroup(radarPivot, 'radar_tilt_offset', [-0.22, 0, 0], [0, 0, 0]);
        const mast = makeMesh('radar_mast', makeRoundedBox(0.045 * S, 0.22 * S, 0.045 * S, 0.012 * S, 1, 2.4), matFrame);
        mast.position.set(0, 0.10 * S, 0);
        const dishBack = makeMesh('radar_dish_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.045 * S, 0.016 * S, 2, 2.5), 0.1), matTrim);
        dishBack.position.set(0, 0.24 * S, 0.01 * S);
        const dishEmitter = makeMesh('radar_dish_emitter', makeRoundedBox(0.05 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.4), matGlow, false);
        dishEmitter.position.set(0, 0.24 * S, 0.05 * S);
        radarOffset.add(mast, dishBack, dishEmitter);

        const whipAnt = makeMesh('turret_comms_whip', makeRoundedBox(0.022 * S, 0.44 * S, 0.022 * S, 0.006 * S, 1, 2.4), matChrome);
        whipAnt.position.set(0.32 * S, L.turretH * 0.5 + 0.21 * S, -0.34 * S);
        turretYaw.add(whipAnt);
    }

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.03 * S, L.turretD * 0.5 - 0.06 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));
    const mantlet = makeMesh('cannon_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.20 * S, 0.22 * S, 0.035 * S, 2, 2.5), 0.1), matFrame);
    barrelPitch.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.20 * S, 0] }
    }));
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.058 * S, L.barrelLen * 0.55], [0.048 * S, L.barrelLen],
        [0.066 * S, L.barrelLen + 0.03 * S], [0.066 * S, L.barrelLen + 0.11 * S], [0, L.barrelLen + 0.11 * S]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const mainBarrel = markNamedPart(makeMesh('rail_cannon_barrel', barrelGeo, matFrame));
    barrelGeo.dispose();

    const shroud = makeMesh('rail_cannon_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.15 * S, L.barrelLen * 0.62, 0.025 * S, 2, 2.5), 0.1), matArmor);
    shroud.position.set(0, 0.01 * S, L.barrelLen * 0.34);
    const railStrip = makeMesh('rail_cannon_charge_strip', makeRoundedBox(0.175 * S, 0.026 * S, L.barrelLen * 0.48, 0.006 * S, 1, 2.4), matGlow, false);
    railStrip.position.set(0, 0.01 * S, L.barrelLen * 0.36);
    const muzzleCollar = makeMesh('rail_muzzle_collar', makeRoundedBox(0.11 * S, 0.11 * S, 0.10 * S, 0.02 * S, 2, 2.4), matChrome);
    muzzleCollar.position.set(0, 0, L.barrelLen + 0.06 * S);
    recoilPivot.add(mainBarrel, shroud, railStrip, muzzleCollar);

    if (hasMissilePods) {
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const bracket = makeMesh(`missile_bracket_${sideTag}`, makeRoundedBox(0.14 * S, 0.09 * S, 0.18 * S, 0.018 * S, 1, 2.4), matFrame);
            bracket.position.set(sgn * (L.turretW * 0.5 + 0.03 * S), 0.05 * S, -0.06 * S);
            const pod = markNamedPart(makeMesh(`missile_pod_${sideTag}`, makeRecessedPanel(0.24 * S, 0.24 * S, 0.42 * S, 0.028 * S, 0.075 * S, 0.012 * S), matArmor));
            pod.position.set(sgn * (L.turretW * 0.5 + 0.17 * S), 0.07 * S, -0.04 * S);
            turretYaw.add(bracket, pod);

            for (const mx of [-0.048 * S, 0.048 * S]) {
                for (const my of [-0.048 * S, 0.048 * S]) {
                    const cap = makeMesh(`missile_tip_${sideTag}_${mx > 0 ? 'o' : 'i'}_${my > 0 ? 'u' : 'd'}`, new THREE.SphereGeometry(0.032 * S, 8, 6), matTrim);
                    cap.position.set(sgn * (L.turretW * 0.5 + 0.17 * S) + mx, 0.07 * S + my, 0.145 * S);
                    turretYaw.add(cap);
                }
            }
        }
    }

    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.13 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_l', chassisPivot, [0.14 * S, 0.03 * S, L.abdZ - L.abdD * 0.5 - 0.04 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', chassisPivot, [-0.14 * S, 0.03 * S, L.abdZ - L.abdD * 0.5 - 0.04 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('pintle_mount', turretYaw, [0, L.turretH * 0.5 + 0.06 * S, -0.04 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addAutoCollider([upperCarapace, lowerFrame], { name: 'col_spider_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(abdomenShell, { name: 'col_spider_abdomen', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretHull, { name: 'col_spider_turret', type: 'box', parentNode: turretYaw, layer: 'vehicle' });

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
            stridePhaseCount: 6
        }
    });
}