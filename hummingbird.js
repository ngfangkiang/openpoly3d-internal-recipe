// Asset: hummingbird | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Ruby-Throated Hummingbird — Hovering Avian Flyer with 3-Stage Z-Fold Plumage & Iridescent Gorget

export const meta = {
    id: 'hummingbird',
    name: 'Ruby-Throated Hummingbird',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hovering_flyer', 'nectar_feeder'],
    sceneTags: ['bird', 'hummingbird', 'avian', 'flyer', 'tropical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ruby_emerald', options: ['ruby_emerald', 'sapphire_violet', 'sunfire_topaz'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.62, max: 0.84, step: 0.06 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.38, min: 1.12, max: 1.66, step: 0.12 },
        tailStyle: { type: 'select', group: 'structure', default: 'forked_plume', options: ['fan_short', 'forked_plume', 'racket_streamers'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ruby-Throated Emerald',
            values: { colorway: 'ruby_emerald', accentColor: '', bodyLength: 0.72, wingSpan: 1.38, tailStyle: 'forked_plume', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bee Hummingbird',
            values: { colorway: 'sapphire_violet', accentColor: '', bodyLength: 0.62, wingSpan: 1.12, tailStyle: 'fan_short', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Spatuletail',
            values: { colorway: 'sunfire_topaz', accentColor: '', bodyLength: 0.84, wingSpan: 1.66, tailStyle: 'racket_streamers', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Moonlit Nectar Glow',
            values: { colorway: 'sapphire_violet', accentColor: '#00E5FF', bodyLength: 0.74, wingSpan: 1.44, tailStyle: 'forked_plume', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emerald Streamer',
            values: { colorway: 'ruby_emerald', accentColor: '#FF3B6B', bodyLength: 0.68, wingSpan: 1.54, tailStyle: 'racket_streamers', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['kingfisher_diver', 'monarch_butterfly', 'hibiscus_nectar_bloom', 'scarlet_macaw'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft,
        buildCreatureFacialFeatures, evalCreatureHeadPoint, buildCreatureTail,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeTaperedTube, makeCurvedPatch, makeLatheProfile,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ruby_emerald', 'sapphire_violet', 'sunfire_topaz'], 'ruby_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.62, 0.84, 0.72);
    const wingSpan = clamp(options.wingSpan, 1.12, 1.66, 1.38);
    const tailStyle = pick(options.tailStyle, ['fan_short', 'forked_plume', 'racket_streamers'], 'forked_plume');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, tailStyle, nightMode, scale: S });

    const PALETTES = {
        ruby_emerald: {
            plumage: '#1F8A5B',
            secondary: '#155E4E',
            primary: '#2B3540',
            wingTip: '#1E293B',
            belly: '#F4F1E6',
            gorget: '#E62E5C',
            eyeIris: '#2B1B12'
        },
        sapphire_violet: {
            plumage: '#246BCE',
            secondary: '#3D3B8E',
            primary: '#242938',
            wingTip: '#1A1F36',
            belly: '#EEF4FA',
            gorget: '#9D4EDD',
            eyeIris: '#1D1829'
        },
        sunfire_topaz: {
            plumage: '#D97724',
            secondary: '#B84A27',
            primary: '#362D2A',
            wingTip: '#291E1C',
            belly: '#FFF5E1',
            gorget: '#FF9E2C',
            eyeIris: '#261810'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ruby_emerald;
    const gorgetHex = resolveHex(accentColor, pal.gorget);

    const wingHalf = (wingSpan * 0.5 - 0.10) * S;
    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.145 * S,
        chestRy: 0.165 * S,
        headLen: 0.215 * S,
        craniumW: 0.175 * S,
        craniumH: 0.162 * S,
        snoutW: 0.068 * S,
        snoutH: 0.058 * S,
        beakLen: 0.35 * S,
        wingSpan: wingSpan * S,
        scapulaX: 0.125 * S,
        scapulaY: 0.072 * S,
        scapulaZ: 0.075 * S,
        humerusLen: wingHalf * 0.30,
        radiusLen: wingHalf * 0.34,
        manusLen: wingHalf * 0.36,
        tailBaseLen: 0.18 * S,
        rBeakBase: 0.022 * S,
        rTarsus: 0.011 * S
    });

    const matPlumage = makeMat('mat_hb_plumage', 'primary_surface', {
        color: pal.plumage, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72,
        clearcoat: 0.32, clearcoatRoughness: 0.24, microKind: 'scales'
    });
    const matSecondary = makeMat('mat_hb_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.42, metalness: 0.32, hdrMetalness: 0.58,
        microKind: 'cloth_fold'
    });
    const matPrimary = makeMat('mat_hb_primary_feather', 'secondary_trim', {
        color: pal.primary, roughness: 0.56, metalness: 0.14, microKind: 'cloth_fold'
    });
    const matWingTip = makeMat('mat_hb_wing_tip', 'cloth_accent', {
        color: pal.wingTip, roughness: 0.38, metalness: 0.36, microKind: 'cloth_fold'
    });
    const matBelly = makeMat('mat_hb_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBeak = makeMat('mat_hb_beak', 'metal_hardware', {
        color: '#252930', roughness: 0.16, metalness: 0.18
    });
    const matBand = makeMat('mat_hb_leg_band', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.85
    });
    const matGorget = makeMat('mat_hb_gorget', 'emissive_core', {
        color: gorgetHex, roughness: 0.14, metalness: 0.48, hdrMetalness: 0.78,
        clearcoat: 0.5, clearcoatRoughness: 0.12,
        emissive: gorgetHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gorgetHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gorgetHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ruby_emerald;
        const g = rHex(applied.accentColor, p.gorget);
        if (matByName.mat_hb_plumage) matByName.mat_hb_plumage.color.set(p.plumage);
        if (matByName.mat_hb_secondary) matByName.mat_hb_secondary.color.set(p.secondary);
        if (matByName.mat_hb_primary_feather) matByName.mat_hb_primary_feather.color.set(p.primary);
        if (matByName.mat_hb_wing_tip) matByName.mat_hb_wing_tip.color.set(p.wingTip);
        if (matByName.mat_hb_belly) matByName.mat_hb_belly.color.set(p.belly);
        if (matByName.mat_hb_gorget) {
            matByName.mat_hb_gorget.color.set(g);
            setDayEmissive(matByName.mat_hb_gorget, g, 0.28);
            setNightEmissive(matByName.mat_hb_gorget, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.28, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.75, 0.54, 0.025 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.20, bellyFlat: 0.03
    });
    const torsoMesh = markNamedPart(makeMesh('hummingbird_torso', torsoSpec.makeTorsoGeo(), matPlumage));
    bodyOffset.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.54);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.48);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.62, 0.010 * S, 1 / (sMid.rx * 1.02), 0.35 / S, { oval: 0.88 });
    const bellyMesh = makeMesh('hummingbird_belly_down', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.004 * S, -0.02 * S);
    bodyOffset.add(bellyMesh);
    bellyGeo.dispose();

    const mantleGeo = makeCurvedPatch(sMid.rx * 1.24, L.len * 0.52, 0.009 * S, 1 / (sMid.rx * 1.15), 0.28 / S, { oval: 0.84 });
    const mantleMesh = makeMesh('hummingbird_dorsal_mantle', mantleGeo, matSecondary);
    mantleMesh.rotation.x = -Math.PI * 0.5;
    mantleMesh.position.set(0, sMid.topY - 0.003 * S, -0.04 * S);
    bodyOffset.add(mantleMesh);
    mantleGeo.dispose();

    const breastBibGeo = makeCurvedPatch(sFront.rx * 1.18, 0.13 * S, 0.008 * S, 1 / (sFront.rx * 1.10), 0.45 / S, { oval: 0.82 });
    const breastBib = makeMesh('hummingbird_breast_bib', breastBibGeo, matGorget);
    breastBib.rotation.x = 0.68;
    breastBib.position.set(0, sFront.botY + 0.035 * S, L.halfL * 0.58);
    bodyOffset.add(breastBib);
    breastBibGeo.dispose();

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matPlumage, {
        scale: S,
        zNeck: L.halfL * 0.80,
        embedChest: 0.055 * S,
        embedHead: 0.038 * S,
        neckH: 0.125 * S,
        neckFwd: 0.075 * S,
        rBase: L.chestRy * 0.54,
        rMid: 0.068 * S,
        rTip: 0.058 * S,
        aspect: 0.94,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'hummingbird_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck',
        limitsDeg: { x: [-28, 32], y: [-38, 38], z: [-18, 18] }
    });
    markNamedPart(neckRes.neckPivot);

    const gorgetUs = [0.22, 0.44, 0.66, 0.84];
    for (const [gi, u] of gorgetUs.entries()) {
        const pt = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.003 * S);
        const wScale = 0.068 * S * (1.12 - u * 0.24);
        const gGeo = makeFeatherGeo(0.062 * S, wScale, 0.008 * S, { segL: 3, ringPts: 6, droop: 0.012 * S, style: 'avian_organic' });
        const gMesh = makeMesh(`hummingbird_gorget_scale_${gi}`, gGeo, matGorget);
        gMesh.position.set(pt.localPos[0], pt.localPos[1], pt.localPos[2]);
        gMesh.rotation.set(pt.rotX + 1.38, 0, 0);
        pt.bone.add(gMesh);
        gGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));

    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.008 * S
    };
    const headMesh = markNamedPart(makeMesh('hummingbird_head', makeCreatureHeadLoft(headSpec), matPlumage));
    headPivot.add(headMesh);
    buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matPlumage, primary: matPlumage, trim: matBeak, horn: matBeak },
        { archetypeRole: 'avian_raptor', irisColor: pal.eyeIris, eyeRadius: 0.036 * S, hasArticulatedJaw: false }
    );

    const beakStartZ = L.headLen * 0.56;
    const beakTipZ = beakStartZ + L.beakLen;
    const beakTipY = -0.028 * S;

    const cereGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rBeakBase * 1.48, -0.014 * S],
        [L.rBeakBase * 1.36, 0.014 * S],
        [L.rBeakBase * 0.96, 0.040 * S],
        [0, 0.044 * S]
    ], 10, [1.0, 1.0, 0.92]);
    const cereMesh = makeMesh('hummingbird_beak_cere', cereGeo, matBeak);
    cereMesh.rotation.x = Math.PI * 0.5;
    cereMesh.position.set(0, -0.004 * S, beakStartZ + 0.012 * S);
    headPivot.add(cereMesh);
    cereGeo.dispose();

    const upperBeakPts = [
        [0, 0.004 * S, beakStartZ],
        [0, 0.001 * S, beakStartZ + L.beakLen * 0.35],
        [0, -0.010 * S, beakStartZ + L.beakLen * 0.72],
        [0, beakTipY, beakTipZ]
    ];
    const upperBeakGeo = makeTaperedTube(upperBeakPts, [L.rBeakBase, L.rBeakBase * 0.62, L.rBeakBase * 0.34, 0.0032 * S], 12, 8);
    headPivot.add(markNamedPart(makeMesh('hummingbird_beak_upper', upperBeakGeo, matBeak)));
    upperBeakGeo.dispose();

    const lowerBeakPts = [
        [0, -0.014 * S, beakStartZ + 0.008 * S],
        [0, -0.013 * S, beakStartZ + L.beakLen * 0.35],
        [0, -0.019 * S, beakStartZ + L.beakLen * 0.72],
        [0, beakTipY - 0.002 * S, beakTipZ - 0.018 * S]
    ];
    const lowerBeakGeo = makeTaperedTube(lowerBeakPts, [L.rBeakBase * 0.76, L.rBeakBase * 0.46, L.rBeakBase * 0.25, 0.0026 * S], 10, 8);
    headPivot.add(makeMesh('hummingbird_beak_lower', lowerBeakGeo, matBeak));
    lowerBeakGeo.dispose();

    const crownConfigs = [
        { u: 0.22, ang: 0, len: 0.095 * S, w: 0.036 * S, pitch: -0.42, yaw: 0.04, mat: matGorget },
        { u: 0.36, ang: 18, len: 0.078 * S, w: 0.030 * S, pitch: -0.34, yaw: 0.14, mat: matSecondary },
        { u: 0.36, ang: -18, len: 0.074 * S, w: 0.028 * S, pitch: -0.32, yaw: -0.12, mat: matSecondary }
    ];
    for (const [ci, cfg] of crownConfigs.entries()) {
        const pt = evalCreatureHeadPoint(headSpec, cfg.u, cfg.ang, -0.008 * S);
        const fGeo = makeFeatherGeo(cfg.len, cfg.w, 0.006 * S, { segL: 4, ringPts: 6, droop: 0.016 * S, style: 'plume_phoenix' });
        const fMesh = makeMesh(`hummingbird_crown_plume_${ci}`, fGeo, cfg.mat);
        fMesh.position.set(pt[0], pt[1], pt[2]);
        fMesh.rotation.set(cfg.pitch, Math.PI + cfg.yaw, (rand() - 0.5) * 0.08);
        headPivot.add(fMesh);
        fGeo.dispose();
    }

    const cheekPt = evalCreatureHeadPoint(headSpec, 0.46, 62, -0.006 * S);
    const cheekGeo = makeFeatherGeo(0.068 * S, 0.024 * S, 0.006 * S, { segL: 3, ringPts: 6, droop: 0.010 * S, side: 'l', style: 'avian_organic' });
    const cheekPlume = makeMesh('hummingbird_cheek_tuft_l', cheekGeo, matGorget);
    cheekPlume.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
    cheekPlume.rotation.set(0.24, Math.PI + 0.42, -0.18);
    headPivot.add(cheekPlume);
    cheekGeo.dispose();

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: [sgn * L.scapulaX, L.scapulaY, L.scapulaZ],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: 0.06
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matPrimary,
            covert: matPlumage,
            secondary: matSecondary,
            tip: matWingTip,
            frame: matPlumage
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 7,
            primaryCount: 8,
            chordScale: 0.90
        });

        const footX = sgn * 0.044 * S;
        const footY = sRear.botY + 0.018 * S;
        const footZ = -0.08 * S;
        const legGeo = makeTaperedTube([
            [footX, footY + 0.028 * S, footZ],
            [footX, footY - 0.032 * S, footZ + 0.022 * S],
            [footX, footY - 0.048 * S, footZ + 0.048 * S]
        ], [L.rTarsus * 1.25, L.rTarsus * 0.95, L.rTarsus * 0.75], 6, 6);
        bodyOffset.add(makeMesh(`hummingbird_tarsus_${side}`, legGeo, matBeak));
        legGeo.dispose();

        for (const [ti, toeSpread] of [-0.014 * S, 0, 0.014 * S].entries()) {
            const toeGeo = makeTaperedTube([
                [footX, footY - 0.046 * S, footZ + 0.044 * S],
                [footX + toeSpread, footY - 0.052 * S, footZ + 0.066 * S],
                [footX + toeSpread * 1.15, footY - 0.062 * S, footZ + 0.072 * S]
            ], [0.006 * S, 0.0045 * S, 0.0025 * S], 5, 5);
            bodyOffset.add(makeMesh(`hummingbird_toe_${side}_${ti}`, toeGeo, matBeak));
            toeGeo.dispose();
        }
    }

    const bandGeo = makeLatheProfile([
        [L.rTarsus * 1.15, -0.009 * S],
        [L.rTarsus * 1.65, -0.009 * S],
        [L.rTarsus * 1.65, 0.009 * S],
        [L.rTarsus * 1.15, 0.009 * S]
    ], 10);
    const legBand = makeMesh('hummingbird_wildlife_band_l', bandGeo, matBand);
    legBand.position.set(0.044 * S, sRear.botY - 0.012 * S, -0.060 * S);
    legBand.rotation.x = 0.45;
    bodyOffset.add(legBand);
    bandGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matPlumage, {
        scale: S,
        style: 'terrestrial',
        name: 'hummingbird_tail_base',
        length: L.tailBaseLen,
        rBase: 0.068 * S,
        rMid: 0.046 * S,
        rTip: 0.026 * S,
        boneCount: 2,
        bonePrefix: 'tail',
        limitsDeg: { x: [-35, 35], y: [-30, 30] }
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_fan', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 28], y: [-24, 24] } });
    }

    const tAnchor = tailRes.caudalAnchorLocal;
    const tailSpecs = tailStyle === 'fan_short'
        ? [-0.36, -0.18, 0, 0.18, 0.36].map((ang, i) => ({
            ang, len: (0.24 - Math.abs(ang) * 0.08) * S, w: 0.064 * S, mat: i === 2 ? matPlumage : matSecondary
        }))
        : tailStyle === 'forked_plume'
            ? [-0.46, -0.30, -0.14, 0, 0.14, 0.30, 0.46].map((ang, i) => ({
                ang,
                len: (0.24 + Math.abs(ang) * 0.42) * S,
                w: (0.056 - Math.abs(ang) * 0.018) * S,
                mat: (i === 0 || i === 6) ? matWingTip : (i === 3 ? matPlumage : matSecondary)
            }))
            : [-0.32, -0.16, 0, 0.16, 0.32].map((ang, i) => ({
                ang, len: (0.26 - Math.abs(ang) * 0.06) * S, w: 0.058 * S, mat: i === 2 ? matPlumage : matSecondary
            }));

    for (const [fi, fSpec] of tailSpecs.entries()) {
        const fGeo = makeFeatherGeo(fSpec.len, fSpec.w, 0.007 * S, {
            segL: 5, ringPts: 6, droop: 0.018 * S,
            side: fSpec.ang >= 0 ? 'l' : 'r',
            style: tailStyle === 'forked_plume' ? 'plume_phoenix' : 'avian_organic'
        });
        const fMesh = makeMesh(`hummingbird_tail_feather_${fi}`, fGeo, fSpec.mat);
        fMesh.position.set(tAnchor[0] + Math.sin(fSpec.ang) * 0.018 * S, tAnchor[1] + Math.abs(fSpec.ang) * 0.008 * S, tAnchor[2] + 0.020 * S);
        fMesh.rotation.set(-0.14, Math.PI + fSpec.ang, fSpec.ang * 0.16);
        tailRes.tipBone.add(fMesh);
        fGeo.dispose();
    }

    if (tailStyle === 'racket_streamers') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shaftPts = [
                [tAnchor[0] + sgn * 0.016 * S, tAnchor[1] + 0.004 * S, tAnchor[2] + 0.018 * S],
                [tAnchor[0] + sgn * 0.065 * S, tAnchor[1] - 0.022 * S, tAnchor[2] - 0.18 * S],
                [tAnchor[0] + sgn * 0.145 * S, tAnchor[1] - 0.045 * S, tAnchor[2] - 0.38 * S],
                [tAnchor[0] + sgn * 0.195 * S, tAnchor[1] - 0.032 * S, tAnchor[2] - 0.54 * S]
            ];
            const shaftGeo = makeTaperedTube(shaftPts, [0.0065 * S, 0.0045 * S, 0.0038 * S, 0.0035 * S], 12, 6);
            tailRes.tipBone.add(makeMesh(`hummingbird_streamer_shaft_${side}`, shaftGeo, matPrimary));
            shaftGeo.dispose();

            const tipPt = shaftPts[3];
            const racketGeo = makeFeatherGeo(0.145 * S, 0.095 * S, 0.008 * S, {
                segL: 5, ringPts: 6, droop: 0.008 * S, side, tipSharpness: 0.25, style: 'plume_phoenix'
            });
            const racketMesh = makeMesh(`hummingbird_streamer_racket_${side}`, racketGeo, matGorget);
            racketMesh.position.set(tipPt[0], tipPt[1], tipPt[2] + 0.012 * S);
            racketMesh.rotation.set(-0.08, Math.PI + sgn * 0.24, sgn * 0.22);
            tailRes.tipBone.add(racketMesh);
            racketGeo.dispose();
        }
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, 0.03 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, beakTipY, beakTipZ], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_hummingbird_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_hummingbird_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_hummingbird_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((L.chestRx * 2.35).toFixed(4))
        }
    });
}