// Asset: mechanical_wings | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: aquatic_flyer | 3-Stage Z-Fold Mecha Wings
// Features: Central Turbine Scapula Hub, Seraphim-Mecha Plumage, Twin Thruster Pods & Vernier Flaps

export const meta = {
    id: 'mechanical_wings',
    name: 'Mechanical Wings',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings', 'thruster_boost'],
    sceneTags: ['wings', 'mechanical', 'mecha', 'scifi', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'valkyrie_white', options: ['valkyrie_white', 'brass_clockwork', 'stealth_carbon'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasThrusterPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Valkyrie Glide',
            values: { colorway: 'valkyrie_white', pauldronsTier: 2, spanRatio: 1.0, foldAmount: 0.0, hasThrusterPods: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Folded Recon',
            values: { colorway: 'valkyrie_white', pauldronsTier: 1, spanRatio: 0.8, foldAmount: 0.8, hasThrusterPods: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Clockwork',
            values: { colorway: 'brass_clockwork', pauldronsTier: 3, spanRatio: 1.3, foldAmount: 0.0, hasThrusterPods: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Stealth',
            values: { colorway: 'stealth_carbon', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.2, hasThrusterPods: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Aether Glider',
            values: { colorway: 'brass_clockwork', pauldronsTier: 1, spanRatio: 1.2, foldAmount: 0.4, hasThrusterPods: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cyber_valkyrie_helm', 'mecha_jetpack', 'plasma_thruster_vfx', 'steampunk_goggles'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
        makeTaperedTube, makeStrutBetween, makeFeatherGeo, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, buildAvianWingPlumage,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['valkyrie_white', 'brass_clockwork', 'stealth_carbon'], 'valkyrie_white');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasThrusterPods = options.hasThrusterPods !== undefined ? Boolean(options.hasThrusterPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasThrusterPods, nightMode, scale: S });

    const PALETTES = {
        valkyrie_white: {
            armor: '#EEF5FB',
            frame: '#3A414A',
            metal: '#B8C4D0',
            accent: '#D4A24C',
            pad: '#2E333B',
            core: '#00E5FF',
            glass: '#8FD3F4'
        },
        brass_clockwork: {
            armor: '#D4A24C',
            frame: '#5A3A22',
            metal: '#B8C4D0',
            accent: '#C93B4B',
            pad: '#3E2818',
            core: '#FF9E2C',
            glass: '#FFE0A3'
        },
        stealth_carbon: {
            armor: '#2E333B',
            frame: '#1F242B',
            metal: '#7A828E',
            accent: '#C93B4B',
            pad: '#181B20',
            core: '#FF3B6B',
            glass: '#F48FA8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.valkyrie_white;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });
    const clr = evalWearableClearance('wings', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.062 * S, (clr.hubClearZ || 0.055) * S),
        hubY: (clr.pauldronClearY || 0.02) * S,
        scapulaHalfW: (clr.scapulaHalfW || 0.14) * S,
        hubW: 0.24 * S,
        hubH: 0.28 * S,
        hubD: 0.072 * S,
        humerusLen: 0.35 * S * spanRatio,
        radiusLen: 0.42 * S * spanRatio,
        manusLen: 0.44 * S * spanRatio,
        rCore: 0.052 * S,
        rServo: 0.036 * S,
        rNozzle: 0.044 * S,
        vernierSlide: 0.12 * S
    });

    const matArmor = makeMat('mat_mecha_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.10, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_mecha_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.72, metalness: 0.16, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_mecha_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_mecha_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPad = makeMat('mat_harness_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_core_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_energy_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matEnergyHalo = makeMat('mat_energy_halo', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.06,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matPlateDecal = makeCanvasDecal('mat_wing_serial_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 30, 38, 0.88)';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-V', w * 0.5, h * 0.42, w - 44);
        ctx.fillStyle = pal.core;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('AERO-05', w * 0.5, h * 0.74, w - 44);
    }, {
        width: 256, height: 128, roughness: 0.38, metalness: 0.15,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.valkyrie_white;
        if (matByName.mat_mecha_armor) matByName.mat_mecha_armor.color.set(p.armor);
        if (matByName.mat_mecha_frame) matByName.mat_mecha_frame.color.set(p.frame);
        if (matByName.mat_mecha_metal) matByName.mat_mecha_metal.color.set(p.metal);
        if (matByName.mat_mecha_accent) matByName.mat_mecha_accent.color.set(p.accent);
        if (matByName.mat_harness_pad) matByName.mat_harness_pad.color.set(p.pad);
        if (matByName.mat_core_glass) matByName.mat_core_glass.color.set(p.glass);
        if (matByName.mat_energy_core) {
            matByName.mat_energy_core.color.set(p.core);
            setDayEmissive(matByName.mat_energy_core, p.core, 0.28);
            setNightEmissive(matByName.mat_energy_core, p.core, 1.45);
        }
        if (matByName.mat_energy_halo) {
            matByName.mat_energy_halo.color.set(p.core);
            setDayEmissive(matByName.mat_energy_halo, p.core, 0.22);
            setNightEmissive(matByName.mat_energy_halo, p.core, 1.15);
        }
    });

    // ---- 1. Central Scapula Harness Hub & Turbine Core ----
    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 10] }
    }));

    const hubMountPad = makeMesh(
        'harness_mount_pad',
        makeRoundedBox(0.18 * S, 0.21 * S, 0.044 * S, 0.012 * S, 2, 2.3),
        matPad
    );
    hubMountPad.position.set(0, 0, -L.hubZ + 0.020 * S);
    hubBone.add(hubMountPad);

    const hubChassis = markNamedPart(makeMesh(
        'harness_hub_chassis',
        makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.018 * S, 2, 2.4, 0.92),
        matFrame
    ));
    hubBone.add(hubChassis);

    const hubRecessBay = makeMesh(
        'harness_reactor_bay',
        makeRecessedPanel(0.16 * S, 0.16 * S, 0.032 * S, 0.022 * S, 0.018 * S, 0.005 * S, { face: '+z' }),
        matArmor
    );
    hubRecessBay.position.set(0, 0, L.hubD * 0.5 + 0.008 * S);
    hubBone.add(hubRecessBay);

    const hubCrestTop = markNamedPart(makeMesh(
        'harness_crest_top',
        makeRoundedBox(0.14 * S, 0.072 * S, 0.056 * S, 0.014 * S, 2, 2.4, 0.86),
        matArmor
    ));
    hubCrestTop.position.set(0, L.hubH * 0.5 + 0.022 * S, 0.008 * S);
    hubBone.add(hubCrestTop);

    mountSurfaceDecal('wing_serial_plate', hubCrestTop, matPlateDecal, [0.088 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: hubBone
    });

    const hubCrestBot = makeMesh(
        'harness_crest_bot',
        makeRoundedBox(0.11 * S, 0.068 * S, 0.050 * S, 0.012 * S, 2, 2.4, 1.12),
        matArmor
    );
    hubCrestBot.position.set(0, -L.hubH * 0.5 - 0.020 * S, 0.004 * S);
    hubBone.add(hubCrestBot);

    const hubVentFinL = makeMesh('harness_vent_fin_l', makeRoundedBox(0.022 * S, 0.12 * S, 0.038 * S, 0.006 * S, 2, 2.3), matAccent);
    hubVentFinL.position.set(-L.hubW * 0.5 - 0.006 * S, -0.02 * S, 0.012 * S);
    const hubVentFinR = makeMesh('harness_vent_fin_r', makeRoundedBox(0.022 * S, 0.12 * S, 0.038 * S, 0.006 * S, 2, 2.3), matAccent);
    hubVentFinR.position.set(L.hubW * 0.5 + 0.006 * S, -0.02 * S, 0.012 * S);
    hubBone.add(hubVentFinL, hubVentFinR);

    for (const [rx, ry] of [[-0.082, 0.105], [0.082, 0.105], [-0.082, -0.105], [0.082, -0.105]]) {
        const rivetGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.009 * S], [0.007 * S, 0.014 * S], [0, 0.014 * S]], 6);
        const rivet = makeMesh('harness_rivet', rivetGeo, matAccent, false);
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(rx * S, ry * S, L.hubD * 0.5 + 0.002 * S);
        hubBone.add(rivet);
    }

    // Asymmetric hero telemetry antenna on anatomical left (-X in back_mount space)
    const antBase = makeMesh('hub_antenna_base', makeRoundedBox(0.032 * S, 0.034 * S, 0.032 * S, 0.008 * S, 2, 2.3), matMetal);
    antBase.position.set(-0.084 * S, L.hubH * 0.5 + 0.024 * S, -0.004 * S);
    const antMast = makeMesh('hub_antenna_mast', makeTaperedTube([[0, 0, 0], [-0.024 * S, 0.15 * S, -0.016 * S]], [0.008 * S, 0.003 * S], 8, 6), matMetal);
    antMast.position.set(-0.084 * S, L.hubH * 0.5 + 0.036 * S, -0.004 * S);
    const antTip = makeMesh('hub_antenna_beacon', makeLatheProfile([[0, -0.009 * S], [0.009 * S, 0], [0, 0.009 * S]], 8), matCore, false);
    antTip.position.set(-0.108 * S, L.hubH * 0.5 + 0.186 * S, -0.020 * S);
    hubBone.add(antBase, antMast, antTip);

    // Spinning Central Turbine Core
    const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, 0, L.hubD * 0.5 + 0.024 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = makeBeveledExtrude(makeCogPoints(10, L.rCore * 1.18, L.rCore * 0.86, 0.45), 0.016 * S, 0.003 * S, { axis: 'z' });
    corePivot.add(makeMesh('core_turbine_cog', cogGeo, matAccent));
    const coreLensGeo = makeLatheProfile([[0, -0.006 * S], [L.rCore * 0.72, -0.006 * S], [L.rCore * 0.72, 0.010 * S], [L.rCore * 0.42, 0.018 * S], [0, 0.020 * S]], 16);
    const coreLens = makeMesh('core_plasma_lens', coreLensGeo, matCore, false);
    coreLens.rotation.x = Math.PI * 0.5;
    corePivot.add(coreLens);

    const coreGlassGeo = makeLatheProfile([[0, 0.004 * S], [L.rCore * 0.86, 0.004 * S], [L.rCore * 0.80, 0.022 * S], [L.rCore * 0.46, 0.032 * S], [0, 0.034 * S]], 16);
    const coreGlass = makeMesh('core_glass_dome', coreGlassGeo, matGlass, false);
    coreGlass.rotation.x = Math.PI * 0.5;
    coreGlass.position.set(0, 0, L.hubD * 0.5 + 0.024 * S);
    hubBone.add(coreGlass);

    // ---- 2. Left (-X) & Right (+X) 3-Stage Z-Fold Mechanical Wing Chains ----
    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount',
            wingType: 'avian',
            scale: S,
            scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount
        });
        const sgn = chain.sgn;

        // Scapula-to-shoulder mechanical bridge strut
        makeStrutBetween(
            `wing_scapula_bridge_${side}`,
            [sgn * (L.hubW * 0.36), 0.012 * S, 0],
            [sgn * L.scapulaHalfW, 0.012 * S, 0],
            [0.022 * S, 0.018 * S],
            matMetal,
            { embed: 0.020 * S, radialSeg: 8, parent: hubBone }
        );

        // Shoulder servo drum & armored yoke
        const shYoke = markNamedPart(makeMesh(
            `wing_shoulder_yoke_${side}`,
            makeRoundedBox(0.095 * S, 0.092 * S, 0.078 * S, 0.018 * S, 2, 2.4),
            matArmor
        ));
        shYoke.position.set(sgn * 0.024 * S, 0.016 * S, 0);
        const shServoGeo = makeLatheProfile([[0, -0.044 * S], [L.rServo, -0.044 * S], [L.rServo * 1.06, 0], [L.rServo, 0.044 * S], [0, 0.044 * S]], 12);
        const shServo = makeMesh(`wing_shoulder_servo_${side}`, shServoGeo, matMetal);
        shServo.rotation.x = Math.PI * 0.5;
        chain.shoulderHost.add(shYoke, shServo);

        // Humerus armored hydraulic spar
        makeStrutBetween(
            `wing_humerus_piston_${side}`,
            [sgn * 0.02 * S, -0.036 * S, 0.014 * S],
            [chain.humerusEndLocal[0] * 0.88, chain.humerusEndLocal[1] * 0.88 - 0.024 * S, chain.humerusEndLocal[2] * 0.88 + 0.014 * S],
            [0.014 * S, 0.010 * S],
            matAccent,
            { embed: 0.016 * S, radialSeg: 8, parent: chain.shoulderHost }
        );

        // Elbow rotary joint + exposed mechanical cog
        const elDrumGeo = makeLatheProfile([[0, -0.036 * S], [L.rServo * 0.88, -0.036 * S], [L.rServo * 0.94, 0], [L.rServo * 0.88, 0.036 * S], [0, 0.036 * S]], 12);
        const elDrum = markNamedPart(makeMesh(`wing_elbow_servo_${side}`, elDrumGeo, matFrame));
        elDrum.rotation.x = Math.PI * 0.5;
        const elCogGeo = makeBeveledExtrude(makeCogPoints(8, L.rServo * 0.82, L.rServo * 0.60, 0.45), 0.014 * S, 0.0025 * S, { axis: 'z' });
        const elCog = makeMesh(`wing_elbow_cog_${side}`, elCogGeo, matAccent);
        elCog.position.set(0, 0, 0.034 * S);
        const elArmorCap = makeMesh(`wing_elbow_cap_${side}`, makeRoundedBox(0.072 * S, 0.064 * S, 0.056 * S, 0.014 * S, 2, 2.4), matArmor);
        elArmorCap.position.set(sgn * 0.016 * S, 0.028 * S, 0);
        chain.elbowHost.add(elDrum, elCog, elArmorCap);

        // Leading-edge forearm aero-rail
        const radiusRail = makeMesh(
            `wing_radius_rail_${side}`,
            makeTaperedTube([[0, 0.022 * S, 0], [chain.radiusEndLocal[0], chain.radiusEndLocal[1] + 0.018 * S, chain.radiusEndLocal[2]]], [0.022 * S, 0.015 * S], 8, 8),
            matMetal
        );
        chain.elbowHost.add(radiusRail);

        // Wrist actuator knuckle + aero-canard spur
        const wrCap = markNamedPart(makeMesh(`wing_wrist_knuckle_${side}`, makeRoundedBox(0.062 * S, 0.058 * S, 0.050 * S, 0.014 * S, 2, 2.4), matArmor));
        const wrSpur = makeMesh(
            `wing_wrist_canard_${side}`,
            makeTaperedTube([[0, 0.012 * S, 0], [sgn * 0.055 * S, 0.115 * S, 0.032 * S]], [0.015 * S, 0.004 * S], 8, 6),
            matAccent
        );
        const wrGlowStrip = makeMesh(`wing_wrist_strip_${side}`, makeRoundedBox(0.032 * S, 0.012 * S, 0.056 * S, 0.003 * S, 2, 2.2), matCore, false);
        wrGlowStrip.position.set(sgn * 0.010 * S, 0.006 * S, 0);
        chain.wristHost.add(wrCap, wrSpur, wrGlowStrip);

        // 3-Tier Seraphim-Mecha Shingled Feather Armor
        buildAvianWingPlumage(chain, {
            primary: matArmor,
            covert: matFrame,
            tip: matCore,
            frame: matMetal
        }, {
            scale: S,
            style: 'seraphim_mecha',
            scapularCount: 3,
            secondaryCount: 5,
            primaryCount: 6,
            chordScale: 1.04
        });

        // Articulated Wingtip Energy Fan Pivot (mirrored L/R Z limits)
        const tipFanPivot = markNamedPart(makeBonePivot(`wing_tip_fan_${side}_pivot`, chain.wristHost, chain.manusEndLocal, {
            role: 'wing_tip_fan',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-25, 45] } : { z: [-45, 25] }
        }));
        const tipFanOffset = makeOffsetGroup(tipFanPivot, `wing_tip_fan_${side}_offset`, { rot: [0, 0, sgn * (-0.18 - foldAmount * 0.28)] });
        const tipFeatherMain = makeMesh(
            `wing_tip_blade_main_${side}`,
            makeFeatherGeo(0.32 * S * spanRatio, 0.072 * S, 0.014 * S, { side, style: 'seraphim_mecha', droop: 0.018 * S }),
            matArmor
        );
        tipFeatherMain.rotation.set(0, sgn * Math.PI * 0.5, 0);
        const tipEnergyGeo = makeFeatherGeo(0.28 * S * spanRatio, 0.042 * S, 0.008 * S, { side, style: 'seraphim_mecha', droop: 0.012 * S });
        const tipEnergyPair = makeVolumetricShellPair(`wing_tip_energy_${side}`, tipEnergyGeo, matCore, matEnergyHalo, { coreScale: 0.72 });
        tipEnergyPair.group.rotation.set(0, sgn * Math.PI * 0.5, sgn * -0.16);
        tipEnergyPair.group.position.set(sgn * 0.018 * S, -0.038 * S, 0.004 * S);
        tipFanOffset.add(tipFeatherMain, tipEnergyPair.group);

        // Optional Structure Module: Dorsal Thruster Nacelles & Sliding Vernier Flaps
        if (hasThrusterPods) {
            const podGroup = makeOffsetGroup(chain.shoulderHost, `wing_thruster_pod_${side}_offset`, {
                rot: [0.34, sgn * -0.18, sgn * 0.12],
                pos: [sgn * 0.078 * S, 0.068 * S, 0.056 * S]
            });
            const podBody = markNamedPart(makeMesh(
                `wing_thruster_housing_${side}`,
                makeRoundedBox(0.088 * S, 0.145 * S, 0.092 * S, 0.020 * S, 2, 2.4, 0.88),
                matArmor
            ));
            const podIntake = makeMesh(
                `wing_thruster_intake_${side}`,
                makeRecessedPanel(0.062 * S, 0.040 * S, 0.056 * S, 0.010 * S, 0.018 * S, 0.004 * S, { face: '+y' }),
                matFrame
            );
            podIntake.position.set(0, 0.076 * S, 0);
            const nozzleGeo = makeLatheProfile([
                [0, -0.056 * S],
                [L.rNozzle, -0.056 * S],
                [L.rNozzle * 0.78, -0.010 * S],
                [L.rNozzle * 0.88, 0.014 * S],
                [0, 0.014 * S]
            ], 14);
            const podNozzle = makeMesh(`wing_thruster_nozzle_${side}`, nozzleGeo, matMetal);
            podNozzle.position.set(0, -0.074 * S, 0);
            const throatGeo = makeLatheProfile([
                [0, -0.058 * S],
                [L.rNozzle * 0.72, -0.058 * S],
                [L.rNozzle * 0.62, -0.036 * S],
                [0, -0.036 * S]
            ], 12);
            const podThroat = makeMesh(`wing_thruster_throat_${side}`, throatGeo, matCore, false);
            podThroat.position.set(0, -0.074 * S, 0);
            podGroup.add(podBody, podIntake, podNozzle, podThroat);

            makeStrutBetween(
                `wing_thruster_pylon_${side}`,
                [sgn * 0.032 * S, 0.024 * S, 0.012 * S],
                [sgn * 0.074 * S, 0.060 * S, 0.048 * S],
                [0.016 * S, 0.014 * S],
                matFrame,
                { embed: 0.016 * S, radialSeg: 8, parent: chain.shoulderHost }
            );

            addSocket(`thruster_fx_${side}`, podGroup, [0, -0.132 * S, 0], [Math.PI * 0.5, 0, 0], {
                accepts: ['vfx_thruster']
            });

            // Prismatic Sliding Vernier Airbrake Flap (mirrored L/R X limits)
            const vernierPivot = markNamedPart(makeBonePivot(
                `vernier_flap_${side}_pivot`,
                chain.elbowHost,
                [chain.radiusEndLocal[0] * 0.45, chain.radiusEndLocal[1] * 0.45 + 0.036 * S, 0.036 * S],
                {
                    role: 'vernier_flap',
                    kind: 'prismatic_slide',
                    order: 'XYZ',
                    axes: ['x'],
                    limitsMeters: side === 'l' ? { x: [-L.vernierSlide, 0] } : { x: [0, L.vernierSlide] }
                }
            ));
            const vernierSlideOffset = makeOffsetGroup(vernierPivot, `vernier_flap_${side}_offset`, {
                rot: [0, 0, 0],
                pos: [sgn * (1.0 - foldAmount) * 0.028 * S, 0, 0]
            });
            const flapPlate = makeMesh(
                `wing_vernier_plate_${side}`,
                makeRoundedBox(0.16 * S, 0.056 * S, 0.018 * S, 0.006 * S, 2, 2.3),
                matArmor
            );
            const flapRail = makeMesh(
                `wing_vernier_rail_${side}`,
                makeRoundedBox(0.12 * S, 0.018 * S, 0.024 * S, 0.004 * S, 2, 2.2),
                matAccent
            );
            flapRail.position.set(0, -0.014 * S, -0.012 * S);
            vernierSlideOffset.add(flapPlate, flapRail);
        }

        // Oriented Wing OBB Collider (shrinks cleanly when folded)
        addCollider({
            name: `col_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.14 * S, chain.radiusEndLocal[2] * 0.5],
            rot: [0, 0, sgn * 0.18],
            halfExtents: [L.radiusLen * 0.68, 0.28 * S, 0.09 * S],
            layer: 'equipment'
        });
    }

    // ---- 3. Root Attachment Socket & Hub Collider ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({
        name: 'col_wing_hub',
        type: 'box',
        parentNode: hubBone,
        center: [0, 0, 0],
        halfExtents: [L.hubW * 0.58, L.hubH * 0.58, 0.075 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.48 * S).toFixed(4))
        }
    });
}