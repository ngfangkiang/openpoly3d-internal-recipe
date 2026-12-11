// Asset: mech_pile_driver | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: biped_humanoid (lite_11 / standard_15)
// Features: Hydraulic arm-mounted pile driver (prismatic_slide), knee/arm telescoping pistons, asymmetric ramming shield, 512px hazard decals

export const meta = {
    id: 'mech_pile_driver',
    name: 'Mech Pile Driver',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'hydraulic_pile_driver', 'articulated_biped'],
    sceneTags: ['mech', 'pile_driver', 'industrial', 'siege', 'mecha', 'brawler'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'iron_bastion', 'crimson_breaker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasShoulderShield: { type: 'boolean', group: 'structure', default: true },
        pileDriveStroke: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Siege Unit',
            values: { colorway: 'hazard_amber', accentColor: '', armorBulk: 1.0, hasShoulderShield: true, pileDriveStroke: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Breacher',
            values: { colorway: 'iron_bastion', accentColor: '', armorBulk: 0.85, hasShoulderShield: false, pileDriveStroke: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Crimson Juggernaut',
            values: { colorway: 'crimson_breaker', accentColor: '', armorBulk: 1.2, hasShoulderShield: true, pileDriveStroke: 0.5, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Strike Full Extension',
            values: { colorway: 'hazard_amber', accentColor: '#00E5FF', armorBulk: 1.05, hasShoulderShield: true, pileDriveStroke: 1.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Assault Frame',
            values: { colorway: 'iron_bastion', accentColor: '#FF9E2C', armorBulk: 1.1, hasShoulderShield: false, pileDriveStroke: 0.8, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_siege_mech', 'hydraulic_ram_drone', 'mecha_repair_gantry', 'industrial_power_core'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildHumanoidRigTrunk, makeSkinnedLimb, buildVinylMittenHand,
        makeHelmetShell, makeHelmetVisor, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'iron_bastion', 'crimson_breaker'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasShoulderShield = options.hasShoulderShield !== undefined ? Boolean(options.hasShoulderShield) : true;
    const pileDriveStroke = clamp(options.pileDriveStroke, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasShoulderShield, pileDriveStroke, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_amber: { armor: '#E09A24', trim: '#323842', frame: '#262B33', chrome: '#C4D0DC', brass: '#D4A24C', glow: '#00E5FF' },
        iron_bastion: { armor: '#687686', trim: '#2B313B', frame: '#20252D', chrome: '#CFD9E3', brass: '#CFA052', glow: '#FF9E2C' },
        crimson_breaker: { armor: '#B8333D', trim: '#2A2730', frame: '#1F2229', chrome: '#C8D3DE', brass: '#D9A84E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const footH = 0.14 * S;
    const upperLegLen = 0.50 * S;
    const lowerLegLen = 0.50 * S;
    const hipY = footH + upperLegLen + lowerLegLen;
    const torsoH = 0.80 * S;
    const torsoW = 0.86 * S * armorBulk;
    const torsoD = 0.64 * S * armorBulk;
    const headH = 0.60 * S;
    const upperArmLen = 0.44 * S;
    const lowerArmLen = 0.46 * S;
    const shoulderX = torsoW * 0.5 + 0.18 * S;
    const shoulderLocalY = torsoH - 0.14 * S;

    const L = strictLayout({
        S,
        armorBulk,
        footH,
        upperLegLen,
        lowerLegLen,
        legLength: upperLegLen + lowerLegLen,
        hipY,
        hipX: 0.25 * S * Math.min(1.08, armorBulk),
        torsoLocalY: 0.15 * S,
        chestLocalY: 0.32 * S,
        neckLocalY: torsoH + 0.02 * S,
        chestToNeckY: torsoH - 0.30 * S,
        torsoH,
        torsoW,
        torsoD,
        headH,
        upperArmLen,
        lowerArmLen,
        shoulderX,
        shoulderLocalY,
        pileStrokeMax: 0.66 * S,
        pileDriveOffsetZ: pileDriveStroke * 0.66 * S,
        hasShoulderShield: hasShoulderShield ? 1 : 0
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.26, metalness: 0.24, hdrMetalness: 0.42, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.58, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.48, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_mech_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: '#25282E', roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mech_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matChestDecal = makeCanvasDecal('mat_chest_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(0, h * 0.72, w, h * 0.28);
        ctx.fillStyle = '#F2B824';
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 64, h);
            ctx.lineTo(i * 64 + 30, h);
            ctx.lineTo(i * 64 + 58, h * 0.72);
            ctx.lineTo(i * 64 + 28, h * 0.72);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h * 0.62);
        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 110px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PD-07', w * 0.5, h * 0.34, w - 80);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = '#E5B842';
        ctx.fillText('HEAVY RAM UNIT', w * 0.5, h * 0.57, w - 80);
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.10 });

    const matHazardBand = makeCanvasDecal('mat_pile_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1A1E24';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B824';
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 64, h);
            ctx.lineTo(i * 64 + 32, h);
            ctx.lineTo(i * 64 + 78, 0);
            ctx.lineTo(i * 64 + 46, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1A1E24';
        ctx.fillRect(0, h * 0.38, w, h * 0.24);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION // 900kN', w * 0.5, h * 0.5, w - 40);
    }, { width: 512, height: 256, roughness: 0.40, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_brass) matByName.mat_mech_brass.color.set(p.brass);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.42);
            setNightEmissive(matByName.mat_mech_glow, g, 1.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // --- Pelvis & Waist (hipsPivot) ---
    const pelvisCore = markNamedPart(makeMesh(
        'mech_pelvis_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.68, 0.24 * S, L.torsoD * 0.72, 0.036 * S, 2, 2.55)),
        matFrame
    ));
    pelvisCore.position.set(0, 0.02 * S, 0);
    trunk.hipsPivot.add(pelvisCore);

    const crotchArmor = makeMesh(
        'mech_crotch_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * L.armorBulk, 0.28 * S, 0.22 * S, 0.03 * S, 2, 2.55, 0.84)),
        matArmor
    );
    crotchArmor.position.set(0, -0.02 * S, L.torsoD * 0.34);
    trunk.hipsPivot.add(crotchArmor);

    const rearSkirt = makeMesh(
        'mech_rear_skirt',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.56, 0.24 * S, 0.16 * S, 0.03 * S, 2, 2.55, 0.9)),
        matTrim
    );
    rearSkirt.position.set(0, -0.02 * S, -L.torsoD * 0.36);
    trunk.hipsPivot.add(rearSkirt);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hipPlate = makeMesh(
            `hip_skirt_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.26 * S, 0.34 * S, 0.025 * S, 2, 2.55)),
            matArmor
        );
        hipPlate.position.set(sgn * (L.torsoW * 0.38), -0.02 * S, 0.02 * S);
        hipPlate.rotation.z = sgn * 0.14;
        trunk.hipsPivot.add(hipPlate);
    }

    // --- Lower Torso / Waist Spine ---
    const waistSpine = makeMesh(
        'mech_waist_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.50, 0.34 * S, L.torsoD * 0.54, 0.03 * S, 2, 2.5)),
        matFrame
    );
    waistSpine.position.set(0, 0.16 * S, 0);
    trunk.lowerTorsoHost.add(waistSpine);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `waist_piston_${tag}`,
            [sgn * L.torsoW * 0.28, 0.02 * S, 0.10 * S],
            [sgn * L.torsoW * 0.32, 0.34 * S, 0.08 * S],
            [0.032 * S, 0.024 * S],
            matChrome,
            { parent: trunk.lowerTorsoHost }
        );
    }

    // --- Upper Torso / Armored Chest Cuirass ---
    const chestCenterY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const chestBlock = markNamedPart(makeMesh(
        'mech_chest_cuirass',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, 0.54 * S, L.torsoD, 0.048 * S, 2, 2.55, 1.12)),
        matArmor
    ));
    chestBlock.position.set(0, chestCenterY, 0);
    trunk.upperTorsoHost.add(chestBlock);

    const chestUpperTrim = makeMesh(
        'mech_collar_mantle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.78, 0.14 * S, L.torsoD * 0.84, 0.03 * S, 2, 2.55)),
        matTrim
    );
    chestUpperTrim.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.04 * S), -0.02 * S);
    trunk.upperTorsoHost.add(chestUpperTrim);

    // Roll-cage bars flanking neck
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `collar_rollbar_${tag}`,
            [sgn * 0.24 * S, trunk.toUpperTorsoY(L.torsoH + 0.01 * S), 0.18 * S],
            [sgn * 0.26 * S, trunk.toUpperTorsoY(L.torsoH + 0.08 * S), -0.18 * S],
            [0.024 * S, 0.024 * S],
            matBrass,
            { parent: trunk.upperTorsoHost }
        );
    }

    // Recessed Chest Cockpit Hatch
    const cockpitPivot = markNamedPart(mountPivotAtLocal(
        'cockpit_pivot',
        trunk.upperTorsoHost,
        [0, chestCenterY + 0.16 * S, L.torsoD * 0.48],
        { role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] } }
    ));
    const cockpitHatch = makeMesh(
        'mech_cockpit_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.50, 0.34 * S, 0.14 * S, 0.03 * S, 2, 2.55)),
        matArmor
    );
    cockpitHatch.position.set(0, -0.15 * S, 0.04 * S);
    cockpitPivot.add(cockpitHatch);

    const chestReactorBay = makeMesh(
        'mech_chest_sensor_bay',
        makeRecessedPanel(L.torsoW * 0.28, 0.11 * S, 0.06 * S, 0.018 * S, 0.03 * S, 0.008 * S),
        matTrim
    );
    chestReactorBay.position.set(0, -0.06 * S, 0.105 * S);
    cockpitPivot.add(chestReactorBay);

    const chestCoreSlit = makeMesh(
        'mech_chest_core_slit',
        makeRoundedBox(L.torsoW * 0.20, 0.052 * S, 0.03 * S, 0.008 * S, 1, 2.4),
        matGlow,
        false
    );
    chestCoreSlit.position.set(0, -0.06 * S, 0.115 * S);
    cockpitPivot.add(chestCoreSlit);

    mountSurfaceDecal('decal_chest_unit', cockpitHatch, matChestDecal, [L.torsoW * 0.36, 0.17 * S], {
        face: '+z', offsetUV: [0, -0.06 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cockpitPivot
    });

    // Side Chest Intake Vents
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(
            `chest_intake_${tag}`,
            makeRecessedPanel(0.08 * S, 0.22 * S, 0.24 * S, 0.02 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        vent.position.set(sgn * (L.torsoW * 0.49), chestCenterY - 0.02 * S, 0.04 * S);
        trunk.upperTorsoHost.add(vent);
    }

    // --- Neck Bridge (anti-detachment) ---
    const neckGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.14 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const neckCol = makeMesh('mech_neck_column', neckGeo, matFrame);
    neckCol.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.06 * S), 0);
    trunk.upperTorsoHost.add(neckCol);
    neckGeo.dispose();

    // --- Head Assembly (trunk.headPivot) ---
    const helmCfg = {
        style: 'combat_helm',
        expand: 0.08,
        crownExpand: 0.10,
        sideExpand: 0.09,
        backExpand: 0.09,
        wallThick: 0.035,
        faceOpenHalfWDeg: 56,
        chinGuard: false
    };
    const headShellGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg));
    const headShell = markNamedPart(makeMesh('mech_head_helmet', headShellGeo, matArmor));
    headShell.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headShell);

    const headInnerCore = makeMesh(
        'mech_head_inner_core',
        makeRoundedBox(L.headH * 0.72, L.headH * 0.72, L.headH * 0.72, 0.08 * S, 2, 2.4),
        matFrame
    );
    headInnerCore.position.set(0, L.headH * 0.46, -0.01 * S);
    trunk.headPivot.add(headInnerCore);

    const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' });
    const headVisor = markNamedPart(makeMesh('mech_head_visor', visorGeo, matGlow, false));
    headVisor.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headVisor);

    const chinPlate = makeMesh(
        'mech_head_chin_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headH * 0.42, L.headH * 0.24, L.headH * 0.26, 0.025 * S, 2, 2.55)),
        matTrim
    );
    chinPlate.position.set(0, L.headH * 0.22, L.headH * 0.36);
    trunk.headPivot.add(chinPlate);

    const browCrest = makeMesh(
        'mech_head_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.36 * S, 0.02 * S, 2, 2.55)),
        matTrim
    );
    browCrest.position.set(0, L.headH * 0.94, 0.04 * S);
    trunk.headPivot.add(browCrest);

    const headOpticGlass = makeMesh(
        'mech_head_sensor_lens',
        makeRoundedBox(0.065 * S, 0.065 * S, 0.06 * S, 0.01 * S, 1, 2.4),
        matGlass,
        false
    );
    headOpticGlass.position.set(0, L.headH * 0.94, 0.22 * S);
    trunk.headPivot.add(headOpticGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earDrumGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0.08 * S, 0.08 * S], [0, 0.08 * S]
        ], 14);
        earDrumGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const earDrum = makeMesh(`mech_head_ear_${tag}`, earDrumGeo, matFrame);
        earDrum.position.set(sgn * (L.headH * 0.46), L.headH * 0.46, -0.02 * S);
        trunk.headPivot.add(earDrum);
        earDrumGeo.dispose();
    }

    // Asymmetric Right-Side Head Comms Antenna
    const headAntenna = makeMesh(
        'mech_head_comms_antenna',
        makeRoundedBox(0.025 * S, 0.34 * S, 0.032 * S, 0.006 * S, 1, 2.5),
        matBrass
    );
    headAntenna.position.set(-L.headH * 0.52, L.headH * 0.68, -0.04 * S);
    headAntenna.rotation.x = -0.18;
    trunk.headPivot.add(headAntenna);

    // --- Backpack Powerpack & Dual Thrusters (back_34 & top_down hero detail) ---
    const packZ = -(L.torsoD * 0.5 + 0.16 * S);
    const backpackHousing = markNamedPart(makeMesh(
        'mech_backpack_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.72, 0.52 * S, 0.32 * S, 0.04 * S, 2, 2.55)),
        matTrim
    ));
    backpackHousing.position.set(0, chestCenterY + 0.04 * S, packZ);
    trunk.upperTorsoHost.add(backpackHousing);

    const backHeatSink = makeMesh(
        'mech_backpack_heatsink',
        makeRecessedPanel(L.torsoW * 0.46, 0.26 * S, 0.08 * S, 0.022 * S, 0.04 * S, 0.008 * S),
        matFrame
    );
    backHeatSink.rotation.y = Math.PI;
    backHeatSink.position.set(0, chestCenterY + 0.06 * S, packZ - 0.15 * S);
    trunk.upperTorsoHost.add(backHeatSink);

    // Twin hydraulic accumulator tanks on backpack sides
    const tankGeo = makeLatheProfile([
        [0, -0.22 * S], [0.095 * S, -0.20 * S], [0.105 * S, -0.14 * S],
        [0.105 * S, 0.14 * S], [0.095 * S, 0.20 * S], [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tank = makeMesh(`backpack_tank_${tag}`, tankGeo, matArmor);
        tank.position.set(sgn * (L.torsoW * 0.40), chestCenterY + 0.08 * S, packZ + 0.02 * S);
        trunk.upperTorsoHost.add(tank);

        const capRing = makeMesh(`backpack_tank_ring_${tag}`, makeRoundedBox(0.22 * S, 0.05 * S, 0.22 * S, 0.015 * S, 1, 2.4), matBrass);
        capRing.position.set(sgn * (L.torsoW * 0.40), chestCenterY + 0.20 * S, packZ + 0.02 * S);
        trunk.upperTorsoHost.add(capRing);
    }
    tankGeo.dispose();

    // Articulated Thruster Pivots
    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.125 * S, -0.18 * S], [0.095 * S, -0.18 * S], [0.055 * S, -0.04 * S], [0, -0.04 * S]
    ], 14);
    const thrusterPivots = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tPivot = markNamedPart(mountPivotAtLocal(
            `thruster_${tag}_pivot`,
            trunk.upperTorsoHost,
            [sgn * (L.torsoW * 0.22), chestCenterY - 0.18 * S, packZ - 0.08 * S],
            { role: 'thruster_gimbal', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-15, 15] } }
        ));
        const tOffset = makeOffsetGroup(tPivot, `thruster_${tag}_offset`, { rot: [-0.28, 0, 0], pos: [0, 0, 0] });
        tOffset.add(makeMesh(`thruster_bell_${tag}`, nozzleGeo, matFrame));
        const tCore = makeMesh(`thruster_core_${tag}`, makeRoundedBox(0.08 * S, 0.04 * S, 0.08 * S, 0.015 * S, 1, 2.4), matGlow, false);
        tCore.position.set(0, -0.11 * S, 0);
        tOffset.add(tCore);
        thrusterPivots[tag] = tOffset;
    }
    nozzleGeo.dispose();

    // --- Pauldrons (pauldron_l/r_pivot under trunk.upperTorsoHost, strictly clear of head_pivot) ---
    const pauldronL = markNamedPart(mountPivotAtLocal(
        'pauldron_l_pivot',
        trunk.upperTorsoHost,
        [L.torsoW * 0.5 + 0.08 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.10 * S), 0],
        { role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-8, 38] } }
    ));
    const pauldronLBlock = makeMesh(
        'pauldron_armor_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * L.armorBulk, 0.30 * S, 0.44 * S, 0.04 * S, 2, 2.55)),
        matArmor
    );
    pauldronLBlock.position.set(0.14 * S, 0.02 * S, 0);
    pauldronL.add(pauldronLBlock);

    if (hasShoulderShield) {
        const shieldPlate = markNamedPart(makeMesh(
            'shoulder_ram_shield_l',
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.62 * S, 0.52 * S, 0.03 * S, 2, 2.55)),
            matArmor
        ));
        shieldPlate.position.set(0.32 * S * L.armorBulk, -0.10 * S, 0.04 * S);
        pauldronL.add(shieldPlate);

        const shieldTrim = makeMesh(
            'shoulder_ram_shield_bumper',
            bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.50 * S, 0.14 * S, 0.02 * S, 2, 2.5)),
            matTrim
        );
        shieldTrim.position.set(0.34 * S * L.armorBulk, -0.10 * S, 0.25 * S);
        pauldronL.add(shieldTrim);

        for (const rY of [-0.18, 0.0, 0.18]) {
            const stud = makeMesh(`shield_stud_${rY >= 0 ? 'p' : 'n'}${Math.round(Math.abs(rY) * 100)}`, makeRoundedBox(0.05 * S, 0.055 * S, 0.055 * S, 0.01 * S, 1, 2.4), matBrass);
            stud.position.set(0.37 * S * L.armorBulk, -0.10 * S + rY * S, 0.04 * S);
            pauldronL.add(stud);
        }
    }

    const pauldronR = markNamedPart(mountPivotAtLocal(
        'pauldron_r_pivot',
        trunk.upperTorsoHost,
        [-(L.torsoW * 0.5 + 0.08 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.10 * S), 0],
        { role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-38, 8] } }
    ));
    const pauldronRBlock = makeMesh(
        'pauldron_armor_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S * L.armorBulk, 0.34 * S, 0.48 * S, 0.042 * S, 2, 2.55)),
        matArmor
    );
    pauldronRBlock.position.set(-0.16 * S, 0.03 * S, 0);
    pauldronR.add(pauldronRBlock);

    // Asymmetric Right-Shoulder Industrial Floodlight Pod
    const floodPod = makeMesh(
        'shoulder_floodlight_pod_r',
        makeRecessedPanel(0.16 * S, 0.14 * S, 0.20 * S, 0.022 * S, 0.04 * S, 0.008 * S),
        matTrim
    );
    floodPod.position.set(-0.18 * S, 0.24 * S, 0.06 * S);
    pauldronR.add(floodPod);

    const floodLens = makeMesh(
        'shoulder_floodlight_lens_r',
        makeRoundedBox(0.10 * S, 0.08 * S, 0.03 * S, 0.008 * S, 1, 2.4),
        matGlow,
        false
    );
    floodLens.position.set(-0.18 * S, 0.24 * S, 0.145 * S);
    pauldronR.add(floodLens);

    // --- Bipedal Legs (makeSkinnedLimb + buildTelescopingPiston knee actuators) ---
    const legRefs = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`mech_leg_${side}`, matFrame, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.115 * S,
            rJoint: 0.095 * S,
            rEnd: 0.085 * S,
            radialSeg: 12,
            origin: [sgn * L.hipX, 0, 0],
            restAngleZDeg: sgn * 3.5,
            lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            isLeg: true,
            profile: 'round',
            parent: trunk.hipsPivot
        });
        legRefs[side] = leg;

        const thighArmor = makeMesh(
            `thigh_armor_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * L.armorBulk, L.upperLegLen * 0.78, 0.30 * S * L.armorBulk, 0.038 * S, 2, 2.55)),
            matArmor
        );
        thighArmor.position.set(0, -L.upperLegLen * 0.46, 0.02 * S);
        leg.upperAttachFrame.add(thighArmor);

        const kneeDrumGeo = makeLatheProfile([
            [0, -0.13 * S], [0.11 * S, -0.13 * S], [0.11 * S, 0.13 * S], [0, 0.13 * S]
        ], 14);
        kneeDrumGeo.rotateZ(Math.PI * 0.5);
        const kneeDrum = makeMesh(`knee_drum_${side}`, kneeDrumGeo, matFrame);
        kneeDrum.position.set(0, 0, 0);
        leg.lowerAttachFrame.add(kneeDrum);
        kneeDrumGeo.dispose();

        const kneeBumper = makeMesh(
            `knee_bumper_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * L.armorBulk, 0.22 * S, 0.16 * S, 0.03 * S, 2, 2.55)),
            matTrim
        );
        kneeBumper.position.set(0, 0.02 * S, 0.15 * S);
        leg.lowerAttachFrame.add(kneeBumper);

        const shinGreave = makeMesh(
            `shin_greave_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S * L.armorBulk, L.lowerLegLen * 0.74, 0.34 * S * L.armorBulk, 0.04 * S, 2, 2.55, 0.88)),
            matArmor
        );
        shinGreave.position.set(0, -L.lowerLegLen * 0.48, 0.02 * S);
        leg.lowerAttachFrame.add(shinGreave);

        const calfVent = makeMesh(
            `calf_vent_${side}`,
            makeRecessedPanel(0.18 * S, 0.20 * S, 0.08 * S, 0.02 * S, 0.035 * S, 0.008 * S),
            matTrim
        );
        calfVent.rotation.y = Math.PI;
        calfVent.position.set(0, -L.lowerLegLen * 0.42, -0.17 * S * L.armorBulk);
        leg.lowerAttachFrame.add(calfVent);

        // Coupled hydraulic knee actuator (auto-animated with Walk)
        buildTelescopingPiston(
            `knee_actuator_${side}`,
            leg.upperAttachFrame,
            [0, -L.upperLegLen * 0.32, -0.17 * S],
            leg.lowerAttachFrame,
            [0, -L.lowerLegLen * 0.38, -0.16 * S],
            [0.038 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        // Wide Dual-Toe Stabilizer Mech Foot (flush at y = 0)
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot ?? leg.lowerAttachFrame;
        const footBaseY = footPivot ? 0 : -L.lowerLegLen;

        const footGroup = makeGroup(`mech_foot_${side}`);
        footGroup.position.set(0, footBaseY, 0);
        footHost.add(footGroup);

        const ankleCollar = makeMesh(`ankle_guard_${side}`, makeRoundedBox(0.24 * S, 0.11 * S, 0.26 * S, 0.025 * S, 2, 2.5), matTrim);
        ankleCollar.position.set(0, -0.02 * S, 0);
        footGroup.add(ankleCollar);

        const footSole = makeMesh(`foot_sole_${side}`, makeRoundedBox(0.36 * S, 0.065 * S, 0.50 * S, 0.018 * S, 2, 2.4), matRubber);
        footSole.position.set(0, -L.footH + 0.0325 * S, 0.05 * S);
        footGroup.add(footSole);

        for (const tSgn of [-1, 1]) {
            const toe = makeMesh(
                `foot_toe_${side}_${tSgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.10 * S, 0.26 * S, 0.022 * S, 2, 2.55)),
                matArmor
            );
            toe.position.set(tSgn * 0.095 * S, -L.footH + 0.09 * S, 0.18 * S);
            footGroup.add(toe);
        }

        const heelSpur = makeMesh(
            `foot_heel_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.095 * S, 0.20 * S, 0.022 * S, 2, 2.55)),
            matTrim
        );
        heelSpur.position.set(0, -L.footH + 0.085 * S, -0.16 * S);
        footGroup.add(heelSpur);
    }

    // --- Left Arm (Heavy Manipulator Arm) ---
    const armL = makeSkinnedLimb('mech_arm_l', matFrame, {
        upperLen: L.upperArmLen,
        lowerLen: L.lowerArmLen,
        rTop: 0.095 * S,
        rJoint: 0.08 * S,
        rEnd: 0.072 * S,
        radialSeg: 12,
        origin: [L.shoulderX, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
        restAngleZDeg: 14,
        lowerBendXDeg: -24,
        upperBoneName: 'arm_l_pivot',
        lowerBoneName: 'forearm_l_pivot',
        isLeg: false,
        profile: 'round',
        parent: trunk.upperTorsoHost
    });

    const upperArmArmorL = makeMesh(
        'upper_arm_armor_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * L.armorBulk, L.upperArmLen * 0.72, 0.22 * S * L.armorBulk, 0.032 * S, 2, 2.55)),
        matArmor
    );
    upperArmArmorL.position.set(0, -L.upperArmLen * 0.48, 0);
    armL.upperAttachFrame.add(upperArmArmorL);

    const forearmGauntletL = makeMesh(
        'forearm_gauntlet_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * L.armorBulk, L.lowerArmLen * 0.76, 0.26 * S * L.armorBulk, 0.034 * S, 2, 2.55)),
        matArmor
    );
    forearmGauntletL.position.set(0, -L.lowerArmLen * 0.46, 0.015 * S);
    armL.lowerAttachFrame.add(forearmGauntletL);

    const knuckleBumperL = makeMesh(
        'forearm_bumper_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S * L.armorBulk, 0.14 * S, 0.14 * S, 0.02 * S, 2, 2.5)),
        matTrim
    );
    knuckleBumperL.position.set(0, -L.lowerArmLen * 0.80, 0.06 * S);
    armL.lowerAttachFrame.add(knuckleBumperL);

    const handLPivot = trunk.attachHandPivot('l', armL.lowerBone, armL.endLocalPos);
    const mittenL = buildVinylMittenHand('l', handLPivot ?? armL.lowerAttachFrame, matFrame, {
        lowerArmLen: L.lowerArmLen,
        endRestRot: armL.endRestRot,
        isWristPivot: Boolean(handLPivot),
        scale: S * 1.15
    });

    // --- Right Arm (Signature Hydraulic Pile Driver Assembly) ---
    const armR = makeSkinnedLimb('mech_arm_r', matFrame, {
        upperLen: L.upperArmLen,
        lowerLen: L.lowerArmLen,
        rTop: 0.105 * S,
        rJoint: 0.088 * S,
        rEnd: 0.076 * S,
        radialSeg: 12,
        origin: [-L.shoulderX, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
        restAngleZDeg: -14,
        lowerBendXDeg: -72,
        upperBoneName: 'arm_r_pivot',
        lowerBoneName: 'forearm_r_pivot',
        isLeg: false,
        profile: 'round',
        parent: trunk.upperTorsoHost
    });

    const upperArmArmorR = makeMesh(
        'upper_arm_armor_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * L.armorBulk, L.upperArmLen * 0.74, 0.24 * S * L.armorBulk, 0.032 * S, 2, 2.55)),
        matArmor
    );
    upperArmArmorR.position.set(0, -L.upperArmLen * 0.48, 0);
    armR.upperAttachFrame.add(upperArmArmorR);

    const handRPivot = trunk.attachHandPivot('r', armR.lowerBone, armR.endLocalPos);
    const mittenR = buildVinylMittenHand('r', handRPivot ?? armR.lowerAttachFrame, matFrame, {
        lowerArmLen: L.lowerArmLen,
        endRestRot: armR.endRestRot,
        isWristPivot: Boolean(handRPivot),
        scale: S * 1.15
    });

    // Pile Driver Cradle mounted on Right Forearm (aligned along forearm -Y axis, pointing forward via lowerBendXDeg: -72)
    const pileCradle = makeGroup('pile_driver_cradle');
    pileCradle.position.set(-0.04 * S, -L.lowerArmLen * 0.48, 0.10 * S);
    pileCradle.rotation.x = Math.PI * 0.5;
    armR.lowerAttachFrame.add(pileCradle);

    const pileHousing = markNamedPart(makeMesh(
        'pile_driver_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * L.armorBulk, 0.34 * S, 0.86 * S, 0.04 * S, 2, 2.55)),
        matArmor
    ));
    pileHousing.position.set(0, 0.04 * S, 0.14 * S);
    pileCradle.add(pileHousing);

    mountSurfaceDecal('decal_pile_hazard_r', pileHousing, matHazardBand, [0.58 * S, 0.16 * S], {
        face: '-x', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: pileCradle
    });

    const pileBreech = makeMesh(
        'pile_driver_breech',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.28 * S, 0.24 * S, 0.032 * S, 2, 2.55)),
        matTrim
    );
    pileBreech.position.set(0, 0.06 * S, -0.34 * S);
    pileCradle.add(pileBreech);

    // Dorsal Hydraulic Accumulator Drum on Pile Driver
    const pileDrumGeo = makeLatheProfile([
        [0, -0.26 * S], [0.09 * S, -0.24 * S], [0.095 * S, 0.24 * S], [0, 0.26 * S]
    ], 14);
    pileDrumGeo.rotateX(Math.PI * 0.5);
    const pileDrum = makeMesh('pile_driver_accumulator', pileDrumGeo, matTrim);
    pileDrum.position.set(0, 0.25 * S, 0.04 * S);
    pileCradle.add(pileDrum);
    pileDrumGeo.dispose();

    // Twin Heavy Recoil Guide Rails
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(
            `pile_guide_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.10 * S, 0.72 * S, 0.015 * S, 2, 2.5)),
            matFrame
        );
        rail.position.set(sgn * (0.17 * S * L.armorBulk), 0.04 * S, 0.34 * S);
        pileCradle.add(rail);
    }

    // Muzzle Collar Ring
    const muzzleCollarGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.14 * S], [0.11 * S, 0.16 * S], [0, 0.16 * S]
    ], 16);
    muzzleCollarGeo.rotateX(Math.PI * 0.5);
    const muzzleCollar = makeMesh('pile_muzzle_collar', muzzleCollarGeo, matBrass);
    muzzleCollar.position.set(0, 0.04 * S, 0.54 * S);
    pileCradle.add(muzzleCollar);
    muzzleCollarGeo.dispose();

    // Coupled Hydraulic Elbow Actuator driving the Pile Driver Cradle
    buildTelescopingPiston(
        'pile_arm_actuator',
        armR.upperAttachFrame,
        [-0.12 * S, -L.upperArmLen * 0.34, 0.06 * S],
        armR.lowerAttachFrame,
        [-0.12 * S, -L.lowerArmLen * 0.28, 0.22 * S],
        [0.038 * S, 0.022 * S],
        { cylinder: matFrame, rod: matChrome }
    );

    // Prismatic Slide Pivot for the Hardened Pile Driver Bunker Spike (Zeroed Rest Pose)
    const pileDriverPivot = markNamedPart(mountPivotAtLocal(
        'pile_driver_pivot',
        pileCradle,
        [0, 0.04 * S, 0.56 * S],
        {
            role: 'pile_driver_ram',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.pileStrokeMax] },
            defaultOpenRatio: pileDriveStroke
        }
    ));
    const pileDriverOffset = makeOffsetGroup(pileDriverPivot, 'pile_driver_offset', {
        rot: [0, 0, 0],
        pos: [0, 0, L.pileDriveOffsetZ]
    });

    const spikeLen = 0.88 * S;
    const spikeGeo = makeLatheProfile([
        [0, -0.42 * S],
        [0.088 * S, -0.42 * S],
        [0.088 * S, 0.18 * S],
        [0.108 * S, 0.22 * S],
        [0.082 * S, 0.28 * S],
        [0.056 * S, 0.64 * S],
        [0.012 * S, spikeLen],
        [0, spikeLen]
    ], 12);
    spikeGeo.rotateX(Math.PI * 0.5);
    const pileSpike = markNamedPart(makeMesh('pile_driver_spike', spikeGeo, matChrome));
    pileDriverOffset.add(pileSpike);
    spikeGeo.dispose();

    const spikeGlowRing = makeMesh(
        'pile_kinetic_ring',
        makeRoundedBox(0.21 * S, 0.21 * S, 0.05 * S, 0.015 * S, 1, 2.4),
        matGlow,
        false
    );
    spikeGlowRing.position.set(0, 0, 0.22 * S);
    pileDriverOffset.add(spikeGlowRing);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const flute = makeMesh(`pile_spike_flute_${i}`, makeRoundedBox(0.028 * S, 0.052 * S, 0.42 * S, 0.008 * S, 1, 2.4), matTrim);
        flute.position.set(Math.cos(ang) * 0.072 * S, Math.sin(ang) * 0.072 * S, 0.44 * S);
        flute.rotation.z = ang;
        pileDriverOffset.add(flute);
    }

    // --- Strongly-Bound Standard & Role Sockets ---
    if (mittenR) {
        addSocket('hand_r', mittenR.host, mittenR.gripLocalPos, armR.handSocketForwardRot, {
            accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
            tagRotOffsets: { weapon_ranged: [-Math.PI * 0.5, 0, 0] }
        });
    }
    if (mittenL) {
        addSocket('hand_l', mittenL.host, mittenL.gripLocalPos, armL.handSocketForwardRot, {
            accepts: ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: { shield: [-Math.PI * 0.5, 0, 0] }
        });
    }
    addSocket('head_top', trunk.headPivot, [0, L.headH * 1.04, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.48, headRz: L.headH * 0.48, hairCrownExpand: 0 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, chestCenterY + 0.04 * S, packZ - 0.17 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: L.armorBulk, pauldronsTier: 3, shoulderHalfW: L.shoulderX, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', pauldronR, [-0.18 * S, 0.32 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx_1', thrusterPivots.l, [0, -0.19 * S, 0], [Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('thruster_fx_2', thrusterPivots.r, [0, -0.19 * S, 0], [Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('custom_pile_tip', pileDriverOffset, [0, 0, spikeLen + 0.02 * S], [0, 0, 0], {
        accepts: ['vfx_impact']
    });

    // --- Analytical Physics Colliders (3 primitives) ---
    addCollider({
        name: 'col_mech_body',
        type: 'capsule',
        parentNode: trunk.hipsPivot,
        center: [0, 0.25 * S, 0],
        radius: 0.56 * S * L.armorBulk,
        height: 2.55 * S,
        axis: 'y',
        layer: 'character'
    });
    addAutoCollider(pileDriverOffset, {
        name: 'col_mech_pile_driver',
        type: 'box',
        parentNode: pileDriverOffset,
        pad: 0.02 * S,
        layer: 'equipment'
    });
    addAutoCollider(backpackHousing, {
        name: 'col_mech_backpack',
        type: 'box',
        parentNode: trunk.upperTorsoHost,
        pad: 0.015 * S,
        layer: 'character'
    });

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
            legLength: Number(L.legLength.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}