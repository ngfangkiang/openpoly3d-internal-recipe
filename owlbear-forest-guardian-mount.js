// Asset: owlbear_forest_guardian_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Broad-shouldered ursine quadruped with avian owl head, feathered ruff, clawed paws, and carved forest-guardian barding.
// Hybrid skinned rig (body/neck/head/ears/jaw/4 digitigrade legs/tail) + swinging stirrups, saddlebedroll, and asymmetric spirit lantern.

export const meta = {
    id: 'owlbear_forest_guardian_mount',
    name: 'Owl-Bear Forest Guardian Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'owlbear', 'forest', 'guardian', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_tawny', options: ['moss_tawny', 'snowy_pine', 'autumn_bark'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.54, min: 1.36, max: 1.72, step: 0.06 },
        crestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Tawny Guardian', values: { colorway: 'moss_tawny', accentColor: '', bodyLength: 1.54, crestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Forest Cub', values: { colorway: 'moss_tawny', accentColor: '', bodyLength: 1.36, crestScale: 0.8, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Grove Warbeast', values: { colorway: 'autumn_bark', accentColor: '', bodyLength: 1.72, crestScale: 1.25, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Snow Owl-Bear', values: { colorway: 'snowy_pine', accentColor: '#00E5FF', bodyLength: 1.56, crestScale: 1.05, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ranger Saddle Mount', values: { colorway: 'snowy_pine', accentColor: '#FF9E2C', bodyLength: 1.48, crestScale: 1.15, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_forest_ranger', 'druidic_oak_staff', 'ancient_grove_shrine', 'forest_camp_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb,
        makeConformedLimbCuff, makeSculptedPawOrHoof, blendSeamNormals,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeTaperedTube, makeFeatherGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_tawny', 'snowy_pine', 'autumn_bark'], 'moss_tawny');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.36, 1.72, 1.54);
    const crestScale = clamp(options.crestScale, 0.75, 1.3, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        moss_tawny: {
            fur: '#6A4A33', darkFur: '#463020', plumage: '#846042', belly: '#DFCFAF',
            beak: '#D6A448', wood: '#6E4726', moss: '#3B7A47', leather: '#52341F',
            cloth: '#2E6F40', bronze: '#C99746', iris: '#F5B027', rune: '#3EE88A'
        },
        snowy_pine: {
            fur: '#D6DCE2', darkFur: '#7A8694', plumage: '#EAEFF4', belly: '#F7F5EE',
            beak: '#484E58', wood: '#5B4535', moss: '#2E6954', leather: '#4A3628',
            cloth: '#2F5C7E', bronze: '#B8C4D0', iris: '#FF9E2C', rune: '#00E5FF'
        },
        autumn_bark: {
            fur: '#7D4126', darkFur: '#4C2516', plumage: '#A85B32', belly: '#E5CEAA',
            beak: '#CFA044', wood: '#5C3820', moss: '#5C7A2E', leather: '#472B19',
            cloth: '#9E382E', bronze: '#D4A24C', iris: '#FFD147', rune: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_tawny;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.37 * S,
        chestRy: 0.39 * S,
        hipY: 0.84 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.04 * S,
        headLen: 0.44 * S,
        neckH: 0.34 * S,
        neckFwd: 0.28 * S,
        crestS: crestScale * S,
        armorTier
    });

    const matFur = makeMat('mat_owlbear_fur', 'organic_skin', { color: pal.fur, roughness: 0.82, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matDarkFur = makeMat('mat_owlbear_dark_fur', 'organic_skin', { color: pal.darkFur, roughness: 0.84, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matPlumage = makeMat('mat_owlbear_plumage', 'cloth_accent', { color: pal.plumage, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBelly = makeMat('mat_owlbear_belly', 'organic_skin', { color: pal.belly, roughness: 0.80, metalness: 0.02 });
    const matBeak = makeMat('mat_owlbear_beak', 'secondary_trim', { color: pal.beak, roughness: 0.42, metalness: 0.06, microKind: 'horn_bone' });
    const matWood = makeMat('mat_guardian_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'bark' });
    const matMoss = makeMat('mat_guardian_moss', 'stone_mineral', { color: pal.moss, roughness: 0.88, metalness: 0.02 });
    const matLeather = makeMat('mat_guardian_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_guardian_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matBronze = makeMat('mat_guardian_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matRune = makeMat('mat_guardian_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_forest_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#243B2A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.quadraticCurveTo(cx + r * 0.46, cy - r * 0.06, cx, cy + r * 0.58);
        ctx.quadraticCurveTo(cx - r * 0.46, cy - r * 0.06, cx, cy - r * 0.58);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.46);
        ctx.lineTo(cx, cy + r * 0.48);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_tawny;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_owlbear_fur) matByName.mat_owlbear_fur.color.set(p.fur);
        if (matByName.mat_owlbear_dark_fur) matByName.mat_owlbear_dark_fur.color.set(p.darkFur);
        if (matByName.mat_owlbear_plumage) matByName.mat_owlbear_plumage.color.set(p.plumage);
        if (matByName.mat_owlbear_belly) matByName.mat_owlbear_belly.color.set(p.belly);
        if (matByName.mat_owlbear_beak) matByName.mat_owlbear_beak.color.set(p.beak);
        if (matByName.mat_guardian_wood) matByName.mat_guardian_wood.color.set(p.wood);
        if (matByName.mat_guardian_moss) matByName.mat_guardian_moss.color.set(p.moss);
        if (matByName.mat_guardian_leather) matByName.mat_guardian_leather.color.set(p.leather);
        if (matByName.mat_guardian_cloth) matByName.mat_guardian_cloth.color.set(p.cloth);
        if (matByName.mat_guardian_bronze) matByName.mat_guardian_bronze.color.set(p.bronze);
        if (matByName.mat_guardian_rune) {
            matByName.mat_guardian_rune.color.set(g);
            setDayEmissive(matByName.mat_guardian_rune, g, 0.24);
            setNightEmissive(matByName.mat_guardian_rune, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.90, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.05,
        sternalKeel: 0.14,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.05, flankTuck: 0.10, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('owlbear_torso', torsoSpec.makeTorsoGeo(), matFur));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Light ventral belly patch for 3-zone countershading
    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.56, 0.022 * S, 1.65 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('owlbear_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
    bellyPatch.position.set(0, sMid.botY + 0.026 * S, 0.04 * S);
    bodyPivot.add(bellyPatch);

    // Static ursine scapula & haunch muscle masses with blended seam normals
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.78, scaleY: 1.05, scaleZ: 1.25, seed: 11 + sgn });
        const scapMesh = makeMesh(`owlbear_scapula_${side}`, scapGeo, matPlumage);
        scapMesh.position.set(sgn * (sFront.rx * 0.68), sFront.cy + 0.08 * S, L.frontZ + 0.03 * S);
        bodyPivot.add(scapMesh);
        scapMesh.updateMatrix();
        torsoMesh.updateMatrix();
        blendSeamNormals(scapMesh, scapMesh.matrix, torsoMesh, torsoMesh.matrix, 0.08 * S);

        const haunchGeo = makeSmoothBlob(0.17 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.76, scaleY: 1.02, scaleZ: 1.22, seed: 23 + sgn });
        const haunchMesh = makeMesh(`owlbear_haunch_${side}`, haunchGeo, matFur);
        haunchMesh.position.set(sgn * (sRear.rx * 0.66), sRear.cy + 0.03 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunchMesh);
        haunchMesh.updateMatrix();
        blendSeamNormals(haunchMesh, haunchMesh.matrix, torsoMesh, torsoMesh.matrix, 0.08 * S);
    }

    // Feathered shoulder mantle (strictly forward of rider seat clearance zone z >= L.saddleZ + 0.24*S)
    const mantleAngles = [-1.15, -0.78, -0.40, 0, 0.40, 0.78, 1.15];
    for (let i = 0; i < mantleAngles.length; i++) {
        const ang = mantleAngles[i];
        const zM = L.frontZ + 0.06 * S - Math.abs(ang) * 0.04 * S;
        const fr = torsoSpec.evalSurfaceFrameAt(zM, ang, -0.008 * S);
        const fGeo = makeFeatherGeo(0.20 * S, 0.092 * S, 0.018 * S, { segL: 4, ringPts: 6, droop: 0.032 * S, side: ang >= 0 ? 'l' : 'r' });
        const fMesh = makeMesh(`owlbear_mantle_feather_${i}`, fGeo, i % 2 === 0 ? matPlumage : matDarkFur);
        fMesh.position.set(...fr.pos);
        fMesh.rotation.set(0.24, Math.PI - ang * 0.42 + (rand() - 0.5) * 0.06, -ang * 0.72);
        bodyPivot.add(fMesh);
    }

    // Thick sturdy owl-bear neck & layered feathered ruff
    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: 0.29 * S,
        craniumH: 0.27 * S,
        snoutW: 0.115 * S,
        snoutH: 0.115 * S,
        snoutDrop: 0.042 * S,
        browRidge: 0.026 * S,
        cheekFullness: 0.032 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matPlumage, {
        scale: S, name: 'owlbear_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.21 * S, rMid: 0.18 * S, rTip: 0.15 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const ruffAngles = [-2.5, -1.8, -1.1, -0.45, 0.45, 1.1, 1.8, 2.5];
    for (let i = 0; i < ruffAngles.length; i++) {
        const ang = ruffAngles[i];
        const uNeck = i % 2 === 0 ? 0.36 : 0.62;
        const surf = neckRes.evalNeckSurfaceAt(uNeck, ang, -0.008 * S);
        const rGeo = makeFeatherGeo(0.16 * S, 0.075 * S, 0.015 * S, { segL: 4, ringPts: 6, droop: 0.026 * S, side: ang >= 0 ? 'l' : 'r' });
        const rMesh = makeMesh(`owlbear_ruff_feather_${i}`, rGeo, Math.abs(ang) > 1.7 ? matBelly : matPlumage);
        rMesh.position.set(...surf.localPos);
        rMesh.rotation.set(surf.rotX + 0.35, Math.PI - ang * 0.48, -ang * 0.65);
        surf.bone.add(rMesh);
    }

    // Owl Head, Facial Disc, Hooked Beak, Tufted Ear-Plumes & Articulated Jaw
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('owlbear_head', makeCreatureHeadLoft(headSpec), matPlumage));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matPlumage, primary: matPlumage, trim: matBeak, horn: matBeak, trimDark: matDarkFur
    }, {
        faceHost: headOffset, archetypeRole: 'avian_raptor',
        irisColor: pal.iris, pupilShape: 'round', hasArticulatedJaw: true, jawOpenRatio: 0.08
    });

    // Owl facial disc cheek ruffs + hooked upper beak ridge
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const discPt = evalCreatureHeadPoint(headSpec, 0.56, sgn * 56, -0.008 * S);
        const discGeo = makeCurvedPatch(0.13 * S, 0.14 * S, 0.018 * S, 2.2 / S, 1.8 / S, { segX: 5, segY: 4, oval: 0.9 });
        const discMesh = makeMesh(`owlbear_facial_disc_${side}`, discGeo, matBelly);
        discMesh.position.set(...discPt);
        discMesh.rotation.set(0.08, sgn * 0.48, -sgn * 0.16);
        headOffset.add(discMesh);
    }

    const beakPts = [
        evalCreatureHeadPoint(headSpec, 0.66, 0, -0.006 * S),
        evalCreatureHeadPoint(headSpec, 0.86, 0, 0.008 * S),
        [0, -0.048 * S, L.headLen * 0.88]
    ];
    const beakRidge = makeMesh('owlbear_beak_hook', makeTaperedTube(beakPts, [0.052 * S, 0.042 * S, 0.012 * S], 8, 8, { profile: 'd_trim', ridge: 0.18 }), matBeak);
    headOffset.add(beakRidge);

    // Articulated owl ear-tuft plumes (scaled by crestScale)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 54, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: sgn > 0 ? [-20, 25] : [-25, 20] }
        }));
        const mainTuft = makeMesh(`owlbear_ear_tuft_${side}`, makeFeatherGeo(0.18 * L.crestS, 0.068 * L.crestS, 0.020 * S, { segL: 5, ringPts: 6, droop: 0.02 * S, side }), matDarkFur);
        mainTuft.rotation.set(-0.72, Math.PI + sgn * 0.36, -sgn * 0.34);
        earPivot.add(mainTuft);
        const innerTuft = makeMesh(`owlbear_ear_inner_${side}`, makeFeatherGeo(0.12 * L.crestS, 0.046 * L.crestS, 0.015 * S, { segL: 4, ringPts: 6, droop: 0.015 * S, side }), matPlumage);
        innerTuft.position.set(sgn * 0.014 * S, 0.010 * S, 0.012 * S);
        innerTuft.rotation.set(-0.56, Math.PI + sgn * 0.24, -sgn * 0.22);
        earPivot.add(innerTuft);
    }

    // Conformed Forest-Wood & Bronze Brow Chamfron (armorTier >= 2) + Rune Brow Gem
    if (armorTier >= 2) {
        const chamfron = markNamedPart(makeMesh('owlbear_brow_armor', makeConformedHeadArmor(headSpec, {
            tStart: 0.12, tEnd: 0.56, spanAngleDeg: 70, clearance: 0.012 * S, thickness: 0.016 * S, crestHeight: 0.010 * S
        }), matWood));
        headOffset.add(chamfron);
    }
    const browPt = evalCreatureHeadPoint(headSpec, 0.38, 0, (armorTier >= 2 ? 0.042 : 0.012) * S);
    const browSetting = makeMesh('owlbear_brow_setting', makeRoundedBox(0.056 * S, 0.056 * S, 0.024 * S, 0.012 * S, 1, 2.4), matBronze);
    browSetting.position.set(...browPt);
    browSetting.rotation.set(-0.32, 0, 0);
    headOffset.add(browSetting);
    const browGem = makeMesh('owlbear_brow_gem', makeRoundedBox(0.036 * S, 0.036 * S, 0.022 * S, 0.010 * S, 1, 2.4), matRune);
    browGem.position.set(browPt[0], browPt[1] + 0.004 * S, browPt[2] + 0.010 * S);
    browGem.rotation.set(-0.32, 0, 0);
    headOffset.add(browGem);

    // 4 Powerful Digitigrade Bear Legs + Clawed Paws + Conformed Barding Cuffs
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.06 * S;
    let rearLegLen = L.hipY - 0.06 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.43 + Math.cos(a2) * 0.35 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.068 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, isFront ? matPlumage : matFur, {
                digitigrade: true,
                upperLen: totalDrop * 0.43,
                lowerLen: totalDrop * 0.35,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.145 : 0.138) * S,
                rJoint: (isFront ? 0.098 : 0.092) * S,
                rEnd: 0.074 * S,
                chubbyFlare: 0.20,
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matDarkFur, skin: matFur, claw: matBeak, pad: matLeather
            }, { scale: S * 1.18 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if ((isFront && armorTier >= 2) || (!isFront && armorTier >= 3)) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.72,
                    clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.005 * S, radialSeg: 10
                });
                const cuffMesh = makeMesh(`bracer_${prefix}${side}`, cuffGeo, matWood);
                leg.lowerAttachFrame.add(cuffMesh);
                const trimBand = makeMesh(`bracer_trim_${prefix}${side}`, makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.24,
                    clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.004 * S, radialSeg: 10
                }), matBronze);
                leg.lowerAttachFrame.add(trimBand);
            }
        }
    }

    // Short feathered Owl-Bear tail with fanned tail-plumes
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matDarkFur, {
        scale: S, style: 'terrestrial', name: 'owlbear_tail',
        points: [[0, 0, 0], [0, -0.04 * S, -0.14 * S], [0, -0.09 * S, -0.26 * S]],
        radii: [0.095 * S, 0.072 * S, 0.032 * S], boneCount: 2, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-30, 30] } });
    }
    for (let i = -1; i <= 1; i++) {
        const tfGeo = makeFeatherGeo(0.20 * S, 0.082 * S, 0.016 * S, { segL: 4, ringPts: 6, droop: 0.025 * S, side: i >= 0 ? 'l' : 'r' });
        const tfMesh = makeMesh(`owlbear_tail_feather_${i + 1}`, tfGeo, i === 0 ? matPlumage : matDarkFur);
        tfMesh.position.set(i * 0.026 * S, i * 0.008 * S, 0);
        tfMesh.rotation.set(0.12, Math.PI + i * 0.34, 0);
        tailRes.tipBone.add(tfMesh);
    }

    // Forest Guardian Saddle, Pommel, Cantle, Bedroll (Right) & Asymmetric Spirit Lantern Satchel (Left)
    if (armorTier >= 1) {
        const saddlePad = markNamedPart(makeMesh('guardian_saddle_pad', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.20 * S, {
            thickness: 0.024 * S, clearance: 0.008 * S, spanAngleDeg: 112
        }), matLeather));
        bodyPivot.add(saddlePad);

        const clothBlanket = makeMesh('guardian_saddle_blanket', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.28 * S, L.saddleZ + 0.24 * S, {
            thickness: 0.014 * S, clearance: 0.002 * S, spanAngleDeg: 128
        }), matCloth);
        bodyPivot.add(clothBlanket);

        // Front pommel & rear cantle strictly outside |z - L.saddleZ| <= 0.14*S seat clearance
        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.19 * S, 0, 0.036 * S);
        const pommel = makeMesh('guardian_saddle_pommel', makeRoundedBox(0.24 * S, 0.085 * S, 0.068 * S, 0.020 * S, 2, 2.3), matWood);
        pommel.position.set(...pommelPt);
        pommel.rotation.set(-0.22, 0, 0);
        bodyPivot.add(pommel);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.22 * S, 0, 0.048 * S);
        const cantle = makeMesh('guardian_saddle_cantle', makeRoundedBox(0.28 * S, 0.12 * S, 0.072 * S, 0.022 * S, 2, 2.3), matWood);
        cantle.position.set(...cantlePt);
        cantle.rotation.set(0.28, 0, 0);
        bodyPivot.add(cantle);

        // Hero Asymmetry #1: Conformed bedroll on RIGHT rear flank (-X)
        buildSaddleBedroll('guardian_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBronze }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero Asymmetry #2: Herbalist Satchel & Forest Spirit Lantern on LEFT rear flank (+X)
        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.22 * S, 1.08, 0.022 * S);
        const bagGroup = markNamedPart(mountPivotAtLocal('guardian_satchel_l', bodyPivot, bagFrame.pos, null));
        bagGroup.rotation.set(0, 0, -0.45);
        const satchelMesh = makeMesh('guardian_satchel_box', makeRoundedBox(0.11 * S, 0.18 * S, 0.22 * S, 0.024 * S, 2, 2.3), matLeather);
        satchelMesh.position.set(0.04 * S, -0.04 * S, 0);
        bagGroup.add(satchelMesh);
        const satchelClasp = makeMesh('guardian_satchel_clasp', makeRoundedBox(0.026 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.4), matBronze);
        satchelClasp.position.set(0.095 * S, -0.02 * S, 0);
        bagGroup.add(satchelClasp);

        // Hanging Forest Spirit Lantern mounted behind the left satchel
        const lanternCage = makeMesh('guardian_lantern_cage', makeRoundedBox(0.095 * S, 0.14 * S, 0.095 * S, 0.018 * S, 1, 2.2), matWood);
        lanternCage.position.set(0.06 * S, -0.10 * S, -0.15 * S);
        bagGroup.add(lanternCage);
        const lanternOrb = makeMesh('guardian_lantern_orb', makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matRune);
        lanternOrb.position.set(0.06 * S, -0.10 * S, -0.15 * S);
        bagGroup.add(lanternOrb);
    }

    // Carved Living-Wood & Bronze Shoulder Barding with Forest Crest Decal (armorTier >= 2)
    if (armorTier >= 2) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * 1.02, 0.018 * S);
            const pauldronGeo = makeCurvedPatch(0.28 * S, 0.26 * S, 0.024 * S, 1.8 / S, 1.4 / S, { segX: 6, segY: 5, oval: 0.85 });
            const pauldron = markNamedPart(makeMesh(`guardian_shoulder_plate_${side}`, pauldronGeo, matWood));
            pauldron.position.set(...shFrame.pos);
            pauldron.rotation.set(0.06, sgn * Math.PI * 0.5, -sgn * 0.36);
            bodyPivot.add(pauldron);

            mountSurfaceDecal(`guardian_crest_${side}`, pauldron, matCrestDecal, [0.14 * S, 0.14 * S], {
                face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto'
            });

            const mossTuft = makeMesh(`guardian_shoulder_moss_${side}`, makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.4, scaleY: 0.65, scaleZ: 1.1, seed: 41 + sgn }), matMoss);
            mossTuft.position.set(shFrame.pos[0] * 0.94, shFrame.pos[1] + 0.11 * S, shFrame.pos[2] + 0.02 * S);
            bodyPivot.add(mossTuft);
        }
    }

    // Sacred Grove Branch-Antler Totem Rack behind cantle (armorTier >= 3)
    if (armorTier >= 3) {
        const rackBasePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.25 * S, 0, 0.025 * S);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bPts = [
                [rackBasePt[0] + sgn * 0.11 * S, rackBasePt[1] - 0.02 * S, rackBasePt[2]],
                [rackBasePt[0] + sgn * 0.24 * S, rackBasePt[1] + 0.18 * S, rackBasePt[2] - 0.08 * S],
                [rackBasePt[0] + sgn * 0.32 * S, rackBasePt[1] + 0.36 * S, rackBasePt[2] - 0.14 * S]
            ];
            const branch = makeMesh(`guardian_totem_branch_${side}`, makeTaperedTube(bPts, [0.032 * S, 0.024 * S, 0.012 * S], 10, 7), matWood);
            bodyPivot.add(branch);

            const spiritGem = makeMesh(`guardian_totem_gem_${side}`, makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.03 }), matRune);
            spiritGem.position.set(bPts[2][0], bPts[2][1] - 0.05 * S, bPts[2][2]);
            bodyPivot.add(spiritGem);
        }
    }

    // Mandatory Mount Sockets & Swinging Stirrups
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.036 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = markNamedPart(mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.04 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        }));
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.022 * S, 0.28 * S, 0.038 * S, 0.006 * S, 1, 2.4), matLeather);
        strap.position.set(0, -0.14 * S, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.032 * S, 0.10 * S, 0.095 * S, 0.010 * S, 1, 2.6), matBronze);
        iron.position.set(0, -0.30 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.33 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });

        addSocket(`bridle_${side}`, headOffset, [sgn * 0.09 * S, -0.04 * S, L.headLen * 0.56], [0, 0, 0], { accepts: ['reins_anchor'] });
        const sbPos = torsoSpec.evalSurfaceAt(L.saddleZ - 0.24 * S, sgn * 1.12, 0.035 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, sbPos, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.16 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.84];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_owlbear_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_owlbear_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            stirrupDropY: Number((0.33 * S).toFixed(4))
        }
    });
}