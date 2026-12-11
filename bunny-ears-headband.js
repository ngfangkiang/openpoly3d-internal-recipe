// Asset: bunny_ears_headband | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hat / headband) | Rig: handheld_showcase | Shading: hybrid
// Articulated dual-segment plush bunny ears with host-envelope clearance and optional ribbon bow.

export const meta = {
    id: 'bunny_ears_headband',
    name: 'Bunny Ears Headband',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'articulated_ears'],
    sceneTags: ['hat', 'headband', 'bunny_ears', 'wearable', 'kawaii', 'chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'cotton_candy',
            options: ['cotton_candy', 'velvet_noir', 'starlight_gold']
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.04,
            min: 0.95,
            max: 1.18,
            step: 0.02
        },
        earLength: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.75,
            max: 1.3,
            step: 0.05
        },
        foldAmount: {
            type: 'number',
            group: 'state',
            default: 0.25,
            min: 0.0,
            max: 1.0,
            step: 0.05
        },
        hasBow: {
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
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Cotton Candy Perky',
            values: {
                colorway: 'cotton_candy',
                fitClearance: 1.04,
                earLength: 1.0,
                foldAmount: 0.25,
                hasBow: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Minimal',
            values: {
                colorway: 'cotton_candy',
                fitClearance: 0.98,
                earLength: 0.75,
                foldAmount: 0.0,
                hasBow: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Starlight Grand Ears',
            values: {
                colorway: 'starlight_gold',
                fitClearance: 1.12,
                earLength: 1.3,
                foldAmount: 0.15,
                hasBow: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Velvet Noir Night',
            values: {
                colorway: 'velvet_noir',
                fitClearance: 1.06,
                earLength: 1.1,
                foldAmount: 0.35,
                hasBow: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Playful Lop Ears',
            values: {
                colorway: 'velvet_noir',
                fitClearance: 1.02,
                earLength: 1.2,
                foldAmount: 0.85,
                hasBow: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: ['cat_ear_headphones', 'starlight_ribbon_cape', 'plush_bunny_backpack', 'kawaii_vinyl_idol'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cotton_candy', 'velvet_noir', 'starlight_gold'], 'cotton_candy');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.18, 1.04);
    const earLength = clamp(options.earLength, 0.75, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.25);
    const hasBow = options.hasBow !== undefined ? Boolean(options.hasBow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, earLength, foldAmount, hasBow, nightMode, scale: S });

    const PALETTES = {
        cotton_candy: {
            plush: '#FFF6E5',
            inner: '#FF9EB5',
            ribbon: '#FF6B9D',
            metal: '#E0A978',
            pearl: '#FFF9F2',
            core: '#FF5EA8'
        },
        velvet_noir: {
            plush: '#2E313D',
            inner: '#9B4D76',
            ribbon: '#C93B4B',
            metal: '#B8C4D0',
            pearl: '#E6EBF2',
            core: '#FF3B6B'
        },
        starlight_gold: {
            plush: '#F7EFE2',
            inner: '#F4C6A8',
            ribbon: '#2F6FD6',
            metal: '#D4A24C',
            pearl: '#FFF6E5',
            core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cotton_candy;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const rawRx = Math.max(0.192, clr.innerRx || 0.205);
    const rawCrownClearY = Math.max(0.012, clr.crownClearY || 0.015);
    const L = strictLayout({
        S,
        rArchInner: rawRx * S,
        archThickCrown: 0.024 * S,
        archThickTip: 0.013 * S,
        archWidthCrown: 0.056 * S,
        archWidthTip: 0.026 * S,
        crownClearY: rawCrownClearY * S,
        archCenterY: (rawRx - rawCrownClearY) * S,
        archSpanRad: 1.66,
        earBaseLen: 0.145 * S * earLength,
        earTipLen: 0.165 * S * earLength,
        earMaxW: 0.056 * S,
        earMaxD: 0.024 * S,
        earAngleRad: 0.42,
        rPiping: 0.0048 * S,
        rPearl: 0.0105 * S,
        rGem: 0.022 * S,
        rHallmark: 0.018 * S
    });

    const matPlush = makeMat('mat_bunny_plush', 'primary_surface', {
        color: pal.plush, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matInner = makeMat('mat_bunny_inner', 'cloth_accent', {
        color: pal.inner, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_bunny_ribbon', 'secondary_trim', {
        color: pal.ribbon, roughness: 0.44, metalness: 0.06, microKind: 'cloth', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_bunny_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPearl = makeMat('mat_bunny_pearl', 'glass_clear', {
        color: pal.pearl, roughness: 0.14, metalness: 0.10, clearcoat: 0.6, clearcoatRoughness: 0.12
    });
    const matCore = makeMat('mat_bunny_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.10,
        metalness: 0.12,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matHallmark = makeCanvasDecal('mat_bunny_hallmark', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.pearl;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.pearl;
        ctx.beginPath();
        ctx.ellipse(w * 0.42, h * 0.34, w * 0.07, h * 0.17, -0.18, 0, Math.PI * 2);
        ctx.ellipse(w * 0.58, h * 0.34, w * 0.07, h * 0.17, 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.56, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.metal;
        ctx.font = `700 ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP3D', w * 0.5, h * 0.78, w * 0.58);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.28,
        metalness: 0.48
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cotton_candy;
        if (matByName.mat_bunny_plush) matByName.mat_bunny_plush.color.set(p.plush);
        if (matByName.mat_bunny_inner) matByName.mat_bunny_inner.color.set(p.inner);
        if (matByName.mat_bunny_ribbon) matByName.mat_bunny_ribbon.color.set(p.ribbon);
        if (matByName.mat_bunny_metal) matByName.mat_bunny_metal.color.set(p.metal);
        if (matByName.mat_bunny_pearl) matByName.mat_bunny_pearl.color.set(p.pearl);
        if (matByName.mat_bunny_core) {
            matByName.mat_bunny_core.color.set(p.core);
            setDayEmissive(matByName.mat_bunny_core, p.core, 0.22);
            setNightEmissive(matByName.mat_bunny_core, p.core, 1.35);
        }
    });

    const evalArchPoint = (ang, radialOffset = 0, zOffset = 0) => {
        const r = L.rArchInner + radialOffset;
        const flareOut = Math.max(0, (Math.abs(ang) - 1.25) / 0.41) * 0.010 * S;
        const x = Math.sin(ang) * (r + flareOut);
        const y = -L.archCenterY + Math.cos(ang) * r;
        const z = -Math.pow(Math.abs(ang) / L.archSpanRad, 2) * 0.018 * S + zOffset;
        return [x, y, z];
    };

    const makeSuperEllipseProfile = (rx, ry, nPts = 14, power = 2.4) => {
        const pts = [];
        for (let i = 0; i < nPts; i++) {
            const a = (i / nPts) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            pts.push([
                Math.sign(ca) * Math.pow(Math.abs(ca), 2 / power) * rx,
                Math.sign(sa) * Math.pow(Math.abs(sa), 2 / power) * ry
            ]);
        }
        return pts;
    };

    const makeEarCrossSection = (halfW, halfD, concaveDepth = 0.28, nPts = 16) => {
        const pts = [];
        for (let i = 0; i < nPts; i++) {
            const a = (i / nPts) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            let yVal = sa * halfD;
            if (sa > 0) {
                const centerWeight = Math.max(0, 1 - Math.abs(ca) * 1.15);
                yVal -= centerWeight * centerWeight * halfD * concaveDepth;
            }
            pts.push([ca * halfW, yVal]);
        }
        return pts;
    };

    const archSamples = 25;
    const archPath = [];
    const archStations = [];
    const linerPath = [];
    const linerStations = [];
    const pipeFrontPts = [];
    const pipeBackPts = [];

    for (let i = 0; i < archSamples; i++) {
        const u = i / (archSamples - 1);
        const ang = -L.archSpanRad + u * (L.archSpanRad * 2);
        const crownFactor = Math.cos(ang * 0.72);
        const thick = L.archThickTip + (L.archThickCrown - L.archThickTip) * Math.max(0, crownFactor);
        const width = L.archWidthTip + (L.archWidthCrown - L.archWidthTip) * Math.max(0, crownFactor);

        archPath.push(evalArchPoint(ang, thick * 0.5, 0));
        archStations.push({
            t: u,
            profile: makeSuperEllipseProfile(width * 0.5, thick * 0.5, 14, 2.5),
            scaleX: 1,
            scaleY: 1
        });

        linerPath.push(evalArchPoint(ang, 0.004 * S, 0));
        linerStations.push({
            t: u,
            profile: makeSuperEllipseProfile(width * 0.34, 0.0045 * S, 10, 2.2),
            scaleX: 1,
            scaleY: 1
        });

        if (u >= 0.04 && u <= 0.96) {
            pipeFrontPts.push(evalArchPoint(ang, thick * 0.68, width * 0.44));
            pipeBackPts.push(evalArchPoint(ang, thick * 0.68, -width * 0.44));
        }
    }

    const archOuterMesh = markNamedPart(makeMesh(
        'headband_outer_arch',
        makeLoftSurface(archPath, archStations, {
            tubularSeg: lodSeg(32, 18),
            radialSeg: lodSeg(14, 10),
            normalHint: [0, 0, 1]
        }),
        matPlush
    ));
    const archLinerMesh = markNamedPart(makeMesh(
        'headband_inner_liner',
        makeLoftSurface(linerPath, linerStations, {
            tubularSeg: lodSeg(26, 16),
            radialSeg: lodSeg(10, 8),
            normalHint: [0, 0, 1]
        }),
        matInner
    ));
    const pipeFrontMesh = makeMesh(
        'headband_piping_front',
        makeTaperedTube(pipeFrontPts, L.rPiping, lodSeg(26, 14), lodSeg(8, 6)),
        matMetal
    );
    const pipeBackMesh = makeMesh(
        'headband_piping_back',
        makeTaperedTube(pipeBackPts, L.rPiping, lodSeg(26, 14), lodSeg(8, 6)),
        matMetal
    );
    animGroup.add(archOuterMesh, archLinerMesh, pipeFrontMesh, pipeBackMesh);

    const endCapGeo = makeLatheProfile([
        [0, -0.012 * S],
        [0.011 * S, -0.010 * S],
        [0.015 * S, -0.002 * S],
        [0.0155 * S, 0.012 * S],
        [0.013 * S, 0.020 * S],
        [0, 0.020 * S]
    ], lodSeg(14, 10), [1.0, 1.0, 1.35]);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tipAng = sgn * L.archSpanRad;
        const tipPos = evalArchPoint(tipAng, L.archThickTip * 0.5, 0);
        const cap = markNamedPart(makeMesh(`headband_endcap_${side}`, endCapGeo, matMetal));
        cap.position.set(tipPos[0], tipPos[1], tipPos[2]);
        cap.rotation.z = sgn * 0.14;
        animGroup.add(cap);
    }

    const crownTopPt = evalArchPoint(0, L.archThickCrown, 0);
    const backPlaquePos = evalArchPoint(0, L.archThickCrown * 0.55, -L.archWidthCrown * 0.48);
    const backPlaqueGeo = makeLatheProfile([
        [0, 0],
        [L.rHallmark * 1.08, 0],
        [L.rHallmark * 1.12, 0.005 * S],
        [L.rHallmark * 0.98, 0.008 * S],
        [0, 0.008 * S]
    ], lodSeg(16, 10));
    backPlaqueGeo.rotateX(-Math.PI * 0.5);
    const backPlaque = markNamedPart(makeMesh('headband_back_plaque', backPlaqueGeo, matMetal));
    backPlaque.position.set(backPlaquePos[0], backPlaquePos[1], backPlaquePos[2] + 0.003 * S);
    animGroup.add(backPlaque);

    mountSurfaceDecal('headband_back_hallmark', backPlaque, matHallmark, [L.rHallmark * 1.72, L.rHallmark * 1.72], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    for (let i = -2; i <= 2; i++) {
        const ang = i * 0.34;
        const gripPos = evalArchPoint(ang, -0.002 * S, 0);
        const tooth = makeMesh(
            `headband_grip_cushion_${i + 3}`,
            makeRoundedBox(0.012 * S, 0.008 * S, 0.022 * S, 0.003 * S, 2, 2.3),
            matInner
        );
        tooth.position.set(gripPos[0], gripPos[1], gripPos[2]);
        tooth.rotation.z = -ang;
        animGroup.add(tooth);
    }

    const collarGeo = makeLatheProfile([
        [0, -0.012 * S],
        [0.030 * S, -0.012 * S],
        [0.036 * S, 0.002 * S],
        [0.032 * S, 0.014 * S],
        [0.024 * S, 0.022 * S],
        [0, 0.022 * S]
    ], lodSeg(18, 12), [1.15, 1.0, 0.72]);

    const earBasePath = [
        [0, -0.008 * S, 0],
        [0, L.earBaseLen * 0.35, 0.004 * S],
        [0, L.earBaseLen * 0.72, 0.006 * S],
        [0, L.earBaseLen + 0.006 * S, 0.002 * S]
    ];
    const earBaseOuterGeo = makeLoftSurface(earBasePath, [
        { t: 0.0, profile: makeEarCrossSection(L.earMaxW * 0.46, L.earMaxD * 0.72, 0.10) },
        { t: 0.35, profile: makeEarCrossSection(L.earMaxW * 0.78, L.earMaxD * 0.94, 0.28) },
        { t: 0.72, profile: makeEarCrossSection(L.earMaxW * 0.98, L.earMaxD * 1.0, 0.34) },
        { t: 1.0, profile: makeEarCrossSection(L.earMaxW * 0.92, L.earMaxD * 0.88, 0.28) }
    ], {
        tubularSeg: lodSeg(16, 10),
        radialSeg: lodSeg(16, 12),
        normalHint: [1, 0, 0]
    });

    const earBaseInnerGeo = makeLoftSurface([
        [0, 0.018 * S, 0.007 * S],
        [0, L.earBaseLen * 0.50, 0.011 * S],
        [0, L.earBaseLen - 0.004 * S, 0.009 * S]
    ], [
        { t: 0.0, profile: makeSuperEllipseProfile(L.earMaxW * 0.26, L.earMaxD * 0.36, 12, 2.2) },
        { t: 0.5, profile: makeSuperEllipseProfile(L.earMaxW * 0.56, L.earMaxD * 0.46, 12, 2.2) },
        { t: 1.0, profile: makeSuperEllipseProfile(L.earMaxW * 0.54, L.earMaxD * 0.40, 12, 2.2) }
    ], {
        tubularSeg: lodSeg(12, 8),
        radialSeg: lodSeg(12, 8),
        normalHint: [1, 0, 0]
    });

    const earTipPath = [
        [0, -0.010 * S, 0],
        [0, L.earTipLen * 0.38, 0.004 * S],
        [0, L.earTipLen * 0.76, 0.002 * S],
        [0, L.earTipLen, -0.004 * S]
    ];
    const earTipOuterGeo = makeLoftSurface(earTipPath, [
        { t: 0.0, profile: makeEarCrossSection(L.earMaxW * 0.88, L.earMaxD * 0.84, 0.26) },
        { t: 0.38, profile: makeEarCrossSection(L.earMaxW * 0.94, L.earMaxD * 0.86, 0.30) },
        { t: 0.76, profile: makeEarCrossSection(L.earMaxW * 0.64, L.earMaxD * 0.66, 0.18) },
        { t: 1.0, profile: makeEarCrossSection(L.earMaxW * 0.24, L.earMaxD * 0.34, 0.0) }
    ], {
        tubularSeg: lodSeg(16, 10),
        radialSeg: lodSeg(16, 12),
        normalHint: [1, 0, 0]
    });

    const earTipInnerGeo = makeLoftSurface([
        [0, 0.004 * S, 0.008 * S],
        [0, L.earTipLen * 0.42, 0.010 * S],
        [0, L.earTipLen * 0.78, 0.006 * S]
    ], [
        { t: 0.0, profile: makeSuperEllipseProfile(L.earMaxW * 0.52, L.earMaxD * 0.38, 12, 2.2) },
        { t: 0.45, profile: makeSuperEllipseProfile(L.earMaxW * 0.54, L.earMaxD * 0.38, 12, 2.2) },
        { t: 1.0, profile: makeSuperEllipseProfile(L.earMaxW * 0.22, L.earMaxD * 0.22, 12, 2.2) }
    ], {
        tubularSeg: lodSeg(12, 8),
        radialSeg: lodSeg(12, 8),
        normalHint: [1, 0, 0]
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mountAng = sgn * L.earAngleRad;
        const mountPt = evalArchPoint(mountAng, L.archThickCrown * 0.66, 0);

        const earPivot = markNamedPart(mountPivotAtLocal(`ear_${side}_pivot`, animGroup, mountPt, {
            role: 'ear_base',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 75], z: [-35, 35] }
        }));

        const asymBaseFlop = side === 'r' ? foldAmount * 0.42 : foldAmount * 0.16;
        const microTilt = (rand() - 0.5) * 0.05;
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_pose_offset`, {
            rot: [asymBaseFlop + microTilt, -sgn * 0.10, -sgn * (0.22 + foldAmount * 0.12)]
        });

        const collar = makeMesh(`ear_collar_${side}`, collarGeo, matMetal);
        const baseOuter = markNamedPart(makeMesh(`ear_base_outer_${side}`, earBaseOuterGeo, matPlush));
        const baseInner = makeMesh(`ear_base_inner_${side}`, earBaseInnerGeo, matInner);
        const backSpine = makeMesh(
            `ear_back_seam_${side}`,
            makeTaperedTube([
                [0, 0.015 * S, -L.earMaxD * 0.72],
                [0, L.earBaseLen * 0.5, -L.earMaxD * 0.94],
                [0, L.earBaseLen * 0.94, -L.earMaxD * 0.84]
            ], [0.006 * S, 0.0075 * S, 0.0055 * S], lodSeg(12, 8), lodSeg(8, 6)),
            matRibbon
        );
        const bendTuft = makeMesh(
            `ear_bend_tuft_${side}`,
            makeSmoothBlob(L.earMaxW * 0.52, {
                wSeg: lodSeg(14, 10),
                hSeg: lodSeg(10, 8),
                amp: 0.06,
                scaleX: 1.48,
                scaleY: 0.62,
                scaleZ: 0.78,
                seed: side === 'l' ? 17 : 29
            }),
            matPlush
        );
        bendTuft.position.set(0, L.earBaseLen, 0.002 * S);
        earOffset.add(collar, baseOuter, baseInner, backSpine, bendTuft);

        const tipPivot = markNamedPart(mountPivotAtLocal(`ear_tip_${side}_pivot`, earOffset, [0, L.earBaseLen, 0.002 * S], {
            role: 'ear_tip',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-20, 110], z: [-35, 35] }
        }));

        const asymTipFlop = side === 'r'
            ? (0.14 + foldAmount * 1.15)
            : (0.04 + foldAmount * 0.78);
        const tipOffset = makeOffsetGroup(tipPivot, `ear_tip_${side}_pose_offset`, {
            rot: [asymTipFlop, 0, -sgn * foldAmount * 0.24]
        });

        const tipOuter = markNamedPart(makeMesh(`ear_tip_outer_${side}`, earTipOuterGeo, matPlush));
        const tipInner = makeMesh(`ear_tip_inner_${side}`, earTipInnerGeo, matInner);
        const tipBackRibbon = makeMesh(
            `ear_tip_back_seam_${side}`,
            makeTaperedTube([
                [0, 0.008 * S, -L.earMaxD * 0.82],
                [0, L.earTipLen * 0.48, -L.earMaxD * 0.80],
                [0, L.earTipLen * 0.84, -L.earMaxD * 0.56]
            ], [0.0055 * S, 0.006 * S, 0.003 * S], lodSeg(10, 8), lodSeg(8, 6)),
            matRibbon
        );
        tipOffset.add(tipOuter, tipInner, tipBackRibbon);

        if (side === 'l') {
            const cuffRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0042 * S, lodSeg(8, 6), lodSeg(16, 10));
            const cuffRing = markNamedPart(makeMesh('ear_cuff_ring_l', cuffRingGeo, matMetal));
            cuffRing.position.set(L.earMaxW * 0.84, L.earBaseLen * 0.72, 0.004 * S);
            cuffRing.rotation.set(0.18, Math.PI * 0.42, 0);

            const charmStem = makeMesh(
                'ear_charm_link_l',
                makeTaperedTube([[0, 0, 0], [0.006 * S, -0.022 * S, 0.003 * S]], [0.0025 * S, 0.0025 * S], 6, 6),
                matMetal
            );
            charmStem.position.set(L.earMaxW * 0.94, L.earBaseLen * 0.68, 0.008 * S);

            const charmStar = markNamedPart(makeMesh(
                'ear_charm_gem_l',
                makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)),
                matCore,
                false
            ));
            charmStar.position.set(L.earMaxW * 0.98, L.earBaseLen * 0.68 - 0.030 * S, 0.011 * S);
            charmStar.scale.set(0.85, 1.25, 0.55);
            earOffset.add(cuffRing, charmStem, charmStar);
        }

        addCollider({
            name: `col_ear_${side}`,
            type: 'capsule',
            parentNode: earPivot,
            center: [0, (L.earBaseLen + L.earTipLen) * 0.48, 0],
            radius: L.earMaxW * 0.85,
            height: (L.earBaseLen + L.earTipLen) * 0.92,
            axis: 'y',
            layer: 'equipment'
        });
    }

    if (hasBow) {
        const bowBase = [crownTopPt[0], crownTopPt[1] + 0.004 * S, L.archWidthCrown * 0.36];
        const bowKnot = markNamedPart(makeMesh(
            'bow_center_knot',
            makeRoundedBox(0.038 * S, 0.034 * S, 0.030 * S, 0.011 * S, 2, 2.5),
            matRibbon
        ));
        bowKnot.position.set(bowBase[0], bowBase[1], bowBase[2]);
        animGroup.add(bowKnot);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const loopPts = [
                [bowBase[0] + sgn * 0.006 * S, bowBase[1], bowBase[2]],
                [bowBase[0] + sgn * 0.056 * S, bowBase[1] + 0.032 * S, bowBase[2] + 0.014 * S],
                [bowBase[0] + sgn * 0.088 * S, bowBase[1] + 0.008 * S, bowBase[2] + 0.010 * S],
                [bowBase[0] + sgn * 0.058 * S, bowBase[1] - 0.022 * S, bowBase[2] + 0.006 * S],
                [bowBase[0] + sgn * 0.008 * S, bowBase[1] - 0.004 * S, bowBase[2]]
            ];
            const loopGeo = makeLoftSurface(loopPts, [
                { t: 0.0, profile: makeSuperEllipseProfile(0.010 * S, 0.007 * S, 12, 2.3) },
                { t: 0.30, profile: makeSuperEllipseProfile(0.024 * S, 0.009 * S, 12, 2.3) },
                { t: 0.55, profile: makeSuperEllipseProfile(0.028 * S, 0.008 * S, 12, 2.3) },
                { t: 0.80, profile: makeSuperEllipseProfile(0.020 * S, 0.008 * S, 12, 2.3) },
                { t: 1.0, profile: makeSuperEllipseProfile(0.010 * S, 0.007 * S, 12, 2.3) }
            ], {
                tubularSeg: lodSeg(20, 12),
                radialSeg: lodSeg(12, 8),
                normalHint: [0, 0, 1]
            });
            animGroup.add(markNamedPart(makeMesh(`bow_loop_${side}`, loopGeo, matRibbon)));

            const tailPts = [
                [bowBase[0] + sgn * 0.012 * S, bowBase[1] - 0.008 * S, bowBase[2] + 0.004 * S],
                [bowBase[0] + sgn * 0.044 * S, bowBase[1] - 0.036 * S, bowBase[2] + 0.020 * S],
                [bowBase[0] + sgn * 0.072 * S, bowBase[1] - 0.068 * S, bowBase[2] + 0.012 * S]
            ];
            const tailMesh = makeMesh(
                `bow_tail_${side}`,
                makeTaperedTube(tailPts, [0.014 * S, 0.018 * S, 0.012 * S], lodSeg(12, 8), lodSeg(8, 6), {
                    profile: 'ribbon',
                    aspect: 0.28,
                    normalHint: [0, 0, 1]
                }),
                matRibbon
            );
            animGroup.add(tailMesh);
        }

        const bezelGeo = makeLatheProfile([
            [0, -0.004 * S],
            [L.rGem * 1.15, -0.004 * S],
            [L.rGem * 1.24, 0.005 * S],
            [L.rGem * 1.04, 0.012 * S],
            [0, 0.010 * S]
        ], lodSeg(16, 10));
        bezelGeo.rotateX(Math.PI * 0.5);
        const bezelMesh = markNamedPart(makeMesh('bow_brooch_bezel', bezelGeo, matMetal));
        bezelMesh.position.set(bowBase[0], bowBase[1], bowBase[2] + 0.014 * S);
        animGroup.add(bezelMesh);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [bowBase[0], bowBase[1], bowBase[2] + 0.022 * S], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemMesh = markNamedPart(makeMesh(
            'bow_brooch_gem',
            makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)),
            matCore,
            false
        ));
        gemMesh.scale.set(1.0, 1.0, 0.55);
        corePivot.add(gemMesh);

        const pearlAngles = [-0.88, -0.68, -0.20, 0.20, 0.68, 0.88];
        for (let i = 0; i < pearlAngles.length; i++) {
            const ang = pearlAngles[i];
            const pt = evalArchPoint(ang, L.archThickCrown * 0.92, L.archWidthCrown * 0.22);
            const pearl = makeMesh(
                `headband_pearl_${i + 1}`,
                makeSmoothBlob(L.rPearl, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.0 }),
                matPearl
            );
            pearl.position.set(pt[0], pt[1], pt[2]);
            animGroup.add(pearl);
        }
    } else {
        const crestBar = markNamedPart(makeMesh(
            'headband_crown_bar',
            makeRoundedBox(0.088 * S, 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.4),
            matMetal
        ));
        crestBar.position.set(crownTopPt[0], crownTopPt[1] + 0.002 * S, L.archWidthCrown * 0.12);
        animGroup.add(crestBar);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_headband_arch',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.archCenterY * 0.35, 0],
        halfExtents: [L.rArchInner + L.archThickCrown, L.archCenterY * 0.68 + L.archThickCrown, L.archWidthCrown * 0.95],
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