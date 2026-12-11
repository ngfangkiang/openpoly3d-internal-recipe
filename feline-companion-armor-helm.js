// Asset: feline_companion_armor_helm | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (helmet) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Features: Conformal combat_helm shell, hinged tactical visor, articulated feline ear armor, asymmetric ear-cuff & cheek bell, optional skinned plume.

export const meta = {
    id: 'feline_companion_armor_helm',
    name: 'Feline Companion Armor Helm',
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
    affordances: ['equippable_head', 'articulated_visor', 'companion_armor'],
    sceneTags: ['helmet', 'wearable', 'feline', 'companion', 'armor', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_palico', options: ['royal_palico', 'obsidian_panther', 'jade_lynx'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.12, step: 0.04 },
        earHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Palico Guard',
            values: { colorway: 'royal_palico', fitClearance: 1.0, earHeightRatio: 1.0, openAmount: 0.0, hasPlume: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Helm Compact',
            values: { colorway: 'royal_palico', fitClearance: 0.92, earHeightRatio: 0.75, openAmount: 0.0, hasPlume: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Lynx Champion',
            values: { colorway: 'jade_lynx', fitClearance: 1.12, earHeightRatio: 1.35, openAmount: 0.2, hasPlume: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Panther Raised',
            values: { colorway: 'obsidian_panther', fitClearance: 1.0, earHeightRatio: 1.15, openAmount: 0.8, hasPlume: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Stalker Visor',
            values: { colorway: 'obsidian_panther', fitClearance: 1.04, earHeightRatio: 1.2, openAmount: 0.4, hasPlume: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['feline_companion_knight', 'feline_paw_buckler', 'companion_cape_harness', 'brass_cat_bell_charm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeLoftSurface, makeCurvedPatch, makeFaceted,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_palico', 'obsidian_panther', 'jade_lynx'], 'royal_palico');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.12, 1.0);
    const earHeightRatio = clamp(options.earHeightRatio, 0.75, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasPlume = options.hasPlume !== undefined ? Boolean(options.hasPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, earHeightRatio, openAmount, hasPlume, nightMode, scale: S });

    const PALETTES = {
        royal_palico: {
            armor: '#B8C4D0',
            trim: '#D4A24C',
            leather: '#5A3A22',
            cloth: '#C93B4B',
            visor: '#2F6FD6',
            core: '#FF9E2C'
        },
        obsidian_panther: {
            armor: '#3A414A',
            trim: '#D4A24C',
            leather: '#3E2B20',
            cloth: '#6E2B38',
            visor: '#28364A',
            core: '#FF3B6B'
        },
        jade_lynx: {
            armor: '#3B8C5A',
            trim: '#E2C285',
            leather: '#5A3A22',
            cloth: '#FFF6E5',
            visor: '#1F5C4E',
            core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_palico;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const shellExpand = Math.max(0.028 * S, (clr.innerRx ? (clr.innerRx - headH * 0.44) : 0.032 * S) + 0.012 * S) * fitClearance;
    const helmCenterY = -headH * 0.48;
    const visorPivotY = helmCenterY + headH * 0.06;
    const visorPivotZ = headH * 0.035;
    const trunnionX = headH * 0.46 + shellExpand + 0.010 * S;
    const earLen = 0.165 * S * earHeightRatio;

    const L = strictLayout({
        S,
        headH,
        shellExpand,
        helmCenterY,
        visorPivotY,
        visorPivotZ,
        trunnionX,
        visorOpenRad: openAmount * 1.18,
        earLen,
        earBaseW: 0.056 * S,
        earBaseD: 0.050 * S,
        rTrunnion: 0.026 * S,
        rBell: 0.022 * S,
        browCoreY: helmCenterY + headH * 0.30,
        browCoreZ: headH * 0.45 + shellExpand + 0.026 * S,
        plumeBaseY: helmCenterY + headH * 0.48 + shellExpand,
        plumeBaseZ: -headH * 0.14
    });

    const matArmor = makeMat('mat_helm_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_helm_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_helm_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_helm_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matVisor = makeMat('mat_helm_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_helm_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_helm_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.ellipse(cx, cy + h * 0.09, w * 0.15, h * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        const toePts = [
            [-0.17, -0.06, -0.22],
            [-0.06, -0.17, -0.08],
            [0.06, -0.17, 0.08],
            [0.17, -0.06, 0.22]
        ];
        for (const [dx, dy, ang] of toePts) {
            ctx.save();
            ctx.translate(cx + w * dx, cy + h * dy);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.ellipse(0, 0, w * 0.055, h * 0.072, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_palico;
        if (matByName.mat_helm_armor) matByName.mat_helm_armor.color.set(p.armor);
        if (matByName.mat_helm_trim) matByName.mat_helm_trim.color.set(p.trim);
        if (matByName.mat_helm_leather) matByName.mat_helm_leather.color.set(p.leather);
        if (matByName.mat_helm_cloth) matByName.mat_helm_cloth.color.set(p.cloth);
        if (matByName.mat_helm_visor) matByName.mat_helm_visor.color.set(p.visor);
        if (matByName.mat_helm_core) {
            matByName.mat_helm_core.color.set(p.core);
            setDayEmissive(matByName.mat_helm_core, p.core, 0.25);
            setNightEmissive(matByName.mat_helm_core, p.core, 1.45);
        }
    });

    const helmCfg = {
        style: 'combat_helm',
        expand: L.shellExpand,
        crownExpand: L.shellExpand * 1.05,
        sideExpand: L.shellExpand * 1.02,
        backExpand: L.shellExpand * 1.04,
        wallThick: 0.022 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 26,
        faceBotElevDeg: -34,
        aperturePower: 2.3,
        chinGuard: false,
        browPeak: 0.018 * S,
        browOverhang: 0.018 * S,
        napeFlare: 0.022 * S,
        crownRidge: 0.014 * S
    };

    const helmShell = markNamedPart(makeMesh('helm_main_shell', makeHelmetShell(L.headH, helmCfg), matArmor));
    helmShell.position.set(0, L.helmCenterY, 0);
    animGroup.add(helmShell);

    const linerPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const p = evalVinylHeadPoint(L.headH, (a * 180) / Math.PI, -22, L.shellExpand * 0.45);
        linerPts.push([p[0], p[1] + L.helmCenterY, p[2]]);
    }
    const linerRing = makeMesh('helm_liner_ring', makeTaperedTube(linerPts, 0.014 * S, 24, 8, { closed: true }), matCloth);
    animGroup.add(linerRing);

    const ridgePts = [];
    for (const el of [28, 48, 70, 90, 68, 40, 12, -16]) {
        const az = el <= 90 && ridgePts.length >= 4 ? 180 : 0;
        const p = evalVinylHeadPoint(L.headH, az, el, L.shellExpand + 0.020 * S);
        ridgePts.push([p[0], p[1] + L.helmCenterY, p[2]]);
    }
    const sagittalCrest = markNamedPart(makeMesh('helm_sagittal_crest', makeTaperedTube(ridgePts, [0.012 * S, 0.018 * S, 0.020 * S, 0.020 * S, 0.018 * S, 0.016 * S, 0.014 * S, 0.010 * S], 20, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matTrim));
    animGroup.add(sagittalCrest);

    const browBandPts = [];
    for (const az of [-62, -40, -18, 0, 18, 40, 62]) {
        const p = evalVinylHeadPoint(L.headH, az, 27, L.shellExpand + 0.020 * S);
        browBandPts.push([p[0], p[1] + L.helmCenterY, p[2]]);
    }
    animGroup.add(makeMesh('helm_brow_band', makeTaperedTube(browBandPts, 0.013 * S, 18, 8, { profile: 'strap', normalHint: [0, 1, 0] }), matTrim));

    const browBezel = makeMesh('helm_brow_bezel', makeRoundedBox(0.056 * S, 0.064 * S, 0.028 * S, 0.010 * S, 2, 2.4), matTrim);
    browBezel.position.set(0, L.browCoreY, L.browCoreZ - 0.008 * S);
    browBezel.rotation.x = -0.22;
    animGroup.add(browBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.browCoreY, L.browCoreZ + 0.004 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const coreGem = makeMesh('helm_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matCore, false);
    coreGem.scale.set(0.82, 1.22, 0.58);
    corePivot.add(coreGem);

    const napeUpper = markNamedPart(makeMesh('helm_nape_plate_upper', makeCurvedPatch(0.24 * S, 0.088 * S, 0.018 * S, 2.2 / S, 0.6 / S, { segX: 12, segY: 6 }), matArmor));
    napeUpper.position.set(0, L.helmCenterY - L.headH * 0.30, -(L.headH * 0.44 + L.shellExpand + 0.016 * S));
    napeUpper.rotation.set(0.22, Math.PI, 0);
    animGroup.add(napeUpper);

    const napeLower = makeMesh('helm_nape_plate_lower', makeCurvedPatch(0.27 * S, 0.078 * S, 0.016 * S, 2.0 / S, 0.4 / S, { segX: 12, segY: 6 }), matTrim);
    napeLower.position.set(0, L.helmCenterY - L.headH * 0.41, -(L.headH * 0.46 + L.shellExpand + 0.028 * S));
    napeLower.rotation.set(0.32, Math.PI, 0);
    animGroup.add(napeLower);

    mountSurfaceDecal('helm_nape_decal', napeUpper, matCrestDecal, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: napeUpper
    });

    const trunnionProf = [
        [0, -0.016 * S],
        [L.rTrunnion * 0.92, -0.016 * S],
        [L.rTrunnion, -0.006 * S],
        [L.rTrunnion, 0.010 * S],
        [L.rTrunnion * 0.72, 0.018 * S],
        [0, 0.018 * S]
    ];
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const trunnion = makeMesh(`helm_trunnion_${tag}`, makeLatheProfile(trunnionProf, 14), matTrim);
        trunnion.position.set(sgn * L.trunnionX, L.visorPivotY, L.visorPivotZ);
        trunnion.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(trunnion);

        const strapPts = [
            [sgn * (L.trunnionX - 0.018 * S), L.helmCenterY - L.headH * 0.14, L.headH * 0.08],
            [sgn * (L.trunnionX - 0.026 * S), L.helmCenterY - L.headH * 0.34, L.headH * 0.12],
            [sgn * (L.trunnionX - 0.056 * S), L.helmCenterY - L.headH * 0.44, L.headH * 0.15]
        ];
        animGroup.add(makeMesh(`helm_cheek_strap_${tag}`, makeTaperedTube(strapPts, 0.011 * S, 10, 6, { profile: 'strap', normalHint: [sgn, 0, 0] }), matLeather));

        const buckle = makeMesh(`helm_cheek_buckle_${tag}`, makeRoundedBox(0.018 * S, 0.026 * S, 0.028 * S, 0.005 * S, 2, 2.4), matTrim);
        buckle.position.set(sgn * (L.trunnionX - 0.032 * S), L.helmCenterY - L.headH * 0.34, L.headH * 0.12);
        animGroup.add(buckle);

        for (const [rIdx, rElev] of [18, -10].entries()) {
            const rp = evalVinylHeadPoint(L.headH, sgn * 72, rElev, L.shellExpand + 0.018 * S);
            const rivet = makeMesh(`helm_rivet_${tag}_${rIdx + 1}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.5), matTrim);
            rivet.position.set(rp[0], rp[1] + L.helmCenterY, rp[2]);
            animGroup.add(rivet);
        }
    }

    const bellAnchorX = -(L.trunnionX - 0.050 * S);
    const bellAnchorY = L.helmCenterY - L.headH * 0.43;
    const bellAnchorZ = L.headH * 0.16;
    const bellLoop = makeMesh('helm_bell_loop_r', makeRoundedBox(0.012 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.4), matTrim);
    bellLoop.position.set(bellAnchorX, bellAnchorY, bellAnchorZ);
    const bellProf = [
        [0, -L.rBell],
        [L.rBell * 0.72, -L.rBell * 0.78],
        [L.rBell, -L.rBell * 0.18],
        [L.rBell * 1.06, 0],
        [L.rBell, L.rBell * 0.22],
        [L.rBell * 0.70, L.rBell * 0.80],
        [0, L.rBell]
    ];
    const bellBody = markNamedPart(makeMesh('helm_bell_body_r', makeLatheProfile(bellProf, 14), matTrim));
    bellBody.position.set(bellAnchorX, bellAnchorY - L.rBell * 1.15, bellAnchorZ);
    const bellSlit = makeMesh('helm_bell_slit_r', makeRoundedBox(L.rBell * 1.15, 0.006 * S, L.rBell * 1.15, 0.002 * S, 1, 2.2), matLeather);
    bellSlit.position.set(bellAnchorX, bellAnchorY - L.rBell * 1.55, bellAnchorZ + 0.006 * S);
    animGroup.add(bellLoop, bellBody, bellSlit);

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-L.visorOpenRad, 0, 0] });

    const visorPivotOrigin = [0, L.visorPivotY - L.helmCenterY, L.visorPivotZ];
    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.015 * S,
        domeBulge: 0.016 * S,
        keelRidge: 0.014 * S,
        noseNotch: 0.014 * S,
        pivotOrigin: visorPivotOrigin
    });
    const visorMesh = markNamedPart(makeMesh('visor_glass_shell', visorGeo, matVisor, false));
    visorOffset.add(visorMesh);

    const visorBrowPts = [];
    for (const az of [-52, -30, 0, 30, 52]) {
        const p = evalVinylHeadPoint(L.headH, az, 21, L.shellExpand + 0.028 * S);
        visorBrowPts.push([p[0], p[1] - visorPivotOrigin[1], p[2] - visorPivotOrigin[2]]);
    }
    visorOffset.add(makeMesh('visor_brow_frame', makeTaperedTube(visorBrowPts, 0.012 * S, 14, 8, { profile: 'strap', normalHint: [0, 1, 0] }), matArmor));

    const nosePt = evalVinylHeadPoint(L.headH, 0, -14, L.shellExpand + 0.032 * S);
    const noseGuard = makeMesh('visor_nose_guard', makeRoundedBox(0.044 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.4), matTrim);
    noseGuard.position.set(nosePt[0], nosePt[1] - visorPivotOrigin[1], nosePt[2] - visorPivotOrigin[2]);
    noseGuard.rotation.x = 0.18;
    visorOffset.add(noseGuard);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const eyePt = evalVinylHeadPoint(L.headH, sgn * 22, 4, L.shellExpand + 0.028 * S);
        const opticSlit = makeMesh(`visor_optic_${tag}`, makeRoundedBox(0.058 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.3), matCore, false);
        opticSlit.position.set(eyePt[0], eyePt[1] - visorPivotOrigin[1], eyePt[2] - visorPivotOrigin[2]);
        opticSlit.rotation.set(0, sgn * 0.36, -sgn * 0.16);
        visorOffset.add(opticSlit);

        for (const [wIdx, wEl] of [-10, -20].entries()) {
            const wp = evalVinylHeadPoint(L.headH, sgn * 40, wEl, L.shellExpand + 0.028 * S);
            const whiskerBar = makeMesh(`visor_whisker_${tag}_${wIdx + 1}`, makeRoundedBox(0.046 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.3), matTrim);
            whiskerBar.position.set(wp[0], wp[1] - visorPivotOrigin[1], wp[2] - visorPivotOrigin[2]);
            whiskerBar.rotation.set(0, sgn * 0.62, -sgn * 0.10);
            visorOffset.add(whiskerBar);
        }
    }

    const earPivots = {};
    const earCollarProf = [
        [0, -0.018 * S],
        [L.earBaseW * 0.96, -0.018 * S],
        [L.earBaseW * 1.06, 0.006 * S],
        [L.earBaseW * 0.88, 0.022 * S],
        [0, 0.022 * S]
    ];
    const innerPadPts = [
        [-L.earBaseW * 0.56, 0.016 * S],
        [L.earBaseW * 0.56, 0.016 * S],
        [L.earBaseW * 0.34, L.earLen * 0.56],
        [0, L.earLen * 0.86],
        [-L.earBaseW * 0.34, L.earLen * 0.56]
    ];
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const ep = evalVinylHeadPoint(L.headH, sgn * 48, 52, L.shellExpand - 0.006 * S);
        const earPivot = markNamedPart(mountPivotAtLocal(`earguard_${tag}_pivot`, animGroup, [ep[0], ep[1] + L.helmCenterY, ep[2]], {
            role: 'ear_guard', kind: 'rigid_pivot', order: 'XYZ', axes: ['z', 'x'],
            limitsDeg: tag === 'l' ? { z: [-28, 12], x: [-18, 18] } : { z: [-12, 28], x: [-18, 18] }
        }));
        earPivots[tag] = earPivot;

        const earOffset = makeOffsetGroup(earPivot, `earguard_${tag}_offset`, { rot: [0.10, sgn * 0.16, -sgn * 0.24] });

        const earCollar = makeMesh(`ear_collar_${tag}`, makeLatheProfile(earCollarProf, 14, [1.0, 1.0, 0.92]), matTrim);
        earOffset.add(earCollar);

        const earPath = [
            [0, -0.010 * S, 0],
            [0, L.earLen * 0.36, -0.004 * S],
            [0, L.earLen * 0.72, -0.008 * S],
            [0, L.earLen, -0.004 * S]
        ];
        const earStations = [
            { t: 0.0, profile: 'd_trim', scaleX: L.earBaseD * 0.95, scaleY: L.earBaseW * 1.02 },
            { t: 0.4, profile: 'd_trim', scaleX: L.earBaseD * 0.80, scaleY: L.earBaseW * 0.84 },
            { t: 0.78, profile: 'd_trim', scaleX: L.earBaseD * 0.48, scaleY: L.earBaseW * 0.50 },
            { t: 1.0, profile: 'd_trim', scaleX: 0.010 * S, scaleY: 0.012 * S }
        ];
        const earShellGeo = makeLoftSurface(earPath, earStations, {
            tubularSeg: 10, radialSeg: 12, normalHint: [0, 0, -1], binormalHint: [1, 0, 0], smoothCapNormals: true
        });
        earOffset.add(markNamedPart(makeMesh(`ear_shell_${tag}`, earShellGeo, matArmor)));

        const earPad = makeMesh(`ear_inner_pad_${tag}`, makeBeveledExtrude(innerPadPts, 0.012 * S, 0.004 * S, { axis: 'z' }), matCloth);
        earPad.position.set(0, 0, 0.006 * S);
        earOffset.add(earPad);

        const earSpinePts = [
            [0, 0.012 * S, -L.earBaseD * 0.82],
            [0, L.earLen * 0.52, -L.earBaseD * 0.74],
            [0, L.earLen * 0.96, -0.010 * S]
        ];
        earOffset.add(makeMesh(`ear_trim_rib_${tag}`, makeTaperedTube(earSpinePts, [0.010 * S, 0.009 * S, 0.006 * S], 10, 6), matTrim));

        for (const [rvIdx, rvY] of [0.28, 0.62].entries()) {
            const rv = makeMesh(`ear_rivet_${tag}_${rvIdx + 1}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4), matTrim);
            rv.position.set(sgn * L.earBaseW * (0.76 - rvY * 0.40), L.earLen * rvY, -0.006 * S);
            earOffset.add(rv);
        }

        if (tag === 'l') {
            const cuffPts = [];
            for (let i = 0; i <= 8; i++) {
                const a = -0.3 + (i / 8) * (Math.PI * 1.4);
                cuffPts.push([
                    L.earBaseW * 0.52 + Math.cos(a) * 0.016 * S,
                    L.earLen * 0.54,
                    Math.sin(a) * 0.022 * S
                ]);
            }
            earOffset.add(makeMesh('ear_cuff_ring_l', makeTaperedTube(cuffPts, 0.007 * S, 12, 6), matTrim));
        }
    }

    if (hasPlume) {
        const plumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.plumeBaseY, L.plumeBaseZ], {
            role: 'plume_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 45], z: [-25, 25] }
        }));
        const cupProf = [
            [0, -0.018 * S],
            [0.032 * S, -0.018 * S],
            [0.036 * S, 0.008 * S],
            [0.026 * S, 0.032 * S],
            [0.032 * S, 0.044 * S],
            [0, 0.044 * S]
        ];
        plumePivot.add(makeMesh('plume_socket_cup', makeLatheProfile(cupProf, 14), matTrim));

        const plumePts = [
            [0, 0.022 * S, 0],
            [0, 0.115 * S, -0.045 * S],
            [0, 0.135 * S, -0.155 * S],
            [0, 0.055 * S, -0.255 * S],
            [0, -0.085 * S, -0.295 * S]
        ];
        const plumeRadii = [0.022 * S, 0.044 * S, 0.050 * S, 0.036 * S, 0.012 * S];
        makeSkinnedTube('crest_plume_tail', plumePts, plumeRadii, matCloth, {
            boneCount: 3, bonePrefix: 'plume', parent: plumePivot, pinRoot: true,
            tubularSeg: 18, radialSeg: 10, profile: 'round'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_helm_shell', type: 'sphere', parentNode: animGroup,
        center: [0, L.helmCenterY + 0.02 * S, 0], radius: L.headH * 0.56, layer: 'equipment'
    });
    addCollider({
        name: 'col_ear_l', type: 'box', parentNode: earPivots.l,
        center: [0, L.earLen * 0.45, 0], halfExtents: [0.048 * S, L.earLen * 0.48, 0.048 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_ear_r', type: 'box', parentNode: earPivots.r,
        center: [0, L.earLen * 0.45, 0], halfExtents: [0.048 * S, L.earLen * 0.48, 0.048 * S], layer: 'equipment'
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