// Asset: tactical_combat_walker | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: rotary_mechanism (4-leg articulated walker + 360 turret)
// Features: Dual-layer PBR armor/frame, telescoping knee pistons, openable hatch & missile pod lids, 512px unit decals

export const meta = {
    id: 'tactical_combat_walker',
    name: 'Tactical Combat Walker',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'rotating_turret', 'articulated_walker', 'openable_hatch'],
    sceneTags: ['walker', 'mech', 'quadruped', 'scifi', 'military', 'turret'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_vanguard', options: ['olive_vanguard', 'arctic_recon', 'sandstorm_siege', 'obsidian_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Walker',
            values: { colorway: 'olive_vanguard', accentColor: '', legSpread: 1.0, hasMissilePods: true, openAmount: 0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout',
            values: { colorway: 'arctic_recon', accentColor: '', legSpread: 0.85, hasMissilePods: false, openAmount: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Siege Titan',
            values: { colorway: 'sandstorm_siege', accentColor: '', legSpread: 1.2, hasMissilePods: true, openAmount: 0.25, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Ops Combat',
            values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', legSpread: 1.05, hasMissilePods: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Recon Striker',
            values: { colorway: 'arctic_recon', accentColor: '#FF9E2C', legSpread: 1.15, hasMissilePods: false, openAmount: 0, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['heavy_plasma_turret', 'mech_repair_gantry', 'scifi_ammo_crate', 'recon_hover_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildMechanicalLeg, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_vanguard', 'arctic_recon', 'sandstorm_siege', 'obsidian_stealth'], 'olive_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, hasMissilePods, openAmount, nightMode, scale: S });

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
        olive_vanguard: { armor: '#556B45', trim: '#7A8C68', frame: '#2B313B', chrome: '#BCC8D4', rubber: '#23272E', glass: '#7BC8E8', glow: '#FF9E2C', warhead: '#C93B4B' },
        arctic_recon: { armor: '#DCE4EC', trim: '#8FA3B5', frame: '#343C47', chrome: '#C8D4E0', rubber: '#262B33', glass: '#8FD3F4', glow: '#00E5FF', warhead: '#E06D32' },
        sandstorm_siege: { armor: '#C9A875', trim: '#8B714D', frame: '#2E323A', chrome: '#D4A24C', rubber: '#252422', glass: '#92C7CF', glow: '#FF7A29', warhead: '#B8333D' },
        obsidian_stealth: { armor: '#353C48', trim: '#4D5768', frame: '#1F232B', chrome: '#9BA8B8', rubber: '#181B21', glass: '#4F9EC4', glow: '#00E5FF', warhead: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_vanguard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 1.08 * S,
        hullW: 1.18 * S,
        hullH: 0.44 * S,
        hullD: 1.32 * S,
        rCoxa: 0.64 * S,
        rKnee: 1.18 * S * legSpread,
        rFoot: 1.56 * S * legSpread,
        slewY: 0.22 * S,
        turretY: 0.46 * S,
        turretZ: -0.06 * S,
        rSlew: 0.36 * S,
        barrelLen: 1.32 * S,
        recoilStroke: 0.22 * S,
        footSoleH: 0.05 * S,
        footBodyH: 0.085 * S
    });

    const matArmor = makeMat('mat_walker_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.25,
        metalness: 0.24,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_walker_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.33,
        metalness: 0.20,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_walker_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_walker_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_walker_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_walker_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.62,
        depthWrite: false
    });
    const matWarhead = makeMat('mat_walker_warhead', 'cloth_accent', {
        color: pal.warhead,
        roughness: 0.36,
        metalness: 0.14
    });
    const matGlow = makeMat('mat_walker_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalUnit = makeCanvasDecal('mat_walker_unit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 28, 34, 0.72)';
        ctx.fillRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#E8EDF2';
        ctx.lineWidth = 10;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#FF9E2C';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(42 + i * 74, h - 78);
            ctx.lineTo(80 + i * 74, h - 78);
            ctx.lineTo(62 + i * 74, h - 42);
            ctx.lineTo(24 + i * 74, h - 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 118px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WK-04', w * 0.5, h * 0.40, w - 84);
        ctx.font = 'bold 42px sans-serif';
        ctx.fillStyle = '#CFD8E3';
        ctx.fillText('VANGUARD DIVISION', w * 0.5, h * 0.66, w - 96);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_vanguard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_walker_armor) matByName.mat_walker_armor.color.set(p.armor);
        if (matByName.mat_walker_trim) matByName.mat_walker_trim.color.set(p.trim);
        if (matByName.mat_walker_frame) matByName.mat_walker_frame.color.set(p.frame);
        if (matByName.mat_walker_chrome) matByName.mat_walker_chrome.color.set(p.chrome);
        if (matByName.mat_walker_warhead) matByName.mat_walker_warhead.color.set(p.warhead);
        if (matByName.mat_walker_glow) {
            matByName.mat_walker_glow.color.set(g);
            setDayEmissive(matByName.mat_walker_glow, g, 0.32);
            setNightEmissive(matByName.mat_walker_glow, g, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-15, 15], z: [-12, 12] }
    }));

    const hullCore = makeMesh('chassis_core_tub', makeRoundedBox(L.hullW * 0.88, L.hullH * 0.68, L.hullD * 0.90, 0.04 * S, 2, 2.4), matFrame);
    hullCore.position.set(0, -0.09 * S, 0);
    chassisPivot.add(hullCore);

    const hullMain = markNamedPart(makeMesh('chassis_upper_armor', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH * 0.86, L.hullD, 0.055 * S, 2, 2.55, 0.92), 0.12), matArmor));
    hullMain.position.set(0, 0.03 * S, 0);
    chassisPivot.add(hullMain);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`chassis_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.62 * S, 0.03 * S, 2, 2.5), 0.12), matTrim);
        cheek.position.set(sgn * (L.hullW * 0.5 + 0.02 * S), 0.02 * S, 0.04 * S);
        chassisPivot.add(cheek);

        const towHook = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.06 * S, 0.07 * S, 0.12 * S, 0.015 * S, 1, 2.4), matChrome);
        towHook.position.set(sgn * 0.36 * S, -0.10 * S, L.hullD * 0.5 + 0.02 * S);
        chassisPivot.add(towHook);

        const headlampHousing = makeMesh(`headlamp_housing_${tag}`, makeRoundedBox(0.11 * S, 0.08 * S, 0.09 * S, 0.018 * S, 2, 2.5), matFrame);
        headlampHousing.position.set(sgn * 0.38 * S, 0.06 * S, L.hullD * 0.5 - 0.01 * S);
        const headlampLens = makeMesh(`headlamp_lens_${tag}`, makeRoundedBox(0.075 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.4), matGlow, false);
        headlampLens.position.set(sgn * 0.38 * S, 0.06 * S, L.hullD * 0.5 + 0.035 * S);
        chassisPivot.add(headlampHousing, headlampLens);
    }

    const frontBay = makeMesh('cockpit_sensor_bay', makeRecessedPanel(0.46 * S, 0.18 * S, 0.12 * S, 0.028 * S, 0.06 * S, 0.01 * S), matFrame);
    frontBay.position.set(0, 0.04 * S, L.hullD * 0.5 - 0.02 * S);
    const frontVisorGlow = makeMesh('cockpit_visor_core', makeRoundedBox(0.36 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.4), matGlow, false);
    frontVisorGlow.position.set(0, 0.04 * S, L.hullD * 0.5 + 0.012 * S);
    const frontVisorGlass = makeMesh('cockpit_visor_glass', makeRoundedBox(0.40 * S, 0.11 * S, 0.03 * S, 0.01 * S, 1, 2.4), matGlass, false);
    frontVisorGlass.position.set(0, 0.04 * S, L.hullD * 0.5 + 0.034 * S);
    chassisPivot.add(frontBay, frontVisorGlow, frontVisorGlass);

    const hatchRecess = makeMesh('hatch_avionics_bay', makeRecessedPanel(0.38 * S, 0.10 * S, 0.32 * S, 0.03 * S, 0.06 * S, 0.01 * S, { upAxis: '+y' }), matFrame);
    hatchRecess.position.set(0, L.hullH * 0.44 + 0.01 * S, 0.42 * S);
    const avionicsCore = makeMesh('hatch_avionics_core', makeRoundedBox(0.20 * S, 0.04 * S, 0.16 * S, 0.008 * S, 1, 2.4), matGlow, false);
    avionicsCore.position.set(0, L.hullH * 0.44 + 0.015 * S, 0.42 * S);
    chassisPivot.add(hatchRecess, avionicsCore);

    const cockpitHatchPivot = markNamedPart(mountPivotAtLocal('cockpit_hatch_pivot', chassisPivot, [0, L.hullH * 0.48 + 0.03 * S, 0.27 * S], {
        role: 'hatch_lid',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-75, 0] },
        defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(cockpitHatchPivot, 'cockpit_hatch_offset', { rot: [-openAmount * 1.18, 0, 0] });
    const hatchLid = makeMesh('cockpit_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.055 * S, 0.30 * S, 0.014 * S, 2, 2.5), 0.12), matTrim);
    hatchLid.position.set(0, 0.02 * S, 0.15 * S);
    const hatchHandle = makeMesh('cockpit_hatch_handle', makeRoundedBox(0.14 * S, 0.025 * S, 0.03 * S, 0.006 * S, 1, 2.4), matChrome);
    hatchHandle.position.set(0, 0.055 * S, 0.24 * S);
    hatchOffset.add(hatchLid, hatchHandle);

    const rearGrille = makeMesh('chassis_rear_radiator', makeRecessedPanel(0.66 * S, 0.22 * S, 0.12 * S, 0.03 * S, 0.06 * S, 0.01 * S), matFrame);
    rearGrille.rotation.y = Math.PI;
    rearGrille.position.set(0, 0.01 * S, -L.hullD * 0.5 + 0.02 * S);
    chassisPivot.add(rearGrille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const reactorBar = makeMesh(`reactor_vent_glow_${tag}`, makeRoundedBox(0.22 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.4), matGlow, false);
        reactorBar.position.set(sgn * 0.16 * S, 0.01 * S, -L.hullD * 0.5 - 0.015 * S);
        const exhaustGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.058 * S, 0.04 * S], [0.045 * S, 0.24 * S], [0.055 * S, 0.26 * S], [0, 0.26 * S]], 12);
        const exhaustPipe = makeMesh(`rear_exhaust_${tag}`, exhaustGeo, matFrame);
        exhaustPipe.position.set(sgn * 0.42 * S, 0.06 * S, -L.hullD * 0.5 - 0.04 * S);
        exhaustPipe.rotation.x = -0.52;
        chassisPivot.add(reactorBar, exhaustPipe);
        exhaustGeo.dispose();
    }

    const auxCanisterGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.085 * S, 0.04 * S], [0.085 * S, 0.28 * S], [0.072 * S, 0.32 * S], [0, 0.32 * S]], 14);
    const auxCanister = makeMesh('rear_aux_canister_r', auxCanisterGeo, matTrim);
    auxCanister.rotation.z = Math.PI * 0.5;
    auxCanister.position.set(-0.22 * S, -0.14 * S, -L.hullD * 0.5 - 0.04 * S);
    chassisPivot.add(auxCanister);
    auxCanisterGeo.dispose();

    const deckPlate = makeMesh('chassis_top_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.06 * S, 0.96 * S, 0.02 * S, 2, 2.5), 0.10), matTrim);
    deckPlate.position.set(0, L.hullH * 0.44 + 0.02 * S, -0.06 * S);
    chassisPivot.add(deckPlate);

    let sampleLegLen = 1.15 * S;
    const legSpecs = [
        ['l', 1, 42],
        ['l', 2, 138],
        ['r', 1, -42],
        ['r', 2, -138]
    ];
    for (const [side, idx, degA] of legSpecs) {
        const rad = (degA * Math.PI) / 180;
        const sx = Math.sin(rad);
        const cz = Math.cos(rad);
        const leg = buildMechanicalLeg(`leg_${side}${idx}`, chassisPivot, {
            coxaPos: [sx * L.rCoxa, -0.04 * S, cz * L.rCoxa],
            kneePos: [sx * L.rKnee, 0.34 * S, cz * L.rKnee],
            footPos: [sx * L.rFoot, -L.hipY + L.footSoleH + L.footBodyH * 0.5, cz * L.rFoot]
        });
        sampleLegLen = leg.legLength;

        const coxaHousing = makeMesh(`coxa_housing_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.038 * S, 2, 2.55), 0.12), matFrame);
        const coxaCap = makeMesh(`coxa_cap_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.018 * S, 2, 2.5), 0.10), matTrim);
        coxaCap.position.set(0, 0.12 * S, 0);
        leg.coxaPivot.add(coxaHousing, coxaCap);

        makeStrutBetween(`femur_strut_${side}${idx}`, [0, 0, 0], leg.femurEndLocal, [0.092 * S, 0.076 * S], matFrame, { parent: leg.femurHost });
        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurArmor = makeMesh(`femur_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.16 * S, leg.femurLength * 0.72, 0.032 * S, 2, 2.55), 0.12), matArmor);
        femurArmor.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.045 * S, leg.femurEndLocal[2] * 0.5);
        femurArmor.rotation.x = femurPitch;
        const femurTrim = makeMesh(`femur_trim_${side}${idx}`, makeRoundedBox(0.13 * S, 0.045 * S, leg.femurLength * 0.48, 0.012 * S, 2, 2.4), matTrim);
        femurTrim.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.135 * S, leg.femurEndLocal[2] * 0.5);
        femurTrim.rotation.x = femurPitch;
        leg.femurHost.add(femurArmor, femurTrim);

        const kneeDrumGeo = makeLatheProfile([[0, -0.12 * S], [0.105 * S, -0.12 * S], [0.115 * S, -0.09 * S], [0.115 * S, 0.09 * S], [0.105 * S, 0.12 * S], [0, 0.12 * S]], 14);
        kneeDrumGeo.rotateZ(Math.PI * 0.5);
        const kneeDrum = makeMesh(`knee_drum_${side}${idx}`, kneeDrumGeo, matFrame);
        const kneeShield = makeMesh(`knee_shield_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.22 * S, 0.18 * S, 0.035 * S, 2, 2.55), 0.12), matArmor);
        kneeShield.position.set(0, 0.055 * S, 0.07 * S);
        leg.kneePivot.add(kneeDrum, kneeShield);
        kneeDrumGeo.dispose();

        makeStrutBetween(`tibia_strut_${side}${idx}`, [0, 0, 0], leg.footEndLocal, [0.078 * S, 0.058 * S], matFrame, { parent: leg.kneePivot });
        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaGreave = makeMesh(`tibia_greave_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, leg.tibiaLength * 0.58, 0.16 * S, 0.028 * S, 2, 2.55), 0.12), matArmor);
        tibiaGreave.position.set(leg.footEndLocal[0] * 0.5, leg.footEndLocal[1] * 0.5, leg.footEndLocal[2] * 0.5 + 0.055 * S);
        tibiaGreave.rotation.x = -tibiaTilt;

        const fx = leg.footEndLocal[0];
        const fy = leg.footEndLocal[1];
        const fz = leg.footEndLocal[2];
        const footBody = makeMesh(`foot_body_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, L.footBodyH, 0.30 * S, 0.024 * S, 2, 2.5), 0.10), matFrame);
        footBody.position.set(fx, fy, fz);
        const footTread = makeMesh(`foot_tread_${side}${idx}`, makeRoundedBox(0.28 * S, L.footSoleH, 0.34 * S, 0.014 * S, 1, 2.4), matRubber);
        footTread.position.set(fx, fy - L.footBodyH * 0.5 - L.footSoleH * 0.5 + 0.004 * S, fz);
        const toeFwd = makeMesh(`foot_toe_fwd_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.07 * S, 0.14 * S, 0.02 * S, 2, 2.5), 0.12), matArmor);
        toeFwd.position.set(fx, fy - 0.01 * S, fz + 0.16 * S);
        const toeAft = makeMesh(`foot_toe_aft_${side}${idx}`, makeRoundedBox(0.16 * S, 0.065 * S, 0.11 * S, 0.018 * S, 2, 2.5), matTrim);
        toeAft.position.set(fx, fy - 0.012 * S, fz - 0.15 * S);
        leg.kneePivot.add(tibiaGreave, footBody, footTread, toeFwd, toeAft);

        buildTelescopingPiston(
            `knee_piston_${side}${idx}`,
            leg.femurHost,
            [0, leg.femurEndLocal[1] * 0.44 - 0.085 * S, leg.femurEndLocal[2] * 0.44],
            leg.kneePivot,
            [0, leg.footEndLocal[1] * 0.38, leg.footEndLocal[2] * 0.38],
            [0.038 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome }
        );
    }

    const slewRingGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew, 0],
        [L.rSlew, 0.065 * S],
        [L.rSlew * 0.88, 0.095 * S],
        [L.rSlew * 0.82, 0.11 * S],
        [0, 0.11 * S]
    ], 20);
    const slewRing = makeMesh('turret_slew_ring', slewRingGeo, matFrame);
    slewRing.position.set(0, L.slewY, L.turretZ);
    chassisPivot.add(slewRing);
    slewRingGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const turretHousing = markNamedPart(makeMesh('turret_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.82 * S, 0.36 * S, 0.94 * S, 0.055 * S, 2, 2.55, 0.92), 0.12), matArmor));
    turretYaw.add(turretHousing);

    mountSurfaceDecal('turret_unit_decal_l', turretHousing, decalUnit, [0.34 * S, 0.17 * S], {
        face: '+x',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: turretYaw
    });
    mountSurfaceDecal('turret_unit_decal_r', turretHousing, decalUnit, [0.34 * S, 0.17 * S], {
        face: '-x',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: turretYaw
    });

    const turretCupolaGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.17 * S, 0.055 * S],
        [0.13 * S, 0.08 * S],
        [0, 0.08 * S]
    ], 16);
    const turretCupola = makeMesh('turret_commander_cupola', turretCupolaGeo, matTrim);
    turretCupola.position.set(-0.14 * S, 0.175 * S, -0.06 * S);
    turretYaw.add(turretCupola);
    turretCupolaGeo.dispose();

    const opticBase = makeMesh('turret_optic_pod', makeRecessedPanel(0.20 * S, 0.15 * S, 0.24 * S, 0.028 * S, 0.06 * S, 0.01 * S), matFrame);
    opticBase.position.set(0.24 * S, 0.23 * S, 0.18 * S);
    const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.11 * S, 0.07 * S, 0.03 * S, 0.008 * S, 1, 2.4), matGlow, false);
    opticLens.position.set(0.24 * S, 0.23 * S, 0.29 * S);
    const opticGlass = makeMesh('turret_optic_glass', makeRoundedBox(0.13 * S, 0.09 * S, 0.025 * S, 0.008 * S, 1, 2.4), matGlass, false);
    opticGlass.position.set(0.24 * S, 0.23 * S, 0.308 * S);
    turretYaw.add(opticBase, opticLens, opticGlass);

    const mastBase = makeMesh('turret_comms_base', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.015 * S, 1, 2.4), matFrame);
    mastBase.position.set(-0.30 * S, 0.19 * S, -0.32 * S);
    const mastWhip = makeMesh('turret_comms_mast', makeRoundedBox(0.024 * S, 0.48 * S, 0.024 * S, 0.006 * S, 1, 2.4), matChrome);
    mastWhip.position.set(-0.30 * S, 0.44 * S, -0.32 * S);
    const mastTip = makeMesh('turret_comms_beacon', makeRoundedBox(0.04 * S, 0.04 * S, 0.04 * S, 0.01 * S, 1, 2.4), matGlow, false);
    mastTip.position.set(-0.30 * S, 0.69 * S, -0.32 * S);
    turretYaw.add(mastBase, mastWhip, mastTip);

    const turretBustle = makeMesh('turret_rear_bustle', makeRecessedPanel(0.54 * S, 0.20 * S, 0.16 * S, 0.03 * S, 0.05 * S, 0.01 * S), matFrame);
    turretBustle.rotation.y = Math.PI;
    turretBustle.position.set(0, 0.02 * S, -0.50 * S);
    turretYaw.add(turretBustle);

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.04 * S, 0.42 * S], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 8] }
    }));

    const mantlet = makeMesh('cannon_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.24 * S, 0.035 * S, 2, 2.55), 0.12), matTrim);
    mantlet.position.set(0, 0, 0.04 * S);
    barrelPitch.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0.10 * S], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [0.088 * S, 0],
        [0.082 * S, 0.34 * S],
        [0.068 * S, 0.36 * S],
        [0.068 * S, 0.62 * S],
        [0.084 * S, 0.65 * S],
        [0.084 * S, 0.84 * S],
        [0.060 * S, 0.87 * S],
        [0.056 * S, L.barrelLen - 0.10 * S],
        [0.078 * S, L.barrelLen - 0.08 * S],
        [0.078 * S, L.barrelLen + 0.06 * S],
        [0.044 * S, L.barrelLen + 0.06 * S],
        [0, L.barrelLen + 0.04 * S]
    ], 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    const mainBarrel = makeMesh('main_cannon_barrel', barrelGeo, matFrame);
    recoilPivot.add(mainBarrel);
    barrelGeo.dispose();

    const recoilSleeveGeo = makeLatheProfile([[0, 0], [0.094 * S, 0], [0.094 * S, 0.18 * S], [0, 0.18 * S]], 14);
    recoilSleeveGeo.rotateX(Math.PI * 0.5);
    const recoilSleeve = makeMesh('cannon_recoil_sleeve', recoilSleeveGeo, matChrome);
    recoilSleeve.position.set(0, 0, 0.12 * S);
    recoilPivot.add(recoilSleeve);
    recoilSleeveGeo.dispose();

    if (hasMissilePods) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`missile_pylon_${tag}`, makeRoundedBox(0.14 * S, 0.10 * S, 0.22 * S, 0.018 * S, 1, 2.4), matFrame);
            pylon.position.set(sgn * 0.44 * S, 0.05 * S, -0.04 * S);
            const pod = makeMesh(`missile_pod_${tag}`, makeRecessedPanel(0.26 * S, 0.26 * S, 0.44 * S, 0.03 * S, 0.09 * S, 0.012 * S), matArmor);
            pod.position.set(sgn * 0.58 * S, 0.06 * S, -0.04 * S);
            turretYaw.add(pylon, pod);

            for (const row of [-0.052, 0.052]) {
                for (const col of [-0.052, 0.052]) {
                    const tipGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.045 * S], [0, 0.075 * S]], 10);
                    tipGeo.rotateX(Math.PI * 0.5);
                    const tip = makeMesh(`missile_tip_${tag}_${row > 0 ? 't' : 'b'}_${col > 0 ? 'i' : 'o'}`, tipGeo, matWarhead);
                    tip.position.set(sgn * 0.58 * S + col * S, 0.06 * S + row * S, 0.12 * S);
                    turretYaw.add(tip);
                    tipGeo.dispose();
                }
            }

            const podLidPivot = markNamedPart(mountPivotAtLocal(`pod_lid_${tag}_pivot`, turretYaw, [sgn * 0.58 * S, 0.185 * S, 0.175 * S], {
                role: 'pod_cover',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: [-95, 0] },
                defaultOpenRatio: openAmount
            }));
            const podLidOffset = makeOffsetGroup(podLidPivot, `pod_lid_${tag}_offset`, { rot: [-openAmount * 1.45, 0, 0] });
            const podLid = makeMesh(`missile_pod_lid_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.035 * S, 0.01 * S, 2, 2.5), 0.10), matTrim);
            podLid.position.set(0, -0.12 * S, 0.015 * S);
            podLidOffset.add(podLid);
        }
    }

    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.10 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('top_mount', turretYaw, [0, 0.24 * S, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('back_mount', chassisPivot, [0, 0.02 * S, -L.hullD * 0.52], [0, Math.PI, 0], { accepts: ['backpack', 'pipe_port'] });

    addAutoCollider(chassisPivot, { name: 'col_walker_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_walker_turret', type: 'box', parentNode: turretYaw, layer: 'vehicle' });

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