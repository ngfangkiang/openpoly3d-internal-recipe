// Asset: peacock | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Grounded royal peacock with articulated S-neck, 3-stage Z-fold avian wings, digitigrade legs, and 3-tier iridescent ocelli tail fan.
export const meta = {
    id: 'peacock',
    name: 'Royal Indian Peacock',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ground', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['avian_creature', 'display_train_fan', 'foldable_wings'],
    sceneTags: ['bird', 'peacock', 'animal', 'wild', 'avian', 'ornamental', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'indian_blue', options: ['indian_blue', 'emerald_green', 'albino_pearl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trainFanSpread: { type: 'number', group: 'proportion', default: 0.88, min: 0.15, max: 1.0, step: 0.05 },
        wingFold: { type: 'number', group: 'proportion', default: 0.72, min: 0.0, max: 0.95, step: 0.05 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Display Peacock', values: { colorway: 'indian_blue', accentColor: '', trainFanSpread: 0.88, wingFold: 0.72, hasCrownCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Resting Peahen', values: { colorway: 'emerald_green', accentColor: '', trainFanSpread: 0.15, wingFold: 0.90, hasCrownCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Plume Sovereign', values: { colorway: 'indian_blue', accentColor: '#E8B838', trainFanSpread: 1.0, wingFold: 0.25, hasCrownCrest: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Astral Peacock', values: { colorway: 'indian_blue', accentColor: '#00E5FF', trainFanSpread: 0.92, wingFold: 0.65, hasCrownCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pearl Gliding Peacock', values: { colorway: 'albino_pearl', accentColor: '#8FD3F4', trainFanSpread: 0.45, wingFold: 0.05, hasCrownCrest: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tropical_toucan', 'garden_koi_pond', 'palace_stone_lantern', 'golden_pheasant'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof, makeConformedSaddlePad,
        makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['indian_blue', 'emerald_green', 'albino_pearl'], 'indian_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trainFanSpread = clamp(options.trainFanSpread, 0.15, 1.0, 0.88);
    const wingFold = clamp(options.wingFold, 0.0, 0.95, 0.72);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, trainFanSpread, wingFold, hasCrownCrest, nightMode, scale: S });

    const PALETTES = {
        indian_blue: {
            neck: '#1B4FA8',
            teal: '#1D7A5F',
            covert: '#B58438',
            wingPrimary: '#A45A32',
            bronze: '#D4A24C',
            ocellus: '#00D4C8',
            pupil: '#15255E',
            beak: '#D8C7A6',
            leg: '#565D66',
            claw: '#2B3038',
            cheek: '#FFF6E5',
            eye: '#261C15'
        },
        emerald_green: {
            neck: '#1E7F52',
            teal: '#2D8A56',
            covert: '#C68836',
            wingPrimary: '#9E542B',
            bronze: '#DCA84A',
            ocellus: '#7CE838',
            pupil: '#183C4A',
            beak: '#CFC09E',
            leg: '#4E5650',
            claw: '#282E2A',
            cheek: '#F6E8B8',
            eye: '#241B12'
        },
        albino_pearl: {
            neck: '#F2EFE9',
            teal: '#E6E2D8',
            covert: '#DDD4C4',
            wingPrimary: '#D2C8B6',
            bronze: '#E0C68A',
            ocellus: '#8FD3F4',
            pupil: '#5A7F9A',
            beak: '#E8D5B7',
            leg: '#C8B8A4',
            claw: '#9E8E7A',
            cheek: '#FFFFFF',
            eye: '#3B2C24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.indian_blue;
    const glowHex = resolveHex(accentColor, pal.ocellus);

    const L = strictLayout({
        S,
        len: 0.54 * S,
        halfL: 0.27 * S,
        chestRx: 0.15 * S,
        chestRy: 0.17 * S,
        hipY: 0.41 * S,
        upperLegLen: 0.16 * S,
        lowerLegLen: 0.21 * S,
        footDrop: 0.036 * S,
        legSpreadX: 0.072 * S,
        neckH: 0.26 * S,
        headLen: 0.175 * S,
        craniumW: 0.108 * S,
        craniumH: 0.102 * S,
        humerusLen: 0.18 * S,
        radiusLen: 0.21 * S,
        manusLen: 0.17 * S,
        trainLen: (0.58 + 0.34 * trainFanSpread) * S,
        fanHalfAngleRad: (0.28 + 1.08 * trainFanSpread),
        fanPitchRad: (0.08 + 1.24 * trainFanSpread),
        tailBaseLen: 0.22 * S,
        trainFanSpread,
        wingFold,
        hasCrownCrest
    });

    const matNeck = makeMat('mat_peacock_neck', 'primary_surface', {
        color: pal.neck, roughness: 0.34, metalness: 0.22, clearcoat: 0.32, clearcoatRoughness: 0.26, aoMode: 'cool'
    });
    const matTeal = makeMat('mat_peacock_teal', 'primary_surface', {
        color: pal.teal, roughness: 0.38, metalness: 0.18, clearcoat: 0.24, clearcoatRoughness: 0.30, aoMode: 'warm'
    });
    const matCovert = makeMat('mat_peacock_covert', 'secondary_trim', {
        color: pal.covert, roughness: 0.54, metalness: 0.14, microKind: 'cloth_fold'
    });
    const matWingPrimary = makeMat('mat_peacock_wing_primary', 'secondary_trim', {
        color: pal.wingPrimary, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matBronze = makeMat('mat_peacock_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.78
    });
    const matBeak = makeMat('mat_peacock_beak', 'organic_skin', {
        color: pal.beak, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeg = makeMat('mat_peacock_leg', 'organic_skin', {
        color: pal.leg, roughness: 0.78, metalness: 0.02, microKind: 'scales'
    });
    const matClaw = makeMat('mat_peacock_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.48, metalness: 0.06, microKind: 'horn_bone'
    });
    const matCheek = makeMat('mat_peacock_cheek', 'organic_skin', {
        color: pal.cheek, roughness: 0.46, metalness: 0.02
    });
    const matOcellusCore = makeMat('mat_peacock_ocellus_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matOcellusDecal = makeCanvasDecal('mat_peacock_ocellus_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.48;
        ctx.clearRect(0, 0, w, h);
        const outerGrad = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r);
        outerGrad.addColorStop(0, '#E8B838');
        outerGrad.addColorStop(0.72, '#B58438');
        outerGrad.addColorStop(1, '#5A3A18');
        ctx.fillStyle = outerGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#1D7A5F';
        ctx.beginPath();
        ctx.ellipse(cx, cy + r * 0.02, r * 0.74, r * 0.80, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.ellipse(cx, cy + r * 0.05, r * 0.52, r * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.pupil;
        ctx.beginPath();
        ctx.ellipse(cx, cy + r * 0.12, r * 0.28, r * 0.30, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx - r * 0.12, cy - r * 0.04, r * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.18, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.indian_blue;
        const g = rHex(applied.accentColor, p.ocellus);
        if (matByName.mat_peacock_neck) matByName.mat_peacock_neck.color.set(p.neck);
        if (matByName.mat_peacock_teal) matByName.mat_peacock_teal.color.set(p.teal);
        if (matByName.mat_peacock_covert) matByName.mat_peacock_covert.color.set(p.covert);
        if (matByName.mat_peacock_wing_primary) matByName.mat_peacock_wing_primary.color.set(p.wingPrimary);
        if (matByName.mat_peacock_bronze) matByName.mat_peacock_bronze.color.set(p.bronze);
        if (matByName.mat_peacock_beak) matByName.mat_peacock_beak.color.set(p.beak);
        if (matByName.mat_peacock_leg) matByName.mat_peacock_leg.color.set(p.leg);
        if (matByName.mat_peacock_claw) matByName.mat_peacock_claw.color.set(p.claw);
        if (matByName.mat_peacock_cheek) matByName.mat_peacock_cheek.color.set(p.cheek);
        if (matByName.mat_peacock_ocellus_core) {
            matByName.mat_peacock_ocellus_core.color.set(g);
            setDayEmissive(matByName.mat_peacock_ocellus_core, g, 0.22);
            setNightEmissive(matByName.mat_peacock_ocellus_core, g, 1.55);
        }
        if (matByName.mat_peacock_ocellus_decal) {
            setDayEmissive(matByName.mat_peacock_ocellus_decal, g, 0.12);
            setNightEmissive(matByName.mat_peacock_ocellus_decal, g, 1.15);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-20, 20] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.74, 0.56, 0.025 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.18, bellyFlat: 0.06
    });
    const torsoMesh = markNamedPart(makeMesh('peacock_torso', torsoSpec.makeTorsoGeo(), matNeck));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.42);
    const breastGeo = makeCurvedPatch(sFront.rx * 1.48, L.len * 0.46, 0.010 * S, 1 / (sFront.rx * 1.05), 0.35 / S, { oval: 0.88 });
    const breastMesh = makeMesh('peacock_breast_bib', breastGeo, matNeck);
    breastMesh.rotation.x = Math.PI * 0.44;
    breastMesh.position.set(0, sFront.botY + 0.018 * S, L.halfL * 0.36);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.48, L.halfL * 0.46, {
        segZ: 10, segA: 14, spanAngleDeg: 108, thickness: 0.008 * S, clearance: 0.004 * S
    });
    bodyOffset.add(markNamedPart(makeMesh('peacock_back_mantle', mantleGeo, matCovert)));
    mantleGeo.dispose();

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matNeck, {
        scale: S,
        zNeck: L.halfL * 0.80,
        embedChest: 0.055 * S,
        embedHead: 0.025 * S,
        neckH: L.neckH,
        neckFwd: 0.10 * S,
        rBase: L.chestRy * 0.52,
        rMid: 0.050 * S,
        rTip: 0.042 * S,
        aspect: 1.08,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'peacock_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);

    if (L.hasCrownCrest) {
        const ruffAnchor = neckRes.evalNeckAt(0.10, 0);
        const ruffPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const rRing = 0.078 * S;
            ruffPts.push([Math.sin(ang) * rRing, Math.cos(ang) * 0.012 * S, Math.cos(ang) * rRing]);
        }
        const ruffGeo = makeTaperedTube(ruffPts, 0.014 * S, 16, 6, { closed: true });
        const ruffMesh = makeMesh('peacock_neck_ruff', ruffGeo, matTeal);
        ruffMesh.position.set(ruffAnchor.localPos[0], ruffAnchor.localPos[1], ruffAnchor.localPos[2]);
        ruffAnchor.bone.add(ruffMesh);
        ruffGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeOffsetGroup(headPivot, 'head_offset', { rot: [0.24, 0, 0] });

    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.046 * S,
        snoutH: 0.044 * S,
        snoutDrop: 0.014 * S
    };
    const headMesh = markNamedPart(makeMesh('peacock_head', makeCreatureHeadLoft(headSpec), matNeck));
    headOffset.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matNeck, trim: matBeak, horn: matBeak
    }, {
        faceHost: headOffset,
        archetypeRole: 'avian_raptor',
        irisColor: pal.eye,
        pupilShape: 'round',
        eyeRadius: 0.022 * S,
        hasArticulatedJaw: true
    });

    const beakGeo = makeTaperedTube(
        [[0, -0.008 * S, L.headLen * 0.56], [0, -0.012 * S, L.headLen * 0.84], [0, -0.026 * S, L.headLen * 1.04]],
        [0.022 * S, 0.015 * S, 0.003 * S], 8, 8, { aspect: 0.88, normalHint: [0, 1, 0] }
    );
    headOffset.add(markNamedPart(makeMesh('peacock_beak_upper', beakGeo, matBeak)));
    beakGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.54, sgn * 82, 0.002 * S);
        const cheekGeo = makeCurvedPatch(0.036 * S, 0.020 * S, 0.004 * S, 0.5 / S, 0.3 / S, { oval: 0.92 });
        const cheekMesh = makeMesh(`peacock_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matCheek);
        cheekMesh.position.set(cheekPt[0], cheekPt[1] - 0.004 * S, cheekPt[2]);
        cheekMesh.rotation.y = sgn * Math.PI * 0.48;
        headOffset.add(cheekMesh);
        cheekGeo.dispose();
    }

    if (L.hasCrownCrest) {
        const crownBase = evalCreatureHeadPoint(headSpec, 0.30, 0, -0.010 * S);
        const crestCount = 7;
        for (let i = 0; i < crestCount; i++) {
            const frac = (i / (crestCount - 1)) * 2 - 1;
            const spreadX = frac * 0.038 * S;
            const asymLift = i === 0 ? 0.010 * S : 0;
            const crestH = (0.092 - Math.abs(frac) * 0.016) * S + asymLift;
            const shaftGeo = makeTaperedTube(
                [
                    [crownBase[0], crownBase[1], crownBase[2]],
                    [crownBase[0] + spreadX * 0.55, crownBase[1] + crestH * 0.58, crownBase[2] - 0.012 * S],
                    [crownBase[0] + spreadX, crownBase[1] + crestH, crownBase[2] - 0.028 * S]
                ],
                [0.0032 * S, 0.0022 * S, 0.0018 * S], 6, 5
            );
            headOffset.add(makeMesh(`peacock_crest_shaft_${i}`, shaftGeo, matBronze));
            shaftGeo.dispose();

            const tipGeo = makeFeatherGeo(0.030 * S, 0.018 * S, 0.0045 * S, { segL: 4, ringPts: 6, style: 'plume_phoenix' });
            const tipMesh = makeMesh(`peacock_crest_tip_${i}`, tipGeo, i % 2 === 0 ? matOcellusCore : matTeal);
            tipMesh.position.set(crownBase[0] + spreadX, crownBase[1] + crestH, crownBase[2] - 0.028 * S);
            tipMesh.rotation.set(-Math.PI * 0.45, 0, -frac * 0.38);
            headOffset.add(tipMesh);
            tipGeo.dispose();
        }
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapPt = torsoSpec.evalSurfaceAt(L.halfL * 0.32, sgn * (74 * Math.PI / 180), -0.014 * S);
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: scapPt,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: L.wingFold
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);
        buildAvianWingPlumage(chain, {
            primary: matWingPrimary,
            covert: matCovert,
            tip: matNeck,
            frame: matCovert
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 6,
            primaryCount: 7
        });
        wingChains[side] = chain;
    }

    const restAngleXDeg = -10;
    const lowerBendXDeg = 20;
    const legOriginY = -0.055 * S;
    const legLenTotal = L.upperLegLen + L.lowerLegLen;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const limb = makeSkinnedLimb(`peacock_leg_${side}`, matLeg, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.044 * S,
            rJoint: 0.022 * S,
            rEnd: 0.014 * S,
            radialSeg: 8,
            rings: 10,
            origin: [sgn * L.legSpreadX, legOriginY, -0.02 * S],
            restAngleXDeg,
            lowerBendXDeg,
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            isLeg: true,
            parent: bodyPivot
        });
        markNamedPart(limb.upperBone);
        markNamedPart(limb.lowerBone);
        registerJoint(limb.upperBone, limb.jointSpecs.upper);
        registerJoint(limb.lowerBone, limb.jointSpecs.lower);

        const drumGeo = makeConformedLimbCuff(limb, {
            segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.72,
            clearance: 0.010 * S, flareTop: 0.014 * S, flareBot: 0.004 * S
        });
        limb.upperAttachFrame.add(makeMesh(`peacock_thigh_plumage_${side}`, drumGeo, matNeck));
        drumGeo.dispose();

        const footHost = makeGroup(`peacock_foot_host_${side}`);
        footHost.position.set(limb.endLocalPos[0], limb.endLocalPos[1], limb.endLocalPos[2]);
        footHost.rotation.set(limb.endRestRot[0], limb.endRestRot[1], limb.endRestRot[2]);
        limb.lowerBone.add(footHost);

        const footGroup = makeSculptedPawOrHoof(`peacock_foot_${side}`, 'reptile_talon', {
            primary: matLeg, claw: matClaw
        }, { scale: 0.56 * S });
        footGroup.position.set(0, 0.004 * S, 0.018 * S);
        footHost.add(footGroup);

        const spurGeo = makeTaperedTube(
            [[0, 0.055 * S, -0.008 * S], [sgn * -0.010 * S, 0.048 * S, -0.032 * S]],
            [0.006 * S, 0.0018 * S], 5, 5
        );
        footHost.add(makeMesh(`peacock_tarsal_spur_${side}`, spurGeo, matClaw));
        spurGeo.dispose();
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matTeal, {
        scale: S,
        style: 'terrestrial',
        name: 'peacock_tail_base',
        zAttach: -L.halfL * 0.78,
        length: L.tailBaseLen,
        droopY: -0.015 * S,
        rBase: 0.074 * S,
        rMid: 0.054 * S,
        rTip: 0.026 * S,
        boneCount: 2,
        bonePrefix: 'tail',
        pivotName: 'tail_pivot'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-25, 25] } });
    }

    const tailFanPivot = markNamedPart(makeBonePivot('tail_fan_pivot', tailRes.tailPivot, [0, 0.022 * S, -0.035 * S], {
        role: 'tail_display_fan', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-75, 15], y: [-25, 25], z: [-15, 15] }
    }));
    const tailFanOffset = makeOffsetGroup(tailFanPivot, 'tail_fan_offset', { rot: [L.fanPitchRad, 0, 0] });

    const rOuterMed = 0.048 * S;
    const outerMedGeo = makeLatheProfile([
        [0, 0], [rOuterMed * 0.90, 0], [rOuterMed, 0.002 * S],
        [rOuterMed, 0.006 * S], [rOuterMed * 0.88, 0.008 * S], [0, 0.008 * S]
    ], 14, [1.0, 1.0, 1.18]);
    const rInnerMed = 0.036 * S;
    const innerMedGeo = makeLatheProfile([
        [0, 0], [rInnerMed * 0.90, 0], [rInnerMed, 0.002 * S],
        [rInnerMed, 0.006 * S], [rInnerMed * 0.88, 0.008 * S], [0, 0.008 * S]
    ], 12, [1.0, 1.0, 1.15]);
    const rJewel = 0.023 * S;
    const jewelGeo = makeLatheProfile([
        [0, 0], [rJewel, 0.001 * S], [rJewel * 0.85, 0.007 * S], [0, 0.009 * S]
    ], 10, [1.0, 1.0, 1.15]);

    const backCount = 7;
    for (let i = 0; i < backCount; i++) {
        const frac = (i / (backCount - 1)) * 2 - 1;
        const ang = frac * L.fanHalfAngleRad * 0.78;
        const plumeLen = L.trainLen * (0.62 - Math.abs(frac) * 0.14);
        const fGeo = makeFeatherGeo(plumeLen, 0.085 * S, 0.010 * S, { segL: 5, ringPts: 6, droop: 0.02 * S, style: 'avian_organic' });
        const fMesh = makeMesh(`peacock_rectrix_back_${i}`, fGeo, matCovert);
        fMesh.position.set(0, -0.026 * S, 0);
        fMesh.rotation.set(0, Math.PI + ang, 0);
        tailFanOffset.add(fMesh);
        fGeo.dispose();
    }

    const innerCount = 9;
    for (let i = 0; i < innerCount; i++) {
        const frac = (i / (innerCount - 1)) * 2 - 1;
        const ang = frac * L.fanHalfAngleRad * 0.88;
        const plumeLen = L.trainLen * (0.76 - Math.abs(frac) * 0.16);
        const holder = makeGroup(`peacock_plume_inner_${i}`);
        holder.position.set(0, -0.008 * S, 0);
        holder.rotation.set((rand() - 0.5) * 0.03, Math.PI + ang, (rand() - 0.5) * 0.03);
        tailFanOffset.add(holder);

        const fGeo = makeFeatherGeo(plumeLen, 0.095 * S, 0.009 * S, { segL: 5, ringPts: 6, droop: 0.025 * S, style: 'plume_phoenix' });
        holder.add(makeMesh(`peacock_plume_inner_vane_${i}`, fGeo, matTeal));
        fGeo.dispose();

        const med = makeMesh(`peacock_ocellus_inner_med_${i}`, innerMedGeo, matBronze);
        med.position.set(0, 0.007 * S, plumeLen * 0.80);
        holder.add(med);

        const jwl = makeMesh(`peacock_ocellus_inner_jewel_${i}`, jewelGeo, matOcellusCore);
        jwl.position.set(0, 0.013 * S, plumeLen * 0.80);
        jwl.scale.set(0.80, 1.0, 0.80);
        holder.add(jwl);
    }

    const outerCount = 13;
    for (let i = 0; i < outerCount; i++) {
        const frac = (i / (outerCount - 1)) * 2 - 1;
        const ang = frac * L.fanHalfAngleRad;
        const plumeLen = L.trainLen * (1.0 - Math.abs(frac) * 0.24);
        const holder = makeGroup(`peacock_plume_outer_${i}`);
        holder.position.set(0, 0.010 * S, 0);
        holder.rotation.set((rand() - 0.5) * 0.035, Math.PI + ang, (rand() - 0.5) * 0.035);
        tailFanOffset.add(holder);

        const fGeo = makeFeatherGeo(plumeLen, 0.118 * S, 0.009 * S, { segL: 5, ringPts: 6, droop: 0.032 * S, style: 'plume_phoenix' });
        holder.add(makeMesh(`peacock_plume_outer_vane_${i}`, fGeo, matTeal));
        fGeo.dispose();

        const med = makeMesh(`peacock_ocellus_outer_med_${i}`, outerMedGeo, matBronze);
        med.position.set(0, 0.007 * S, plumeLen * 0.83);
        holder.add(med);

        if (Math.abs(i - 6) <= 2) {
            mountSurfaceDecal(`peacock_ocellus_decal_${i}`, med, matOcellusDecal, [rOuterMed * 1.62, rOuterMed * 1.88], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, fitRatio: 0.86, clampToHost: true
            });
        } else {
            const jwl = makeMesh(`peacock_ocellus_outer_jewel_${i}`, jewelGeo, matOcellusCore);
            jwl.position.set(0, 0.013 * S, plumeLen * 0.83);
            holder.add(jwl);
        }
    }

    outerMedGeo.dispose();
    innerMedGeo.dispose();
    jewelGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, 0.015 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.95], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_peacock_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(tailFanOffset, { name: 'col_peacock_train', type: 'box', parentNode: tailFanOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    const wingSpanVal = (L.chestRx + L.humerusLen + L.radiusLen + L.manusLen) * 2;
    const foldedWidthVal = L.chestRx * 2 + 0.12 * S;

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: ({ alignShiftY }) => ({
            wingSpan: Number(wingSpanVal.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number(foldedWidthVal.toFixed(4)),
            legLength: Number(legLenTotal.toFixed(4)),
            hipHeight: Number((L.hipY + alignShiftY).toFixed(4)),
            tailLength: Number(L.trainLen.toFixed(4))
        })
    });
}