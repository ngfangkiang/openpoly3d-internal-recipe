// Asset: cowboy_hat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hat) | Rig: handheld_showcase | Pivot: attach-point (locked)

export const meta = {
    id: 'cowboy_hat',
    name: 'Frontier Cowboy Hat',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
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
    affordances: ['equippable_head', 'sun_shade', 'removable_badge'],
    sceneTags: ['hat', 'cowboy', 'western', 'wearable', 'frontier', 'leather'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saddle_tan', options: ['saddle_tan', 'midnight_outlaw', 'desert_ivory'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 1.0, max: 1.18, step: 0.02 },
        brimSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        hasSheriffStar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Saddle Marshal', values: { colorway: 'saddle_tan', fitClearance: 1.04, brimSpan: 1.0, foldAmount: 0.35, hasSheriffStar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Trail Drifter', values: { colorway: 'saddle_tan', fitClearance: 1.0, brimSpan: 0.85, foldAmount: 0.15, hasSheriffStar: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Frontier', values: { colorway: 'desert_ivory', fitClearance: 1.12, brimSpan: 1.2, foldAmount: 0.65, hasSheriffStar: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Outlaw', values: { colorway: 'midnight_outlaw', fitClearance: 1.06, brimSpan: 1.05, foldAmount: 0.5, hasSheriffStar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'High-Curl Desperado', values: { colorway: 'midnight_outlaw', fitClearance: 1.08, brimSpan: 1.15, foldAmount: 0.85, hasSheriffStar: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bandana_neckerchief', 'leather_duster_cape', 'revolver_holster_belt', 'western_sheriff_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFeatherGeo,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saddle_tan', 'midnight_outlaw', 'desert_ivory'], 'saddle_tan');
    const fitClearance = clamp(options.fitClearance, 1.0, 1.18, 1.04);
    const brimSpan = clamp(options.brimSpan, 0.85, 1.2, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.35);
    const hasSheriffStar = options.hasSheriffStar !== undefined ? Boolean(options.hasSheriffStar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, brimSpan, foldAmount, hasSheriffStar, nightMode, scale: S });

    const PALETTES = {
        saddle_tan: { felt: '#9C6B3F', trim: '#5A3A22', liner: '#3B281B', brass: '#D4A24C', plume: '#FFF6E5', plumeTip: '#C93B4B', gem: '#FF9E2C' },
        midnight_outlaw: { felt: '#3A414A', trim: '#252930', liner: '#1F2329', brass: '#B8C4D0', plume: '#D4A24C', plumeTip: '#C93B4B', gem: '#00E5FF' },
        desert_ivory: { felt: '#E2C285', trim: '#6E4726', liner: '#4B3320', brass: '#D4A24C', plume: '#FFF6E5', plumeTip: '#2F6FD6', gem: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.saddle_tan;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.05
    });

    const rInnerX = Math.max(0.182, clr.innerRx || 0.188) * S;
    const rInnerZ = Math.max(0.194, clr.innerRz || 0.20) * S;
    const wallThick = 0.016 * S;
    const L = strictLayout({
        S,
        rInnerX,
        rInnerZ,
        wallThick,
        rCrownX: rInnerX + wallThick,
        rCrownZ: rInnerZ + wallThick,
        crownH: Math.max(0.195 * S, (clr.crownClearY || 0.045) * S + 0.145 * S),
        brimW: 0.135 * S * brimSpan,
        brimThick: 0.015 * S,
        bandBotY: 0.016 * S,
        bandTopY: 0.062 * S,
        rEyelet: 0.011 * S,
        rConcho: 0.018 * S,
        rStar: 0.036 * S
    });

    const matFelt = makeMat('mat_hat_felt', 'primary_surface', {
        color: pal.felt, roughness: 0.78, metalness: 0.02, microKind: 'leather', aoMode: 'warm', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_hat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matLiner = makeMat('mat_hat_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_hat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlume = makeMat('mat_hat_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlumeTip = makeMat('mat_hat_plume_tip', 'cloth_accent', {
        color: pal.plumeTip, roughness: 0.70, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_hat_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.12,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.16,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalBadgeMat = makeCanvasDecal('decal_marshal_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B281B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MARSHAL', w * 0.5, h * 0.5, w * 0.72);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saddle_tan;
        if (matByName.mat_hat_felt) matByName.mat_hat_felt.color.set(p.felt);
        if (matByName.mat_hat_trim) matByName.mat_hat_trim.color.set(p.trim);
        if (matByName.mat_hat_liner) matByName.mat_hat_liner.color.set(p.liner);
        if (matByName.mat_hat_brass) matByName.mat_hat_brass.color.set(p.brass);
        if (matByName.mat_hat_plume) matByName.mat_hat_plume.color.set(p.plume);
        if (matByName.mat_hat_plume_tip) matByName.mat_hat_plume_tip.color.set(p.plumeTip);
        if (matByName.mat_hat_gem) {
            matByName.mat_hat_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_hat_gem, p.gem, 0.16);
            setNightEmissive(matByName.mat_hat_gem, p.gem, 1.35);
        }
    });

    const evalBrimWave = (theta) => {
        const sAbs = Math.abs(Math.sin(theta));
        const sideCurl = Math.pow(sAbs, 1.55);
        const frontDip = Math.max(0, Math.cos(theta));
        const backLift = Math.max(0, -Math.cos(theta));
        const curlAmp = (0.036 + foldAmount * 0.056) * S;
        const dipAmp = (0.024 - foldAmount * 0.005) * S;
        const backAmp = (0.014 + foldAmount * 0.012) * S;
        const outerY = sideCurl * curlAmp - frontDip * dipAmp + backLift * backAmp;
        const spanMod = 1.0 + frontDip * 0.12 + backLift * 0.05 - sideCurl * 0.04;
        return { outerY, spanMod, sideCurl, frontDip, backLift };
    };

    const crownPts = lodSeg(24, 16);
    const makeCrownStationProfile = (rx, rz, frontPinch, topCrease) => {
        const pts = [];
        for (let i = 0; i < crownPts; i++) {
            const a = (i / crownPts) * Math.PI * 2;
            const sx = Math.sin(a);
            const cz = Math.cos(a);
            const pinchFactor = frontPinch * Math.max(0, cz) * Math.pow(Math.abs(sx), 1.4);
            const x = sx * rx * (1.0 - pinchFactor);
            const z = cz * rz * (1.0 - topCrease * 0.04 * (1 - Math.abs(cz)));
            pts.push([x, z]);
        }
        return pts;
    };

    const crownPath = [
        [0, 0.0, 0],
        [0, L.crownH * 0.28, 0],
        [0, L.crownH * 0.62, 0],
        [0, L.crownH * 0.88, 0],
        [0, L.crownH, 0]
    ];
    const crownStations = [
        { t: 0.0, profile: makeCrownStationProfile(L.rCrownX, L.rCrownZ, 0.0, 0.0) },
        { t: 0.28, profile: makeCrownStationProfile(L.rCrownX * 0.96, L.rCrownZ * 0.97, 0.04, 0.0) },
        { t: 0.62, profile: makeCrownStationProfile(L.rCrownX * 0.89, L.rCrownZ * 0.92, 0.15, 0.2) },
        { t: 0.88, profile: makeCrownStationProfile(L.rCrownX * 0.78, L.rCrownZ * 0.84, 0.22, 0.6) },
        { t: 1.0, profile: makeCrownStationProfile(L.rCrownX * 0.64, L.rCrownZ * 0.72, 0.20, 1.0) }
    ];
    const crownOuter = markNamedPart(makeMesh('crown_outer', makeLoftSurface(crownPath, crownStations, {
        tubularSeg: lodSeg(18, 12), radialSeg: crownPts, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }), matFelt));
    animGroup.add(crownOuter);

    const linerProfile = [
        [0, L.crownH * 0.42],
        [L.rInnerX * 0.72, L.crownH * 0.40],
        [L.rInnerX * 0.95, L.crownH * 0.22],
        [L.rInnerX, 0.002 * S],
        [0, 0.002 * S]
    ];
    const crownLiner = makeMesh('crown_inner_liner', makeLatheProfile(linerProfile, lodSeg(20, 14), [1, 1, L.rInnerZ / L.rInnerX]), matLiner, false);
    animGroup.add(crownLiner);

    const sweatbandPts = [];
    const bandSegs = lodSeg(28, 18);
    for (let i = 0; i < bandSegs; i++) {
        const a = (i / bandSegs) * Math.PI * 2;
        sweatbandPts.push([Math.sin(a) * (L.rInnerX + 0.002 * S), 0.011 * S, Math.cos(a) * (L.rInnerZ + 0.002 * S)]);
    }
    const sweatbandMesh = makeMesh('sweatband_ring', makeTaperedTube(sweatbandPts, 0.010 * S, bandSegs, 8, {
        closed: true, profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0]
    }), matTrim, false);
    animGroup.add(sweatbandMesh);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ridgePts = [
            [sgn * L.rCrownX * 0.34, L.crownH * 0.84, L.rCrownZ * 0.62],
            [sgn * L.rCrownX * 0.48, L.crownH * 0.99, L.rCrownZ * 0.26],
            [sgn * L.rCrownX * 0.50, L.crownH * 1.03, -L.rCrownZ * 0.14],
            [sgn * L.rCrownX * 0.42, L.crownH * 0.96, -L.rCrownZ * 0.52],
            [sgn * L.rCrownX * 0.24, L.crownH * 0.82, -L.rCrownZ * 0.74]
        ];
        const ridgeRadii = [0.022 * S, 0.032 * S, 0.034 * S, 0.030 * S, 0.020 * S];
        const ridgeMesh = markNamedPart(makeMesh(`crown_crease_ridge_${tag}`, makeTaperedTube(ridgePts, ridgeRadii, lodSeg(14, 10), 8, {
            profile: 'round', capEnds: true
        }), matFelt));
        animGroup.add(ridgeMesh);
        if (idx === 0) {
            const backSeamPts = [
                [0, L.bandTopY - 0.008 * S, -L.rCrownZ * 0.99],
                [0, L.crownH * 0.50, -L.rCrownZ * 0.94],
                [0, L.crownH * 0.86, -L.rCrownZ * 0.82]
            ];
            animGroup.add(makeMesh('crown_back_seam', makeTaperedTube(backSeamPts, [0.008 * S, 0.007 * S, 0.006 * S], 10, 6, {
                profile: 'd_trim', normalHint: [0, 0, -1], capEnds: true
            }), matTrim));
        }
    }

    const brimSegs = lodSeg(32, 20);
    const brimPath = [];
    const brimStations = [];
    const pipingPts = [];
    for (let i = 0; i < brimSegs; i++) {
        const theta = (i / brimSegs) * Math.PI * 2;
        const sx = Math.sin(theta);
        const cz = Math.cos(theta);
        const { outerY, spanMod } = evalBrimWave(theta);
        const rBaseX = L.rCrownX - 0.006 * S;
        const rBaseZ = L.rCrownZ - 0.006 * S;
        const wLocal = L.brimW * spanMod;
        const midOff = wLocal * 0.44;
        brimPath.push([sx * (rBaseX + midOff), 0.008 * S + outerY * 0.42, cz * (rBaseZ + midOff)]);
        pipingPts.push([sx * (rBaseX + wLocal + 0.003 * S), 0.009 * S + outerY, cz * (rBaseZ + wLocal + 0.003 * S)]);

        const yIn = -outerY * 0.42;
        const yMid = outerY * 0.04;
        const yOut = outerY * 0.58;
        const rIn = -midOff - 0.018 * S;
        const rMid = 0.0;
        const rOut = wLocal - midOff;
        const hT = L.brimThick * 0.5;
        const profile = [
            [yIn + hT * 0.95, rIn],
            [yMid + hT * 0.90, rMid],
            [yOut + hT * 0.78, rOut - 0.008 * S],
            [yOut + hT * 0.35, rOut + 0.004 * S],
            [yOut - hT * 0.35, rOut + 0.004 * S],
            [yOut - hT * 0.78, rOut - 0.008 * S],
            [yMid - hT * 0.90, rMid],
            [yIn - hT * 0.95, rIn]
        ];
        brimStations.push({ t: i / brimSegs, profile });
    }
    const brimMesh = markNamedPart(makeMesh('hat_brim', makeLoftSurface(brimPath, brimStations, {
        tubularSeg: brimSegs, radialSeg: 8, closed: true, normalHint: [0, 1, 0]
    }), matFelt));
    animGroup.add(brimMesh);

    const pipingMesh = markNamedPart(makeMesh('brim_edge_piping', makeTaperedTube(pipingPts, 0.0075 * S, brimSegs, 8, {
        closed: true, profile: 'round'
    }), matTrim));
    animGroup.add(pipingMesh);

    const bandPts = [];
    const braidTopPts = [];
    const braidBotPts = [];
    const bandMidY = (L.bandBotY + L.bandTopY) * 0.5;
    for (let i = 0; i < bandSegs; i++) {
        const a = (i / bandSegs) * Math.PI * 2;
        const sx = Math.sin(a);
        const cz = Math.cos(a);
        const rx = L.rCrownX * 0.985 + 0.006 * S;
        const rz = L.rCrownZ * 0.988 + 0.006 * S;
        bandPts.push([sx * rx, bandMidY, cz * rz]);
        braidTopPts.push([sx * (rx + 0.003 * S), L.bandTopY + 0.002 * S, cz * (rz + 0.003 * S)]);
        braidBotPts.push([sx * (rx + 0.004 * S), L.bandBotY - 0.001 * S, cz * (rz + 0.004 * S)]);
    }
    animGroup.add(markNamedPart(makeMesh('hatband_leather', makeTaperedTube(bandPts, 0.011 * S, bandSegs, 8, {
        closed: true, profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0]
    }), matTrim)));
    animGroup.add(makeMesh('hatband_braid_top', makeTaperedTube(braidTopPts, 0.0055 * S, bandSegs, 6, { closed: true }), matBrass));
    animGroup.add(makeMesh('hatband_braid_bot', makeTaperedTube(braidBotPts, 0.0055 * S, bandSegs, 6, { closed: true }), matTrim));

    const buckleGroup = markNamedPart(makeGroup('hatband_buckle_group'));
    buckleGroup.position.set(L.rCrownX + 0.009 * S, bandMidY, 0.022 * S);
    buckleGroup.rotation.y = Math.PI * 0.5 - 0.12;
    const buckleOuter = [
        [-0.024 * S, -0.022 * S], [0.024 * S, -0.022 * S],
        [0.024 * S, 0.022 * S], [-0.024 * S, 0.022 * S]
    ];
    const buckleHole = [
        [-0.013 * S, -0.012 * S], [0.013 * S, -0.012 * S],
        [0.013 * S, 0.012 * S], [-0.013 * S, 0.012 * S]
    ];
    buckleGroup.add(makeMesh('hatband_buckle_frame', makeBeveledExtrude(buckleOuter, 0.010 * S, 0.003 * S, {
        axis: 'z', cornerRadius: 0.006 * S, holes: [buckleHole]
    }), matBrass));
    const buckleProng = makeMesh('hatband_buckle_prong', makeRoundedBox(0.026 * S, 0.006 * S, 0.008 * S, 0.002 * S, 2, 2.4), matBrass);
    buckleProng.position.set(0.002 * S, 0, 0.003 * S);
    const keeperLoop = makeMesh('hatband_keeper_loop', makeRoundedBox(0.014 * S, 0.048 * S, 0.016 * S, 0.004 * S, 2, 2.4), matTrim);
    keeperLoop.position.set(-0.036 * S, 0, -0.002 * S);
    const tailTip = makeMesh('hatband_tail_tip', makeRoundedBox(0.026 * S, 0.030 * S, 0.010 * S, 0.004 * S, 2, 2.5), matBrass);
    tailTip.position.set(-0.062 * S, 0, -0.004 * S);
    buckleGroup.add(buckleProng, keeperLoop, tailTip);
    animGroup.add(buckleGroup);

    const eyeletGeo = makeLatheProfile([
        [0, 0], [L.rEyelet, 0], [L.rEyelet * 1.15, 0.004 * S],
        [L.rEyelet * 0.65, 0.007 * S], [0, 0.005 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, zOff] of [-0.028 * S, 0.028 * S].entries()) {
            const eyelet = makeMesh(`vent_eyelet_${tag}_${idx + 1}`, eyeletGeo, matBrass, false);
            eyelet.position.set(sgn * (L.rCrownX * 0.90), L.crownH * 0.56, zOff);
            eyelet.rotation.z = sgn > 0 ? -Math.PI * 0.5 - 0.16 : Math.PI * 0.5 + 0.16;
            animGroup.add(eyelet);
        }
    }

    const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', animGroup, [L.rCrownX * 0.84, L.bandBotY + 0.012 * S, -L.rCrownZ * 0.66], {
        role: 'cord_tassel', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
    }));
    const tasselOffset = makeOffsetGroup(tasselPivot, 'tassel_offset', { rot: [0.06 * foldAmount, 0, -0.10 * foldAmount] });
    tasselOffset.add(makeMesh('stampede_cord_knot', makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.008 * S, 2, 2.5), matTrim));
    const cordPts = [
        [0, 0, 0],
        [0.024 * S, 0.006 * S, -0.024 * S],
        [0.056 * S, 0.012 * S, -0.056 * S],
        [0.088 * S, -0.004 * S, -0.082 * S]
    ];
    const tasselRig = makeSkinnedTube('stampede_cord_tail', cordPts, [0.006 * S, 0.0055 * S, 0.005 * S, 0.0045 * S], matTrim, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselOffset, pinRoot: true, tubularSeg: 12, radialSeg: 6
    });
    const agletGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0.004 * S], [0.0085 * S, 0.018 * S], [0.005 * S, 0.026 * S], [0, 0.028 * S]
    ], 8);
    const agletMain = makeMesh('stampede_aglet_main', agletGeo, matBrass, false);
    agletMain.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
    agletMain.rotation.set(Math.PI * 0.55, 0, -0.45);
    tasselRig.tipBone.add(agletMain);

    const agletShort = makeMesh('stampede_aglet_side', agletGeo, matBrass, false);
    agletShort.position.set(0.036 * S, 0.004 * S, -0.044 * S);
    agletShort.rotation.set(Math.PI * 0.5, 0, -0.65);
    tasselOffset.add(agletShort);

    if (hasSheriffStar) {
        const starGroup = markNamedPart(makeGroup('sheriff_star_group'));
        starGroup.position.set(0, bandMidY + 0.006 * S, L.rCrownZ + 0.010 * S);
        starGroup.rotation.x = -0.10;

        const starPts = [];
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 + Math.PI / 6;
            const rad = i % 2 === 0 ? L.rStar : L.rStar * 0.48;
            starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        const starMesh = makeMesh('sheriff_star_badge', makeBeveledExtrude(starPts, 0.010 * S, 0.0025 * S, {
            axis: 'z', bevelSegments: 2
        }), matBrass);
        const starRing = makeMesh('sheriff_star_ring', makeLatheProfile([
            [0, 0], [L.rStar * 0.54, 0], [L.rStar * 0.56, 0.009 * S], [L.rStar * 0.42, 0.012 * S], [0, 0.011 * S]
        ], 16), matBrass);
        starRing.rotation.x = Math.PI * 0.5;
        starRing.position.set(0, 0, 0.002 * S);

        const starGem = makeMesh('sheriff_star_gem', makeLatheProfile([
            [0, 0], [L.rStar * 0.24, 0], [L.rStar * 0.20, 0.007 * S], [0, 0.010 * S]
        ], 12), matGem, false);
        starGem.rotation.x = Math.PI * 0.5;
        starGem.position.set(0, 0, 0.008 * S);

        starGroup.add(starMesh, starRing, starGem);
        animGroup.add(starGroup);

        mountSurfaceDecal('sheriff_star_decal', starRing, decalBadgeMat, [L.rStar * 0.84, L.rStar * 0.84], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: starGroup
        });

        const conchoGeo = makeLatheProfile([
            [0, 0], [L.rConcho, 0], [L.rConcho * 0.92, 0.006 * S], [L.rConcho * 0.45, 0.009 * S], [0, 0.010 * S]
        ], 12, [1.15, 1.0, 0.85]);
        const conchoGemGeo = makeLatheProfile([
            [0, 0], [L.rConcho * 0.36, 0], [L.rConcho * 0.28, 0.005 * S], [0, 0.007 * S]
        ], 10);
        const conchoAngles = [-Math.PI * 0.28, -Math.PI * 0.62, Math.PI * 0.82, Math.PI * 0.28];
        for (const [idx, ang] of conchoAngles.entries()) {
            const cGroup = makeGroup(`hatband_concho_${idx + 1}`);
            const rx = L.rCrownX + 0.009 * S;
            const rz = L.rCrownZ + 0.009 * S;
            cGroup.position.set(Math.sin(ang) * rx, bandMidY, Math.cos(ang) * rz);
            cGroup.rotation.y = ang;
            const cDisk = makeMesh(`hatband_concho_plate_${idx + 1}`, conchoGeo, matBrass, false);
            cDisk.rotation.x = Math.PI * 0.5;
            const cGem = makeMesh(`hatband_concho_gem_${idx + 1}`, conchoGemGeo, matGem, false);
            cGem.rotation.x = Math.PI * 0.5;
            cGem.position.set(0, 0, 0.006 * S);
            cGroup.add(cDisk, cGem);
            animGroup.add(cGroup);
        }

        const plumePivot = markNamedPart(mountPivotAtLocal('crest_plume_pivot', animGroup, [L.rCrownX + 0.008 * S, bandMidY + 0.014 * S, -0.026 * S], {
            role: 'hat_plume', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
        }));
        const plumeOffset = makeOffsetGroup(plumePivot, 'plume_offset', { rot: [-0.08 * foldAmount, 0, -0.14 - 0.12 * foldAmount] });
        plumeOffset.add(makeMesh('plume_clasp', makeRoundedBox(0.014 * S, 0.026 * S, 0.020 * S, 0.004 * S, 2, 2.5), matBrass));

        const plumePts = [
            [0, 0, 0],
            [0.014 * S, 0.058 * S, -0.022 * S],
            [0.026 * S, 0.118 * S, -0.054 * S],
            [0.032 * S, 0.172 * S, -0.094 * S]
        ];
        const plumeRig = makeSkinnedTube('plume_rachis', plumePts, [0.0055 * S, 0.0045 * S, 0.0035 * S, 0.002 * S], matBrass, {
            boneCount: 3, bonePrefix: 'plume', parent: plumeOffset, pinRoot: true, tubularSeg: 12, radialSeg: 6
        });

        const featherMain = makeMesh('plume_vane_main', makeFeatherGeo(0.155 * S, 0.044 * S, 0.007 * S, {
            side: 'l', droop: 0.018 * S, style: 'avian_organic'
        }), matPlume);
        featherMain.position.set(0, 0.014 * S, -0.006 * S);
        featherMain.rotation.set(-Math.PI * 0.42, -0.22, -0.16);
        plumeRig.bones[0].add(featherMain);

        const featherAccent = makeMesh('plume_vane_accent', makeFeatherGeo(0.115 * S, 0.034 * S, 0.006 * S, {
            side: 'l', droop: 0.014 * S, style: 'plume_phoenix'
        }), matPlumeTip);
        featherAccent.position.set(0.006 * S, 0.020 * S, -0.016 * S);
        featherAccent.rotation.set(-Math.PI * 0.36, -0.35, -0.28);
        plumeRig.bones[1].add(featherAccent);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_hat_crown', type: 'box', parentNode: animGroup,
        center: [0, L.crownH * 0.52, 0],
        halfExtents: [L.rCrownX, L.crownH * 0.52, L.rCrownZ],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_hat_brim', type: 'box', parentNode: animGroup,
        center: [0, 0.028 * S, 0.008 * S],
        halfExtents: [L.rCrownX + L.brimW, 0.038 * S, L.rCrownZ + L.brimW * 1.1],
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