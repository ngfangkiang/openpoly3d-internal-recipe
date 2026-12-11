// Asset: woolly_mammoth | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Woolly Mammoth with domed cranium, skinned trunk, sweeping ivory tusks & modular tribal harness.
// Unified hybrid rig (quadruped_creature) with 4-view polish, hero asymmetry & localized night emissive accents.

export const meta = {
    id: 'woolly_mammoth',
    name: 'Woolly Mammoth',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'wildlife_creature'],
    sceneTags: ['mammoth', 'woolly', 'ice_age', 'arctic', 'tundra', 'quadruped', 'wildlife', 'mount'],
    region: ['arctic_tundra'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tundra_russet', options: ['tundra_russet', 'frost_elder', 'obsidian_steppe'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.05, min: 1.80, max: 2.35, step: 0.05 },
        tuskScale: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.35, step: 0.05 },
        harnessTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tundra Russet Mammoth', values: { colorway: 'tundra_russet', accentColor: '', bodyLength: 2.05, tuskScale: 1.05, harnessTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Wild Calf', values: { colorway: 'tundra_russet', accentColor: '', bodyLength: 1.80, tuskScale: 0.75, harnessTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armored War Mammoth', values: { colorway: 'obsidian_steppe', accentColor: '', bodyLength: 2.35, tuskScale: 1.35, harnessTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Frost Spirit Elder', values: { colorway: 'frost_elder', accentColor: '#00E5FF', bodyLength: 2.15, tuskScale: 1.20, harnessTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Caravan Pack Mammoth', values: { colorway: 'frost_elder', accentColor: '#FF9E2C', bodyLength: 2.20, tuskScale: 0.90, harnessTier: 2, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['sabertooth_tiger', 'arctic_explorer_tent', 'viking_war_horn', 'snowy_pine_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, blendSeamNormals, evalCreatureHeadPoint,
        makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tundra_russet', 'frost_elder', 'obsidian_steppe'], 'tundra_russet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.80, 2.35, 2.05);
    const tuskScale = clamp(options.tuskScale, 0.75, 1.35, 1.05);
    const harnessTier = clampInt(options.harnessTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tuskScale, harnessTier, nightMode, scale: S });

    const PALETTES = {
        tundra_russet: {
            fur: '#6E452B', furDark: '#472B1B', furBelly: '#A8825E', skin: '#54433B',
            ivory: '#F2E7D0', cloth: '#B53B38', leather: '#4F321E', wood: '#7E5432',
            bronze: '#C99646', gem: '#FF9E2C', eye: '#3B2314'
        },
        frost_elder: {
            fur: '#8E8B88', furDark: '#5A585B', furBelly: '#D6D2CC', skin: '#5E626B',
            ivory: '#F7F3E8', cloth: '#2F5E8E', leather: '#47362A', wood: '#6A5440',
            bronze: '#B8C4D0', gem: '#00E5FF', eye: '#2C4A63'
        },
        obsidian_steppe: {
            fur: '#3A322F', furDark: '#231E1D', furBelly: '#6D5B4F', skin: '#3D383A',
            ivory: '#E8D9B8', cloth: '#8E2A3A', leather: '#332219', wood: '#5C3C24',
            bronze: '#D4A24C', gem: '#FF5A36', eye: '#5E2C18'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tundra_russet;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.56 * S,
        chestRy: 0.62 * S,
        hipY: 1.24 * S,
        frontZ: bodyLength * 0.28 * S,
        rearZ: -bodyLength * 0.30 * S,
        saddleZ: -0.02 * S,
        headLen: 0.62 * S,
        craniumW: 0.44 * S,
        craniumH: 0.46 * S,
        snoutW: 0.26 * S,
        snoutH: 0.28 * S,
        neckH: 0.16 * S,
        neckFwd: 0.26 * S,
        footClearY: 0.12 * S,
        tuskLen: 1.28 * tuskScale * S,
        rTuskBase: 0.088 * S,
        rFoot: 0.185 * S
    });

    const matFur = makeMat('mat_mammoth_fur', 'organic_skin', {
        color: pal.fur, roughness: 0.88, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matFurDark = makeMat('mat_mammoth_fur_dark', 'secondary_trim', {
        color: pal.furDark, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matFurBelly = makeMat('mat_mammoth_fur_belly', 'organic_skin', {
        color: pal.furBelly, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matSkin = makeMat('mat_mammoth_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.68, metalness: 0.03, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matIvory = makeMat('mat_mammoth_ivory', 'stone_mineral', {
        color: pal.ivory, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matCloth = makeMat('mat_mammoth_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_mammoth_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matWood = makeMat('mat_mammoth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matBronze = makeMat('mat_mammoth_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGem = makeMat('mat_mammoth_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const matBlanketDecal = makeCanvasDecal('mat_mammoth_blanket_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2E7D0';
        ctx2d.lineWidth = Math.max(4, w * 0.025);
        ctx2d.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx2d.fillStyle = '#D4A24C';
        const steps = 6;
        for (let i = 0; i < steps; i++) {
            const cx = w * (0.16 + (i / (steps - 1)) * 0.68);
            ctx2d.beginPath();
            ctx2d.moveTo(cx, h * 0.22);
            ctx2d.lineTo(cx + w * 0.05, h * 0.34);
            ctx2d.lineTo(cx, h * 0.46);
            ctx2d.lineTo(cx - w * 0.05, h * 0.34);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(cx, h * 0.54);
            ctx2d.lineTo(cx + w * 0.05, h * 0.66);
            ctx2d.lineTo(cx, h * 0.78);
            ctx2d.lineTo(cx - w * 0.05, h * 0.66);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { size: 256, roughness: 0.84, metalness: 0.02, transparent: true, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tundra_russet;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_mammoth_fur) matByName.mat_mammoth_fur.color.set(p.fur);
        if (matByName.mat_mammoth_fur_dark) matByName.mat_mammoth_fur_dark.color.set(p.furDark);
        if (matByName.mat_mammoth_fur_belly) matByName.mat_mammoth_fur_belly.color.set(p.furBelly);
        if (matByName.mat_mammoth_skin) matByName.mat_mammoth_skin.color.set(p.skin);
        if (matByName.mat_mammoth_ivory) matByName.mat_mammoth_ivory.color.set(p.ivory);
        if (matByName.mat_mammoth_cloth) matByName.mat_mammoth_cloth.color.set(p.cloth);
        if (matByName.mat_mammoth_leather) matByName.mat_mammoth_leather.color.set(p.leather);
        if (matByName.mat_mammoth_wood) matByName.mat_mammoth_wood.color.set(p.wood);
        if (matByName.mat_mammoth_bronze) matByName.mat_mammoth_bronze.color.set(p.bronze);
        if (matByName.mat_mammoth_gem) {
            matByName.mat_mammoth_gem.color.set(g);
            setDayEmissive(matByName.mat_mammoth_gem, g, 0.22);
            setNightEmissive(matByName.mat_mammoth_gem, g, 1.40);
        }
    });

    // 1. Root & Torso Massing (High Shoulder Hump + Sloping Croup)
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.78, 0.14 * S, {
        proportionMode: 'chibi_steed',
        dorsalRidge: 0.12,
        sternalKeel: 0.08,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.04, flankTuck: 0.06, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('mammoth_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matFur));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // High Mammoth Shoulder Hump (strictly forward of rider seat clearance)
    const humpPos = torsoSpec.evalSurfaceAt(L.frontZ + 0.08 * S, 0, -0.14 * S);
    const humpMesh = markNamedPart(makeMesh('mammoth_shoulder_hump', makeSmoothBlob(0.42 * S, {
        wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.8, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.05, seed: 11
    }), matFurDark));
    humpMesh.position.set(humpPos[0], humpPos[1] + 0.06 * S, humpPos[2]);
    bodyPivot.add(humpMesh);
    blendSeamNormals(humpMesh, null, torsoMesh, null, 0.14 * S);

    // Countershaded Ventral Belly Fur Patch
    const bellyPatch = makeMesh('mammoth_belly_fur', makeCurvedPatch(0.74 * S, L.len * 0.62, 0.035 * S, 1.35, 0.25, { segX: 6, segY: 4, oval: 0.85 }), matFurBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.025 * S, 0.02 * S);
    bodyPivot.add(bellyPatch);

    // Sculpted Scapula & Haunch Muscle Masses + Shaggy Flank Wool Skirt
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scap = makeMesh(`mammoth_scapula_${side}`, makeSmoothBlob(0.28 * S, {
            wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.5, scaleX: 0.72, scaleY: 1.15, scaleZ: 1.02, seed: 21 + sgn
        }), matFur);
        scap.position.set(sgn * (sFront.rx * 0.78), sFront.cy - 0.04 * S, L.frontZ + 0.03 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.12 * S);

        const haunch = makeMesh(`mammoth_haunch_${side}`, makeSmoothBlob(0.26 * S, {
            wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.4, scaleX: 0.74, scaleY: 1.08, scaleZ: 1.10, seed: 31 + sgn
        }), matFur);
        haunch.position.set(sgn * (sRear.rx * 0.76), sRear.cy - 0.06 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.12 * S);

        // Shaggy lower flank wool tufts (3 per side)
        const flankZList = [L.frontZ - 0.06 * S, L.saddleZ, L.rearZ + 0.10 * S];
        for (const [idx, fz] of flankZList.entries()) {
            const sf = torsoSpec.evalSurfaceFrameAt(fz, sgn * Math.PI * 0.68, -0.02 * S);
            const tuft = makeMesh(`mammoth_flank_tuft_${side}_${idx}`, makeSmoothBlob(0.16 * S, {
                wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.4, scaleX: 0.58, scaleY: 1.38, scaleZ: 1.25, seed: 40 + idx * 7 + sgn
            }), idx === 1 ? matFurDark : matFur);
            tuft.position.set(sf.pos[0], sf.pos[1] - 0.05 * S, sf.pos[2]);
            tuft.rotation.set((rand() - 0.5) * 0.10, 0, sgn * 0.14);
            bodyPivot.add(tuft);
        }
    }

    // 2. Short Muscular Neck & Domed Woolly Head
    const headSpec = {
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.06 * S,
        browRidge: 0.04 * S,
        cheekboneFlare: 0.03 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matFur, {
        scale: S,
        name: 'mammoth_neck',
        zNeck: L.halfL * 0.78,
        embedChest: 0.14 * S,
        embedHead: 0.08 * S,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.62,
        rMid: L.chestRy * 0.54,
        rTip: L.chestRy * 0.46,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 2
    });
    for (const b of neckRes.bones) {
        registerJoint(b, { role: 'neck_bend', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 22], y: [-24, 24] } });
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 28], y: [-35, 35], z: [-15, 15] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0.02 * S, 0], { isPreview: false });

    const headMesh = markNamedPart(makeMesh('mammoth_head', makeCreatureHeadLoft(headSpec), matFur));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matSkin, primary: matFur, trim: matFurDark, horn: matIvory
    }, {
        faceHost: headOffset,
        archetypeRole: 'default',
        irisColor: pal.eye,
        pupilShape: 'round',
        hasArticulatedJaw: true,
        skipNose: true,
        fangPairs: 0,
        eyeRadius: 0.044 * S
    });

    // Iconic Tall Domed Woolly Cranium Crest + Asymmetric Forelock Tuft
    const crownPt = evalCreatureHeadPoint(headSpec, 0.26, 0, -0.05 * S);
    const crownDome = markNamedPart(makeMesh('mammoth_crown_dome', makeSmoothBlob(0.26 * S, {
        wSeg: 12, hSeg: 10, amp: 0.05, freq: 3.1, scaleX: 1.02, scaleY: 1.18, scaleZ: 0.96, seed: 61
    }), matFurDark));
    crownDome.position.set(crownPt[0], crownPt[1] + 0.08 * S, crownPt[2] - 0.02 * S);
    headOffset.add(crownDome);

    const forelockPt = evalCreatureHeadPoint(headSpec, 0.48, 12, -0.01 * S);
    const forelock = makeMesh('mammoth_forelock_asym', makeSmoothBlob(0.11 * S, {
        wSeg: 8, hSeg: 6, amp: 0.09, freq: 3.6, scaleX: 1.22, scaleY: 0.85, scaleZ: 1.10, seed: 67
    }), matFurDark);
    forelock.position.set(forelockPt[0] + 0.03 * S, forelockPt[1] + 0.04 * S, forelockPt[2] + 0.02 * S);
    forelock.rotation.set(0.18, 0.14, -0.22);
    headOffset.add(forelock);

    // Shaggy Cheek Sideburns & Small Rounded Furry Ears
    const earShape = [
        [0, 0], [0.06 * S, 0.02 * S], [0.11 * S, -0.04 * S],
        [0.10 * S, -0.15 * S], [0.04 * S, -0.20 * S], [0, -0.14 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.24, sgn * 92, -0.02 * S);
        const earPivot = markNamedPart(mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_flap', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-25, 25], z: [-18, 18] }
        }));
        const earPts = earShape.map(([x, y]) => [sgn * x, y]);
        const earOuter = makeMesh(`mammoth_ear_${side}`, makeBeveledExtrude(earPts, 0.032 * S, 0.010 * S, { axis: 'z', bevelSegments: 2 }), matFur);
        earOuter.rotation.y = -sgn * 0.55;
        earPivot.add(earOuter);

        const earInner = makeMesh(`mammoth_ear_inner_${side}`, makeSmoothBlob(0.055 * S, {
            wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.35, seed: 73 + sgn
        }), matSkin);
        earInner.position.set(sgn * 0.048 * S, -0.08 * S, 0.022 * S);
        earInner.rotation.y = -sgn * 0.55;
        earPivot.add(earInner);

        const cheekPt = evalCreatureHeadPoint(headSpec, 0.56, sgn * 72, -0.02 * S);
        const cheekTuft = makeMesh(`mammoth_cheek_tuft_${side}`, makeSmoothBlob(0.105 * S, {
            wSeg: 8, hSeg: 6, amp: 0.07, freq: 3.2, scaleX: 0.72, scaleY: 1.28, scaleZ: 1.05, seed: 79 + sgn
        }), matFur);
        cheekTuft.position.set(cheekPt[0], cheekPt[1] - 0.03 * S, cheekPt[2]);
        headOffset.add(cheekTuft);
    }

    // 3. Articulated Skinned Prehensile Trunk (4-Bone Soft Chain)
    const trunkAnchor = evalCreatureHeadPoint(headSpec, 0.86, 0, -0.05 * S);
    const trunkPivot = markNamedPart(makeBonePivot('trunk_pivot', headOffset, [0, trunkAnchor[1] - 0.02 * S, trunkAnchor[2]], {
        role: 'trunk_curl', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-40, 50], y: [-45, 45], z: [-25, 25] }
    }));
    const trunkPts = [
        [0, 0.04 * S, -0.06 * S],
        [0, -0.10 * S, 0.16 * S],
        [0, -0.40 * S, 0.28 * S],
        [0, -0.76 * S, 0.24 * S],
        [0, -0.96 * S, 0.34 * S],
        [0, -0.92 * S, 0.48 * S]
    ];
    const trunkRadii = [0.155 * S, 0.132 * S, 0.105 * S, 0.082 * S, 0.064 * S, 0.048 * S];
    const trunkRig = makeSkinnedTube('mammoth_trunk', trunkPts, trunkRadii, matSkin, {
        boneCount: 4, bonePrefix: 'trunk', parent: trunkPivot, tubularSeg: 20, radialSeg: 12
    });
    for (const b of trunkRig.bones) {
        registerJoint(b, { role: 'trunk_segment', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-28, 35], y: [-30, 30], z: [-18, 18] } });
    }
    // Woolly upper trunk fur cap + twin prehensile finger-lips at tipBone
    const trunkBaseFur = makeMesh('mammoth_trunk_fur_bridge', makeSmoothBlob(0.145 * S, {
        wSeg: 8, hSeg: 6, amp: 0.06, freq: 3.0, scaleX: 1.05, scaleY: 0.95, scaleZ: 1.15, seed: 83
    }), matFur);
    trunkBaseFur.position.set(0, 0.02 * S, 0.03 * S);
    trunkRig.bones[0].add(trunkBaseFur);

    const upperLip = makeMesh('mammoth_trunk_lip_top', makeSmoothBlob(0.036 * S, {
        wSeg: 8, hSeg: 6, scaleX: 0.9, scaleY: 0.65, scaleZ: 1.55, seed: 89
    }), matSkin);
    upperLip.position.set(0, 0.024 * S, 0.032 * S);
    trunkRig.tipBone.add(upperLip);

    const lowerLip = makeMesh('mammoth_trunk_lip_bot', makeSmoothBlob(0.028 * S, {
        wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.55, scaleZ: 1.35, seed: 91
    }), matSkin);
    lowerLip.position.set(0, -0.022 * S, 0.026 * S);
    trunkRig.tipBone.add(lowerLip);

    // 4. Sweeping Double-Curved Ivory Tusks (with Hero Asymmetric Notch & Band)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sheathPt = evalCreatureHeadPoint(headSpec, 0.78, sgn * 48, -0.03 * S);
        const sheath = makeMesh(`mammoth_tusk_sheath_${side}`, makeLatheProfile([
            [0, -0.04 * S], [L.rTuskBase * 1.32, -0.02 * S], [L.rTuskBase * 1.18, 0.08 * S], [L.rTuskBase * 0.96, 0.14 * S], [0, 0.14 * S]
        ], 10), matSkin);
        sheath.position.set(sheathPt[0], sheathPt[1] - 0.06 * S, sheathPt[2]);
        sheath.rotation.set(Math.PI * 0.58, sgn * 0.24, 0);
        headOffset.add(sheath);

        const lenScale = side === 'r' ? 0.94 : 1.0;
        const tL = L.tuskLen * lenScale;
        const tuskPts = [
            [sheathPt[0] - sgn * 0.02 * S, sheathPt[1] - 0.05 * S, sheathPt[2] - 0.04 * S],
            [sheathPt[0] + sgn * 0.14 * S, sheathPt[1] - 0.24 * S, sheathPt[2] + tL * 0.28],
            [sheathPt[0] + sgn * 0.34 * S, sheathPt[1] - 0.34 * S, sheathPt[2] + tL * 0.62],
            [sheathPt[0] + sgn * 0.40 * S, sheathPt[1] - 0.10 * S, sheathPt[2] + tL * 0.88],
            [sheathPt[0] + sgn * 0.26 * S, sheathPt[1] + 0.26 * S, sheathPt[2] + tL * 0.94],
            [sheathPt[0] + sgn * 0.10 * S, sheathPt[1] + 0.44 * S, sheathPt[2] + tL * 0.84]
        ];
        const tuskRadii = [
            L.rTuskBase, L.rTuskBase * 0.86, L.rTuskBase * 0.68,
            L.rTuskBase * 0.48, L.rTuskBase * 0.26, side === 'r' ? L.rTuskBase * 0.14 : L.rTuskBase * 0.04
        ];
        const tuskMesh = markNamedPart(makeMesh(`mammoth_tusk_${side}`, makeTaperedTube(tuskPts, tuskRadii, 22, 10), matIvory));
        headOffset.add(tuskMesh);

        // Hero Asymmetry: battle leather wrap on right tusk; bronze war bands on tier >= 2
        if (side === 'r' || harnessTier >= 2) {
            const bandMat = harnessTier >= 2 ? matBronze : matLeather;
            const ringPts = [
                [tuskPts[1][0] * 0.6 + tuskPts[2][0] * 0.4, tuskPts[1][1] * 0.6 + tuskPts[2][1] * 0.4, tuskPts[1][2] * 0.6 + tuskPts[2][2] * 0.4],
                [tuskPts[1][0] * 0.42 + tuskPts[2][0] * 0.58, tuskPts[1][1] * 0.42 + tuskPts[2][1] * 0.58, tuskPts[1][2] * 0.42 + tuskPts[2][2] * 0.58]
            ];
            const bandMesh = makeMesh(`mammoth_tusk_band_${side}`, makeTaperedTube(ringPts, [L.rTuskBase * 0.85, L.rTuskBase * 0.80], 6, 10), bandMat);
            headOffset.add(bandMesh);
        }
    }

    // 5. Four Pillar-Like Woolly Columnar Legs + Sculpted Feet & Toenails
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 8 : -16;
        const lowerX = isFront ? -10 : 34;
        const ankleX = isFront ? 2 : -18;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.24;
        const totalDrop = (L.hipY + originY - L.footClearY) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop; else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matFur, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.215 : 0.200) * S,
                rJoint: (isFront ? 0.165 : 0.152) * S,
                rEnd: (isFront ? 0.148 : 0.138) * S,
                chubbyFlare: 0.22,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.66), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            // Shaggy Wool Ankle Cuff
            const ankleCuff = makeMesh(`mammoth_ankle_fur_${prefix}${side}`, makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.55, yEndFrac: 0.98, clearance: 0.016 * S, flareTop: 0.008 * S, flareBot: 0.026 * S, radialSeg: 10
            }), matFurDark);
            leg.lowerAttachFrame.add(ankleCuff);

            // Heavy Bronze Front Shin Greave on War Mammoth Tier 3
            if (isFront && harnessTier >= 3) {
                const greave = makeMesh(`mammoth_shin_barding_${side}`, makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.60, clearance: 0.022 * S, flareTop: 0.012 * S, flareBot: 0.010 * S, radialSeg: 10
                }), matBronze);
                leg.lowerAttachFrame.add(greave);
            }

            // Sculpted Mammoth Columnar Footpad + 3 Broad Ivory Toenails
            const footGrp = makeGroup(`foot_${prefix}${side}`);
            footGrp.position.set(...leg.footLocalPos);
            footGrp.rotation.set(...leg.footWorldFlatRot);
            const rFootPad = L.rFoot * (isFront ? 1.0 : 0.94);
            const padMesh = makeMesh(`mammoth_footpad_${prefix}${side}`, makeLatheProfile([
                [0, -L.footClearY], [rFootPad * 0.96, -L.footClearY], [rFootPad * 1.04, -L.footClearY * 0.45],
                [rFootPad * 0.92, 0.02 * S], [rFootPad * 0.78, 0.05 * S], [0, 0.05 * S]
            ], 12), matSkin);
            footGrp.add(padMesh);

            for (const [nIdx, angDeg] of [-32, 0, 32].entries()) {
                const rad = angDeg * deg;
                const nail = makeMesh(`mammoth_toenail_${prefix}${side}_${nIdx}`, makeRoundedBox(
                    0.058 * S, 0.068 * S, 0.042 * S, 0.016 * S, 1, 2.4
                ), matIvory);
                nail.position.set(Math.sin(rad) * (rFootPad * 0.94), -L.footClearY * 0.56, Math.cos(rad) * (rFootPad * 0.94));
                nail.rotation.y = rad;
                footGrp.add(nail);
            }
            leg.ankleBone.add(footGrp);
        }
    }

    // 6. Short Skinned Woolly Tail + Shaggy Tip Tuft
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matFur, {
        scale: S,
        style: 'terrestrial',
        name: 'mammoth_tail',
        zAttach: -L.halfL * 0.80,
        points: [[0, 0, 0], [0, -0.22 * S, -0.14 * S], [0, -0.52 * S, -0.18 * S]],
        radii: [0.062 * S, 0.044 * S, 0.026 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTuft = makeMesh('mammoth_tail_tuft', makeSmoothBlob(0.088 * S, {
        wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.4, scaleX: 0.78, scaleY: 1.55, scaleZ: 0.85, seed: 97
    }), matFurDark);
    tailTuft.position.set(0, -0.05 * S, 0);
    tailRes.tipBone.add(tailTuft);

    // 7. Modular Harness, Tribal Blanket, Chamfron & War Howdah (harnessTier 1..3)
    if (harnessTier >= 1) {
        const blanketMesh = markNamedPart(makeMesh('mammoth_tribal_blanket', makeConformedSaddlePad(
            torsoSpec, L.saddleZ - 0.38 * S, L.saddleZ + 0.34 * S,
            { segZ: 10, segA: 16, spanAngleDeg: 148, thickness: 0.026 * S, clearance: 0.012 * S }
        ), matCloth));
        bodyPivot.add(blanketMesh);

        mountSurfaceDecal('mammoth_blanket_motif_l', blanketMesh, matBlanketDecal, [0.46 * S, 0.30 * S], {
            face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.04 * S]
        });
        mountSurfaceDecal('mammoth_blanket_motif_r', blanketMesh, matBlanketDecal, [0.46 * S, 0.30 * S], {
            face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.04 * S]
        });

        // Leather Cinch Girth Strap wrapping over blanket
        const girthMesh = makeMesh('mammoth_girth_strap', makeConformedSaddlePad(
            torsoSpec, L.saddleZ + 0.14 * S, L.saddleZ + 0.24 * S,
            { segZ: 4, segA: 16, spanAngleDeg: 164, thickness: 0.016 * S, clearance: 0.040 * S }
        ), matLeather);
        bodyPivot.add(girthMesh);

        // Hero Asymmetry: Conformed Expedition Bedroll on Right Flank behind Saddle
        buildSaddleBedroll('mammoth_bedroll_r', torsoSpec, { cloth: matFurBelly, strap: matLeather, buckle: matBronze }, {
            scale: S, zCenter: L.saddleZ - 0.32 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (harnessTier >= 2) {
        // Conformed Bronze Brow Chamfron + Proud Talisman Gem
        const chamfron = markNamedPart(makeMesh('mammoth_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.22, tEnd: 0.78, spanAngleDeg: 68, thickness: 0.022 * S, clearance: 0.016 * S, crestHeight: 0.016 * S
        }), matBronze));
        headOffset.add(chamfron);

        const gemPt = evalCreatureHeadPoint(headSpec, 0.44, 0, 0.062 * S);
        const browGem = makeMesh('mammoth_brow_talisman', makeRoundedBox(0.056 * S, 0.068 * S, 0.032 * S, 0.014 * S, 1, 2.4), matGem);
        browGem.position.set(gemPt[0], gemPt[1], gemPt[2]);
        browGem.rotation.x = 0.28;
        headOffset.add(browGem);

        // Twin Conformed Leather Saddlebags + Bronze Buckles
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.12 * S, sgn * Math.PI * 0.46, 0.06 * S);
            const bag = makeMesh(`mammoth_saddlebag_${side}`, makeRoundedBox(0.14 * S, 0.28 * S, 0.34 * S, 0.036 * S, 2, 2.3), matLeather);
            bag.position.set(...bagFrame.pos);
            bag.rotation.set(0, 0, -sgn * 0.22);
            bodyPivot.add(bag);

            const clasp = makeMesh(`mammoth_bag_clasp_${side}`, makeRoundedBox(0.026 * S, 0.06 * S, 0.08 * S, 0.008 * S, 1, 2.4), matBronze);
            clasp.position.set(bagFrame.pos[0] + sgn * 0.072 * S, bagFrame.pos[1] + 0.02 * S, bagFrame.pos[2]);
            clasp.rotation.set(0, 0, -sgn * 0.22);
            bodyPivot.add(clasp);

            addSocket(`saddlebag_${side}`, bodyPivot, [bagFrame.pos[0] + sgn * 0.06 * S, bagFrame.pos[1], bagFrame.pos[2]], [0, 0, 0], {
                accepts: ['prop_small', 'pickup']
            });
        }
    }

    if (harnessTier >= 3) {
        // Heavy War Howdah Side Rails & Rear Cantle (keeping riderSeatZ center strictly clear)
        const rearRailZ = L.saddleZ - 0.30 * S;
        const frontRailZ = L.saddleZ + 0.26 * S;
        const rearDeckPt = torsoSpec.evalSurfaceAt(rearRailZ, 0, 0.045 * S);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pRearBase = torsoSpec.evalSurfaceAt(rearRailZ, sgn * 0.46, 0.02 * S);
            const pFrontBase = torsoSpec.evalSurfaceAt(frontRailZ, sgn * 0.46, 0.02 * S);
            const pRearTop = [pRearBase[0] + sgn * 0.04 * S, pRearBase[1] + 0.30 * S, pRearBase[2]];
            const pFrontTop = [pFrontBase[0] + sgn * 0.04 * S, pFrontBase[1] + 0.26 * S, pFrontBase[2]];

            makeStrutBetween(`howdah_post_rear_${side}`, pRearBase, pRearTop, [0.032 * S, 0.028 * S], matWood, { embed: 0.03 * S, parent: bodyPivot });
            makeStrutBetween(`howdah_post_front_${side}`, pFrontBase, pFrontTop, [0.032 * S, 0.028 * S], matWood, { embed: 0.03 * S, parent: bodyPivot });
            makeStrutBetween(`howdah_rail_${side}`, pRearTop, pFrontTop, [0.026 * S, 0.026 * S], matWood, { embed: 0.02 * S, parent: bodyPivot });

            // Localized Lantern Core on Front Howdah Posts
            const lanternCap = makeMesh(`howdah_lantern_cap_${side}`, makeRoundedBox(0.08 * S, 0.04 * S, 0.08 * S, 0.012 * S, 1, 2.4), matBronze);
            lanternCap.position.set(pFrontTop[0], pFrontTop[1] + 0.09 * S, pFrontTop[2]);
            bodyPivot.add(lanternCap);

            const lanternCore = makeMesh(`howdah_lantern_gem_${side}`, makeRoundedBox(0.056 * S, 0.072 * S, 0.056 * S, 0.014 * S, 1, 2.4), matGem);
            lanternCore.position.set(pFrontTop[0], pFrontTop[1] + 0.035 * S, pFrontTop[2]);
            bodyPivot.add(lanternCore);
        }

        // Rear Cantle Backrest Arch (strictly aft of riderSeatZ - 0.14 * S)
        const cantleBar = makeMesh('howdah_cantle_arch', makeRoundedBox(0.56 * S, 0.14 * S, 0.055 * S, 0.02 * S, 2, 2.4), matWood);
        cantleBar.position.set(0, rearDeckPt[1] + 0.24 * S, rearRailZ);
        bodyPivot.add(cantleBar);

        const cantleTrim = makeMesh('howdah_cantle_trim', makeRoundedBox(0.42 * S, 0.05 * S, 0.068 * S, 0.012 * S, 1, 2.4), matBronze);
        cantleTrim.position.set(0, rearDeckPt[1] + 0.24 * S, rearRailZ);
        bodyPivot.add(cantleTrim);
    }

    // 8. Standard Sockets & Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, harnessTier >= 1 ? 0.044 * S : 0.022 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    const headTopPt = evalCreatureHeadPoint(headSpec, 0.26, 0, 0.24 * S);
    addSocket('head_top', headOffset, [headTopPt[0], headTopPt[1] + 0.08 * S, headTopPt[2]], [0, 0, 0], {
        accepts: ['hat', 'vfx_status']
    });

    const mouthParent = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.10 * S, L.headLen * 0.72];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_mammoth_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.06 * S });
    addAutoCollider(headMesh, { name: 'col_mammoth_head', type: 'sphere', parentNode: headOffset, layer: 'creature', pad: 0.05 * S });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0
        }
    });
}