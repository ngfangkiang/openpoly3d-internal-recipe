// Asset: chimera | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Tripartite mythic quadruped: lion torso/head/mane, dorsal horned goat head, striking serpent tail, optional bat-dragon wings & bronze barding.

export const meta = {
    id: 'chimera',
    name: 'Mythic Chimera',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_sockets', 'breath_fx_emitter'],
    sceneTags: ['chimera', 'mythic', 'monster', 'quadruped', 'fantasy', 'lion', 'serpent'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ember_lion', options: ['ember_lion', 'obsidian_abyss', 'alabaster_myth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.44, min: 1.26, max: 1.62, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Winged Ember Chimera', values: { colorway: 'ember_lion', accentColor: '', bodyLength: 1.44, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Feral Young Chimera', values: { colorway: 'ember_lion', accentColor: '', bodyLength: 1.26, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armored Elder Chimera', values: { colorway: 'alabaster_myth', accentColor: '', bodyLength: 1.62, hornOrCrestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Abyssal Flame Chimera', values: { colorway: 'obsidian_abyss', accentColor: '#FF3B6B', bodyLength: 1.48, hornOrCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wingless Stalker Chimera', values: { colorway: 'alabaster_myth', accentColor: '#00E5FF', bodyLength: 1.50, hornOrCrestScale: 1.25, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mythic_manticore', 'olympian_bronze_spear', 'greco_temple_ruin', 'volcanic_lair_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedLimbCuff, makeSkinnedLimb,
        makeSculptedPawOrHoof, makeBackMountWingChain, makeSkinnedWingMembrane,
        buildStylizedEye, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeRoundedBox, makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal,
        blendSeamNormals, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ember_lion', 'obsidian_abyss', 'alabaster_myth'], 'ember_lion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.26, 1.62, 1.44);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        ember_lion: {
            coat: '#C68B46', belly: '#EAD3A8', mane: '#6B2F1D',
            goat: '#7D746A', goatDark: '#433D38',
            serpent: '#346E4B', serpentBelly: '#A8B878',
            wingMem: '#8C332B', horn: '#3E332B',
            armor: '#D4A24C', leather: '#5A3A22',
            eyeLion: '#FFB300', eyeGoat: '#E0C56E', gem: '#FF6B2B'
        },
        obsidian_abyss: {
            coat: '#343844', belly: '#5C6170', mane: '#1D1E26',
            goat: '#4E505C', goatDark: '#262830',
            serpent: '#2B5357', serpentBelly: '#638C8E',
            wingMem: '#4C2434', horn: '#2A272C',
            armor: '#8E99A8', leather: '#352A2C',
            eyeLion: '#FF3B6B', eyeGoat: '#FF9E2C', gem: '#FF3B6B'
        },
        alabaster_myth: {
            coat: '#E3DACB', belly: '#F6F0E4', mane: '#A87C4F',
            goat: '#B8B0A4', goatDark: '#6A625A',
            serpent: '#3D7872', serpentBelly: '#B8D4C8',
            wingMem: '#9E6248', horn: '#5B4B3E',
            armor: '#E2B653', leather: '#6E4726',
            eyeLion: '#2F81F7', eyeGoat: '#56A846', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ember_lion;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.30 * S,
        chestRy: 0.32 * S,
        hipY: 0.84 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.32 * S,
        wingZ: 0.20 * S,
        goatZ: -0.02 * S,
        seatZ: -0.28 * S,
        lionHeadLen: 0.44 * S,
        goatHeadLen: 0.32 * S,
        serpentHeadLen: 0.25 * S,
        neckH: 0.36 * S,
        neckFwd: 0.34 * S,
        hornScale: hornOrCrestScale
    });

    const matCoat = makeMat('mat_chimera_coat', 'organic_skin', { color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_chimera_belly', 'organic_skin', { color: pal.belly, roughness: 0.68, metalness: 0.02 });
    const matMane = makeMat('mat_chimera_mane', 'cloth_accent', { color: pal.mane, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGoat = makeMat('mat_chimera_goat', 'organic_skin', { color: pal.goat, roughness: 0.74, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matGoatDark = makeMat('mat_chimera_goat_dark', 'secondary_trim', { color: pal.goatDark, roughness: 0.78, metalness: 0.02 });
    const matSerpent = makeMat('mat_chimera_serpent', 'primary_surface', { color: pal.serpent, roughness: 0.44, metalness: 0.06, microKind: 'scales' });
    const matSerpentBelly = makeMat('mat_chimera_serpent_belly', 'secondary_trim', { color: pal.serpentBelly, roughness: 0.52, metalness: 0.04, microKind: 'scales' });
    const matWingMem = makeMat('mat_chimera_wing_mem', 'cloth_accent', { color: pal.wingMem, roughness: 0.56, metalness: 0.04, side: THREE.DoubleSide, microKind: 'leather' });
    const matHorn = makeMat('mat_chimera_horn', 'stone_mineral', { color: pal.horn, roughness: 0.54, metalness: 0.06, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_chimera_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_chimera_armor', 'metal_hardware', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matTongue = makeMat('mat_chimera_tongue', 'organic_skin', { color: '#C93B4B', roughness: 0.34, metalness: 0.02 });
    const matGem = makeMat('mat_chimera_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('decal_chimera_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#3B2316';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = w * 0.055;
        ctx2d.stroke();
        ctx2d.fillStyle = gemHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
            const rr = i % 2 === 0 ? r * 0.72 : r * 0.32;
            const px = cx + Math.cos(ang) * rr;
            const py = cy + Math.sin(ang) * rr;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.42, dayEmissive: gemHex, dayEmissiveIntensity: 0.12, nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ember_lion;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_chimera_coat) matByName.mat_chimera_coat.color.set(p.coat);
        if (matByName.mat_chimera_belly) matByName.mat_chimera_belly.color.set(p.belly);
        if (matByName.mat_chimera_mane) matByName.mat_chimera_mane.color.set(p.mane);
        if (matByName.mat_chimera_goat) matByName.mat_chimera_goat.color.set(p.goat);
        if (matByName.mat_chimera_goat_dark) matByName.mat_chimera_goat_dark.color.set(p.goatDark);
        if (matByName.mat_chimera_serpent) matByName.mat_chimera_serpent.color.set(p.serpent);
        if (matByName.mat_chimera_serpent_belly) matByName.mat_chimera_serpent_belly.color.set(p.serpentBelly);
        if (matByName.mat_chimera_wing_mem) matByName.mat_chimera_wing_mem.color.set(p.wingMem);
        if (matByName.mat_chimera_horn) matByName.mat_chimera_horn.color.set(p.horn);
        if (matByName.mat_chimera_armor) matByName.mat_chimera_armor.color.set(p.armor);
        if (matByName.mat_chimera_leather) matByName.mat_chimera_leather.color.set(p.leather);
        if (matByName.mat_chimera_gem) {
            matByName.mat_chimera_gem.color.set(g);
            setDayEmissive(matByName.mat_chimera_gem, g, 0.24);
            setNightEmissive(matByName.mat_chimera_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.90, 0.05 * S, {
        proportionMode: 'heroic_steed', dorsalRidge: 0.06, sternalKeel: 0.14, bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.06, flankTuck: 0.14, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('chimera_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    for (let i = 0; i < 4; i++) {
        const zPatch = -L.halfL * 0.56 + (i / 3) * (L.halfL * 1.12);
        const sP = torsoSpec.evalAtZ(zPatch);
        const bellyGeo = makeCurvedPatch(sP.rx * 1.12, L.halfL * 0.40, 0.014 * S, 1.6 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.65 });
        const bellyPatch = makeMesh(`chimera_belly_patch_${i}`, bellyGeo, matBelly);
        bellyPatch.position.set(0, sP.botY + 0.008 * S, zPatch);
        bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(bellyPatch);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.25, seed: side === 'l' ? 11 : 17 });
        const scapMesh = makeMesh(`chimera_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.76), sFront.cy + 0.05 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scapMesh);
        scapMesh.updateMatrix();
        blendSeamNormals(scapMesh, scapMesh.matrix, torsoMesh, torsoMesh.matrix, 0.08 * S);

        const haunchGeo = makeSmoothBlob(0.155 * S, { wSeg: 10, hSeg: 8, scaleX: 0.74, scaleY: 1.10, scaleZ: 1.32, seed: side === 'l' ? 23 : 29 });
        const haunchMesh = makeMesh(`chimera_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.72), sRear.cy + 0.02 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunchMesh);
        haunchMesh.updateMatrix();
        blendSeamNormals(haunchMesh, haunchMesh.matrix, torsoMesh, torsoMesh.matrix, 0.08 * S);
    }

    // ---- Lion Neck, Layered Mane & Head ----
    const lionHeadSpec = {
        headProfile: 'feline', headLen: L.lionHeadLen,
        craniumW: 0.24 * S, craniumH: 0.23 * S,
        snoutW: 0.135 * S, snoutH: 0.125 * S,
        snoutDrop: 0.024 * S, browRidge: 0.12, cheekboneFlare: 0.14
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'chimera_lion_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.17 * S, rMid: 0.145 * S, rTip: 0.115 * S,
        craniumW: lionHeadSpec.craniumW, craniumH: lionHeadSpec.craniumH, boneCount: 3
    });

    const maneRingAngles = [0, 0.65, -0.65, 1.35, -1.35, 2.15, -2.15, Math.PI];
    for (let ringIdx = 0; ringIdx < 3; ringIdx++) {
        const uVal = 0.22 + ringIdx * 0.26;
        const tuftLen = (0.14 + (2 - ringIdx) * 0.032) * S * (0.9 + 0.15 * L.hornScale);
        const rTuft = (0.048 + (2 - ringIdx) * 0.008) * S;
        for (let aIdx = 0; aIdx < maneRingAngles.length; aIdx++) {
            const ang = maneRingAngles[aIdx];
            const surf = neckRes.evalNeckSurfaceAt(uVal, ang, -0.012 * S);
            const nrm = surf.surfaceNormal;
            const tng = surf.tangent;
            const p0 = [0, 0, 0];
            const p1 = [nrm[0] * tuftLen * 0.45 - tng[0] * tuftLen * 0.42, nrm[1] * tuftLen * 0.45 - tng[1] * tuftLen * 0.42, nrm[2] * tuftLen * 0.45 - tng[2] * tuftLen * 0.42];
            const p2 = [nrm[0] * tuftLen * 0.55 - tng[0] * tuftLen * 0.95, nrm[1] * tuftLen * 0.55 - tng[1] * tuftLen * 0.95, nrm[2] * tuftLen * 0.55 - tng[2] * tuftLen * 0.95];
            const tuftGeo = makeTaperedTube([p0, p1, p2], [rTuft, rTuft * 0.72, rTuft * 0.16], 5, 6);
            const tuftMesh = makeMesh(`lion_mane_tuft_${ringIdx}_${aIdx}`, tuftGeo, matMane);
            tuftMesh.position.set(...surf.localPos);
            surf.bone.add(tuftMesh);
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'lion_head_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const lionHeadMesh = markNamedPart(makeMesh('chimera_lion_head', makeCreatureHeadLoft(lionHeadSpec), matCoat));
    headOffset.add(lionHeadMesh);

    const lionFace = buildCreatureFacialFeatures(lionHeadSpec, lionHeadMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matMane, horn: matHorn, teeth: matBelly, tongue: matTongue
    }, {
        faceHost: headOffset, archetypeRole: 'feline', irisColor: pal.eyeLion,
        pupilShape: 'slit', hasArticulatedJaw: true, jawOpenRatio: 0.18, fangPairs: 2
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(lionHeadSpec, 0.20, sgn * 56, -0.010 * S);
        const earGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, scaleX: 0.75, scaleY: 1.15, scaleZ: 0.42, seed: side === 'l' ? 31 : 37 });
        const earMesh = makeMesh(`lion_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(...earPt);
        earMesh.rotation.set(-0.22, sgn * 0.32, sgn * 0.25);
        headOffset.add(earMesh);
    }

    // Asymmetric hero mane lock sweeping over the lion's left brow
    const browLockPt = evalCreatureHeadPoint(lionHeadSpec, 0.34, 18, -0.008 * S);
    const browLockGeo = makeTaperedTube([
        [0, 0, 0], [0.05 * S, 0.045 * S, 0.05 * S], [0.095 * S, 0.015 * S, 0.09 * S]
    ], [0.032 * S, 0.024 * S, 0.008 * S], 6, 6);
    const browLock = makeMesh('lion_mane_brow_lock_l', browLockGeo, matMane);
    browLock.position.set(...browLockPt);
    headOffset.add(browLock);

    if (armorTier >= 3) {
        headOffset.add(markNamedPart(makeMesh('lion_chamfron', makeConformedHeadArmor(lionHeadSpec, {
            tStart: 0.12, tEnd: 0.88, clearance: 0.012 * S, thickness: 0.014 * S, crestHeight: 0.014 * S, spanAngleDeg: 72
        }), matArmor)));
        const gemPt = evalCreatureHeadPoint(lionHeadSpec, 0.34, 0, 0.044 * S);
        const browGem = makeMesh('lion_brow_gem', makeRoundedBox(0.036 * S, 0.044 * S, 0.024 * S, 0.010 * S, 1, 2.4), matGem);
        browGem.position.set(...gemPt);
        headOffset.add(browGem);
    }

    // ---- Dorsal Goat Head & Swept Ridged Horns ----
    const goatAnchor = torsoSpec.evalSurfaceAt(L.goatZ, 0, -0.028 * S);
    const goatNeckPivot = markNamedPart(makeBonePivot('goat_neck_pivot', bodyPivot, goatAnchor, {
        role: 'secondary_head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-45, 45], z: [-22, 22] }
    }));

    const goatNeckPts = [
        [0, -0.02 * S, 0],
        [0.01 * S, 0.14 * S, 0.02 * S],
        [0.015 * S, 0.30 * S, 0.07 * S]
    ];
    const goatNeckMesh = markNamedPart(makeMesh('chimera_goat_neck', makeTaperedTube(goatNeckPts, [0.115 * S, 0.092 * S, 0.074 * S], 8, 10), matGoat));
    goatNeckPivot.add(goatNeckMesh);

    const goatRuff = makeMesh('goat_neck_ruff', makeSmoothBlob(0.125 * S, { wSeg: 10, hSeg: 7, scaleX: 1.05, scaleY: 0.56, scaleZ: 1.12, seed: 43 }), matGoatDark);
    goatRuff.position.set(0, 0.03 * S, 0.005 * S);
    goatNeckPivot.add(goatRuff);

    const goatHeadGroup = makeGroup('goat_head_group');
    goatHeadGroup.position.set(0.015 * S, 0.31 * S, 0.075 * S);
    goatHeadGroup.rotation.set(0.46, 0.14, 0);
    goatNeckPivot.add(goatHeadGroup);

    const goatHeadSpec = {
        headProfile: 'equine_horse', headLen: L.goatHeadLen,
        craniumW: 0.145 * S, craniumH: 0.155 * S,
        snoutW: 0.078 * S, snoutH: 0.084 * S, snoutDrop: 0.032 * S
    };
    const goatHeadMesh = markNamedPart(makeMesh('chimera_goat_head', makeCreatureHeadLoft(goatHeadSpec), matGoat));
    goatHeadGroup.add(goatHeadMesh);
    buildCreatureFacialFeatures(goatHeadSpec, goatHeadMesh, goatNeckPivot, {
        skin: matGoat, primary: matGoat, trim: matGoatDark, horn: matHorn
    }, {
        faceHost: goatHeadGroup, archetypeRole: 'equine_horse', irisColor: pal.eyeGoat,
        pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    const goateePt = evalCreatureHeadPoint(goatHeadSpec, 0.72, 180, -0.006 * S);
    const goateeMesh = makeMesh('goat_beard', makeTaperedTube([
        [0, 0, 0], [0, -0.06 * S, 0.015 * S], [0, -0.115 * S, 0.005 * S]
    ], [0.026 * S, 0.020 * S, 0.006 * S], 5, 6), matGoatDark);
    goateeMesh.position.set(goateePt[0], goateePt[1], goateePt[2]);
    goatHeadGroup.add(goateeMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hornLenMul = side === 'r' ? 0.90 : 1.0;
        const hS = L.hornScale * hornLenMul;
        const hornBase = evalCreatureHeadPoint(goatHeadSpec, 0.22, sgn * 32, -0.012 * S);
        const hornPts = [
            [0, 0, 0],
            [sgn * 0.055 * S * hS, 0.11 * S * hS, -0.06 * S * hS],
            [sgn * 0.115 * S * hS, 0.18 * S * hS, -0.18 * S * hS],
            [sgn * 0.155 * S * hS, 0.16 * S * hS, -0.30 * S * hS]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.032 * S * hS, 0.026 * S * hS, 0.018 * S * hS, 0.006 * S * hS], 10, 8);
        const hornMesh = markNamedPart(makeMesh(`goat_horn_${side}`, hornGeo, matHorn));
        hornMesh.position.set(...hornBase);
        goatHeadGroup.add(hornMesh);

        if (side === 'r' && armorTier >= 1) {
            const bandGeo = makeTaperedTube([
                [sgn * 0.088 * S * hS, 0.155 * S * hS, -0.13 * S * hS],
                [sgn * 0.106 * S * hS, 0.172 * S * hS, -0.165 * S * hS]
            ], [0.024 * S * hS, 0.023 * S * hS], 4, 8);
            const bandMesh = makeMesh('goat_horn_band_r', bandGeo, matArmor);
            bandMesh.position.set(...hornBase);
            goatHeadGroup.add(bandMesh);
        }

        const gEarPt = evalCreatureHeadPoint(goatHeadSpec, 0.20, sgn * 72, -0.008 * S);
        const gEarGeo = makeSmoothBlob(0.044 * S, { wSeg: 7, hSeg: 6, scaleX: 1.35, scaleY: 0.45, scaleZ: 0.55, seed: side === 'l' ? 53 : 59 });
        const gEarMesh = makeMesh(`goat_ear_${side}`, gEarGeo, matGoatDark);
        gEarMesh.position.set(...gEarPt);
        gEarMesh.rotation.set(-0.32, sgn * 0.25, -sgn * 0.28);
        goatHeadGroup.add(gEarMesh);
    }

    // ---- Quadruped Digitigrade Lion Legs (+X Rotation Sign Law) ----
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.08 * S;
    let rearLegLen = L.hipY - 0.08 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.115 : 0.125) * S,
                rJoint: 0.074 * S,
                rEnd: 0.056 * S,
                chubbyFlare: 0.18,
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'feline_paw', {
                primary: matCoat, claw: matHorn, pad: matGoatDark
            }, { scale: S * 1.06 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.84,
                    clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.008 * S, radialSeg: 10
                });
                const greaveMesh = makeMesh(`greave_${prefix}${side}`, greaveGeo, matArmor);
                leg.lowerAttachFrame.add(greaveMesh);
            }
        }
    }

    // ---- Serpent-Headed Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSerpent, {
        scale: S, style: 'terrestrial', name: 'chimera_serpent_tail',
        points: [
            [0, 0, 0],
            [0, -0.04 * S, -0.24 * S],
            [0, 0.16 * S, -0.50 * S],
            [0, 0.38 * S, -0.44 * S]
        ],
        radii: [0.068 * S, 0.058 * S, 0.048 * S, 0.040 * S],
        boneCount: 3, bonePrefix: 'tail', tubularSeg: 16, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 32], y: [-40, 40] } });
    }

    const serpentHeadGroup = makeGroup('serpent_head_group');
    serpentHeadGroup.rotation.set(-0.18, 0, 0);
    tailRes.tipBone.add(serpentHeadGroup);

    const serpentHeadSpec = {
        headProfile: 'draconic', headLen: L.serpentHeadLen,
        craniumW: 0.115 * S, craniumH: 0.082 * S,
        snoutW: 0.068 * S, snoutH: 0.056 * S, browRidge: 0.14
    };
    const serpentHeadMesh = markNamedPart(makeMesh('chimera_serpent_head', makeCreatureHeadLoft(serpentHeadSpec), matSerpent));
    serpentHeadGroup.add(serpentHeadMesh);

    const hoodPts = [
        [-0.02 * S, -0.01 * S], [-0.095 * S, 0.02 * S], [-0.082 * S, -0.09 * S],
        [0, -0.14 * S], [0.082 * S, -0.09 * S], [0.095 * S, 0.02 * S], [0.02 * S, -0.01 * S]
    ];
    const cobraHood = makeMesh('serpent_cobra_hood', makeBeveledExtrude(hoodPts, 0.022 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 }), matSerpentBelly);
    cobraHood.position.set(0, -0.01 * S, -0.02 * S);
    serpentHeadGroup.add(cobraHood);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sEyePt = evalCreatureHeadPoint(serpentHeadSpec, 0.42, sgn * 48, -0.004 * S);
        const sEye = buildStylizedEye(`serpent_eye_${side}`, {
            radius: 0.016 * S, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: false
        });
        sEye.group.position.set(...sEyePt);
        sEye.group.rotation.set(0, sgn * 0.65, 0);
        serpentHeadGroup.add(sEye.group);

        const fangGeo = makeTaperedTube([[0, 0, 0], [0, -0.026 * S, 0.008 * S], [0, -0.044 * S, 0.002 * S]], [0.007 * S, 0.005 * S, 0.0015 * S], 4, 5);
        const fangMesh = makeMesh(`serpent_fang_${side}`, fangGeo, matBelly);
        fangMesh.position.set(sgn * 0.022 * S, -0.016 * S, L.serpentHeadLen * 0.70);
        serpentHeadGroup.add(fangMesh);
    }

    const tongueGeo = makeTaperedTube([
        [0, 0, 0], [0, -0.012 * S, 0.055 * S], [0, -0.018 * S, 0.095 * S]
    ], [0.006 * S, 0.0045 * S, 0.002 * S], 5, 5);
    const tongueMesh = makeMesh('serpent_tongue', tongueGeo, matTongue);
    tongueMesh.position.set(0, -0.022 * S, L.serpentHeadLen * 0.72);
    serpentHeadGroup.add(tongueMesh);

    // ---- Optional Bat-Dragon Wings (armorTier >= 2) ----
    let wingSpanVal = 0;
    if (armorTier >= 2) {
        const sWing = torsoSpec.evalAtZ(L.wingZ);
        const wingScale = S * (0.86 + 0.08 * L.hornScale);
        wingSpanVal = Number((2.25 * wingScale).toFixed(4));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const chain = makeBackMountWingChain(side, bodyPivot, {
                space: 'creature_body', wingType: 'bat_dragon', scale: wingScale,
                scapulaPos: [sgn * (sWing.rx * 0.72), sWing.cy + sWing.ry * 0.56, L.wingZ],
                foldAmount: 0.16
            });
            const humMesh = makeMesh(`wing_humerus_${side}`, makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.042 * wingScale, 0.032 * wingScale], 6, 7), matCoat);
            chain.shoulderHost.add(humMesh);
            const radMesh = makeMesh(`wing_radius_${side}`, makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.032 * wingScale, 0.024 * wingScale], 6, 7), matCoat);
            chain.elbowHost.add(radMesh);
            const manMesh = makeMesh(`wing_manus_${side}`, makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.024 * wingScale, 0.010 * wingScale], 6, 6), matHorn);
            chain.wristHost.add(manMesh);

            const clawTip = makeMesh(`wing_thumb_claw_${side}`, makeTaperedTube([[0, 0, 0], [sgn * 0.035 * wingScale, 0.045 * wingScale, 0.055 * wingScale]], [0.018 * wingScale, 0.004 * wingScale], 4, 6), matHorn);
            chain.wristHost.add(clawTip);

            for (let fIdx = 0; fIdx < chain.fingerSparsInWrist.length; fIdx++) {
                const spar = chain.fingerSparsInWrist[fIdx];
                if (spar.isLeadingEdge) continue;
                const ribGeo = makeTaperedTube([spar.start, spar.end], [0.016 * wingScale, 0.005 * wingScale], 5, 5);
                chain.wristHost.add(makeMesh(`wing_finger_${side}_${fIdx}`, ribGeo, matHorn));
            }

            makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matWingMem, {
                scallopDepth: 0.22, camber: 0.032, billow: 0.022,
                curvesInRootBoneSpace: true, parent: bodyPivot, receiveShadow: false
            });
        }
    }

    // ---- Bronze Chest Collar, Sun-Crest Seal & Asymmetric Flank Strap (armorTier >= 1) ----
    if (armorTier >= 1) {
        const zCollar = L.halfL * 0.72;
        const sCol = torsoSpec.evalAtZ(zCollar);
        const collarPts = [];
        for (let i = 0; i < 14; i++) {
            const ang = (i / 14) * Math.PI * 2;
            const pt = torsoSpec.evalSurfaceAt(zCollar, ang, 0.010 * S);
            collarPts.push(pt);
        }
        const collarRing = markNamedPart(makeMesh('chimera_bronze_collar', makeTaperedTube(collarPts, 0.024 * S, 16, 8, { closed: true }), matArmor));
        bodyPivot.add(collarRing);

        const chestPlate = makeMesh('chimera_chest_medallion', makeRoundedBox(0.16 * S, 0.16 * S, 0.042 * S, 0.016 * S, 2, 2.3), matArmor);
        chestPlate.position.set(0, sCol.cy - sCol.ry * 0.32, zCollar + 0.055 * S);
        chestPlate.rotation.set(0.28, 0, 0);
        bodyPivot.add(chestPlate);

        mountSurfaceDecal('chimera_crest_decal', chestPlate, decalCrestMat, [0.125 * S, 0.125 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Asymmetric leather flank harness on left side
        const strapPts = [];
        for (let i = 0; i < 8; i++) {
            const t = i / 7;
            const zS = L.frontZ - t * (L.frontZ - L.rearZ) * 0.62;
            const angS = 0.65 + t * 0.95;
            strapPts.push(torsoSpec.evalSurfaceAt(zS, angS, 0.008 * S));
        }
        bodyPivot.add(makeMesh('chimera_flank_strap_l', makeTaperedTube(strapPts, 0.018 * S, 10, 6, { profile: 'strap', aspect: 0.45 }), matLeather));
    }

    // ---- Standard Sockets & Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.seatZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.15 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', lionFace && lionFace.jawHost ? lionFace.jawHost : headOffset, [0, 0.01 * S, L.lionHeadLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_chimera_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_chimera_head', type: 'sphere', parentNode: headPivot, layer: 'creature', pad: 0.02 * S });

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
            ...(wingSpanVal > 0 ? { wingSpan: wingSpanVal } : {})
        }
    });
}