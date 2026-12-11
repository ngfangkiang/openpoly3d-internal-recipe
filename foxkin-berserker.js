// Asset: foxkin_berserker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Foxkin Berserker with articulated ears, skinned fluffy tail, facial morphs & tiered battle pauldrons.
// Rig: biped_humanoid (lite_11 / standard_15 unified skeleton) | Pivot: bottom-center (+Z front).

export const meta = {
    id: 'foxkin_berserker',
    name: 'Foxkin Berserker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'foxkin', 'berserker', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_kitsune', options: ['crimson_kitsune', 'frost_fang', 'ashen_raider'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.28, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'wild_mane', options: ['wild_mane', 'war_band', 'horned_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Kitsune',
            values: { colorway: 'crimson_kitsune', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'wild_mane', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Lean Raider',
            values: { colorway: 'ashen_raider', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'war_band', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Warchief Berserker',
            values: { colorway: 'crimson_kitsune', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'horned_crown', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bloodmoon Fury',
            values: { colorway: 'ashen_raider', accentColor: '#FF3B6B', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'horned_crown', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Frost Fang',
            values: { colorway: 'frost_fang', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'wild_mane', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['berserker_twin_cleaver', 'bone_spiked_buckler', 'tribal_war_totem', 'nordic_mead_hall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeBonePivot, mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_kitsune', 'frost_fang', 'ashen_raider'], 'crimson_kitsune');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.28, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['wild_mane', 'war_band', 'horned_crown'], 'wild_mane');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_kitsune: {
            fur: '#D9622B', furCream: '#F6E9D7', furDark: '#2E282A',
            cloth: '#B82E3A', leather: '#5A3A22', metal: '#464E59',
            brass: '#D4A24C', bone: '#EDE2CE', rune: '#FF9E2C'
        },
        frost_fang: {
            fur: '#C4D0DC', furCream: '#F4F7FA', furDark: '#364150',
            cloth: '#2F6FD6', leather: '#383F4F', metal: '#9AA7B5',
            brass: '#D9B668', bone: '#ECE8DF', rune: '#00E5FF'
        },
        ashen_raider: {
            fur: '#5E585D', furCream: '#DDD3C6', furDark: '#252429',
            cloth: '#9E2A35', leather: '#4B3222', metal: '#3B424C',
            brass: '#C68B46', bone: '#E6DAC6', rune: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_kitsune;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.202 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        tailLength: 0.56 * S
    });

    const matFur = makeMat('mat_fox_fur', 'organic_skin', { color: pal.fur, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matFurCream = makeMat('mat_fox_fur_cream', 'organic_skin', { color: pal.furCream, roughness: 0.70, metalness: 0.02, microKind: 'cloth_fold' });
    const matFurDark = makeMat('mat_fox_fur_dark', 'primary_surface', { color: pal.furDark, roughness: 0.66, metalness: 0.03, aoBottom: 0.72 });
    const matCloth = makeMat('mat_berserker_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_berserker_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_berserker_iron', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_berserker_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matBone = makeMat('mat_berserker_bone', 'stone_mineral', { color: pal.bone, roughness: 0.54, metalness: 0.02, microKind: 'horn_bone' });
    const matRune = makeMat('mat_berserker_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalClanMedallion = makeCanvasDecal('decal_fox_clan_medallion', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B2F38';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.26);
        ctx.lineTo(cx + w * 0.20, cy + h * 0.12);
        ctx.lineTo(cx, cy + h * 0.26);
        ctx.lineTo(cx - w * 0.20, cy + h * 0.12);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FANG', cx, cy + h * 0.02, w * 0.62);
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_kitsune;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_fox_fur_cream) matByName.mat_fox_fur_cream.color.set(p.furCream);
        if (matByName.mat_fox_fur_dark) matByName.mat_fox_fur_dark.color.set(p.furDark);
        if (matByName.mat_berserker_cloth) matByName.mat_berserker_cloth.color.set(p.cloth);
        if (matByName.mat_berserker_leather) matByName.mat_berserker_leather.color.set(p.leather);
        if (matByName.mat_berserker_iron) matByName.mat_berserker_iron.color.set(p.metal);
        if (matByName.mat_berserker_brass) matByName.mat_berserker_brass.color.set(p.brass);
        if (matByName.mat_berserker_bone) matByName.mat_berserker_bone.color.set(p.bone);
        if (matByName.mat_berserker_rune) {
            matByName.mat_berserker_rune.color.set(r);
            setDayEmissive(matByName.mat_berserker_rune, r, 0.28);
            setNightEmissive(matByName.mat_berserker_rune, r, 1.45);
        }
        if (matByName.decal_fox_clan_medallion) {
            setDayEmissive(matByName.decal_fox_clan_medallion, r, 0.18);
            setNightEmissive(matByName.decal_fox_clan_medallion, r, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matLeather));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matFur));
    trunk.torsoPivot.add(torsoMesh);

    const chestFurGeo = makeCurvedPatch(0.14 * S * buildWidth, 0.20 * S, 0.018 * S, 2.2, 1.2, { oval: 0.85 });
    const chestFur = makeMesh('fox_chest_fur_patch', chestFurGeo, matFurCream);
    const chestCenter = torsoSpec.evalSurfaceAt(L.torsoH * 0.68, 0, 0.004 * S);
    chestFur.position.set(chestCenter[0], chestCenter[1], chestCenter[2]);
    trunk.torsoPivot.add(chestFur);
    chestFurGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.90, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 54, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('berserker_war_vest', vestGeo, matCloth)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.155 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('berserker_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.088 * S, 0.072 * S, 0.026 * S, 0.012 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.008 * S, 2, 2.2);
    const buckleGem = makeMesh('belt_rune_stone', buckleGemGeo, matRune, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI * 0.48, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.048 * S, 0.014 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_trophy_pouch_l', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.y = Math.PI * 0.45;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.2);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] + 0.024 * S, pouchPos[1] + 0.008 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    for (const [tag, zSign, curv] of [['front', 1, 1.1], ['back', -1, -1.1]]) {
        const tassetGeo = makeSubdividedSheet(0.15 * S * buildWidth, 0.20 * S, 0.014 * S, {
            segX: 4, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: zSign * 0.028 * S, wrapCurvX: curv, centered: false
        });
        const tasset = makeMesh(`war_tasset_${tag}`, tassetGeo, matCloth);
        tasset.position.set(0, 0.04 * S, zSign * (pelvisD * 0.5 + 0.010 * S));
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.88, 0],
        [-L.torsoW * 0.36, L.torsoH * 0.14, 0],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.024 * S, strapWidth: 0.048 * S, strapThick: 0.016 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('berserker_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = 0.28 + i * 0.22;
        const ang = (0.34 - u * 0.68) * 1.15;
        const studPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.20 + u * 0.62), ang, 0.012 * S);
        const studGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.012 * S, 8);
        const stud = makeMesh(`bandolier_stud_${i + 1}`, studGeo, matBrass, false);
        stud.position.set(studPos[0], studPos[1], studPos[2]);
        stud.rotation.x = Math.PI * 0.5;
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const fangAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.54, 0.18, 0.016 * S);
    const fangGeo = makeTaperedTube(
        [[0, 0, 0], [0.008 * S, -0.032 * S, 0.008 * S], [0.002 * S, -0.064 * S, 0.016 * S]],
        [0.011 * S, 0.008 * S, 0.002 * S], 8, 8
    );
    const fangCharm = makeMesh('bandolier_fang_charm', fangGeo, matBone);
    fangCharm.position.set(fangAnchor[0], fangAnchor[1], fangAnchor[2]);
    trunk.torsoPivot.add(fangCharm);
    fangGeo.dispose();

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.64, 0.006 * S);
    const backMedallionGeo = makeLatheProfile([
        [0, -0.010 * S], [0.072 * S, -0.010 * S], [0.076 * S, 0], [0.068 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const backMedallion = markNamedPart(makeMesh('back_clan_medallion', backMedallionGeo, matMetal));
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(backSlice.rz + 0.008 * S));
    trunk.upperTorsoHost.add(backMedallion);
    backMedallionGeo.dispose();
    mountSurfaceDecal('back_clan_decal', backMedallion, decalClanMedallion, [0.115 * S, 0.115 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matFurCream);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const ruffPts = [];
    const ruffRadii = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rx = 0.112 * S * buildWidth;
        const rz = 0.098 * S;
        ruffPts.push([Math.sin(a) * rx, Math.cos(a) * 0.012 * S, Math.cos(a) * rz]);
        ruffRadii.push((0.032 + 0.010 * Math.cos(a * 3)) * S);
    }
    const ruffGeo = makeTaperedTube(ruffPts, ruffRadii, 16, 10, { closed: true });
    const foxNeckRuff = markNamedPart(makeMesh('fox_neck_ruff', ruffGeo, matFurCream));
    foxNeckRuff.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0.012 * S);
    trunk.upperTorsoHost.add(foxNeckRuff);
    ruffGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekPt = evalVinylHeadPoint(L.headH, sgn * 74, -14, -0.010 * S);
        const cheekGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.044 * S, -0.012 * S, 0.012 * S], [sgn * 0.072 * S, -0.028 * S, 0.004 * S]],
            [0.046 * S, 0.030 * S, 0.008 * S], 8, 8
        );
        const cheekTuft = makeMesh(`fox_cheek_tuft_${tag}`, cheekGeo, matFurCream);
        cheekTuft.position.set(cheekPt[0], L.headH * 0.46 + cheekPt[1], cheekPt[2]);
        trunk.headPivot.add(cheekTuft);
        cheekGeo.dispose();
    }

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: runeHex,
            pupilShape: 'slit',
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.fur,
            skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matFur, nose: matFurDark, lip: matFurDark, teeth: matBone },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: runeHex }
    );

    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.018 * S, 0.075 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const earBase = evalVinylHeadPoint(L.headH, sgn * 48, 56, -0.018 * S);
        const earPivot = mountPivotAtLocal(
            `ear_${side}_pivot`,
            trunk.headPivot,
            [earBase[0], L.headH * 0.46 + earBase[1], earBase[2]],
            { role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-20, 20] } }
        );
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [-0.14, sgn * 0.28, -sgn * 0.34] });

        const earOuterGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0.018 * S], [0.056 * S, 0.068 * S],
            [0.040 * S, 0.145 * S], [0.016 * S, 0.205 * S], [0, 0.228 * S]
        ], 12, [1.0, 1.0, 0.46]);
        earOffset.add(markNamedPart(makeMesh(`fox_ear_outer_${side}`, earOuterGeo, matFur)));
        earOuterGeo.dispose();

        const earInnerGeo = makeLatheProfile([
            [0, 0.018 * S], [0.032 * S, 0.042 * S], [0.028 * S, 0.115 * S], [0, 0.165 * S]
        ], 10, [1.0, 1.0, 0.32]);
        const earInner = makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matFurCream);
        earInner.position.set(0, 0, 0.014 * S);
        earOffset.add(earInner);
        earInnerGeo.dispose();

        const earTipGeo = makeLatheProfile([
            [0, 0.155 * S], [0.036 * S, 0.158 * S], [0.018 * S, 0.208 * S], [0, 0.232 * S]
        ], 10, [1.02, 1.0, 0.48]);
        earOffset.add(makeMesh(`fox_ear_tip_${side}`, earTipGeo, matFurDark));
        earTipGeo.dispose();

        if (side === 'l') {
            for (const rY of [0.082 * S, 0.112 * S]) {
                const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 12);
                const earRing = makeMesh(`ear_ring_l_${Math.round(rY * 1000)}`, ringGeo, matBrass, false);
                earRing.position.set(0.042 * S, rY, 0.008 * S);
                earRing.rotation.y = Math.PI * 0.45;
                earOffset.add(earRing);
                ringGeo.dispose();
            }
        }
    }

    const hair = buildStylizedHairstyle(L.headH, 'mohawk', matFurDark, {
        hasTail: true,
        claspMat: matBrass,
        showCap: headgearStyle !== 'horned_crown',
        underHelmet: headgearStyle === 'horned_crown'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'war_band' || headgearStyle === 'horned_crown') {
        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            const pt = evalVinylHeadPoint(L.headH, az, 24, 0.010 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.018 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.55 });
        trunk.headPivot.add(markNamedPart(makeMesh('berserker_brow_band', bandGeo, matMetal)));
        bandGeo.dispose();

        const browCenter = evalVinylHeadPoint(L.headH, 0, 24, 0.020 * S);
        const browPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.4), 0.14);
        const browPlate = makeMesh('brow_emblem_plate', browPlateGeo, matBrass);
        browPlate.position.set(browCenter[0], L.headH * 0.46 + browCenter[1], browCenter[2]);
        trunk.headPivot.add(browPlate);
        browPlateGeo.dispose();

        const browGemGeo = makeRoundedBox(0.026 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.2);
        const browGem = makeMesh('brow_rune_gem', browGemGeo, matRune, false);
        browGem.position.set(browCenter[0], L.headH * 0.46 + browCenter[1], browCenter[2] + 0.010 * S);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        if (headgearStyle === 'horned_crown') {
            for (const sgn of [-1, 1]) {
                const side = sgn > 0 ? 'l' : 'r';
                const hBase = evalVinylHeadPoint(L.headH, sgn * 42, 26, 0.008 * S);
                const socketGeo = new THREE.CylinderGeometry(0.022 * S, 0.028 * S, 0.034 * S, 10);
                const hSocket = makeMesh(`crown_horn_socket_${side}`, socketGeo, matBrass);
                hSocket.position.set(hBase[0], L.headH * 0.46 + hBase[1], hBase[2]);
                hSocket.rotation.z = -sgn * 0.72;
                trunk.headPivot.add(hSocket);
                socketGeo.dispose();

                const hornGeo = makeTaperedTube([
                    [hBase[0], L.headH * 0.46 + hBase[1], hBase[2]],
                    [hBase[0] + sgn * 0.075 * S, L.headH * 0.46 + hBase[1] + 0.042 * S, hBase[2] + 0.024 * S],
                    [hBase[0] + sgn * 0.125 * S, L.headH * 0.46 + hBase[1] + 0.125 * S, hBase[2] + 0.048 * S],
                    [hBase[0] + sgn * 0.110 * S, L.headH * 0.46 + hBase[1] + 0.195 * S, hBase[2] + 0.036 * S]
                ], [0.022 * S, 0.018 * S, 0.011 * S, 0.003 * S], 12, 10);
                trunk.headPivot.add(markNamedPart(makeMesh(`berserker_horn_${side}`, hornGeo, matBone)));
                hornGeo.dispose();
            }
        }
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.042 * S, -(pelvisD * 0.42)], {
        role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 35], y: [-45, 45], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, 0.01 * S, -0.14 * S],
        [0, 0.08 * S, -0.32 * S],
        [0, 0.22 * S, -0.46 * S],
        [0, 0.34 * S, -0.52 * S]
    ];
    const tailRadii = [0.056 * S, 0.086 * S, 0.106 * S, 0.084 * S, 0.038 * S];
    const tailRig = makeSkinnedTube('fox_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 12
    });
    markNamedPart(tailRig.mesh);
    for (const tb of tailRig.bones) {
        registerJoint(tb, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-22, 28], y: [-35, 35], z: [-20, 20] }
        });
    }

    const tailTipGeo = makeLatheProfile([
        [0, -0.025 * S], [0.044 * S, -0.012 * S], [0.056 * S, 0.032 * S],
        [0.034 * S, 0.095 * S], [0, 0.145 * S]
    ], 12);
    const tailTipMesh = makeMesh('fox_tail_tip_cream', tailTipGeo, matFurCream);
    tailTipMesh.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailTipMesh.rotation.x = -0.55;
    tailRig.tipBone.add(tailTipMesh);
    tailTipGeo.dispose();

    const limitScale = roleProfile.limitsScale || 1.0;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFur, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.22, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`berserker_bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const bracerBandGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.68, yEndFrac: 0.84, clearance: 0.020 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_iron_band_${side}`, bracerBandGeo, matMetal));
        bracerBandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFurDark, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }),
                0.14
            );
            const pMesh = markNamedPart(makeMesh(`berserker_pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pFurGeo = makeTaperedTube([
                [sgn * 0.008 * S, 0.044 * S, -0.058 * S],
                [sgn * 0.032 * S, 0.052 * S, 0],
                [sgn * 0.008 * S, 0.044 * S, 0.058 * S]
            ], [0.018 * S, 0.024 * S, 0.018 * S], 8, 8);
            pPivot.add(makeMesh(`pauldron_fur_trim_${side}`, pFurGeo, matFurCream));
            pFurGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeLatheProfile([
                    [0, 0], [0.020 * S, 0.004 * S], [0.012 * S, 0.048 * S], [0, 0.095 * S]
                ], 8);
                const pSpike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBone);
                pSpike.position.set(sgn * (pW * 0.44), 0.052 * S, 0);
                pSpike.rotation.z = -sgn * 0.52;
                pPivot.add(pSpike);
                spikeGeo.dispose();

                if (side === 'l') {
                    const pRuneGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.2);
                    const pRune = makeMesh('pauldron_rune_l', pRuneGeo, matRune, false);
                    pRune.position.set(sgn * (pW * 0.52), 0.012 * S, 0.046 * S);
                    pRune.rotation.z = Math.PI * 0.25;
                    pPivot.add(pRune);
                    pRuneGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper };
        if (upperSpec.limitsDeg && upperSpec.limitsDeg.x) {
            upperSpec.limitsDeg = {
                ...upperSpec.limitsDeg,
                x: [Math.round(upperSpec.limitsDeg.x[0] * limitScale), Math.round(upperSpec.limitsDeg.x[1] * limitScale)]
            };
        }
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.076 * S, 0.036 * S, 0.016 * S, 2, 2.4), 0.12);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneeGuard.position.set(0, -0.022 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const bootFurGeo = makeConformedLimbCuff(leg, {
            yStartFrac: 0.34, yEndFrac: 0.56, clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_fur_cuff_${side}`, bootFurGeo, matFurCream));
        bootFurGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(
            side,
            footPivot ?? leg.lowerAttachFrame,
            { leather: matLeather, sole: matFurDark, hardware: matBrass },
            { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true }
        );
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.54)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.02 * S, -0.03 * S], [0.22, 0, 0.18], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLength.toFixed(4))
        }
    });
}