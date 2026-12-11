// Asset: shadow_overlord_beast | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Blueprint: Muscular quadruped Shadow Overlord Beast with draconic cranium, articulated jaw,
// asymmetric battle-scarred horns, 3-tier dread barding, and spiked whip-mace tail.

export const meta = {
    id: 'shadow_overlord_beast',
    name: 'Shadow Overlord Beast',
    pack: 'mecha_kaiju',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'boss_creature'],
    sceneTags: ['kaiju', 'beast', 'shadow', 'overlord', 'monster', 'quadruped', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_obsidian', options: ['abyssal_obsidian', 'crimson_eclipse', 'void_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.15, min: 1.85, max: 2.50, step: 0.05 },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.4, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Overlord', values: { colorway: 'abyssal_obsidian', accentColor: '', bodyLength: 2.15, hornScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Feral Shadow Hound', values: { colorway: 'abyssal_obsidian', accentColor: '', bodyLength: 1.85, hornScale: 0.7, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Titan Behemoth', values: { colorway: 'crimson_eclipse', accentColor: '', bodyLength: 2.50, hornScale: 1.35, armorTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Void Rift Awakened', values: { colorway: 'void_amethyst', accentColor: '#FF3B6B', bodyLength: 2.20, hornScale: 1.1, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Eclipse War-Beast', values: { colorway: 'crimson_eclipse', accentColor: '#FF9E2C', bodyLength: 2.30, hornScale: 1.2, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_overlord_knight', 'abyssal_greatsword', 'shadow_throne_altar', 'void_rift_portal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        createCreatureTorsoSpec, blendSeamNormals, evalCreatureHeadPoint, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_obsidian', 'crimson_eclipse', 'void_amethyst'], 'abyssal_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.85, 2.50, 2.15);
    const hornScale = clamp(options.hornScale, 0.7, 1.4, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        abyssal_obsidian: { hide: '#2B2E3B', belly: '#4E485C', bone: '#D6C9B4', armor: '#3B4252', trim: '#C89B4B', cloth: '#7D2338', core: '#C93BFF' },
        crimson_eclipse: { hide: '#322428', belly: '#5C4346', bone: '#E0D2BE', armor: '#2E2B30', trim: '#D4A24C', cloth: '#9E2430', core: '#FF5238' },
        void_amethyst: { hide: '#262138', belly: '#4A3F66', bone: '#CFC6D8', armor: '#35394D', trim: '#B59AD6', cloth: '#4C286E', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_obsidian;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.44 * S,
        chestRy: 0.46 * S,
        hipY: 1.08 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.02 * S,
        headLen: 0.64 * S,
        neckH: 0.46 * S,
        neckFwd: 0.38 * S,
        hornScale,
        armorTier
    });

    const matHide = makeMat('mat_overlord_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.52, metalness: 0.04, microKind: 'scales', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_overlord_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBone = makeMat('mat_overlord_bone', 'secondary_trim', {
        color: pal.bone, roughness: 0.74, metalness: 0.03, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matArmor = makeMat('mat_overlord_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoMode: 'cool'
    });
    const matTrim = makeMat('mat_overlord_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoMode: 'warm'
    });
    const matCloth = makeMat('mat_overlord_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matCore = makeMat('mat_overlord_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSigil = makeCanvasDecal('mat_overlord_sigil', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1E222E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.lineTo(cx + r * 0.24, cy);
        ctx.lineTo(cx, cy + r * 0.56);
        ctx.lineTo(cx - r * 0.24, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#14161F';
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 0.06, r * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_obsidian;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_overlord_hide) matByName.mat_overlord_hide.color.set(p.hide);
        if (matByName.mat_overlord_belly) matByName.mat_overlord_belly.color.set(p.belly);
        if (matByName.mat_overlord_bone) matByName.mat_overlord_bone.color.set(p.bone);
        if (matByName.mat_overlord_armor) matByName.mat_overlord_armor.color.set(p.armor);
        if (matByName.mat_overlord_trim) matByName.mat_overlord_trim.color.set(p.trim);
        if (matByName.mat_overlord_cloth) matByName.mat_overlord_cloth.color.set(p.cloth);
        if (matByName.mat_overlord_core) {
            matByName.mat_overlord_core.color.set(c);
            setDayEmissive(matByName.mat_overlord_core, c, 0.28);
            setNightEmissive(matByName.mat_overlord_core, c, 1.35);
        }
        if (matByName.mat_overlord_sigil) {
            setDayEmissive(matByName.mat_overlord_sigil, c, 0.18);
            setNightEmissive(matByName.mat_overlord_sigil, c, 0.95);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.92, 0.06 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.16,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.12, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('overlord_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 24, radialSeg: 18 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyFracs = [-0.56, -0.22, 0.14, 0.48];
    for (let i = 0; i < bellyFracs.length; i++) {
        const zB = L.halfL * bellyFracs[i];
        const sB = torsoSpec.evalAtZ(zB);
        const scuteGeo = makeCurvedPatch(sB.rx * 1.18, L.len * 0.16, 0.018 * S, 1.45, 0.25, { segX: 6, segY: 3, oval: 0.35 });
        const scute = makeMesh(`overlord_belly_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, sB.botY + 0.016 * S, zB);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    const muscleSpecs = [
        ['scapula_l', 1, sFront, L.frontZ, 0.24 * S, 0.26 * S, 0.28 * S],
        ['scapula_r', -1, sFront, L.frontZ, 0.24 * S, 0.26 * S, 0.28 * S],
        ['haunch_l', 1, sRear, L.rearZ, 0.22 * S, 0.25 * S, 0.26 * S],
        ['haunch_r', -1, sRear, L.rearZ, 0.22 * S, 0.25 * S, 0.26 * S]
    ];
    const muscleMeshes = [];
    for (const [mName, sgn, sl, zPos, sx, sy, sz] of muscleSpecs) {
        const mGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sgn > 0 ? 11 : 23 });
        const mMesh = makeMesh(`overlord_${mName}`, mGeo, matHide);
        mMesh.position.set(sgn * (sl.rx * 0.70), sl.cy - sl.ry * 0.06, zPos);
        bodyPivot.add(mMesh);
        muscleMeshes.push(mMesh);
    }
    bodyPivot.updateMatrixWorld(true);
    for (const mMesh of muscleMeshes) {
        blendSeamNormals(mMesh, mMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.06 * S);
    }

    const spineZones = [
        { z: L.saddleZ + 0.32 * S, h: 0.16 * S, r: 0.048 * S, tilt: -0.34 },
        { z: L.saddleZ + 0.52 * S, h: 0.20 * S, r: 0.056 * S, tilt: -0.26 },
        { z: L.saddleZ - 0.30 * S, h: 0.15 * S, r: 0.044 * S, tilt: -0.44 },
        { z: L.saddleZ - 0.48 * S, h: 0.13 * S, r: 0.038 * S, tilt: -0.50 },
        { z: L.saddleZ - 0.66 * S, h: 0.10 * S, r: 0.032 * S, tilt: -0.56 }
    ];
    for (let i = 0; i < spineZones.length; i++) {
        const sp = spineZones[i];
        if (Math.abs(sp.z) > L.halfL * 0.82) continue;
        const surfPt = torsoSpec.evalSurfaceAt(sp.z, 0, -0.014 * S);
        const hSp = sp.h * L.hornScale;
        const spGeo = makeTaperedTube(
            [[0, 0, 0], [0, hSp * 0.55, -hSp * 0.22], [0, hSp, -hSp * 0.62]],
            [sp.r, sp.r * 0.52, sp.r * 0.10], 6, 6, { profile: 'd_trim' }
        );
        const spMesh = makeMesh(`overlord_dorsal_spine_${i}`, spGeo, i % 2 === 0 ? matBone : matArmor);
        spMesh.position.set(...surfPt);
        spMesh.rotation.set(sp.tilt + (rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.06);
        bodyPivot.add(spMesh);
        spGeo.dispose();
    }

    const chestFrontPt = torsoSpec.evalAtZ(L.halfL * 0.84);
    const chestCollarGeo = makeLatheProfile([
        [0, -0.025 * S], [0.13 * S, -0.025 * S], [0.15 * S, 0.015 * S],
        [0.11 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);
    const chestCollar = makeMesh('overlord_chest_collar', chestCollarGeo, matArmor);
    chestCollar.position.set(0, chestFrontPt.cy - 0.04 * S, L.halfL * 0.84 + 0.08 * S);
    chestCollar.rotation.x = Math.PI * 0.52;
    bodyPivot.add(chestCollar);
    chestCollarGeo.dispose();

    const chestCoreGeo = makeSmoothBlob(0.082 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.65 });
    const chestCore = makeMesh('overlord_chest_core', chestCoreGeo, matCore);
    chestCore.position.set(0, chestFrontPt.cy - 0.04 * S, L.halfL * 0.84 + 0.115 * S);
    bodyPivot.add(chestCore);
    chestCoreGeo.dispose();

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.34 * S,
        craniumH: 0.30 * S,
        snoutW: 0.21 * S,
        snoutH: 0.17 * S,
        snoutDrop: 0.025 * S,
        browRidge: 0.18,
        orbitIndent: 0.14,
        cheekboneFlare: 0.16
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S,
        name: 'overlord_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.23 * S,
        rMid: 0.19 * S,
        rTip: 0.15 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (const [idx, uNeck] of [0.20, 0.46, 0.70].entries()) {
        const dorsalInfo = neckRes.evalNeckAt(uNeck, -0.012 * S);
        const hSpike = (0.15 - idx * 0.018) * S * L.hornScale;
        const rSpike = (0.042 - idx * 0.004) * S;
        const nSpGeo = makeTaperedTube(
            [[0, 0, 0], [0, hSpike * 0.55, -hSpike * 0.35], [0, hSpike, -hSpike * 0.78]],
            [rSpike, rSpike * 0.50, rSpike * 0.12], 5, 6, { profile: 'd_trim' }
        );
        const nSp = makeMesh(`overlord_neck_crest_${idx}`, nSpGeo, matBone);
        nSp.position.set(...dorsalInfo.localPos);
        dorsalInfo.bone.add(nSp);
        nSpGeo.dispose();

        const throatInfo = neckRes.evalNeckSurfaceAt(uNeck, Math.PI, 0.008 * S);
        const thPlateGeo = makeRoundedBox(0.16 * S, 0.075 * S, 0.032 * S, 0.010 * S, 1, 2.3);
        const thPlate = makeMesh(`overlord_throat_plate_${idx}`, thPlateGeo, matBelly);
        thPlate.position.set(...throatInfo.localPos);
        thPlate.rotation.x = throatInfo.rotX;
        throatInfo.bone.add(thPlate);
        thPlateGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.18, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('overlord_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matHide, trim: matBone, horn: matBone, trimDark: matArmor, teeth: matBone
    }, {
        faceHost: headOffset,
        archetypeRole: 'draconic',
        irisColor: coreHex,
        pupilShape: 'slit',
        hasArticulatedJaw: true,
        fangPairs: 2,
        jawOpenRatio: 0.14,
        attachCorrectives: true
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isScarred = side === 'r';
        const hornRoot = evalCreatureHeadPoint(headSpec, 0.22, sgn * 48, -0.016 * S);
        const hLen = (isScarred ? 0.44 : 0.62) * S * L.hornScale;
        const hornPts = isScarred
            ? [[0, 0, 0], [sgn * hLen * 0.34, hLen * 0.40, -hLen * 0.46], [sgn * hLen * 0.50, hLen * 0.68, -hLen * 0.88]]
            : [[0, 0, 0], [sgn * hLen * 0.36, hLen * 0.38, -hLen * 0.45], [sgn * hLen * 0.56, hLen * 0.72, -hLen * 0.92], [sgn * hLen * 0.48, hLen * 1.04, -hLen * 1.12]];
        const hornRadii = isScarred
            ? [0.056 * S, 0.042 * S, 0.026 * S]
            : [0.058 * S, 0.044 * S, 0.028 * S, 0.008 * S];
        const hornGeo = makeTaperedTube(hornPts, hornRadii, 10, 8, { profile: 'round' });
        const hornMesh = markNamedPart(makeMesh(`overlord_horn_${side}`, hornGeo, matBone));
        hornMesh.position.set(...hornRoot);
        headOffset.add(hornMesh);
        hornGeo.dispose();

        if (isScarred) {
            const bandGeo = makeLatheProfile([
                [0.036 * S, -0.026 * S], [0.050 * S, -0.026 * S], [0.052 * S, 0.026 * S], [0.036 * S, 0.026 * S]
            ], 10);
            const bandMesh = makeMesh('overlord_horn_scar_band', bandGeo, matTrim);
            bandMesh.position.set(
                hornRoot[0] + sgn * hLen * 0.34,
                hornRoot[1] + hLen * 0.40,
                hornRoot[2] - hLen * 0.46
            );
            bandMesh.rotation.set(-0.78, 0, -sgn * 0.45);
            headOffset.add(bandMesh);
            bandGeo.dispose();
        }

        const cheekRoot = evalCreatureHeadPoint(headSpec, 0.32, sgn * 84, -0.012 * S);
        const cLen = 0.22 * S * L.hornScale;
        const cheekGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * cLen * 0.55, -cLen * 0.08, -cLen * 0.52], [sgn * cLen * 0.78, -cLen * 0.02, -cLen * 1.05]],
            [0.032 * S, 0.020 * S, 0.006 * S], 6, 6
        );
        const cheekSpike = makeMesh(`overlord_cheek_spike_${side}`, cheekGeo, matBone);
        cheekSpike.position.set(...cheekRoot);
        headOffset.add(cheekSpike);
        cheekGeo.dispose();
    }

    const chamfronClearance = 0.014 * S;
    const chamfronThick = 0.016 * S;
    const chamfronCrest = 0.028 * S;
    if (armorTier >= 2) {
        const chamGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.82, clearance: chamfronClearance,
            spanAngleDeg: 74, thickness: chamfronThick, crestHeight: chamfronCrest
        });
        headOffset.add(markNamedPart(makeMesh('overlord_chamfron', chamGeo, matArmor)));
        chamGeo.dispose();
    }
    const browNormalOff = armorTier >= 2
        ? (chamfronClearance + chamfronThick + chamfronCrest + 0.006 * S)
        : 0.008 * S;
    const browPt = evalCreatureHeadPoint(headSpec, 0.42, 0, browNormalOff);
    const browGemGeo = makeRoundedBox(0.052 * S, 0.038 * S, 0.068 * S, 0.012 * S, 1, 2.3);
    const browGem = makeMesh('overlord_brow_core', browGemGeo, matCore);
    browGem.position.set(...browPt);
    browGem.rotation.x = 0.24;
    headOffset.add(browGem);
    browGemGeo.dispose();

    const deg = Math.PI / 180;
    const legMetrics = { front: 0, rear: 0 };
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -19;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? -6 : -21;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const footClearY = 0.075 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        legMetrics[isFront ? 'front' : 'rear'] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.165 : 0.158) * S,
                rJoint: 0.105 * S,
                rEnd: 0.082 * S,
                chubbyFlare: 0.20,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'reptile_talon', {
                primary: matHide, claw: matBone, pad: matBelly
            }, { scale: S * 1.18 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.82,
                    clearance: 0.014 * S, flareTop: 0.016 * S, flareBot: 0.010 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`overlord_greave_${prefix}${side}`, greaveGeo, matArmor));
                greaveGeo.dispose();
            }
            if (armorTier >= 3) {
                const kneeGeo = makeRoundedBox(0.11 * S, 0.12 * S, 0.08 * S, 0.022 * S, 1, 2.2);
                const kneeGuard = makeMesh(`overlord_knee_guard_${prefix}${side}`, kneeGeo, matTrim);
                kneeGuard.position.set(0, -0.02 * S, 0.095 * S);
                leg.lowerAttachFrame.add(kneeGuard);
                kneeGeo.dispose();
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'overlord_tail',
        points: [
            [0, 0, 0],
            [0, -0.06 * S, -0.36 * S],
            [0, -0.10 * S, -0.78 * S],
            [0, 0.06 * S, -1.18 * S]
        ],
        radii: [0.13 * S, 0.10 * S, 0.068 * S, 0.036 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-38, 38] }
        });
    }

    const maceHeadGeo = makeSmoothBlob(0.095 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.45 });
    const maceHead = markNamedPart(makeMesh('overlord_tail_mace', maceHeadGeo, matArmor));
    maceHead.position.set(0, 0, 0);
    tailRes.tipBone.add(maceHead);
    maceHeadGeo.dispose();

    const maceCoreGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.25 });
    const maceCore = makeMesh('overlord_tail_core', maceCoreGeo, matCore);
    maceCore.position.set(0, 0.042 * S, -0.02 * S);
    tailRes.tipBone.add(maceCore);
    maceCoreGeo.dispose();

    if (armorTier >= 1) {
        const bladePts = [[0, -0.02 * S], [0.16 * S, -0.08 * S], [0.22 * S, -0.18 * S], [0.06 * S, -0.22 * S], [0, -0.16 * S]];
        const bladeGeo = makeBeveledExtrude(bladePts, 0.024 * S, 0.008 * S, { axis: 'y', bevelSegments: 2 });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const blade = makeMesh(`overlord_tail_blade_${side}`, bladeGeo, matBone);
            blade.position.set(sgn * 0.04 * S, 0, 0.02 * S);
            if (sgn < 0) blade.rotation.y = Math.PI;
            tailRes.tipBone.add(blade);
        }
        bladeGeo.dispose();
    }

    if (armorTier >= 1) {
        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.24 * S, {
            thickness: 0.024 * S, clearance: 0.010 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('overlord_dread_saddle', saddleGeo, matArmor)));
        saddleGeo.dispose();

        const trimRimGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.26 * S, L.saddleZ - 0.20 * S, {
            thickness: 0.032 * S, clearance: 0.012 * S, spanAngleDeg: 114
        });
        bodyPivot.add(makeMesh('overlord_saddle_cantle', trimRimGeo, matTrim));
        trimRimGeo.dispose();

        buildSaddleBedroll('overlord_war_scroll_r', torsoSpec, {
            cloth: matCloth, strap: matArmor, buckle: matTrim
        }, {
            scale: S * 1.05, zCenter: L.saddleZ - 0.30 * S,
            placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (armorTier >= 2) {
        const plateGeo = makeRoundedBox(0.24 * S, 0.22 * S, 0.055 * S, 0.018 * S, 2, 2.3);
        const plateMesh = markNamedPart(makeMesh('overlord_chest_plate', plateGeo, matArmor));
        plateMesh.position.set(0, chestFrontPt.cy + 0.02 * S, L.halfL * 0.84 + 0.13 * S);
        plateMesh.rotation.x = -0.18;
        bodyPivot.add(plateMesh);
        plateGeo.dispose();

        mountSurfaceDecal('overlord_chest_sigil', plateMesh, matSigil, [0.16 * S, 0.16 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * 0.92, 0.016 * S);
            const pauldronGeo = makeCurvedPatch(0.36 * S, 0.30 * S, 0.032 * S, 1.85, 0.85, { segX: 8, segY: 5, oval: 0.25 });
            const pauldron = markNamedPart(makeMesh(`overlord_pauldron_${side}`, pauldronGeo, matArmor));
            pauldron.position.set(...frame.pos);
            pauldron.rotation.set(0.10, sgn * Math.PI * 0.5, -sgn * 0.38);
            bodyPivot.add(pauldron);
            pauldronGeo.dispose();

            const trimEdgeGeo = makeRoundedBox(0.032 * S, 0.24 * S, 0.28 * S, 0.010 * S, 1, 2.3);
            const trimEdge = makeMesh(`overlord_pauldron_trim_${side}`, trimEdgeGeo, matTrim);
            trimEdge.position.set(frame.pos[0] + sgn * 0.028 * S, frame.pos[1] + 0.02 * S, frame.pos[2]);
            trimEdge.rotation.set(0.08, 0, -sgn * 0.38);
            bodyPivot.add(trimEdge);
            trimEdgeGeo.dispose();

            if (armorTier >= 3) {
                const pHornGeo = makeTaperedTube(
                    [[0, 0, 0], [sgn * 0.14 * S, 0.16 * S, -0.06 * S], [sgn * 0.22 * S, 0.32 * S, -0.18 * S]],
                    [0.044 * S, 0.028 * S, 0.008 * S], 6, 6
                );
                const pHorn = makeMesh(`overlord_pauldron_horn_${side}`, pHornGeo, matBone);
                pHorn.position.set(frame.pos[0] + sgn * 0.02 * S, frame.pos[1] + 0.06 * S, frame.pos[2]);
                bodyPivot.add(pHorn);
                pHornGeo.dispose();
            }
        }
    }

    if (armorTier >= 3) {
        const croupGeo = makeConformedSaddlePad(torsoSpec, L.rearZ - 0.16 * S, L.rearZ + 0.16 * S, {
            thickness: 0.024 * S, clearance: 0.014 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('overlord_croup_barding', croupGeo, matArmor)));
        croupGeo.dispose();

        for (const [idx, zCry] of [L.saddleZ + 0.42 * S, L.saddleZ - 0.38 * S].entries()) {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const cPt = torsoSpec.evalSurfaceAt(zCry, sgn * 0.48, 0.004 * S);
                const cryGeo = makeRoundedBox(0.045 * S, 0.13 * S, 0.065 * S, 0.012 * S, 1, 2.2);
                const cryMesh = makeMesh(`overlord_crystal_${idx}_${side}`, cryGeo, matCore);
                cryMesh.position.set(...cPt);
                cryMesh.rotation.set(-0.28, 0, -sgn * 0.42);
                bodyPivot.add(cryMesh);
                cryGeo.dispose();
            }
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 1 ? 0.042 * S : 0.018 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.18 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthAnchor = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthParent, mouthAnchor, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_overlord_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_overlord_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(maceHead, { name: 'col_overlord_tail_mace', type: 'sphere', parentNode: tailRes.tipBone, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.075 * S).toFixed(4)),
            frontLegLength: Number(legMetrics.front.toFixed(4)),
            rearLegLength: Number(legMetrics.rear.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}