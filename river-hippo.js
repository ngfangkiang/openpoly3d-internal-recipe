// Asset: river_hippo | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_creature) | Stylized vinyl-chibi river hippopotamus
// Features: 3-zone countershaded barrel torso, articulated yawning jaw with ivory tusks, pillar legs, optional flora/oxpecker & explorer harness

export const meta = {
    id: 'river_hippo',
    name: 'River Hippo',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['hippo', 'hippopotamus', 'animal', 'wildlife', 'river', 'savanna', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'river_slate', options: ['river_slate', 'muddy_ochre', 'pygmy_plum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyChonk: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        jawOpen: { type: 'number', group: 'state', default: 0.12, min: 0.0, max: 0.85, step: 0.05 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Riverbank Hippo', values: { colorway: 'river_slate', accentColor: '', bodyChonk: 1.0, jawOpen: 0.12, gearTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pygmy Calf', values: { colorway: 'pygmy_plum', accentColor: '', bodyChonk: 0.88, jawOpen: 0.0, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'River Expedition Bull', values: { colorway: 'muddy_ochre', accentColor: '', bodyChonk: 1.18, jawOpen: 0.65, gearTier: 2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Firefly Lantern Hippo', values: { colorway: 'river_slate', accentColor: '#00E5FF', bodyChonk: 1.06, jawOpen: 0.35, gearTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Yawning Territory Bull', values: { colorway: 'muddy_ochre', accentColor: '#FF9E2C', bodyChonk: 1.12, jawOpen: 0.78, gearTier: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['savanna_elephant', 'nile_crocodile', 'riverbank_reeds', 'wooden_safari_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb,
        makeCurvedPatch, makeSmoothBlob, makeRoundedBox, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['river_slate', 'muddy_ochre', 'pygmy_plum'], 'river_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyChonk = clamp(options.bodyChonk, 0.88, 1.18, 1.0);
    const jawOpen = clamp(options.jawOpen, 0.0, 0.85, 0.12);
    const gearTier = clampInt(options.gearTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyChonk, jawOpen, gearTier, nightMode, scale: S });

    const PALETTES = {
        river_slate: {
            hide: '#6A6572', belly: '#B89B96', pink: '#D9898E', dark: '#36333C',
            ivory: '#F2EAD9', leather: '#5A3A22', brass: '#D4A24C', leaf: '#4E9A48',
            bird: '#C89B54', iris: '#3A2618', glow: '#FF8A80'
        },
        muddy_ochre: {
            hide: '#7B6759', belly: '#C7AE98', pink: '#D68B82', dark: '#3E332B',
            ivory: '#EFE5CE', leather: '#4D321E', brass: '#D9A84E', leaf: '#5B9E44',
            bird: '#B88446', iris: '#4A2C16', glow: '#FF9E2C'
        },
        pygmy_plum: {
            hide: '#564E63', belly: '#A88E99', pink: '#DE8FA2', dark: '#2C2735',
            ivory: '#F5EFE2', leather: '#523426', brass: '#CFA052', leaf: '#3F8E5B',
            bird: '#D4A85A', iris: '#2B1F2E', glow: '#FF6B9D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.river_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyChonk,
        gearTier,
        len: 1.44 * S,
        halfL: 0.72 * S,
        chestRx: 0.37 * bodyChonk * S,
        chestRy: 0.34 * bodyChonk * S,
        hipY: 0.58 * S,
        frontZ: 0.44 * S,
        rearZ: -0.44 * S,
        saddleZ: 0.02 * S,
        neckH: 0.14 * S,
        neckFwd: 0.21 * S,
        headLen: 0.56 * S,
        craniumW: 0.34 * bodyChonk * S,
        craniumH: 0.29 * bodyChonk * S,
        snoutW: 0.31 * bodyChonk * S,
        snoutH: 0.21 * bodyChonk * S,
        rLegTop: 0.142 * bodyChonk * S,
        rLegJoint: 0.114 * bodyChonk * S,
        rLegEnd: 0.104 * bodyChonk * S,
        footClearY: 0.072 * S
    });

    const matHide = makeMat('mat_hippo_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_hippo_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matPink = makeMat('mat_hippo_pink', 'organic_skin', {
        color: pal.pink, roughness: 0.36, metalness: 0.02, aoMode: 'warm'
    });
    const matDark = makeMat('mat_hippo_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.84, metalness: 0.02
    });
    const matIvory = makeMat('mat_hippo_ivory', 'primary_surface', {
        color: pal.ivory, roughness: 0.28, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_hippo_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_hippo_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeaf = makeMat('mat_hippo_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.62, metalness: 0.02
    });
    const matBird = makeMat('mat_hippo_bird', 'cloth_accent', {
        color: pal.bird, roughness: 0.68, metalness: 0.02
    });
    const matGlow = makeMat('mat_hippo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMudDecal = makeCanvasDecal('mat_hippo_mud_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(72, 54, 42, 0.42)';
        for (let i = 0; i < 9; i++) {
            const cx = w * (0.26 + (i * 0.065) % 0.48);
            const cy = h * (0.28 + ((i * 37) % 44) / 100);
            const rx = w * (0.06 + (i % 3) * 0.04);
            const ry = h * (0.04 + ((i + 1) % 3) * 0.03);
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx, ry, (i * 0.5) % Math.PI, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.86, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.river_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hippo_hide) matByName.mat_hippo_hide.color.set(p.hide);
        if (matByName.mat_hippo_belly) matByName.mat_hippo_belly.color.set(p.belly);
        if (matByName.mat_hippo_pink) matByName.mat_hippo_pink.color.set(p.pink);
        if (matByName.mat_hippo_dark) matByName.mat_hippo_dark.color.set(p.dark);
        if (matByName.mat_hippo_ivory) matByName.mat_hippo_ivory.color.set(p.ivory);
        if (matByName.mat_hippo_leather) matByName.mat_hippo_leather.color.set(p.leather);
        if (matByName.mat_hippo_brass) matByName.mat_hippo_brass.color.set(p.brass);
        if (matByName.mat_hippo_leaf) matByName.mat_hippo_leaf.color.set(p.leaf);
        if (matByName.mat_hippo_bird) matByName.mat_hippo_bird.color.set(p.bird);
        if (matByName.mat_hippo_glow) {
            matByName.mat_hippo_glow.color.set(g);
            setDayEmissive(matByName.mat_hippo_glow, g, 0.18);
            setNightEmissive(matByName.mat_hippo_glow, g, 1.45);
        }
    });

    // 1. Body Root & Barrel Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 1.05, 0.96, 0.025 * S, {
        proportionMode: 'chibi_steed',
        dorsalRidge: 0.02,
        sternalKeel: 0.04,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.02, flankTuck: -0.05, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('hippo_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Warm countershaded ventral belly patch
    const bellyPatch = makeMesh(
        'hippo_belly_patch',
        makeCurvedPatch(sMid.rx * 1.18, L.len * 0.62, 0.014 * S, 1.45 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.85 }),
        matBelly
    );
    bellyPatch.position.set(0, sMid.botY + 0.008 * S, 0);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    // Static muscular shoulder & haunch masses blended into torso
    for (const [tag, zAnchor, slice, rScale] of [['shoulder', L.frontZ, sFront, 1.02], ['haunch', L.rearZ, sRear, 1.08]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mass = makeMesh(`hippo_${tag}_${side}`, makeSmoothBlob(0.18 * bodyChonk * rScale * S, {
                wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.88, scaleY: 1.08, scaleZ: 1.12, seed: sgn > 0 ? 11 : 23
            }), matHide);
            mass.position.set(sgn * slice.rx * 0.64, slice.cy - slice.ry * 0.12, zAnchor);
            bodyPivot.add(mass);
            mass.updateMatrix();
            torsoMesh.updateMatrix();
            blendSeamNormals(mass, mass.matrix, torsoMesh, torsoMesh.matrix, 0.12 * S);
        }
    }

    // Thick pachyderm neck-shoulder dorsal skin fold rings
    for (const [idx, zFold] of [L.halfL * 0.56, L.halfL * 0.72].entries()) {
        const sFold = torsoSpec.evalAtZ(zFold);
        const foldPts = [];
        for (let k = 0; k <= 6; k++) {
            const ang = (-0.52 + (k / 6) * 1.04) * Math.PI;
            foldPts.push(torsoSpec.evalSurfaceAt(zFold, ang, 0.006 * S));
        }
        bodyPivot.add(makeMesh(`hippo_skin_fold_${idx}`, makeTaperedTube(foldPts, [0.012 * S, 0.026 * S, 0.012 * S], 10, 6), matHide));
    }

    // Asymmetric river-mud splash decal on left flank
    mountSurfaceDecal('hippo_flank_mud_l', torsoMesh, matMudDecal, [0.46 * S, 0.34 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [-0.14 * S, -0.04 * S], parent: bodyPivot
    });

    // 2. Thick Muscular Neck & Broad Hippo Head
    const headSpec = {
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.024 * S,
        browRidge: 0.042 * S,
        orbitIndent: 0.016 * S,
        cheekboneFlare: 0.055 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S,
        name: 'hippo_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.24 * bodyChonk * S,
        rMid: 0.22 * bodyChonk * S,
        rTip: 0.195 * bodyChonk * S,
        aspect: 0.94,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Ventral throat dewlap folds along neck
    for (const [idx, u] of [0.28, 0.58].entries()) {
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.008 * S);
        const fold = makeMesh(`hippo_dewlap_${idx}`, makeSmoothBlob(0.085 * bodyChonk * S, {
            wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.45, scaleY: 0.58, scaleZ: 0.65, seed: 31 + idx
        }), matBelly);
        fold.position.set(...info.localPos);
        fold.rotation.x = info.rotX;
        info.bone.add(fold);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 28], y: [-40, 40], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.10, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('hippo_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matHide, trim: matBelly, nostril: matDark,
        gum: matPink, teeth: matIvory, tongue: matPink
    }, {
        faceHost: headOffset,
        archetypeRole: 'default',
        irisColor: pal.iris,
        pupilShape: 'round',
        gumColor: pal.pink,
        eyeRadius: 0.031 * S,
        browFierceness: 0.15,
        jawOpenRatio: jawOpen,
        hasArticulatedJaw: true,
        fangPairs: 2
    });

    // Broad hippo upper muzzle cheeks & raised periscope nostril domes
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const muzzlePad = makeMesh(`hippo_muzzle_pad_${side}`, makeSmoothBlob(0.115 * bodyChonk * S, {
            wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.96, scaleY: 0.86, scaleZ: 1.16, seed: sgn > 0 ? 41 : 47
        }), matBelly);
        muzzlePad.position.set(sgn * L.snoutW * 0.28, -0.008 * S, L.headLen * 0.62);
        headOffset.add(muzzlePad);

        const nostrilDome = makeMesh(`hippo_nostril_dome_${side}`, makeSmoothBlob(0.044 * S, {
            wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.15, seed: sgn > 0 ? 53 : 59
        }), matHide);
        nostrilDome.position.set(sgn * L.snoutW * 0.24, L.snoutH * 0.42, L.headLen * 0.70);
        headOffset.add(nostrilDome);

        const nostrilSlit = makeMesh(`hippo_nostril_slit_${side}`, makeSmoothBlob(0.017 * S, {
            wSeg: 6, hSeg: 5, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.25
        }), matDark);
        nostrilSlit.position.set(sgn * L.snoutW * 0.24, L.snoutH * 0.49, L.headLen * 0.735);
        nostrilSlit.rotation.set(-0.35, sgn * 0.25, 0);
        headOffset.add(nostrilSlit);

        // Raised hippo eye ridge bosses on upper cranium
        const browPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 48, 0.010 * S);
        const browBoss = makeMesh(`hippo_eye_boss_${side}`, makeSmoothBlob(0.048 * S, {
            wSeg: 8, hSeg: 6, scaleX: 0.92, scaleY: 0.82, scaleZ: 1.05
        }), matHide);
        browBoss.position.set(browPt[0], browPt[1] + 0.022 * S, browPt[2]);
        headOffset.add(browBoss);

        // Articulated cute small rounded hippo ears
        const earPt = evalCreatureHeadPoint(headSpec, 0.14, sgn * 42, -0.006 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-25, 25] }
        }));
        const earOff = makeBoneOffset(earPivot, `ear_${side}_offset`, [-0.18, sgn * 0.24, sgn * -0.32], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`hippo_ear_outer_${side}`, makeSmoothBlob(0.052 * S, {
            wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.84, scaleY: 1.18, scaleZ: 0.48, seed: sgn > 0 ? 61 : 67
        }), matHide);
        earOuter.position.set(0, 0.036 * S, 0);
        earOff.add(earOuter);

        const earInner = makeMesh(`hippo_ear_inner_${side}`, makeSmoothBlob(0.034 * S, {
            wSeg: 7, hSeg: 5, scaleX: 0.78, scaleY: 1.04, scaleZ: 0.34
        }), matPink);
        earInner.position.set(0, 0.036 * S, 0.015 * S);
        earOff.add(earInner);
    }

    // Asymmetric small battle nick ring on right ear for hero character
    const nickRing = makeMesh('hippo_ear_scar_r', makeRoundedBox(0.024 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.2), matPink);
    const earRPt = evalCreatureHeadPoint(headSpec, 0.14, -42, 0.048 * S);
    nickRing.position.set(earRPt[0] - 0.018 * S, earRPt[1] + 0.048 * S, earRPt[2]);
    headOffset.add(nickRing);

    // Signature curved lower ivory hippo tusks + central incisors on articulated jaw
    const jawAttach = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const jawBaseY = (faceRes && faceRes.jawHost) ? 0.012 * S : -L.snoutH * 0.34;
    const jawBaseZ = (faceRes && faceRes.jawHost) ? L.headLen * 0.46 : L.headLen * 0.58;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuskPts = [
            [sgn * L.snoutW * 0.25, jawBaseY - 0.012 * S, jawBaseZ],
            [sgn * L.snoutW * 0.27, jawBaseY + 0.032 * S, jawBaseZ + 0.022 * S],
            [sgn * L.snoutW * 0.25, jawBaseY + 0.072 * S, jawBaseZ + 0.012 * S]
        ];
        jawAttach.add(makeMesh(`hippo_lower_tusk_${side}`, makeTaperedTube(tuskPts, [0.021 * S, 0.017 * S, 0.008 * S], 8, 7), matIvory));

        const incisorPts = [
            [sgn * L.snoutW * 0.09, jawBaseY - 0.008 * S, jawBaseZ + 0.024 * S],
            [sgn * L.snoutW * 0.09, jawBaseY + 0.026 * S, jawBaseZ + 0.048 * S]
        ];
        jawAttach.add(makeMesh(`hippo_incisor_${side}`, makeTaperedTube(incisorPts, [0.014 * S, 0.010 * S], 6, 6), matIvory));
    }

    // 3. Stocky Pillar Quadruped Legs (Enforcing Front +X/-X and Rear -X/+X/-X Sign Law)
    const deg = Math.PI / 180;
    const pairDrops = {};
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 8 : -16;
        const lowerX = isFront ? -10 : 34;
        const ankleX = isFront ? 2 : -18;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - L.footClearY) / Math.max(0.6, cosSum);
        pairDrops[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: L.rLegTop,
                rJoint: L.rLegJoint,
                rEnd: L.rLegEnd,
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

            // Sculpted 4-toed hippo foot cushion planted flat on y = 0
            const footGrp = makeGroup(`hippo_foot_${prefix}${side}`);
            footGrp.position.set(...leg.footLocalPos);
            footGrp.rotation.set(...leg.footWorldFlatRot);
            const footPad = makeMesh(`hippo_foot_pad_${prefix}${side}`, makeRoundedBox(
                L.rLegEnd * 2.15, L.footClearY * 1.15, L.rLegEnd * 2.25, 0.036 * S, 2, 2.5
            ), matHide);
            footPad.position.set(0, -L.footClearY * 0.38, 0.012 * S);
            footGrp.add(footPad);

            const toeAngles = [-0.58, -0.20, 0.20, 0.58];
            for (const [ti, ang] of toeAngles.entries()) {
                const toe = makeMesh(`hippo_toe_${prefix}${side}_${ti}`, makeSmoothBlob(0.028 * S, {
                    wSeg: 6, hSeg: 5, scaleX: 0.92, scaleY: 0.78, scaleZ: 1.05
                }), matIvory);
                toe.position.set(
                    Math.sin(ang) * L.rLegEnd * 0.98,
                    -L.footClearY * 0.56,
                    0.018 * S + Math.cos(ang) * L.rLegEnd * 1.02
                );
                footGrp.add(toe);
            }
            leg.ankleBone.add(footGrp);
        }
    }

    // 4. Short Tufted Hippo Tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'hippo_tail',
        points: [[0, 0, 0], [0, -0.09 * S, -0.11 * S], [0, -0.22 * S, -0.14 * S]],
        radii: [0.056 * S, 0.034 * S, 0.018 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 25], y: [-38, 38] } });
    }
    const tailTuft = makeMesh('hippo_tail_tuft', makeSmoothBlob(0.044 * S, {
        wSeg: 7, hSeg: 6, amp: 0.08, scaleX: 0.65, scaleY: 1.45, scaleZ: 0.85, seed: 73
    }), matDark);
    tailTuft.position.set(0, -0.022 * S, -0.008 * S);
    tailRes.tipBone.add(tailTuft);

    // 5. Structural Tiers (gearTier >= 1: River Flora & Oxpecker; gearTier >= 2: Explorer Harness & Firefly Lantern)
    if (gearTier >= 1) {
        // Water-lily pad & glowing lotus blossom perched on left shoulder (outside rider_seat clearance)
        const lilyFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.72, 0.42, 0.008 * S);
        const lilyGrp = makeGroup('hippo_lily_accent');
        lilyGrp.position.set(...lilyFrame.pos);
        lilyGrp.rotation.set(0.12, 0.35, -0.32);
        const lilyPad = makeMesh('hippo_lily_pad', makeLatheProfile([
            [0, 0], [0.125 * S, 0.006 * S], [0.132 * S, 0.016 * S], [0.06 * S, 0.012 * S], [0, 0.008 * S]
        ], 12), matLeaf);
        lilyGrp.add(lilyPad);

        for (let p = 0; p < 6; p++) {
            const pAng = (p / 6) * Math.PI * 2;
            const petal = makeMesh(`hippo_lotus_petal_${p}`, makeSmoothBlob(0.032 * S, {
                wSeg: 6, hSeg: 5, scaleX: 0.68, scaleY: 0.45, scaleZ: 1.38
            }), matPink);
            petal.position.set(Math.cos(pAng) * 0.032 * S, 0.026 * S, Math.sin(pAng) * 0.032 * S);
            petal.rotation.set(-0.38, -pAng + Math.PI * 0.5, 0);
            lilyGrp.add(petal);
        }
        const lotusCore = makeMesh('hippo_lotus_core', makeSmoothBlob(0.024 * S, { wSeg: 7, hSeg: 6 }), matGlow);
        lotusCore.position.set(0, 0.032 * S, 0);
        lilyGrp.add(lotusCore);
        bodyPivot.add(lilyGrp);

        // Cute oxpecker bird companion perched asymmetrically on right rear croup
        const birdFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ * 0.76, -0.34, 0.012 * S);
        const birdGrp = markNamedPart(makeGroup('hippo_oxpecker_bird'));
        birdGrp.position.set(...birdFrame.pos);
        birdGrp.rotation.set(0.06, -0.45 + (rand() - 0.5) * 0.1, -0.18);

        const birdBody = makeMesh('oxpecker_body', makeSmoothBlob(0.056 * S, {
            wSeg: 8, hSeg: 6, scaleX: 0.82, scaleY: 0.88, scaleZ: 1.28, seed: 83
        }), matBird);
        birdBody.position.set(0, 0.044 * S, 0);
        birdGrp.add(birdBody);

        const birdHead = makeMesh('oxpecker_head', makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6 }), matBird);
        birdHead.position.set(0, 0.095 * S, 0.038 * S);
        birdGrp.add(birdHead);

        const birdBeak = makeMesh('oxpecker_beak', makeLatheProfile([
            [0, 0], [0.014 * S, 0.004 * S], [0.008 * S, 0.028 * S], [0, 0.046 * S]
        ], 7), matBrass);
        birdBeak.position.set(0, 0.092 * S, 0.066 * S);
        birdBeak.rotation.x = Math.PI * 0.5;
        birdGrp.add(birdBeak);

        const birdTail = makeMesh('oxpecker_tail', makeRoundedBox(0.032 * S, 0.012 * S, 0.068 * S, 0.004 * S, 1, 2.2), matDark);
        birdTail.position.set(0, 0.048 * S, -0.072 * S);
        birdTail.rotation.x = 0.28;
        birdGrp.add(birdTail);
        bodyPivot.add(birdGrp);
    }

    if (gearTier >= 2) {
        // Explorer leather harness pad & curved flank bedroll
        bodyPivot.add(markNamedPart(makeMesh(
            'hippo_harness_pad',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.18 * S, L.saddleZ + 0.18 * S, { thickness: 0.022 * S, clearance: 0.008 * S }),
            matLeather
        )));
        buildSaddleBedroll('hippo_bedroll_r', torsoSpec, { cloth: matLeaf, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.22 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Brass river bell suspended on swinging collar pivot
        const bellInfo = neckRes.evalNeckSurfaceAt(0.45, Math.PI, 0.022 * S);
        const bellPivot = mountPivotAtLocal('bell_pivot', bellInfo.bone, bellInfo.localPos, {
            role: 'bell_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-25, 25] }
        });
        const bellBody = makeMesh('hippo_river_bell', makeLatheProfile([
            [0, 0], [0.046 * S, 0.004 * S], [0.040 * S, 0.032 * S], [0.026 * S, 0.068 * S], [0, 0.078 * S]
        ], 10), matBrass);
        bellBody.position.set(0, -0.078 * S, 0);
        bellPivot.add(bellBody);

        // Left flank explorer firefly lantern (localized emissive accent for nightMode)
        const lanternFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.06 * S, 1.05, 0.036 * S);
        const lanternPivot = mountPivotAtLocal('lantern_pivot', bodyPivot, lanternFrame.pos, {
            role: 'lantern_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-18, 28] }
        });
        const lanternCapTop = makeMesh('hippo_lantern_top', makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.044 * S, 0.022 * S], [0, 0.034 * S]
        ], 8), matBrass);
        lanternCapTop.position.set(0, -0.034 * S, 0);
        lanternPivot.add(lanternCapTop);

        const lanternCore = makeMesh('hippo_lantern_core', makeSmoothBlob(0.042 * S, {
            wSeg: 8, hSeg: 6, scaleX: 0.92, scaleY: 1.24, scaleZ: 0.92
        }), matGlow);
        lanternCore.position.set(0, -0.082 * S, 0);
        lanternPivot.add(lanternCore);

        const lanternBase = makeMesh('hippo_lantern_base', makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.008 * S, 1, 2.4), matBrass);
        lanternBase.position.set(0, -0.132 * S, 0);
        lanternPivot.add(lanternBase);
    }

    // 6. Standard Sockets & Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, L.headLen * 0.16], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawAttach, [0, jawBaseY + 0.02 * S, jawBaseZ + 0.08 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bagPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.16 * S, sgn * 1.15, 0.024 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(animGroup, { name: 'col_hippo_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_hippo_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    const avgLeg = (pairDrops.f + pairDrops.r) * 0.5;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLeg.toFixed(4)),
            frontLegLength: Number(pairDrops.f.toFixed(4)),
            rearLegLength: Number(pairDrops.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}