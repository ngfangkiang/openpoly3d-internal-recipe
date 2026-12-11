// Asset: tactical_ballistic_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (helmet) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Features: Conformal ballistic shell, hinged riot/tactical visor, flip-down quad NVG, ARC rails & ComTac headset

export const meta = {
    id: 'tactical_ballistic_helmet',
    name: 'Tactical Ballistic Helmet',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'hinged_visor', 'hinged_nvg', 'tactical_rails'],
    sceneTags: ['helmet', 'tactical', 'ballistic', 'military', 'wearable', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'desert_coyote', 'urban_slate'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        hasNvgMount: { type: 'boolean', group: 'structure', default: true },
        hasCommsHeadset: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spec-Ops Ready',
            values: { colorway: 'ranger_olive', fitClearance: 1.0, openAmount: 0.2, hasNvgMount: true, hasCommsHeadset: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Recon Shell',
            values: { colorway: 'desert_coyote', fitClearance: 0.95, openAmount: 0.0, hasNvgMount: false, hasCommsHeadset: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Breacher Full Kit',
            values: { colorway: 'urban_slate', fitClearance: 1.15, openAmount: 0.0, hasNvgMount: true, hasCommsHeadset: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Raid NVG Active',
            values: { colorway: 'urban_slate', fitClearance: 1.05, openAmount: 0.0, hasNvgMount: true, hasCommsHeadset: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Comms Patrol',
            values: { colorway: 'desert_coyote', fitClearance: 1.0, openAmount: 0.8, hasNvgMount: false, hasCommsHeadset: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_plate_carrier', 'ballistic_combat_goggles', 'modular_assault_pack', 'spec_ops_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'desert_coyote', 'urban_slate'], 'ranger_olive');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const hasNvgMount = options.hasNvgMount !== undefined ? Boolean(options.hasNvgMount) : true;
    const hasCommsHeadset = options.hasCommsHeadset !== undefined ? Boolean(options.hasCommsHeadset) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasNvgMount, hasCommsHeadset, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: {
            shell: '#4B5842',
            trim: '#2B302C',
            cloth: '#3A4234',
            metal: '#5A636E',
            visor: '#8FD3F4',
            optic: '#00E5FF',
            strobe: '#FF9E2C',
            patchBg: '#2F362B',
            patchAccent: '#D4A24C'
        },
        desert_coyote: {
            shell: '#B3966F',
            trim: '#5E4B37',
            cloth: '#8C7456',
            metal: '#6A6258',
            visor: '#A8D8EA',
            optic: '#3BF59C',
            strobe: '#FF9E2C',
            patchBg: '#4E3F2E',
            patchAccent: '#E2C285'
        },
        urban_slate: {
            shell: '#3F4752',
            trim: '#242930',
            cloth: '#2E343D',
            metal: '#8A96A4',
            visor: '#7CC6F2',
            optic: '#00E5FF',
            strobe: '#FF3B6B',
            patchBg: '#232830',
            patchAccent: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const headCenterY = -headH * 0.48;
    const shellExpand = 0.082 * fitClearance;
    const wallThick = 0.022 * S;
    const shellSurfOff = (shellExpand * headH * 0.48) + wallThick;

    const ptCrown = evalVinylHeadPoint(headH, 0, 88, shellSurfOff);
    const ptShroud = evalVinylHeadPoint(headH, 0, 34, shellSurfOff - 0.004 * S);
    const ptTrunnionL = evalVinylHeadPoint(headH, 86, 8, shellSurfOff - 0.004 * S);
    const ptRearPanel = evalVinylHeadPoint(headH, 180, 14, shellSurfOff - 0.002 * S);
    const ptNapeDial = evalVinylHeadPoint(headH, 180, -24, shellSurfOff * 0.72);
    const ptStrobe = evalVinylHeadPoint(headH, 180, 52, shellSurfOff - 0.003 * S);
    const ptRailL = evalVinylHeadPoint(headH, 90, 2, shellSurfOff - 0.002 * S);

    const L = strictLayout({
        S,
        headH,
        headCenterY,
        innerRx: Math.max(0.18 * S, (clr.innerRx || 0.19 * S)),
        innerRz: Math.max(0.18 * S, (clr.innerRz || 0.19 * S)),
        shellExpand,
        wallThick,
        shellSurfOff,
        crownTopY: headCenterY + ptCrown[1] + 0.012 * S,
        shroudY: headCenterY + ptShroud[1],
        shroudZ: ptShroud[2],
        visorPivotY: headCenterY + ptTrunnionL[1],
        visorPivotZ: ptTrunnionL[2],
        trunnionX: ptTrunnionL[0],
        rearPanelY: headCenterY + ptRearPanel[1],
        rearPanelZ: ptRearPanel[2],
        napeDialY: headCenterY + ptNapeDial[1],
        napeDialZ: ptNapeDial[2],
        strobeY: headCenterY + ptStrobe[1],
        strobeZ: ptStrobe[2],
        railX: ptRailL[0],
        railY: headCenterY + ptRailL[1],
        railZ: ptRailL[2],
        rBolt: 0.0065 * S,
        rDial: 0.022 * S,
        rTube: 0.018 * S,
        rLight: 0.015 * S
    });

    const matShell = makeMat('mat_helmet_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.72, metalness: 0.04,
        microKind: 'carbon_weave', weathering: 'subtle', aoMode: 'cool'
    });
    const matTrim = makeMat('mat_helmet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microKind: 'rubber', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_helmet_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_helmet_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVisor = makeMat('mat_helmet_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
    });
    const matOptic = makeMat('mat_nvg_optic', 'emissive_core', {
        color: pal.optic, roughness: 0.12, metalness: 0.16,
        emissive: pal.optic, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.optic, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.optic, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matStrobe = makeMat('mat_ir_strobe', 'emissive_core', {
        color: pal.strobe, roughness: 0.14, metalness: 0.12,
        emissive: pal.strobe, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: pal.strobe, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.strobe, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_tactical_patch', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchAccent;
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = pal.patchAccent;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.36);
        ctx.lineTo(w * 0.50, h * 0.20);
        ctx.lineTo(w * 0.76, h * 0.36);
        ctx.lineTo(w * 0.76, h * 0.46);
        ctx.lineTo(w * 0.50, h * 0.30);
        ctx.lineTo(w * 0.24, h * 0.46);
        ctx.closePath();
        ctx.fill();
        ctx.font = `bold ${Math.round(h * 0.26)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TF-01', w * 0.5, h * 0.70, w * 0.76);
    }, {
        width: 256, height: 160, roughness: 0.84, metalness: 0.02, transparent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_helmet_shell) matByName.mat_helmet_shell.color.set(p.shell);
        if (matByName.mat_helmet_trim) matByName.mat_helmet_trim.color.set(p.trim);
        if (matByName.mat_helmet_cloth) matByName.mat_helmet_cloth.color.set(p.cloth);
        if (matByName.mat_helmet_metal) matByName.mat_helmet_metal.color.set(p.metal);
        if (matByName.mat_helmet_visor) matByName.mat_helmet_visor.color.set(p.visor);
        if (matByName.mat_nvg_optic) {
            matByName.mat_nvg_optic.color.set(p.optic);
            setDayEmissive(matByName.mat_nvg_optic, p.optic, 0.18);
            setNightEmissive(matByName.mat_nvg_optic, p.optic, 1.35);
        }
        if (matByName.mat_ir_strobe) {
            matByName.mat_ir_strobe.color.set(p.strobe);
            setDayEmissive(matByName.mat_ir_strobe, p.strobe, 0.15);
            setNightEmissive(matByName.mat_ir_strobe, p.strobe, 1.45);
        }
    });

    // 1. Primary Ballistic Helmet Shell (double-walled conformal FAST high-cut profile)
    const helmCfg = {
        style: 'combat_helm',
        expand: L.shellExpand,
        crownExpand: L.shellExpand * 1.08,
        sideExpand: L.shellExpand * 1.04,
        backExpand: L.shellExpand * 1.12,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 62,
        faceTopElevDeg: 22,
        faceBotElevDeg: -26,
        chinGuard: false,
        browPeak: 0.014 * S,
        browOverhang: 0.012 * S,
        napeFlare: 0.015 * S,
        cheekDropDeg: 10,
        napeDropDeg: 28,
        rimBevel: 0.008 * S,
        segA: lodSeg(28, 18),
        segR: lodSeg(14, 10)
    };
    const shellMesh = markNamedPart(makeMesh('helmet_shell', makeHelmetShell(L.headH, helmCfg), matShell));
    shellMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(shellMesh);

    // Interior tactical foam comfort pads (visible from underside/low angles)
    const padCrown = makeMesh('pad_crown', makeRoundedBox(0.11 * S, 0.018 * S, 0.13 * S, 0.007 * S, 2, 2.3), matCloth);
    padCrown.position.set(0, L.crownTopY - L.wallThick - 0.012 * S, -0.01 * S);
    const padFront = makeMesh('pad_front', makeRoundedBox(0.12 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.3), matCloth);
    padFront.position.set(0, L.headCenterY + 0.08 * S, L.innerRz - 0.010 * S);
    const padRear = makeMesh('pad_rear', makeRoundedBox(0.12 * S, 0.040 * S, 0.020 * S, 0.006 * S, 2, 2.3), matCloth);
    padRear.position.set(0, L.headCenterY - 0.03 * S, -(L.innerRz - 0.010 * S));
    animGroup.add(padCrown, padFront, padRear);

    // 2. Forehead NVG Shroud Baseplate + 3 Hex Bolts (always present as core tactical hardware)
    const shroudBase = markNamedPart(makeMesh('nvg_shroud_base', makeRoundedBox(0.068 * S, 0.072 * S, 0.022 * S, 0.007 * S, 2, 2.4), matMetal));
    shroudBase.position.set(0, L.shroudY, L.shroudZ);
    shroudBase.rotation.x = -0.44;
    animGroup.add(shroudBase);

    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.008 * S], [L.rBolt * 0.6, 0.011 * S], [0, 0.011 * S]], lodSeg(8, 6));
    const boltOffsets = [[0, 0.024 * S], [-0.022 * S, -0.018 * S], [0.022 * S, -0.018 * S]];
    boltOffsets.forEach(([bx, by], idx) => {
        const bolt = makeMesh(`shroud_bolt_${idx + 1}`, boltGeo, matTrim);
        bolt.position.set(bx, by, 0.008 * S);
        bolt.rotation.x = Math.PI * 0.5;
        shroudBase.add(bolt);
    });

    // 3. Crown Velcro Loop Strips, Rear ID Patch Panel + Decal, Occipital Retention Dial & IR Strobe
    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const ptV = evalVinylHeadPoint(headH, sgn * 32, 66, L.shellSurfOff - 0.004 * S);
        const vStrip = makeMesh(`velcro_crown_${sideTag}`, makeRoundedBox(0.036 * S, 0.010 * S, 0.145 * S, 0.004 * S, 2, 2.2), matCloth);
        vStrip.position.set(ptV[0], L.headCenterY + ptV[1], ptV[2] - 0.012 * S);
        vStrip.rotation.z = -sgn * 0.42;
        vStrip.rotation.x = -0.10;
        animGroup.add(vStrip);
        if (idx > 1) break;
    }

    const rearVelcro = markNamedPart(makeMesh('velcro_rear_panel', makeRoundedBox(0.118 * S, 0.068 * S, 0.016 * S, 0.005 * S, 2, 2.3), matCloth));
    rearVelcro.position.set(0, L.rearPanelY, L.rearPanelZ);
    rearVelcro.rotation.x = 0.20;
    animGroup.add(rearVelcro);
    mountSurfaceDecal('decal_unit_patch', rearVelcro, matPatchDecal, [0.096 * S, 0.054 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const dialBase = makeMesh('occ_dial_base', makeRoundedBox(0.064 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.4), matTrim);
    dialBase.position.set(0, L.napeDialY, L.napeDialZ);
    dialBase.rotation.x = -0.26;
    const dialKnob = makeMesh('occ_dial_knob', makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.012 * S], [L.rDial * 0.78, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(12, 8)), matMetal);
    dialKnob.position.set(0, 0, -0.008 * S);
    dialKnob.rotation.x = -Math.PI * 0.5;
    dialBase.add(dialKnob);
    animGroup.add(dialBase);

    const strobeBase = markNamedPart(makeMesh('ir_strobe_base', makeRoundedBox(0.046 * S, 0.020 * S, 0.062 * S, 0.006 * S, 2, 2.4), matTrim));
    strobeBase.position.set(0, L.strobeY, L.strobeZ);
    strobeBase.rotation.x = 0.62;
    const strobeLens = makeMesh('ir_strobe_lens', makeRoundedBox(0.026 * S, 0.014 * S, 0.032 * S, 0.005 * S, 2, 2.4), matStrobe, false);
    strobeLens.position.set(0, 0.010 * S, 0);
    strobeBase.add(strobeLens);
    animGroup.add(strobeBase);

    // 4. 4-Point Chinstrap Harness & Chin Cup
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const ptTopF = evalVinylHeadPoint(headH, sgn * 68, -14, L.shellSurfOff * 0.58);
        const ptTopR = evalVinylHeadPoint(headH, sgn * 116, -24, L.shellSurfOff * 0.62);
        const ptJaw = [sgn * 0.115 * S, L.headCenterY - 0.145 * S, 0.048 * S];
        const ptChin = [sgn * 0.038 * S, L.headCenterY - 0.195 * S, 0.095 * S];

        const strapF = makeMesh(`chinstrap_front_${sideTag}`, makeTaperedTube([
            [ptTopF[0], L.headCenterY + ptTopF[1], ptTopF[2]],
            ptJaw,
            ptChin
        ], [0.008 * S, 0.008 * S, 0.007 * S], lodSeg(10, 6), lodSeg(6, 5), { profile: 'strap', aspect: 0.35 }), matCloth);
        const strapR = makeMesh(`chinstrap_rear_${sideTag}`, makeTaperedTube([
            [ptTopR[0], L.headCenterY + ptTopR[1], ptTopR[2]],
            ptJaw
        ], [0.008 * S, 0.007 * S], lodSeg(8, 5), lodSeg(6, 5), { profile: 'strap', aspect: 0.35 }), matCloth);
        const buckle = makeMesh(`chinstrap_buckle_${sideTag}`, makeRoundedBox(0.018 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.2), matTrim);
        buckle.position.set(ptJaw[0], ptJaw[1], ptJaw[2]);
        buckle.rotation.y = sgn * 0.45;
        animGroup.add(strapF, strapR, buckle);
    }
    const chinCup = makeMesh('chinstrap_cup', makeRoundedBox(0.082 * S, 0.028 * S, 0.036 * S, 0.009 * S, 2, 2.4), matTrim);
    chinCup.position.set(0, L.headCenterY - 0.198 * S, 0.098 * S);
    chinCup.rotation.x = 0.25;
    animGroup.add(chinCup);

    // 5. Temple Trunnion Hubs + Articulated Hinged Ballistic Visor (Zeroed Rest Pose)
    const trunnionGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.020 * S, 0.014 * S], [0.015 * S, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const trunnion = markNamedPart(makeMesh(`visor_trunnion_${sideTag}`, trunnionGeo, matMetal));
        trunnion.position.set(sgn * (L.trunnionX - 0.004 * S), L.visorPivotY, L.visorPivotZ);
        trunnion.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(trunnion);
    }

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'helmet_visor', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', {
        rot: [-(openAmount * 72 * Math.PI) / 180, 0, 0]
    });

    const visorMesh = markNamedPart(makeMesh('ballistic_visor', makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'riot_shield',
        visorThick: 0.010 * S,
        visorBotElevDeg: -16,
        seatInset: 0.002 * S,
        domeBulge: 0.012 * S,
        pivotOrigin: [0, L.visorPivotY - L.headCenterY, L.visorPivotZ]
    }), matVisor));
    visorOffset.add(visorMesh);

    const ptVisorTop = evalVinylHeadPoint(headH, 0, 21, L.shellSurfOff + 0.016 * S);
    const visorBrowBar = makeMesh('visor_brow_bar', makeTaperedTube([
        [-L.trunnionX * 0.86, 0.036 * S, 0.070 * S],
        [-L.trunnionX * 0.45, (L.headCenterY + ptVisorTop[1]) - L.visorPivotY, ptVisorTop[2] - L.visorPivotZ - 0.010 * S],
        [0, (L.headCenterY + ptVisorTop[1]) - L.visorPivotY + 0.006 * S, ptVisorTop[2] - L.visorPivotZ + 0.004 * S],
        [L.trunnionX * 0.45, (L.headCenterY + ptVisorTop[1]) - L.visorPivotY, ptVisorTop[2] - L.visorPivotZ - 0.010 * S],
        [L.trunnionX * 0.86, 0.036 * S, 0.070 * S]
    ], [0.008 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.008 * S], lodSeg(14, 10), lodSeg(6, 5), { profile: 'rect', aspect: 0.7 }), matTrim);
    visorOffset.add(visorBrowBar);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `visor_arm_${sideTag}`,
            [sgn * (L.trunnionX + 0.006 * S), 0, 0],
            [sgn * L.trunnionX * 0.86, 0.036 * S, 0.072 * S],
            [0.009 * S, 0.007 * S],
            matMetal,
            { embed: 0.008 * S, radialSeg: 6, parent: visorOffset }
        );
    }

    // 6. Optional Articulated Flip-Down Quad NVG + Rear Battery Counterweight
    let nvgFlipPivot = null;
    let nvgBridgeMesh = null;
    if (hasNvgMount) {
        nvgFlipPivot = markNamedPart(mountPivotAtLocal('nvg_flip_pivot', animGroup, [0, L.shroudY + 0.004 * S, L.shroudZ + 0.018 * S], {
            role: 'nvg_mount', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
        }));
        const nvgOffset = makeOffsetGroup(nvgFlipPivot, 'nvg_flip_offset', {
            rot: [-(openAmount * 84 * Math.PI) / 180, 0, 0]
        });

        const nvgBracket = makeMesh('nvg_dovetail_arm', makeRoundedBox(0.036 * S, 0.034 * S, 0.056 * S, 0.006 * S, 2, 2.4), matMetal);
        nvgBracket.position.set(0, -0.014 * S, 0.022 * S);
        nvgOffset.add(nvgBracket);

        makeStrutBetween('nvg_drop_arm', [0, -0.012 * S, 0.042 * S], [0, -0.072 * S, 0.074 * S], [0.011 * S, 0.010 * S], matMetal, {
            embed: 0.008 * S, radialSeg: 6, parent: nvgOffset
        });

        nvgBridgeMesh = markNamedPart(makeMesh('nvg_bridge_housing', makeRoundedBox(0.148 * S, 0.032 * S, 0.036 * S, 0.008 * S, 2, 2.4), matTrim));
        nvgBridgeMesh.position.set(0, -0.074 * S, 0.074 * S);
        nvgOffset.add(nvgBridgeMesh);

        const tubeGeo = makeLatheProfile([
            [0, -0.038 * S], [L.rTube * 0.85, -0.038 * S], [L.rTube * 0.92, -0.012 * S],
            [L.rTube * 1.06, -0.004 * S], [L.rTube * 1.06, 0.012 * S],
            [L.rTube, 0.016 * S], [L.rTube, 0.044 * S], [L.rTube * 0.82, 0.048 * S], [0, 0.048 * S]
        ], lodSeg(12, 8));
        const lensGeo = makeLatheProfile([
            [0, 0], [L.rTube * 0.72, 0], [L.rTube * 0.72, 0.005 * S], [0, 0.007 * S]
        ], lodSeg(10, 6));

        const tubeSpecs = [
            { tag: 'outer_l', x: 0.064 * S, yaw: 0.22 },
            { tag: 'inner_l', x: 0.026 * S, yaw: 0.04 },
            { tag: 'inner_r', x: -0.026 * S, yaw: -0.04 },
            { tag: 'outer_r', x: -0.064 * S, yaw: -0.22 }
        ];
        for (const t of tubeSpecs) {
            const tube = makeMesh(`nvg_tube_${t.tag}`, tubeGeo, matTrim);
            tube.position.set(t.x, -0.074 * S, 0.088 * S);
            tube.rotation.set(Math.PI * 0.5, 0, -t.yaw);
            const lensF = makeMesh(`nvg_lens_${t.tag}`, lensGeo, matOptic, false);
            lensF.position.set(0, 0.046 * S, 0);
            tube.add(lensF);
            nvgOffset.add(tube);
        }

        // Rear NVG Counterweight Battery Pack + Side Cable
        const batPack = markNamedPart(makeMesh('nvg_battery_pack', makeRoundedBox(0.092 * S, 0.056 * S, 0.034 * S, 0.009 * S, 2, 2.4), matTrim));
        batPack.position.set(0, L.rearPanelY - 0.012 * S, L.rearPanelZ - 0.018 * S);
        batPack.rotation.x = 0.22;
        const batCap = makeMesh('nvg_battery_cap', makeRoundedBox(0.068 * S, 0.018 * S, 0.038 * S, 0.005 * S, 2, 2.3), matMetal);
        batCap.position.set(0, 0.022 * S, 0);
        batPack.add(batCap);
        animGroup.add(batPack);

        const ptCableMid = evalVinylHeadPoint(headH, -135, 16, L.shellSurfOff + 0.006 * S);
        const ptCableFwd = evalVinylHeadPoint(headH, -70, 26, L.shellSurfOff + 0.006 * S);
        const batCable = makeMesh('nvg_power_cable', makeTaperedTube([
            [-0.036 * S, L.rearPanelY - 0.004 * S, L.rearPanelZ - 0.012 * S],
            [ptCableMid[0], L.headCenterY + ptCableMid[1], ptCableMid[2]],
            [ptCableFwd[0], L.headCenterY + ptCableFwd[1], ptCableFwd[2]],
            [-0.022 * S, L.shroudY, L.shroudZ]
        ], 0.0048 * S, lodSeg(14, 10), 6), matTrim);
        animGroup.add(batCable);
    }

    // 7. Optional ARC Side Rails, ComTac Headset Cups, Asymmetric Boom Mic (L) & Tactical Rail Light (R)
    if (hasCommsHeadset) {
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const rail = markNamedPart(makeMesh(`arc_rail_${sideTag}`, makeRoundedBox(0.020 * S, 0.044 * S, 0.165 * S, 0.006 * S, 2, 2.4), matTrim));
            rail.position.set(sgn * (L.railX + 0.004 * S), L.railY + 0.010 * S, L.railZ + 0.008 * S);
            rail.rotation.z = -sgn * 0.12;
            animGroup.add(rail);

            const railClamp = makeMesh(`arc_clamp_${sideTag}`, makeRoundedBox(0.026 * S, 0.032 * S, 0.036 * S, 0.005 * S, 2, 2.3), matMetal);
            railClamp.position.set(sgn * 0.006 * S, -0.004 * S, -0.042 * S);
            rail.add(railClamp);

            const cupPos = [sgn * (L.railX + 0.014 * S), L.headCenterY - 0.052 * S, L.railZ - 0.016 * S];
            makeStrutBetween(
                `headset_yoke_${sideTag}`,
                [sgn * (L.railX + 0.010 * S), L.railY + 0.006 * S, L.railZ - 0.034 * S],
                [cupPos[0], cupPos[1] + 0.032 * S, cupPos[2]],
                [0.006 * S, 0.0055 * S],
                matMetal,
                { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
            );

            const earCup = markNamedPart(makeMesh(`comms_earcup_${sideTag}`, makeRoundedBox(0.040 * S, 0.094 * S, 0.074 * S, 0.015 * S, 2, 2.5), matTrim));
            earCup.position.set(cupPos[0], cupPos[1], cupPos[2]);
            earCup.rotation.z = sgn * 0.08;
            const earPad = makeMesh(`comms_earpad_${sideTag}`, makeRoundedBox(0.016 * S, 0.084 * S, 0.064 * S, 0.007 * S, 2, 2.3), matCloth);
            earPad.position.set(-sgn * 0.020 * S, 0, 0);
            earCup.add(earPad);
            animGroup.add(earCup);
        }

        // Hero Asymmetry Left (+X): Comms Boom Microphone
        const micStart = [L.railX + 0.020 * S, L.headCenterY - 0.072 * S, L.railZ + 0.004 * S];
        const micTipPos = [0.068 * S, L.headCenterY - 0.132 * S, 0.175 * S];
        const boomArm = markNamedPart(makeMesh('comms_boom_arm', makeTaperedTube([
            micStart,
            [L.railX + 0.022 * S, L.headCenterY - 0.112 * S, 0.098 * S],
            micTipPos
        ], [0.0052 * S, 0.0048 * S, 0.0044 * S], lodSeg(12, 8), 6), matTrim));
        const micFoam = makeMesh('comms_boom_tip', makeSmoothBlob(0.014 * S, { scaleX: 0.9, scaleY: 0.85, scaleZ: 1.5, amp: 0.04 }), matCloth);
        micFoam.position.set(micTipPos[0], micTipPos[1], micTipPos[2]);
        animGroup.add(boomArm, micFoam);

        // Hero Asymmetry Right (-X): Tactical Rail Flashlight / IR Illuminator
        const lightBody = markNamedPart(makeMesh('rail_flashlight_body', makeLatheProfile([
            [0, -0.044 * S], [L.rLight * 0.9, -0.044 * S], [L.rLight * 0.9, 0.024 * S],
            [L.rLight * 1.15, 0.030 * S], [L.rLight * 1.15, 0.052 * S], [0, 0.052 * S]
        ], lodSeg(12, 8)), matMetal));
        lightBody.position.set(-(L.railX + 0.024 * S), L.railY + 0.014 * S, L.railZ + 0.044 * S);
        lightBody.rotation.x = Math.PI * 0.5;
        const lightLens = makeMesh('rail_flashlight_lens', makeLatheProfile([
            [0, 0], [L.rLight * 0.92, 0], [L.rLight * 0.92, 0.004 * S], [0, 0.006 * S]
        ], lodSeg(10, 6)), matOptic, false);
        lightLens.position.set(0, 0.051 * S, 0);
        lightBody.add(lightLens);
        animGroup.add(lightBody);
    }

    // 8. Hardware Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });
    addSocket('optic_rail', animGroup, [-(L.railX + 0.022 * S), L.railY + 0.012 * S, L.railZ + 0.020 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(shellMesh, { name: 'col_helmet_shell', type: 'sphere', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(visorMesh, { name: 'col_helmet_visor', type: 'box', parentNode: visorPivot, layer: 'equipment' });
    if (hasNvgMount && nvgFlipPivot && nvgBridgeMesh) {
        addAutoCollider(nvgBridgeMesh, { name: 'col_nvg_unit', type: 'box', parentNode: nvgFlipPivot, layer: 'equipment' });
    }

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