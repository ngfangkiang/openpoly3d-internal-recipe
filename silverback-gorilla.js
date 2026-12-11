// Asset: silverback_gorilla | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Knuckle-walking vinyl-stylized Silverback Gorilla with sagittal crest, bare pectoral plate,
// articulated jaw, 3-bone quadruped limbs, and tiered jungle alpha gear.

export const meta = {
    id: 'silverback_gorilla',
    name: 'Silverback Gorilla',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ambient_wildlife', 'equippable_sockets'],
    sceneTags: ['gorilla', 'silverback', 'ape', 'primate', 'jungle', 'wildlife', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silverback_classic', options: ['silverback_classic', 'mountain_obsidian', 'albino_spirit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.02, min: 0.88, max: 1.18, step: 0.05 },
        crestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        jungleGearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Silverback',
            values: { colorway: 'silverback_classic', accentColor: '', bodyLength: 1.02, crestScale: 1.0, jungleGearTier: 1, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Forest Gorilla',
            values: { colorway: 'mountain_obsidian', accentColor: '', bodyLength: 0.88, crestScale: 0.75, jungleGearTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Alpha Titan',
            values: { colorway: 'silverback_classic', accentColor: '', bodyLength: 1.18, crestScale: 1.35, jungleGearTier: 3, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Moonlit Spirit Ape',
            values: { colorway: 'albino_spirit', accentColor: '#00E5FF', bodyLength: 1.04, crestScale: 1.1, jungleGearTier: 3, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Jungle Guardian',
            values: { colorway: 'mountain_obsidian', accentColor: '#FF9E2C', bodyLength: 1.08, crestScale: 1.2, jungleGearTier: 2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['jungle_bamboo_grove', 'mossy_ruin_pillar', 'tropical_banana_bunch', 'jungle_vine_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        makeSkinnedLimb, makeRoundedBox, makeSmoothBlob, makeCurvedPatch,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silverback_classic', 'mountain_obsidian', 'albino_spirit'], 'silverback_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.88, 1.18, 1.02);
    const crestScale = clamp(options.crestScale, 0.75, 1.35, 1.0);
    const jungleGearTier = clampInt(options.jungleGearTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestScale, jungleGearTier, nightMode, scale: S });

    const PALETTES = {
        silverback_classic: {
            fur: '#2B2B30', silver: '#B8C0C8', face: '#38343A', darkSkin: '#211E23',
            iris: '#9C5B24', vine: '#6B4E2E', leaf: '#3E8E41', totem: '#C9A255', gem: '#FF9E2C'
        },
        mountain_obsidian: {
            fur: '#1E2128', silver: '#7B8494', face: '#2A2B33', darkSkin: '#17181E',
            iris: '#C87828', vine: '#59422B', leaf: '#2E6F40', totem: '#B59B6B', gem: '#FF9E2C'
        },
        albino_spirit: {
            fur: '#EAE6DF', silver: '#F7F5F0', face: '#D9B6A8', darkSkin: '#A88276',
            iris: '#3B96D9', vine: '#7A6146', leaf: '#4CA368', totem: '#D4A24C', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silverback_classic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.35 * S,
        hipY: 0.72 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        backSeatZ: -0.02 * S,
        headLen: 0.34 * S,
        neckH: 0.14 * S,
        neckFwd: 0.16 * S,
        crestScale,
        jungleGearTier
    });

    const matFur = makeMat('mat_gorilla_fur', 'primary_surface', {
        color: pal.fur, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSilver = makeMat('mat_gorilla_silver', 'secondary_trim', {
        color: pal.silver, roughness: 0.82, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matFace = makeMat('mat_gorilla_face', 'organic_skin', {
        color: pal.face, roughness: 0.52, metalness: 0.03, microKind: 'hide_wrinkle'
    });
    const matDarkSkin = makeMat('mat_gorilla_dark_skin', 'organic_skin', {
        color: pal.darkSkin, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matGum = makeMat('mat_gorilla_gum', 'organic_skin', {
        color: '#5A3238', roughness: 0.36, metalness: 0.02
    });
    const matTeeth = makeMat('mat_gorilla_teeth', 'secondary_trim', {
        color: '#F2EBD9', roughness: 0.28, metalness: 0.02, microKind: 'horn_bone'
    });
    const matTongue = makeMat('mat_gorilla_tongue', 'organic_skin', {
        color: '#A85560', roughness: 0.38, metalness: 0.02
    });
    const matVine = makeMat('mat_gorilla_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matLeaf = makeMat('mat_gorilla_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.58, metalness: 0.02
    });
    const matTotem = makeMat('mat_gorilla_totem', 'metal_hardware', {
        color: pal.totem, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGem = makeMat('mat_gorilla_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const totemDecalMat = makeCanvasDecal('mat_gorilla_totem_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3B2B1E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6C36A';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6C36A';
        ctx.beginPath();
        ctx.ellipse(cx, cy + r * 0.12, r * 0.24, r * 0.19, 0, 0, Math.PI * 2);
        ctx.fill();
        for (const [ox, oy, rx] of [[-0.28, -0.18, 0.09], [-0.10, -0.32, 0.095], [0.10, -0.32, 0.095], [0.28, -0.18, 0.09]]) {
            ctx.beginPath();
            ctx.arc(cx + r * ox, cy + r * oy, r * rx, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silverback_classic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_gorilla_fur) matByName.mat_gorilla_fur.color.set(p.fur);
        if (matByName.mat_gorilla_silver) matByName.mat_gorilla_silver.color.set(p.silver);
        if (matByName.mat_gorilla_face) matByName.mat_gorilla_face.color.set(p.face);
        if (matByName.mat_gorilla_dark_skin) matByName.mat_gorilla_dark_skin.color.set(p.darkSkin);
        if (matByName.mat_gorilla_vine) matByName.mat_gorilla_vine.color.set(p.vine);
        if (matByName.mat_gorilla_leaf) matByName.mat_gorilla_leaf.color.set(p.leaf);
        if (matByName.mat_gorilla_totem) matByName.mat_gorilla_totem.color.set(p.totem);
        if (matByName.mat_gorilla_gem) {
            matByName.mat_gorilla_gem.color.set(g);
            setDayEmissive(matByName.mat_gorilla_gem, g, 0.22);
            setNightEmissive(matByName.mat_gorilla_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.78, 0.08 * S, {
        dorsalRidge: 0.06,
        sternalKeel: 0.08,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.06, flankTuck: 0.05, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('gorilla_torso', torsoSpec.makeTorsoGeo(), matFur));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.backSeatZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const silverMantle = markNamedPart(makeMesh(
        'gorilla_silverback_mantle',
        makeConformedSaddlePad(torsoSpec, -L.halfL * 0.72, L.halfL * 0.42, {
            segZ: 12, segA: 14, spanAngleDeg: 112, thickness: 0.016 * S, clearance: 0.008 * S
        }),
        matSilver
    ));
    bodyPivot.add(silverMantle);

    const trapHump = makeMesh(
        'gorilla_trapezius_hump',
        makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 9, amp: 0.04, scaleX: 1.28, scaleY: 0.76, scaleZ: 1.05, seed: 11 }),
        matFur
    );
    trapHump.position.set(0, sFront.topY - 0.03 * S, L.frontZ + 0.04 * S);
    bodyPivot.add(trapHump);

    const chestPlate = makeMesh(
        'gorilla_bare_chest',
        makeCurvedPatch(sFront.rx * 1.18, L.len * 0.34, 0.014 * S, 1.35, 0.45, { segX: 6, segY: 3, oval: 0.85 }),
        matFace
    );
    chestPlate.position.set(0, sFront.botY + 0.035 * S, L.frontZ - 0.05 * S);
    chestPlate.rotation.set(Math.PI * 0.42, 0, 0);
    bodyPivot.add(chestPlate);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const delt = makeMesh(
            `gorilla_deltoid_${side}`,
            makeSmoothBlob(0.165 * S, { wSeg: 10, hSeg: 8, amp: 0.045, scaleX: 0.88, scaleY: 1.12, scaleZ: 1.06, seed: side === 'l' ? 21 : 22 }),
            matFur
        );
        delt.position.set(sgn * (sFront.rx * 0.86), sFront.cy + 0.06 * S, L.frontZ + 0.01 * S);
        bodyPivot.add(delt);

        const pec = makeMesh(
            `gorilla_pectoral_${side}`,
            makeSmoothBlob(0.125 * S, { wSeg: 9, hSeg: 7, amp: 0.03, scaleX: 1.05, scaleY: 0.78, scaleZ: 0.72, seed: side === 'l' ? 31 : 32 }),
            matFace
        );
        pec.position.set(sgn * 0.115 * S, sFront.cy - 0.08 * S, L.frontZ + 0.15 * S);
        bodyPivot.add(pec);

        const haunch = makeMesh(
            `gorilla_haunch_${side}`,
            makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.86, scaleY: 1.06, scaleZ: 1.14, seed: side === 'l' ? 41 : 42 }),
            matFur
        );
        haunch.position.set(sgn * (sRear.rx * 0.74), sRear.cy - 0.03 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
    }

    const rumpTuft = makeMesh(
        'gorilla_rump_tuft',
        makeSmoothBlob(0.11 * S, { wSeg: 9, hSeg: 7, amp: 0.06, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.78, seed: 51 }),
        matSilver
    );
    rumpTuft.position.set(0, sRear.cy + 0.04 * S, -L.halfL * 0.82);
    bodyPivot.add(rumpTuft);

    bodyPivot.updateMatrixWorld(true);
    blendSeamNormals(trapHump, trapHump.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.06 * S);

    const headSpec = {
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: 0.27 * S,
        craniumH: 0.26 * S,
        snoutW: 0.20 * S,
        snoutH: 0.155 * S,
        snoutDrop: 0.028 * S,
        browRidge: 0.20 * L.crestScale,
        orbitIndent: 0.16,
        cheekboneFlare: 0.18
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matFur, {
        scale: S, name: 'gorilla_neck', zNeck: L.halfL * 0.78,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.195 * S, rMid: 0.17 * S, rTip: 0.135 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 30], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_posture_offset', [0.06, 0, 0], [0, 0.02 * S, 0], { isPreview: false });

    const headMesh = markNamedPart(makeMesh('gorilla_head', makeCreatureHeadLoft(headSpec), matFace));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matFace, primary: matFur, trim: matFur, nostril: matDarkSkin, gum: matGum, teeth: matTeeth, tongue: matTongue },
        { faceHost: headOffset, archetypeRole: 'default', irisColor: pal.iris, pupilShape: 'round', browFierceness: 0.72, hasArticulatedJaw: true, jawOpenRatio: 0.0, fangPairs: 1 }
    );

    const crestPt = evalCreatureHeadPoint(headSpec, 0.26, 0, 0.015 * S);
    const sagittalCrest = markNamedPart(makeMesh(
        'gorilla_sagittal_crest',
        makeSmoothBlob(0.135 * S * L.crestScale, { wSeg: 11, hSeg: 9, amp: 0.045, scaleX: 0.92, scaleY: 1.08, scaleZ: 1.18, seed: 61 }),
        matFur
    ));
    sagittalCrest.position.set(crestPt[0], crestPt[1] - 0.02 * S, crestPt[2] - 0.02 * S);
    headOffset.add(sagittalCrest);

    const crownFrost = makeMesh(
        'gorilla_crown_frost',
        makeSmoothBlob(0.088 * S * L.crestScale, { wSeg: 9, hSeg: 7, amp: 0.05, scaleX: 0.84, scaleY: 0.85, scaleZ: 1.12, seed: 62 }),
        matSilver
    );
    crownFrost.position.set(crestPt[0], crestPt[1] + 0.032 * S * L.crestScale, crestPt[2] - 0.03 * S);
    headOffset.add(crownFrost);

    const browPts = [
        evalCreatureHeadPoint(headSpec, 0.56, -42, 0.018 * S),
        evalCreatureHeadPoint(headSpec, 0.58, -18, 0.024 * S),
        evalCreatureHeadPoint(headSpec, 0.59, 0, 0.022 * S),
        evalCreatureHeadPoint(headSpec, 0.58, 18, 0.024 * S),
        evalCreatureHeadPoint(headSpec, 0.56, 42, 0.018 * S)
    ];
    const browBar = makeMesh(
        'gorilla_brow_ridge',
        makeTaperedTube(browPts, [0.024 * S, 0.032 * S, 0.028 * S, 0.032 * S, 0.024 * S], 12, 8, { profile: 'round' }),
        matFace
    );
    headOffset.add(browBar);

    const nosePt = evalCreatureHeadPoint(headSpec, 0.78, 0, 0.012 * S);
    const noseBridge = makeMesh(
        'gorilla_nose_pad',
        makeRoundedBox(0.082 * S, 0.046 * S, 0.044 * S, 0.016 * S, 2, 2.5),
        matDarkSkin
    );
    noseBridge.position.set(nosePt[0], nosePt[1] - 0.008 * S, nosePt[2] - 0.006 * S);
    headOffset.add(noseBridge);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ruffPt = evalCreatureHeadPoint(headSpec, 0.36, sgn * 92, 0.006 * S);
        const cheekRuff = makeMesh(
            `gorilla_cheek_ruff_${side}`,
            makeSmoothBlob(0.115 * S, { wSeg: 9, hSeg: 7, amp: 0.06, scaleX: 0.58, scaleY: 1.05, scaleZ: 1.12, seed: side === 'l' ? 71 : 72 }),
            matFur
        );
        cheekRuff.position.set(ruffPt[0], ruffPt[1] - 0.025 * S, ruffPt[2] - 0.015 * S);
        headOffset.add(cheekRuff);

        const earPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 88, -0.004 * S);
        const earScaleY = side === 'r' ? 0.84 : 1.0;
        const ear = makeMesh(
            `gorilla_ear_${side}`,
            makeRoundedBox(0.024 * S, 0.056 * S * earScaleY, 0.048 * S, 0.011 * S, 2, 2.4),
            matFace
        );
        ear.position.set(earPt[0] + sgn * 0.008 * S, earPt[1] + 0.005 * S, earPt[2] - 0.01 * S);
        ear.rotation.set(0, sgn * -0.22, sgn * -0.14);
        headOffset.add(ear);
    }

    const buildPrimateHandOrFoot = (name, isFront, side) => {
        const grp = makeGroup(name);
        const sgn = side === 'l' ? 1 : -1;
        if (isFront) {
            const backHand = makeMesh(
                `${name}_knuckle_arch`,
                makeRoundedBox(0.145 * S, 0.072 * S, 0.135 * S, 0.026 * S, 2, 2.5),
                matFace
            );
            backHand.position.set(0, 0.038 * S, 0.018 * S);
            grp.add(backHand);
            for (let i = 0; i < 4; i++) {
                const fx = (-0.048 + i * 0.032) * S;
                const knuckle = makeMesh(
                    `${name}_finger_${i}`,
                    makeRoundedBox(0.030 * S, 0.052 * S, 0.052 * S, 0.012 * S, 1, 2.4),
                    matDarkSkin
                );
                knuckle.position.set(fx, 0.026 * S, 0.068 * S);
                grp.add(knuckle);
            }
            const thumb = makeMesh(
                `${name}_thumb`,
                makeRoundedBox(0.034 * S, 0.042 * S, 0.054 * S, 0.012 * S, 1, 2.4),
                matDarkSkin
            );
            thumb.position.set(-sgn * 0.076 * S, 0.024 * S, 0.015 * S);
            thumb.rotation.set(0, sgn * 0.42, 0);
            grp.add(thumb);
        } else {
            const sole = makeMesh(
                `${name}_sole`,
                makeRoundedBox(0.125 * S, 0.052 * S, 0.175 * S, 0.022 * S, 2, 2.5),
                matFace
            );
            sole.position.set(0, 0.026 * S, 0.036 * S);
            grp.add(sole);
            for (let i = 0; i < 4; i++) {
                const tx = (-0.039 + i * 0.026) * S;
                const toe = makeMesh(
                    `${name}_toe_${i}`,
                    makeRoundedBox(0.024 * S, 0.034 * S, 0.048 * S, 0.010 * S, 1, 2.4),
                    matDarkSkin
                );
                toe.position.set(tx, 0.018 * S, 0.118 * S);
                grp.add(toe);
            }
            const hallux = makeMesh(
                `${name}_hallux`,
                makeRoundedBox(0.030 * S, 0.034 * S, 0.056 * S, 0.011 * S, 1, 2.4),
                matDarkSkin
            );
            hallux.position.set(-sgn * 0.068 * S, 0.018 * S, 0.068 * S);
            hallux.rotation.set(0, sgn * 0.55, 0);
            grp.add(hallux);
        }
        return grp;
    };

    const deg = Math.PI / 180;
    const limbsByKey = {};
    let frontDropVal = 0;
    let rearDropVal = 0;
    let rearHockY = 0;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 36;
        const ankleX = isFront ? 4 : -18;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const fUpper = isFront ? 0.44 : 0.42;
        const fLower = isFront ? 0.40 : 0.36;
        const fAnkle = isFront ? 0.16 : 0.22;
        const cosSum = Math.cos(a1) * fUpper + Math.cos(a2) * fLower + Math.cos(a3) * fAnkle;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = isFront ? (sLeg.cy - sLeg.ry * 0.08) : (sLeg.cy - sLeg.ry * 0.22);
        const footClearY = isFront ? 0.062 * S : 0.048 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);

        if (isFront) {
            frontDropVal = totalDrop;
        } else {
            rearDropVal = totalDrop;
            rearHockY = footClearY + totalDrop * fAnkle * Math.cos(a3);
        }

        const rTop = (isFront ? 0.145 : 0.125) * S;
        const rJoint = (isFront ? 0.115 : 0.088) * S;
        const rEnd = (isFront ? 0.086 : 0.070) * S;
        const xSpread = isFront ? sLeg.rx * 0.88 : sLeg.rx * 0.76;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matFur, {
                digitigrade: true,
                upperLen: totalDrop * fUpper,
                lowerLen: totalDrop * fLower,
                tarsusLen: totalDrop * fAnkle,
                rTop, rJoint, rEnd,
                chubbyFlare: isFront ? 0.22 : 0.18,
                profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * xSpread, originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);
            limbsByKey[`${prefix}${side}`] = leg;

            const extremity = buildPrimateHandOrFoot(`extremity_${prefix}${side}`, isFront, side);
            extremity.position.set(...leg.footLocalPos);
            extremity.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(extremity);
        }
    }

    if (L.jungleGearTier >= 1) {
        const strapPts = [];
        const steps = 12;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const z = (L.frontZ + 0.08 * S) * (1 - u) + (L.rearZ + 0.06 * S) * u;
            const ang = (0.38 - u * 1.95) * Math.PI;
            strapPts.push(torsoSpec.evalSurfaceAt(z, ang, 0.014 * S));
        }
        const vineBandolier = markNamedPart(makeMesh(
            'gorilla_vine_bandolier',
            makeTaperedTube(strapPts, 0.024 * S, 18, 8, { profile: 'strap', aspect: 2.1 }),
            matVine
        ));
        bodyPivot.add(vineBandolier);

        const knotPt = torsoSpec.evalSurfaceAt(L.frontZ + 0.02 * S, 0.34 * Math.PI, 0.022 * S);
        for (let i = 0; i < 3; i++) {
            const leaf = makeMesh(
                `gorilla_shoulder_leaf_${i}`,
                makeCurvedPatch(0.085 * S, 0.155 * S, 0.008 * S, 0.9, 1.4, { segX: 5, segY: 4, oval: 0.92 }),
                matLeaf
            );
            leaf.position.set(knotPt[0] + 0.01 * S, knotPt[1] + (0.02 - i * 0.015) * S, knotPt[2] - i * 0.03 * S);
            leaf.rotation.set(0.35 + i * 0.22, 0.65 - i * 0.35, -0.45 + i * 0.18);
            bodyPivot.add(leaf);
        }

        const cuffFL = makeMesh(
            'gorilla_vine_wrap_fl',
            makeConformedLimbCuff(limbsByKey.fl, { segment: 'lower', yStartFrac: 0.45, yEndFrac: 0.82, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S }),
            matVine
        );
        limbsByKey.fl.lowerAttachFrame.add(cuffFL);
    }

    if (L.jungleGearTier >= 2) {
        const cuffFR = makeMesh(
            'gorilla_vine_wrap_fr',
            makeConformedLimbCuff(limbsByKey.fr, { segment: 'lower', yStartFrac: 0.45, yEndFrac: 0.82, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S }),
            matVine
        );
        limbsByKey.fr.lowerAttachFrame.add(cuffFR);

        const cuffRL = makeMesh(
            'gorilla_vine_anklet_rl',
            makeConformedLimbCuff(limbsByKey.rl, { segment: 'lower', yStartFrac: 0.58, yEndFrac: 0.88, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S }),
            matVine
        );
        limbsByKey.rl.lowerAttachFrame.add(cuffRL);

        const totemPt = torsoSpec.evalSurfaceAt(L.frontZ + 0.06 * S, 0.72 * Math.PI, 0.024 * S);
        const totemDisc = markNamedPart(makeMesh(
            'gorilla_chest_totem',
            makeRoundedBox(0.115 * S, 0.115 * S, 0.024 * S, 0.038 * S, 2, 2.6),
            matTotem
        ));
        totemDisc.position.set(totemPt[0] * 0.55, totemPt[1] + 0.04 * S, L.frontZ + 0.21 * S);
        totemDisc.rotation.set(0.32, 0.24, 0.12);
        bodyPivot.add(totemDisc);
        mountSurfaceDecal('gorilla_totem_emblem', totemDisc, totemDecalMat, [0.088 * S, 0.088 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    if (L.jungleGearTier >= 3) {
        const circlet = markNamedPart(makeMesh(
            'gorilla_alpha_circlet',
            makeConformedHeadArmor(headSpec, { tStart: 0.28, tEnd: 0.56, clearance: 0.012 * S, spanAngleDeg: 68, thickness: 0.014 * S }),
            matTotem
        ));
        headOffset.add(circlet);

        const browGemPt = evalCreatureHeadPoint(headSpec, 0.46, 0, 0.034 * S);
        const browGem = makeMesh(
            'gorilla_alpha_brow_gem',
            makeRoundedBox(0.034 * S, 0.042 * S, 0.024 * S, 0.010 * S, 1, 2.4),
            matGem
        );
        browGem.position.set(browGemPt[0], browGemPt[1], browGemPt[2]);
        headOffset.add(browGem);

        const pauldronPt = torsoSpec.evalSurfaceAt(L.frontZ - 0.02 * S, 0.36 * Math.PI, 0.018 * S);
        const barkPauldron = markNamedPart(makeMesh(
            'gorilla_bark_pauldron_l',
            makeCurvedPatch(0.24 * S, 0.22 * S, 0.024 * S, 1.8, 1.5, { segX: 6, segY: 4, oval: 0.88 }),
            matVine
        ));
        barkPauldron.position.set(pauldronPt[0] + 0.04 * S, pauldronPt[1] + 0.01 * S, pauldronPt[2]);
        barkPauldron.rotation.set(0.22, 1.15, -0.35);
        bodyPivot.add(barkPauldron);

        for (let i = 0; i < 2; i++) {
            const spore = makeMesh(
                `gorilla_bio_spore_${i}`,
                makeSmoothBlob((0.024 - i * 0.005) * S, { wSeg: 8, hSeg: 6, amp: 0.04, seed: 80 + i }),
                matGem
            );
            spore.position.set(pauldronPt[0] + (0.045 + i * 0.024) * S, pauldronPt[1] + (0.045 - i * 0.018) * S, pauldronPt[2] + (0.02 - i * 0.04) * S);
            bodyPivot.add(spore);
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.backSeatZ, 0, 0.026 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.17 * S * L.crestScale, 0.03 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    addSocket('mouth_fx', mouthHost, [0, -0.02 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_gorilla_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_gorilla_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontDropVal + rearDropVal) * 0.5).toFixed(4)),
            frontLegLength: Number(frontDropVal.toFixed(4)),
            rearLegLength: Number(rearDropVal.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(rearHockY.toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}