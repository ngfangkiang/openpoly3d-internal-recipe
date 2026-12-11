// Asset: galea_roman_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Imperial Gallic Roman Galea with hinged cheek guards (bucculae), flared neck guard & articulated horsehair crest.
// Rig: hinge_mechanism (earflap_l/r_pivot + optional skinned crest_plume_pivot -> plume_1..3_bone).

export const meta = {
    id: 'galea_roman_helmet',
    name: 'Galea Roman Helmet',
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
    affordances: ['equippable_head', 'articulated_cheek_guards', 'plumed_crest'],
    sceneTags: ['helmet', 'wearable', 'roman', 'galea', 'armor', 'historical'],
    region: ['mediterranean', 'greco_roman'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'imperial_legion',
            options: ['imperial_legion', 'praetorian_gold', 'centurion_bronze']
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.94,
            max: 1.12,
            step: 0.06
        },
        crestStyle: {
            type: 'select',
            group: 'structure',
            default: 'longitudinal',
            options: ['longitudinal', 'transverse', 'none']
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.25
        },
        hasBrowWreath: {
            type: 'boolean',
            group: 'structure',
            default: true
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
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Imperial Legionary',
            values: {
                colorway: 'imperial_legion',
                fitClearance: 1.0,
                crestStyle: 'longitudinal',
                openAmount: 0.0,
                hasBrowWreath: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Campaign Bare Dome',
            values: {
                colorway: 'centurion_bronze',
                fitClearance: 0.94,
                crestStyle: 'none',
                openAmount: 0.0,
                hasBrowWreath: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Praetorian Centurion',
            values: {
                colorway: 'praetorian_gold',
                fitClearance: 1.12,
                crestStyle: 'transverse',
                openAmount: 0.25,
                hasBrowWreath: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Watch Open Guards',
            values: {
                colorway: 'imperial_legion',
                fitClearance: 1.0,
                crestStyle: 'longitudinal',
                openAmount: 0.75,
                hasBrowWreath: true,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Bronze Transverse Crest',
            values: {
                colorway: 'centurion_bronze',
                fitClearance: 1.06,
                crestStyle: 'transverse',
                openAmount: 0.5,
                hasBrowWreath: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'gladius_roman_sword',
        'scutum_roman_shield',
        'lorica_segmentata_armor',
        'pilum_throwing_spear'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeCurvedPatch, makeHelmetShell, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_legion', 'praetorian_gold', 'centurion_bronze'], 'imperial_legion');
    const fitClearance = clamp(options.fitClearance, 0.94, 1.12, 1.0);
    const crestStyle = pick(options.crestStyle, ['longitudinal', 'transverse', 'none'], 'longitudinal');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasBrowWreath = options.hasBrowWreath !== undefined ? Boolean(options.hasBrowWreath) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway,
        fitClearance,
        crestStyle,
        openAmount,
        hasBrowWreath,
        nightMode,
        scale: S
    });

    const PALETTES = {
        imperial_legion: {
            shell: '#AEB8C4',
            trim: '#D4A24C',
            plume: '#C93B4B',
            leather: '#5A3A22',
            gem: '#FF3B5C'
        },
        praetorian_gold: {
            shell: '#D8A94E',
            trim: '#464E59',
            plume: '#F4EBDC',
            leather: '#4B2D1B',
            gem: '#FF9E2C'
        },
        centurion_bronze: {
            shell: '#B6824B',
            trim: '#E0B660',
            plume: '#A82636',
            leather: '#52341F',
            gem: '#FF6B35'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_legion;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags
    });

    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const rInnerX = Math.max(clr.innerRx || 0.195 * S, 0.195 * S * fitClearance);
    const rInnerZ = Math.max(clr.innerRz || 0.205 * S, 0.205 * S * fitClearance);
    const shellExpand = 1.09 * fitClearance;

    const L = strictLayout({
        S,
        headH,
        shellY: -headH * 0.48,
        shellExpand,
        wallThick: 0.014 * S,
        rInnerX,
        rInnerZ,
        rOuterX: rInnerX + 0.018 * S,
        rOuterZ: rInnerZ + 0.018 * S,
        crownTopY: 0.058 * S * fitClearance,
        browY: -0.105 * S,
        browZ: rInnerZ + 0.020 * S,
        hingeX: rInnerX + 0.010 * S,
        hingeY: -0.205 * S,
        hingeZ: 0.028 * S,
        cheekH: 0.155 * S,
        cheekW: 0.118 * S,
        neckGuardY: -0.235 * S,
        neckGuardZ: -(rInnerZ + 0.026 * S),
        crestBaseY: 0.064 * S * fitClearance
    });

    const matShell = makeMat('mat_galea_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_galea_brass', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matPlume = makeMat('mat_galea_plume', 'cloth_accent', {
        color: pal.plume,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_galea_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matGem = makeMat('mat_galea_gem', 'emissive_core', {
        color: pal.gem,
        roughness: 0.12,
        metalness: 0.14,
        emissive: pal.gem,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.gem,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.gem,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_galea_aquila_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#5C1B24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5D47A';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.42);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.08);
        ctx.lineTo(cx + r * 0.34, cy + r * 0.24);
        ctx.lineTo(cx, cy + r * 0.05);
        ctx.lineTo(cx - r * 0.34, cy + r * 0.24);
        ctx.lineTo(cx - r * 0.52, cy - r * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF3D1';
        ctx.font = `bold ${Math.round(w * 0.17)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPQR', cx, cy + r * 0.42, w * 0.62);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.35
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_legion;
        if (matByName.mat_galea_shell) matByName.mat_galea_shell.color.set(p.shell);
        if (matByName.mat_galea_brass) matByName.mat_galea_brass.color.set(p.trim);
        if (matByName.mat_galea_plume) matByName.mat_galea_plume.color.set(p.plume);
        if (matByName.mat_galea_leather) matByName.mat_galea_leather.color.set(p.leather);
        if (matByName.mat_galea_gem) {
            matByName.mat_galea_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_galea_gem, p.gem, 0.18);
            setNightEmissive(matByName.mat_galea_gem, p.gem, 1.35);
        }
    });

    // 1. Primary Watertight Helmet Dome Shell (makeHelmetShell)
    const helmCfg = {
        style: 'open_face',
        expand: L.shellExpand,
        crownExpand: L.shellExpand * 1.03,
        sideExpand: L.shellExpand,
        backExpand: L.shellExpand * 1.02,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 18,
        faceBotElevDeg: -38,
        browPeak: 0.018 * S,
        browOverhang: 0.024 * S,
        napeDropDeg: 26,
        napeFlare: 0.032 * S,
        rimBevel: 0.006 * S,
        segA: 32,
        segR: 18
    };
    const domeGeo = makeHelmetShell(L.headH, helmCfg);
    const domeMesh = markNamedPart(makeMesh('galea_dome_shell', domeGeo, matShell));
    domeMesh.position.set(0, L.shellY, 0);
    animGroup.add(domeMesh);

    // 2. Inner Leather Cushioning Liner Ring
    const linerPts = [];
    for (let i = 0; i <= 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        linerPts.push([
            Math.sin(ang) * (L.rInnerX - 0.004 * S),
            L.browY - 0.018 * S,
            Math.cos(ang) * (L.rInnerZ - 0.004 * S)
        ]);
    }
    const linerMesh = makeMesh(
        'galea_inner_liner',
        makeTaperedTube(linerPts, 0.011 * S, 24, 8, { closed: true }),
        matLeather
    );
    animGroup.add(linerMesh);

    // 3. Projecting Roman Brow Peak & Brass Reinforcement Rim
    const browPts = [];
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const ang = (-0.42 + t * 0.84) * Math.PI;
        const fwdBoost = Math.cos(ang) * 0.044 * S;
        const peakLift = Math.cos(ang) * 0.012 * S;
        browPts.push([
            Math.sin(ang) * (L.rOuterX + 0.008 * S),
            L.browY + peakLift,
            Math.cos(ang) * (L.rOuterZ + 0.004 * S) + fwdBoost
        ]);
    }
    const browPeakMesh = markNamedPart(makeMesh(
        'galea_brow_peak',
        makeTaperedTube(browPts, [0.010 * S, 0.018 * S, 0.010 * S], 22, 10, {
            profile: 'd_trim',
            aspect: 1.55,
            normalHint: [0, 1, 0]
        }),
        matTrim
    ));
    animGroup.add(browPeakMesh);

    // Structural Cross-Band Ribs on Dome (Front-to-Back & Side-to-Side)
    const archBandPts = [];
    for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const el = (-0.18 + t * 1.18) * Math.PI * 0.5;
        const radX = L.rOuterX + 0.011 * S;
        const radY = L.headH * 0.54 * L.shellExpand;
        archBandPts.push([
            Math.cos(el) * radX * (t < 0.5 ? -1 : 1) * 0 + Math.sin((t - 0.5) * Math.PI) * radX,
            L.shellY + Math.cos((t - 0.5) * Math.PI) * radY + 0.012 * S,
            0.004 * S
        ]);
    }
    const crownCrossBand = makeMesh(
        'galea_crown_cross_band',
        makeTaperedTube(archBandPts, 0.0085 * S, 20, 8, { profile: 'd_trim', aspect: 0.75 }),
        matTrim
    );
    animGroup.add(crownCrossBand);

    // Forehead Brass Rivets along Brow Rim
    for (const [idx, deg] of [-58, -32, 0, 32, 58].entries()) {
        const rad = (deg * Math.PI) / 180;
        const rStud = 0.0075 * S;
        const stud = makeMesh(
            `galea_brow_rivet_${idx + 1}`,
            makeLatheProfile([
                [0, 0],
                [rStud, 0],
                [rStud * 0.92, rStud * 0.65],
                [0, rStud * 1.05]
            ], 10),
            matTrim
        );
        stud.position.set(
            Math.sin(rad) * (L.rOuterX + 0.009 * S),
            L.browY + 0.022 * S,
            Math.cos(rad) * (L.rOuterZ + 0.012 * S)
        );
        stud.rotation.set(Math.PI * 0.44, rad, 0);
        animGroup.add(stud);
    }

    // Optional Brow Wreath Filigree, Aquila Medallion & Cabochon Gem
    if (hasBrowWreath) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const eyebrowPts = [
                [sgn * 0.018 * S, L.browY + 0.032 * S, L.rOuterZ + 0.012 * S],
                [sgn * 0.068 * S, L.browY + 0.052 * S, L.rOuterZ + 0.006 * S],
                [sgn * 0.118 * S, L.browY + 0.036 * S, L.rOuterZ - 0.028 * S],
                [sgn * 0.152 * S, L.browY + 0.016 * S, L.rOuterZ - 0.072 * S]
            ];
            const eyebrow = makeMesh(
                `galea_eyebrow_ridge_${side}`,
                makeTaperedTube(eyebrowPts, [0.009 * S, 0.011 * S, 0.008 * S, 0.005 * S], 14, 8),
                matTrim
            );
            animGroup.add(eyebrow);
        }

        const rMedallion = 0.032 * S;
        const browMedallion = markNamedPart(makeMesh(
            'galea_brow_medallion',
            makeLatheProfile([
                [0, 0],
                [rMedallion, 0],
                [rMedallion * 1.04, 0.008 * S],
                [rMedallion * 0.88, 0.015 * S],
                [0, 0.015 * S]
            ], 18),
            matTrim
        ));
        browMedallion.position.set(0, L.browY + 0.048 * S, L.rOuterZ + 0.008 * S);
        browMedallion.rotation.x = Math.PI * 0.42;
        animGroup.add(browMedallion);

        mountSurfaceDecal(
            'galea_aquila_decal',
            browMedallion,
            matCrestDecal,
            [rMedallion * 1.62, rMedallion * 1.62],
            { face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: browMedallion }
        );

        const browGem = makeMesh(
            'galea_brow_gem',
            makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)),
            matGem,
            false
        );
        browGem.position.set(0, L.browY + 0.012 * S, L.rOuterZ + 0.046 * S);
        browGem.scale.set(1.15, 0.85, 0.72);
        animGroup.add(browGem);
    }

    // 4. Ear Cutout Brass Flanges & Temple Bosses
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = (-0.65 + (i / 10) * 1.30) * Math.PI * 0.5;
            earPts.push([
                sgn * (L.rOuterX + 0.014 * S),
                L.hingeY + 0.028 * S + Math.cos(ang) * 0.048 * S,
                -0.022 * S + Math.sin(ang) * 0.056 * S
            ]);
        }
        const earGuard = makeMesh(
            `galea_ear_guard_${side}`,
            makeTaperedTube(earPts, [0.006 * S, 0.010 * S, 0.006 * S], 14, 8, { profile: 'd_trim', aspect: 1.3 }),
            matTrim
        );
        animGroup.add(earGuard);

        const templeBoss = makeMesh(
            `galea_temple_boss_${side}`,
            makeRoundedBox(0.022 * S, 0.028 * S, 0.028 * S, 0.007 * S, 2, 2.4),
            matTrim
        );
        templeBoss.position.set(sgn * (L.rOuterX + 0.008 * S), L.browY + 0.006 * S, 0.075 * S);
        animGroup.add(templeBoss);
    }

    // 5. Iconic Flared Rear Neck Guard (Back 3/4 Hero Silhouette)
    const neckGuard = markNamedPart(makeMesh(
        'galea_neck_guard',
        makeCurvedPatch(0.285 * S * fitClearance, 0.145 * S, 0.014 * S, 1.35, -0.45, { segX: 16, segY: 8, oval: 0.18 }),
        matShell
    ));
    neckGuard.position.set(0, L.neckGuardY - 0.026 * S, L.neckGuardZ - 0.032 * S);
    neckGuard.rotation.set(0.54, Math.PI, 0);
    animGroup.add(neckGuard);

    // Stepped Reinforcing Ribs on Neck Guard
    for (let rIdx = 0; rIdx < 2; rIdx++) {
        const ribPts = [];
        const yOff = L.neckGuardY + 0.018 * S - rIdx * 0.036 * S;
        const zOff = L.neckGuardZ - 0.006 * S - rIdx * 0.032 * S;
        const spanW = (0.128 + rIdx * 0.018) * S * fitClearance;
        for (let i = 0; i <= 10; i++) {
            const u = -1 + (i / 10) * 2;
            ribPts.push([
                u * spanW,
                yOff - Math.abs(u) * 0.012 * S,
                zOff + u * u * 0.034 * S
            ]);
        }
        const neckRib = makeMesh(
            `galea_neck_rib_${rIdx + 1}`,
            makeTaperedTube(ribPts, 0.0085 * S, 16, 8),
            matTrim
        );
        animGroup.add(neckRib);
    }

    // Rear Brass Carrying Handle under Neck Guard
    const handlePts = [
        [-0.044 * S, L.neckGuardY - 0.048 * S, L.neckGuardZ - 0.042 * S],
        [-0.036 * S, L.neckGuardY - 0.078 * S, L.neckGuardZ - 0.068 * S],
        [0, L.neckGuardY - 0.088 * S, L.neckGuardZ - 0.076 * S],
        [0.036 * S, L.neckGuardY - 0.078 * S, L.neckGuardZ - 0.068 * S],
        [0.044 * S, L.neckGuardY - 0.048 * S, L.neckGuardZ - 0.042 * S]
    ];
    const carryHandle = markNamedPart(makeMesh(
        'galea_carry_handle',
        makeTaperedTube(handlePts, 0.0075 * S, 14, 8),
        matTrim
    ));
    animGroup.add(carryHandle);

    // 6. Articulated Hinged Cheek Guards (Bucculae) via earflap_l_pivot / earflap_r_pivot
    const cheekShape = [
        [-0.048 * S, 0.008 * S],
        [0.048 * S, 0.008 * S],
        [0.056 * S, -0.052 * S],
        [0.044 * S, -0.108 * S],
        [0.012 * S, -L.cheekH],
        [-0.036 * S, -L.cheekH * 0.88],
        [-0.054 * S, -0.062 * S]
    ];

    const earflapPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pivotName = `earflap_${side}_pivot`;
        const flapPivot = markNamedPart(mountPivotAtLocal(
            pivotName,
            animGroup,
            [sgn * L.hingeX, L.hingeY, L.hingeZ],
            {
                role: 'cheek_guard_hinge',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-5, 35] } : { z: [-35, 5] },
                defaultOpenRatio: openAmount
            }
        ));
        earflapPivots[side] = flapPivot;

        // Hinge Knuckle Pin bridging Dome Rim & Cheek Guard
        const hingePin = makeMesh(
            `galea_hinge_pin_${side}`,
            makeRoundedBox(0.022 * S, 0.024 * S, 0.058 * S, 0.006 * S, 2, 2.3),
            matTrim
        );
        hingePin.position.set(-sgn * 0.006 * S, 0.004 * S, 0);
        flapPivot.add(hingePin);

        // Sink openAmount preview rotation into makeOffsetGroup (Zeroed Rest Pose)
        const openRad = sgn * openAmount * 0.52;
        const flapOffset = makeOffsetGroup(flapPivot, `earflap_${side}_offset`, {
            rot: [0, 0, openRad],
            pos: [0, 0, 0]
        });

        const cheekPlate = markNamedPart(makeMesh(
            `galea_cheek_plate_${side}`,
            makeBeveledExtrude(cheekShape, 0.013 * S, 0.004 * S, {
                axis: 'x',
                cornerRadius: 0.014 * S,
                bevelSegments: 2
            }),
            matShell
        ));
        cheekPlate.position.set(sgn * 0.004 * S, -0.008 * S, 0.012 * S);
        cheekPlate.rotation.set(0.06, sgn * 0.24, -sgn * 0.16);
        flapOffset.add(cheekPlate);

        const cheekTrim = makeMesh(
            `galea_cheek_trim_${side}`,
            makeBeveledExtrude(cheekShape, 0.008 * S, 0.003 * S, {
                axis: 'x',
                cornerRadius: 0.014 * S,
                bevelSegments: 2
            }),
            matTrim
        );
        cheekTrim.position.set(sgn * 0.011 * S, -0.008 * S, 0.012 * S);
        cheekTrim.rotation.set(0.06, sgn * 0.24, -sgn * 0.16);
        cheekTrim.scale.set(0.86, 0.88, 0.88);
        flapOffset.add(cheekTrim);

        const cheekPad = makeMesh(
            `galea_cheek_pad_${side}`,
            makeRoundedBox(0.010 * S, L.cheekH * 0.72, 0.078 * S, 0.004 * S, 2, 2.2),
            matLeather
        );
        cheekPad.position.set(-sgn * 0.006 * S, -L.cheekH * 0.44, 0.012 * S);
        cheekPad.rotation.set(0.06, sgn * 0.24, -sgn * 0.16);
        flapOffset.add(cheekPad);

        const cheekBoss = makeMesh(
            `galea_cheek_boss_${side}`,
            makeLatheProfile([
                [0, 0],
                [0.015 * S, 0],
                [0.013 * S, 0.009 * S],
                [0, 0.013 * S]
            ], 12),
            matTrim
        );
        cheekBoss.position.set(sgn * 0.016 * S, -L.cheekH * 0.56, 0.026 * S);
        cheekBoss.rotation.z = -sgn * Math.PI * 0.5;
        flapOffset.add(cheekBoss);

        addCollider({
            name: `col_cheek_${side}`,
            type: 'box',
            parentNode: flapPivot,
            center: [sgn * 0.004 * S, -L.cheekH * 0.48, 0.014 * S],
            halfExtents: [0.022 * S, L.cheekH * 0.52, 0.056 * S],
            layer: 'equipment'
        });
    }

    // 7. Crown Finial or Articulated Roman Horsehair Crest (crestStyle)
    if (crestStyle === 'none') {
        const rFinial = 0.024 * S;
        const crownFinial = markNamedPart(makeMesh(
            'galea_crown_finial',
            makeLatheProfile([
                [0, 0],
                [rFinial * 1.15, 0],
                [rFinial * 0.82, 0.014 * S],
                [rFinial * 0.48, 0.026 * S],
                [rFinial * 0.72, 0.044 * S],
                [rFinial * 0.35, 0.062 * S],
                [0, 0.068 * S]
            ], 16),
            matTrim
        ));
        crownFinial.position.set(0, L.crownTopY - 0.012 * S, 0);
        animGroup.add(crownFinial);
    } else {
        const isTransverse = crestStyle === 'transverse';

        // Brass Crest Fork Pedestal embedded into Crown Apex
        const crestPedestal = markNamedPart(makeMesh(
            'galea_crest_pedestal',
            makeLatheProfile([
                [0, 0],
                [0.028 * S, 0],
                [0.018 * S, 0.022 * S],
                [0.014 * S, 0.044 * S],
                [0.024 * S, 0.054 * S],
                [0, 0.054 * S]
            ], 14),
            matTrim
        ));
        crestPedestal.position.set(0, L.crownTopY - 0.014 * S, 0);
        animGroup.add(crestPedestal);

        // Curved Crest Box Holding Horsehair Fan
        const boxPts = [];
        for (let i = 0; i <= 10; i++) {
            const u = -1 + (i / 10) * 2;
            const span = 0.165 * S;
            const archY = L.crestBaseY + 0.036 * S - u * u * 0.068 * S;
            boxPts.push(isTransverse ? [u * span, archY, 0] : [0, archY, u * span]);
        }
        const crestBox = markNamedPart(makeMesh(
            'galea_crest_box',
            makeTaperedTube(boxPts, [0.012 * S, 0.018 * S, 0.012 * S], 18, 10, {
                profile: 'rect',
                aspect: 1.35,
                normalHint: [0, 1, 0]
            }),
            matTrim
        ));
        animGroup.add(crestBox);

        // Tie-down Hooks on Dome Anchoring Crest Box
        for (const endSgn of [-1, 1]) {
            const hook = makeMesh(
                `galea_crest_hook_${endSgn > 0 ? 'a' : 'b'}`,
                makeRoundedBox(0.018 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.3),
                matTrim
            );
            hook.position.set(
                isTransverse ? endSgn * 0.155 * S : 0,
                L.crestBaseY - 0.038 * S,
                isTransverse ? 0 : endSgn * 0.155 * S
            );
            animGroup.add(hook);
        }

        // Articulated Plume Bone Chain (crest_plume_pivot -> plume_1..3_bone)
        const crestPlumePivot = markNamedPart(makeBonePivot(
            'crest_plume_pivot',
            animGroup,
            [0, L.crestBaseY + 0.036 * S, 0],
            {
                role: 'crest_plume',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-18, 18], z: [-22, 22] }
            }
        ));

        if (isTransverse) {
            const fanPts = [
                [-0.22 * S, -0.055 * S, 0],
                [-0.12 * S, 0.068 * S, 0],
                [0, 0.105 * S, 0],
                [0.12 * S, 0.068 * S, 0],
                [0.22 * S, -0.055 * S, 0]
            ];
            makeSkinnedTube(
                'galea_plume_fan',
                fanPts,
                [0.018 * S, 0.044 * S, 0.052 * S, 0.044 * S, 0.018 * S],
                matPlume,
                {
                    boneCount: 3,
                    bonePrefix: 'plume',
                    parent: crestPlumePivot,
                    pinRoot: true,
                    tubularSeg: 22,
                    radialSeg: 10,
                    profile: 'ribbon',
                    aspect: 2.35,
                    normalHint: [0, 1, 0]
                }
            );
        } else {
            const fanPts = [
                [0, -0.022 * S, 0.185 * S],
                [0, 0.088 * S, 0.105 * S],
                [0, 0.118 * S, -0.015 * S],
                [0, 0.058 * S, -0.155 * S],
                [0, -0.082 * S, -0.235 * S],
                [0, -0.215 * S, -0.268 * S]
            ];
            const plumeRig = makeSkinnedTube(
                'galea_plume_fan',
                fanPts,
                [0.018 * S, 0.048 * S, 0.056 * S, 0.050 * S, 0.036 * S, 0.012 * S],
                matPlume,
                {
                    boneCount: 3,
                    bonePrefix: 'plume',
                    parent: crestPlumePivot,
                    pinRoot: true,
                    tubularSeg: 24,
                    radialSeg: 10,
                    profile: 'ribbon',
                    aspect: 2.45,
                    normalHint: [0, 1, 0]
                }
            );
            const plumeTipClasp = makeMesh(
                'galea_plume_tail_clasp',
                makeRoundedBox(0.028 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.3),
                matTrim
            );
            plumeTipClasp.position.set(0, -0.018 * S, -0.010 * S);
            plumeRig.bones[1].add(plumeTipClasp);
        }
    }

    // 8. Standard Sockets & Main Dome Analytical Collider
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });
    addSocket('crest_mount', animGroup, [0, L.crownTopY + 0.015 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addCollider({
        name: 'col_galea_dome',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.shellY + 0.08 * S, -0.01 * S],
        radius: L.rOuterX * 1.12,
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
            innerRx: Number(L.rInnerX.toFixed(4)),
            innerRz: Number(L.rInnerZ.toFixed(4)),
            crownHeight: Number((L.crownTopY - L.neckGuardY).toFixed(4))
        }
    });
}