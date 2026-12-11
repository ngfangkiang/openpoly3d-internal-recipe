// Asset: skeletal_nightmare_steed | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi skeletal nightmare steed with dark marrow core, sculpted ribcage, flame mane, and modular war-barding
// Rig: quadruped_creature (hybrid_skinned) with 3-bone digitigrade legs, 3-bone neck/tail, swinging stirrups, and full rider sockets

export const meta = {
    id: 'skeletal_nightmare_steed',
    name: 'Skeletal Nightmare Steed',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'horse', 'steed', 'skeleton', 'nightmare', 'undead', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hellfire_ember', options: ['hellfire_ember', 'soulfire_wraith', 'abyssal_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.52, min: 1.36, max: 1.70, step: 0.06 },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.45, step: 0.15 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hellfire Nightmare', values: { colorway: 'hellfire_ember', accentColor: '', bodyLength: 1.52, hornScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Unarmored Bone Colt', values: { colorway: 'hellfire_ember', accentColor: '', bodyLength: 1.36, hornScale: 0.6, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Warhorse', values: { colorway: 'soulfire_wraith', accentColor: '', bodyLength: 1.70, hornScale: 1.45, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Infernal Blaze', values: { colorway: 'hellfire_ember', accentColor: '#FF5A1F', bodyLength: 1.54, hornScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Abyssal Courser', values: { colorway: 'abyssal_amethyst', accentColor: '#C84BFF', bodyLength: 1.58, hornScale: 1.3, armorTier: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['death_knight_rider', 'cursed_jousting_lance', 'gothic_crypt_gate', 'soulfire_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hellfire_ember', 'soulfire_wraith', 'abyssal_amethyst'], 'hellfire_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.36, 1.70, 1.52);
    const hornScale = clamp(options.hornScale, 0.6, 1.45, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        hellfire_ember: { bone: '#DDD2BE', core: '#262228', leather: '#3E2720', armor: '#3A3F48', brass: '#C99044', cloth: '#6E2228', flame: '#FF6B1A' },
        soulfire_wraith: { bone: '#CFD8DC', core: '#1C242C', leather: '#28323B', armor: '#46525E', brass: '#90AAB8', cloth: '#1D4957', flame: '#00E5FF' },
        abyssal_amethyst: { bone: '#D6CCE0', core: '#241C2E', leather: '#34223B', armor: '#413952', brass: '#B58AD4', cloth: '#4C2363', flame: '#C84BFF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hellfire_ember;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.295 * S,
        chestRy: 0.335 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.32 * S,
        rearZ: -bodyLength * 0.32 * S,
        saddleZ: 0.02 * S,
        headLen: 0.49 * S,
        neckH: 0.57 * S,
        neckFwd: 0.37 * S,
        headPitch: 0.84,
        hornScale,
        armorTier
    });

    const matBone = makeMat('mat_steed_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.60, metalness: 0.02, microKind: 'horn_bone'
    });
    const matCore = makeMat('mat_steed_core', 'primary_surface', {
        color: pal.core, roughness: 0.86, metalness: 0.03, microKind: 'hide_wrinkle'
    });
    const matLeather = makeMat('mat_steed_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matArmor = makeMat('mat_steed_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_steed_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_steed_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFlame = makeMat('mat_steed_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.08,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_steed_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#201C24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.12, r * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - r * 0.24, cy + r * 0.18, r * 0.48, r * 0.26);
        ctx.fillStyle = flameHex;
        ctx.beginPath();
        ctx.arc(cx - r * 0.18, cy - r * 0.14, r * 0.11, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.18, cy - r * 0.14, r * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#201C24';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('IX', cx, cy + r * 0.38, r * 0.65);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hellfire_ember;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_steed_bone) matByName.mat_steed_bone.color.set(p.bone);
        if (matByName.mat_steed_core) matByName.mat_steed_core.color.set(p.core);
        if (matByName.mat_steed_leather) matByName.mat_steed_leather.color.set(p.leather);
        if (matByName.mat_steed_armor) matByName.mat_steed_armor.color.set(p.armor);
        if (matByName.mat_steed_brass) matByName.mat_steed_brass.color.set(p.brass);
        if (matByName.mat_steed_cloth) matByName.mat_steed_cloth.color.set(p.cloth);
        if (matByName.mat_steed_flame) {
            matByName.mat_steed_flame.color.set(f);
            setDayEmissive(matByName.mat_steed_flame, f, 0.32);
            setNightEmissive(matByName.mat_steed_flame, f, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.82, 0.92, 0.045 * S, {
        proportionMode: 'heroic_steed', dorsalRidge: 0.05, sternalKeel: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('steed_torso_core', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matCore));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Sculpted skeletal ribcage wrapping the dark shadow-marrow torso
    const ribZs = [0.56, 0.36, 0.16, -0.04, -0.22].map((f) => f * L.halfL);
    for (let i = 0; i < ribZs.length; i++) {
        const zRib = ribZs[i];
        const isUnderSeat = Math.abs(zRib - L.saddleZ) <= 0.15 * S;
        const startAng = isUnderSeat ? 0.56 : 0.24;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ribPts = [];
            for (let k = 0; k <= 5; k++) {
                const t = k / 5;
                const ang = sgn * (startAng + t * (Math.PI * 0.78 - startAng));
                const zSweep = zRib + (t - 0.35) * 0.055 * S;
                const pt = torsoSpec.evalSurfaceAt(zSweep, ang, 0.012 * S);
                ribPts.push(pt);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.022 * S, 0.027 * S, 0.024 * S, 0.016 * S], 8, 6, { profile: 'd_trim' });
            bodyPivot.add(makeMesh(`steed_rib_${i}_${side}`, ribGeo, matBone));
        }
    }

    // Ventral bone sternum keel + ember ribs
    const sternFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.44, Math.PI, 0.004 * S);
    const sternGeo = makeCurvedPatch(0.15 * S, 0.34 * S, 0.022 * S, 2.2, 0.6, { segX: 6, segY: 3 });
    const sternMesh = makeMesh('steed_sternum_bone', sternGeo, matBone);
    sternMesh.position.set(...sternFrame.pos);
    sternMesh.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(sternMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const emberPt = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.46, sgn * 1.12, 0.003 * S);
        const emberGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleX: 0.5, scaleY: 1.45, scaleZ: 1.8 });
        const emberMesh = makeMesh(`steed_chest_ember_${side}`, emberGeo, matFlame);
        emberMesh.position.set(...emberPt.pos);
        emberMesh.rotation.set(...emberPt.rotLongitudinal);
        bodyPivot.add(emberMesh);

        // Scapula and pelvic bone crests on upper shoulders & haunches
        const scapFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, sgn * 0.88, 0.005 * S);
        const scapGeo = makeRoundedBox(0.032 * S, 0.22 * S, 0.16 * S, 0.012 * S, 1, 2.4, 0.78);
        const scapMesh = makeMesh(`steed_scapula_${side}`, scapGeo, matBone);
        scapMesh.position.set(...scapFrame.pos);
        scapMesh.rotation.set(...scapFrame.rotLongitudinal);
        bodyPivot.add(scapMesh);

        const pelvFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ - 0.02 * S, sgn * 0.84, 0.005 * S);
        const pelvGeo = makeRoundedBox(0.034 * S, 0.19 * S, 0.20 * S, 0.014 * S, 1, 2.4, 0.82);
        const pelvMesh = makeMesh(`steed_pelvis_${side}`, pelvGeo, matBone);
        pelvMesh.position.set(...pelvFrame.pos);
        pelvMesh.rotation.set(...pelvFrame.rotLongitudinal);
        bodyPivot.add(pelvMesh);
    }

    // Dorsal vertebrae strictly outside rider seat clearance (|z - saddleZ| > 0.14 * S)
    const spineZs = [L.saddleZ + 0.22 * S, L.saddleZ + 0.34 * S, L.saddleZ - 0.22 * S, L.saddleZ - 0.34 * S, L.saddleZ - 0.46 * S];
    for (let i = 0; i < spineZs.length; i++) {
        const zSp = spineZs[i];
        if (Math.abs(zSp) > L.halfL * 0.82) continue;
        const pt = torsoSpec.evalSurfaceAt(zSp, 0, -0.008 * S);
        const spH = (i < 2 ? 0.068 : 0.056) * S;
        const spGeo = makeRoundedBox(0.036 * S, spH, 0.048 * S, 0.010 * S, 1, 2.3, 0.62);
        const spMesh = makeMesh(`steed_vertebra_${i}`, spGeo, matBone);
        spMesh.position.set(pt[0], pt[1] + spH * 0.38, pt[2]);
        spMesh.rotation.x = i < 2 ? -0.22 : -0.34;
        bodyPivot.add(spMesh);
    }

    // Neck & spectral flame mane
    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.215 * S,
        craniumH: 0.235 * S,
        snoutW: 0.112 * S,
        snoutH: 0.118 * S,
        snoutDrop: 0.036 * S,
        browRidge: 0.018 * S,
        orbitIndent: 0.016 * S,
        cheekboneFlare: 0.018 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCore, {
        scale: S, name: 'steed_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.165 * S, rMid: 0.125 * S, rTip: 0.095 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const maneUs = [0.16, 0.34, 0.52, 0.70, 0.84];
    for (let i = 0; i < maneUs.length; i++) {
        const u = maneUs[i];
        const info = neckRes.evalNeckAt(u, 0.008 * S);
        const vertGeo = makeRoundedBox(0.038 * S, 0.055 * S, 0.052 * S, 0.010 * S, 1, 2.3, 0.65);
        const vertMesh = makeMesh(`steed_neck_vert_${i}`, vertGeo, matBone);
        vertMesh.position.set(...info.localPos);
        vertMesh.rotation.x = -0.32;
        info.bone.add(vertMesh);

        const flameLen = (0.14 + 0.045 * Math.sin(u * Math.PI)) * S;
        const fGeo = makeFaceted(makeSmoothBlob(0.038 * S, { wSeg: 6, hSeg: 5, scaleX: 0.48, scaleY: flameLen / (0.076 * S), scaleZ: 1.25 }));
        const fMesh = makeMesh(`steed_mane_flame_${i}`, fGeo, matFlame);
        fMesh.position.set(info.localPos[0], info.localPos[1] + 0.038 * S, info.localPos[2] - 0.025 * S);
        fMesh.rotation.set(-0.62, (rand() - 0.5) * 0.18, (rand() - 0.5) * 0.14);
        info.bone.add(fMesh);

        if (i < 4) {
            const vInfo = neckRes.evalNeckSurfaceAt(u + 0.05, Math.PI, 0.002 * S);
            const ringGeo = makeRoundedBox(0.095 * S, 0.028 * S, 0.042 * S, 0.008 * S, 1, 2.4);
            const ringMesh = makeMesh(`steed_throat_bone_${i}`, ringGeo, matBone);
            ringMesh.position.set(...vInfo.localPos);
            ringMesh.rotation.x = vInfo.rotX;
            vInfo.bone.add(ringMesh);
        }
    }

    // Equine skull head, eyes, ears, horns (asymmetric battle-ring on right horn), and chamfron
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('steed_skull_head', makeCreatureHeadLoft(headSpec), matBone));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matBone, trim: matCore, horn: matBone, nostril: matCore },
        { faceHost: headOffset, archetypeRole: 'equine_horse', irisColor: flameHex, pupilShape: 'horizontal', hasArticulatedJaw: false }
    );

    // Counter-pitched ears & swept nightmare horns
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.15, sgn * 36, -0.010 * S);
        const earGeo = makeRoundedBox(0.036 * S, 0.125 * S, 0.048 * S, 0.012 * S, 1, 2.3, 0.42);
        const earMesh = makeMesh(`steed_ear_${side}`, earGeo, matBone);
        earMesh.position.set(earPt[0], earPt[1] + 0.042 * S, earPt[2] - 0.012 * S);
        earMesh.rotation.set(-L.headPitch * 0.78, sgn * 0.22, -sgn * 0.24);
        headOffset.add(earMesh);

        const hBase = evalCreatureHeadPoint(headSpec, 0.24, sgn * 50, -0.012 * S);
        const hLen = 0.26 * L.hornScale * S;
        const hornPts = [
            hBase,
            [hBase[0] + sgn * hLen * 0.36, hBase[1] + hLen * 0.44, hBase[2] - hLen * 0.18],
            [hBase[0] + sgn * hLen * 0.56, hBase[1] + hLen * 0.82, hBase[2] - hLen * 0.42],
            [hBase[0] + sgn * hLen * 0.44, hBase[1] + hLen * 1.06, hBase[2] - hLen * 0.26]
        ];
        const rHornBase = 0.028 * S * Math.sqrt(L.hornScale);
        const hornGeo = makeTaperedTube(hornPts, [rHornBase, rHornBase * 0.72, rHornBase * 0.40, 0.005 * S], 10, 7);
        headOffset.add(makeMesh(`steed_horn_${side}`, hornGeo, matBone));

        // Hero asymmetric accent #1: forged brass battle-ring clamped on right horn
        if (side === 'r') {
            const bandGeo = makeRoundedBox(rHornBase * 2.1, 0.022 * S, rHornBase * 2.1, 0.006 * S, 1, 2.5);
            const bandMesh = makeMesh('steed_horn_ring_r', bandGeo, matBrass);
            bandMesh.position.set(hornPts[1][0], hornPts[1][1], hornPts[1][2]);
            bandMesh.rotation.set(0.45, 0, 0.52);
            headOffset.add(bandMesh);
        }
    }

    // Cheekbone skull zygomatic ridges
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.52, sgn * 84, 0.004 * S);
        const cheekGeo = makeRoundedBox(0.022 * S, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.4);
        const cheekMesh = makeMesh(`steed_cheek_ridge_${side}`, cheekGeo, matBone);
        cheekMesh.position.set(...cheekPt);
        cheekMesh.rotation.y = sgn * 0.14;
        headOffset.add(cheekMesh);
    }

    if (L.armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, { clearance: 0.012 * S, thickness: 0.012 * S, spanAngleDeg: 74, tStart: 0.16, tEnd: 0.86 });
        headOffset.add(markNamedPart(makeMesh('steed_chamfron', chamfronGeo, matArmor)));
    }

    const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, (L.armorTier >= 2 ? 0.032 : 0.010) * S);
    const browGemGeo = makeFaceted(makeSmoothBlob(0.026 * S, { wSeg: 6, hSeg: 5, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.65 }));
    const browGem = makeMesh('steed_brow_ember', browGemGeo, matFlame);
    browGem.position.set(...browPt);
    headOffset.add(browGem);

    // 4 digitigrade skinned legs obeying quadruped +X rotation sign law
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.06 * S;
    let rearLegLen = L.hipY - 0.06 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -10 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = isFront ? sFront : sRear;
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCore, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.105 * S,
                rJoint: 0.068 * S,
                rEnd: 0.052 * S,
                chubbyFlare: 0.16,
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

            // Skeletal shin bone cuff (or heavy iron greave at armorTier 3)
            const shinCuffGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.86,
                clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.008 * S, radialSeg: 10
            });
            leg.lowerAttachFrame.add(makeMesh(`shin_guard_${prefix}${side}`, shinCuffGeo, L.armorTier >= 3 ? matArmor : matBone));

            // Hoof planted flat on ground via leg.ankleBone
            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matBone, claw: matArmor }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            // Fetlock spectral ember spur behind pastern
            const spurGeo = makeFaceted(makeSmoothBlob(0.028 * S, { wSeg: 6, hSeg: 5, scaleX: 0.55, scaleY: 1.5, scaleZ: 1.1 }));
            const spurMesh = makeMesh(`fetlock_flame_${prefix}${side}`, spurGeo, matFlame);
            spurMesh.position.set(leg.footLocalPos[0], leg.footLocalPos[1] + 0.075 * S, leg.footLocalPos[2] - 0.048 * S);
            spurMesh.rotation.x = -0.52;
            leg.ankleBone.add(spurMesh);
        }
    }

    // Skinned skeletal tail with flame plume at tipBone
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBone, {
        scale: S, style: 'terrestrial', name: 'steed_tail',
        points: [[0, 0, 0], [0, -0.16 * S, -0.18 * S], [0, -0.44 * S, -0.25 * S]],
        radii: [0.042 * S, 0.032 * S, 0.018 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailFlameGeo = makeFaceted(makeSmoothBlob(0.056 * S, { wSeg: 7, hSeg: 6, scaleX: 0.65, scaleY: 1.85, scaleZ: 1.1 }));
    const tailFlame = makeMesh('steed_tail_flame', tailFlameGeo, matFlame);
    tailFlame.position.set(0, -0.05 * S, -0.02 * S);
    tailFlame.rotation.x = 0.25;
    tailRes.tipBone.add(tailFlame);

    // Modular saddle, war-barding, bedroll, and asymmetric soul-lantern satchel
    if (L.armorTier >= 1) {
        const saddlePad = markNamedPart(makeMesh(
            'steed_saddle_pad',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.24 * S, { thickness: 0.024 * S, clearance: 0.010 * S }),
            matLeather
        ));
        bodyPivot.add(saddlePad);

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.19 * S, 0, 0.028 * S);
        const pommelGeo = makeRoundedBox(0.24 * S, 0.075 * S, 0.068 * S, 0.018 * S, 1, 2.4, 0.78);
        const pommel = makeMesh('steed_saddle_pommel', pommelGeo, matArmor);
        pommel.position.set(pommelPt[0], pommelPt[1] + 0.022 * S, pommelPt[2]);
        pommel.rotation.x = 0.22;
        bodyPivot.add(pommel);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.20 * S, 0, 0.028 * S);
        const cantleGeo = makeRoundedBox(0.26 * S, 0.085 * S, 0.068 * S, 0.018 * S, 1, 2.4, 0.82);
        const cantle = makeMesh('steed_saddle_cantle', cantleGeo, matArmor);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.026 * S, cantlePt[2]);
        cantle.rotation.x = -0.26;
        bodyPivot.add(cantle);

        // Conformed right-flank bedroll
        buildSaddleBedroll('steed_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero asymmetric accent #2: left-flank dread satchel + soul-lantern bracket
        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.22 * S, 1.05, 0.018 * S);
        const bagGeo = makeRoundedBox(0.085 * S, 0.16 * S, 0.20 * S, 0.018 * S, 1, 2.4);
        const bagMesh = makeMesh('steed_saddlebag_l', bagGeo, matLeather);
        bagMesh.position.set(...bagFrame.pos);
        bagMesh.rotation.set(...bagFrame.rotLongitudinal);
        bodyPivot.add(bagMesh);

        const claspGeo = makeRoundedBox(0.092 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.5);
        const claspMesh = makeMesh('steed_saddlebag_clasp_l', claspGeo, matBrass);
        claspMesh.position.set(bagFrame.pos[0] + 0.012 * S, bagFrame.pos[1] + 0.02 * S, bagFrame.pos[2]);
        claspMesh.rotation.set(...bagFrame.rotLongitudinal);
        bodyPivot.add(claspMesh);
    }

    if (L.armorTier >= 2) {
        // Armored chest peytral with circular skull-and-flame crest decal
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.78, Math.PI * 0.5, 0);
        const peytralGeo = makeCurvedPatch(0.36 * S, 0.22 * S, 0.022 * S, 2.6, 0.8, { segX: 8, segY: 4 });
        const peytral = markNamedPart(makeMesh('steed_peytral', peytralGeo, matArmor));
        peytral.position.set(0, sFront.cy - 0.02 * S, L.halfL * 0.88 + 0.014 * S);
        peytral.rotation.x = 0.18;
        bodyPivot.add(peytral);
        mountSurfaceDecal('steed_peytral_crest', peytral, matCrest, [0.11 * S, 0.11 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: bodyPivot
        });

        // Crupper rear caparison plates
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ - 0.06 * S, sgn * 0.92, 0.016 * S);
            const cGeo = makeRoundedBox(0.026 * S, 0.22 * S, 0.26 * S, 0.010 * S, 1, 2.4);
            const cMesh = makeMesh(`steed_crupper_${side}`, cGeo, matCloth);
            cMesh.position.set(...cFrame.pos);
            cMesh.rotation.set(...cFrame.rotLongitudinal);
            bodyPivot.add(cMesh);
        }
        void chestPt;
    }

    if (L.armorTier >= 3) {
        // Heavy lamellar flank barding plates + shoulder pauldrons
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * 1.02, 0.022 * S);
            const shGeo = makeRoundedBox(0.032 * S, 0.24 * S, 0.24 * S, 0.012 * S, 1, 2.4, 0.85);
            const shMesh = makeMesh(`steed_barding_shoulder_${side}`, shGeo, matArmor);
            shMesh.position.set(...shFrame.pos);
            shMesh.rotation.set(...shFrame.rotLongitudinal);
            bodyPivot.add(shMesh);

            const trimGeo = makeRoundedBox(0.038 * S, 0.032 * S, 0.22 * S, 0.008 * S, 1, 2.5);
            const trimMesh = makeMesh(`steed_barding_trim_${side}`, trimGeo, matBrass);
            trimMesh.position.set(shFrame.pos[0] + sgn * 0.008 * S, shFrame.pos[1] - 0.08 * S, shFrame.pos[2]);
            trimMesh.rotation.set(...shFrame.rotLongitudinal);
            bodyPivot.add(trimMesh);
        }
    }

    // Standard mounts_riding sockets & swinging stirrups
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, L.armorTier >= 1 ? 0.036 * S : 0.014 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(
            `stirrup_${side}_pivot`, bodyPivot,
            [sgn * (sMid.rx + 0.026 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.05 * S],
            { role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] } }
        );
        const strapGeo = makeRoundedBox(0.022 * S, 0.28 * S, 0.038 * S, 0.006 * S, 1, 2.6);
        const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
        strap.position.set(0, -0.14 * S, 0);
        stPivot.add(strap);

        const ironGeo = makeRoundedBox(0.028 * S, 0.095 * S, 0.092 * S, 0.010 * S, 1, 2.6);
        const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matArmor);
        iron.position.set(0, -0.31 * S, 0);
        stPivot.add(iron);

        addSocket(`stirrup_${side}`, stPivot, [0, -0.35 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.072 * S, -0.04 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['reins_anchor'] });
        const sbPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.22 * S, sgn * 1.05, 0.04 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, sbPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.145 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.055 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_steed_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_steed_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.35 * S).toFixed(4))
        }
    });
}