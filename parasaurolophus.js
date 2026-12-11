// Asset: parasaurolophus | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi Parasaurolophus hadrosaur with sweeping acoustic cranial crest,
// duck-bill beak, 3-zone countershaded musculature, digitigrade quadruped rig & tiered expedition tack.

export const meta = {
    id: 'parasaurolophus',
    name: 'Parasaurolophus',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['dinosaur', 'parasaurolophus', 'hadrosaur', 'herbivore', 'cretaceous', 'prehistoric', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cretaceous_emerald', options: ['cretaceous_emerald', 'amber_canyon', 'twilight_lagoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.88, min: 1.64, max: 2.16, step: 0.06 },
        crestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Explorer Parasaur', values: { colorway: 'cretaceous_emerald', accentColor: '', bodyLength: 1.88, crestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Juvenile Parasaur', values: { colorway: 'cretaceous_emerald', accentColor: '', bodyLength: 1.64, crestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Bull Expedition Parasaur', values: { colorway: 'amber_canyon', accentColor: '', bodyLength: 2.16, crestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Lagoon Parasaur', values: { colorway: 'twilight_lagoon', accentColor: '#00E5FF', bodyLength: 1.92, crestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Canyon Alpha', values: { colorway: 'amber_canyon', accentColor: '#FF9E2C', bodyLength: 2.00, crestScale: 1.25, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['triceratops_mount', 'stegosaurus_grazer', 'cretaceous_fern_grove', 'prehistoric_explorer_camp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedSaddlePad, buildSaddleBedroll, makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cretaceous_emerald', 'amber_canyon', 'twilight_lagoon'], 'cretaceous_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.64, 2.16, 1.88);
    const crestScale = clamp(options.crestScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        cretaceous_emerald: {
            hide: '#3E7A5B', stripe: '#224739', belly: '#D8CFA8', beak: '#B9986B',
            crestTip: '#D97B38', leather: '#5E3B22', cloth: '#C44536', brass: '#D4A24C', glow: '#FF9E2C'
        },
        amber_canyon: {
            hide: '#B56338', stripe: '#63301E', belly: '#E6CFA8', beak: '#C4AA80',
            crestTip: '#D93B3B', leather: '#4D311E', cloth: '#3B6E6C', brass: '#E0B252', glow: '#FF9E2C'
        },
        twilight_lagoon: {
            hide: '#2F5C73', stripe: '#1B3447', belly: '#BBD0D4', beak: '#8DA2AD',
            crestTip: '#34B3C4', leather: '#3B2D2A', cloth: '#693B69', brass: '#B8C4D0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cretaceous_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.36 * S,
        chestRy: 0.44 * S,
        hipY: 1.02 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        saddleZ: 0.04 * S,
        neckH: 0.56 * S,
        neckFwd: 0.54 * S,
        headLen: 0.54 * S,
        craniumW: 0.21 * S,
        craniumH: 0.22 * S,
        snoutW: 0.135 * S,
        snoutH: 0.115 * S,
        crestLen: 0.68 * crestScale * S,
        tailLen: 1.62 * S,
        armorTier
    });

    const matHide = makeMat('mat_parasaur_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.56, metalness: 0.02, microKind: 'scales', normalScale: 0.65, aoMode: 'warm'
    });
    const matStripe = makeMat('mat_parasaur_stripe', 'organic_skin', {
        color: pal.stripe, roughness: 0.52, metalness: 0.02, microKind: 'scales', normalScale: 0.55, aoMode: 'warm'
    });
    const matBelly = makeMat('mat_parasaur_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle', normalScale: 0.45, aoMode: 'warm'
    });
    const matBeak = makeMat('mat_parasaur_beak', 'secondary_trim', {
        color: pal.beak, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone', normalScale: 0.5
    });
    const matCrestTip = makeMat('mat_parasaur_crest_tip', 'organic_skin', {
        color: pal.crestTip, roughness: 0.46, metalness: 0.03, microKind: 'horn_bone', normalScale: 0.45
    });
    const matLeather = makeMat('mat_parasaur_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather', normalScale: 0.6
    });
    const matCloth = makeMat('mat_parasaur_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', normalScale: 0.55
    });
    const matBrass = makeMat('mat_parasaur_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_parasaur_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_expedition_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#2B2118';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6CFA8';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.42, cy + r * 0.22);
        ctx.quadraticCurveTo(cx - r * 0.10, cy - r * 0.45, cx + r * 0.46, cy - r * 0.34);
        ctx.quadraticCurveTo(cx + r * 0.05, cy - r * 0.08, cx + r * 0.26, cy + r * 0.28);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('CRETA', cx, cy + r * 0.62, r * 1.1);
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cretaceous_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_parasaur_hide) matByName.mat_parasaur_hide.color.set(p.hide);
        if (matByName.mat_parasaur_stripe) matByName.mat_parasaur_stripe.color.set(p.stripe);
        if (matByName.mat_parasaur_belly) matByName.mat_parasaur_belly.color.set(p.belly);
        if (matByName.mat_parasaur_beak) matByName.mat_parasaur_beak.color.set(p.beak);
        if (matByName.mat_parasaur_crest_tip) matByName.mat_parasaur_crest_tip.color.set(p.crestTip);
        if (matByName.mat_parasaur_leather) matByName.mat_parasaur_leather.color.set(p.leather);
        if (matByName.mat_parasaur_cloth) matByName.mat_parasaur_cloth.color.set(p.cloth);
        if (matByName.mat_parasaur_brass) matByName.mat_parasaur_brass.color.set(p.brass);
        if (matByName.mat_parasaur_glow) {
            matByName.mat_parasaur_glow.color.set(g);
            setDayEmissive(matByName.mat_parasaur_glow, g, 0.18);
            setNightEmissive(matByName.mat_parasaur_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.90, 1.06, 0.075 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.14,
        sternalKeel: 0.10,
        bellyFlat: 0.18,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.06, flankTuck: 0.10, haunchFlare: 0.18 }
    });
    const torsoMesh = markNamedPart(makeMesh('parasaur_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 18 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershaded belly scutes (strictly inside [-0.76*halfL, +0.72*halfL])
    for (let i = 0; i < 4; i++) {
        const zBand = (-0.54 + i * 0.36) * L.halfL;
        const sl = torsoSpec.evalAtZ(zBand);
        const bellyGeo = makeCurvedPatch(sl.rx * 1.42, 0.32 * L.halfL, 0.022 * S, 1.65 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.35 });
        const bellyMesh = makeMesh(`parasaur_belly_scute_${i + 1}`, bellyGeo, matBelly);
        bellyMesh.position.set(0, sl.botY + 0.012 * S, zBand);
        bellyMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(bellyMesh);
    }

    // Flank countershading dorsal-lateral stripe bands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < 3; i++) {
            const zBand = (-0.42 + i * 0.42) * L.halfL;
            const frame = torsoSpec.evalSurfaceFrameAt(zBand, sgn * Math.PI * 0.36, 0.004 * S);
            const stripeGeo = makeCurvedPatch(0.11 * S, 0.24 * S, 0.016 * S, 1.2 / S, 0.9 / S, { segX: 5, segY: 3, oval: 0.65 });
            const stripeMesh = makeMesh(`parasaur_flank_stripe_${side}_${i + 1}`, stripeGeo, matStripe);
            stripeMesh.position.set(...frame.pos);
            stripeMesh.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.26);
            bodyPivot.add(stripeMesh);
        }
    }

    // Static muscular scapula & heavy hadrosaur haunch masses blended into torso
    bodyPivot.updateMatrixWorld(true);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.25, scaleZ: 1.05, seed: 11 + sgn });
        const scapMesh = makeMesh(`parasaur_scapula_${side}`, scapGeo, matHide);
        scapMesh.position.set(sgn * (sFront.rx * 0.78), sFront.cy - 0.02 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(scapMesh);
        scapMesh.updateMatrixWorld(true);
        blendSeamNormals(scapMesh, scapMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.06 * S);

        const haunchGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, scaleX: 0.74, scaleY: 1.22, scaleZ: 1.18, seed: 23 + sgn });
        const haunchMesh = makeMesh(`parasaur_haunch_${side}`, haunchGeo, matHide);
        haunchMesh.position.set(sgn * (sRear.rx * 0.74), sRear.cy - 0.03 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunchMesh);
        haunchMesh.updateMatrixWorld(true);
        blendSeamNormals(haunchMesh, haunchMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.08 * S);
    }

    // Hero Asymmetry (wild): left haunch healed battle scar band when armorTier <= 1
    if (armorTier <= 1) {
        const scarFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ + 0.06 * S, Math.PI * 0.46, 0.008 * S);
        const scarGeo = makeTaperedTube(
            [[0, -0.09 * S, -0.05 * S], [0.008 * S, 0, 0], [0, 0.09 * S, 0.05 * S]],
            [0.006 * S, 0.013 * S, 0.005 * S], 8, 6
        );
        const scarMesh = makeMesh('parasaur_haunch_scar_l', scarGeo, matBelly);
        scarMesh.position.set(...scarFrame.pos);
        bodyPivot.add(scarMesh);
    }

    // Dorsal osteoderm ridge along spine (strictly excluded from |z - L.saddleZ| <= 0.18*S for seat clearance)
    const ridgeCount = armorTier >= 1 ? 7 : 5;
    for (let i = 0; i < ridgeCount; i++) {
        const u = i / Math.max(1, ridgeCount - 1);
        const zSpine = (-0.72 + u * 1.44) * L.halfL;
        if (Math.abs(zSpine - L.saddleZ) <= 0.18 * S) continue;
        const sl = torsoSpec.evalAtZ(zSpine);
        const hScale = (armorTier >= 1 ? 1.22 : 0.78) * (1.0 - Math.abs(u - 0.45) * 0.35);
        const ridgePts = [
            [-0.045 * S, 0],
            [-0.028 * S, 0.075 * hScale * S],
            [0.018 * S, 0.085 * hScale * S],
            [0.052 * S, 0]
        ];
        const ridgeGeo = makeBeveledExtrude(ridgePts, 0.028 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 });
        const ridgeMesh = makeMesh(`parasaur_dorsal_ridge_${i + 1}`, ridgeGeo, i % 2 === 0 ? matStripe : matCrestTip);
        ridgeMesh.position.set(0, sl.topY - 0.014 * S, zSpine);
        ridgeMesh.rotation.z = (rand() - 0.5) * 0.05;
        bodyPivot.add(ridgeMesh);
    }

    // Graceful S-curved hadrosaur neck
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.045 * S,
        browRidge: 0.022 * S,
        orbitIndent: 0.018 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S,
        name: 'parasaur_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.50,
        rMid: L.chestRy * 0.36,
        rTip: 0.108 * S,
        aspect: 1.15,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Ventral throat dewlap scutes + dorsal neck ridge nodules via neck eval helpers
    for (const [idx, u] of [0.22, 0.46, 0.68].entries()) {
        const throatInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.006 * S);
        const throatGeo = makeRoundedBox(throatInfo.radius * 1.18, 0.024 * S, 0.095 * S, 0.009 * S, 1, 2.3);
        const throatMesh = makeMesh(`parasaur_throat_scute_${idx + 1}`, throatGeo, matBelly);
        throatMesh.position.set(...throatInfo.localPos);
        throatMesh.rotation.set(throatInfo.rotX, 0, 0);
        throatInfo.bone.add(throatMesh);

        const napeInfo = neckRes.evalNeckAt(u, 0.008 * S);
        const napePts = [
            [-0.036 * S, 0],
            [-0.018 * S, (armorTier >= 1 ? 0.068 : 0.044) * S],
            [0.022 * S, (armorTier >= 1 ? 0.056 : 0.036) * S],
            [0.038 * S, 0]
        ];
        const napeGeo = makeBeveledExtrude(napePts, 0.022 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const napeMesh = makeMesh(`parasaur_nape_crest_${idx + 1}`, napeGeo, matStripe);
        napeMesh.position.set(...napeInfo.localPos);
        napeInfo.bone.add(napeMesh);
    }

    // Head pivot + structural pitch offset
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-48, 48], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('parasaur_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matHide, trim: matStripe, horn: matBeak, nostril: matStripe, gum: matCloth
    }, {
        faceHost: headOffset,
        archetypeRole: 'draconic',
        irisColor: pal.glow,
        pupilShape: 'round',
        hasArticulatedJaw: true,
        fangPairs: 0,
        browFierceness: 0.25
    });

    // Iconic wide keratinous duck-bill beak (upper rhamphotheca + lower bill cap)
    const beakTipPt = evalCreatureHeadPoint(headSpec, 0.96, 0, 0);
    const upperBeakGeo = makeRoundedBox(L.snoutW * 1.24, L.snoutH * 0.56, L.headLen * 0.34, 0.026 * S, 2, 2.3, 0.86);
    const upperBeak = markNamedPart(makeMesh('parasaur_upper_beak', upperBeakGeo, matBeak));
    upperBeak.position.set(0, beakTipPt[1] - 0.028 * S, beakTipPt[2] - L.headLen * 0.06);
    upperBeak.rotation.x = 0.16;
    headOffset.add(upperBeak);

    const lowerBeakGeo = makeRoundedBox(L.snoutW * 1.04, L.snoutH * 0.40, L.headLen * 0.28, 0.020 * S, 2, 2.3, 0.88);
    const lowerBeak = makeMesh('parasaur_lower_beak', lowerBeakGeo, matBeak);
    if (faceRes && faceRes.jawHost) {
        lowerBeak.position.set(0, -0.042 * S, L.headLen * 0.62);
        faceRes.jawHost.add(lowerBeak);
    } else {
        lowerBeak.position.set(0, beakTipPt[1] - 0.064 * S, beakTipPt[2] - L.headLen * 0.09);
        headOffset.add(lowerBeak);
    }

    // Iconic sweeping backward tubular Parasaurolophus acoustic cranial crest
    const crestRoot = evalCreatureHeadPoint(headSpec, 0.54, 0, -0.015 * S);
    const cL = L.crestLen;
    const crestPts = [
        [0, crestRoot[1] - 0.010 * S, crestRoot[2] + 0.04 * S],
        [0, crestRoot[1] + 0.095 * S, crestRoot[2] - cL * 0.22],
        [0, crestRoot[1] + 0.205 * S * crestScale, crestRoot[2] - cL * 0.52],
        [0, crestRoot[1] + 0.265 * S * crestScale, crestRoot[2] - cL * 0.82],
        [0, crestRoot[1] + 0.250 * S * crestScale, crestRoot[2] - cL * 1.04]
    ];
    const crestRadii = [0.056 * S, 0.066 * S, 0.058 * S, 0.044 * S, 0.024 * S];
    const crestGeo = makeTaperedTube(crestPts, crestRadii, 18, 12, {
        profile: 'd_trim', aspect: 1.52, normalHint: [0, 1, 0], capEnds: true
    });
    const crestMesh = markNamedPart(makeMesh('parasaur_acoustic_crest', crestGeo, matCrestTip));
    headOffset.add(crestMesh);

    // Crest-to-cranium dorsal webbing frill connecting crest underside to occiput
    const webPts = [
        [crestRoot[2] - cL * 0.58, crestRoot[1] + 0.16 * S * crestScale],
        [crestRoot[2] - cL * 0.16, crestRoot[1] + 0.07 * S],
        [crestRoot[2] - 0.06 * S, crestRoot[1] - 0.02 * S],
        [crestRoot[2] - cL * 0.36, crestRoot[1] + 0.02 * S]
    ];
    const webGeo = makeBeveledExtrude(webPts, 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
    headOffset.add(makeMesh('parasaur_crest_webbing', webGeo, matStripe));

    // Twin lateral acoustic resonance channels along crest flanks (localized emissive in nightMode)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const slitPts = [
            [sgn * 0.044 * S, crestRoot[1] + 0.115 * S, crestRoot[2] - cL * 0.24],
            [sgn * 0.046 * S, crestRoot[1] + 0.212 * S * crestScale, crestRoot[2] - cL * 0.52],
            [sgn * 0.036 * S, crestRoot[1] + 0.264 * S * crestScale, crestRoot[2] - cL * 0.80]
        ];
        const slitGeo = makeTaperedTube(slitPts, [0.009 * S, 0.012 * S, 0.008 * S], 12, 8);
        headOffset.add(makeMesh(`parasaur_crest_resonator_${side}`, slitGeo, matGlow));
    }

    // Brass acoustic resonance bands on crest when armorTier >= 2
    if (armorTier >= 2) {
        const bandProfile = [
            [0.046 * S, -0.022 * S], [0.068 * S, -0.022 * S], [0.072 * S, 0],
            [0.068 * S, 0.022 * S], [0.046 * S, 0.022 * S]
        ];
        for (const [idx, uPos] of [[1, 0.34], [2, 0.64]]) {
            const bandGeo = makeLatheProfile(bandProfile, 14, [0.85, 1.0, 1.32]);
            const bandMesh = makeMesh(`parasaur_crest_band_${idx}`, bandGeo, matBrass);
            bandMesh.position.set(
                0,
                crestRoot[1] + (0.095 + uPos * 0.18 * crestScale) * S,
                crestRoot[2] - cL * uPos
            );
            bandMesh.rotation.x = Math.PI * 0.42;
            headOffset.add(bandMesh);
        }
    }

    // Quadruped hadrosaur limbs (powerful hindlimbs, sleeker forelimbs, solved flat on y = 0)
    const deg = Math.PI / 180;
    let frontLegLenMetric = 0;
    let rearLegLenMetric = 0;
    let hockHeightMetric = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const footClearY = (isFront ? 0.055 : 0.068) * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        const upperLen = totalDrop * 0.42;
        const lowerLen = totalDrop * 0.36;
        const tarsusLen = totalDrop * 0.22;
        if (isFront) frontLegLenMetric = totalDrop;
        else {
            rearLegLenMetric = totalDrop;
            hockHeightMetric = tarsusLen * Math.cos(a3) + footClearY;
        }
        const rTop = (isFront ? 0.115 : 0.155) * S;
        const rJoint = (isFront ? 0.072 : 0.096) * S;
        const rEnd = (isFront ? 0.056 : 0.068) * S;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen,
                lowerLen,
                tarsusLen,
                rTop,
                rJoint,
                rEnd,
                chubbyFlare: isFront ? 0.16 : 0.22,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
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

            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'dino_three_toe', {
                primary: matHide, claw: matBeak, pad: matBelly
            }, { scale: (isFront ? 0.92 : 1.18) * S });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);

            if (armorTier >= 3) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.76,
                    clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.008 * S, radialSeg: 12
                });
                const cuffMesh = makeMesh(`parasaur_leg_guard_${prefix}${side}`, cuffGeo, matLeather);
                leg.lowerAttachFrame.add(cuffMesh);
            }
        }
    }

    // Long, deep, laterally compressed hadrosaur balancing tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'parasaur_tail',
        zAttach: -L.halfL * 0.80,
        length: L.tailLen,
        droopY: -0.05 * S,
        rBase: L.chestRy * 0.44,
        rMid: L.chestRy * 0.28,
        rTip: 0.032 * S,
        aspect: 1.42,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 26], y: [-38, 38] }
        });
    }

    // Sculpted dorsal tail osteoderm fins along tail bones
    for (let i = 0; i < 2; i++) {
        const bone = tailRes.bones[i];
        const finH = (0.095 - i * 0.025) * S;
        const finPts = [
            [-0.14 * S, 0],
            [-0.08 * S, finH],
            [0.06 * S, finH * 0.88],
            [0.14 * S, 0]
        ];
        const finGeo = makeBeveledExtrude(finPts, 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const finMesh = makeMesh(`parasaur_tail_fin_${i + 1}`, finGeo, i === 0 ? matStripe : matCrestTip);
        finMesh.position.set(0, (0.14 - i * 0.04) * S, -0.18 * S);
        bone.add(finMesh);
    }

    // Tiered expedition saddle, harness, asymmetric bedroll & specimen satchel (armorTier >= 2)
    if (armorTier >= 2) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.26 * S, L.saddleZ + 0.24 * S, {
            thickness: 0.024 * S, clearance: 0.010 * S, spanAngleDeg: 108
        });
        bodyPivot.add(markNamedPart(makeMesh('parasaur_saddle_pad', saddlePadGeo, matLeather)));

        // Saddle cloth blanket stepped cleanly under leather pad
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.30 * S, L.saddleZ + 0.28 * S, {
            thickness: 0.012 * S, clearance: 0.004 * S, spanAngleDeg: 122
        });
        bodyPivot.add(makeMesh('parasaur_saddle_blanket', blanketGeo, matCloth));

        // Sculpted pommel & cantle arches
        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.20 * S, 0, 0.032 * S);
        const pommelGeo = makeRoundedBox(0.24 * S, 0.09 * S, 0.075 * S, 0.022 * S, 2, 2.4);
        const pommelMesh = makeMesh('parasaur_saddle_pommel', pommelGeo, matLeather);
        pommelMesh.position.set(pommelPt[0], pommelPt[1] + 0.024 * S, pommelPt[2]);
        pommelMesh.rotation.x = 0.22;
        bodyPivot.add(pommelMesh);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.22 * S, 0, 0.032 * S);
        const cantleGeo = makeRoundedBox(0.28 * S, 0.11 * S, 0.08 * S, 0.024 * S, 2, 2.4);
        const cantleMesh = makeMesh('parasaur_saddle_cantle', cantleGeo, matLeather);
        cantleMesh.position.set(cantlePt[0], cantlePt[1] + 0.032 * S, cantlePt[2]);
        cantleMesh.rotation.x = -0.24;
        bodyPivot.add(cantleMesh);

        // Chest breastplate harness strap wrapping around front chest
        const chestStrapPts = [];
        for (let i = 0; i <= 8; i++) {
            const ang = -Math.PI * 0.45 + (i / 8) * Math.PI * 0.90;
            chestStrapPts.push(torsoSpec.evalSurfaceAt(L.frontZ + 0.16 * S, ang, 0.012 * S));
        }
        const chestStrapGeo = makeTaperedTube(chestStrapPts, 0.024 * S, 14, 8, { profile: 'strap', aspect: 0.45 });
        bodyPivot.add(makeMesh('parasaur_chest_harness', chestStrapGeo, matLeather));

        // Brass chest lantern / compass medallion (localized emissive core)
        const chestMedPt = torsoSpec.evalSurfaceAt(L.frontZ + 0.19 * S, Math.PI * 0.98, 0.018 * S);
        const chestRingGeo = makeLatheProfile([[0, -0.014 * S], [0.056 * S, -0.014 * S], [0.062 * S, 0.014 * S], [0, 0.014 * S]], 14);
        const chestRing = makeMesh('parasaur_chest_medallion', chestRingGeo, matBrass);
        chestRing.position.set(0, sFront.cy - 0.06 * S, L.halfL * 0.86);
        chestRing.rotation.x = Math.PI * 0.44;
        bodyPivot.add(chestRing);
        const chestGemGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, scaleZ: 0.65 });
        const chestGem = makeMesh('parasaur_chest_lantern_gem', chestGemGeo, matGlow);
        chestGem.position.set(0, sFront.cy - 0.06 * S, L.halfL * 0.88);
        bodyPivot.add(chestGem);

        // Hero Asymmetry 1: Surface-conformed rolled bedroll on right flank
        buildSaddleBedroll('parasaur_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.28 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero Asymmetry 2: Expedition specimen satchel on left flank with circular crest decal
        const satchelFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.20 * S, Math.PI * 0.56, 0.042 * S);
        const satchelGeo = makeRoundedBox(0.11 * S, 0.22 * S, 0.26 * S, 0.024 * S, 2, 2.4);
        const satchelMesh = markNamedPart(makeMesh('parasaur_field_satchel_l', satchelGeo, matLeather));
        satchelMesh.position.set(...satchelFrame.pos);
        satchelMesh.rotation.set(0, 0.08, -0.18);
        bodyPivot.add(satchelMesh);
        const claspGeo = makeRoundedBox(0.028 * S, 0.052 * S, 0.052 * S, 0.008 * S, 1, 2.4);
        const claspMesh = makeMesh('parasaur_satchel_clasp_l', claspGeo, matBrass);
        claspMesh.position.set(0.052 * S, -0.015 * S, 0);
        satchelMesh.add(claspMesh);
        mountSurfaceDecal('parasaur_satchel_emblem', satchelMesh, decalCrest, [0.11 * S, 0.11 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.032 * S]
        });

        // Extra tier-3 expedition brass spyglass canister on rear right cantle
        if (armorTier >= 3) {
            const tubeFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.40 * S, -Math.PI * 0.34, 0.028 * S);
            const tubeGeo = makeLatheProfile([
                [0, -0.13 * S], [0.044 * S, -0.13 * S], [0.048 * S, -0.10 * S],
                [0.042 * S, 0.10 * S], [0.048 * S, 0.13 * S], [0, 0.13 * S]
            ], 12);
            const tubeMesh = makeMesh('parasaur_expedition_canister_r', tubeGeo, matBrass);
            tubeMesh.position.set(...tubeFrame.pos);
            tubeMesh.rotation.set(Math.PI * 0.5, 0, -0.28);
            bodyPivot.add(tubeMesh);
        }

        // Dynamic swinging stirrups & bridle sockets
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.028 * S), sMid.cy + 0.06 * S, L.saddleZ + 0.06 * S], {
                role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
            });
            const strapGeo = makeRoundedBox(0.026 * S, 0.36 * S, 0.042 * S, 0.008 * S, 1, 2.4);
            const strapMesh = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
            strapMesh.position.set(0, -0.18 * S, 0);
            stPivot.add(strapMesh);
            const ironGeo = makeRoundedBox(0.038 * S, 0.088 * S, 0.11 * S, 0.012 * S, 1, 2.6);
            const ironMesh = makeMesh(`stirrup_iron_${side}`, ironGeo, matBrass);
            ironMesh.position.set(0, -0.37 * S, 0);
            stPivot.add(ironMesh);
            addSocket(`stirrup_${side}`, stPivot, [0, -0.37 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
            addSocket(`bridle_${side}`, headOffset, [sgn * (L.snoutW * 0.62), -0.02 * S, L.headLen * 0.58], [0, 0, 0], { accepts: ['reins_anchor'] });
        }
    }

    // Core quadruped_creature sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 2 ? 0.042 : 0.014) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.68, L.headLen * 0.18], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    if (faceRes && faceRes.jawHost) {
        addSocket('mouth_fx', faceRes.jawHost, [0, 0.01 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    } else {
        addSocket('mouth_fx', headOffset, [0, -0.06 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    // Analytical colliders (3 primitives, layer: creature)
    addCollider({
        name: 'col_parasaur_torso', type: 'capsule', parentNode: bodyPivot,
        center: [0, 0.02 * S, 0], radius: L.chestRx * 1.05, height: L.len * 1.08, axis: 'z', layer: 'creature'
    });
    addCollider({
        name: 'col_parasaur_head', type: 'sphere', parentNode: headPivot,
        center: [0, 0.05 * S, L.headLen * 0.25], radius: L.headLen * 0.45, layer: 'creature'
    });
    addCollider({
        name: 'col_parasaur_tail', type: 'capsule', parentNode: tailRes.bones[0],
        center: [0, 0, -L.tailLen * 0.36], radius: L.chestRy * 0.34, height: L.tailLen * 0.85, axis: 'z', layer: 'creature'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLenMetric + rearLegLenMetric) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLenMetric.toFixed(4)),
            rearLegLength: Number(rearLegLenMetric.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(hockHeightMetric.toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.37 * S).toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}