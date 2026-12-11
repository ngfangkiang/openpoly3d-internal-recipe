// Asset: heavy_titanium_visor_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'heavy_titanium_visor_helmet',
    name: 'Heavy Titanium Visor Helmet',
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
    affordances: ['equippable_head', 'flip_visor', 'tactical_hud'],
    sceneTags: ['helmet', 'wearable', 'scifi', 'titanium', 'visor', 'armor', 'tactical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'raw_titanium', options: ['raw_titanium', 'obsidian_ops', 'hazard_vanguard'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 1.0, max: 1.16, step: 0.04 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCommsArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Raw Titanium Sealed', values: { colorway: 'raw_titanium', fitClearance: 1.04, openAmount: 0.0, armorBulk: 1.0, hasCommsArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Visor Up', values: { colorway: 'raw_titanium', fitClearance: 1.0, openAmount: 0.75, armorBulk: 0.85, hasCommsArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Vanguard Heavy Plate', values: { colorway: 'hazard_vanguard', fitClearance: 1.12, openAmount: 0.0, armorBulk: 1.2, hasCommsArray: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Night Ops', values: { colorway: 'obsidian_ops', fitClearance: 1.04, openAmount: 0.25, armorBulk: 1.05, hasCommsArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Visor Open', values: { colorway: 'obsidian_ops', fitClearance: 1.08, openAmount: 1.0, armorBulk: 0.95, hasCommsArray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['titanium_exo_backpack', 'tactical_shoulder_pauldrons', 'cyber_trooper_hero', 'plasma_pulse_carbine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['raw_titanium', 'obsidian_ops', 'hazard_vanguard'], 'raw_titanium');
    const fitClearance = clamp(options.fitClearance, 1.0, 1.16, 1.04);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasCommsArray = options.hasCommsArray !== undefined ? Boolean(options.hasCommsArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, armorBulk, hasCommsArray, nightMode, scale: S });

    const PALETTES = {
        raw_titanium: {
            primary: '#9AA5B1',
            trim: '#464F5A',
            darkMetal: '#323842',
            hardware: '#D4A24C',
            visor: '#1E2D3D',
            liner: '#2A2D34',
            hud: '#00E5FF',
            stencil: 'TI-9 // MK-IV'
        },
        obsidian_ops: {
            primary: '#3B424C',
            trim: '#252A32',
            darkMetal: '#1E232A',
            hardware: '#7A8694',
            visor: '#19222C',
            liner: '#222429',
            hud: '#FF3B6B',
            stencil: 'OPS-7 // STEALTH'
        },
        hazard_vanguard: {
            primary: '#B8C4D0',
            trim: '#D98A2B',
            darkMetal: '#363C46',
            hardware: '#D4A24C',
            visor: '#2D2518',
            liner: '#2D2B28',
            hud: '#FF9E2C',
            stencil: 'VGD-4 // HEAVY'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.raw_titanium;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const baseHeadH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH: baseHeadH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const rawExpand = Math.max(1.14 * fitClearance, (clr.innerRx || 0.22 * S) / (0.46 * baseHeadH));
    const shellExpand = clamp(rawExpand, 1.12, 1.32, 1.18);
    const headCenterY = -0.48 * baseHeadH;
    const visorPivotRelY = 0.05 * baseHeadH;
    const visorPivotRelZ = 0.045 * baseHeadH;
    const wallThick = 0.022 * S * armorBulk;
    const sideExpand = shellExpand * 1.02;

    const L = strictLayout({
        S,
        headH: baseHeadH,
        headCenterY,
        shellExpand,
        crownExpand: shellExpand * 1.03,
        sideExpand,
        backExpand: shellExpand * 1.04,
        wallThick,
        visorPivotRelY,
        visorPivotRelZ,
        visorPivotY: headCenterY + visorPivotRelY,
        visorPivotZ: visorPivotRelZ,
        trunnionX: baseHeadH * 0.495 * sideExpand + wallThick * 0.32,
        rTrunnion: 0.036 * S * armorBulk,
        openAngleRad: -openAmount * (78 * Math.PI / 180)
    });

    const evalShellPt = (azDeg, elDeg, extraOff = 0) => {
        const p = evalVinylHeadPoint(L.headH, azDeg, elDeg, 0);
        const rLen = Math.hypot(p[0], p[1], p[2]) || 1;
        const zScale = p[2] < 0 ? L.backExpand : L.shellExpand;
        return [
            p[0] * L.sideExpand + (p[0] / rLen) * extraOff,
            p[1] * L.crownExpand + (p[1] / rLen) * extraOff,
            p[2] * zScale + (p[2] / rLen) * extraOff
        ];
    };

    const matTitanium = makeMat('mat_helmet_titanium', 'primary_surface', {
        color: pal.primary,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_helmet_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.46,
        metalness: 0.34,
        hdrMetalness: 0.68,
        microTexture: true,
        microKind: 'panel_lines'
    });
    const matDarkIron = makeMat('mat_helmet_dark_iron', 'metal_hardware', {
        color: pal.darkMetal,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matHardware = makeMat('mat_helmet_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_helmet_rubber', 'secondary_trim', {
        color: '#2B3038',
        roughness: 0.74,
        metalness: 0.04,
        microTexture: true,
        microKind: 'rubber'
    });
    const matLiner = makeMat('mat_helmet_liner', 'cloth_accent', {
        color: pal.liner,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'cloth_fold'
    });
    const matVisor = makeMat('mat_helmet_visor', 'glass_clear', {
        color: pal.visor,
        roughness: 0.10,
        metalness: 0.38,
        hdrMetalness: 0.72,
        hdrClearcoat: 1.0,
        hdrClearcoatRoughness: 0.06
    });
    const matHud = makeMat('mat_helmet_hud', 'emissive_core', {
        color: pal.hud,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.hud,
        emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.hud,
        dayEmissiveIntensity: 0.30,
        nightEmissive: pal.hud,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_helmet_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(28, 34, 42, 0.82)';
        ctx.fillRect(16, 26, w - 32, h - 52);
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 6;
        ctx.strokeRect(20, 30, w - 40, h - 60);
        ctx.fillStyle = '#E8EFF7';
        ctx.font = 'bold 40px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.stencil, w * 0.5, h * 0.5, w - 64);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.15, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.raw_titanium;
        if (matByName.mat_helmet_titanium) matByName.mat_helmet_titanium.color.set(p.primary);
        if (matByName.mat_helmet_trim) matByName.mat_helmet_trim.color.set(p.trim);
        if (matByName.mat_helmet_dark_iron) matByName.mat_helmet_dark_iron.color.set(p.darkMetal);
        if (matByName.mat_helmet_hardware) matByName.mat_helmet_hardware.color.set(p.hardware);
        if (matByName.mat_helmet_visor) matByName.mat_helmet_visor.color.set(p.visor);
        if (matByName.mat_helmet_liner) matByName.mat_helmet_liner.color.set(p.liner);
        if (matByName.mat_helmet_hud) {
            matByName.mat_helmet_hud.color.set(p.hud);
            setDayEmissive(matByName.mat_helmet_hud, p.hud, 0.30);
            setNightEmissive(matByName.mat_helmet_hud, p.hud, 1.45);
        }
    });

    const helmRoot = makeGroup('helmet_shell_root');
    helmRoot.position.set(0, L.headCenterY, 0);
    animGroup.add(helmRoot);

    const helmCfg = {
        style: 'combat_helm',
        expand: L.shellExpand,
        crownExpand: L.crownExpand,
        sideExpand: L.sideExpand,
        backExpand: L.backExpand,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 28,
        faceBotElevDeg: -22,
        aperturePower: 2.6,
        chinGuard: true,
        crownRidge: 0.015 * S * armorBulk,
        browPeak: 0.014 * S * armorBulk,
        browOverhang: 0.018 * S * armorBulk,
        napeFlare: 0.018 * S * armorBulk,
        rimBevel: 0.008 * S,
        segA: lodSeg(36, 20),
        segR: lodSeg(20, 12)
    };

    const mainShell = markNamedPart(makeMesh('helmet_main_shell', makeHelmetShell(L.headH, helmCfg), matTitanium));
    helmRoot.add(mainShell);

    const linerShell = makeMesh('helmet_inner_liner', makeHelmetShell(L.headH, {
        ...helmCfg,
        expand: L.shellExpand - 0.035,
        crownExpand: L.crownExpand - 0.035,
        sideExpand: L.sideExpand - 0.035,
        backExpand: L.backExpand - 0.035,
        wallThick: 0.010 * S,
        crownRidge: 0,
        browPeak: 0,
        browOverhang: 0,
        napeFlare: 0,
        segA: lodSeg(24, 14),
        segR: lodSeg(14, 8)
    }), matLiner);
    helmRoot.add(linerShell);

    const neckRingPts = [];
    const ringSegs = lodSeg(24, 14);
    for (let i = 0; i < ringSegs; i++) {
        const az = (i / ringSegs) * 360 - 180;
        const el = -46 + (Math.cos((az * Math.PI) / 180) > 0 ? 4 : -4);
        neckRingPts.push(evalShellPt(az, el, L.wallThick * 0.35));
    }
    const neckGasket = markNamedPart(makeMesh(
        'helmet_neck_gasket',
        makeTaperedTube(neckRingPts, 0.015 * S, lodSeg(28, 16), 8, { closed: true, profile: 'round' }),
        matRubber
    ));
    helmRoot.add(neckGasket);

    const crownPts = [];
    for (let i = 0; i <= 8; i++) {
        const el = 34 + (i / 8) * 112;
        const az = el <= 90 ? 0 : 180;
        const normEl = el <= 90 ? el : 180 - el;
        crownPts.push(evalShellPt(az, normEl, L.wallThick * 0.65));
    }
    const crownSpine = markNamedPart(makeMesh(
        'crown_spine_rail',
        makeTaperedTube(crownPts, [0.028 * S * armorBulk, 0.034 * S * armorBulk, 0.030 * S * armorBulk], lodSeg(18, 10), 8, {
            profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
        }),
        matTrim
    ));
    helmRoot.add(crownSpine);

    for (let i = 0; i < 3; i++) {
        const el = 68 + i * 18;
        const az = el <= 90 ? 0 : 180;
        const normEl = el <= 90 ? el : 180 - el;
        const pt = evalShellPt(az, normEl, L.wallThick * 0.95);
        const rib = makeMesh(`crown_vent_rib_${i + 1}`, makeRoundedBox(0.088 * S * armorBulk, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.3), matDarkIron);
        rib.position.set(pt[0], pt[1], pt[2]);
        rib.rotation.x = ((90 - el) * Math.PI) / 180;
        helmRoot.add(rib);
    }

    const shroudPt = evalShellPt(0, 42, L.wallThick * 0.55);
    const nvgShroud = markNamedPart(makeMesh(
        'forehead_optic_shroud',
        makeRecessedPanel(0.086 * S * armorBulk, 0.056 * S, 0.034 * S, 0.010 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matDarkIron
    ));
    nvgShroud.position.set(shroudPt[0], shroudPt[1], shroudPt[2]);
    nvgShroud.rotation.x = -0.52;
    helmRoot.add(nvgShroud);

    const chinPt = evalShellPt(0, -34, L.wallThick * 0.55);
    const chinRebreather = markNamedPart(makeMesh(
        'chin_rebreather_housing',
        makeRecessedPanel(0.118 * S * armorBulk, 0.058 * S, 0.042 * S, 0.011 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matDarkIron
    ));
    chinRebreather.position.set(chinPt[0], chinPt[1], chinPt[2]);
    chinRebreather.rotation.x = 0.24;
    helmRoot.add(chinRebreather);

    for (let i = -1; i <= 1; i++) {
        const louver = makeMesh(
            `chin_vent_bar_${i + 2}`,
            makeRoundedBox(0.082 * S * armorBulk, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.2),
            matHardware
        );
        louver.position.set(0, i * 0.013 * S, 0.014 * S);
        chinRebreather.add(louver);
    }

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const cheekPt = evalShellPt(sgn * 46, -32, L.wallThick * 0.45);
        const cheekPlate = makeMesh(
            `cheek_vent_plate_${side}`,
            makeRoundedBox(0.032 * S, 0.046 * S, 0.072 * S * armorBulk, 0.009 * S, 2, 2.3),
            matTrim
        );
        cheekPlate.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
        cheekPlate.rotation.set(0.16, sgn * 0.58, -sgn * 0.14);
        helmRoot.add(cheekPlate);

        const earPt = evalShellPt(sgn * 92, -8, L.wallThick * 0.48);
        const earPod = markNamedPart(makeMesh(
            `ear_armor_pod_${side}`,
            makeRecessedPanel(0.038 * S * armorBulk, 0.098 * S, 0.106 * S, 0.013 * S, 0.014 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        ));
        earPod.position.set(earPt[0], earPt[1], earPt[2]);
        helmRoot.add(earPod);

        const trunnionGeo = makeLatheProfile([
            [0, -0.022 * S],
            [L.rTrunnion * 0.85, -0.022 * S],
            [L.rTrunnion, -0.012 * S],
            [L.rTrunnion, 0.012 * S],
            [L.rTrunnion * 0.72, 0.020 * S],
            [0, 0.020 * S]
        ], lodSeg(18, 10));
        const trunnion = markNamedPart(makeMesh(`temple_trunnion_${side}`, trunnionGeo, matDarkIron));
        trunnion.position.set(sgn * L.trunnionX, L.visorPivotRelY, L.visorPivotRelZ);
        trunnion.rotation.z = -sgn * Math.PI * 0.5;
        helmRoot.add(trunnion);

        const trunnionCapGeo = makeLatheProfile([
            [0, 0],
            [L.rTrunnion * 0.52, 0],
            [L.rTrunnion * 0.48, 0.012 * S],
            [0, 0.012 * S]
        ], 6);
        const trunnionCap = makeMesh(`temple_trunnion_cap_${side}`, trunnionCapGeo, matHardware);
        trunnionCap.position.set(sgn * (L.trunnionX + 0.016 * S), L.visorPivotRelY, L.visorPivotRelZ);
        trunnionCap.rotation.z = -sgn * Math.PI * 0.5;
        helmRoot.add(trunnionCap);

        const napeLatchPt = evalShellPt(sgn * 138, -32, L.wallThick * 0.55);
        const napeLatch = makeMesh(
            `nape_retention_buckle_${side}`,
            makeRoundedBox(0.030 * S, 0.044 * S, 0.028 * S, 0.007 * S, 2, 2.3),
            matHardware
        );
        napeLatch.position.set(napeLatchPt[0], napeLatchPt[1], napeLatchPt[2]);
        napeLatch.rotation.y = sgn * 0.68;
        helmRoot.add(napeLatch);
    }

    const rearPlatePt = evalShellPt(180, 12, L.wallThick * 0.48);
    const rearArmorPlate = markNamedPart(makeMesh(
        'occipital_armor_plate',
        makeRoundedBox(0.185 * S * armorBulk, 0.125 * S, 0.048 * S, 0.014 * S, 2, 2.4),
        matTrim
    ));
    rearArmorPlate.position.set(rearPlatePt[0], rearPlatePt[1], rearPlatePt[2]);
    rearArmorPlate.rotation.x = 0.16;
    helmRoot.add(rearArmorPlate);

    const rearPackPt = evalShellPt(180, -18, L.wallThick * 0.62);
    const rearPowerPack = markNamedPart(makeMesh(
        'rear_power_pack',
        makeRecessedPanel(0.148 * S * armorBulk, 0.092 * S, 0.056 * S, 0.012 * S, 0.016 * S, 0.007 * S, { upAxis: '-z' }),
        matDarkIron
    ));
    rearPowerPack.position.set(rearPackPt[0], rearPackPt[1], rearPackPt[2]);
    helmRoot.add(rearPowerPack);

    for (let i = -1; i <= 1; i++) {
        const fin = makeMesh(
            `rear_heatsink_fin_${i + 2}`,
            makeRoundedBox(0.014 * S, 0.062 * S, 0.018 * S, 0.004 * S, 1, 2.2),
            matTitanium
        );
        fin.position.set(i * 0.032 * S, 0, -0.022 * S);
        rearPowerPack.add(fin);
    }

    const rearStatusLed = makeMesh(
        'rear_status_led',
        makeRoundedBox(0.056 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2),
        matHud,
        false
    );
    rearStatusLed.position.set(0, 0.032 * S, -0.026 * S);
    rearPowerPack.add(rearStatusLed);

    mountSurfaceDecal('helmet_rear_stencil_decal', rearArmorPlate, matStencilDecal, [0.132 * S, 0.050 * S], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        offsetUV: [0, 0.010 * S]
    });

    if (hasCommsArray) {
        const commsAnchor = evalShellPt(102, 8, L.wallThick * 0.68);
        const commsPod = markNamedPart(makeMesh(
            'comms_transceiver_pod_l',
            makeRoundedBox(0.044 * S, 0.088 * S, 0.072 * S, 0.012 * S, 2, 2.3),
            matDarkIron
        ));
        commsPod.position.set(commsAnchor[0], commsAnchor[1], commsAnchor[2]);
        helmRoot.add(commsPod);

        const antennaBase = [commsAnchor[0] + 0.006 * S, commsAnchor[1] + 0.032 * S, commsAnchor[2] - 0.018 * S];
        const antennaMid = [commsAnchor[0] + 0.012 * S, commsAnchor[1] + 0.145 * S, commsAnchor[2] - 0.044 * S];
        const antennaTip = [commsAnchor[0] + 0.014 * S, commsAnchor[1] + 0.235 * S, commsAnchor[2] - 0.068 * S];
        const antennaMast = markNamedPart(makeMesh(
            'comms_antenna_mast',
            makeTaperedTube([antennaBase, antennaMid, antennaTip], [0.0085 * S, 0.0055 * S, 0.0032 * S], 10, 8),
            matDarkIron
        ));
        helmRoot.add(antennaMast);

        const antennaCollar = makeMesh(
            'comms_antenna_collar',
            makeRoundedBox(0.024 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.2),
            matHardware
        );
        antennaCollar.position.set(antennaBase[0], antennaBase[1] + 0.006 * S, antennaBase[2]);
        helmRoot.add(antennaCollar);

        const lampAnchor = evalShellPt(-98, 12, L.wallThick * 0.65);
        const lampHousing = markNamedPart(makeMesh(
            'tactical_lamp_housing_r',
            makeRoundedBox(0.040 * S, 0.042 * S, 0.082 * S, 0.012 * S, 2, 2.3),
            matDarkIron
        ));
        lampHousing.position.set(lampAnchor[0], lampAnchor[1], lampAnchor[2] - 0.010 * S);
        helmRoot.add(lampHousing);

        const lampLensGeo = makeLatheProfile([
            [0, -0.006 * S],
            [0.013 * S, -0.006 * S],
            [0.013 * S, 0.005 * S],
            [0, 0.007 * S]
        ], 12);
        const lampLens = makeMesh('tactical_lamp_lens_r', lampLensGeo, matHud, false);
        lampLens.rotation.x = Math.PI * 0.5;
        lampLens.position.set(0, 0, 0.038 * S);
        lampHousing.add(lampLens);
    }

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [L.openAngleRad, 0, 0] });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.013 * S * armorBulk,
        domeBulge: 0.022 * S,
        keelRidge: 0.012 * S * armorBulk,
        browStep: 0.010 * S,
        pivotOrigin: [0, L.visorPivotRelY, L.visorPivotRelZ]
    });
    const visorMesh = markNamedPart(makeMesh('visor_armored_shield', visorGeo, matVisor));
    visorOffset.add(visorMesh);

    const toVisorLocal = (pt) => [pt[0], pt[1] - L.visorPivotRelY, pt[2] - L.visorPivotRelZ];
    const browPts = [];
    const chinRimPts = [];
    for (let i = -3; i <= 3; i++) {
        const az = (i / 3) * 52;
        browPts.push(toVisorLocal(evalShellPt(az, 27, L.wallThick * 0.95)));
        chinRimPts.push(toVisorLocal(evalShellPt(az, -21, L.wallThick * 0.90)));
    }
    const visorBrowGuard = markNamedPart(makeMesh(
        'visor_brow_guard',
        makeTaperedTube(browPts, [0.012 * S, 0.017 * S * armorBulk, 0.012 * S], 14, 8, { profile: 'd_trim', aspect: 0.75, normalHint: [0, 1, 0] }),
        matTitanium
    ));
    const visorChinSeal = markNamedPart(makeMesh(
        'visor_chin_seal',
        makeTaperedTube(chinRimPts, [0.010 * S, 0.013 * S * armorBulk, 0.010 * S], 14, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, -1, 0] }),
        matDarkIron
    ));
    visorOffset.add(visorBrowGuard, visorChinSeal);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const visorEdgePt = toVisorLocal(evalShellPt(sgn * 54, 4, L.wallThick * 0.90));
        const trunnionAnchor = [sgn * (L.trunnionX - 0.010 * S), 0, 0];
        const hingeArm = makeStrutBetween(
            `visor_hinge_arm_${side}`,
            trunnionAnchor,
            visorEdgePt,
            [0.013 * S, 0.011 * S],
            matDarkIron,
            { embed: 0.012 * S, radialSeg: 8, parent: visorOffset }
        );
        markNamedPart(hingeArm);

        const hudPt = toVisorLocal(evalShellPt(sgn * 42, 16, L.wallThick * 1.10));
        const hudStrip = makeMesh(
            `visor_hud_strip_${side}`,
            makeRoundedBox(0.036 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.2),
            matHud,
            false
        );
        hudStrip.position.set(hudPt[0], hudPt[1], hudPt[2]);
        hudStrip.rotation.set(0, sgn * 0.68, -sgn * 0.12);
        visorOffset.add(hudStrip);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });

    const railPt = evalShellPt(0, 42, L.wallThick * 1.15);
    addSocket('optic_rail', animGroup, [railPt[0], L.headCenterY + railPt[1], railPt[2]], [-0.52, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_helmet_dome',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, -0.01 * S],
        radius: L.headH * 0.56 * L.shellExpand,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_visor_shield',
        type: 'box',
        parentNode: visorOffset,
        center: [0, -0.01 * S, L.headH * 0.48 * L.shellExpand],
        halfExtents: [L.headH * 0.42, L.headH * 0.24, 0.055 * S],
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