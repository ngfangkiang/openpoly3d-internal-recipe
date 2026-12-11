// Asset: ballistic_visor_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (helmet) | Rig: hinge_mechanism (visor_pivot) | hairOcclusion: hide_hair

export const meta = {
    id: 'ballistic_visor_helmet',
    name: 'Ballistic Visor Helmet',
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
    affordances: ['equippable_head', 'flip_visor', 'tactical_rail'],
    sceneTags: ['helmet', 'wearable', 'tactical', 'ballistic', 'scifi_trooper', 'headgear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'swat_obsidian', options: ['swat_obsidian', 'ranger_olive', 'desert_sand', 'rescue_white'] },
        accentColor: { type: 'select', group: 'style', default: '#00E5FF', options: ['#00E5FF', '#FF9E2C', '#FF3B6B', '#56A846'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSideRailsAndLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'SWAT Tactical Ready',
            values: { colorway: 'swat_obsidian', accentColor: '#00E5FF', fitClearance: 1.0, openAmount: 0.0, hasSideRailsAndLight: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slick Ranger Compact',
            values: { colorway: 'ranger_olive', accentColor: '#56A846', fitClearance: 0.95, openAmount: 0.0, hasSideRailsAndLight: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Desert Assault',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', fitClearance: 1.15, openAmount: 0.4, hasSideRailsAndLight: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Ops Visor Cracked',
            values: { colorway: 'swat_obsidian', accentColor: '#00E5FF', fitClearance: 1.0, openAmount: 0.2, hasSideRailsAndLight: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Rescue Open Visor',
            values: { colorway: 'rescue_white', accentColor: '#FF3B6B', fitClearance: 1.05, openAmount: 0.8, hasSideRailsAndLight: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_chest_rig', 'combat_nvg_goggles', 'ballistic_riot_shield', 'comms_tactical_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['swat_obsidian', 'ranger_olive', 'desert_sand', 'rescue_white'], 'swat_obsidian');
    const accentColor = resolveHex(options.accentColor, '#00E5FF');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideRailsAndLight = options.hasSideRailsAndLight !== undefined ? Boolean(options.hasSideRailsAndLight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fitClearance, openAmount, hasSideRailsAndLight, nightMode, scale: S });

    const PALETTES = {
        swat_obsidian: { shell: '#363D47', trim: '#22272E', liner: '#2B2F36', metal: '#6E7885', visor: '#7AB8D6' },
        ranger_olive: { shell: '#4B5B44', trim: '#2A3028', liner: '#30362C', metal: '#5C645E', visor: '#88C4B0' },
        desert_sand: { shell: '#C4A87B', trim: '#4A4035', liner: '#3D352B', metal: '#7D7466', visor: '#D4B882' },
        rescue_white: { shell: '#E4EAF0', trim: '#2E3540', liner: '#323842', metal: '#9AA6B4', visor: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.swat_obsidian;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42 * S,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const headH = 0.42 * S;
    const headCenterY = -headH * 0.48;
    const expandBase = Math.max(1.08, (clr.innerRx || 0.22 * S) / (headH * 0.48)) * fitClearance;
    const visorPivotLocalY = headH * 0.08;
    const visorPivotLocalZ = headH * 0.03;

    const L = strictLayout({
        S,
        headH,
        headCenterY,
        expand: clamp(expandBase, 1.06, 1.24, 1.10),
        wallThick: 0.022 * S,
        visorPivotLocalY,
        visorPivotLocalZ,
        visorPivotY: headCenterY + visorPivotLocalY,
        visorPivotZ: visorPivotLocalZ,
        maxOpenRad: (76 * Math.PI) / 180,
        rTrunnion: 0.034 * S,
        rBolt: 0.0085 * S,
        rLight: 0.022 * S,
        rMic: 0.014 * S
    });

    const matShell = makeMat('mat_helmet_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.70,
        metalness: 0.05,
        microKind: 'carbon_weave',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_helmet_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matLiner = makeMat('mat_helmet_liner', 'cloth_accent', {
        color: pal.liner,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_helmet_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matVisor = makeMat('mat_visor_glass', 'glass_clear', {
        color: pal.visor,
        roughness: 0.10,
        metalness: 0.24,
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_helmet_emissive', 'emissive_core', {
        color: accentColor,
        roughness: 0.12,
        metalness: 0.10,
        emissive: accentColor,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: accentColor,
        dayEmissiveIntensity: 0.22,
        nightEmissive: accentColor,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matUnitDecal = makeCanvasDecal('mat_unit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(10, 18, w - 20, h - 36);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 26, w - 36, h - 52);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-07', w * 0.5, h * 0.42, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(48, h * 0.66, w - 96, 12);
    }, { width: 256, height: 192, roughness: 0.64, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: resHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.swat_obsidian;
        const acc = resHex(applied.accentColor, '#00E5FF');
        if (matByName.mat_helmet_shell) matByName.mat_helmet_shell.color.set(p.shell);
        if (matByName.mat_helmet_trim) matByName.mat_helmet_trim.color.set(p.trim);
        if (matByName.mat_helmet_liner) matByName.mat_helmet_liner.color.set(p.liner);
        if (matByName.mat_helmet_metal) matByName.mat_helmet_metal.color.set(p.metal);
        if (matByName.mat_visor_glass) matByName.mat_visor_glass.color.set(p.visor);
        if (matByName.mat_helmet_emissive) {
            matByName.mat_helmet_emissive.color.set(acc);
            setDayEmissive(matByName.mat_helmet_emissive, acc, 0.22);
            setNightEmissive(matByName.mat_helmet_emissive, acc, 1.45);
        }
    });

    // Helper: evaluate surface point in animGroup space
    const headPt = (azDeg, elDeg, offset) => {
        const p = evalVinylHeadPoint(L.headH, azDeg, elDeg, offset);
        return [p[0], p[1] + L.headCenterY, p[2]];
    };

    const helmCfg = {
        style: 'combat_helm',
        expand: L.expand,
        crownExpand: L.expand * 1.03,
        sideExpand: L.expand * 1.02,
        backExpand: L.expand * 1.04,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 27,
        faceBotElevDeg: -32,
        chinGuard: false,
        browOverhang: 0.015 * S,
        napeFlare: 0.014 * S,
        rimBevel: 0.008 * S
    };

    // 1. Primary Ballistic Shell + Recessed Inner Impact Liner
    const shellMesh = markNamedPart(makeMesh('helmet_shell', makeHelmetShell(L.headH, helmCfg), matShell));
    shellMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(shellMesh);

    const linerGeo = makeHelmetShell(L.headH, {
        ...helmCfg,
        expand: L.expand * 0.96,
        crownExpand: L.expand * 0.98,
        sideExpand: L.expand * 0.96,
        backExpand: L.expand * 0.98,
        wallThick: 0.010 * S,
        browOverhang: 0.002 * S,
        napeFlare: 0.004 * S
    });
    const linerMesh = markNamedPart(makeMesh('helmet_inner_liner', linerGeo, matLiner));
    linerMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(linerMesh);

    // Inner crown comfort pads & rear occipital pad
    const crownPad = makeMesh('inner_crown_pad', makeRoundedBox(0.14 * S, 0.024 * S, 0.16 * S, 0.010 * S, 2, 2.4), matLiner);
    const crownInnerPt = headPt(0, 86, L.headH * 0.01);
    crownPad.position.set(crownInnerPt[0], crownInnerPt[1], crownInnerPt[2]);
    animGroup.add(crownPad);

    // 2. Forehead NVG Shroud Mount (compact low-profile so visor clears cleanly)
    const nvgPt = headPt(0, 39, L.wallThick * 1.45);
    const nvgGroup = makeGroup('nvg_shroud_group');
    nvgGroup.position.set(nvgPt[0], nvgPt[1], nvgPt[2]);
    nvgGroup.rotation.x = -0.44;
    const nvgPlate = markNamedPart(makeMesh('nvg_shroud_plate', makeRoundedBox(0.088 * S, 0.072 * S, 0.024 * S, 0.008 * S, 2, 2.4), matMetal));
    const nvgInner = makeMesh('nvg_shroud_socket_trim', makeRoundedBox(0.056 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.2), matTrim);
    nvgInner.position.set(0, 0, 0.008 * S);
    const nvgLatch = makeMesh('nvg_shroud_latch', makeRoundedBox(0.028 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.2), matMetal);
    nvgLatch.position.set(0, 0.028 * S, 0.010 * S);
    nvgGroup.add(nvgPlate, nvgInner, nvgLatch);
    animGroup.add(nvgGroup);

    // 3. Top-Down Polish: Crown Velcro Panels, IFF IR Strobe & Bungee Cords
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const vPt = headPt(sgn * 32, 68, L.wallThick * 1.38);
        const velcro = makeMesh(`crown_velcro_${side}`, makeRoundedBox(0.052 * S, 0.012 * S, 0.125 * S, 0.004 * S, 2, 2.3), matLiner);
        velcro.position.set(vPt[0], vPt[1], vPt[2]);
        velcro.rotation.z = -sgn * 0.34;
        velcro.rotation.x = 0.08;
        animGroup.add(velcro);

        const bStart = headPt(sgn * 20, 44, L.wallThick * 1.42);
        const bMid = headPt(sgn * 48, 56, L.wallThick * 1.48);
        const bEnd = headPt(sgn * 74, 34, L.wallThick * 1.42);
        animGroup.add(makeMesh(`bungee_cord_${side}`, makeTaperedTube([bStart, bMid, bEnd], [0.0055 * S, 0.0055 * S], 10, 6), matTrim));
    }

    const strobePt = headPt(180, 74, L.wallThick * 1.48);
    const strobeGroup = makeGroup('top_iff_strobe_group');
    strobeGroup.position.set(strobePt[0], strobePt[1], strobePt[2]);
    strobeGroup.rotation.x = 0.24;
    const strobeBase = markNamedPart(makeMesh('top_iff_strobe_base', makeRoundedBox(0.056 * S, 0.026 * S, 0.074 * S, 0.008 * S, 2, 2.4), matTrim));
    const strobeLens = makeMesh('top_iff_strobe_lens', makeRoundedBox(0.026 * S, 0.016 * S, 0.032 * S, 0.006 * S, 2, 2.3), matEmissive, false);
    strobeLens.position.set(0, 0.014 * S, 0);
    strobeGroup.add(strobeBase, strobeLens);
    animGroup.add(strobeGroup);

    // 4. Back-3/4 Polish: Rear Counterweight / Battery Pack + Unit Decal + Conduit
    const rearPt = headPt(180, 2, L.wallThick * 1.82);
    const rearPack = markNamedPart(makeMesh('rear_battery_pack', makeRoundedBox(0.145 * S, 0.095 * S, 0.058 * S, 0.014 * S, 2, 2.4), matTrim));
    rearPack.position.set(rearPt[0], rearPt[1], rearPt[2]);
    rearPack.rotation.x = -0.10;
    animGroup.add(rearPack);

    const rearLid = makeMesh('rear_battery_cap', makeRoundedBox(0.125 * S, 0.020 * S, 0.048 * S, 0.006 * S, 2, 2.3), matMetal);
    rearLid.position.set(rearPt[0], rearPt[1] + 0.048 * S, rearPt[2] + 0.004 * S);
    rearLid.rotation.x = -0.10;
    animGroup.add(rearLid);

    const rearLed = makeMesh('rear_status_led', makeRoundedBox(0.018 * S, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.2), matEmissive, false);
    rearLed.position.set(rearPt[0] + 0.046 * S, rearPt[1] + 0.030 * S, rearPt[2] - 0.028 * S);
    animGroup.add(rearLed);

    mountSurfaceDecal('rear_unit_patch', rearPack, matUnitDecal, [0.10 * S, 0.068 * S], {
        face: '-z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const cablePts = [
        [rearPt[0] + 0.055 * S, rearPt[1] + 0.012 * S, rearPt[2] + 0.012 * S],
        headPt(122, -4, L.wallThick * 1.52),
        headPt(92, -6, L.wallThick * 1.46)
    ];
    animGroup.add(makeMesh('rear_power_cable', makeTaperedTube(cablePts, [0.007 * S, 0.0065 * S], 12, 6), matTrim));

    // Perimeter shell retention bolts (4 corners)
    for (const [tag, az, el] of [['fl', 58, 12], ['fr', -58, 12], ['rl', 132, 6], ['rr', -132, 6]]) {
        const bPt = headPt(az, el, L.wallThick * 1.42);
        const bolt = makeMesh(`shell_bolt_${tag}`, makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.007 * S], [L.rBolt * 0.6, 0.010 * S], [0, 0.010 * S]], 8), matMetal);
        bolt.position.set(bPt[0], bPt[1], bPt[2]);
        bolt.rotation.z = az > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(bolt);
    }

    // 5. Chin Strap Retention Harness + Asymmetric Quick-Release Buckle
    const chinBot = [0, L.headCenterY - L.headH * 0.53, L.headH * 0.14];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ancFront = headPt(sgn * 74, -22, L.wallThick * 0.75);
        const ancRear = headPt(sgn * 108, -26, L.wallThick * 0.75);
        const midCheek = [sgn * L.headH * 0.38, L.headCenterY - L.headH * 0.36, L.headH * 0.06];
        animGroup.add(makeMesh(`chin_strap_front_${side}`, makeTaperedTube([ancFront, midCheek, [chinBot[0] + sgn * 0.036 * S, chinBot[1], chinBot[2]]], [0.009 * S, 0.009 * S], 10, 6, { profile: 'strap', aspect: 0.35 }), matTrim));
        animGroup.add(makeMesh(`chin_strap_rear_${side}`, makeTaperedTube([ancRear, midCheek], [0.008 * S, 0.008 * S], 8, 6, { profile: 'strap', aspect: 0.35 }), matTrim));
    }
    const chinCup = markNamedPart(makeMesh('chin_strap_cup', makeRoundedBox(0.082 * S, 0.026 * S, 0.048 * S, 0.010 * S, 2, 2.5), matLiner));
    chinCup.position.set(chinBot[0], chinBot[1], chinBot[2]);
    const chinBuckle = makeMesh('chin_buckle_l', makeRoundedBox(0.022 * S, 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.3), matMetal);
    chinBuckle.position.set(L.headH * 0.35, L.headCenterY - L.headH * 0.38, L.headH * 0.08);
    chinBuckle.rotation.z = 0.28;
    animGroup.add(chinCup, chinBuckle);

    // 6. Optional Structure Group: ARC Side Rails + Asymmetric Tactical Flashlight (-X) & Comms Boom (+X)
    if (hasSideRailsAndLight) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rPtF = headPt(sgn * 70, -10, L.wallThick * 1.48);
            const rPtM = headPt(sgn * 90, -14, L.wallThick * 1.54);
            const rPtR = headPt(sgn * 114, -12, L.wallThick * 1.48);
            animGroup.add(markNamedPart(makeMesh(`arc_rail_${side}`, makeTaperedTube([rPtF, rPtM, rPtR], [0.018 * S, 0.020 * S, 0.016 * S], 10, 6, { profile: 'rect', aspect: 0.55 }), matTrim)));
            const clampMesh = makeMesh(`rail_clamp_${side}`, makeRoundedBox(0.022 * S, 0.042 * S, 0.044 * S, 0.006 * S, 2, 2.3), matMetal);
            clampMesh.position.set(rPtM[0], rPtM[1], rPtM[2]);
            animGroup.add(clampMesh);
        }

        // Right-side (-X) Tactical Flashlight Pod (Asymmetric Hero Accent #1)
        const lightAnchor = headPt(-76, -8, L.wallThick * 1.85);
        const lightGroup = makeGroup('tac_light_group');
        lightGroup.position.set(lightAnchor[0] - 0.012 * S, lightAnchor[1], lightAnchor[2] + 0.018 * S);
        const lightBridge = makeMesh('tac_light_mount', makeRoundedBox(0.036 * S, 0.030 * S, 0.038 * S, 0.006 * S, 2, 2.3), matMetal);
        lightBridge.position.set(0.016 * S, 0, -0.010 * S);
        const lightBodyGeo = makeLatheProfile([
            [0, -0.048 * S], [L.rLight * 0.82, -0.048 * S], [L.rLight * 0.88, 0.022 * S],
            [L.rLight * 1.08, 0.028 * S], [L.rLight * 1.08, 0.056 * S], [0, 0.056 * S]
        ], 12);
        const lightBody = markNamedPart(makeMesh('tac_light_body', lightBodyGeo, matMetal));
        lightBody.rotation.x = Math.PI * 0.5;
        const lightLens = makeMesh('tac_light_lens', makeLatheProfile([[0, 0], [L.rLight * 0.86, 0], [L.rLight * 0.86, 0.008 * S], [0, 0.008 * S]], 12), matEmissive, false);
        lightLens.rotation.x = Math.PI * 0.5;
        lightLens.position.set(0, 0, 0.054 * S);
        lightGroup.add(lightBridge, lightBody, lightLens);
        animGroup.add(lightGroup);

        // Left-side (+X) Comms Pod + Boom Mic (Asymmetric Hero Accent #2)
        const commsAnchor = headPt(94, -14, L.wallThick * 1.78);
        const commsPod = markNamedPart(makeMesh('comms_pod_body', makeRoundedBox(0.034 * S, 0.068 * S, 0.062 * S, 0.010 * S, 2, 2.4), matTrim));
        commsPod.position.set(commsAnchor[0] + 0.006 * S, commsAnchor[1], commsAnchor[2]);
        animGroup.add(commsPod);

        const antTop = [commsAnchor[0] + 0.010 * S, commsAnchor[1] + 0.145 * S, commsAnchor[2] - 0.028 * S];
        animGroup.add(makeMesh('comms_antenna', makeStrutBetween('comms_ant_s', [commsAnchor[0] + 0.008 * S, commsAnchor[1] + 0.022 * S, commsAnchor[2] - 0.012 * S], antTop, [0.0055 * S, 0.003 * S], matTrim, { embed: 0.008 * S }).geometry, matTrim));

        const micEnd = [L.headH * 0.18, L.headCenterY - L.headH * 0.34, L.headH * 0.44];
        const micMid = [commsAnchor[0] + 0.016 * S, commsAnchor[1] - 0.052 * S, commsAnchor[2] + 0.085 * S];
        animGroup.add(makeMesh('comms_mic_boom', makeTaperedTube([[commsAnchor[0] + 0.008 * S, commsAnchor[1] - 0.016 * S, commsAnchor[2] + 0.014 * S], micMid, micEnd], [0.005 * S, 0.004 * S], 10, 6), matMetal));
        const micFoam = makeMesh('comms_mic_foam', makeRoundedBox(0.028 * S, 0.022 * S, 0.036 * S, 0.009 * S, 2, 2.5), matLiner);
        micFoam.position.set(micEnd[0], micEnd[1], micEnd[2]);
        animGroup.add(micFoam);
    }

    // 7. Articulated Ballistic Visor Assembly (`visor_pivot` at temple trunnion axis, -X flips UP)
    const trunnionPtL = headPt(86, 10, L.wallThick * 1.38);
    const trunnionX = Math.abs(trunnionPtL[0]);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const drumGeo = makeLatheProfile([
            [0, -0.020 * S], [L.rTrunnion * 0.92, -0.020 * S], [L.rTrunnion, -0.004 * S],
            [L.rTrunnion, 0.014 * S], [L.rTrunnion * 0.76, 0.020 * S], [0, 0.020 * S]
        ], 14);
        const drum = markNamedPart(makeMesh(`visor_trunnion_drum_${side}`, drumGeo, matMetal));
        drum.position.set(sgn * (trunnionX - 0.006 * S), L.visorPivotY, L.visorPivotZ);
        drum.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(drum);
    }

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-76, 0] },
        defaultOpenRatio: openAmount
    }));

    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', {
        rot: [-openAmount * L.maxOpenRad, 0, 0]
    });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'riot_shield',
        visorThick: 0.015 * S,
        seatInset: -0.012 * S,
        rimOverlapDeg: 6,
        domeBulge: 0.022 * S,
        visorBotElevDeg: -34,
        pivotOrigin: [0, L.visorPivotLocalY, L.visorPivotLocalZ]
    });
    const visorGlass = markNamedPart(makeMesh('visor_shield_glass', visorGeo, matVisor, false));
    visorOffset.add(visorGlass);

    // Visor upper brow reinforcement bar & lower ballistic lip seal (in visorOffset space)
    const toVisorLocal = (azDeg, elDeg, extraOff) => {
        const p = evalVinylHeadPoint(L.headH, azDeg, elDeg, L.wallThick * 1.48 + extraOff);
        return [p[0], p[1] - L.visorPivotLocalY, p[2] - L.visorPivotLocalZ];
    };
    const browPts = [-58, -38, -18, 0, 18, 38, 58].map((az) => toVisorLocal(az, 28, 0.016 * S));
    const lipPts = [-54, -34, -14, 0, 14, 34, 54].map((az) => toVisorLocal(az, -34, 0.014 * S));
    visorOffset.add(
        markNamedPart(makeMesh('visor_brow_frame', makeTaperedTube(browPts, [0.012 * S, 0.015 * S, 0.012 * S], 16, 8, { profile: 'rect', aspect: 0.65 }), matTrim)),
        markNamedPart(makeMesh('visor_bottom_lip', makeTaperedTube(lipPts, [0.008 * S, 0.010 * S, 0.008 * S], 14, 6, { profile: 'rect', aspect: 0.55 }), matTrim))
    );

    // Articulated Visor Side Arms connecting trunnion hub [±trunnionX, 0, 0] to visor frame edges
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const armStart = [sgn * (trunnionX + 0.014 * S), 0, 0];
        const armEnd = toVisorLocal(sgn * 56, 4, 0.016 * S);
        visorOffset.add(
            makeStrutBetween(`visor_hinge_arm_${side}`, armStart, armEnd, [0.014 * S, 0.012 * S], matMetal, { embed: 0.010 * S, radialSeg: 8 }),
            makeMesh(`visor_arm_cap_${side}`, makeRoundedBox(0.018 * S, 0.044 * S, 0.044 * S, 0.008 * S, 2, 2.4), matTrim)
        );
        const cap = visorOffset.children[visorOffset.children.length - 1];
        cap.position.set(sgn * (trunnionX + 0.014 * S), 0, 0);
    }

    // 8. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });
    addSocket('optic_rail', animGroup, [nvgPt[0], nvgPt[1] + 0.006 * S, nvgPt[2] + 0.018 * S], [0, 0, 0], {
        accepts: ['face_wear', 'prop_small']
    });

    addAutoCollider(shellMesh, { name: 'col_helmet_shell', type: 'sphere', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(visorOffset, { name: 'col_helmet_visor', type: 'box', parentNode: visorPivot, layer: 'equipment' });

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