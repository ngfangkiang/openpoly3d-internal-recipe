// Asset: cat_ears_headband | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hat) | Rig: hinge_mechanism (articulated twitch/fold ears + bell)
// Zeroed rest pose, host-envelope clearance via evalWearableClearance, hairOcclusion: 'none'

export const meta = {
    id: 'cat_ears_headband',
    name: 'Cat Ears Headband',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'articulated_ears', 'night_glow_trim'],
    sceneTags: ['headband', 'cat_ears', 'wearable', 'hat', 'chibi', 'kawaii', 'accessory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'sakura_neko',
            options: ['sakura_neko', 'midnight_cyber', 'calico_cream', 'royal_velvet']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        earSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        decorStyle: {
            type: 'select',
            group: 'structure',
            default: 'bow_and_rings',
            options: ['bow_and_rings', 'bow_only', 'rings_only', 'minimal']
        },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sakura Neko Hero',
            values: { colorway: 'sakura_neko', fitClearance: 1.0, earSize: 1.0, decorStyle: 'bow_and_rings', foldAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Folded',
            values: { colorway: 'calico_cream', fitClearance: 0.95, earSize: 0.8, decorStyle: 'minimal', foldAmount: 0.8, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Royal Plush',
            values: { colorway: 'royal_velvet', fitClearance: 1.1, earSize: 1.3, decorStyle: 'bow_only', foldAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Cyber Glow',
            values: { colorway: 'midnight_cyber', fitClearance: 1.0, earSize: 1.1, decorStyle: 'rings_only', foldAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Playful Droop',
            values: { colorway: 'calico_cream', fitClearance: 1.05, earSize: 1.2, decorStyle: 'bow_and_rings', foldAmount: 0.6, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['chibi_cat_hoodie_cape', 'kawaii_paw_mittens', 'cyber_visor_goggles', 'bell_choker_collar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeTaperedTube, makeLoftSurface, makeLatheProfile, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sakura_neko', 'midnight_cyber', 'calico_cream', 'royal_velvet'], 'sakura_neko');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const earSize = clamp(options.earSize, 0.8, 1.3, 1.0);
    const decorStyle = pick(options.decorStyle, ['bow_and_rings', 'bow_only', 'rings_only', 'minimal'], 'bow_and_rings');
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, earSize, decorStyle, foldAmount, nightMode, scale: S });

    const PALETTES = {
        sakura_neko: {
            fur: '#FFF6E5',
            innerEar: '#FF9EB5',
            band: '#3A3544',
            ribbon: '#FF5C8A',
            metal: '#D4A24C',
            glow: '#FF77A9',
            stripe: '#E8D6C3'
        },
        midnight_cyber: {
            fur: '#2E333B',
            innerEar: '#525964',
            band: '#1E222A',
            ribbon: '#2F6FD6',
            metal: '#B8C4D0',
            glow: '#00E5FF',
            stripe: '#3F4856'
        },
        calico_cream: {
            fur: '#F5E1C8',
            innerEar: '#FFAD9E',
            band: '#6E4726',
            ribbon: '#C93B4B',
            metal: '#D4A24C',
            glow: '#FF9E2C',
            stripe: '#9C6B3F'
        },
        royal_velvet: {
            fur: '#4B2E66',
            innerEar: '#E2A6D8',
            band: '#2A1D3D',
            ribbon: '#C93B4B',
            metal: '#E2B857',
            glow: '#FF3B6B',
            stripe: '#6A448E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sakura_neko;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const bandThick = 0.014 * S;
    const bandWidth = 0.036 * S;
    const innerRx = Math.max(0.188 * S, (clr.innerRx || 0.195) * S);
    const crownClearY = Math.max(0.022 * S, (clr.crownClearY || 0.026) * S);
    const rBandX = innerRx + bandThick * 0.55;
    const rBandY = rBandX * 0.90;
    const archCenterY = crownClearY + bandThick * 0.5 - rBandY;
    const earMountAngle = 0.64; // ~36.7 deg from crown apex

    const L = strictLayout({
        S,
        bandThick,
        bandWidth,
        innerRx,
        crownClearY,
        rBandX,
        rBandY,
        archCenterY,
        archMaxAngle: 1.34, // ~76.8 deg to temples
        earMountAngle,
        earMountX: rBandX * Math.sin(earMountAngle),
        earMountY: archCenterY + rBandY * Math.cos(earMountAngle),
        earMountZ: 0.004 * S,
        earH: 0.148 * S * earSize,
        earW: 0.118 * S * earSize,
        earD: 0.052 * S * earSize,
        rBell: 0.021 * S,
        rRing: 0.015 * S,
        hasBow: decorStyle === 'bow_and_rings' || decorStyle === 'bow_only',
        hasRings: decorStyle === 'bow_and_rings' || decorStyle === 'rings_only'
    });

    // Materials (5-Tier PBR Roughness Ladder: 0.84 -> 0.78 -> 0.56 -> 0.44 -> 0.26 -> 0.12)
    const matFur = makeMat('mat_ear_fur', 'primary_surface', {
        color: pal.fur, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matInnerEar = makeMat('mat_ear_inner', 'organic_skin', {
        color: pal.innerEar, roughness: 0.78, metalness: 0.02, microKind: 'cloth', aoMode: 'warm'
    });
    const matBand = makeMat('mat_headband_wrap', 'secondary_trim', {
        color: pal.band, roughness: 0.56, metalness: 0.04, microKind: 'leather'
    });
    const matStripe = makeMat('mat_ear_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRibbon = makeMat('mat_ribbon_silk', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.44, metalness: 0.06, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_ear_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPawDecal = makeCanvasDecal('mat_paw_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B2433';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6C26E';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        // Stylized cat paw print
        ctx.fillStyle = '#FF9EB5';
        ctx.beginPath();
        ctx.ellipse(cx, cy + h * 0.11, w * 0.16, h * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        const toes = [
            [-0.17, -0.06, -0.35],
            [-0.06, -0.15, -0.12],
            [0.06, -0.15, 0.12],
            [0.17, -0.06, 0.35]
        ];
        for (const [tx, ty, rot] of toes) {
            ctx.save();
            ctx.translate(cx + tx * w, cy + ty * h);
            ctx.rotate(rot);
            ctx.beginPath();
            ctx.ellipse(0, 0, w * 0.055, h * 0.075, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.10
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sakura_neko;
        if (matByName.mat_ear_fur) matByName.mat_ear_fur.color.set(p.fur);
        if (matByName.mat_ear_inner) matByName.mat_ear_inner.color.set(p.innerEar);
        if (matByName.mat_headband_wrap) matByName.mat_headband_wrap.color.set(p.band);
        if (matByName.mat_ear_stripe) matByName.mat_ear_stripe.color.set(p.stripe);
        if (matByName.mat_ribbon_silk) matByName.mat_ribbon_silk.color.set(p.ribbon);
        if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
        if (matByName.mat_ear_glow) {
            matByName.mat_ear_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_ear_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_ear_glow, p.glow, 1.45);
        }
    });

    // Helper: evaluate point on ergonomic headband arch
    const evalArchPos = (ang, radialOffset = 0, zOffset = 0) => {
        const rx = L.rBandX + radialOffset;
        const ry = L.rBandY + radialOffset;
        const x = rx * Math.sin(ang);
        const y = L.archCenterY + ry * Math.cos(ang);
        const z = 0.010 * S * Math.cos(ang * 1.15) - 0.008 * S + zOffset;
        return [x, y, z];
    };

    // 1. Primary Headband Arch + Outer Spine + Inner Comfort Liner
    const archSteps = 24;
    const corePts = [];
    const coreRadii = [];
    const ridgePts = [];
    const ridgeRadii = [];
    const linerPts = [];
    const linerRadii = [];

    for (let i = 0; i <= archSteps; i++) {
        const u = i / archSteps;
        const ang = -L.archMaxAngle + u * (L.archMaxAngle * 2);
        const crownFactor = Math.cos(ang * 0.85);
        const halfW = L.bandWidth * (0.54 + 0.46 * crownFactor) * 0.5;
        corePts.push(evalArchPos(ang, 0, 0));
        coreRadii.push(halfW);

        if (Math.abs(ang) <= L.archMaxAngle * 0.84) {
            ridgePts.push(evalArchPos(ang, L.bandThick * 0.48, 0));
            ridgeRadii.push(halfW * 0.46);
            linerPts.push(evalArchPos(ang, -L.bandThick * 0.36, 0));
            linerRadii.push(halfW * 0.68);
        }
    }

    const headbandCore = markNamedPart(makeMesh(
        'headband_core',
        makeTaperedTube(corePts, coreRadii, 28, 12, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1], capEnds: true }),
        matBand
    ));
    const headbandRidge = makeMesh(
        'headband_outer_ridge',
        makeTaperedTube(ridgePts, ridgeRadii, 22, 8, { profile: 'd_trim', aspect: 0.48, normalHint: [0, 0, 1], capEnds: true }),
        matMetal
    );
    const headbandLiner = makeMesh(
        'headband_inner_liner',
        makeTaperedTube(linerPts, linerRadii, 20, 8, { profile: 'strap', aspect: 0.30, normalHint: [0, 0, 1], capEnds: true }),
        matFur
    );
    animGroup.add(headbandCore, headbandRidge, headbandLiner);

    // Temple Cushion End-Caps & Metallic Ferrules
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tipAng = sgn * L.archMaxAngle;
        const tipPos = evalArchPos(tipAng, 0, 0);
        const ferrulePos = evalArchPos(tipAng * 0.94, 0, 0);

        const padMesh = makeMesh(
            `temple_pad_${side}`,
            makeRoundedBox(0.018 * S, 0.028 * S, 0.024 * S, 0.007 * S, 2, 2.5),
            matFur
        );
        padMesh.position.set(tipPos[0], tipPos[1], tipPos[2]);
        padMesh.rotation.z = -tipAng;

        const ferruleMesh = makeMesh(
            `temple_ferrule_${side}`,
            makeLatheProfile([
                [0, -0.008 * S],
                [0.011 * S, -0.008 * S],
                [0.013 * S, 0],
                [0.011 * S, 0.008 * S],
                [0, 0.008 * S]
            ], 12, [0.75, 1.0, 1.15]),
            matMetal
        );
        ferruleMesh.position.set(ferrulePos[0], ferrulePos[1], ferrulePos[2]);
        ferruleMesh.rotation.z = -tipAng;
        animGroup.add(padMesh, ferruleMesh);
    }

    // Center Crown Medallion + Circular Cat Paw Decal + Back Clasp Accent
    const crownTop = evalArchPos(0, L.bandThick * 0.62, 0.002 * S);
    const crownMedallion = markNamedPart(makeMesh(
        'crown_medallion_bezel',
        makeLatheProfile([
            [0, -0.005 * S],
            [0.022 * S, -0.005 * S],
            [0.024 * S, 0.002 * S],
            [0.019 * S, 0.006 * S],
            [0, 0.006 * S]
        ], 16),
        matMetal
    ));
    crownMedallion.position.set(crownTop[0], crownTop[1], crownTop[2]);
    animGroup.add(crownMedallion);

    mountSurfaceDecal('crown_paw_decal', crownMedallion, matPawDecal, [0.032 * S, 0.032 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0035,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const backClaspPos = evalArchPos(0, L.bandThick * 0.15, -L.bandWidth * 0.44);
    const backClaspPlate = makeMesh(
        'back_clasp_plate',
        makeRoundedBox(0.044 * S, 0.018 * S, 0.010 * S, 0.004 * S, 2, 2.4),
        matMetal
    );
    backClaspPlate.position.set(backClaspPos[0], backClaspPos[1], backClaspPos[2]);
    const backClaspGem = makeMesh(
        'back_clasp_gem',
        makeFaceted(new THREE.OctahedronGeometry(0.007 * S, 0)),
        matGlow,
        false
    );
    backClaspGem.position.set(backClaspPos[0], backClaspPos[1], backClaspPos[2] - 0.005 * S);
    animGroup.add(backClaspPlate, backClaspGem);

    // 2. Shared Organic Cat Ear Cross-Sections (Loft Profiles in local X/Z)
    const outerEarProfile = [
        [-0.50, -0.06],
        [-0.42, -0.34],
        [-0.18, -0.48],
        [0.00, -0.52],
        [0.18, -0.48],
        [0.42, -0.34],
        [0.50, -0.06],
        [0.44, 0.22],
        [0.24, 0.12],
        [0.00, 0.06],
        [-0.24, 0.12],
        [-0.44, 0.22]
    ];
    const innerEarProfile = [
        [-0.36, -0.06],
        [-0.24, -0.16],
        [0.00, -0.19],
        [0.24, -0.16],
        [0.36, -0.06],
        [0.30, 0.16],
        [0.14, 0.22],
        [0.00, 0.24],
        [-0.14, 0.22],
        [-0.30, 0.16]
    ];

    const earOuterStations = [
        { t: 0.00, profile: outerEarProfile, scaleX: L.earW * 0.92, scaleY: L.earD * 0.95 },
        { t: 0.22, profile: outerEarProfile, scaleX: L.earW * 1.02, scaleY: L.earD * 1.00 },
        { t: 0.52, profile: outerEarProfile, scaleX: L.earW * 0.80, scaleY: L.earD * 0.84 },
        { t: 0.80, profile: outerEarProfile, scaleX: L.earW * 0.44, scaleY: L.earD * 0.54 },
        { t: 0.94, profile: outerEarProfile, scaleX: L.earW * 0.18, scaleY: L.earD * 0.28 },
        { t: 1.00, profile: outerEarProfile, scaleX: L.earW * 0.04, scaleY: L.earD * 0.08 }
    ];
    const earInnerStations = [
        { t: 0.00, profile: innerEarProfile, scaleX: L.earW * 0.72, scaleY: L.earD * 0.54 },
        { t: 0.28, profile: innerEarProfile, scaleX: L.earW * 0.74, scaleY: L.earD * 0.56 },
        { t: 0.62, profile: innerEarProfile, scaleX: L.earW * 0.52, scaleY: L.earD * 0.44 },
        { t: 0.88, profile: innerEarProfile, scaleX: L.earW * 0.22, scaleY: L.earD * 0.24 },
        { t: 1.00, profile: innerEarProfile, scaleX: L.earW * 0.04, scaleY: L.earD * 0.08 }
    ];

    // 3. Articulated Left & Right Cat Ears (Zeroed Rest Pose + foldAmount Offset Sink)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mountPos = evalArchPos(sgn * L.earMountAngle, L.bandThick * 0.10, 0);

        const earPivot = markNamedPart(mountPivotAtLocal(`ear_${side}_pivot`, animGroup, mountPos, {
            role: 'ear_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z', 'x'],
            limitsDeg: {
                z: side === 'l' ? [-58, 22] : [-22, 58],
                x: [-22, 28]
            }
        }));

        // Natural feline outward splay (~22 deg) + foldAmount droop (up to 42 deg extra)
        const baseSplayRad = -sgn * 0.38;
        const foldRollRad = -sgn * (foldAmount * 0.72);
        const foldPitchRad = -0.06 + foldAmount * 0.18;
        const earYawRad = -sgn * 0.16; // angled slightly forward toward +Z

        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [foldPitchRad, earYawRad, baseSplayRad + foldRollRad]
        });

        // Sculpted Ear Mounting Saddle Collar + Twin Rivets (embeds cleanly into headband)
        const earCollar = makeMesh(
            `ear_collar_${side}`,
            makeRoundedBox(L.earW * 0.88, 0.022 * S, L.earD * 1.12, 0.008 * S, 2, 2.5),
            matBand
        );
        earCollar.position.set(0, 0.002 * S, 0);
        earOffset.add(earCollar);

        for (const rSgn of [-1, 1]) {
            const rivet = makeMesh(
                `ear_collar_rivet_${side}_${rSgn > 0 ? 'a' : 'b'}`,
                makeLatheProfile([
                    [0, 0],
                    [0.0055 * S, 0],
                    [0.0055 * S, 0.003 * S],
                    [0.003 * S, 0.005 * S],
                    [0, 0.005 * S]
                ], 8),
                matMetal
            );
            rivet.position.set(rSgn * L.earW * 0.28, 0.004 * S, L.earD * 0.52);
            rivet.rotation.x = Math.PI * 0.5;
            earOffset.add(rivet);
        }

        // Outer Ear Shell (Loft with subtle forward tip curl & organic flare)
        const outerPath = [
            [0, -0.006 * S, 0],
            [sgn * 0.004 * S, L.earH * 0.28, 0.002 * S],
            [sgn * 0.007 * S, L.earH * 0.60, 0.006 * S],
            [sgn * 0.003 * S, L.earH * 0.86, 0.011 * S],
            [0, L.earH, 0.014 * S]
        ];
        const earOuterMesh = markNamedPart(makeMesh(
            `ear_outer_${side}`,
            makeLoftSurface(outerPath, earOuterStations, {
                tubularSeg: 14,
                radialSeg: 12,
                normalHint: [1, 0, 0],
                binormalHint: [0, 0, 1],
                smoothCapNormals: true
            }),
            matFur
        ));

        // Recessed Inner Ear Concha (offset forward +Z cleanly proud of concave face)
        const innerPath = [
            [0, 0.012 * S, 0.008 * S],
            [sgn * 0.003 * S, L.earH * 0.34, 0.011 * S],
            [sgn * 0.005 * S, L.earH * 0.62, 0.014 * S],
            [sgn * 0.001 * S, L.earH * 0.84, 0.016 * S]
        ];
        const earInnerMesh = makeMesh(
            `ear_inner_${side}`,
            makeLoftSurface(innerPath, earInnerStations, {
                tubularSeg: 10,
                radialSeg: 10,
                normalHint: [1, 0, 0],
                binormalHint: [0, 0, 1],
                smoothCapNormals: true
            }),
            matInnerEar
        );

        // Fluffy Lower-Inner Ear Fur Tuft
        const earTuft = makeMesh(
            `ear_fur_tuft_${side}`,
            makeSmoothBlob(0.020 * S * earSize, {
                wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6,
                scaleX: 1.45, scaleY: 0.72, scaleZ: 0.68, seed: side === 'l' ? 11 : 23
            }),
            matFur
        );
        earTuft.position.set(-sgn * L.earW * 0.14, 0.028 * S, 0.015 * S);
        earTuft.rotation.z = sgn * 0.32;

        // Back-View Dorsal Ear Stripe Accent (for rich back_34 silhouette)
        const backStripePts = [
            [0, 0.014 * S, -L.earD * 0.44],
            [sgn * 0.003 * S, L.earH * 0.40, -L.earD * 0.42],
            [sgn * 0.002 * S, L.earH * 0.74, -L.earD * 0.24]
        ];
        const earBackStripe = makeMesh(
            `ear_back_stripe_${side}`,
            makeTaperedTube(backStripePts, [0.012 * S * earSize, 0.009 * S * earSize, 0.004 * S * earSize], 10, 6, {
                profile: 'd_trim', aspect: 0.55, normalHint: [0, 0, -1], capEnds: true
            }),
            matStripe
        );

        // Localized LED Edge Piping along inner ear arch (<= 10% emissive accent)
        const glowPipePts = [
            [-L.earW * 0.26, 0.022 * S, 0.014 * S],
            [-L.earW * 0.24, L.earH * 0.46, 0.016 * S],
            [0, L.earH * 0.80, 0.019 * S],
            [L.earW * 0.24, L.earH * 0.46, 0.016 * S],
            [L.earW * 0.26, 0.022 * S, 0.014 * S]
        ];
        const earGlowPipe = makeMesh(
            `ear_glow_pipe_${side}`,
            makeTaperedTube(glowPipePts, 0.0042 * S, 16, 6, { capEnds: true }),
            matGlow,
            false
        );

        earOffset.add(earOuterMesh, earInnerMesh, earTuft, earBackStripe, earGlowPipe);

        // Asymmetric Hero Accent A: Left Ear Silk Bow + Articulated Brass Jingle Bell
        if (side === 'l' && L.hasBow) {
            const bowX = -L.earW * 0.16;
            const bowY = 0.016 * S;
            const bowZ = L.earD * 0.54;

            const bowKnot = markNamedPart(makeMesh(
                'bow_center_knot',
                makeRoundedBox(0.022 * S, 0.020 * S, 0.016 * S, 0.006 * S, 2, 2.5),
                matRibbon
            ));
            bowKnot.position.set(bowX, bowY, bowZ);
            earOffset.add(bowKnot);

            for (const bSgn of [-1, 1]) {
                const loopPts = [
                    [bowX, bowY, bowZ],
                    [bowX + bSgn * 0.028 * S, bowY + 0.016 * S, bowZ + 0.008 * S],
                    [bowX + bSgn * 0.044 * S, bowY + 0.002 * S, bowZ + 0.004 * S],
                    [bowX + bSgn * 0.026 * S, bowY - 0.014 * S, bowZ + 0.006 * S],
                    [bowX, bowY, bowZ]
                ];
                const bowLoop = makeMesh(
                    `bow_loop_${bSgn > 0 ? 'l' : 'r'}`,
                    makeTaperedTube(loopPts, [0.006 * S, 0.012 * S, 0.013 * S, 0.011 * S, 0.006 * S], 14, 8, {
                        profile: 'ribbon', aspect: 0.45, normalHint: [0, 0, 1], capEnds: true
                    }),
                    matRibbon
                );
                const tailPts = [
                    [bowX + bSgn * 0.006 * S, bowY - 0.006 * S, bowZ],
                    [bowX + bSgn * 0.018 * S, bowY - 0.028 * S, bowZ + 0.008 * S],
                    [bowX + bSgn * 0.026 * S, bowY - 0.052 * S, bowZ + 0.012 * S]
                ];
                const bowTail = makeMesh(
                    `bow_tail_${bSgn > 0 ? 'l' : 'r'}`,
                    makeTaperedTube(tailPts, [0.007 * S, 0.009 * S, 0.010 * S], 10, 6, {
                        profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1], capEnds: true
                    }),
                    matRibbon
                );
                earOffset.add(bowLoop, bowTail);
            }

            // Articulated Jingle Bell hanging under the bow knot
            const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', earOffset, [bowX, bowY - 0.014 * S, bowZ + 0.006 * S], {
                role: 'dangling_charm',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            }));

            const jumpRing = makeMesh(
                'bell_jump_ring',
                makeLatheProfile([
                    [0, -0.003 * S],
                    [0.007 * S, -0.003 * S],
                    [0.008 * S, 0.002 * S],
                    [0, 0.002 * S]
                ], 10),
                matMetal
            );
            const bellBody = makeMesh(
                'bell_body',
                makeLatheProfile([
                    [0, -L.rBell * 2.05],
                    [L.rBell * 0.68, -L.rBell * 1.85],
                    [L.rBell * 1.02, -L.rBell * 1.15],
                    [L.rBell * 1.08, -L.rBell * 1.02],
                    [L.rBell * 1.00, -L.rBell * 0.90],
                    [L.rBell * 0.72, -L.rBell * 0.25],
                    [0, -0.002 * S]
                ], 14),
                matMetal
            );
            const bellCore = makeMesh(
                'bell_clapper_glow',
                makeFaceted(new THREE.OctahedronGeometry(L.rBell * 0.32, 0)),
                matGlow,
                false
            );
            bellCore.position.set(0, -L.rBell * 1.88, 0);
            bellPivot.add(jumpRing, bellBody, bellCore);
        }

        // Asymmetric Hero Accent B: Right Ear Metallic Piercing Rings + Gem Charm
        if (side === 'r' && L.hasRings) {
            const ringHeights = [0.46, 0.62];
            for (let ri = 0; ri < ringHeights.length; ri++) {
                const frac = ringHeights[ri];
                const rimX = -L.earW * (0.43 - frac * 0.20);
                const rimY = L.earH * frac;
                const rCuff = L.rRing * (1.0 - ri * 0.14);
                const cuffPts = [];
                for (let k = 0; k <= 12; k++) {
                    const a = (k / 12) * Math.PI * 2;
                    cuffPts.push([
                        rimX - rCuff * 0.45 + Math.cos(a) * rCuff,
                        rimY,
                        Math.sin(a) * rCuff
                    ]);
                }
                const cuffMesh = makeMesh(
                    `ear_piercing_ring_${ri + 1}`,
                    makeTaperedTube(cuffPts, 0.0038 * S, 16, 6, { closed: true }),
                    matMetal
                );
                earOffset.add(cuffMesh);
            }

            const charmX = -L.earW * 0.42;
            const charmY = L.earH * 0.32;
            const charmBezel = makeMesh(
                'ear_charm_bezel',
                makeRoundedBox(0.015 * S, 0.022 * S, 0.010 * S, 0.004 * S, 2, 2.4),
                matMetal
            );
            charmBezel.position.set(charmX, charmY, 0.004 * S);
            charmBezel.rotation.z = 0.22;
            const charmGem = makeMesh(
                'ear_charm_gem',
                makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)),
                matGlow,
                false
            );
            charmGem.position.set(charmX, charmY - 0.004 * S, 0.008 * S);
            earOffset.add(charmBezel, charmGem);
        }

        addAutoCollider([earOuterMesh, earCollar], {
            name: `col_ear_${side}`,
            type: 'box',
            parentNode: earPivot,
            pad: 0.006 * S,
            layer: 'equipment'
        });
    }

    // Standard Headgear Socket (hairOcclusion: 'none' for headbands) & Headband Collider
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });
    addAutoCollider([headbandCore, headbandRidge, crownMedallion], {
        name: 'col_headband_arch',
        type: 'box',
        parentNode: animGroup,
        pad: 0.008 * S,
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