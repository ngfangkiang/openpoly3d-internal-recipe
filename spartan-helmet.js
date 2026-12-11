// Asset: spartan_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (helmet) | Rig: handheld_showcase + skinned horsehair crest
// Host-envelope-aware Corinthian bronze helm with sculpted nasal/cheek guards, laurel & plume

export const meta = {
    id: 'spartan_helmet',
    name: 'Spartan Corinthian Helmet',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.30,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'plumed_crest'],
    sceneTags: ['helmet', 'spartan', 'corinthian', 'greek', 'armor', 'wearable'],
    region: ['greco_roman'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'spartan_bronze',
            options: ['spartan_bronze', 'hoplite_iron', 'olympian_gold']
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.9,
            max: 1.15,
            step: 0.05
        },
        hasCrest: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasLaurel: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        foldAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.25
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Leonidas Bronze Hero',
            values: {
                colorway: 'spartan_bronze',
                fitClearance: 1.0,
                hasCrest: true,
                hasLaurel: true,
                foldAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Uncrested Hoplite Iron',
            values: {
                colorway: 'hoplite_iron',
                fitClearance: 0.9,
                hasCrest: false,
                hasLaurel: false,
                foldAmount: 0.0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Olympian Strategos Gold',
            values: {
                colorway: 'olympian_gold',
                fitClearance: 1.1,
                hasCrest: true,
                hasLaurel: true,
                foldAmount: 0.25,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Ember Charge',
            values: {
                colorway: 'spartan_bronze',
                fitClearance: 1.05,
                hasCrest: true,
                hasLaurel: true,
                foldAmount: 0.75,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Phalanx Veteran',
            values: {
                colorway: 'hoplite_iron',
                fitClearance: 1.0,
                hasCrest: true,
                hasLaurel: false,
                foldAmount: 0.5,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'spartan_hoplite_warrior',
        'spartan_round_shield',
        'spartan_dory_spear',
        'spartan_crimson_cape'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeHelmetShell, evalVinylHeadPoint, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spartan_bronze', 'hoplite_iron', 'olympian_gold'], 'spartan_bronze');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const hasCrest = options.hasCrest !== undefined ? Boolean(options.hasCrest) : true;
    const hasLaurel = options.hasLaurel !== undefined ? Boolean(options.hasLaurel) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hasCrest, hasLaurel, foldAmount, nightMode, scale: S });

    const PALETTES = {
        spartan_bronze: {
            bronze: '#C48A3D',
            trim: '#E0B562',
            darkMetal: '#4A3A2C',
            plume: '#B82534',
            plumeAccent: '#E2C285',
            leather: '#5A3A22',
            emissive: '#FF9E2C'
        },
        hoplite_iron: {
            bronze: '#6D7682',
            trim: '#B8C4D0',
            darkMetal: '#323840',
            plume: '#2F6FD6',
            plumeAccent: '#EEF5FB',
            leather: '#48352A',
            emissive: '#00E5FF'
        },
        olympian_gold: {
            bronze: '#D9A944',
            trim: '#F3D27A',
            darkMetal: '#54422B',
            plume: '#9E1F36',
            plumeAccent: '#FFF6E5',
            leather: '#6B4226',
            emissive: '#FF5A36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spartan_bronze;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'paladin_knight'
    });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const shellExpand = Math.max(1.09, 1.11 * fitClearance);
    const L = strictLayout({
        S,
        headH,
        headCenterY: -headH * 0.48,
        shellExpand,
        wallThick: 0.020 * S,
        innerRx: Math.max(headH * 0.43, (clr.innerRx || headH * 0.44)),
        rBoss: 0.026 * S,
        rRivet: 0.008 * S,
        rGem: 0.015 * S,
        crestRise: 0.145 * S,
        plumeSweepRad: foldAmount * 0.42
    });

    const matBronze = makeMat('mat_spartan_bronze', 'primary_surface', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matTrim = makeMat('mat_spartan_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoMode: 'warm'
    });
    const matDarkMetal = makeMat('mat_spartan_dark_metal', 'metal_hardware', {
        color: pal.darkMetal,
        roughness: 0.44,
        metalness: 0.50,
        hdrMetalness: 0.80
    });
    const matPlume = makeMat('mat_spartan_plume', 'cloth_accent', {
        color: pal.plume,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matPlumeTip = makeMat('mat_spartan_plume_tip', 'cloth_accent', {
        color: pal.plumeAccent,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_spartan_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matEmissive = makeMat('mat_spartan_ember', 'emissive_core', {
        color: pal.emissive,
        roughness: 0.12,
        metalness: 0.14,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 1.5 : 0.18,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const decalLambda = makeCanvasDecal('mat_decal_lambda', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#3A281A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E0B562';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#B82534';
        ctx.lineWidth = w * 0.075;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.42, cy + rad * 0.44);
        ctx.lineTo(cx, cy - rad * 0.48);
        ctx.lineTo(cx + rad * 0.42, cy + rad * 0.44);
        ctx.stroke();
        ctx.strokeStyle = '#F3D27A';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.50, cy + rad * 0.44);
        ctx.lineTo(cx - rad * 0.30, cy + rad * 0.44);
        ctx.moveTo(cx + rad * 0.30, cy + rad * 0.44);
        ctx.lineTo(cx + rad * 0.50, cy + rad * 0.44);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.38,
        metalness: 0.25,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 0.35,
        nightUseAccent: true
    });

    const decalMeander = makeCanvasDecal('mat_decal_meander', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2B1E';
        ctx.fillRect(0, h * 0.14, w, h * 0.72);
        ctx.strokeStyle = '#E0B562';
        ctx.lineWidth = h * 0.10;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.18);
        ctx.lineTo(w, h * 0.18);
        ctx.moveTo(0, h * 0.82);
        ctx.lineTo(w, h * 0.82);
        ctx.stroke();
        ctx.lineWidth = h * 0.08;
        const step = w / 6;
        for (let i = 0; i < 6; i++) {
            const x0 = i * step + step * 0.14;
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.68);
            ctx.lineTo(x0, h * 0.32);
            ctx.lineTo(x0 + step * 0.68, h * 0.32);
            ctx.lineTo(x0 + step * 0.68, h * 0.58);
            ctx.lineTo(x0 + step * 0.32, h * 0.58);
            ctx.lineTo(x0 + step * 0.32, h * 0.46);
            ctx.stroke();
        }
    }, {
        width: 256,
        height: 96,
        roughness: 0.34,
        metalness: 0.32
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spartan_bronze;
        if (matByName.mat_spartan_bronze) matByName.mat_spartan_bronze.color.set(p.bronze);
        if (matByName.mat_spartan_trim) matByName.mat_spartan_trim.color.set(p.trim);
        if (matByName.mat_spartan_dark_metal) matByName.mat_spartan_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_spartan_plume) matByName.mat_spartan_plume.color.set(p.plume);
        if (matByName.mat_spartan_plume_tip) matByName.mat_spartan_plume_tip.color.set(p.plumeAccent);
        if (matByName.mat_spartan_leather) matByName.mat_spartan_leather.color.set(p.leather);
        if (matByName.mat_spartan_ember) {
            matByName.mat_spartan_ember.color.set(p.emissive);
            setDayEmissive(matByName.mat_spartan_ember, p.emissive, 0.18);
            setNightEmissive(matByName.mat_spartan_ember, p.emissive, 1.5);
        }
        if (matByName.mat_decal_lambda) {
            setNightEmissive(matByName.mat_decal_lambda, p.emissive, 0.35);
        }
    });

    const helmCore = makeGroup('helmet_core');
    helmCore.position.set(0, L.headCenterY, 0);
    animGroup.add(helmCore);

    const helmCfg = {
        style: 'combat_helm',
        expand: L.shellExpand,
        crownExpand: L.shellExpand + 0.05,
        sideExpand: L.shellExpand + 0.02,
        backExpand: L.shellExpand + 0.04,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 48,
        faceTopElevDeg: 20,
        faceBotElevDeg: -42,
        aperturePower: 2.4,
        chinGuard: false,
        browPeak: 0.026 * S,
        browOverhang: 0.028 * S,
        cheekDropDeg: 38,
        napeDropDeg: 30,
        napeFlare: 0.036 * S,
        crownRidge: 0.022 * S,
        rimBevel: 0.008 * S,
        segA: lodSeg(32, 20),
        segR: lodSeg(20, 14)
    };

    const shellMesh = markNamedPart(makeMesh('helmet_bronze_dome', makeHelmetShell(L.headH, helmCfg), matBronze));
    helmCore.add(shellMesh);

    const innerLinerCfg = {
        style: 'dome_helm',
        expand: L.shellExpand - 0.025,
        crownExpand: L.shellExpand + 0.015,
        sideExpand: L.shellExpand - 0.02,
        backExpand: L.shellExpand - 0.015,
        wallThick: 0.010 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 28,
        faceBotElevDeg: -10,
        chinGuard: false,
        segA: lodSeg(20, 14),
        segR: lodSeg(12, 8)
    };
    const innerLiner = makeMesh('helmet_leather_liner', makeHelmetShell(L.headH, innerLinerCfg), matLeather);
    helmCore.add(innerLiner);

    const surfOffset = (L.shellExpand - 1.0) * L.headH * 0.48 + L.wallThick * 0.55;

    const browPts = [];
    for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        const az = -50 + u * 100;
        const arch = Math.cos(((u - 0.5) * 2) * Math.PI * 0.5);
        const el = 19 + arch * 11;
        browPts.push(evalVinylHeadPoint(L.headH, az, el, surfOffset + 0.008 * S));
    }
    const browArch = markNamedPart(makeMesh(
        'corinthian_brow_arch',
        makeTaperedTube(browPts, [0.010 * S, 0.016 * S, 0.020 * S, 0.016 * S, 0.010 * S], lodSeg(18, 12), 8, {
            profile: 'd_trim',
            aspect: 1.25,
            normalHint: [0, 0, 1]
        }),
        matTrim
    ));
    helmCore.add(browArch);

    const browBandHost = makeMesh(
        'brow_meander_plate',
        makeRoundedBox(0.115 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matBronze
    );
    const browCenterPt = evalVinylHeadPoint(L.headH, 0, 32, surfOffset + 0.004 * S);
    browBandHost.position.set(browCenterPt[0], browCenterPt[1], browCenterPt[2]);
    browBandHost.rotation.x = -0.28;
    helmCore.add(browBandHost);
    mountSurfaceDecal('decal_brow_meander', browBandHost, decalMeander, [0.10 * S, 0.028 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const nasalTop = evalVinylHeadPoint(L.headH, 0, 26, surfOffset + 0.010 * S);
    const nasalMid = evalVinylHeadPoint(L.headH, 0, 4, surfOffset + 0.020 * S);
    const nasalTip = evalVinylHeadPoint(L.headH, 0, -20, surfOffset + 0.016 * S);
    const nasalGuard = markNamedPart(makeMesh(
        'corinthian_nasal_guard',
        makeTaperedTube([nasalTop, nasalMid, nasalTip], [0.024 * S, 0.016 * S, 0.011 * S], 10, 8, {
            profile: 'd_trim',
            aspect: 0.65,
            normalHint: [0, 0, 1]
        }),
        matTrim
    ));
    helmCore.add(nasalGuard);

    const nasalSpine = makeMesh(
        'nasal_ridge_trim',
        makeTaperedTube(
            [
                [nasalTop[0], nasalTop[1], nasalTop[2] + 0.007 * S],
                [nasalMid[0], nasalMid[1], nasalMid[2] + 0.009 * S],
                [nasalTip[0], nasalTip[1] + 0.005 * S, nasalTip[2] + 0.006 * S]
            ],
            [0.007 * S, 0.006 * S, 0.004 * S],
            8,
            6
        ),
        matDarkMetal
    );
    helmCore.add(nasalSpine);

    const browGemSocket = makeMesh(
        'brow_gem_bezel',
        makeLatheProfile([
            [0, 0],
            [L.rGem * 1.45, 0],
            [L.rGem * 1.35, 0.010 * S],
            [L.rGem * 0.92, 0.013 * S],
            [0, 0.013 * S]
        ], 12),
        matTrim
    );
    browGemSocket.position.set(nasalTop[0], nasalTop[1] + 0.006 * S, nasalTop[2] + 0.002 * S);
    browGemSocket.rotation.x = Math.PI * 0.42;
    helmCore.add(browGemSocket);

    const browGem = markNamedPart(makeMesh(
        'brow_ember_gem',
        makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)),
        matEmissive,
        false
    ));
    browGem.position.set(nasalTop[0], nasalTop[1] + 0.006 * S, nasalTop[2] + 0.015 * S);
    browGem.scale.set(0.82, 1.15, 0.58);
    helmCore.add(browGem);

    const cheekPts2D = [
        [-0.044 * S, 0.072 * S],
        [0.036 * S, 0.056 * S],
        [0.052 * S, -0.012 * S],
        [0.038 * S, -0.076 * S],
        [-0.010 * S, -0.088 * S],
        [-0.046 * S, -0.042 * S]
    ];
    const cheekGeoBase = makeBeveledExtrude(cheekPts2D, 0.016 * S, 0.005 * S, {
        axis: 'z',
        cornerRadius: 0.012 * S,
        cornerSegments: 3,
        bevelSegments: 2
    });
    const bossGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rBoss, -0.004 * S],
        [L.rBoss * 0.92, 0.008 * S],
        [L.rBoss * 0.55, 0.016 * S],
        [0, 0.019 * S]
    ], 14);
    const rivetGeo = makeLatheProfile([
        [0, -0.003 * S],
        [L.rRivet, -0.002 * S],
        [L.rRivet * 0.78, 0.005 * S],
        [0, 0.007 * S]
    ], 8);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const cheekPos = evalVinylHeadPoint(L.headH, sgn * 50, -24, surfOffset + 0.006 * S);
        const cheekPlate = markNamedPart(makeMesh(`cheek_guard_${tag}`, cheekGeoBase, matBronze));
        cheekPlate.position.set(cheekPos[0], cheekPos[1], cheekPos[2]);
        cheekPlate.rotation.set(0.14, sgn * 0.78, sgn * -0.10);
        helmCore.add(cheekPlate);

        const cheekRimPts = [];
        for (let k = 0; k <= 5; k++) {
            const frac = k / 5;
            const az = sgn * (48 - frac * 22);
            const el = 16 - frac * 54;
            cheekRimPts.push(evalVinylHeadPoint(L.headH, az, el, surfOffset + 0.014 * S));
        }
        const cheekRim = makeMesh(
            `cheek_trim_${tag}`,
            makeTaperedTube(cheekRimPts, [0.009 * S, 0.008 * S, 0.007 * S], 10, 6),
            matTrim
        );
        helmCore.add(cheekRim);

        const bossPos = evalVinylHeadPoint(L.headH, sgn * 72, 10, surfOffset + 0.002 * S);
        const templeBoss = markNamedPart(makeMesh(`temple_boss_${tag}`, bossGeo, matTrim));
        templeBoss.position.set(bossPos[0], bossPos[1], bossPos[2]);
        templeBoss.rotation.z = sgn * -Math.PI * 0.48;
        helmCore.add(templeBoss);

        const templePip = makeMesh(
            `temple_ember_pip_${tag}`,
            makeFaceted(new THREE.OctahedronGeometry(0.007 * S, 0)),
            matEmissive,
            false
        );
        templePip.position.set(bossPos[0] + sgn * 0.017 * S, bossPos[1], bossPos[2]);
        helmCore.add(templePip);

        for (let rIdx = 0; rIdx < 3; rIdx++) {
            const rvPos = evalVinylHeadPoint(L.headH, sgn * (86 + rIdx * 22), -14 - rIdx * 4, surfOffset + 0.003 * S);
            const rivet = makeMesh(`rim_rivet_${tag}_${rIdx + 1}`, rivetGeo, matDarkMetal);
            rivet.position.set(rvPos[0], rvPos[1], rvPos[2]);
            rivet.rotation.set(-0.2, 0, sgn * -Math.PI * 0.46);
            helmCore.add(rivet);
        }
    }

    const napeRimPts = [];
    for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        const az = 126 + u * 108;
        const el = -24 - Math.sin(u * Math.PI) * 8;
        napeRimPts.push(evalVinylHeadPoint(L.headH, az, el, surfOffset + 0.016 * S));
    }
    const napeLip = markNamedPart(makeMesh(
        'nape_guard_lip',
        makeTaperedTube(napeRimPts, [0.008 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.008 * S], 14, 8),
        matTrim
    ));
    helmCore.add(napeLip);

    const napeMedallion = markNamedPart(makeMesh(
        'nape_lambda_medallion',
        makeLatheProfile([
            [0, -0.008 * S],
            [0.044 * S, -0.008 * S],
            [0.046 * S, 0.008 * S],
            [0.038 * S, 0.012 * S],
            [0, 0.012 * S]
        ], 18),
        matDarkMetal
    ));
    const napeBackPt = evalVinylHeadPoint(L.headH, 180, -8, surfOffset + 0.006 * S);
    napeMedallion.position.set(napeBackPt[0], napeBackPt[1], napeBackPt[2]);
    napeMedallion.rotation.x = -Math.PI * 0.56;
    helmCore.add(napeMedallion);
    mountSurfaceDecal('decal_nape_lambda', napeMedallion, decalLambda, [0.068 * S, 0.068 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const chinStrapL = makeMesh(
        'chin_strap_loop_l',
        makeRoundedBox(0.012 * S, 0.034 * S, 0.020 * S, 0.004 * S, 2, 2.4),
        matLeather
    );
    const strapPosL = evalVinylHeadPoint(L.headH, 58, -42, surfOffset - 0.010 * S);
    chinStrapL.position.set(strapPosL[0], strapPosL[1], strapPosL[2]);
    chinStrapL.rotation.set(0.18, 0.5, -0.2);
    const chinStrapR = makeMesh(
        'chin_strap_loop_r',
        makeRoundedBox(0.012 * S, 0.034 * S, 0.020 * S, 0.004 * S, 2, 2.4),
        matLeather
    );
    const strapPosR = evalVinylHeadPoint(L.headH, -58, -42, surfOffset - 0.010 * S);
    chinStrapR.position.set(strapPosR[0], strapPosR[1], strapPosR[2]);
    chinStrapR.rotation.set(0.18, -0.5, 0.2);
    helmCore.add(chinStrapL, chinStrapR);

    if (hasLaurel) {
        const leafPts = [
            [0, -0.016 * S],
            [0.009 * S, -0.004 * S],
            [0.007 * S, 0.012 * S],
            [0, 0.022 * S],
            [-0.007 * S, 0.012 * S],
            [-0.009 * S, -0.004 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.006 * S, 0.002 * S, {
            axis: 'z',
            cornerRadius: 0.003 * S,
            bevelSegments: 2
        });
        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const stemPts = [];
            for (let k = 0; k <= 4; k++) {
                const az = sgn * (28 + k * 20);
                const el = 30 - k * 5;
                stemPts.push(evalVinylHeadPoint(L.headH, az, el, surfOffset + 0.009 * S));
            }
            helmCore.add(makeMesh(`laurel_stem_${tag}`, makeTaperedTube(stemPts, [0.005 * S, 0.004 * S], 10, 6), matTrim));
            for (let k = 0; k < 4; k++) {
                const az = sgn * (36 + k * 18);
                const el = 29 - k * 4.5;
                const pt = evalVinylHeadPoint(L.headH, az, el, surfOffset + 0.012 * S);
                const leaf = makeMesh(`laurel_leaf_${tag}_${k + 1}`, leafGeo, matTrim);
                leaf.position.set(pt[0], pt[1], pt[2]);
                leaf.rotation.set(-0.25, sgn * (0.48 + k * 0.28), sgn * (-0.55 - k * 0.12));
                helmCore.add(leaf);
            }
        }
        const asymClaspPt = evalVinylHeadPoint(L.headH, 32, 34, surfOffset + 0.014 * S);
        const victoryClasp = markNamedPart(makeMesh(
            'victory_laurel_clasp_l',
            makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.006 * S, 2, 2.5),
            matTrim
        ));
        victoryClasp.position.set(asymClaspPt[0], asymClaspPt[1], asymClaspPt[2]);
        victoryClasp.rotation.set(-0.35, 0.45, 0.25);
        helmCore.add(victoryClasp);
    }

    const spinePts = [];
    for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        const el = 46 + u * 44;
        const pt = u <= 0.5
            ? evalVinylHeadPoint(L.headH, 0, 46 + u * 88, surfOffset + 0.010 * S)
            : evalVinylHeadPoint(L.headH, 180, 90 - (u - 0.5) * 116, surfOffset + 0.010 * S);
        spinePts.push(pt);
    }
    const crestSpine = markNamedPart(makeMesh(
        'crest_holder_spine',
        makeTaperedTube(spinePts, [0.012 * S, 0.020 * S, 0.022 * S, 0.018 * S, 0.011 * S], 16, 8, {
            profile: 'd_trim',
            aspect: 1.35,
            normalHint: [0, 1, 0]
        }),
        matTrim
    ));
    helmCore.add(crestSpine);

    let crestColliderNode = null;
    if (hasCrest) {
        const crownAnchor = evalVinylHeadPoint(L.headH, 0, 86, surfOffset + 0.012 * S);
        const crestPedestalPts = [
            [-0.085 * S, 0.0],
            [-0.045 * S, 0.068 * S],
            [0.055 * S, 0.072 * S],
            [0.095 * S, 0.012 * S],
            [0.070 * S, -0.012 * S],
            [-0.070 * S, -0.012 * S]
        ];
        const crestPedestal = markNamedPart(makeMesh(
            'crest_pedestal_bracket',
            makeBeveledExtrude(crestPedestalPts, 0.028 * S, 0.005 * S, {
                axis: 'x',
                cornerRadius: 0.008 * S,
                bevelSegments: 2
            }),
            matBronze
        ));
        crestPedestal.position.set(0, crownAnchor[1] + 0.004 * S, crownAnchor[2] - 0.010 * S);
        helmCore.add(crestPedestal);

        const crestPivot = markNamedPart(makeBonePivot(
            'crest_plume_pivot',
            animGroup,
            [0, L.headCenterY + crownAnchor[1] + 0.056 * S, crownAnchor[2] - 0.010 * S],
            {
                role: 'crest_plume',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-20, 28], z: [-22, 22] },
                idleMotion: { swayAmpDeg: 4, swayHz: 1.1 }
            }
        ));
        const plumeOffset = makeBoneOffset(
            crestPivot,
            'crest_plume_offset',
            [L.plumeSweepRad, 0, 0],
            [0, 0, 0],
            { isPreview: true }
        );

        const plumeCurve = [
            [0, -0.010 * S, 0.135 * S],
            [0, L.crestRise * 0.62, 0.095 * S],
            [0, L.crestRise * 0.96, 0.015 * S],
            [0, L.crestRise * 0.88, -0.095 * S],
            [0, L.crestRise * 0.35, -0.195 * S],
            [0, -0.075 * S, -0.255 * S],
            [0, -0.195 * S, -0.275 * S]
        ];
        const plumeRadii = [
            0.018 * S,
            0.036 * S,
            0.044 * S,
            0.042 * S,
            0.034 * S,
            0.024 * S,
            0.010 * S
        ];
        const plumeRig = makeSkinnedTube('spartan_horsehair_plume', plumeCurve, plumeRadii, matPlume, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: plumeOffset,
            pinRoot: true,
            tubularSeg: lodSeg(24, 16),
            radialSeg: lodSeg(10, 8),
            profile: 'ribbon',
            aspect: 2.65,
            normalHint: [0, 1, 0]
        });
        markNamedPart(plumeRig.mesh);

        const crestCapGeo = makeTaperedTube(
            [
                [0, 0.008 * S, 0.118 * S],
                [0, L.crestRise * 0.72, 0.078 * S],
                [0, L.crestRise * 1.04, 0.005 * S],
                [0, L.crestRise * 0.94, -0.090 * S],
                [0, L.crestRise * 0.42, -0.180 * S]
            ],
            [0.008 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.007 * S],
            16,
            8,
            { profile: 'ribbon', aspect: 1.9, normalHint: [0, 1, 0] }
        );
        const crestTopAccent = makeMesh('plume_crown_stripe', crestCapGeo, matPlumeTip);
        plumeOffset.add(crestTopAccent);

        const tailTassel = makeMesh(
            'plume_tail_clasp',
            makeRoundedBox(0.032 * S, 0.026 * S, 0.030 * S, 0.007 * S, 2, 2.4),
            matTrim
        );
        tailTassel.position.set(0, -0.012 * S, -0.010 * S);
        plumeRig.tipBone.add(tailTassel);

        crestColliderNode = crestPivot;
    } else {
        const crownCapPt = evalVinylHeadPoint(L.headH, 0, 88, surfOffset + 0.014 * S);
        const lowComb = markNamedPart(makeMesh(
            'hoplite_low_comb_cap',
            makeRoundedBox(0.034 * S, 0.028 * S, 0.18 * S, 0.010 * S, 2, 2.5),
            matTrim
        ));
        lowComb.position.set(0, crownCapPt[1] + 0.004 * S, crownCapPt[2] - 0.015 * S);
        helmCore.add(lowComb);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });

    addAutoCollider(helmCore, {
        name: 'col_helmet_dome',
        type: 'box',
        parentNode: animGroup,
        pad: 0.012 * S,
        layer: 'equipment'
    });
    if (crestColliderNode) {
        addAutoCollider(crestColliderNode, {
            name: 'col_helmet_crest',
            type: 'box',
            parentNode: crestColliderNode,
            pad: 0.010 * S,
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