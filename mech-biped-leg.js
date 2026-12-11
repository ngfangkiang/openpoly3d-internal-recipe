// Asset: mech_biped_leg | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: biped_humanoid (Tiered 11/15)
// Focus: Heavy articulated bipedal legs, telescoping hydraulic actuators, dual-toe stabilizer feet & recessed cockpit.

export const meta = {
    id: 'mech_biped_leg',
    name: 'Vanguard Biped Leg Mech',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.25,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['combat_mech', 'bipedal_walker', 'hydraulic_legs', 'cockpit_hatch'],
    sceneTags: ['mech', 'biped', 'leg', 'walker', 'mecha', 'scifi', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'vanguard_cobalt',
            options: ['vanguard_cobalt', 'tactical_olive', 'crimson_ace']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Heavy Walker',
            values: {
                colorway: 'vanguard_cobalt',
                accentColor: '',
                armorBulk: 1.0,
                hasMissilePods: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Light Recon Strider',
            values: {
                colorway: 'tactical_olive',
                accentColor: '',
                armorBulk: 0.85,
                hasMissilePods: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Siege Titan Biped',
            values: {
                colorway: 'crimson_ace',
                accentColor: '',
                armorBulk: 1.2,
                hasMissilePods: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.2
            }
        },
        night_or_state: {
            label: 'Night Boarding Bay',
            values: {
                colorway: 'vanguard_cobalt',
                accentColor: '#00E5FF',
                armorBulk: 1.05,
                hasMissilePods: true,
                openAmount: 0.65,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Assault Striker',
            values: {
                colorway: 'tactical_olive',
                accentColor: '#FF9E2C',
                armorBulk: 1.15,
                hasMissilePods: false,
                openAmount: 0.25,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'golden_spider_mech',
        'scifi_energy_cell',
        'defense_radar_tower',
        'mech_repair_gantry'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        buildHumanoidRigTrunk, makeSkinnedLimb, buildVinylMittenHand,
        makeConformedLimbCuff, buildTelescopingPiston,
        makeVinylHead, makeHelmetShell, makeHelmetVisor,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_cobalt', 'tactical_olive', 'crimson_ace'], 'vanguard_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasMissilePods, openAmount, nightMode, scale: S });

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
        vanguard_cobalt: {
            armor: '#325A96',
            secondary: '#DCE4EC',
            frame: '#2E343E',
            chrome: '#C4D0DC',
            brass: '#D4A24C',
            glow: '#00E5FF'
        },
        tactical_olive: {
            armor: '#556B45',
            secondary: '#C9B99B',
            frame: '#2B3038',
            chrome: '#B8C4D0',
            brass: '#C9963E',
            glow: '#FF9E2C'
        },
        crimson_ace: {
            armor: '#B8333D',
            secondary: '#EEF2F6',
            frame: '#242932',
            chrome: '#CFD8E2',
            brass: '#D9A74A',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const soleH = 0.13 * S;
    const upperLegLen = 0.60 * S;
    const lowerLegLen = 0.62 * S;
    const legLen = upperLegLen + lowerLegLen;
    const hipY = soleH + legLen;
    const torsoLocalY = 0.12 * S;
    const torsoH = 0.56 * S;
    const chestLocalY = 0.26 * S;
    const neckLocalY = torsoH + 0.02 * S;
    const chestToNeckY = neckLocalY - chestLocalY;
    const headH = 0.60 * S;

    const L = strictLayout({
        S,
        armorBulk,
        soleH,
        upperLegLen,
        lowerLegLen,
        legLen,
        hipY,
        torsoLocalY,
        torsoH,
        chestLocalY,
        neckLocalY,
        chestToNeckY,
        headH,
        hipHalfX: 0.25 * S * armorBulk,
        pelvisW: 0.56 * S * armorBulk,
        pelvisH: 0.24 * S,
        pelvisD: 0.42 * S * armorBulk,
        chestW: 0.86 * S * armorBulk,
        chestH: 0.46 * S,
        chestD: 0.56 * S * armorBulk,
        shoulderHalfX: 0.54 * S * armorBulk,
        shoulderLocalY: torsoH * 0.78,
        upperArmLen: 0.42 * S,
        lowerArmLen: 0.40 * S,
        rLegTop: 0.125 * S * armorBulk,
        rLegKnee: 0.105 * S * armorBulk,
        rLegAnkle: 0.088 * S * armorBulk,
        rArmTop: 0.082 * S * armorBulk,
        rArmElbow: 0.072 * S * armorBulk,
        rArmWrist: 0.062 * S * armorBulk,
        rPistonCyl: 0.036 * S,
        rPistonRod: 0.020 * S,
        rThruster: 0.105 * S,
        footW: 0.30 * S * armorBulk,
        footD: 0.46 * S
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.24,
        metalness: 0.24,
        hdrMetalness: 0.54,
        microKind: 'panel_lines'
    });
    const matSecondary = makeMat('mat_mech_secondary', 'secondary_trim', {
        color: pal.secondary,
        roughness: 0.30,
        metalness: 0.18,
        hdrMetalness: 0.42,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_mech_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: '#2A2F36',
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matCockpit = makeMat('mat_mech_cockpit', 'secondary_trim', {
        color: '#202630',
        roughness: 0.72,
        metalness: 0.12
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matUnitDecal = makeCanvasDecal('mat_mech_unit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2F6FA';
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.18);
        ctx.lineTo(w * 0.88, h * 0.18);
        ctx.lineTo(w * 0.82, h * 0.30);
        ctx.lineTo(w * 0.18, h * 0.30);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#E8A838';
        ctx.fillRect(w * 0.14, h * 0.74, w * 0.72, h * 0.12);
        ctx.fillStyle = '#1E232B';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(w * (0.16 + i * 0.12), h * 0.74);
            ctx.lineTo(w * (0.21 + i * 0.12), h * 0.74);
            ctx.lineTo(w * (0.18 + i * 0.12), h * 0.86);
            ctx.lineTo(w * (0.13 + i * 0.12), h * 0.86);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 126px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V-07', w * 0.5, h * 0.53, w * 0.76);
    }, { size: 512, roughness: 0.36, metalness: 0.06, transparent: true });

    const matHudDecal = makeCanvasDecal('mat_mech_hud_decal', (ctx, w, h) => {
        ctx.fillStyle = '#091622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, h * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.48);
        ctx.lineTo(w * 0.82, h * 0.48);
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LEG SYS OK', w * 0.5, h * 0.86, w * 0.82);
    }, {
        size: 512,
        roughness: 0.18,
        metalness: 0.05,
        transparent: false,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_secondary) matByName.mat_mech_secondary.color.set(p.secondary);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_brass) matByName.mat_mech_brass.color.set(p.brass);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.35);
            setNightEmissive(matByName.mat_mech_glow, g, 1.55);
        }
        if (matByName.mat_mech_hud_decal) {
            setDayEmissive(matByName.mat_mech_hud_decal, g, 0.45);
            setNightEmissive(matByName.mat_mech_hud_decal, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, {
        rigTier: options.rigTier ?? 'lite_11',
        useBones: true
    });

    // ---- Pelvis & Waist Inner Frame ----
    const pelvisBlock = markNamedPart(makeMesh(
        'mech_pelvis_armor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.042 * S, 2, 2.55)),
        matArmor
    ));
    pelvisBlock.position.set(0, 0.02 * S, 0);
    trunk.hipsPivot.add(pelvisBlock);

    const crotchBlock = makeMesh(
        'mech_crotch_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S * armorBulk, 0.28 * S, 0.34 * S, 0.032 * S, 2, 2.55)),
        matSecondary
    );
    crotchBlock.position.set(0, -0.04 * S, 0.07 * S);
    trunk.hipsPivot.add(crotchBlock);

    const rearSkirt = makeMesh(
        'mech_rear_skirt',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW * 0.86, 0.22 * S, 0.10 * S, 0.024 * S, 2, 2.55)),
        matArmor
    );
    rearSkirt.position.set(0, -0.06 * S, -L.pelvisD * 0.48);
    rearSkirt.rotation.x = 0.16;
    trunk.hipsPivot.add(rearSkirt);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hipSkirt = makeMesh(
            `mech_hip_skirt_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.22 * S, 0.34 * S, 0.022 * S, 2, 2.55)),
            matSecondary
        );
        hipSkirt.position.set(sgn * (L.pelvisW * 0.52 + 0.02 * S), -0.02 * S, 0);
        hipSkirt.rotation.z = sgn * -0.14;
        trunk.hipsPivot.add(hipSkirt);
    }

    const waistCore = makeMesh(
        'mech_waist_core',
        makeRoundedBox(L.pelvisW * 0.62, 0.24 * S, L.pelvisD * 0.72, 0.03 * S, 2, 2.5),
        matFrame
    );
    waistCore.position.set(0, 0.12 * S, 0);
    trunk.lowerTorsoHost.add(waistCore);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `waist_hydraulic_${tag}`,
            [sgn * 0.18 * S * armorBulk, 0.02 * S, 0.10 * S],
            [sgn * 0.21 * S * armorBulk, 0.24 * S, 0.08 * S],
            [0.026 * S, 0.020 * S],
            matChrome,
            { parent: trunk.lowerTorsoHost }
        );
    }

    // ---- Upper Torso, Recessed Cockpit Bay & Articulated Hatch ----
    const chestCenterY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const chestMain = markNamedPart(makeMesh(
        'mech_chest_armor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW, L.chestH, L.chestD * 0.78, 0.045 * S, 2, 2.55, 1.08)),
        matArmor
    ));
    chestMain.position.set(0, chestCenterY, -L.chestD * 0.08);
    trunk.upperTorsoHost.add(chestMain);

    const cockpitBay = makeMesh(
        'mech_cockpit_bay',
        makeRecessedPanel(L.chestW * 0.54, L.chestH * 0.70, 0.18 * S, 0.042 * S, 0.12 * S, 0.014 * S),
        matCockpit
    );
    cockpitBay.position.set(0, chestCenterY - 0.01 * S, L.chestD * 0.34);
    trunk.upperTorsoHost.add(cockpitBay);

    const pilotSeat = makeMesh(
        'mech_pilot_seat',
        makeRoundedBox(0.18 * S, 0.22 * S, 0.10 * S, 0.02 * S, 2, 2.5),
        matFrame
    );
    pilotSeat.position.set(0, chestCenterY - 0.02 * S, L.chestD * 0.28);
    trunk.upperTorsoHost.add(pilotSeat);

    const hudFrame = makeMesh(
        'mech_cockpit_hud_frame',
        makeRoundedBox(0.20 * S, 0.12 * S, 0.025 * S, 0.008 * S, 1, 2.5),
        matFrame,
        false
    );
    hudFrame.position.set(0, chestCenterY + 0.02 * S, L.chestD * 0.28 + 0.11 * S);
    trunk.upperTorsoHost.add(hudFrame);

    mountSurfaceDecal('mech_cockpit_hud_screen', hudFrame, matHudDecal, [0.17 * S, 0.095 * S], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    const cockpitPivot = markNamedPart(mountPivotAtLocal(
        'cockpit_pivot',
        trunk.upperTorsoHost,
        [0, chestCenterY - L.chestH * 0.34, L.chestD * 0.44],
        { role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 68] }, defaultOpenRatio: openAmount }
    ));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', {
        rot: [openAmount * 0.95, 0, 0]
    });
    const hatchPanel = makeMesh(
        'mech_cockpit_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.50, L.chestH * 0.68, 0.075 * S, 0.024 * S, 2, 2.55)),
        matSecondary
    );
    hatchPanel.position.set(0, L.chestH * 0.34, 0.032 * S);
    cockpitOffset.add(hatchPanel);

    const hatchSensor = makeMesh(
        'mech_chest_sensor',
        makeRoundedBox(0.14 * S, 0.045 * S, 0.03 * S, 0.01 * S, 1, 2.5),
        matGlow,
        false
    );
    hatchSensor.position.set(0, L.chestH * 0.58, 0.064 * S);
    cockpitOffset.add(hatchSensor);

    mountSurfaceDecal('mech_chest_unit_decal', hatchPanel, matUnitDecal, [0.22 * S, 0.16 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.02 * S]
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const chestIntake = makeMesh(
            `mech_chest_intake_${tag}`,
            makeRecessedPanel(0.15 * S, 0.16 * S, 0.09 * S, 0.024 * S, 0.045 * S, 0.01 * S),
            matFrame
        );
        chestIntake.position.set(sgn * (L.chestW * 0.37), chestCenterY + 0.04 * S, L.chestD * 0.31);
        trunk.upperTorsoHost.add(chestIntake);
    }

    // ---- Collar & Watertight Mechanical Neck Bridge ----
    const neckCollar = makeMesh(
        'mech_neck_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.10 * S, 0.36 * S, 0.026 * S, 2, 2.55)),
        matSecondary
    );
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.02 * S), -0.02 * S);
    trunk.upperTorsoHost.add(neckCollar);

    const neckGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.095 * S, 0.06 * S],
        [0.088 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 14);
    const neckMesh = makeMesh('neck_column', neckGeo, matFrame);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.04 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    // ---- Head, Combat Helmet & Conformal Glowing Visor ----
    const headCenterY = L.headH * 0.46;
    const headCore = makeMesh('mech_head_core', makeVinylHead(L.headH, 16), matFrame);
    headCore.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headCore);

    const helmCfg = {
        style: 'combat_helm',
        expand: 0.044 * S,
        wallThick: 0.024 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 28,
        faceBotElevDeg: -16,
        chinGuard: false,
        crownRidge: 0.026 * S
    };
    const helmMesh = markNamedPart(makeMesh(
        'mech_combat_helmet',
        bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg)),
        matArmor
    ));
    helmMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(helmMesh);

    const visorMesh = markNamedPart(makeMesh(
        'mech_helmet_visor',
        makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' }),
        matGlow,
        false
    ));
    visorMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(visorMesh);

    const chinPlate = makeMesh(
        'mech_chin_guard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.10 * S, 0.12 * S, 0.022 * S, 2, 2.55)),
        matSecondary
    );
    chinPlate.position.set(0, headCenterY - L.headH * 0.30, L.headH * 0.38);
    trunk.headPivot.add(chinPlate);

    const headCrest = makeMesh(
        'mech_head_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.14 * S, 0.28 * S, 0.014 * S, 2, 2.55)),
        matBrass
    );
    headCrest.position.set(0, headCenterY + L.headH * 0.50, 0.02 * S);
    trunk.headPivot.add(headCrest);

    const headAntenna = makeMesh(
        'mech_head_antenna',
        makeRoundedBox(0.026 * S, 0.34 * S, 0.032 * S, 0.008 * S, 1, 2.5),
        matChrome
    );
    headAntenna.position.set(L.headH * 0.44, headCenterY + L.headH * 0.22, -0.04 * S);
    headAntenna.rotation.z = -0.18;
    trunk.headPivot.add(headAntenna);

    // ---- Pauldrons (Strictly Under upperTorsoHost, Clear of Head) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(
            `pauldron_${tag}_pivot`,
            trunk.upperTorsoHost,
            [sgn * (L.chestW * 0.52), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0],
            {
                role: 'pauldron_hinge',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-8, 38] : [-38, 8] }
            }
        ));
        const pArmor = makeMesh(
            `mech_pauldron_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * armorBulk, 0.22 * S, 0.38 * S * armorBulk, 0.04 * S, 2, 2.55)),
            matArmor
        );
        pArmor.position.set(sgn * 0.12 * S * armorBulk, 0.02 * S, 0);
        pArmor.rotation.z = sgn * -0.22;
        pPivot.add(pArmor);

        const pTrim = makeMesh(
            `mech_pauldron_trim_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.07 * S, 0.32 * S * armorBulk, 0.016 * S, 2, 2.55)),
            matSecondary
        );
        pTrim.position.set(sgn * 0.22 * S * armorBulk, -0.06 * S, 0);
        pTrim.rotation.z = sgn * -0.22;
        pPivot.add(pTrim);

        const pRivet = makeMesh(
            `mech_pauldron_bolt_${tag}`,
            makeRoundedBox(0.05 * S, 0.05 * S, 0.06 * S, 0.012 * S, 1, 2.5),
            matBrass
        );
        pRivet.position.set(sgn * 0.18 * S * armorBulk, 0.06 * S, 0.15 * S * armorBulk);
        pPivot.add(pRivet);
    }

    // ---- Backpack Reactor, Asymmetric Radar Mast & Thrusters (Back-3/4 Polish) ----
    const backPack = markNamedPart(makeMesh(
        'mech_backpack_reactor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.72, L.chestH * 0.84, 0.28 * S, 0.04 * S, 2, 2.55)),
        matFrame
    ));
    backPack.position.set(0, chestCenterY + 0.03 * S, -L.chestD * 0.52);
    trunk.upperTorsoHost.add(backPack);

    const backPlate = makeMesh(
        'mech_backpack_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.56, L.chestH * 0.58, 0.08 * S, 0.024 * S, 2, 2.55)),
        matArmor
    );
    backPlate.position.set(0, chestCenterY + 0.05 * S, -L.chestD * 0.52 - 0.13 * S);
    trunk.upperTorsoHost.add(backPlate);

    const backVent = makeMesh(
        'mech_backpack_vent',
        makeRecessedPanel(L.chestW * 0.42, 0.14 * S, 0.08 * S, 0.022 * S, 0.04 * S, 0.008 * S),
        matFrame
    );
    backVent.rotation.y = Math.PI;
    backVent.position.set(0, chestCenterY + 0.06 * S, -L.chestD * 0.52 - 0.17 * S);
    trunk.upperTorsoHost.add(backVent);

    const backMast = makeMesh(
        'mech_comms_mast_r',
        makeRoundedBox(0.034 * S, 0.44 * S, 0.034 * S, 0.008 * S, 1, 2.5),
        matChrome
    );
    backMast.position.set(-L.chestW * 0.28, chestCenterY + L.chestH * 0.56, -L.chestD * 0.50);
    trunk.upperTorsoHost.add(backMast);

    const thrusterBellGeo = makeLatheProfile([
        [0, 0],
        [L.rThruster * 0.58, 0],
        [L.rThruster * 0.78, -0.06 * S],
        [L.rThruster, -0.18 * S],
        [L.rThruster * 0.78, -0.18 * S],
        [0, -0.10 * S]
    ], 14);
    const thrusterCoreGeo = makeLatheProfile([
        [0, -0.08 * S],
        [L.rThruster * 0.54, -0.08 * S],
        [L.rThruster * 0.62, -0.15 * S],
        [0, -0.15 * S]
    ], 12);

    const thrusterPivots = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tPivot = markNamedPart(mountPivotAtLocal(
            `thruster_${tag}_pivot`,
            trunk.upperTorsoHost,
            [sgn * L.chestW * 0.24, chestCenterY - L.chestH * 0.34, -L.chestD * 0.56],
            { role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] } }
        ));
        const tOffset = makeOffsetGroup(tPivot, `thruster_${tag}_offset`, { rot: [-0.28, 0, 0] });
        tOffset.add(makeMesh(`mech_thruster_bell_${tag}`, thrusterBellGeo, matFrame));
        tOffset.add(makeMesh(`mech_thruster_core_${tag}`, thrusterCoreGeo, matGlow, false));
        thrusterPivots[tag] = tOffset;
    }
    thrusterBellGeo.dispose();
    thrusterCoreGeo.dispose();

    // ---- Optional Structure Knob: Shoulder Missile Pod & Backpack Fins ----
    if (hasMissilePods) {
        const podMount = makeMesh(
            'mech_missile_pod_arm',
            makeRoundedBox(0.10 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.5),
            matFrame
        );
        podMount.position.set(L.chestW * 0.40, trunk.toUpperTorsoY(L.torsoH + 0.05 * S), -0.08 * S);
        trunk.upperTorsoHost.add(podMount);

        const missilePod = markNamedPart(makeMesh(
            'mech_shoulder_missile_pod',
            makeRecessedPanel(0.24 * S, 0.22 * S, 0.34 * S, 0.03 * S, 0.07 * S, 0.012 * S),
            matArmor
        ));
        missilePod.position.set(L.chestW * 0.44, trunk.toUpperTorsoY(L.torsoH + 0.18 * S), -0.04 * S);
        trunk.upperTorsoHost.add(missilePod);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fin = makeMesh(
                `mech_backpack_fin_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.38 * S, 0.20 * S, 0.014 * S, 2, 2.55)),
                matSecondary
            );
            fin.position.set(sgn * (L.chestW * 0.38), chestCenterY + 0.16 * S, -L.chestD * 0.62);
            fin.rotation.z = sgn * -0.26;
            fin.rotation.x = -0.22;
            trunk.upperTorsoHost.add(fin);
        }
    }

    // ---- Articulated Arms & Mechanical Gauntlets ----
    const armRefs = {};
    const handHosts = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = makeSkinnedLimb(`mech_arm_${tag}`, matFrame, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: L.rArmTop,
            rJoint: L.rArmElbow,
            rEnd: L.rArmWrist,
            origin: [sgn * L.shoulderHalfX, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 14,
            lowerBendXDeg: -16,
            upperBoneName: `arm_${tag}_pivot`,
            lowerBoneName: `forearm_${tag}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);
        armRefs[tag] = arm;

        const bicepArmor = makeMesh(
            `mech_bicep_armor_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S * armorBulk, L.upperArmLen * 0.66, 0.19 * S * armorBulk, 0.028 * S, 2, 2.55)),
            matSecondary
        );
        bicepArmor.position.set(0, -L.upperArmLen * 0.50, 0);
        arm.upperAttachFrame.add(bicepArmor);

        const elbowDrumGeo = makeLatheProfile([
            [0, -0.075 * S],
            [0.088 * S, -0.075 * S],
            [0.088 * S, 0.075 * S],
            [0, 0.075 * S]
        ], 12);
        elbowDrumGeo.rotateZ(Math.PI * 0.5);
        arm.lowerAttachFrame.add(makeMesh(`mech_elbow_drum_${tag}`, elbowDrumGeo, matFrame));
        elbowDrumGeo.dispose();

        const forearmCuff = makeMesh(
            `mech_forearm_cuff_${tag}`,
            makeConformedLimbCuff(arm, {
                segment: 'lower',
                yStartFrac: 0.12,
                yEndFrac: 0.88,
                clearance: 0.018 * S,
                flareTop: 0.012 * S,
                flareBot: 0.018 * S
            }),
            matArmor
        );
        arm.lowerAttachFrame.add(forearmCuff);

        const bracerGuard = makeMesh(
            `mech_bracer_guard_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.lowerArmLen * 0.72, 0.18 * S, 0.02 * S, 2, 2.55)),
            matSecondary
        );
        bracerGuard.position.set(sgn * 0.095 * S * armorBulk, -L.lowerArmLen * 0.52, 0.01 * S);
        arm.lowerAttachFrame.add(bracerGuard);

        const handPivot = trunk.attachHandPivot(tag, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(tag, handPivot ?? arm.lowerAttachFrame, matFrame, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S * 1.15
        });
        handHosts[tag] = mitten;
    }

    // ---- Hero Articulated Bipedal Legs, Knee/Ankle Pistons & Dual-Toe Stabilizer Feet ----
    const legRefs = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leg = makeSkinnedLimb(`mech_leg_${tag}`, matFrame, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: L.rLegTop,
            rJoint: L.rLegKnee,
            rEnd: L.rLegAnkle,
            origin: [sgn * L.hipHalfX, 0, 0],
            lowerBendXDeg: 0,
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${tag}_pivot`,
            lowerBoneName: `shin_${tag}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        legRefs[tag] = leg;

        // Hip drum joint & layered thigh armor
        const hipDrumGeo = makeLatheProfile([
            [0, -0.10 * S],
            [0.125 * S, -0.10 * S],
            [0.125 * S, 0.10 * S],
            [0, 0.10 * S]
        ], 14);
        hipDrumGeo.rotateZ(Math.PI * 0.5);
        leg.upperAttachFrame.add(makeMesh(`mech_hip_drum_${tag}`, hipDrumGeo, matFrame));
        hipDrumGeo.dispose();

        const thighFront = markNamedPart(makeMesh(
            `mech_thigh_front_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, L.upperLegLen * 0.72, 0.14 * S * armorBulk, 0.032 * S, 2, 2.55)),
            matArmor
        ));
        thighFront.position.set(0, -L.upperLegLen * 0.46, 0.10 * S * armorBulk);
        leg.upperAttachFrame.add(thighFront);

        const thighOuter = makeMesh(
            `mech_thigh_outer_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S * armorBulk, L.upperLegLen * 0.68, 0.25 * S * armorBulk, 0.026 * S, 2, 2.55)),
            matSecondary
        );
        thighOuter.position.set(sgn * 0.135 * S * armorBulk, -L.upperLegLen * 0.46, 0);
        leg.upperAttachFrame.add(thighOuter);

        const thighVent = makeMesh(
            `mech_thigh_vent_${tag}`,
            makeRecessedPanel(0.06 * S, 0.16 * S, 0.14 * S, 0.02 * S, 0.035 * S, 0.008 * S, {
                upAxis: sgn > 0 ? '+x' : '-x'
            }),
            matFrame
        );
        thighVent.position.set(sgn * (0.175 * S * armorBulk), -L.upperLegLen * 0.44, 0);
        leg.upperAttachFrame.add(thighVent);

        const thighRear = makeMesh(
            `mech_thigh_rear_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S * armorBulk, L.upperLegLen * 0.54, 0.10 * S, 0.022 * S, 2, 2.55)),
            matFrame
        );
        thighRear.position.set(0, -L.upperLegLen * 0.36, -0.10 * S * armorBulk);
        leg.upperAttachFrame.add(thighRear);

        const thighBolt = makeMesh(
            `mech_thigh_bolt_${tag}`,
            makeRoundedBox(0.045 * S, 0.055 * S, 0.055 * S, 0.01 * S, 1, 2.5),
            matBrass
        );
        thighBolt.position.set(sgn * (0.17 * S * armorBulk), -L.upperLegLen * 0.24, 0.08 * S);
        leg.upperAttachFrame.add(thighBolt);

        // Knee drum, protruding knee shield & dual telescoping hydraulic actuators
        const kneeDrumGeo = makeLatheProfile([
            [0, -0.115 * S * armorBulk],
            [0.105 * S, -0.115 * S * armorBulk],
            [0.105 * S, 0.115 * S * armorBulk],
            [0, 0.115 * S * armorBulk]
        ], 14);
        kneeDrumGeo.rotateZ(Math.PI * 0.5);
        leg.lowerAttachFrame.add(makeMesh(`mech_knee_drum_${tag}`, kneeDrumGeo, matFrame));
        kneeDrumGeo.dispose();

        const kneeGuard = markNamedPart(makeMesh(
            `mech_knee_guard_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * armorBulk, 0.24 * S, 0.13 * S, 0.032 * S, 2, 2.55)),
            matArmor
        ));
        kneeGuard.position.set(0, 0.02 * S, 0.145 * S * armorBulk);
        kneeGuard.rotation.x = -0.14;
        leg.lowerAttachFrame.add(kneeGuard);

        const kneeCrest = makeMesh(
            `mech_knee_trim_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.06 * S, 0.016 * S, 2, 2.55)),
            matBrass
        );
        kneeCrest.position.set(0, 0.05 * S, 0.20 * S * armorBulk);
        leg.lowerAttachFrame.add(kneeCrest);

        buildTelescopingPiston(
            `knee_piston_rear_${tag}`,
            leg.upperAttachFrame,
            [0, -L.upperLegLen * 0.52, -0.12 * S * armorBulk],
            leg.lowerAttachFrame,
            [0, -L.lowerLegLen * 0.26, -0.125 * S * armorBulk],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matFrame, rod: matChrome }
        );

        buildTelescopingPiston(
            `knee_piston_side_${tag}`,
            leg.upperAttachFrame,
            [sgn * 0.14 * S * armorBulk, -L.upperLegLen * 0.62, 0.02 * S],
            leg.lowerAttachFrame,
            [sgn * 0.14 * S * armorBulk, -L.lowerLegLen * 0.24, 0.02 * S],
            [L.rPistonCyl * 0.85, L.rPistonRod * 0.85],
            { cylinder: matFrame, rod: matChrome }
        );

        // Shin greave armor, rear calf thruster vent & ankle collar
        const shinGreave = markNamedPart(makeMesh(
            `mech_shin_greave_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S * armorBulk, L.lowerLegLen * 0.72, 0.15 * S * armorBulk, 0.034 * S, 2, 2.55, 0.90)),
            matArmor
        ));
        shinGreave.position.set(0, -L.lowerLegLen * 0.50, 0.095 * S * armorBulk);
        leg.lowerAttachFrame.add(shinGreave);

        const shinOuter = makeMesh(
            `mech_shin_outer_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S * armorBulk, L.lowerLegLen * 0.64, 0.23 * S * armorBulk, 0.024 * S, 2, 2.55)),
            matSecondary
        );
        shinOuter.position.set(sgn * 0.135 * S * armorBulk, -L.lowerLegLen * 0.52, -0.01 * S);
        leg.lowerAttachFrame.add(shinOuter);

        const calfHousing = makeMesh(
            `mech_calf_vent_${tag}`,
            makeRecessedPanel(0.18 * S * armorBulk, 0.22 * S, 0.11 * S, 0.026 * S, 0.045 * S, 0.01 * S),
            matFrame
        );
        calfHousing.rotation.y = Math.PI;
        calfHousing.position.set(0, -L.lowerLegLen * 0.44, -0.125 * S * armorBulk);
        leg.lowerAttachFrame.add(calfHousing);

        const ankleCuff = makeMesh(
            `mech_ankle_cuff_${tag}`,
            makeConformedLimbCuff(leg, {
                segment: 'lower',
                yStartFrac: 0.74,
                yEndFrac: 0.96,
                clearance: 0.022 * S,
                flareTop: 0.010 * S,
                flareBot: 0.028 * S
            }),
            matSecondary
        );
        leg.lowerAttachFrame.add(ankleCuff);

        // Dual-toe wide stabilizer foot flush at y = 0
        const footPivot = trunk.attachFootPivot(tag, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot ?? leg.lowerAttachFrame;
        const footOriginY = footPivot ? 0 : leg.endInAttachFrame[1];

        if (footPivot) {
            buildTelescopingPiston(
                `ankle_piston_${tag}`,
                leg.lowerAttachFrame,
                [0, -L.lowerLegLen * 0.62, 0.13 * S * armorBulk],
                footPivot,
                [0, -0.02 * S, 0.13 * S],
                [L.rPistonCyl * 0.75, L.rPistonRod * 0.75],
                { cylinder: matFrame, rod: matChrome }
            );
        } else {
            makeStrutBetween(
                `ankle_damper_${tag}`,
                [0, -L.lowerLegLen * 0.64, 0.13 * S * armorBulk],
                [0, footOriginY - 0.02 * S, 0.13 * S],
                [0.024 * S, 0.018 * S],
                matChrome,
                { parent: leg.lowerAttachFrame }
            );
        }

        const ankleClevis = makeMesh(
            `mech_ankle_clevis_${tag}`,
            makeRoundedBox(0.18 * S, 0.10 * S, 0.18 * S, 0.024 * S, 2, 2.5),
            matFrame
        );
        ankleClevis.position.set(0, footOriginY - 0.01 * S, 0);
        footHost.add(ankleClevis);

        const footChassis = markNamedPart(makeMesh(
            `mech_foot_chassis_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footW * 0.86, L.soleH * 0.64, L.footD * 0.60, 0.028 * S, 2, 2.55)),
            matArmor
        ));
        footChassis.position.set(0, footOriginY - L.soleH * 0.44, 0.03 * S);
        footHost.add(footChassis);

        const footSole = makeMesh(
            `mech_foot_sole_${tag}`,
            makeRoundedBox(L.footW * 0.84, L.soleH * 0.34, L.footD * 0.58, 0.018 * S, 2, 2.5),
            matRubber
        );
        footSole.position.set(0, footOriginY - L.soleH + L.soleH * 0.17, 0.03 * S);
        footHost.add(footSole);

        for (const toeSgn of [-1, 1]) {
            const toeTag = toeSgn > 0 ? 'in' : 'out';
            const toeArmor = makeMesh(
                `mech_foot_toe_${tag}_${toeTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.footW * 0.38, L.soleH * 0.56, L.footD * 0.36, 0.022 * S, 2, 2.55)),
                matSecondary
            );
            toeArmor.position.set(toeSgn * L.footW * 0.25, footOriginY - L.soleH * 0.54, L.footD * 0.34);
            toeArmor.rotation.y = toeSgn * 0.09;
            footHost.add(toeArmor);

            const toePad = makeMesh(
                `mech_foot_toepad_${tag}_${toeTag}`,
                makeRoundedBox(L.footW * 0.36, L.soleH * 0.28, L.footD * 0.34, 0.014 * S, 1, 2.5),
                matRubber
            );
            toePad.position.set(toeSgn * L.footW * 0.25, footOriginY - L.soleH + L.soleH * 0.14, L.footD * 0.34);
            toePad.rotation.y = toeSgn * 0.09;
            footHost.add(toePad);
        }

        const heelSpur = makeMesh(
            `mech_foot_heel_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footW * 0.56, L.soleH * 0.54, L.footD * 0.28, 0.022 * S, 2, 2.55)),
            matFrame
        );
        heelSpur.position.set(0, footOriginY - L.soleH * 0.56, -L.footD * 0.28);
        footHost.add(heelSpur);

        const heelPad = makeMesh(
            `mech_foot_heelpad_${tag}`,
            makeRoundedBox(L.footW * 0.54, L.soleH * 0.28, L.footD * 0.26, 0.014 * S, 1, 2.5),
            matRubber
        );
        heelPad.position.set(0, footOriginY - L.soleH + L.soleH * 0.14, -L.footD * 0.28);
        footHost.add(heelPad);
    }

    // ---- Strongly-Bound Standard & Mech-Specific Sockets ----
    addSocket('hand_r', handHosts.r.host, handHosts.r.gripLocalPos, armRefs.r.handSocketForwardRot, {
        accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
        tagRotOffsets: { weapon_ranged: [-Math.PI * 0.5, 0, 0] }
    });
    addSocket('hand_l', handHosts.l.host, handHosts.l.gripLocalPos, armRefs.l.handSocketForwardRot, {
        accepts: ['shield', 'weapon_melee', 'tool'],
        tagRotOffsets: { shield: [-Math.PI * 0.5, 0, 0] }
    });
    addSocket('head_top', trunk.headPivot, [0, L.headH + 0.04 * S, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: {
            headH: L.headH,
            headRx: L.headH * 0.50,
            headRz: L.headH * 0.48,
            hairCrownExpand: 0.044 * S
        }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, chestCenterY + 0.02 * S, -L.chestD * 0.52 - 0.18 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: {
            buildWidth: armorBulk,
            pauldronsTier: 3,
            shoulderHalfW: L.shoulderHalfX,
            chestDepth: L.chestD
        }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.chestW * 0.42, trunk.toUpperTorsoY(L.torsoH + 0.06 * S), 0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx_l', thrusterPivots.l, [0, -0.18 * S, 0], [Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
    });
    addSocket('thruster_fx_r', thrusterPivots.r, [0, -0.18 * S, 0], [Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
    });

    // ---- Low-Poly Analytical Colliders ----
    addCollider({
        name: 'col_mech_body',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, (L.hipY + L.torsoLocalY + L.torsoH + L.headH) * 0.5, 0],
        radius: L.chestW * 0.52,
        height: L.hipY + L.torsoLocalY + L.torsoH + L.headH,
        axis: 'y',
        layer: 'character'
    });
    addAutoCollider(chestMain, {
        name: 'col_mech_torso',
        type: 'box',
        parentNode: trunk.upperTorsoHost,
        layer: 'character'
    });
    addAutoCollider(pelvisBlock, {
        name: 'col_mech_pelvis',
        type: 'box',
        parentNode: trunk.hipsPivot,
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
        rigMetrics: ({ alignShiftY }) => ({
            legLength: Number(L.legLen.toFixed(4)),
            hipHeight: Number((L.hipY + alignShiftY).toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        })
    });
}