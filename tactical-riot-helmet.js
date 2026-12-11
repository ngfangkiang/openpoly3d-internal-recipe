// Asset: tactical_riot_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (helmet) | Rig: hinge_mechanism (visor_pivot) | Pivot: attach-point (locked)
// Modular tactical riot helmet with conformal ballistic shell, hinged polycarbonate visor, asymmetric rail light/comms, and nape guard.

export const meta = {
    id: 'tactical_riot_helmet',
    name: 'Tactical Riot Helmet',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'hinged_visor', 'tactical_rail_mount'],
    sceneTags: ['helmet', 'riot', 'tactical', 'wearable', 'scifi_trooper', 'headgear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'swat_navy', options: ['swat_navy', 'urban_olive', 'rescue_white'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.96, max: 1.12, step: 0.04 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasSideRailLight: { type: 'boolean', group: 'structure', default: true },
        hasNeckGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'SWAT Visor Down',
            values: { colorway: 'swat_navy', fitClearance: 1.0, openAmount: 0.0, hasSideRailLight: true, hasNeckGuard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Patrol Shell',
            values: { colorway: 'urban_olive', fitClearance: 0.96, openAmount: 0.25, hasSideRailLight: false, hasNeckGuard: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Riot Full Kit',
            values: { colorway: 'swat_navy', fitClearance: 1.12, openAmount: 0.0, hasSideRailLight: true, hasNeckGuard: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Recon Active',
            values: { colorway: 'urban_olive', fitClearance: 1.04, openAmount: 0.5, hasSideRailLight: true, hasNeckGuard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rescue Visor Up',
            values: { colorway: 'rescue_white', fitClearance: 1.0, openAmount: 1.0, hasSideRailLight: true, hasNeckGuard: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_ballistic_shield', 'riot_gear_backpack', 'tactical_nvg_goggles', 'cyber_trooper_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['swat_navy', 'urban_olive', 'rescue_white'], 'swat_navy');
    const fitClearance = clamp(options.fitClearance, 0.96, 1.12, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideRailLight = options.hasSideRailLight !== undefined ? Boolean(options.hasSideRailLight) : true;
    const hasNeckGuard = options.hasNeckGuard !== undefined ? Boolean(options.hasNeckGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.15, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasSideRailLight, hasNeckGuard, nightMode, scale: S });

    const PALETTES = {
        swat_navy: {
            shell: '#2B3544',
            trim: '#3A414A',
            hardware: '#6B7785',
            liner: '#242930',
            visor: '#8FD3F4',
            emissive: '#00E5FF',
            badgeBg: '#1F2631',
            badgeStripe: '#2F6FD6'
        },
        urban_olive: {
            shell: '#445243',
            trim: '#353A36',
            hardware: '#8C948A',
            liner: '#272B26',
            visor: '#9AC9D4',
            emissive: '#FF9E2C',
            badgeBg: '#2A332A',
            badgeStripe: '#D4A24C'
        },
        rescue_white: {
            shell: '#DCE3EB',
            trim: '#38404B',
            hardware: '#9BA8B8',
            liner: '#2A3038',
            visor: '#8FD3F4',
            emissive: '#FF3B6B',
            badgeBg: '#252C36',
            badgeStripe: '#C93B4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.swat_navy;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headHBase = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH: headHBase,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        headH: headHBase,
        headCenterY: -headHBase * 0.48,
        innerRx: Math.max(0.185 * S, (clr.innerRx || 0.19 * S)),
        innerRz: Math.max(0.190 * S, (clr.innerRz || 0.195 * S)),
        shellExpand: 1.13 * fitClearance,
        crownExpand: 1.15 * fitClearance,
        sideExpand: 1.14 * fitClearance,
        backExpand: 1.15 * fitClearance,
        wallThick: 0.018 * S,
        visorThick: 0.008 * S,
        visorPivotY: 0.036 * headHBase,
        visorPivotZ: 0.035 * headHBase,
        trunnionX: 0.215 * S * fitClearance,
        rTrunnion: 0.028 * S,
        rLight: 0.017 * S,
        rLens: 0.013 * S,
        rBolt: 0.006 * S,
        visorMaxOpenRad: (78 * Math.PI) / 180
    });

    const matShell = makeMat('mat_shell_primary', 'primary_surface', {
        color: pal.shell,
        roughness: 0.44,
        metalness: 0.08,
        microKind: 'carbon_weave',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_trim_rubber', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matHardware = makeMat('mat_hardware_metal', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matLiner = makeMat('mat_liner_foam', 'cloth_accent', {
        color: pal.liner,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matVisor = makeMat('mat_visor_glass', 'glass_clear', {
        color: pal.visor,
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.50,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_tac_emissive', 'emissive_core', {
        color: pal.emissive,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const unitPatchMat = makeCanvasDecal('mat_unit_patch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = pal.badgeStripe;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.badgeStripe;
        ctx.fillRect(16, 16, w - 32, 34);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RIOT-04', w * 0.5, 34, w - 40);
        ctx.fillStyle = '#CFD8E3';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('TAC // SEC', w * 0.5, h * 0.68, w - 40);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.swat_navy;
        if (matByName.mat_shell_primary) matByName.mat_shell_primary.color.set(p.shell);
        if (matByName.mat_trim_rubber) matByName.mat_trim_rubber.color.set(p.trim);
        if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.hardware);
        if (matByName.mat_liner_foam) matByName.mat_liner_foam.color.set(p.liner);
        if (matByName.mat_visor_glass) matByName.mat_visor_glass.color.set(p.visor);
        if (matByName.mat_tac_emissive) {
            matByName.mat_tac_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_tac_emissive, p.emissive, 0.22);
            setNightEmissive(matByName.mat_tac_emissive, p.emissive, 1.5);
        }
    });

    const helmCfg = {
        style: 'combat_helm',
        expand: L.shellExpand,
        crownExpand: L.crownExpand,
        sideExpand: L.sideExpand,
        backExpand: L.backExpand,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 62,
        faceTopElevDeg: 26,
        faceBotElevDeg: -38,
        aperturePower: 2.8,
        chinGuard: false,
        cheekDropDeg: 24,
        napeDropDeg: 28,
        browPeak: 0.014 * S,
        browOverhang: 0.022 * S,
        napeFlare: 0.016 * S,
        rimBevel: 0.004 * S
    };

    const shellGroup = makeGroup('helmet_body_group');
    shellGroup.position.set(0, L.headCenterY, 0);
    animGroup.add(shellGroup);

    const helmetShell = markNamedPart(makeMesh('helmet_shell', makeHelmetShell(L.headH, helmCfg), matShell));
    shellGroup.add(helmetShell);

    // Recessed inner comfort liner cap + side cheek pads
    const linerCrown = makeMesh(
        'helmet_inner_liner',
        makeHelmetShell(L.headH, {
            style: 'dome_helm',
            expand: L.shellExpand * 0.94,
            crownExpand: L.crownExpand * 0.95,
            sideExpand: L.sideExpand * 0.94,
            backExpand: L.backExpand * 0.94,
            wallThick: 0.009 * S,
            faceOpenHalfWDeg: 68,
            faceTopElevDeg: 24,
            faceBotElevDeg: -32,
            chinGuard: false
        }),
        matLiner
    );
    shellGroup.add(linerCrown);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const padPt = evalVinylHeadPoint(L.headH, sgn * 84, -18, 0.006 * S * fitClearance);
        const cheekPad = makeMesh(
            `inner_cheek_pad_${tag}`,
            makeRoundedBox(0.024 * S, 0.072 * S, 0.088 * S, 0.008 * S, 2, 2.3),
            matLiner
        );
        cheekPad.position.set(padPt[0], padPt[1], padPt[2]);
        shellGroup.add(cheekPad);
    }

    // Crown ventilation spine + IFF beacon strobe (top-down silhouette detail)
    const crownPt = evalVinylHeadPoint(L.headH, 0, 82, 0.028 * S * fitClearance);
    const crownSpine = markNamedPart(makeMesh(
        'crown_vent_spine',
        makeRoundedBox(0.076 * S, 0.028 * S, 0.21 * S, 0.009 * S, 2, 2.4),
        matTrim
    ));
    crownSpine.position.set(0, crownPt[1], crownPt[2] - 0.045 * S);
    crownSpine.rotation.x = 0.08;
    shellGroup.add(crownSpine);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const ventFin = makeMesh(
            `crown_vent_slat_${tag}`,
            makeRoundedBox(0.014 * S, 0.018 * S, 0.145 * S, 0.004 * S, 2, 2.2),
            matHardware
        );
        ventFin.position.set(sgn * 0.022 * S, crownPt[1] + 0.012 * S, crownPt[2] - 0.048 * S);
        ventFin.rotation.x = 0.08;
        shellGroup.add(ventFin);
    }

    const strobeHousing = markNamedPart(makeMesh(
        'iff_strobe_housing',
        makeRoundedBox(0.048 * S, 0.022 * S, 0.062 * S, 0.007 * S, 2, 2.3),
        matTrim
    ));
    strobeHousing.position.set(0, crownPt[1] + 0.016 * S, crownPt[2] - 0.075 * S);
    shellGroup.add(strobeHousing);

    const strobeLens = makeMesh(
        'iff_strobe_lens',
        makeRoundedBox(0.026 * S, 0.010 * S, 0.030 * S, 0.004 * S, 2, 2.5),
        matEmissive,
        false
    );
    strobeLens.position.set(0, crownPt[1] + 0.026 * S, crownPt[2] - 0.075 * S);
    shellGroup.add(strobeLens);

    // Forehead NVG Shroud Mount (front silhouette hero hardware)
    const nvgPt = evalVinylHeadPoint(L.headH, 0, 40, 0.030 * S * fitClearance);
    const nvgShroud = markNamedPart(makeMesh(
        'nvg_shroud_mount',
        makeRecessedPanel(0.078 * S, 0.068 * S, 0.028 * S, 0.014 * S, 0.010 * S, 0.005 * S, { face: '+z' }),
        matHardware
    ));
    nvgShroud.position.set(0, nvgPt[1], nvgPt[2]);
    nvgShroud.rotation.x = -0.58;
    shellGroup.add(nvgShroud);

    const nvgLatch = makeMesh(
        'nvg_shroud_latch',
        makeRoundedBox(0.036 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.2),
        matTrim
    );
    nvgLatch.position.set(0, nvgPt[1] + 0.004 * S, nvgPt[2] + 0.009 * S);
    nvgLatch.rotation.x = -0.58;
    shellGroup.add(nvgLatch);

    // Side ARC Tactical Rails + Temple Trunnion Ratchet Hubs
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const railPt = evalVinylHeadPoint(L.headH, sgn * 96, 2, 0.030 * S * fitClearance);
        const arcRail = markNamedPart(makeMesh(
            `arc_rail_${tag}`,
            makeRoundedBox(0.022 * S, 0.044 * S, 0.145 * S, 0.006 * S, 2, 2.3),
            matTrim
        ));
        arcRail.position.set(railPt[0], railPt[1], railPt[2] - 0.018 * S);
        arcRail.rotation.y = sgn * 0.14;
        shellGroup.add(arcRail);

        const railBar = makeMesh(
            `arc_rail_bar_${tag}`,
            makeRoundedBox(0.010 * S, 0.016 * S, 0.118 * S, 0.003 * S, 2, 2.2),
            matHardware
        );
        railBar.position.set(railPt[0] + sgn * 0.010 * S, railPt[1], railPt[2] - 0.018 * S);
        railBar.rotation.y = sgn * 0.14;
        shellGroup.add(railBar);

        const hubGeo = makeLatheProfile([
            [0, -0.018 * S],
            [L.rTrunnion * 0.92, -0.018 * S],
            [L.rTrunnion, -0.008 * S],
            [L.rTrunnion, 0.010 * S],
            [L.rTrunnion * 0.72, 0.016 * S],
            [0, 0.016 * S]
        ], 16);
        const trunnionHub = markNamedPart(makeMesh(`trunnion_hub_${tag}`, hubGeo, matHardware));
        trunnionHub.position.set(sgn * L.trunnionX, L.visorPivotY, L.visorPivotZ);
        trunnionHub.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        shellGroup.add(trunnionHub);
    }

    // Chin Strap Webbing & Asymmetric Quick-Release Buckle
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const anchorPt = evalVinylHeadPoint(L.headH, sgn * 82, -24, 0.008 * S * fitClearance);
        const chinMidPt = [sgn * 0.125 * S * fitClearance, -0.175 * S, 0.095 * S];
        const chinCupPt = [sgn * 0.042 * S, -0.228 * S, 0.142 * S];
        const strapGeo = makeTaperedTube(
            [anchorPt, chinMidPt, chinCupPt],
            [0.010 * S, 0.010 * S, 0.010 * S],
            12,
            8,
            { profile: 'strap', aspect: 0.32 }
        );
        shellGroup.add(makeMesh(`chin_strap_${tag}`, strapGeo, matTrim));
    }

    const chinCup = markNamedPart(makeMesh(
        'chin_cup_pad',
        makeCurvedPatch(0.098 * S, 0.042 * S, 0.012 * S, 0.022 * S, 0.008 * S, { segX: 8, segY: 4, oval: 0.6 }),
        matTrim
    ));
    chinCup.position.set(0, -0.228 * S, 0.146 * S);
    chinCup.rotation.x = 0.42;
    shellGroup.add(chinCup);

    const chinBuckle = makeMesh(
        'chin_strap_buckle_l',
        makeRoundedBox(0.014 * S, 0.024 * S, 0.022 * S, 0.004 * S, 2, 2.2),
        matHardware
    );
    chinBuckle.position.set(0.118 * S * fitClearance, -0.178 * S, 0.102 * S);
    chinBuckle.rotation.y = 0.55;
    shellGroup.add(chinBuckle);

    // Optional Structure Knob 1: Asymmetric Side Rail Flashlight (-X) + Left Comms Boom & Whip Antenna (+X)
    if (hasSideRailLight) {
        const rightRailPt = evalVinylHeadPoint(L.headH, -96, 12, 0.048 * S * fitClearance);
        const lightBracket = markNamedPart(makeMesh(
            'tac_light_bracket_r',
            makeRoundedBox(0.024 * S, 0.028 * S, 0.048 * S, 0.005 * S, 2, 2.2),
            matHardware
        ));
        lightBracket.position.set(rightRailPt[0] + 0.008 * S, rightRailPt[1], rightRailPt[2] + 0.008 * S);
        shellGroup.add(lightBracket);

        const lightGeo = makeLatheProfile([
            [0, -0.056 * S],
            [L.rLight * 0.86, -0.056 * S],
            [L.rLight * 0.86, 0.020 * S],
            [L.rLight * 1.12, 0.032 * S],
            [L.rLight * 1.12, 0.058 * S],
            [L.rLight * 0.90, 0.058 * S],
            [0, 0.052 * S]
        ], 14);
        const lightBody = markNamedPart(makeMesh('tac_light_body_r', lightGeo, matTrim));
        lightBody.position.set(rightRailPt[0] - 0.014 * S, rightRailPt[1] + 0.004 * S, rightRailPt[2] + 0.020 * S);
        lightBody.rotation.x = Math.PI * 0.5;
        shellGroup.add(lightBody);

        const lensGeo = makeLatheProfile([
            [0, 0],
            [L.rLens, 0],
            [L.rLens, 0.006 * S],
            [0, 0.008 * S]
        ], 12);
        const lightLens = makeMesh('tac_light_lens_r', lensGeo, matEmissive, false);
        lightLens.position.set(rightRailPt[0] - 0.014 * S, rightRailPt[1] + 0.004 * S, rightRailPt[2] + 0.075 * S);
        lightLens.rotation.x = Math.PI * 0.5;
        shellGroup.add(lightLens);

        // Left-side asymmetric comms adapter, boom microphone & rear-left whip antenna
        const leftCommsPt = evalVinylHeadPoint(L.headH, 102, -4, 0.038 * S * fitClearance);
        const commsPod = markNamedPart(makeMesh(
            'comms_adapter_l',
            makeRoundedBox(0.028 * S, 0.054 * S, 0.058 * S, 0.008 * S, 2, 2.3),
            matTrim
        ));
        commsPod.position.set(leftCommsPt[0], leftCommsPt[1], leftCommsPt[2]);
        shellGroup.add(commsPod);

        const micBoomGeo = makeTaperedTube([
            [leftCommsPt[0] + 0.006 * S, leftCommsPt[1] - 0.012 * S, leftCommsPt[2] + 0.018 * S],
            [leftCommsPt[0] + 0.012 * S, leftCommsPt[1] - 0.068 * S, leftCommsPt[2] + 0.118 * S],
            [0.062 * S, -0.142 * S, 0.215 * S * fitClearance]
        ], [0.006 * S, 0.005 * S, 0.0045 * S], 12, 8);
        shellGroup.add(makeMesh('comms_mic_boom_l', micBoomGeo, matHardware));

        const micFoam = makeMesh(
            'comms_mic_muff_l',
            makeRoundedBox(0.022 * S, 0.018 * S, 0.028 * S, 0.007 * S, 2, 2.5),
            matLiner
        );
        micFoam.position.set(0.058 * S, -0.144 * S, 0.220 * S * fitClearance);
        micFoam.rotation.y = -0.55;
        shellGroup.add(micFoam);

        const antBasePt = evalVinylHeadPoint(L.headH, 134, 18, 0.034 * S * fitClearance);
        const antBase = makeMesh(
            'comms_antenna_base_l',
            makeRoundedBox(0.020 * S, 0.028 * S, 0.022 * S, 0.005 * S, 2, 2.2),
            matHardware
        );
        antBase.position.set(antBasePt[0], antBasePt[1], antBasePt[2]);
        shellGroup.add(antBase);

        const antWhipGeo = makeTaperedTube([
            [antBasePt[0], antBasePt[1] + 0.010 * S, antBasePt[2]],
            [antBasePt[0] + 0.018 * S, antBasePt[1] + 0.115 * S, antBasePt[2] - 0.042 * S],
            [antBasePt[0] + 0.028 * S, antBasePt[1] + 0.215 * S, antBasePt[2] - 0.095 * S]
        ], [0.0055 * S, 0.0038 * S, 0.0025 * S], 10, 6);
        shellGroup.add(makeMesh('comms_antenna_whip_l', antWhipGeo, matTrim));
    }

    // Optional Structure Knob 2: Segmented Ballistic Nape Guard + Rear Counterweight Battery Pouch
    if (hasNeckGuard) {
        const napeUpperPt = evalVinylHeadPoint(L.headH, 180, -34, 0.026 * S * fitClearance);
        const napeUpper = markNamedPart(makeMesh(
            'nape_guard_upper',
            makeCurvedPatch(0.245 * S * fitClearance, 0.072 * S, 0.014 * S, 0.048 * S, 0.006 * S, { segX: 10, segY: 4 }),
            matTrim
        ));
        napeUpper.position.set(0, napeUpperPt[1] - 0.018 * S, napeUpperPt[2] - 0.004 * S);
        napeUpper.rotation.set(0.22, Math.PI, 0);
        shellGroup.add(napeUpper);

        const napeLower = makeMesh(
            'nape_guard_lower',
            makeCurvedPatch(0.265 * S * fitClearance, 0.068 * S, 0.014 * S, 0.052 * S, 0.008 * S, { segX: 10, segY: 4 }),
            matShell
        );
        napeLower.position.set(0, napeUpperPt[1] - 0.074 * S, napeUpperPt[2] - 0.024 * S);
        napeLower.rotation.set(0.32, Math.PI, 0);
        shellGroup.add(napeLower);

        const pouchPt = evalVinylHeadPoint(L.headH, 180, -4, 0.036 * S * fitClearance);
        const rearPouch = markNamedPart(makeMesh(
            'rear_battery_pouch',
            makeRoundedBox(0.118 * S, 0.068 * S, 0.040 * S, 0.010 * S, 2, 2.4),
            matTrim
        ));
        rearPouch.position.set(0, pouchPt[1], pouchPt[2] - 0.008 * S);
        shellGroup.add(rearPouch);

        const rearLed = makeMesh(
            'rear_status_led',
            makeRoundedBox(0.024 * S, 0.008 * S, 0.008 * S, 0.002 * S, 2, 2.2),
            matEmissive,
            false
        );
        rearLed.position.set(0, pouchPt[1] + 0.018 * S, pouchPt[2] - 0.028 * S);
        shellGroup.add(rearLed);

        mountSurfaceDecal('unit_patch_rear_decal', rearPouch, unitPatchMat, [0.094 * S, 0.044 * S], {
            face: '-z',
            surfaceOffset: 0.0045,
            offsetUV: [0, -0.004 * S],
            parent: shellGroup
        });
    } else {
        // Mount unit stencil decal on the rear-right shell panel when pouch is removed
        const badgePlatePt = evalVinylHeadPoint(L.headH, 180, 4, 0.024 * S * fitClearance);
        const badgePlate = makeMesh(
            'rear_id_plate',
            makeRoundedBox(0.102 * S, 0.048 * S, 0.014 * S, 0.004 * S, 2, 2.2),
            matTrim
        );
        badgePlate.position.set(0, badgePlatePt[1], badgePlatePt[2]);
        shellGroup.add(badgePlate);

        mountSurfaceDecal('unit_patch_plate_decal', badgePlate, unitPatchMat, [0.088 * S, 0.040 * S], {
            face: '-z',
            surfaceOffset: 0.0045,
            parent: shellGroup
        });
    }

    // Articulated Hinged Riot Visor (`visor_pivot` -> `visor_offset`)
    const visorPivot = markNamedPart(mountPivotAtLocal(
        'visor_pivot',
        animGroup,
        [0, L.headCenterY + L.visorPivotY, L.visorPivotZ],
        {
            role: 'visor_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-85, 0] },
            defaultOpenRatio: openAmount
        }
    ));

    const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', {
        rot: [-openAmount * L.visorMaxOpenRad, 0, 0]
    });

    const visorShieldGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'riot_shield',
        visorThick: L.visorThick,
        domeBulge: 0.018 * S,
        browStep: 0.010 * S,
        visorBotElevDeg: -42,
        pivotOrigin: [0, L.visorPivotY, L.visorPivotZ]
    });
    const visorShield = markNamedPart(makeMesh('visor_polycarb_shield', visorShieldGeo, matVisor, false));
    visorOffset.add(visorShield);

    // Visor top brow seal bar & reinforced lower edge trim
    const browBarPt = evalVinylHeadPoint(L.headH, 0, 26, 0.034 * S * fitClearance);
    const visorBrowBar = markNamedPart(makeMesh(
        'visor_brow_bar',
        makeCurvedPatch(0.275 * S * fitClearance, 0.026 * S, 0.016 * S, 0.068 * S, 0.006 * S, { segX: 12, segY: 3 }),
        matTrim
    ));
    visorBrowBar.position.set(0, browBarPt[1] - L.visorPivotY + 0.004 * S, browBarPt[2] - L.visorPivotZ + 0.012 * S);
    visorOffset.add(visorBrowBar);

    // Mechanical side pivot arms connecting temple trunnions to visor cheeks
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const armGeo = makeTaperedTube([
            [sgn * (L.trunnionX + 0.008 * S), 0, 0],
            [sgn * (L.trunnionX + 0.004 * S), -0.014 * S, 0.088 * S],
            [sgn * (L.trunnionX - 0.024 * S), -0.024 * S, 0.148 * S]
        ], [0.014 * S, 0.013 * S, 0.012 * S], 10, 8, { profile: 'strap', aspect: 0.42 });
        visorOffset.add(makeMesh(`visor_pivot_arm_${tag}`, armGeo, matHardware));

        const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
        const pivotBolt = makeMesh(`visor_pivot_bolt_${tag}`, boltGeo, matHardware);
        pivotBolt.position.set(sgn * (L.trunnionX + 0.012 * S), 0, 0);
        pivotBolt.rotation.z = Math.PI * 0.5;
        visorOffset.add(pivotBolt);
    }

    // Standard Hardware Interface Sockets
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });
    addSocket('optic_rail', animGroup, [0, L.headCenterY + nvgPt[1], nvgPt[2] + 0.018 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    // Analytical Physics Colliders
    addCollider({
        name: 'col_helmet_dome',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.01 * S, -0.01 * S],
        radius: 0.235 * S * fitClearance,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_visor_shield',
        type: 'box',
        parentNode: visorPivot,
        center: [0, -0.042 * S, 0.165 * S * fitClearance],
        halfExtents: [0.165 * S * fitClearance, 0.115 * S, 0.065 * S],
        layer: 'equipment'
    });
    if (hasNeckGuard) {
        addCollider({
            name: 'col_nape_guard',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.headCenterY - 0.165 * S, -0.185 * S * fitClearance],
            halfExtents: [0.145 * S * fitClearance, 0.075 * S, 0.042 * S],
            layer: 'equipment'
        });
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