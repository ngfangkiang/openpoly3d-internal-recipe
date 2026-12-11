// Asset: paladin_knight_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi paladin knight helmet with hinged visor, flowing skinned plume, and gilded crest.

export const meta = {
    id: 'paladin_knight_helmet',
    name: 'Paladin Knight Helmet',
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
    affordances: ['equippable_head', 'flip_visor', 'plume_sway'],
    sceneTags: ['helmet', 'knight', 'paladin', 'armor', 'medieval', 'wearable', 'headgear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_paladin', options: ['silver_paladin', 'obsidian_dread', 'gilded_royal'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 0.96, max: 1.16, step: 0.02 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasPlume: { type: 'boolean', group: 'structure', default: true },
        hasCrownFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Silver Paladin',
            values: { colorway: 'silver_paladin', fitClearance: 1.04, openAmount: 0.0, hasPlume: true, hasCrownFins: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Squire Field Helm',
            values: { colorway: 'silver_paladin', fitClearance: 0.98, openAmount: 0.0, hasPlume: false, hasCrownFins: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Sovereign',
            values: { colorway: 'gilded_royal', fitClearance: 1.12, openAmount: 0.2, hasPlume: true, hasCrownFins: true, nightMode: false, scale: 1.16 }
        },
        night_or_state: {
            label: 'Dread Knight Vigil',
            values: { colorway: 'obsidian_dread', fitClearance: 1.04, openAmount: 0.6, hasPlume: true, hasCrownFins: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Royal Open Visor',
            values: { colorway: 'gilded_royal', fitClearance: 1.08, openAmount: 0.8, hasPlume: false, hasCrownFins: true, nightMode: false, scale: 1.04 }
        }
    },
    relatedAssets: ['golden_aegis_wings', 'paladin_kite_shield', 'royal_greatsword', 'knight_heraldic_cape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot, registerJoint,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeSkinnedTube, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_paladin', 'obsidian_dread', 'gilded_royal'], 'silver_paladin');
    const fitClearance = clamp(options.fitClearance, 0.96, 1.16, 1.04);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasPlume = options.hasPlume !== undefined ? Boolean(options.hasPlume) : true;
    const hasCrownFins = options.hasCrownFins !== undefined ? Boolean(options.hasCrownFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasPlume, hasCrownFins, nightMode, scale: S });

    const PALETTES = {
        silver_paladin: {
            steel: '#B8C4D0',
            dark: '#3A414A',
            brass: '#D4A24C',
            leather: '#5A3A22',
            cloth: '#C93B4B',
            core: '#00E5FF'
        },
        obsidian_dread: {
            steel: '#3A414A',
            dark: '#242930',
            brass: '#B88A44',
            leather: '#3E2723',
            cloth: '#7A2032',
            core: '#FF3B6B'
        },
        gilded_royal: {
            steel: '#E6D6B8',
            dark: '#4A433C',
            brass: '#E2B44F',
            leather: '#6E4726',
            cloth: '#2F6FD6',
            core: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_paladin;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const headH = 0.42 * S;
    const headCenterY = -headH * 0.48;
    const helmExpand = 1.13 * fitClearance;
    const innerRx = Math.max(clr.innerRx || 0.19, 0.19) * S;
    const innerRz = Math.max(clr.innerRz || 0.20, 0.20) * S;
    const visorRelY = 0.02 * headH;
    const visorRelZ = -0.02 * headH;
    const trunnionX = innerRx * 1.12;

    const L = strictLayout({
        S,
        headH,
        headCenterY,
        helmExpand,
        innerRx,
        innerRz,
        visorRelY,
        visorRelZ,
        visorOpenRad: openAmount * (72 * Math.PI / 180),
        trunnionX,
        wallThick: 0.022 * S,
        rRivet: 0.0085 * S,
        rTrunnion: 0.032 * S,
        plumeRootY: headCenterY + headH * 0.56 * fitClearance,
        plumeRootZ: -0.02 * S
    });

    const matSteel = makeMat('mat_helmet_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matDark = makeMat('mat_helmet_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.44,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_helmet_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoMode: 'warm'
    });
    const matLeather = makeMat('mat_helmet_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matCloth = makeMat('mat_helmet_cloth', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_helmet_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.12,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_helmet_heraldry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_paladin;
        if (matByName.mat_helmet_steel) matByName.mat_helmet_steel.color.set(p.steel);
        if (matByName.mat_helmet_dark) matByName.mat_helmet_dark.color.set(p.dark);
        if (matByName.mat_helmet_brass) matByName.mat_helmet_brass.color.set(p.brass);
        if (matByName.mat_helmet_leather) matByName.mat_helmet_leather.color.set(p.leather);
        if (matByName.mat_helmet_cloth) matByName.mat_helmet_cloth.color.set(p.cloth);
        if (matByName.mat_helmet_core) {
            matByName.mat_helmet_core.color.set(p.core);
            setDayEmissive(matByName.mat_helmet_core, p.core, 0.22);
            setNightEmissive(matByName.mat_helmet_core, p.core, 1.35);
        }
    });

    const evalShellPt = (azDeg, elDeg, extraOffset = 0) => {
        const base = evalVinylHeadPoint(L.headH, azDeg, elDeg, 0);
        const expandScale = L.helmExpand + extraOffset / Math.max(0.18 * S, L.innerRx);
        return [
            base[0] * expandScale,
            L.headCenterY + base[1] * expandScale,
            base[2] * expandScale
        ];
    };

    const helmCfg = {
        style: 'combat_helm',
        expand: L.helmExpand,
        crownExpand: L.helmExpand * 1.04,
        sideExpand: L.helmExpand * 1.02,
        backExpand: L.helmExpand * 1.06,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 54,
        faceTopElevDeg: 28,
        faceBotElevDeg: -38,
        chinGuard: true,
        crownRidge: 0.024 * S,
        browPeak: 0.018 * S,
        browOverhang: 0.022 * S,
        napeFlare: 0.030 * S,
        napeDropDeg: 26,
        cheekDropDeg: 18,
        rimBevel: 0.006 * S,
        segA: lodSeg(32, 20),
        segR: lodSeg(20, 14)
    };

    const shellGroup = makeGroup('helmet_shell_group');
    animGroup.add(shellGroup);

    const domeMesh = markNamedPart(makeMesh('helmet_dome_shell', makeHelmetShell(L.headH, helmCfg), matSteel));
    domeMesh.position.set(0, L.headCenterY, 0);
    shellGroup.add(domeMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0],
        [L.innerRx * 0.94, 0],
        [L.innerRx * 1.06, 0.012 * S],
        [L.innerRx * 1.02, 0.044 * S],
        [L.innerRx * 0.88, 0.048 * S],
        [0, 0.048 * S]
    ], lodSeg(24, 14), [1.0, 1.0, L.innerRz / L.innerRx]);
    const gorgetMesh = markNamedPart(makeMesh('helmet_inner_collar_pad', gorgetGeo, matLeather));
    gorgetMesh.position.set(0, L.headCenterY - L.headH * 0.44, -0.01 * S);
    shellGroup.add(gorgetMesh);

    const crestPts = [];
    const crestAngles = [36, 52, 68, 84, 96, 112, 130, 148];
    for (const el of crestAngles) {
        const az = el <= 90 ? 0 : 180;
        const elev = el <= 90 ? el : 180 - el;
        crestPts.push(evalShellPt(az, elev, 0.014 * S));
    }
    const crestMesh = markNamedPart(makeMesh(
        'helmet_dorsal_crest',
        makeTaperedTube(crestPts, [0.012 * S, 0.020 * S, 0.025 * S, 0.026 * S, 0.024 * S, 0.020 * S, 0.016 * S, 0.010 * S], lodSeg(18, 10), 8, {
            profile: 'd_trim',
            aspect: 1.55,
            normalHint: [0, 1, 0]
        }),
        matBrass
    ));
    shellGroup.add(crestMesh);

    const browPts = [];
    for (let i = 0; i <= 8; i++) {
        const az = -62 + (124 * i) / 8;
        const el = 30 - Math.abs(az) * 0.08;
        browPts.push(evalShellPt(az, el, 0.010 * S));
    }
    const browBandMesh = markNamedPart(makeMesh(
        'helmet_brow_band',
        makeTaperedTube(browPts, 0.013 * S, lodSeg(16, 10), 8, { profile: 'strap', aspect: 1.65, normalHint: [0, 1, 0] }),
        matBrass
    ));
    shellGroup.add(browBandMesh);

    const browKeystonePos = evalShellPt(0, 32, 0.018 * S);
    const browKeystone = makeMesh('helmet_brow_keystone', makeRoundedBox(0.056 * S, 0.064 * S, 0.024 * S, 0.008 * S, 2, 2.4), matBrass);
    browKeystone.position.set(browKeystonePos[0], browKeystonePos[1], browKeystonePos[2]);
    browKeystone.rotation.x = -0.22;
    shellGroup.add(browKeystone);

    const browGem = markNamedPart(makeMesh('helmet_brow_gem', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matCore, false));
    browGem.position.set(browKeystonePos[0], browKeystonePos[1] + 0.002 * S, browKeystonePos[2] + 0.014 * S);
    browGem.scale.set(0.85, 1.25, 0.65);
    shellGroup.add(browGem);

    const lameElevs = [-20, -34];
    for (let li = 0; li < lameElevs.length; li++) {
        const el = lameElevs[li];
        const lPts = [];
        for (let i = 0; i <= 8; i++) {
            const az = 114 + (132 * i) / 8;
            lPts.push(evalShellPt(az, el, (0.012 + li * 0.010) * S));
        }
        const lameMesh = markNamedPart(makeMesh(
            `helmet_nape_lame_${li + 1}`,
            makeTaperedTube(lPts, (0.016 - li * 0.002) * S, lodSeg(16, 10), 8, { profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] }),
            li === 0 ? matDark : matBrass
        ));
        shellGroup.add(lameMesh);
    }

    const napeShieldPos = evalShellPt(180, -8, 0.018 * S);
    const napeShield = markNamedPart(makeMesh('helmet_nape_shield', makeRoundedBox(0.095 * S, 0.095 * S, 0.022 * S, 0.010 * S, 2, 2.4), matBrass));
    napeShield.position.set(napeShieldPos[0], napeShieldPos[1], napeShieldPos[2]);
    shellGroup.add(napeShield);
    mountSurfaceDecal('helmet_nape_heraldry', napeShield, matSealDecal, [0.072 * S, 0.072 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: shellGroup
    });

    const napeStrapPos = evalShellPt(180, -38, 0.018 * S);
    const napeStrap = makeMesh('helmet_nape_strap', makeRoundedBox(0.11 * S, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.4), matLeather);
    napeStrap.position.set(napeStrapPos[0], napeStrapPos[1], napeStrapPos[2]);
    const napeBuckle = makeMesh('helmet_nape_buckle', makeRoundedBox(0.032 * S, 0.034 * S, 0.022 * S, 0.006 * S, 2, 2.4), matBrass);
    napeBuckle.position.set(napeStrapPos[0] + 0.018 * S, napeStrapPos[1], napeStrapPos[2] - 0.004 * S);
    shellGroup.add(napeStrap, napeBuckle);

    const rivetAngles = [
        [-48, 30], [-24, 31], [24, 31], [48, 30],
        [135, -20], [180, -20], [225, -20],
        [145, -34], [215, -34]
    ];
    for (let i = 0; i < rivetAngles.length; i++) {
        const [az, el] = rivetAngles[i];
        const rp = evalShellPt(az, el, 0.018 * S);
        const rv = makeMesh(`helmet_rivet_${i + 1}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matBrass);
        rv.position.set(rp[0], rp[1], rp[2]);
        shellGroup.add(rv);
    }

    const trunnionY = L.headCenterY + L.visorRelY;
    const trunnionZ = L.visorRelZ;
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bossGeo = makeLatheProfile([
            [0, -0.016 * S],
            [L.rTrunnion * 1.15, -0.016 * S],
            [L.rTrunnion, 0.008 * S],
            [L.rTrunnion * 0.65, 0.018 * S],
            [0, 0.020 * S]
        ], lodSeg(14, 10));
        const boss = markNamedPart(makeMesh(`helmet_trunnion_boss_${tag}`, bossGeo, matBrass));
        boss.position.set(sgn * L.trunnionX, trunnionY, trunnionZ);
        boss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        shellGroup.add(boss);

        const cap = makeMesh(`helmet_trunnion_bolt_${tag}`, new THREE.CylinderGeometry(0.012 * S, 0.013 * S, 0.012 * S, 6), matDark);
        cap.position.set(sgn * (L.trunnionX + 0.020 * S), trunnionY, trunnionZ);
        cap.rotation.z = Math.PI * 0.5;
        shellGroup.add(cap);

        if (idx === 1) {
            const sealWax = makeMesh('helmet_favor_seal_l', new THREE.CylinderGeometry(0.018 * S, 0.019 * S, 0.010 * S, 10), matCloth);
            sealWax.position.set(L.trunnionX + 0.010 * S, trunnionY - 0.044 * S, trunnionZ - 0.016 * S);
            sealWax.rotation.z = Math.PI * 0.5;
            shellGroup.add(sealWax);

            const ribbonA = makeMesh('helmet_favor_ribbon_a', makeTaperedTube([
                [L.trunnionX + 0.010 * S, trunnionY - 0.046 * S, trunnionZ - 0.018 * S],
                [L.trunnionX + 0.022 * S, trunnionY - 0.115 * S, trunnionZ - 0.045 * S],
                [L.trunnionX + 0.014 * S, trunnionY - 0.185 * S, trunnionZ - 0.072 * S]
            ], [0.013 * S, 0.016 * S, 0.011 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [1, 0, 0] }), matCloth);
            const ribbonB = makeMesh('helmet_favor_ribbon_b', makeTaperedTube([
                [L.trunnionX + 0.008 * S, trunnionY - 0.048 * S, trunnionZ - 0.024 * S],
                [L.trunnionX + 0.014 * S, trunnionY - 0.108 * S, trunnionZ - 0.068 * S],
                [L.trunnionX + 0.004 * S, trunnionY - 0.162 * S, trunnionZ - 0.095 * S]
            ], [0.010 * S, 0.013 * S, 0.009 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [1, 0, 0] }), matBrass);
            shellGroup.add(ribbonA, ribbonB);
        }
    }

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, trunnionY, trunnionZ], {
        role: 'visor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-L.visorOpenRad, 0, 0] });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.016 * S,
        domeBulge: 0.036 * S,
        keelRidge: 0.028 * S,
        browStep: 0.014 * S,
        noseNotch: 0.010 * S,
        pivotOrigin: [0, L.visorRelY, L.visorRelZ]
    });
    const visorMesh = markNamedPart(makeMesh('visor_main_plate', visorGeo, matSteel));
    visorOffset.add(visorMesh);

    const visorFrontZ = L.innerRz * L.helmExpand + 0.046 * S - L.visorRelZ;
    const keelPts = [
        [0, 0.088 * S, visorFrontZ - 0.012 * S],
        [0, 0.015 * S, visorFrontZ + 0.022 * S],
        [0, -0.062 * S, visorFrontZ + 0.024 * S],
        [0, -0.125 * S, visorFrontZ - 0.004 * S]
    ];
    const visorKeel = markNamedPart(makeMesh(
        'visor_keel_trim',
        makeTaperedTube(keelPts, [0.010 * S, 0.015 * S, 0.014 * S, 0.009 * S], 12, 8, { profile: 'd_trim', aspect: 1.4, normalHint: [0, 0, 1] }),
        matBrass
    ));
    visorOffset.add(visorKeel);

    const slitPts = [
        [-0.125 * S * fitClearance, 0.022 * S, visorFrontZ - 0.056 * S],
        [-0.065 * S * fitClearance, 0.018 * S, visorFrontZ - 0.008 * S],
        [0, 0.014 * S, visorFrontZ + 0.016 * S],
        [0.065 * S * fitClearance, 0.018 * S, visorFrontZ - 0.008 * S],
        [0.125 * S * fitClearance, 0.022 * S, visorFrontZ - 0.056 * S]
    ];
    const visorSlitFrame = markNamedPart(makeMesh(
        'visor_ocular_slit_frame',
        makeTaperedTube(slitPts, 0.014 * S, 14, 8, { profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0] }),
        matDark
    ));
    const visorSlitGlow = makeMesh(
        'visor_ocular_rune_glow',
        makeTaperedTube(slitPts, 0.0065 * S, 14, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }),
        matCore,
        false
    );
    visorSlitGlow.position.set(0, 0, 0.004 * S);
    visorOffset.add(visorSlitFrame, visorSlitGlow);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armEnd = [sgn * (L.innerRx * L.helmExpand * 0.86), -0.015 * S, visorFrontZ - 0.095 * S];
        const hingeArm = makeStrutBetween(`visor_hinge_arm_${tag}`, [sgn * L.trunnionX, 0, 0], armEnd, [0.014 * S, 0.012 * S], matBrass, {
            embed: 0.014 * S,
            radialSeg: 8,
            parent: visorOffset
        });
        hingeArm.scale.set(0.65, 1.0, 1.0);

        for (let vi = 0; vi < 3; vi++) {
            const vy = -0.036 * S - vi * 0.026 * S;
            const vx = sgn * (0.052 + vi * 0.016) * S * fitClearance;
            const vz = visorFrontZ - (0.004 + vi * 0.018) * S;
            const vent = makeMesh(`visor_breath_vent_${tag}_${vi + 1}`, makeRoundedBox(0.034 * S, 0.009 * S, 0.014 * S, 0.003 * S, 2, 2.2), matDark);
            vent.position.set(vx, vy, vz);
            vent.rotation.y = sgn * 0.58;
            vent.rotation.z = sgn * -0.14;
            visorOffset.add(vent);
        }
    }

    const liftPegGeo = makeLatheProfile([
        [0, 0],
        [0.011 * S, 0],
        [0.009 * S, 0.024 * S],
        [0.015 * S, 0.032 * S],
        [0.012 * S, 0.040 * S],
        [0, 0.042 * S]
    ], 10);
    const liftPeg = markNamedPart(makeMesh('visor_thumb_lift_peg_r', liftPegGeo, matBrass));
    liftPeg.position.set(-L.innerRx * L.helmExpand * 0.84, -0.048 * S, visorFrontZ - 0.092 * S);
    liftPeg.rotation.z = Math.PI * 0.5;
    visorOffset.add(liftPeg);

    if (hasPlume) {
        const cupGeo = makeLatheProfile([
            [0, -0.015 * S],
            [0.028 * S, -0.015 * S],
            [0.022 * S, 0.018 * S],
            [0.034 * S, 0.048 * S],
            [0.028 * S, 0.056 * S],
            [0, 0.056 * S]
        ], lodSeg(14, 10));
        const plumeCup = markNamedPart(makeMesh('helmet_plume_socket_cup', cupGeo, matBrass));
        plumeCup.position.set(0, L.plumeRootY - 0.018 * S, L.plumeRootZ);
        plumeCup.rotation.x = -0.18;
        shellGroup.add(plumeCup);

        const plumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.plumeRootY + 0.028 * S, L.plumeRootZ - 0.008 * S], {
            role: 'plume_sway',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-20, 28], z: [-24, 24] }
        }));

        const plumePts = [
            [0, -0.012 * S, 0],
            [0, 0.085 * S, -0.045 * S],
            [0, 0.125 * S, -0.145 * S],
            [0, 0.068 * S, -0.255 * S],
            [0, -0.055 * S, -0.320 * S],
            [0, -0.185 * S, -0.345 * S]
        ];
        const plumeRadii = [0.022 * S, 0.046 * S, 0.056 * S, 0.048 * S, 0.032 * S, 0.010 * S];
        const plumeRig = makeSkinnedTube('knight_crest_plume', plumePts, plumeRadii, matCloth, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: plumePivot,
            pinRoot: true,
            profile: 'ribbon',
            aspect: 1.45,
            normalHint: [0, 1, 0],
            tubularSeg: lodSeg(20, 12),
            radialSeg: lodSeg(10, 6)
        });
        for (const b of plumeRig.bones) {
            registerJoint(b, {
                role: 'plume_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-18, 24], z: [-22, 22] }
            });
        }
    }

    if (hasCrownFins) {
        const wingPts2D = [
            [0.02 * S, -0.02 * S],
            [-0.08 * S, 0.01 * S],
            [-0.17 * S, 0.09 * S],
            [-0.19 * S, 0.16 * S],
            [-0.12 * S, 0.15 * S],
            [-0.14 * S, 0.21 * S],
            [-0.06 * S, 0.16 * S],
            [-0.01 * S, 0.07 * S],
            [0.03 * S, 0.02 * S]
        ];
        const wingGeo = makeBeveledExtrude(wingPts2D, 0.014 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fin = markNamedPart(makeMesh(`helmet_wing_fin_${tag}`, wingGeo, matBrass));
            fin.position.set(sgn * (L.trunnionX + 0.004 * S), trunnionY + 0.012 * S, trunnionZ - 0.008 * S);
            fin.rotation.y = sgn * -0.22;
            fin.rotation.z = sgn * 0.18;
            shellGroup.add(fin);
        }

        const spikeSpecs = [
            { name: 'helmet_crown_spike_c', az: 0, el: 40, h: 0.068 * S, r: 0.016 * S },
            { name: 'helmet_crown_spike_l', az: 30, el: 37, h: 0.052 * S, r: 0.013 * S },
            { name: 'helmet_crown_spike_r', az: -30, el: 37, h: 0.052 * S, r: 0.013 * S }
        ];
        for (const sp of spikeSpecs) {
            const p = evalShellPt(sp.az, sp.el, 0.010 * S);
            const spGeo = makeLatheProfile([
                [0, -0.010 * S],
                [sp.r, -0.010 * S],
                [sp.r * 0.72, sp.h * 0.45],
                [0.003 * S, sp.h],
                [0, sp.h]
            ], 8);
            const spMesh = makeMesh(sp.name, spGeo, matBrass);
            spMesh.position.set(p[0], p[1], p[2]);
            spMesh.rotation.x = 0.24;
            spMesh.rotation.z = -(sp.az * Math.PI / 180) * 0.35;
            shellGroup.add(spMesh);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });
    addSocket('crest_mount', animGroup, [0, L.plumeRootY + 0.02 * S, L.plumeRootZ], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addCollider({
        name: 'col_helmet_dome',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, -0.01 * S],
        radius: L.innerRx * L.helmExpand * 1.08,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helmet_visor',
        type: 'box',
        parentNode: visorPivot,
        center: [0, -0.02 * S, visorFrontZ - 0.04 * S],
        halfExtents: [L.innerRx * L.helmExpand * 0.88, 0.11 * S, 0.08 * S],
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