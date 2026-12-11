// Asset: welding_mask_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Industrial flip-up auto-darkening welding helmet with ratchet headgear & asymmetric work lamp.

export const meta = {
    id: 'welding_mask_helmet',
    name: 'Welding Mask Helmet',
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
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'flip_visor', 'auto_darkening_lens'],
    sceneTags: ['helmet', 'welding', 'industrial', 'wearable', 'workshop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'foundry_amber', options: ['foundry_amber', 'cobalt_steel', 'hazard_carbon'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasSideLamp: { type: 'boolean', group: 'structure', default: true },
        hasRespiratorVent: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Foundry Amber Ready',
            values: { colorway: 'foundry_amber', fitClearance: 1.0, openAmount: 0.0, hasSideLamp: true, hasRespiratorVent: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cobalt Shell',
            values: { colorway: 'cobalt_steel', fitClearance: 0.95, openAmount: 0.0, hasSideLamp: false, hasRespiratorVent: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Hazard Rig',
            values: { colorway: 'hazard_carbon', fitClearance: 1.15, openAmount: 0.25, hasSideLamp: true, hasRespiratorVent: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Arc Inspection',
            values: { colorway: 'foundry_amber', fitClearance: 1.05, openAmount: 0.5, hasSideLamp: true, hasRespiratorVent: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Flipped-Up Cobalt',
            values: { colorway: 'cobalt_steel', fitClearance: 1.0, openAmount: 1.0, hasSideLamp: false, hasRespiratorVent: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['heavy_welding_gauntlets', 'plasma_arc_welder', 'workshop_tool_backpack', 'industrial_welder_character'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['foundry_amber', 'cobalt_steel', 'hazard_carbon'], 'foundry_amber');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideLamp = options.hasSideLamp !== undefined ? Boolean(options.hasSideLamp) : true;
    const hasRespiratorVent = options.hasRespiratorVent !== undefined ? Boolean(options.hasRespiratorVent) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasSideLamp, hasRespiratorVent, nightMode, scale: S });

    const PALETTES = {
        foundry_amber: { shell: '#D9822B', liner: '#3A414A', metal: '#B8C4D0', leather: '#5A3A22', glass: '#1E5B45', accent: '#FF9E2C', stripe: '#2E333B' },
        cobalt_steel: { shell: '#2F6FD6', liner: '#2E333B', metal: '#C4CFD9', leather: '#4C3626', glass: '#1B5E58', accent: '#00E5FF', stripe: '#EEF5FB' },
        hazard_carbon: { shell: '#424952', liner: '#262B31', metal: '#D4A24C', leather: '#4A311E', glass: '#1D543B', accent: '#FF9E2C', stripe: '#E2A829' }
    };
    const pal = PALETTES[colorway] || PALETTES.foundry_amber;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const baseHeadH = 0.42;
    const clr = evalWearableClearance('helmet', {
        headH: baseHeadH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const headH = baseHeadH * S;
    const headCenterY = -headH * 0.48;
    const shellExpand = 1.12 * fitClearance;
    const pivotRelY = headH * 0.03;
    const pivotRelZ = headH * 0.06;
    const innerRx = (clr.innerRx || 0.21) * S;
    const innerRz = (clr.innerRz || 0.22) * S;
    const trunnionX = Math.max(innerRx + 0.022 * S, headH * 0.545 * fitClearance);

    const L = strictLayout({
        S,
        headH,
        headCenterY,
        shellExpand,
        pivotRelY,
        pivotRelZ,
        visorPivotY: headCenterY + pivotRelY,
        visorPivotZ: pivotRelZ,
        innerRx,
        innerRz,
        trunnionX,
        wallThick: 0.020 * S,
        visorThick: 0.020 * S,
        adfW: 0.215 * S,
        adfH: 0.118 * S,
        adfD: 0.044 * S,
        rKnob: 0.032 * S,
        rDial: 0.036 * S,
        rLamp: 0.026 * S,
        rFilter: 0.030 * S,
        rSensor: 0.0085 * S,
        rBolt: 0.008 * S
    });

    const matShell = makeMat('mat_welding_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.30,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matLiner = makeMat('mat_headgear_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'knurled_grip'
    });
    const matLeather = makeMat('mat_sweatband_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matAdfGlass = makeMat('mat_adf_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.24,
        transparent: true, opacity: 0.84, depthWrite: false, side: THREE.FrontSide
    });
    const matLedCore = makeMat('mat_status_led', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.08,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLampCore = makeMat('mat_lamp_lens', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.06,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.75 : 0.18,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.75
    });

    const matStencilDecal = makeCanvasDecal('mat_welding_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(10, 14, w - 20, 14);
        ctx.fillRect(10, h - 28, w - 20, 14);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DIN 9-13', w * 0.5, h * 0.5, w - 32);
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.foundry_amber;
        if (matByName.mat_welding_shell) matByName.mat_welding_shell.color.set(p.shell);
        if (matByName.mat_headgear_liner) matByName.mat_headgear_liner.color.set(p.liner);
        if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
        if (matByName.mat_sweatband_leather) matByName.mat_sweatband_leather.color.set(p.leather);
        if (matByName.mat_adf_glass) matByName.mat_adf_glass.color.set(p.glass);
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(p.accent);
            setDayEmissive(matByName.mat_status_led, p.accent, 0.28);
            setNightEmissive(matByName.mat_status_led, p.accent, 1.55);
        }
    });

    const helmCfg = {
        style: 'open_face',
        expand: L.shellExpand,
        crownExpand: L.shellExpand * 1.02,
        sideExpand: L.shellExpand * 1.01,
        backExpand: L.shellExpand * 1.03,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 64,
        faceTopElevDeg: 32,
        faceBotElevDeg: -38,
        aperturePower: 2.6,
        crownRidge: 0.012 * S,
        napeFlare: 0.014 * S,
        rimBevel: 0.005 * S
    };

    const innerShell = markNamedPart(makeMesh('inner_helmet_shell', makeHelmetShell(L.headH, helmCfg), matLiner));
    innerShell.position.set(0, L.headCenterY, 0);
    animGroup.add(innerShell);

    const crownPts = [];
    for (let i = 0; i <= 6; i++) {
        const elev = 36 + i * 16;
        const p = evalVinylHeadPoint(L.headH, elev <= 90 ? 0 : 180, elev <= 90 ? elev : 180 - elev, L.headH * (L.shellExpand - 1.0) + L.wallThick * 0.85);
        crownPts.push([p[0], p[1] + L.headCenterY, p[2]]);
    }
    const crownRib = markNamedPart(makeMesh('crown_rib_center', makeTaperedTube(crownPts, [0.014 * S, 0.020 * S, 0.022 * S, 0.020 * S, 0.018 * S, 0.016 * S, 0.012 * S], 16, 8, { profile: 'd_trim', aspect: 1.25 }), matShell));
    animGroup.add(crownRib);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pVent = evalVinylHeadPoint(L.headH, sgn * 48, 56, L.headH * (L.shellExpand - 1.0) + L.wallThick * 0.55);
        const ventPod = makeMesh(`top_vent_pod_${tag}`, makeRoundedBox(0.036 * S, 0.020 * S, 0.072 * S, 0.006 * S, 2, 2.4), matMetal);
        ventPod.position.set(pVent[0], pVent[1] + L.headCenterY, pVent[2]);
        ventPod.rotation.set(-0.22, sgn * 0.32, -sgn * 0.45);
        animGroup.add(ventPod);
    }

    const browPadPts = [];
    for (let i = -3; i <= 3; i++) {
        const az = i * 18;
        const p = evalVinylHeadPoint(L.headH, az, 26, L.headH * (L.shellExpand - 1.0) - 0.004 * S);
        browPadPts.push([p[0], p[1] + L.headCenterY, p[2]]);
    }
    const browPad = markNamedPart(makeMesh('brow_sweatband_pad', makeTaperedTube(browPadPts, 0.015 * S, 14, 8, { profile: 'strap', aspect: 0.72 }), matLeather));
    animGroup.add(browPad);

    const pNape = evalVinylHeadPoint(L.headH, 180, -18, L.headH * (L.shellExpand - 1.0) + L.wallThick * 0.75);
    const ratchetHost = markNamedPart(makeMesh('rear_ratchet_housing', makeRoundedBox(0.115 * S, 0.078 * S, 0.044 * S, 0.014 * S, 2, 2.4), matLiner));
    ratchetHost.position.set(0, pNape[1] + L.headCenterY, pNape[2] - 0.008 * S);
    ratchetHost.rotation.x = 0.22;
    animGroup.add(ratchetHost);

    const dialGeo = makeBeveledExtrude(makeCogPoints(10, L.rDial, L.rDial * 0.78, 0.45), 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const ratchetDial = markNamedPart(makeMesh('rear_ratchet_dial', dialGeo, matMetal));
    ratchetDial.position.set(0, pNape[1] + L.headCenterY - 0.004 * S, pNape[2] - 0.032 * S);
    ratchetDial.rotation.x = 0.22;
    animGroup.add(ratchetDial);

    const dialCapGeo = makeLatheProfile([
        [0, 0], [L.rDial * 0.56, 0], [L.rDial * 0.60, 0.010 * S], [L.rDial * 0.44, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const dialCap = makeMesh('rear_ratchet_cap', dialCapGeo, matShell);
    dialCap.position.set(0, pNape[1] + L.headCenterY - 0.006 * S, pNape[2] - 0.040 * S);
    dialCap.rotation.x = -Math.PI * 0.5 + 0.22;
    animGroup.add(dialCap);

    const napePts = [];
    for (let i = -4; i <= 4; i++) {
        const az = 180 + i * 22;
        const p = evalVinylHeadPoint(L.headH, az, -14, L.headH * (L.shellExpand - 1.0) + L.wallThick * 0.55);
        napePts.push([p[0], p[1] + L.headCenterY, p[2]]);
    }
    const napeStrap = makeMesh('nape_strap_band', makeTaperedTube(napePts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 1.4 }), matLeather);
    animGroup.add(napeStrap);

    const knobProfile = [
        [0, -0.022 * S], [L.rKnob * 0.72, -0.022 * S], [L.rKnob * 0.76, 0.006 * S],
        [L.rKnob, 0.012 * S], [L.rKnob, 0.028 * S], [L.rKnob * 0.78, 0.034 * S], [0, 0.034 * S]
    ];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const knob = markNamedPart(makeMesh(`temple_trunnion_${tag}`, makeLatheProfile(knobProfile, 14), matMetal));
        knob.position.set(sgn * L.trunnionX, L.visorPivotY, L.visorPivotZ);
        knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(knob);

        const knobTab = makeMesh(`temple_knob_tab_${tag}`, makeRoundedBox(0.018 * S, L.rKnob * 1.85, 0.014 * S, 0.004 * S, 2, 2.3), matShell);
        knobTab.position.set(sgn * (L.trunnionX + 0.028 * S), L.visorPivotY, L.visorPivotZ);
        animGroup.add(knobTab);
    }

    if (hasSideLamp) {
        const lampX = -(L.trunnionX + 0.014 * S);
        const lampY = L.visorPivotY + 0.068 * S;
        const lampZ = L.visorPivotZ + 0.018 * S;
        const lampBracket = markNamedPart(makeMesh('side_lamp_bracket_r', makeStrutBetween('lamp_strut_r', [-(L.trunnionX - 0.032 * S), lampY - 0.008 * S, lampZ - 0.008 * S], [lampX, lampY, lampZ], 0.014 * S, matMetal, { embed: 0.014 * S }).geometry, matMetal));
        animGroup.add(lampBracket);

        const lampBodyGeo = makeLatheProfile([
            [0, -0.052 * S], [L.rLamp * 0.82, -0.052 * S], [L.rLamp * 0.96, -0.038 * S],
            [L.rLamp * 0.96, 0.024 * S], [L.rLamp * 1.12, 0.032 * S], [L.rLamp * 1.12, 0.050 * S],
            [L.rLamp * 0.90, 0.054 * S], [0, 0.054 * S]
        ], 14);
        const lampBody = markNamedPart(makeMesh('side_lamp_barrel_r', lampBodyGeo, matLiner));
        lampBody.position.set(lampX, lampY, lampZ);
        lampBody.rotation.x = Math.PI * 0.5;
        animGroup.add(lampBody);

        const lampBezelGeo = makeLatheProfile([
            [0, 0], [L.rLamp * 1.16, 0], [L.rLamp * 1.18, 0.014 * S], [L.rLamp * 0.92, 0.018 * S], [0, 0.018 * S]
        ], 14);
        const lampBezel = makeMesh('side_lamp_bezel_r', lampBezelGeo, matMetal);
        lampBezel.position.set(lampX, lampY, lampZ + 0.042 * S);
        lampBezel.rotation.x = Math.PI * 0.5;
        animGroup.add(lampBezel);

        const lampLensGeo = makeLatheProfile([
            [0, 0], [L.rLamp * 0.84, 0], [L.rLamp * 0.80, 0.010 * S], [0, 0.012 * S]
        ], 12);
        const lampLens = markNamedPart(makeMesh('side_lamp_lens_r', lampLensGeo, matLampCore, false));
        lampLens.position.set(lampX, lampY, lampZ + 0.054 * S);
        lampLens.rotation.x = Math.PI * 0.5;
        animGroup.add(lampLens);

        const pBatt = evalVinylHeadPoint(L.headH, -135, 10, L.headH * (L.shellExpand - 1.0) + L.wallThick * 0.85);
        const battPack = markNamedPart(makeMesh('side_battery_pack_r', makeRoundedBox(0.052 * S, 0.072 * S, 0.036 * S, 0.009 * S, 2, 2.4), matShell));
        battPack.position.set(pBatt[0], pBatt[1] + L.headCenterY, pBatt[2]);
        battPack.rotation.y = -Math.PI * 0.28;
        animGroup.add(battPack);

        const cablePts = [
            [lampX, lampY, lampZ - 0.044 * S],
            [lampX - 0.012 * S, lampY - 0.010 * S, lampZ - 0.115 * S],
            [pBatt[0] - 0.014 * S, pBatt[1] + L.headCenterY + 0.018 * S, pBatt[2] + 0.020 * S],
            [pBatt[0], pBatt[1] + L.headCenterY + 0.012 * S, pBatt[2]]
        ];
        const lampCable = makeMesh('side_lamp_cable_r', makeTaperedTube(cablePts, 0.0065 * S, 12, 6), matLiner);
        animGroup.add(lampCable);
    }

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_flip',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const openRad = openAmount * (80 * Math.PI / 180);
    const visorHost = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openRad, 0, 0] });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: L.visorThick,
        seatInset: -0.010 * S,
        rimOverlapDeg: 14,
        domeBulge: 0.040 * S,
        keelRidge: 0.018 * S,
        browStep: 0.012 * S,
        visorBotElevDeg: -48,
        pivotOrigin: [0, L.pivotRelY, L.pivotRelZ]
    });
    const weldingShield = markNamedPart(makeMesh('welding_shield_shell', visorGeo, matShell));
    visorHost.add(weldingShield);

    const pFrontEye = evalVinylHeadPoint(L.headH, 0, 2, L.headH * (L.shellExpand - 1.0) + L.wallThick + 0.042 * S);
    const frontZInVisor = pFrontEye[2] - L.pivotRelZ;
    const frontYInVisor = pFrontEye[1] - L.pivotRelY;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pCheek = evalVinylHeadPoint(L.headH, sgn * 62, -6, L.headH * (L.shellExpand - 1.0) + L.wallThick * 0.65);
        const hingeArm = makeStrutBetween(
            `shield_hinge_arm_${tag}`,
            [sgn * (L.trunnionX + 0.004 * S), 0, 0],
            [pCheek[0], pCheek[1] - L.pivotRelY, pCheek[2] - L.pivotRelZ],
            [0.014 * S, 0.012 * S],
            matMetal,
            { embed: 0.018 * S, parent: visorHost }
        );
        markNamedPart(hingeArm);

        const cheekRib = makeMesh(`cheek_rib_${tag}`, makeRoundedBox(0.022 * S, 0.095 * S, 0.048 * S, 0.006 * S, 2, 2.3), matLiner);
        cheekRib.position.set(sgn * (L.adfW * 0.56), frontYInVisor - 0.045 * S, frontZInVisor - 0.036 * S);
        cheekRib.rotation.set(0.18, sgn * 0.42, sgn * 0.14);
        visorHost.add(cheekRib);
    }

    const adfHousing = markNamedPart(makeMesh('adf_cartridge_housing', makeRecessedPanel(L.adfW, L.adfH, L.adfD, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matLiner));
    adfHousing.position.set(0, frontYInVisor, frontZInVisor - 0.010 * S);
    visorHost.add(adfHousing);

    const adfGlass = markNamedPart(makeMesh('adf_filter_glass', makeRoundedBox(L.adfW - 0.038 * S, L.adfH - 0.042 * S, 0.010 * S, 0.003 * S, 2, 2.2), matAdfGlass, false));
    adfGlass.position.set(0, frontYInVisor - 0.004 * S, frontZInVisor + 0.003 * S);
    visorHost.add(adfGlass);

    const solarBar = makeMesh('adf_solar_bar', makeRoundedBox(L.adfW * 0.56, 0.014 * S, 0.012 * S, 0.003 * S, 2, 2.2), matMetal);
    solarBar.position.set(0, frontYInVisor + L.adfH * 0.36, frontZInVisor + 0.009 * S);
    visorHost.add(solarBar);

    const sensorGeo = makeLatheProfile([[0, 0], [L.rSensor, 0], [L.rSensor * 0.85, 0.008 * S], [0, 0.010 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sensor = makeMesh(`adf_sensor_${tag}`, sensorGeo, matMetal);
        sensor.position.set(sgn * L.adfW * 0.36, frontYInVisor + L.adfH * 0.36, frontZInVisor + 0.008 * S);
        sensor.rotation.x = Math.PI * 0.5;
        visorHost.add(sensor);
    }

    const statusLed = markNamedPart(makeMesh('adf_status_led', makeRoundedBox(0.018 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.2), matLedCore, false));
    statusLed.position.set(-L.adfW * 0.36, frontYInVisor - L.adfH * 0.36, frontZInVisor + 0.010 * S);
    visorHost.add(statusLed);

    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.008 * S], [L.rBolt * 0.65, 0.011 * S], [0, 0.011 * S]], 6);
    for (const [bx, by] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
        const bolt = makeMesh(`adf_bolt_${bx > 0 ? 'l' : 'r'}_${by > 0 ? 't' : 'b'}`, boltGeo, matMetal);
        bolt.position.set(bx * (L.adfW * 0.44), frontYInVisor + by * (L.adfH * 0.41), frontZInVisor + 0.009 * S);
        bolt.rotation.x = Math.PI * 0.5;
        visorHost.add(bolt);
    }

    const pBrow = evalVinylHeadPoint(L.headH, 0, 26, L.headH * (L.shellExpand - 1.0) + L.wallThick + 0.036 * S);
    const browDeflector = markNamedPart(makeMesh('brow_deflector_crest', makeRoundedBox(0.165 * S, 0.056 * S, 0.040 * S, 0.010 * S, { segments: 2, smoothness: 2.4, taper: 0.84 }), matShell));
    browDeflector.position.set(0, pBrow[1] - L.pivotRelY, pBrow[2] - L.pivotRelZ - 0.012 * S);
    browDeflector.rotation.x = -0.34;
    visorHost.add(browDeflector);

    mountSurfaceDecal('shield_badge_decal', browDeflector, matStencilDecal, [0.115 * S, 0.040 * S], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: visorHost
    });

    if (hasRespiratorVent) {
        const pChin = evalVinylHeadPoint(L.headH, 0, -34, L.headH * (L.shellExpand - 1.0) + L.wallThick + 0.034 * S);
        const chinY = pChin[1] - L.pivotRelY;
        const chinZ = pChin[2] - L.pivotRelZ;

        const chinBaffle = markNamedPart(makeMesh('chin_spark_baffle', makeRoundedBox(0.142 * S, 0.068 * S, 0.056 * S, 0.014 * S, { segments: 2, smoothness: 2.4, taper: 1.15 }), matLiner));
        chinBaffle.position.set(0, chinY, chinZ - 0.014 * S);
        chinBaffle.rotation.x = 0.28;
        visorHost.add(chinBaffle);

        const filterGeo = makeLatheProfile([
            [0, -0.018 * S], [L.rFilter * 0.72, -0.018 * S], [L.rFilter, 0.006 * S],
            [L.rFilter, 0.026 * S], [L.rFilter * 0.86, 0.032 * S], [0, 0.032 * S]
        ], 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pod = markNamedPart(makeMesh(`breather_pod_${tag}`, filterGeo, matMetal));
            pod.position.set(sgn * 0.056 * S, chinY - 0.006 * S, chinZ + 0.006 * S);
            pod.rotation.set(Math.PI * 0.5 + 0.24, 0, -sgn * 0.36);
            visorHost.add(pod);

            const grille = makeMesh(`breather_grille_${tag}`, makeRoundedBox(L.rFilter * 1.1, 0.008 * S, L.rFilter * 1.1, 0.002 * S, 2, 2.2), matShell);
            grille.position.set(sgn * 0.068 * S, chinY - 0.014 * S, chinZ + 0.032 * S);
            grille.rotation.set(Math.PI * 0.5 + 0.24, 0, -sgn * 0.36);
            visorHost.add(grille);
        }

        const bibPts = [];
        for (let i = -3; i <= 3; i++) {
            const az = i * 20;
            const p = evalVinylHeadPoint(L.headH, az, -44, L.headH * (L.shellExpand - 1.0) + L.wallThick + 0.016 * S);
            bibPts.push([p[0], p[1] - L.pivotRelY, p[2] - L.pivotRelZ]);
        }
        const neckBib = makeMesh('neck_bib_guard', makeTaperedTube(bibPts, 0.016 * S, 14, 8, { profile: 'strap', aspect: 0.65 }), matLeather);
        visorHost.add(neckBib);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair',
        envelope: { headH: L.headH, innerRx: L.innerRx, innerRz: L.innerRz }
    });

    addCollider({
        name: 'col_helmet_shell',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, 0],
        radius: L.headH * 0.58 * fitClearance,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_welding_visor',
        type: 'box',
        parentNode: visorPivot,
        center: [0, frontYInVisor - 0.02 * S, frontZInVisor * 0.58],
        halfExtents: [L.trunnionX * 0.92, L.headH * 0.44, L.headH * 0.32],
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
        rigMetrics: {}
    });
}