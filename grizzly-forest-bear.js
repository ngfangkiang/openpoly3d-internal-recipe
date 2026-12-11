// Asset: grizzly_forest_bear | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_creature) | 3-Zone Countershaded Bear + Modular Ranger Gear
// Rig: body_pivot -> neck/head/ears/jaw + 4x 3-bone digitigrade legs + 2-bone stub tail

export const meta = {
    id: 'grizzly_forest_bear',
    name: 'Grizzly Forest Bear',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_creature', 'rideable_mount', 'equippable_sockets'],
    sceneTags: ['bear', 'grizzly', 'wildlife', 'forest', 'quadruped', 'animal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'grizzly_brown', options: ['grizzly_brown', 'polar_arctic', 'obsidian_spirit', 'honey_cinnamon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.44, min: 1.28, max: 1.62, step: 0.06 },
        humpBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grizzly Ranger Bear', values: { colorway: 'grizzly_brown', accentColor: '', bodyLength: 1.44, humpBulk: 1.0, gearTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Cinnamon Cub', values: { colorway: 'honey_cinnamon', accentColor: '', bodyLength: 1.28, humpBulk: 0.85, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armored Polar Titan', values: { colorway: 'polar_arctic', accentColor: '', bodyLength: 1.62, humpBulk: 1.25, gearTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Obsidian Spirit Bear', values: { colorway: 'obsidian_spirit', accentColor: '#00E5FF', bodyLength: 1.46, humpBulk: 1.05, gearTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Expedition Pack Bear', values: { colorway: 'grizzly_brown', accentColor: '#FF9E2C', bodyLength: 1.52, humpBulk: 1.15, gearTier: 2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['forest_timber_wolf', 'woodland_red_fox', 'camping_pine_log', 'ranger_leather_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grizzly_brown', 'polar_arctic', 'obsidian_spirit', 'honey_cinnamon'], 'grizzly_brown');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.28, 1.62, 1.44);
    const humpBulk = clamp(options.humpBulk, 0.85, 1.25, 1.0);
    const gearTier = clampInt(options.gearTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, humpBulk, gearTier, nightMode, scale: S });

    const PALETTES = {
        grizzly_brown: { fur: '#6B442A', dorsal: '#4A2D1B', ventral: '#B8926A', earIn: '#C48A72', claw: '#2E2620', leather: '#5A3A22', metal: '#D4A24C', cloth: '#3B8C5A', gem: '#FF9E2C', iris: '#8C4E1F' },
        polar_arctic: { fur: '#E8EEF2', dorsal: '#CDD9E2', ventral: '#F7FAFC', earIn: '#D8B4A8', claw: '#3B424C', leather: '#4C3629', metal: '#9EB0C2', cloth: '#2F6FD6', gem: '#00E5FF', iris: '#3B6E8C' },
        obsidian_spirit: { fur: '#2B2F38', dorsal: '#1C1F26', ventral: '#525B6B', earIn: '#6B5864', claw: '#191B20', leather: '#3A2820', metal: '#8E99A8', cloth: '#4C3B6E', gem: '#00E5FF', iris: '#00C8E6' },
        honey_cinnamon: { fur: '#9C5E34', dorsal: '#784422', ventral: '#E2C298', earIn: '#D69A82', claw: '#362B22', leather: '#634025', metal: '#D4A24C', cloth: '#C93B4B', gem: '#FF9E2C', iris: '#7A4218' }
    };
    const pal = PALETTES[colorway] || PALETTES.grizzly_brown;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.36 * S * (0.94 + humpBulk * 0.06),
        chestRy: 0.37 * S * (0.94 + humpBulk * 0.06),
        hipY: 0.68 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        saddleZ: -0.02 * S,
        headLen: 0.42 * S,
        craniumW: 0.29 * S,
        craniumH: 0.27 * S,
        snoutW: 0.165 * S,
        snoutH: 0.155 * S,
        neckH: 0.20 * S,
        neckFwd: 0.24 * S,
        humpBulk,
        gearTier
    });

    const matFur = makeMat('mat_bear_fur', 'organic_skin', { color: pal.fur, roughness: 0.78, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matDorsal = makeMat('mat_bear_dorsal', 'secondary_trim', { color: pal.dorsal, roughness: 0.84, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matVentral = makeMat('mat_bear_ventral', 'cloth_accent', { color: pal.ventral, roughness: 0.82, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matEarIn = makeMat('mat_bear_ear_in', 'organic_skin', { color: pal.earIn, roughness: 0.66, metalness: 0.02 });
    const matClaw = makeMat('mat_bear_claw', 'stone_mineral', { color: pal.claw, roughness: 0.34, metalness: 0.06, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_bear_leather', 'wood_natural', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_bear_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_bear_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_bear_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_bear_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B281C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.58, w * 0.15, h * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        const toePts = [[-0.17, -0.04], [-0.06, -0.14], [0.06, -0.14], [0.17, -0.04]];
        for (const [tx, ty] of toePts) {
            ctx.beginPath();
            ctx.ellipse(w * (0.5 + tx), h * (0.5 + ty), w * 0.048, h * 0.065, tx * 0.8, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grizzly_brown;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bear_fur) matByName.mat_bear_fur.color.set(p.fur);
        if (matByName.mat_bear_dorsal) matByName.mat_bear_dorsal.color.set(p.dorsal);
        if (matByName.mat_bear_ventral) matByName.mat_bear_ventral.color.set(p.ventral);
        if (matByName.mat_bear_ear_in) matByName.mat_bear_ear_in.color.set(p.earIn);
        if (matByName.mat_bear_claw) matByName.mat_bear_claw.color.set(p.claw);
        if (matByName.mat_bear_leather) matByName.mat_bear_leather.color.set(p.leather);
        if (matByName.mat_bear_metal) matByName.mat_bear_metal.color.set(p.metal);
        if (matByName.mat_bear_cloth) matByName.mat_bear_cloth.color.set(p.cloth);
        if (matByName.mat_bear_gem) {
            matByName.mat_bear_gem.color.set(g);
            setDayEmissive(matByName.mat_bear_gem, g, 0.18);
            setNightEmissive(matByName.mat_bear_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.98, 0.035 * S, {
        proportionMode: 'chibi_steed',
        dorsalRidge: 0.07 * L.humpBulk,
        sternalKeel: 0.08,
        bellyFlat: 0.14,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.05, flankTuck: 0.04, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('bear_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matFur));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Signature grizzly shoulder hump & muscular haunches
    const humpGeo = makeSmoothBlob(0.24 * S * L.humpBulk, { wSeg: 12, hSeg: 9, amp: 0.05, freq: 2.2, scaleX: 1.18, scaleY: 0.88, scaleZ: 1.32, seed: 11 });
    const humpMesh = markNamedPart(makeMesh('bear_shoulder_hump', humpGeo, matDorsal));
    humpMesh.position.set(0, sFront.topY - 0.09 * S, L.frontZ - 0.02 * S);
    bodyPivot.add(humpMesh);
    humpGeo.dispose();

    const chestRuffGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 1.16, scaleY: 0.92, scaleZ: 0.88, seed: 17 });
    const chestRuff = makeMesh('bear_chest_ruff', chestRuffGeo, matVentral);
    chestRuff.position.set(0, sFront.cy - sFront.ry * 0.24, L.halfL * 0.72);
    bodyPivot.add(chestRuff);
    chestRuffGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.17 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.82, scaleY: 1.12, scaleZ: 1.18, seed: side === 'l' ? 23 : 29 });
        const scap = makeMesh(`bear_scapula_${side}`, scapGeo, matFur);
        scap.position.set(sgn * (sFront.rx * 0.68), sFront.cy + 0.02 * S, L.frontZ + 0.01 * S);
        bodyPivot.add(scap);
        scapGeo.dispose();

        const haunchGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.84, scaleY: 1.14, scaleZ: 1.24, seed: side === 'l' ? 31 : 37 });
        const haunch = makeMesh(`bear_haunch_${side}`, haunchGeo, matFur);
        haunch.position.set(sgn * (sRear.rx * 0.66), sRear.cy + 0.01 * S, L.rearZ - 0.01 * S);
        bodyPivot.add(haunch);
        haunchGeo.dispose();
    }

    // 3-Zone countershading: ventral belly patch (strictly inside [-0.75*halfL, +0.75*halfL])
    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.18, L.len * 0.62, 0.022 * S, 1.45, 0.35, { segX: 6, segY: 3, oval: 0.82 });
    const bellyPatch = makeMesh('bear_ventral_belly', bellyPatchGeo, matVentral);
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, 0.01 * S);
    bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPatch);
    bellyPatchGeo.dispose();

    // Dorsal fur tufts strictly clear of rider_seat (|z - saddleZ| > 0.18 * S)
    const tuftPositions = [
        [0, L.frontZ + 0.04 * S, 0.11 * S, 0.065 * S],
        [0.05 * S, L.frontZ - 0.06 * S, 0.095 * S, 0.055 * S],
        [0, L.rearZ - 0.04 * S, 0.09 * S, 0.052 * S]
    ];
    for (let i = 0; i < tuftPositions.length; i++) {
        const [tx, tz, tLen, tRad] = tuftPositions[i];
        const st = torsoSpec.evalAtZ(tz);
        const tuftGeo = makeSmoothBlob(tRad, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.4, scaleX: 1.1, scaleY: 0.72, scaleZ: tLen / tRad, seed: 41 + i * 7 });
        const tuft = makeMesh(`bear_dorsal_tuft_${i + 1}`, tuftGeo, matDorsal);
        tuft.position.set(tx, st.topY + 0.018 * S, tz);
        tuft.rotation.set(-0.22 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.08);
        bodyPivot.add(tuft);
        tuftGeo.dispose();
    }

    // Short, powerful bear neck + broad sculpted bear head
    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.024 * S,
        browRidge: 0.022 * S,
        cheekboneFlare: 0.026 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matFur, {
        scale: S, name: 'bear_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.21 * S, rMid: 0.185 * S, rTip: 0.155 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH,
        boneCount: 3
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-42, 42], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('bear_head', makeCreatureHeadLoft(headSpec), matFur));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matFur, primary: matFur, trim: matDorsal, nostril: matClaw, horn: matClaw
    }, {
        faceHost: headOffset,
        archetypeRole: 'canine_fox',
        irisColor: pal.iris,
        pupilShape: 'round',
        hasArticulatedJaw: true,
        jawOpenRatio: 0.08,
        fangPairs: 2
    });

    // Lighter bear muzzle bridge highlight
    const muzzlePt = evalCreatureHeadPoint(headSpec, 0.72, 0, -0.008 * S);
    const muzzlePatchGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.25, seed: 53 });
    const muzzlePatch = makeMesh('bear_muzzle_bridge', muzzlePatchGeo, matVentral);
    muzzlePatch.position.set(muzzlePt[0], muzzlePt[1] - 0.012 * S, muzzlePt[2] - 0.01 * S);
    headOffset.add(muzzlePatch);
    muzzlePatchGeo.dispose();

    // Round cupped bear ears + asymmetric cheek ruffs
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.24, sgn * 52, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 22], z: sgn > 0 ? [-15, 25] : [-25, 15] }
        }));
        const earOuterGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 0.96, scaleY: 1.04, scaleZ: 0.56, seed: side === 'l' ? 61 : 67 });
        const earOuter = makeMesh(`bear_ear_outer_${side}`, earOuterGeo, matDorsal);
        earOuter.position.set(sgn * 0.016 * S, 0.036 * S, 0);
        earOuter.rotation.set(-0.14, sgn * 0.22, -sgn * 0.26);
        earPivot.add(earOuter);
        earOuterGeo.dispose();

        const earInnerGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.02, freq: 2.0, scaleX: 0.92, scaleY: 0.96, scaleZ: 0.36, seed: side === 'l' ? 71 : 73 });
        const earInner = makeMesh(`bear_ear_inner_${side}`, earInnerGeo, matEarIn);
        earInner.position.set(sgn * 0.018 * S, 0.034 * S, 0.018 * S);
        earInner.rotation.set(-0.14, sgn * 0.22, -sgn * 0.26);
        earPivot.add(earInner);
        earInnerGeo.dispose();

        const cheekPt = evalCreatureHeadPoint(headSpec, 0.36, sgn * 84, -0.014 * S);
        const ruffScale = side === 'l' ? 1.06 : 0.94;
        const cheekGeo = makeSmoothBlob(0.068 * S * ruffScale, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.2, scaleX: 0.72, scaleY: 0.88, scaleZ: 1.24, seed: side === 'l' ? 79 : 83 });
        const cheek = makeMesh(`bear_cheek_ruff_${side}`, cheekGeo, matFur);
        cheek.position.set(cheekPt[0], cheekPt[1] - 0.02 * S, cheekPt[2]);
        cheek.rotation.set(0.12, sgn * 0.24, 0);
        headOffset.add(cheek);
        cheekGeo.dispose();
    }

    // 4 Powerful Digitigrade Bear Legs + Sculpted Paws (strict +X sign law, exact ground solve)
    const deg = Math.PI / 180;
    const frontLegRefs = {};
    let frontLegLen = 0;
    let rearLegLen = 0;
    let hockHeightVal = 0;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.35 + Math.cos(a3) * 0.23;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const footClearY = 0.055 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else {
            rearLegLen = totalDrop;
            hockHeightVal = footClearY + totalDrop * 0.23 * Math.cos(a3);
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matFur, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.35,
                tarsusLen: totalDrop * 0.23,
                rTop: (isFront ? 0.142 : 0.148) * S,
                rJoint: 0.104 * S,
                rEnd: 0.088 * S,
                chubbyFlare: 0.22,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.68), originY, zPos],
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matDorsal, claw: matClaw, pad: matLeather
            }, { scale: S * 1.28 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (isFront) frontLegRefs[side] = leg;
        }
    }

    // Short rounded bear stub tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matDorsal, {
        scale: S, style: 'terrestrial', name: 'bear_tail',
        points: [[0, 0, 0], [0, -0.04 * S, -0.09 * S], [0, -0.07 * S, -0.16 * S]],
        radii: [0.068 * S, 0.072 * S, 0.045 * S],
        boneCount: 2, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 22], y: [-25, 25] } });
    }

    // Tier 1+: Ranger collar, asymmetric right-side spirit tag & flank satchel
    if (gearTier >= 1) {
        const collarPts = [];
        const cSegs = 14;
        const cRad = 0.205 * S;
        const collarAnchor = neckRes.evalNeckAt(0.28, 0);
        for (let i = 0; i <= cSegs; i++) {
            const a = (i / cSegs) * Math.PI * 2;
            collarPts.push([Math.sin(a) * cRad, Math.cos(a) * cRad * 0.96, 0]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.022 * S, 16, 8, { profile: 'strap', aspect: 1.5, closed: true });
        const collarMesh = markNamedPart(makeMesh('bear_ranger_collar', collarGeo, matLeather));
        collarMesh.position.set(...collarAnchor.localPos);
        collarMesh.rotation.set(0.32, 0, 0);
        collarAnchor.bone.add(collarMesh);
        collarGeo.dispose();

        // Asymmetric ranger brass medallion + spirit stone on right-front collar
        const tagGeo = makeLatheProfile([
            [0, -0.012 * S], [0.046 * S, -0.012 * S], [0.050 * S, 0], [0.046 * S, 0.012 * S], [0, 0.012 * S]
        ], 14);
        const tagMesh = makeMesh('bear_collar_medallion', tagGeo, matMetal);
        tagMesh.position.set(-0.075 * S, -cRad * 0.88, 0.048 * S);
        tagMesh.rotation.set(Math.PI * 0.5 + 0.18, -0.25, 0);
        collarMesh.add(tagMesh);
        tagGeo.dispose();
        mountSurfaceDecal('bear_medallion_crest', tagMesh, matCrestDecal, [0.074 * S, 0.074 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tagMesh
        });

        const spiritGemGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 1.3, scaleZ: 0.75, seed: 91 });
        const spiritGem = makeMesh('bear_collar_gem', spiritGemGeo, matGem);
        spiritGem.position.set(0.045 * S, -cRad * 0.90, 0.052 * S);
        collarMesh.add(spiritGem);
        spiritGemGeo.dispose();

        // Asymmetric leather flank satchel conformed to left flank via evalSurfaceFrameAt
        const satchFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.12 * S, Math.PI * 0.44, 0.032 * S);
        const satchGeo = makeRoundedBox(0.09 * S, 0.18 * S, 0.22 * S, 0.022 * S, 2, 2.3);
        const satchel = markNamedPart(makeMesh('bear_flank_satchel_l', satchGeo, matLeather));
        satchel.position.set(...satchFrame.pos);
        satchel.rotation.set(...satchFrame.rotLongitudinal);
        bodyPivot.add(satchel);
        satchGeo.dispose();

        const claspGeo = makeRoundedBox(0.026 * S, 0.042 * S, 0.046 * S, 0.006 * S, 1, 2.2);
        const clasp = makeMesh('bear_satchel_clasp', claspGeo, matMetal);
        clasp.position.set(0.042 * S, -0.02 * S, 0);
        satchel.add(clasp);
        claspGeo.dispose();
    }

    // Tier 2+: Conformed trail saddle pad, asymmetric right bedroll & foreleg leather cuffs
    if (gearTier >= 2) {
        const padGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.22 * S, {
            segZ: 10, segA: 12, spanAngleDeg: 112, thickness: 0.024 * S, clearance: 0.008 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('bear_trail_blanket', padGeo, matCloth)));

        buildSaddleBedroll('bear_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matMetal }, {
            scale: S, placement: 'flank_longitudinal', side: 'r',
            zCenter: L.saddleZ - 0.20 * S, radius: 0.068 * S, length: 0.34 * S, parent: bodyPivot
        });

        for (const side of ['l', 'r']) {
            const leg = frontLegRefs[side];
            if (!leg) continue;
            const cuffGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.15, yEndFrac: 0.78,
                clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S, radialSeg: 10
            });
            leg.lowerAttachFrame.add(makeMesh(`bear_foreleg_cuff_${side}`, cuffGeo, matLeather));
        }
    }

    // Tier 3: Conformed brow chamfron armor + forehead spirit rune gem + shoulder plates
    if (gearTier >= 3) {
        const helmGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.26, tEnd: 0.84, segZ: 8, segA: 10,
            spanAngleDeg: 72, thickness: 0.014 * S, clearance: 0.012 * S, crestHeight: 0.016 * S
        });
        headOffset.add(markNamedPart(makeMesh('bear_brow_armor', helmGeo, matMetal)));

        const browPt = evalCreatureHeadPoint(headSpec, 0.38, 0, 0.048 * S);
        const browGemGeo = makeRoundedBox(0.036 * S, 0.046 * S, 0.024 * S, 0.009 * S, 1, 2.4);
        const browGem = makeMesh('bear_brow_gem', browGemGeo, matGem);
        browGem.position.set(...browPt);
        headOffset.add(browGem);
        browGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * Math.PI * 0.38, 0.018 * S);
            const shPlateGeo = makeCurvedPatch(0.22 * S, 0.20 * S, 0.016 * S, 1.8, 1.2, { segX: 6, segY: 4, oval: 0.85 });
            const shPlate = makeMesh(`bear_shoulder_plate_${side}`, shPlateGeo, matMetal);
            shPlate.position.set(...shFrame.pos);
            shPlate.rotation.set(0, sgn * Math.PI * 0.5, 0);
            bodyPivot.add(shPlate);
            shPlateGeo.dispose();
        }
    }

    // Standard quadruped sockets & analytical colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (gearTier >= 2 ? 0.036 : 0.014) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    const headTopPt = evalCreatureHeadPoint(headSpec, 0.28, 0, 0.024 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    if (faceRes && faceRes.jawHost && faceRes.jawMouthAnchorLocal) {
        addSocket('mouth_fx', faceRes.jawHost, faceRes.jawMouthAnchorLocal, [0, 0, 0], { accepts: ['vfx_breath'] });
    } else {
        addSocket('mouth_fx', headOffset, [0, -0.05 * S, L.headLen * 0.80], [0, 0, 0], { accepts: ['vfx_breath'] });
    }
    const bagRFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.14 * S, -Math.PI * 0.44, 0.04 * S);
    addSocket('saddlebag_r', bodyPivot, bagRFrame.pos, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_bear_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_bear_head', type: 'sphere', parentNode: headOffset, layer: 'creature', pad: 0.02 * S });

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
            hockHeight: Number(hockHeightVal.toFixed(4))
        }
    });
}