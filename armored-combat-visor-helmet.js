// Asset: armored_combat_visor_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (helmet) | Rig: hinge_mechanism (visor_pivot) | Pivot: attach-point (locked)
// Features: Conformal combat_helm shell + hinged tactical_armored visor, asymmetric comms unit, brow optic rail, 512px unit stencil

export const meta = {
    id: 'armored_combat_visor_helmet',
    name: 'Armored Combat Visor Helmet',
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
    sceneTags: ['helmet', 'wearable', 'scifi', 'combat', 'visor', 'armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_cobalt', options: ['vanguard_cobalt', 'ranger_olive', 'obsidian_specops', 'aegis_ivory'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.94, max: 1.12, step: 0.03 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasCommsUnit: { type: 'boolean', group: 'structure', default: true },
        hasBrowRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Sealed',
            values: { colorway: 'vanguard_cobalt', fitClearance: 1.0, openAmount: 0.0, hasCommsUnit: true, hasBrowRail: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Recon',
            values: { colorway: 'ranger_olive', fitClearance: 0.94, openAmount: 0.0, hasCommsUnit: false, hasBrowRail: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Aegis',
            values: { colorway: 'aegis_ivory', fitClearance: 1.09, openAmount: 0.4, hasCommsUnit: true, hasBrowRail: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'SpecOps Night HUD',
            values: { colorway: 'obsidian_specops', fitClearance: 1.03, openAmount: 0.2, hasCommsUnit: true, hasBrowRail: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Visor Raised',
            values: { colorway: 'ranger_olive', fitClearance: 1.0, openAmount: 0.8, hasCommsUnit: true, hasBrowRail: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_recon_backpack', 'cyber_vanguard_trooper', 'exo_armored_pauldrons', 'pulse_carbine_rifle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeFaceted,
        makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        inferEquipmentRoleProfile, evalWearableClearance,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_cobalt', 'ranger_olive', 'obsidian_specops', 'aegis_ivory'], 'vanguard_cobalt');
    const fitClearance = clamp(options.fitClearance, 0.94, 1.12, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasCommsUnit = options.hasCommsUnit !== undefined ? Boolean(options.hasCommsUnit) : true;
    const hasBrowRail = options.hasBrowRail !== undefined ? Boolean(options.hasBrowRail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasCommsUnit, hasBrowRail, nightMode, scale: S });

    const PALETTES = {
        vanguard_cobalt: { primary: '#2F6FD6', trim: '#3A414A', liner: '#2B3038', metal: '#B8C4D0', visor: '#1A3A54', hud: '#00E5FF', stencil: '#FFF6E5' },
        ranger_olive: { primary: '#3B6E4C', trim: '#363B36', liner: '#2A2D28', metal: '#9AA4AE', visor: '#2E3A24', hud: '#FF9E2C', stencil: '#E2C285' },
        obsidian_specops: { primary: '#323842', trim: '#22262E', liner: '#1B1E24', metal: '#7D8794', visor: '#181E2B', hud: '#FF3B6B', stencil: '#B8C4D0' },
        aegis_ivory: { primary: '#E8E4DA', trim: '#4A525E', liner: '#2D323A', metal: '#D4A24C', visor: '#1F3B4D', hud: '#00E5FF', stencil: '#2E333B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_cobalt;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42 * S,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const headH = 0.42 * S;
    const headCenterY = -headH * 0.48;
    const trunnionYRel = headH * 0.08;
    const trunnionZRel = headH * 0.04;
    const wallThick = 0.022 * S;
    const expandBase = 1.12 * fitClearance;
    const sideExpand = 1.13 * fitClearance;
    const crownExpand = 1.15 * fitClearance;
    const backExpand = 1.14 * fitClearance;
    const templeSample = evalVinylHeadPoint(headH, 90, 8, 0);
    const trunnionX = Math.max(Math.abs(templeSample[0]) * sideExpand + wallThick * 0.72, (clr.innerRx || 0.19 * S) * 1.06);

    const L = strictLayout({
        S,
        headH,
        headCenterY,
        trunnionX,
        trunnionYRel,
        trunnionZRel,
        trunnionY: headCenterY + trunnionYRel,
        trunnionZ: trunnionZRel,
        wallThick,
        rTrunnion: 0.044 * S,
        rBolt: 0.014 * S,
        rLens: 0.015 * S,
        railTopY: headCenterY + headH * 0.56 * crownExpand + 0.036 * S,
        railZ: headH * 0.14 * expandBase,
        openRad: -openAmount * (72 * Math.PI / 180)
    });

    const helmCfg = {
        style: 'combat_helm',
        expand: expandBase,
        crownExpand,
        sideExpand,
        backExpand,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 32,
        faceBotElevDeg: -26,
        aperturePower: 2.6,
        chinGuard: true,
        crownRidge: 0.016 * S,
        cheekDropDeg: 18,
        napeDropDeg: 22,
        browPeak: 0.014 * S,
        browOverhang: 0.024 * S,
        napeFlare: 0.014 * S,
        segA: lodSeg(32, 18),
        segR: lodSeg(20, 12)
    };

    const ptOnShell = (azDeg, elDeg, extraOff = 0) => {
        const p = evalVinylHeadPoint(L.headH, azDeg, elDeg, 0);
        const sx = helmCfg.sideExpand;
        const sy = elDeg >= 0 ? helmCfg.crownExpand : helmCfg.expand;
        const sz = Math.abs(azDeg) > 90 ? helmCfg.backExpand : helmCfg.expand;
        const rx = p[0] * sx;
        const ry = p[1] * sy;
        const rz = p[2] * sz;
        const len = Math.hypot(rx, ry, rz) || 1;
        const off = L.wallThick * 0.82 + extraOff;
        return [rx + (rx / len) * off, L.headCenterY + ry + (ry / len) * off, rz + (rz / len) * off];
    };

    const matPrimary = makeMat('mat_armor_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.44,
        metalness: 0.18,
        hdrMetalness: 0.36,
        clearcoat: 0.25,
        clearcoatRoughness: 0.32,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_armor_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.72,
        metalness: 0.08,
        microKind: 'carbon_weave',
        weathering: roleProfile.weatheringPreset
    });
    const matLiner = makeMat('mat_inner_liner', 'cloth_accent', {
        color: pal.liner,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matVisor = makeMat('mat_visor_glass', 'glass_clear', {
        color: pal.visor,
        roughness: 0.10,
        metalness: 0.36,
        hdrMetalness: 0.58,
        clearcoat: 0.85,
        clearcoatRoughness: 0.08,
        transparent: true,
        opacity: 0.86,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matHud = makeMat('mat_hud_emissive', 'emissive_core', {
        color: pal.hud,
        roughness: 0.14,
        metalness: 0.12,
        emissive: pal.hud,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: pal.hud,
        dayEmissiveIntensity: 0.32,
        nightEmissive: pal.hud,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_helmet_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.56);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.82, h * 0.56);
        ctx.stroke();
        ctx.lineWidth = Math.round(w * 0.032);
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.72);
        ctx.lineTo(w * 0.50, h * 0.48);
        ctx.lineTo(w * 0.74, h * 0.72);
        ctx.stroke();
        ctx.font = `bold ${Math.round(h * 0.20)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V-07', w * 0.50, h * 0.86, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_cobalt;
        if (matByName.mat_armor_primary) matByName.mat_armor_primary.color.set(p.primary);
        if (matByName.mat_armor_trim) matByName.mat_armor_trim.color.set(p.trim);
        if (matByName.mat_inner_liner) matByName.mat_inner_liner.color.set(p.liner);
        if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
        if (matByName.mat_visor_glass) matByName.mat_visor_glass.color.set(p.visor);
        if (matByName.mat_hud_emissive) {
            matByName.mat_hud_emissive.color.set(p.hud);
            setDayEmissive(matByName.mat_hud_emissive, p.hud, 0.32);
            setNightEmissive(matByName.mat_hud_emissive, p.hud, 1.55);
        }
    });

    // Primary Helmet Shell & Padded Inner Liner
    const mainShell = markNamedPart(makeMesh('helmet_main_shell', makeHelmetShell(L.headH, helmCfg), matPrimary));
    mainShell.position.set(0, L.headCenterY, 0);
    animGroup.add(mainShell);

    const innerLiner = makeMesh('helmet_inner_liner', makeHelmetShell(L.headH, {
        ...helmCfg,
        expand: expandBase - 0.045,
        crownExpand: crownExpand - 0.045,
        sideExpand: sideExpand - 0.045,
        backExpand: backExpand - 0.045,
        wallThick: 0.011 * S,
        crownRidge: 0,
        browPeak: 0,
        browOverhang: 0,
        napeFlare: 0,
        segA: lodSeg(24, 14),
        segR: lodSeg(14, 10)
    }), matLiner);
    innerLiner.position.set(0, L.headCenterY, 0);
    animGroup.add(innerLiner);

    // Sagittal Crown Armor Spine (Front Brow -> Crown -> Rear Occiput)
    const spinePts = [
        ptOnShell(0, 44, -0.004 * S),
        ptOnShell(0, 66, 0.008 * S),
        ptOnShell(0, 88, 0.012 * S),
        ptOnShell(180, 68, 0.011 * S),
        ptOnShell(180, 40, 0.008 * S),
        ptOnShell(180, 12, 0.004 * S)
    ];
    const crownSpine = markNamedPart(makeMesh('helmet_crown_spine', makeTaperedTube(
        spinePts,
        [0.022 * S, 0.032 * S, 0.036 * S, 0.034 * S, 0.028 * S, 0.022 * S],
        lodSeg(18, 10),
        lodSeg(10, 6),
        { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true }
    ), matTrim));
    animGroup.add(crownSpine);

    // Armored Brow Overhang Visor-Stop Bumper
    const browPts = [-50, -32, -16, 0, 16, 32, 50].map((az) => ptOnShell(az, 37, 0.007 * S));
    const browBumper = markNamedPart(makeMesh('helmet_brow_bumper', makeTaperedTube(
        browPts,
        [0.014 * S, 0.020 * S, 0.024 * S, 0.026 * S, 0.024 * S, 0.020 * S, 0.014 * S],
        lodSeg(16, 10),
        lodSeg(8, 6),
        { profile: 'd_trim', aspect: 0.75, normalHint: [0, 0, 1], capEnds: true }
    ), matTrim));
    animGroup.add(browBumper);

    // Top-Down Flanking Cooling Scoops
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scoopPos = ptOnShell(sgn * 44, 64, -0.002 * S);
        const scoop = makeMesh(`helmet_top_scoop_${side}`, makeRoundedBox(0.044 * S, 0.022 * S, 0.095 * S, 0.007 * S, 2, 2.3), matTrim);
        scoop.position.set(scoopPos[0], scoopPos[1], scoopPos[2]);
        scoop.rotation.set(0.18, sgn * 0.14, -sgn * 0.42);
        animGroup.add(scoop);

        const ventFin = makeMesh(`helmet_top_vent_fin_${side}`, makeRoundedBox(0.030 * S, 0.008 * S, 0.068 * S, 0.003 * S, 2, 2.2), matMetal);
        ventFin.position.set(scoopPos[0], scoopPos[1] + 0.006 * S, scoopPos[2] - 0.004 * S);
        ventFin.rotation.copy(scoop.rotation);
        animGroup.add(ventFin);
    }

    // Chin Vocoder & Twin Cheek Respirator Filter Pods
    const chinPt = ptOnShell(0, -39, -0.004 * S);
    const chinGuardPlate = markNamedPart(makeMesh('helmet_chin_vocoder_housing', makeRoundedBox(0.115 * S, 0.056 * S, 0.044 * S, 0.012 * S, 2, 2.4), matTrim));
    chinGuardPlate.position.set(chinPt[0], chinPt[1], chinPt[2]);
    chinGuardPlate.rotation.x = 0.24;
    animGroup.add(chinGuardPlate);

    const chinGrille = makeMesh('helmet_chin_vocoder_grille', makeRecessedPanel(0.078 * S, 0.032 * S, 0.016 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' }), matMetal);
    chinGrille.position.set(chinPt[0], chinPt[1] - 0.002 * S, chinPt[2] + 0.019 * S);
    chinGrille.rotation.x = 0.24;
    animGroup.add(chinGrille);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = ptOnShell(sgn * 42, -32, -0.004 * S);
        const intakePod = makeMesh(`helmet_cheek_intake_${side}`, makeRoundedBox(0.058 * S, 0.048 * S, 0.064 * S, 0.012 * S, 2, 2.4), matTrim);
        intakePod.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
        intakePod.rotation.set(0.18, sgn * 0.58, -sgn * 0.14);
        animGroup.add(intakePod);

        const filterCap = makeMesh(`helmet_cheek_filter_${side}`, makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.022 * S, 0.006 * S], [0.018 * S, 0.016 * S], [0, 0.016 * S]
        ], lodSeg(14, 8)), matMetal);
        filterCap.position.set(cheekPt[0] + sgn * 0.018 * S, cheekPt[1] - 0.003 * S, cheekPt[2] + 0.024 * S);
        filterCap.rotation.set(Math.PI * 0.5 + 0.18, 0, -sgn * 0.58);
        animGroup.add(filterCap);
    }

    // Temple Trunnion Hinge Drums (Bridging Shell -> Visor Pivot)
    const trunnionProfile = [
        [0, -0.014 * S],
        [L.rTrunnion * 1.05, -0.014 * S],
        [L.rTrunnion * 1.05, 0.006 * S],
        [L.rTrunnion * 0.86, 0.018 * S],
        [L.rTrunnion * 0.54, 0.020 * S],
        [L.rTrunnion * 0.54, 0.026 * S],
        [0, 0.026 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const drum = markNamedPart(makeMesh(`helmet_trunnion_drum_${side}`, makeLatheProfile(trunnionProfile, lodSeg(18, 10)), matMetal));
        drum.position.set(sgn * L.trunnionX, L.trunnionY, L.trunnionZ);
        drum.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(drum);

        const hexBolt = makeMesh(`helmet_trunnion_bolt_${side}`, makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6)), matTrim);
        hexBolt.position.set(sgn * (L.trunnionX + 0.025 * S), L.trunnionY, L.trunnionZ);
        hexBolt.rotation.z = Math.PI * 0.5;
        animGroup.add(hexBolt);
    }

    // Right-Side Armor Cheek Housing Plate + Tactical Unit Stencil Decal
    const rPlatePt = ptOnShell(-74, 18, 0.002 * S);
    const rArmorPlate = makeMesh('helmet_side_plate_r', makeRoundedBox(0.022 * S, 0.072 * S, 0.092 * S, 0.006 * S, 2, 2.3), matPrimary);
    rArmorPlate.position.set(rPlatePt[0], rPlatePt[1], rPlatePt[2]);
    rArmorPlate.rotation.set(0.08, -0.18, 0.14);
    animGroup.add(rArmorPlate);

    mountSurfaceDecal('helmet_unit_stencil_r', rArmorPlate, matStencil, [0.056 * S, 0.056 * S], {
        face: '-x',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // Back-3/4 Detail: Rear Occiput Counterweight Battery Pack, Cooling Louvers, LED Bar & Neck Roll
    const napePt = ptOnShell(180, -14, 0.006 * S);
    const batteryPack = markNamedPart(makeMesh('helmet_nape_battery_pack', makeRoundedBox(0.155 * S, 0.095 * S, 0.056 * S, 0.014 * S, 2, 2.4), matTrim));
    batteryPack.position.set(napePt[0], napePt[1], napePt[2]);
    batteryPack.rotation.x = -0.18;
    animGroup.add(batteryPack);

    const rearRecess = makeMesh('helmet_nape_vent_panel', makeRecessedPanel(0.112 * S, 0.052 * S, 0.014 * S, 0.010 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' }), matMetal);
    rearRecess.position.set(napePt[0], napePt[1] - 0.006 * S, napePt[2] - 0.024 * S);
    rearRecess.rotation.x = -0.18;
    animGroup.add(rearRecess);

    const rearLedBar = makeMesh('helmet_rear_status_bar', makeRoundedBox(0.076 * S, 0.010 * S, 0.008 * S, 0.003 * S, 2, 2.2), matHud, false);
    rearLedBar.position.set(napePt[0], napePt[1] + 0.028 * S, napePt[2] - 0.028 * S);
    rearLedBar.rotation.x = -0.18;
    animGroup.add(rearLedBar);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const exhPt = ptOnShell(sgn * 142, 4, 0.003 * S);
        const exhaust = makeMesh(`helmet_rear_exhaust_${side}`, makeRoundedBox(0.036 * S, 0.068 * S, 0.036 * S, 0.008 * S, 2, 2.3), matMetal);
        exhaust.position.set(exhPt[0], exhPt[1], exhPt[2]);
        exhaust.rotation.set(-0.12, sgn * 0.55, sgn * 0.10);
        animGroup.add(exhaust);
    }

    const napePadPts = [126, 144, 162, 180, -162, -144, -126].map((az) => ptOnShell(az, -36, -0.002 * S));
    const napePad = makeMesh('helmet_nape_collar_pad', makeTaperedTube(napePadPts, 0.022 * S, lodSeg(14, 8), lodSeg(8, 6), { capEnds: true }), matLiner);
    animGroup.add(napePad);

    // Articulated Hinged Visor Assembly (visor_pivot stays strictly zeroed; openAmount sunk into visor_open_offset)
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.trunnionY, L.trunnionZ], {
        role: 'visor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [L.openRad, 0, 0] });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.014 * S,
        domeBulge: 0.018 * S,
        keelRidge: 0.010 * S,
        browStep: 0.008 * S,
        noseNotch: 0.012 * S,
        pivotOrigin: [0, L.trunnionYRel, L.trunnionZRel]
    });
    const visorShield = markNamedPart(makeMesh('visor_ballistic_shield', visorGeo, matVisor));
    visorOffset.add(visorShield);

    // Armored Visor Upper Rim Frame + Side Yoke Arms Connecting Into Temple Trunnions
    const toVisorLocal = (worldPt) => [worldPt[0], worldPt[1] - L.trunnionY, worldPt[2] - L.trunnionZ];
    const visorFramePts = [-56, -36, -18, 0, 18, 36, 56].map((az) => toVisorLocal(ptOnShell(az, 30, 0.016 * S)));
    const visorBrowFrame = makeMesh('visor_brow_frame', makeTaperedTube(
        visorFramePts,
        [0.012 * S, 0.015 * S, 0.017 * S, 0.018 * S, 0.017 * S, 0.015 * S, 0.012 * S],
        lodSeg(14, 8),
        lodSeg(8, 6),
        { profile: 'd_trim', aspect: 0.70, normalHint: [0, 0, 1], capEnds: true }
    ), matPrimary);
    visorOffset.add(visorBrowFrame);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const armEnd = toVisorLocal(ptOnShell(sgn * 56, 26, 0.014 * S));
        const yokeArm = makeStrutBetween(
            `visor_hinge_arm_${side}`,
            [sgn * (L.trunnionX + 0.008 * S), 0, 0],
            armEnd,
            [0.016 * S, 0.012 * S],
            matMetal,
            { embedA: 0.012 * S, embedB: 0.012 * S, radialSeg: 8, parent: visorOffset }
        );
        const yokeElbow = makeMesh(`visor_hinge_cap_${side}`, makeRoundedBox(0.020 * S, 0.036 * S, 0.036 * S, 0.006 * S, 2, 2.3), matTrim);
        yokeElbow.position.set(sgn * (L.trunnionX + 0.010 * S), 0, 0);
        visorOffset.add(yokeArm, yokeElbow);
    }

    const visorLatchPt = toVisorLocal(ptOnShell(0, -20, 0.022 * S));
    const visorLatch = makeMesh('visor_chin_latch', makeRoundedBox(0.044 * S, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.3), matMetal);
    visorLatch.position.set(visorLatchPt[0], visorLatchPt[1], visorLatchPt[2]);
    visorOffset.add(visorLatch);

    const hudBarPts = [-26, -12, 0, 12, 26].map((az) => toVisorLocal(ptOnShell(az, 18, 0.010 * S)));
    const visorHudBar = makeMesh('visor_hud_reticle_bar', makeTaperedTube(hudBarPts, 0.0055 * S, lodSeg(10, 6), 6, { capEnds: true }), matHud, false);
    visorOffset.add(visorHudBar);

    // Optional Structure Knob 1: Asymmetric Left-Side Tactical Comms Pod, Boom Mic & Whip Antenna
    if (hasCommsUnit) {
        const podPt = ptOnShell(98, 2, 0.012 * S);
        const commsPod = markNamedPart(makeMesh('comms_ear_pod_l', makeRoundedBox(0.046 * S, 0.092 * S, 0.088 * S, 0.012 * S, 2, 2.4), matTrim));
        commsPod.position.set(podPt[0] + 0.010 * S, podPt[1], podPt[2] - 0.012 * S);
        animGroup.add(commsPod);

        const commsLed = makeMesh('comms_beacon_led_l', makeRoundedBox(0.012 * S, 0.014 * S, 0.024 * S, 0.004 * S, 2, 2.2), matHud, false);
        commsLed.position.set(podPt[0] + 0.032 * S, podPt[1] + 0.024 * S, podPt[2] + 0.014 * S);
        animGroup.add(commsLed);

        const antBasePos = [podPt[0] + 0.014 * S, podPt[1] + 0.044 * S, podPt[2] - 0.028 * S];
        const antBase = makeMesh('comms_antenna_base_l', makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.014 * S, 0.016 * S], [0.010 * S, 0.028 * S], [0, 0.028 * S]
        ], lodSeg(12, 8)), matMetal);
        antBase.position.set(antBasePos[0], antBasePos[1], antBasePos[2]);
        animGroup.add(antBase);

        const antWhip = markNamedPart(makeMesh('comms_antenna_whip_l', makeTaperedTube([
            [antBasePos[0], antBasePos[1] + 0.018 * S, antBasePos[2]],
            [antBasePos[0] + 0.012 * S, antBasePos[1] + 0.125 * S, antBasePos[2] - 0.024 * S],
            [antBasePos[0] + 0.024 * S, antBasePos[1] + 0.245 * S, antBasePos[2] - 0.062 * S]
        ], [0.0075 * S, 0.0050 * S, 0.0028 * S], lodSeg(10, 6), 6, { capEnds: true }), matMetal));
        animGroup.add(antWhip);

        const micEnd = ptOnShell(36, -34, 0.018 * S);
        const micBoom = makeMesh('comms_mic_boom_l', makeTaperedTube([
            [podPt[0] + 0.016 * S, podPt[1] - 0.028 * S, podPt[2] + 0.022 * S],
            [podPt[0] + 0.012 * S, podPt[1] - 0.068 * S, podPt[2] + 0.088 * S],
            micEnd
        ], [0.0065 * S, 0.0055 * S, 0.009 * S], lodSeg(10, 6), 6, { capEnds: true }), matMetal);
        animGroup.add(micBoom);
    }

    // Optional Structure Knob 2: Top Tactical Brow Rail & Dual Optical Rangefinder Module
    if (hasBrowRail) {
        const railCenter = ptOnShell(0, 68, 0.012 * S);
        const railBase = markNamedPart(makeMesh('brow_rail_base', makeRoundedBox(0.056 * S, 0.022 * S, 0.128 * S, 0.005 * S, 2, 2.2), matMetal));
        railBase.position.set(0, railCenter[1] - 0.004 * S, railCenter[2] - 0.012 * S);
        railBase.rotation.x = 0.26;
        animGroup.add(railBase);

        for (let i = 0; i < 4; i++) {
            const cleatZ = railCenter[2] - 0.052 * S + i * 0.026 * S;
            const cleat = makeMesh(`brow_rail_cleat_${i + 1}`, makeRoundedBox(0.060 * S, 0.009 * S, 0.012 * S, 0.002 * S, 2, 2.1), matTrim);
            cleat.position.set(0, railCenter[1] + 0.008 * S - i * 0.006 * S, cleatZ);
            cleat.rotation.x = 0.26;
            animGroup.add(cleat);
        }

        const opticPt = ptOnShell(0, 50, 0.018 * S);
        const opticPod = markNamedPart(makeMesh('brow_optic_housing', makeRoundedBox(0.092 * S, 0.038 * S, 0.054 * S, 0.009 * S, 2, 2.3), matTrim));
        opticPod.position.set(0, opticPt[1] + 0.006 * S, opticPt[2] + 0.006 * S);
        opticPod.rotation.x = 0.14;
        animGroup.add(opticPod);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bezel = makeMesh(`brow_optic_bezel_${side}`, makeLatheProfile([
                [0, 0], [L.rLens * 1.15, 0], [L.rLens * 1.15, 0.012 * S], [L.rLens * 0.88, 0.014 * S], [0, 0.014 * S]
            ], lodSeg(14, 8)), matMetal);
            bezel.position.set(sgn * 0.024 * S, opticPt[1] + 0.006 * S, opticPt[2] + 0.028 * S);
            bezel.rotation.x = Math.PI * 0.5 + 0.14;
            animGroup.add(bezel);

            const lensCore = makeMesh(`brow_optic_lens_${side}`, new THREE.CylinderGeometry(L.rLens * 0.72, L.rLens * 0.72, 0.006 * S, lodSeg(12, 8)), matHud, false);
            lensCore.position.set(sgn * 0.024 * S, opticPt[1] + 0.005 * S, opticPt[2] + 0.036 * S);
            lensCore.rotation.x = Math.PI * 0.5 + 0.14;
            animGroup.add(lensCore);
        }
    }

    // Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.railZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_helmet_shell',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.01 * S, -0.01 * S],
        radius: 0.26 * S * fitClearance,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helmet_visor',
        type: 'box',
        parentNode: visorPivot,
        center: [0, -0.02 * S, 0.16 * S * fitClearance],
        halfExtents: [0.16 * S * fitClearance, 0.10 * S, 0.06 * S],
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