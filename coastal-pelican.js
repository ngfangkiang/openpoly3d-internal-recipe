// Asset: coastal_pelican | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Coastal harbor pelican flyer with 3-stage Z-fold avian plumage, hinged gular pouch, and optional nautical gear.

export const meta = {
    id: 'coastal_pelican',
    name: 'Coastal Harbor Pelican',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'articulated_wings', 'hinged_pouch'],
    sceneTags: ['pelican', 'bird', 'avian', 'coastal', 'harbor', 'flyer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coastal_white', options: ['coastal_white', 'brown_pelican', 'rose_lagoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.88, min: 1.50, max: 2.30, step: 0.10 },
        wingFold: { type: 'number', group: 'proportion', default: 0.12, min: 0.0, max: 0.85, step: 0.05 },
        hasHarborGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harbor Pelican',
            values: { colorway: 'coastal_white', accentColor: '', wingSpan: 1.88, wingFold: 0.12, hasHarborGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tucked Glider',
            values: { colorway: 'brown_pelican', accentColor: '', wingSpan: 1.50, wingFold: 0.65, hasHarborGear: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Albatross Span',
            values: { colorway: 'coastal_white', accentColor: '#D4A24C', wingSpan: 2.30, wingFold: 0.05, hasHarborGear: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Beacon Scout',
            values: { colorway: 'rose_lagoon', accentColor: '#FF9E2C', wingSpan: 1.96, wingFold: 0.22, hasHarborGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Brown Pelican',
            values: { colorway: 'brown_pelican', accentColor: '#00E5FF', wingSpan: 2.10, wingFold: 0.45, hasHarborGear: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['coastal_seagull', 'harbor_lighthouse_beacon', 'wooden_fishing_skiff', 'harbor_crab_trap'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, buildCreatureFacialFeatures, evalCreatureHeadPoint,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_white', 'brown_pelican', 'rose_lagoon'], 'coastal_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.50, 2.30, 1.88);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.12);
    const hasHarborGear = options.hasHarborGear !== undefined ? Boolean(options.hasHarborGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, hasHarborGear, nightMode, scale: S });

    const PALETTES = {
        coastal_white: {
            plumage: '#F4EFE4', belly: '#FFF9EE', covert: '#DCE3E8', tip: '#2C3440',
            beak: '#E89B2D', pouch: '#F3B749', beakTip: '#C95A2B', feet: '#E08A28',
            cloth: '#2B4C73', brass: '#D4A24C', iris: '#2B8C82', glow: '#FF9E2C', fish: '#94B8C9'
        },
        brown_pelican: {
            plumage: '#7C6855', belly: '#E5DEC9', covert: '#5D4E41', tip: '#2F2925',
            beak: '#B88948', pouch: '#5A686E', beakTip: '#8E4A2E', feet: '#5C544B',
            cloth: '#B83B44', brass: '#D4A24C', iris: '#D99438', glow: '#00E5FF', fish: '#A2C4D4'
        },
        rose_lagoon: {
            plumage: '#F4D8DC', belly: '#FFF2F4', covert: '#CA7382', tip: '#3B2F46',
            beak: '#EE9E4A', pouch: '#F7BF6E', beakTip: '#C84B52', feet: '#E48952',
            cloth: '#2B7A78', brass: '#D4A24C', iris: '#3B82D6', glow: '#FF3B6B', fish: '#8CC4D6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = wingSpan * 0.5 * S;
    const armBudget = Math.max(0.48 * S, halfSpan - 0.16 * S);

    const L = strictLayout({
        S,
        bodyLen: 0.86 * S,
        halfL: 0.43 * S,
        chestRx: 0.21 * S,
        chestRy: 0.23 * S,
        neckH: 0.26 * S,
        neckFwd: 0.18 * S,
        headLen: 0.28 * S,
        craniumW: 0.19 * S,
        craniumH: 0.18 * S,
        beakLen: 0.46 * S,
        pouchDepth: 0.155 * S,
        wingSpan: wingSpan * S,
        wingFold,
        humerusLen: armBudget * 0.34,
        radiusLen: armBudget * 0.36,
        manusLen: armBudget * 0.30,
        tailLen: 0.24 * S,
        hasHarborGear: hasHarborGear ? 1 : 0
    });

    const matPlumage = makeMat('mat_pelican_plumage', 'organic_skin', { color: pal.plumage, roughness: 0.86, metalness: 0.02, aoMode: 'warm' });
    const matBelly = makeMat('mat_pelican_belly', 'organic_skin', { color: pal.belly, roughness: 0.88, metalness: 0.02, aoMode: 'warm' });
    const matCovert = makeMat('mat_pelican_covert', 'secondary_trim', { color: pal.covert, roughness: 0.84, metalness: 0.02 });
    const matTip = makeMat('mat_pelican_tip', 'secondary_trim', { color: pal.tip, roughness: 0.82, metalness: 0.04 });
    const matBeak = makeMat('mat_pelican_beak', 'primary_surface', { color: pal.beak, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone' });
    const matPouch = makeMat('mat_pelican_pouch', 'organic_skin', { color: pal.pouch, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBeakTip = makeMat('mat_pelican_beak_tip', 'primary_surface', { color: pal.beakTip, roughness: 0.32, metalness: 0.06 });
    const matFeet = makeMat('mat_pelican_feet', 'organic_skin', { color: pal.feet, roughness: 0.56, metalness: 0.02, microKind: 'leather' });
    const matCloth = makeMat('mat_pelican_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_pelican_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matFish = makeMat('mat_pelican_fish', 'primary_surface', { color: pal.fish, roughness: 0.22, metalness: 0.28, microKind: 'scales' });
    const matBeacon = makeMat('mat_pelican_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_pelican_harbor_badge', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            bgColor: pal.cloth, primaryColor: '#FFF6E5', accentColor: pal.brass, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pelican_plumage) matByName.mat_pelican_plumage.color.set(p.plumage);
        if (matByName.mat_pelican_belly) matByName.mat_pelican_belly.color.set(p.belly);
        if (matByName.mat_pelican_covert) matByName.mat_pelican_covert.color.set(p.covert);
        if (matByName.mat_pelican_tip) matByName.mat_pelican_tip.color.set(p.tip);
        if (matByName.mat_pelican_beak) matByName.mat_pelican_beak.color.set(p.beak);
        if (matByName.mat_pelican_pouch) matByName.mat_pelican_pouch.color.set(p.pouch);
        if (matByName.mat_pelican_beak_tip) matByName.mat_pelican_beak_tip.color.set(p.beakTip);
        if (matByName.mat_pelican_feet) matByName.mat_pelican_feet.color.set(p.feet);
        if (matByName.mat_pelican_cloth) matByName.mat_pelican_cloth.color.set(p.cloth);
        if (matByName.mat_pelican_brass) matByName.mat_pelican_brass.color.set(p.brass);
        if (matByName.mat_pelican_fish) matByName.mat_pelican_fish.color.set(p.fish);
        if (matByName.mat_pelican_beacon) {
            matByName.mat_pelican_beacon.color.set(g);
            setDayEmissive(matByName.mat_pelican_beacon, g, 0.18);
            setNightEmissive(matByName.mat_pelican_beacon, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.76, 0.54, 0.025 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.20, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('pelican_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matPlumage));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.42);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.42);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.bodyLen * 0.62, 0.012 * S, 1 / (sMid.rx * 0.98), 0, { oval: 0.88, segX: 8, segY: 8 });
    const bellyMesh = makeMesh('pelican_belly_plumage', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.008 * S, 0.02 * S);
    bodyOffset.add(bellyMesh);
    bellyGeo.dispose();

    const chestTuftGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.92, scaleZ: 0.85, seed: 11 });
    const chestTuft = makeMesh('pelican_chest_tuft', chestTuftGeo, matBelly);
    chestTuft.position.set(0, sFront.cy - sFront.ry * 0.35, L.halfL * 0.66);
    bodyOffset.add(chestTuft);
    chestTuftGeo.dispose();

    const backMantleGeo = makeCurvedPatch(sMid.rx * 1.35, L.bodyLen * 0.52, 0.012 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.82, segX: 8, segY: 8 });
    const backMantle = makeMesh('pelican_back_mantle', backMantleGeo, matCovert);
    backMantle.rotation.x = -Math.PI * 0.5;
    backMantle.position.set(0, sMid.topY - 0.006 * S, -0.04 * S);
    bodyOffset.add(backMantle);
    backMantleGeo.dispose();

    // ---- S-Curved Pelican Neck ----
    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matPlumage, {
        scale: S,
        zNeck: L.halfL * 0.82,
        embedChest: 0.055 * S,
        embedHead: 0.03 * S,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.50,
        rMid: 0.072 * S,
        rTip: 0.062 * S,
        aspect: 1.08,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'pelican_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);

    // Ventral neck plumage crest
    const throatPt = neckRes.evalNeckSurfaceAt(0.45, Math.PI, 0.008 * S);
    const throatPlumeGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 1.05, scaleY: 1.45, scaleZ: 0.68, seed: 23 });
    const throatPlume = makeMesh('pelican_throat_plume', throatPlumeGeo, matBelly);
    throatPlume.position.set(throatPt.localPos[0], throatPt.localPos[1], throatPt.localPos[2]);
    throatPlume.rotation.x = throatPt.rotX;
    throatPt.bone.add(throatPlume);
    throatPlumeGeo.dispose();

    // ---- Head, Iconic Long Bill & Hinged Gular Pouch ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeOffsetGroup(headPivot, 'head_offset', { rot: [0.24, 0, 0] });

    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.095 * S,
        snoutH: 0.075 * S,
        snoutDrop: 0.012 * S
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('pelican_head', headGeo, matPlumage));
    headOffset.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matPlumage, trim: matBeak, horn: matBeakTip
    }, {
        faceHost: headOffset,
        archetypeRole: 'avian_raptor',
        irisColor: pal.iris,
        pupilShape: 'round',
        hasArticulatedJaw: true,
        jawOpenRatio: hasHarborGear ? 0.14 : 0.06
    });

    // Shaggy nape crest feathers (3 layered vanes sweeping backward)
    const crestAngles = [-0.22, 0.0, 0.22];
    for (let i = 0; i < crestAngles.length; i++) {
        const pt = evalCreatureHeadPoint(headSpec, 0.22 + i * 0.06, 180, -0.008 * S);
        const fGeo = makeFeatherGeo((0.105 - i * 0.012) * S, 0.036 * S, 0.012 * S, { droop: 0.22, style: 'avian_organic' });
        const fMesh = makeMesh(`pelican_nape_crest_${i + 1}`, fGeo, i === 1 ? matBelly : matPlumage);
        fMesh.position.set(pt[0], pt[1] + 0.025 * S - i * 0.016 * S, pt[2] + 0.01 * S);
        fMesh.rotation.set(0.32 + i * 0.12, Math.PI + crestAngles[i] * 0.5, crestAngles[i]);
        headOffset.add(fMesh);
        fGeo.dispose();
    }

    // Long flattened pelican upper bill (culmen + broad maxilla)
    const upperBillGeo = makeTaperedTube(
        [
            [0, 0.012 * S, L.headLen * 0.34],
            [0, 0.008 * S, L.headLen * 0.72],
            [0, 0.000 * S, L.headLen * 0.42 + L.beakLen * 0.65],
            [0, -0.012 * S, L.headLen * 0.42 + L.beakLen * 0.96]
        ],
        [0.056 * S, 0.048 * S, 0.042 * S, 0.026 * S],
        12, 8,
        { profile: 'd_trim', aspect: 0.52, normalHint: [0, 1, 0] }
    );
    headOffset.add(markNamedPart(makeMesh('pelican_upper_bill', upperBillGeo, matBeak)));
    upperBillGeo.dispose();

    // Raised dorsal culmen ridge along top of upper bill
    const culmenGeo = makeTaperedTube(
        [
            [0, 0.036 * S, L.headLen * 0.40],
            [0, 0.024 * S, L.headLen * 0.42 + L.beakLen * 0.52],
            [0, 0.004 * S, L.headLen * 0.42 + L.beakLen * 0.94]
        ],
        [0.016 * S, 0.013 * S, 0.009 * S],
        10, 6,
        { profile: 'round' }
    );
    headOffset.add(makeMesh('pelican_bill_culmen', culmenGeo, matBeakTip));
    culmenGeo.dispose();

    // Signature hooked nail at tip of upper bill
    const hookZ = L.headLen * 0.42 + L.beakLen * 0.95;
    const hookGeo = makeTaperedTube(
        [
            [0, -0.004 * S, hookZ - 0.02 * S],
            [0, -0.018 * S, hookZ + 0.022 * S],
            [0, -0.046 * S, hookZ + 0.016 * S]
        ],
        [0.018 * S, 0.014 * S, 0.005 * S],
        8, 6
    );
    headOffset.add(makeMesh('pelican_bill_hook', hookGeo, matBeakTip));
    hookGeo.dispose();

    // Hinged lower mandible & bulbous pleated gular pouch
    const jawHost = face?.jawHost || headOffset;
    const jawOriginZ = face?.jawPivot ? L.headLen * 0.12 : 0;
    const beakReachFromJaw = (L.headLen * 0.42 + L.beakLen * 0.92) - jawOriginZ;

    // Twin side mandibular rami framing the pouch
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ramusGeo = makeTaperedTube(
            [
                [sgn * 0.044 * S, -0.012 * S, 0.02 * S],
                [sgn * 0.046 * S, -0.020 * S, beakReachFromJaw * 0.48],
                [sgn * 0.026 * S, -0.024 * S, beakReachFromJaw * 0.88],
                [0, -0.022 * S, beakReachFromJaw]
            ],
            [0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S],
            10, 6
        );
        jawHost.add(makeMesh(`pelican_mandible_rim_${side}`, ramusGeo, matBeak));
        ramusGeo.dispose();
    }

    // Deep sculpted gular pouch (soft expandable vinyl scoop)
    const pouchGeo = makeSmoothBlob(1.0, {
        wSeg: 14, hSeg: 10, amp: 0.035,
        scaleX: 0.068 * S, scaleY: L.pouchDepth * 0.62, scaleZ: beakReachFromJaw * 0.47, seed: 37
    });
    const pouchMesh = markNamedPart(makeMesh('pelican_gular_pouch', pouchGeo, matPouch));
    pouchMesh.position.set(0, -L.pouchDepth * 0.46, beakReachFromJaw * 0.48);
    pouchMesh.rotation.x = 0.08;
    jawHost.add(pouchMesh);
    pouchGeo.dispose();

    // Longitudinal pouch keel & side pleats for rich silhouette
    const pouchKeelGeo = makeTaperedTube(
        [
            [0, -0.038 * S, 0.04 * S],
            [0, -L.pouchDepth * 0.94, beakReachFromJaw * 0.44],
            [0, -L.pouchDepth * 0.68, beakReachFromJaw * 0.78],
            [0, -0.028 * S, beakReachFromJaw * 0.96]
        ],
        [0.024 * S, 0.032 * S, 0.022 * S, 0.010 * S],
        10, 6
    );
    jawHost.add(makeMesh('pelican_pouch_keel', pouchKeelGeo, matBeak));
    pouchKeelGeo.dispose();

    // ---- 3-Stage Z-Fold Avian Wing Chains & Layered Plumage ----
    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sWing = torsoSpec.evalAtZ(L.halfL * 0.22);
        const scapulaPos = [sgn * (sWing.rx * 0.84), sWing.cy + sWing.ry * 0.34, L.halfL * 0.22];
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: L.wingFold
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matPlumage,
            covert: matCovert,
            tip: matTip,
            frame: matPlumage
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 7,
            primaryCount: 7,
            chordScale: 1.08
        });

        // Shoulder bolster feather cap for smooth torso-to-wing blend
        const bolsterGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.15, scaleY: 0.75, scaleZ: 1.35, seed: side === 'l' ? 41 : 43 });
        const bolster = makeMesh(`pelican_shoulder_bolster_${side}`, bolsterGeo, matCovert);
        bolster.position.set(sgn * 0.02 * S, 0.01 * S, 0);
        chain.shoulderHost.add(bolster);
        bolsterGeo.dispose();

        // Wing OBB collider on elbow pivot
        addCollider({
            name: `col_pelican_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            center: [sgn * L.radiusLen * 0.55, 0, -0.06 * S],
            halfExtents: [L.radiusLen * 0.72, 0.055 * S, 0.17 * S],
            rot: [0, sgn * -0.18, 0],
            layer: 'creature'
        });

        wingChains[side] = chain;
    }

    // ---- Skinned Tail & Fanned Rectrix Feathers ----
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matPlumage, {
        scale: S,
        style: 'terrestrial',
        name: 'pelican_tail_root',
        zAttach: -L.halfL * 0.80,
        length: L.tailLen,
        droopY: -0.03 * S,
        rBase: 0.082 * S,
        rMid: 0.056 * S,
        rTip: 0.028 * S,
        boneCount: 2,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_rudder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-30, 30] } });
    }

    const tailFanAngles = [-0.46, -0.23, 0.0, 0.23, 0.46];
    for (let i = 0; i < tailFanAngles.length; i++) {
        const ang = tailFanAngles[i];
        const isEdge = i === 0 || i === tailFanAngles.length - 1;
        const lenF = (isEdge ? 0.20 : 0.235) * S;
        const fGeo = makeFeatherGeo(lenF, 0.062 * S, 0.012 * S, { droop: 0.08, side: ang >= 0 ? 'l' : 'r', style: 'avian_organic' });
        const fMesh = makeMesh(`pelican_tail_feather_${i + 1}`, fGeo, isEdge ? matTip : matCovert);
        fMesh.position.set(ang * 0.04 * S, (i % 2 === 0 ? 0.005 : -0.003) * S, 0.02 * S);
        fMesh.rotation.set(0.06, Math.PI + ang, 0);
        tailRes.tipBone.add(fMesh);
        fGeo.dispose();
    }

    // ---- Tucked Webbed Coastal Feet ----
    const webPts = [
        [-0.018 * S, 0],
        [-0.062 * S, 0.115 * S],
        [-0.026 * S, 0.102 * S],
        [0, 0.132 * S],
        [0.026 * S, 0.102 * S],
        [0.062 * S, 0.115 * S],
        [0.018 * S, 0]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPos = [sgn * (sRear.rx * 0.62), sRear.botY + 0.025 * S, -L.halfL * 0.34];
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, hipPos, {
            role: 'tucked_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 45], z: [-15, 15] }
        }));
        const legOff = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [0.35, 0, sgn * 0.08] });

        const tarsusGeo = makeTaperedTube([[0, 0.02 * S, 0.01 * S], [0, -0.065 * S, -0.075 * S], [0, -0.085 * S, -0.145 * S]], [0.022 * S, 0.016 * S, 0.014 * S], 8, 6);
        legOff.add(makeMesh(`pelican_tarsus_${side}`, tarsusGeo, matFeet));
        tarsusGeo.dispose();

        const webGeo = makeBeveledExtrude(webPts, 0.014 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 });
        const webMesh = makeMesh(`pelican_webbed_foot_${side}`, webGeo, matFeet);
        webMesh.position.set(0, -0.086 * S, -0.135 * S);
        webMesh.rotation.set(0.18, Math.PI, 0);
        legOff.add(webMesh);
        webGeo.dispose();

        // Asymmetric brass coastal research band on left leg
        if (side === 'l' && hasHarborGear) {
            const bandGeo = makeLatheProfile([
                [0, -0.016 * S], [0.021 * S, -0.016 * S], [0.022 * S, 0], [0.021 * S, 0.016 * S], [0, 0.016 * S]
            ], 12);
            const bandMesh = makeMesh('pelican_leg_band_l', bandGeo, matBrass);
            bandMesh.position.set(0, -0.056 * S, -0.068 * S);
            bandMesh.rotation.x = 0.78;
            legOff.add(bandMesh);
            bandGeo.dispose();
        }
    }

    // ---- Harbor Gear (Hero Asymmetry + Structure Toggle + Localized Night Beacon) ----
    if (hasHarborGear) {
        // 1. Jaunty tilted maritime cap on crown (asymmetric roll)
        const capGroup = makeOffsetGroup(headOffset, 'pelican_harbor_cap', {
            rot: [-0.14, 0.08, -0.22],
            pos: [-0.012 * S, L.craniumH * 0.56, 0.02 * S]
        });
        const capCrownGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.072 * S, 0.024 * S], [0.084 * S, 0.062 * S], [0.062 * S, 0.078 * S], [0, 0.082 * S]
        ], 14);
        capGroup.add(makeMesh('pelican_cap_crown', capCrownGeo, matCloth));
        capCrownGeo.dispose();

        const capBandGeo = makeLatheProfile([
            [0, 0.004 * S], [0.075 * S, 0.004 * S], [0.077 * S, 0.024 * S], [0, 0.024 * S]
        ], 14);
        capGroup.add(makeMesh('pelican_cap_band', capBandGeo, matBrass));
        capBandGeo.dispose();

        const brimGeo = makeRoundedBox(0.115 * S, 0.016 * S, 0.085 * S, 0.007 * S, { segments: 2, smoothness: 2.3 });
        const brim = makeMesh('pelican_cap_brim', brimGeo, matTip);
        brim.position.set(0, 0.008 * S, 0.058 * S);
        brim.rotation.x = 0.14;
        capGroup.add(brim);
        brimGeo.dispose();

        // 2. Cozy harbor neckerchief around base of neck + brass harbor medallion with circular anchor decal
        const collarPos = neckRes.evalNeckSurfaceAt(0.18, Math.PI, 0.012 * S);
        const scarfGeo = makeTaperedTube(
            [
                [-0.085 * S, 0.02 * S, -0.02 * S],
                [-0.065 * S, -0.015 * S, 0.055 * S],
                [0, -0.032 * S, 0.078 * S],
                [0.065 * S, -0.015 * S, 0.055 * S],
                [0.085 * S, 0.02 * S, -0.02 * S]
            ],
            [0.022 * S, 0.028 * S, 0.032 * S, 0.028 * S, 0.022 * S],
            14, 8
        );
        const scarfMesh = makeMesh('pelican_harbor_scarf', scarfGeo, matCloth);
        scarfMesh.position.set(0, collarPos.inPivotPos[1] + 0.01 * S, collarPos.inPivotPos[2] - 0.05 * S);
        neckRes.neckPivot.add(scarfMesh);
        scarfGeo.dispose();

        const rMedallion = 0.036 * S;
        const medallionGeo = makeLatheProfile([
            [0, -0.008 * S], [rMedallion, -0.008 * S], [rMedallion * 1.04, 0], [rMedallion, 0.008 * S], [0, 0.008 * S]
        ], 16);
        const medallionMesh = makeMesh('pelican_harbor_medallion', medallionGeo, matBrass);
        medallionMesh.rotation.x = Math.PI * 0.5;
        medallionMesh.position.set(0, collarPos.inPivotPos[1] - 0.026 * S, collarPos.inPivotPos[2] + 0.048 * S);
        neckRes.neckPivot.add(medallionMesh);
        medallionGeo.dispose();

        mountSurfaceDecal('pelican_medallion_anchor_decal', medallionMesh, badgeDecalMat, [rMedallion * 1.72, rMedallion * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        // Localized harbor beacon charm hanging asymmetrically on right side of scarf (<= 10% emissive budget)
        const beaconCageGeo = makeLatheProfile([
            [0, -0.026 * S], [0.018 * S, -0.026 * S], [0.022 * S, -0.014 * S], [0.022 * S, 0.014 * S], [0.016 * S, 0.024 * S], [0, 0.026 * S]
        ], 10);
        const beaconMesh = makeMesh('pelican_harbor_beacon', beaconCageGeo, matBeacon, false);
        beaconMesh.position.set(-0.048 * S, collarPos.inPivotPos[1] - 0.044 * S, collarPos.inPivotPos[2] + 0.032 * S);
        neckRes.neckPivot.add(beaconMesh);
        beaconCageGeo.dispose();

        const beaconCapGeo = makeLatheProfile([
            [0, 0.016 * S], [0.023 * S, 0.016 * S], [0.018 * S, 0.030 * S], [0, 0.034 * S]
        ], 10);
        const beaconCap = makeMesh('pelican_beacon_cap', beaconCapGeo, matBrass);
        beaconCap.position.copy(beaconMesh.position);
        neckRes.neckPivot.add(beaconCap);
        beaconCapGeo.dispose();

        // 3. Shiny silver sardine tail peeking asymmetrically out of the right side of the gular pouch
        const fishGroup = makeOffsetGroup(jawHost, 'pelican_catch_fish', {
            rot: [0.18, -0.52, -0.25],
            pos: [-0.042 * S, -0.026 * S, beakReachFromJaw * 0.52]
        });
        const fishBodyGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.62, scaleY: 0.85, scaleZ: 2.4, seed: 59 });
        fishGroup.add(makeMesh('pelican_sardine_body', fishBodyGeo, matFish));
        fishBodyGeo.dispose();

        const fishTailPts = [
            [0, 0], [-0.042 * S, 0.045 * S], [-0.014 * S, 0.008 * S], [-0.042 * S, -0.045 * S]
        ];
        const fishTailGeo = makeBeveledExtrude(fishTailPts, 0.009 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });
        const fishTail = makeMesh('pelican_sardine_tail', fishTailGeo, matCovert);
        fishTail.position.set(0, 0, -0.072 * S);
        fishTail.rotation.y = Math.PI;
        fishGroup.add(fishTail);
        fishTailGeo.dispose();
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('head_top', headOffset, [0, L.craniumH * 0.68, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawHost, [0, -0.02 * S, beakReachFromJaw * 0.96], [0, 0, 0], { accepts: ['vfx_breath', 'pickup'] });

    addAutoCollider([torsoMesh, bellyMesh], {
        name: 'col_pelican_body',
        type: 'capsule',
        axis: 'z',
        parentNode: bodyOffset,
        layer: 'creature'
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
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((L.chestRx * 2.4).toFixed(4))
        }
    });
}