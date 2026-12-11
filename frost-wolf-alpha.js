// Asset: frost_wolf_alpha | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Alpha frost wolf quadruped with digitigrade skinned legs, layered fur ruff, glacial crystals & modular frost-iron barding.
// Rig: quadruped_creature | Sockets: rider_seat, head_top, mouth_fx

export const meta = {
    id: 'frost_wolf_alpha',
    name: 'Frost Wolf Alpha',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['wolf', 'frost', 'alpha', 'arctic', 'beast', 'quadruped', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_silver', options: ['glacier_silver', 'midnight_tundra', 'aurora_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.22, min: 1.06, max: 1.38, step: 0.04 },
        frostCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.45, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Alpha', values: { colorway: 'glacier_silver', accentColor: '', bodyLength: 1.22, frostCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Tundra Wolf', values: { colorway: 'glacier_silver', accentColor: '', bodyLength: 1.06, frostCrestScale: 0.65, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Frostfang Dire Alpha', values: { colorway: 'aurora_white', accentColor: '', bodyLength: 1.38, frostCrestScale: 1.4, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Aurora Spirit Wolf', values: { colorway: 'midnight_tundra', accentColor: '#00E5FF', bodyLength: 1.24, frostCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Runic Pack Leader', values: { colorway: 'midnight_tundra', accentColor: '#FF3B6B', bodyLength: 1.28, frostCrestScale: 0.9, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_ice_golem', 'nordic_frost_axe', 'tundra_hunter_camp', 'frost_rune_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_silver', 'midnight_tundra', 'aurora_white'], 'glacier_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.06, 1.38, 1.22);
    const frostCrestScale = clamp(options.frostCrestScale, 0.6, 1.45, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, frostCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        glacier_silver: {
            coat: '#6E7F94', belly: '#DCE6F0', mane: '#B5C8DC', leather: '#47362E',
            iron: '#7E8E9F', ice: '#8FD8F8', rune: '#00E5FF', claw: '#2D343E', scar: '#C98A8E'
        },
        midnight_tundra: {
            coat: '#2F394A', belly: '#9BB0C6', mane: '#51637A', leather: '#352824',
            iron: '#677487', ice: '#67B8E8', rune: '#38D9FF', claw: '#1F242C', scar: '#B87882'
        },
        aurora_white: {
            coat: '#D4E1EE', belly: '#F4F9FD', mane: '#EEF5FB', leather: '#5A4336',
            iron: '#A2B4C6', ice: '#A6E8FF', rune: '#4CF2D0', claw: '#3A4452', scar: '#D6999E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_silver;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.22 * S,
        chestRy: 0.25 * S,
        hipY: 0.68 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.02 * S,
        headLen: 0.36 * S,
        craniumW: 0.19 * S,
        craniumH: 0.19 * S,
        snoutW: 0.095 * S,
        snoutH: 0.088 * S,
        snoutDrop: 0.018 * S,
        neckH: 0.25 * S,
        neckFwd: 0.24 * S,
        crestS: frostCrestScale * S,
        armorTier
    });

    const matCoat = makeMat('mat_wolf_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.84, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_wolf_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.86, metalness: 0.01, microKind: 'cloth', aoMode: 'cool'
    });
    const matMane = makeMat('mat_wolf_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'cool'
    });
    const matLeather = makeMat('mat_wolf_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_wolf_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIce = makeMat('mat_wolf_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.14, metalness: 0.16, clearcoat: 0.75, clearcoatRoughness: 0.12,
        emissive: pal.ice, emissiveIntensity: nightMode ? 0.35 : 0.06,
        dayEmissive: pal.ice, dayEmissiveIntensity: 0.06, nightEmissive: pal.ice, nightEmissiveIntensity: 0.35
    });
    const matRune = makeMat('mat_wolf_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25, nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matClaw = makeMat('mat_wolf_claw', 'stone_mineral', {
        color: pal.claw, roughness: 0.42, metalness: 0.06, microKind: 'horn_bone'
    });
    const matScar = makeMat('mat_wolf_scar', 'secondary_trim', {
        color: pal.scar, roughness: 0.62, metalness: 0.02
    });

    const matRuneMedallion = makeCanvasDecal('mat_wolf_medallion_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#253140';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.moveTo(cx - r * 0.42, cy - r * 0.22);
        ctx.lineTo(cx, cy - r * 0.58);
        ctx.lineTo(cx + r * 0.42, cy - r * 0.22);
        ctx.moveTo(cx - r * 0.32, cy + r * 0.24);
        ctx.lineTo(cx + r * 0.32, cy - r * 0.12);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.22,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22, nightEmissive: runeHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_silver;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_wolf_coat) matByName.mat_wolf_coat.color.set(p.coat);
        if (matByName.mat_wolf_belly) matByName.mat_wolf_belly.color.set(p.belly);
        if (matByName.mat_wolf_mane) matByName.mat_wolf_mane.color.set(p.mane);
        if (matByName.mat_wolf_leather) matByName.mat_wolf_leather.color.set(p.leather);
        if (matByName.mat_wolf_iron) matByName.mat_wolf_iron.color.set(p.iron);
        if (matByName.mat_wolf_ice) {
            matByName.mat_wolf_ice.color.set(p.ice);
            setDayEmissive(matByName.mat_wolf_ice, p.ice, 0.06);
            setNightEmissive(matByName.mat_wolf_ice, p.ice, 0.35);
        }
        if (matByName.mat_wolf_rune) {
            matByName.mat_wolf_rune.color.set(g);
            setDayEmissive(matByName.mat_wolf_rune, g, 0.25);
            setNightEmissive(matByName.mat_wolf_rune, g, 1.45);
        }
        if (matByName.mat_wolf_medallion_decal) {
            setDayEmissive(matByName.mat_wolf_medallion_decal, g, 0.22);
            setNightEmissive(matByName.mat_wolf_medallion_decal, g, 1.25);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.88, 0.035 * S, {
        dorsalRidge: 0.05, sternalKeel: 0.14, bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.12, haunchFlare: 0.12 }
    });
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const torsoMesh = markNamedPart(makeMesh('wolf_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matCoat));
    bodyPivot.add(torsoMesh);

    for (let i = 0; i < 3; i++) {
        const zPatch = (-0.52 + i * 0.54) * L.halfL;
        const sl = torsoSpec.evalAtZ(zPatch);
        const patchGeo = makeCurvedPatch(sl.rx * 1.42, L.halfL * 0.52, 0.016 * S, 1.4, 0.35, { segX: 6, segY: 3, oval: 0.7 });
        const patch = makeMesh(`wolf_belly_patch_${i}`, patchGeo, matBelly);
        patch.position.set(0, sl.botY + 0.004 * S, zPatch);
        patch.rotation.x = Math.PI * 0.5;
        bodyPivot.add(patch);
        patchGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.15, scaleZ: 1.25, amp: 0.06, seed: 11 + sgn });
        const scap = makeMesh(`wolf_scapula_${side}`, scapGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.76), sFront.cy + 0.02 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scap);
        scapGeo.dispose();

        const haunchGeo = makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 8, scaleX: 0.74, scaleY: 1.18, scaleZ: 1.32, amp: 0.06, seed: 23 + sgn });
        const haunch = makeMesh(`wolf_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.74), sRear.cy - 0.01 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
        haunchGeo.dispose();
    }

    const chestRuffCount = 5;
    for (let i = 0; i < chestRuffCount; i++) {
        const frac = (i / (chestRuffCount - 1)) * 2 - 1;
        const ang = Math.PI + frac * 1.15;
        const zRuff = L.halfL * (0.64 - Math.abs(frac) * 0.14);
        const frame = torsoSpec.evalSurfaceFrameAt(zRuff, ang, 0.012 * S);
        const tuftGeo = makeTaperedTube(
            [[0, 0, 0], [frac * 0.02 * L.crestS, -0.055 * L.crestS, -0.04 * L.crestS], [frac * 0.03 * L.crestS, -0.11 * L.crestS, -0.085 * L.crestS]],
            [0.052 * L.crestS, 0.040 * L.crestS, 0.010 * L.crestS],
            6, 6
        );
        const tuft = makeMesh(`wolf_chest_ruff_${i}`, tuftGeo, i === 2 ? matBelly : matMane);
        tuft.position.set(...frame.pos);
        bodyPivot.add(tuft);
        tuftGeo.dispose();
    }

    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: L.snoutDrop,
        browRidge: 0.14,
        cheekboneFlare: 0.14
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'wolf_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56, rMid: L.chestRy * 0.44, rTip: 0.088 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (const [idx, uVal] of [0.22, 0.48, 0.74].entries()) {
        const info = neckRes.evalNeckAt(uVal, 0.010 * S);
        const maneLen = (0.12 - idx * 0.016) * L.crestS;
        const maneGeo = makeTaperedTube(
            [[0, 0, 0], [0, maneLen * 0.42, -maneLen * 0.55], [0, maneLen * 0.55, -maneLen * 1.05]],
            [0.058 * L.crestS, 0.044 * L.crestS, 0.010 * L.crestS],
            6, 6
        );
        const maneMesh = makeMesh(`wolf_neck_mane_${idx}`, maneGeo, matMane);
        maneMesh.position.set(...info.localPos);
        maneMesh.rotation.z = (rand() - 0.5) * 0.06;
        info.bone.add(maneMesh);
        maneGeo.dispose();

        if (idx < 2) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [0.022 * L.crestS, 0.018 * L.crestS], [0.018 * L.crestS, 0.085 * L.crestS], [0, 0.135 * L.crestS]
            ], 6)), 0.16);
            const cMesh = makeMesh(`wolf_neck_ice_${idx}`, cGeo, matIce);
            cMesh.position.set(info.localPos[0], info.localPos[1] + 0.010 * S, info.localPos[2] - 0.015 * S);
            cMesh.rotation.x = -0.68 - idx * 0.12;
            info.bone.add(cMesh);
            cGeo.dispose();
        }
    }

    for (const [idx, uVal] of [0.28, 0.62].entries()) {
        const vInfo = neckRes.evalNeckSurfaceAt(uVal, Math.PI, 0.008 * S);
        const throatGeo = makeSmoothBlob(0.055 * L.crestS, { wSeg: 8, hSeg: 6, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: 40 + idx });
        const throatMesh = makeMesh(`wolf_throat_ruff_${idx}`, throatGeo, matBelly);
        throatMesh.position.set(...vInfo.localPos);
        throatMesh.rotation.x = vInfo.rotX;
        vInfo.bone.add(throatMesh);
        throatGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('wolf_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matBelly, nostril: matClaw, trimDark: matClaw, teeth: matBelly
    }, {
        faceHost: headOffset, archetypeRole: 'canine_fox', irisColor: runeHex,
        pupilShape: 'slit', browFierceness: 0.65, hasArticulatedJaw: true, fangPairs: 2, jawOpenRatio: 0.14
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.24, sgn * 48, -0.012 * S);
        const earPivot = markNamedPart(mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 25], z: [-25, 25] }
        }));
        const isNotched = side === 'r';
        const earPts = isNotched
            ? [[-0.036 * S, 0], [0.036 * S, 0], [0.028 * S, 0.068 * S], [0.012 * S, 0.082 * S], [0.022 * S, 0.105 * S], [0, 0.132 * S], [-0.028 * S, 0.072 * S]]
            : [[-0.038 * S, 0], [0.038 * S, 0], [0.028 * S, 0.078 * S], [0, 0.145 * S], [-0.028 * S, 0.078 * S]];
        const earGeo = makeBeveledExtrude(earPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
        const earMesh = makeMesh(`wolf_ear_${side}`, earGeo, matCoat);
        earMesh.rotation.set(-0.18, sgn * 0.22, -sgn * (isNotched ? 0.28 : 0.18));
        earPivot.add(earMesh);
        earGeo.dispose();

        const innerGeo = makeBeveledExtrude([[-0.020 * S, 0.012 * S], [0.020 * S, 0.012 * S], [0, 0.098 * S]], 0.006 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        const innerMesh = makeMesh(`wolf_ear_inner_${side}`, innerGeo, matBelly);
        innerMesh.position.set(0, 0.004 * S, 0.008 * S);
        innerMesh.rotation.copy(earMesh.rotation);
        earPivot.add(innerMesh);
        innerGeo.dispose();

        const cheekPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 84, -0.008 * S);
        const cheekGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.045 * L.crestS, -0.015 * S, -0.035 * S], [sgn * 0.075 * L.crestS, -0.035 * S, -0.075 * S]],
            [0.032 * L.crestS, 0.024 * L.crestS, 0.008 * S],
            5, 6
        );
        const cheekMesh = makeMesh(`wolf_cheek_ruff_${side}`, cheekGeo, matMane);
        cheekMesh.position.set(...cheekPt);
        headOffset.add(cheekMesh);
        cheekGeo.dispose();
    }

    const scarPt = evalCreatureHeadPoint(headSpec, 0.56, -42, 0.004 * S);
    const scarGeo = makeRoundedBox(0.012 * S, 0.052 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const scarMesh = makeMesh('wolf_cheek_scar_r', scarGeo, matScar);
    scarMesh.position.set(...scarPt);
    scarMesh.rotation.set(0.25, -0.58, 0.38);
    headOffset.add(scarMesh);
    scarGeo.dispose();

    if (armorTier >= 2) {
        const helmGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.72, clearance: 0.012 * S, thickness: 0.010 * S, spanAngleDeg: 70, crestHeight: 0.012 * S
        });
        headOffset.add(markNamedPart(makeMesh('wolf_brow_armor', helmGeo, matIron)));
    }

    const browGemPt = evalCreatureHeadPoint(headSpec, 0.38, 0, (armorTier >= 2 ? 0.040 : 0.008) * S);
    const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.026 * S, 0.034 * S, 0.020 * S, 0.008 * S, 1, 2.2)), 0.14);
    const browGem = makeMesh('wolf_brow_gem', browGemGeo, matRune);
    browGem.position.set(...browGemPt);
    browGem.rotation.x = -0.35;
    headOffset.add(browGem);
    browGemGeo.dispose();

    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.055 * S;
    let rearLegLen = L.hipY - 0.055 * S;
    let hockH = 0.22 * S;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.40 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.24;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.052 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else {
            rearLegLen = totalDrop;
            hockH = totalDrop * 0.24 + 0.052 * S;
        }
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.40,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.24,
                rTop: (isFront ? 0.088 : 0.095) * S,
                rJoint: 0.056 * S,
                rEnd: 0.042 * S,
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matBelly, claw: matClaw, pad: matClaw
            }, { scale: S * 0.92 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (armorTier >= 2 && isFront) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.78,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
                });
                const cuffMesh = makeMesh(`wolf_bracer_${prefix}${side}`, cuffGeo, matIron);
                leg.lowerAttachFrame.add(cuffMesh);
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matMane, {
        scale: S, style: 'terrestrial', name: 'wolf_tail',
        zAttach: -L.halfL * 0.82,
        points: [[0, 0, 0], [0, -0.03 * S, -0.18 * S], [0, 0.05 * S, -0.38 * S], [0, 0.11 * S, -0.54 * S]],
        radii: [0.058 * S, 0.094 * S, 0.082 * S, 0.030 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 32], y: [-40, 40] } });
    }
    const tailIceGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.024 * L.crestS, 0.02 * S], [0.018 * L.crestS, 0.09 * L.crestS], [0, 0.14 * L.crestS]
    ], 6)), 0.15);
    const tailIce = makeMesh('wolf_tail_frost_tip', tailIceGeo, matIce);
    tailIce.rotation.x = -Math.PI * 0.42;
    tailRes.tipBone.add(tailIce);
    tailIceGeo.dispose();

    if (armorTier >= 1) {
        const collarZ = L.halfL * 0.68;
        const sCol = torsoSpec.evalAtZ(collarZ);
        const collarGeo = makeConformedSaddlePad(torsoSpec, collarZ - 0.07 * S, collarZ + 0.07 * S, {
            spanAngleDeg: 145, thickness: 0.018 * S, clearance: 0.010 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('wolf_alpha_collar', collarGeo, matLeather)));

        const pendantGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.018 * S], [0.044 * S, 0.024 * S], [0, 0.024 * S]], 16);
        const pendant = makeMesh('wolf_chest_medallion', pendantGeo, matIron);
        pendant.position.set(0, sCol.cy - sCol.ry * 0.58, collarZ + 0.05 * S);
        pendant.rotation.x = Math.PI * 0.44;
        bodyPivot.add(pendant);
        pendantGeo.dispose();
        mountSurfaceDecal('wolf_rune_decal', pendant, matRuneMedallion, [0.078 * S, 0.078 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const charmFrame = torsoSpec.evalSurfaceFrameAt(collarZ - 0.02 * S, 1.85, 0.020 * S);
        const charmGeo = makeTaperedTube([[0, 0, 0], [0.012 * S, -0.055 * S, 0.008 * S], [0.006 * S, -0.105 * S, 0.018 * S]], [0.016 * S, 0.012 * S, 0.003 * S], 5, 6);
        const charm = makeMesh('wolf_collar_trophy_fang_l', charmGeo, matBelly);
        charm.position.set(...charmFrame.pos);
        bodyPivot.add(charm);
        charmGeo.dispose();
    }

    if (armorTier >= 2) {
        const harnessGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.16 * S, L.saddleZ + 0.16 * S, {
            spanAngleDeg: 112, thickness: 0.016 * S, clearance: 0.008 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('wolf_back_harness', harnessGeo, matLeather)));

        const spineZList = [L.saddleZ + 0.22 * S, L.saddleZ - 0.22 * S, L.saddleZ - 0.34 * S];
        for (const [i, zSp] of spineZList.entries()) {
            if (Math.abs(zSp) > L.halfL * 0.80) continue;
            const pt = torsoSpec.evalSurfaceAt(zSp, 0, -0.014 * S);
            const hCry = (i === 0 ? 0.16 : 0.13 - i * 0.015) * L.crestS;
            const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [0.026 * L.crestS, 0.02 * S], [0.020 * L.crestS, hCry * 0.65], [0, hCry]
            ], 6)), 0.16);
            const spMesh = makeMesh(`wolf_dorsal_ice_${i}`, spGeo, matIce);
            spMesh.position.set(...pt);
            spMesh.rotation.x = -0.52 - i * 0.08;
            bodyPivot.add(spMesh);
            spGeo.dispose();
        }
    }

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * 1.15, 0.008 * S);
            const pauldronGeo = makeCurvedPatch(0.18 * S, 0.20 * S, 0.018 * S, 1.8, 0.9, { segX: 6, segY: 4, oval: 0.6 });
            const pauldron = markNamedPart(makeMesh(`wolf_shoulder_plate_${side}`, pauldronGeo, matIron));
            pauldron.position.set(...shFrame.pos);
            pauldron.rotation.set(0.15, sgn * 1.18, -sgn * 0.25);
            bodyPivot.add(pauldron);
            pauldronGeo.dispose();

            const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.024 * S, 0.042 * S, 0.018 * S, 0.005 * S, 1, 2.2)), 0.12);
            const shGem = makeMesh(`wolf_shoulder_rune_${side}`, gemGeo, matRune);
            shGem.position.set(0, 0.01 * S, 0.014 * S);
            pauldron.add(shGem);
            gemGeo.dispose();

            const hFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ + 0.03 * S, sgn * 1.18, 0.006 * S);
            const hPlateGeo = makeCurvedPatch(0.16 * S, 0.17 * S, 0.016 * S, 1.7, 0.85, { segX: 6, segY: 4, oval: 0.6 });
            const hPlate = makeMesh(`wolf_haunch_plate_${side}`, hPlateGeo, matIron);
            hPlate.position.set(...hFrame.pos);
            hPlate.rotation.set(-0.12, sgn * 1.24, -sgn * 0.22);
            bodyPivot.add(hPlate);
            hPlateGeo.dispose();
        }

        const asymFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.06 * S, 0.72, -0.012 * S);
        const asymGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.030 * L.crestS, 0.022 * S], [0.022 * L.crestS, 0.12 * L.crestS], [0, 0.19 * L.crestS]
        ], 6)), 0.18);
        const asymCry = makeMesh('wolf_shoulder_crystal_l_asym', asymGeo, matIce);
        asymCry.position.set(...asymFrame.pos);
        asymCry.rotation.set(-0.48, 0.25, -0.58);
        bodyPivot.add(asymCry);
        asymGeo.dispose();
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 2 ? 0.026 : 0.012) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, evalCreatureHeadPoint(headSpec, 0.34, 0, 0.025 * S), [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const jawHostNode = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthAnchor = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.03 * S, L.headLen * 0.78];
    addSocket('mouth_fx', jawHostNode, mouthAnchor, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_wolf_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addCollider({
        name: 'col_wolf_head', type: 'sphere', parentNode: headPivot,
        center: [0, 0.02 * S, L.headLen * 0.35], radius: 0.15 * S, layer: 'creature'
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
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(hockH.toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}