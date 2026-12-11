// Asset: lioness | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2B Wild Quadruped) | Rig: quadruped_creature | Unified Vinyl-Chibi Savanna Lioness
// 3-zone countershaded anatomy, digitigrade feline limbs, articulated jaw/ears/tail, tiered safari collar & scars.

export const meta = {
    id: 'lioness',
    name: 'Savanna Lioness',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ambient_wildlife', 'equippable_sockets'],
    sceneTags: ['lioness', 'lion', 'feline', 'big_cat', 'savanna', 'wildlife', 'predator', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_savanna', options: ['golden_savanna', 'white_kalahari', 'dusk_panther'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.42, step: 0.04 },
        coatDetailTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Savanna', values: { colorway: 'golden_savanna', accentColor: '', bodyLength: 1.24, coatDetailTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Stalker', values: { colorway: 'golden_savanna', accentColor: '', bodyLength: 1.08, coatDetailTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Kalahari Matriarch', values: { colorway: 'white_kalahari', accentColor: '#FF9E2C', bodyLength: 1.42, coatDetailTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Hunter', values: { colorway: 'dusk_panther', accentColor: '#00E5FF', bodyLength: 1.28, coatDetailTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'White Pride Scout', values: { colorway: 'white_kalahari', accentColor: '#FF9E2C', bodyLength: 1.32, coatDetailTier: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['savanna_lion', 'lion_cub', 'acacia_tree', 'savanna_watering_hole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeCurvedPatch,
        makeSmoothBlob, makeRoundedBox, makeTaperedTube, makeLatheProfile,
        blendSeamNormals, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_savanna', 'white_kalahari', 'dusk_panther'], 'golden_savanna');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.08, 1.42, 1.24);
    const coatDetailTier = clampInt(options.coatDetailTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, coatDetailTier, nightMode, scale: S });

    const PALETTES = {
        golden_savanna: {
            coat: '#C99552', belly: '#F0E1C4', dark: '#3E2B1E',
            scar: '#9E6846', leather: '#5A3A22', brass: '#D4A24C',
            eye: '#E89B2D', glow: '#FF9E2C'
        },
        white_kalahari: {
            coat: '#E7DEC9', belly: '#FAF5EA', dark: '#54463A',
            scar: '#B89578', leather: '#6B472B', brass: '#E0B454',
            eye: '#6BB8D6', glow: '#00E5FF'
        },
        dusk_panther: {
            coat: '#56473E', belly: '#9E8B7A', dark: '#241D1A',
            scar: '#7A5448', leather: '#3A2820', brass: '#C79B4B',
            eye: '#59E3C2', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_savanna;
    const eyeHex = resolveHex(accentColor, pal.eye);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.21 * S,
        chestRy: 0.25 * S,
        hipY: 0.64 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.33 * S,
        neckH: 0.28 * S,
        neckFwd: 0.26 * S,
        headLen: 0.34 * S,
        craniumW: 0.205 * S,
        craniumH: 0.195 * S,
        snoutW: 0.118 * S,
        snoutH: 0.105 * S,
        seatZ: 0.02 * S,
        coatDetailTier
    });

    const matCoat = makeMat('mat_lioness_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_lioness_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matDarkFur = makeMat('mat_lioness_dark', 'cloth_accent', {
        color: pal.dark, roughness: 0.78, metalness: 0.02
    });
    const matScar = makeMat('mat_lioness_scar', 'organic_skin', {
        color: pal.scar, roughness: 0.52, metalness: 0.02
    });
    const matClaw = makeMat('mat_lioness_claw', 'secondary_trim', {
        color: '#E6DEC8', roughness: 0.34, metalness: 0.04, microKind: 'horn_bone'
    });
    const matPad = makeMat('mat_lioness_pad', 'secondary_trim', {
        color: '#2B2420', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_lioness_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_lioness_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_lioness_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_savanna;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lioness_coat) matByName.mat_lioness_coat.color.set(p.coat);
        if (matByName.mat_lioness_belly) matByName.mat_lioness_belly.color.set(p.belly);
        if (matByName.mat_lioness_dark) matByName.mat_lioness_dark.color.set(p.dark);
        if (matByName.mat_lioness_scar) matByName.mat_lioness_scar.color.set(p.scar);
        if (matByName.mat_lioness_leather) matByName.mat_lioness_leather.color.set(p.leather);
        if (matByName.mat_lioness_brass) matByName.mat_lioness_brass.color.set(p.brass);
        if (matByName.mat_lioness_glow) {
            matByName.mat_lioness_glow.color.set(g);
            setDayEmissive(matByName.mat_lioness_glow, g, 0.12);
            setNightEmissive(matByName.mat_lioness_glow, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.90, 0.032 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.03,
        sternalKeel: 0.10,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.14, haunchFlare: 0.13 }
    });
    const torsoMesh = markNamedPart(makeMesh('lioness_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.seatZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.62, 0.012 * S, 2.2 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.76 });
    const bellyPatch = makeMesh('lioness_belly_coat', bellyPatchGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.cy - sMid.ry + 0.014 * S, -0.02 * S);
    bodyPivot.add(bellyPatch);
    bellyPatchGeo.dispose();

    const chestBibGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 1.15, scaleZ: 0.62, seed: 11 });
    const chestBib = makeMesh('lioness_chest_bib', chestBibGeo, matBelly);
    chestBib.position.set(0, sFront.cy - sFront.ry * 0.24, L.halfL * 0.78);
    bodyPivot.add(chestBib);
    chestBibGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.68, scaleY: 1.18, scaleZ: 1.05, seed: side === 'l' ? 21 : 22 });
        const scapMesh = makeMesh(`lioness_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.74), sFront.cy + sFront.ry * 0.06, L.frontZ - 0.02 * S);
        bodyPivot.add(scapMesh);
        scapGeo.dispose();

        const haunchGeo = makeSmoothBlob(0.125 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.72, scaleY: 1.14, scaleZ: 1.18, seed: side === 'l' ? 23 : 24 });
        const haunchMesh = makeMesh(`lioness_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.72), sRear.cy - sRear.ry * 0.06, L.rearZ + 0.01 * S);
        bodyPivot.add(haunchMesh);
        haunchGeo.dispose();
    }
    bodyPivot.updateMatrixWorld(true);
    for (const partName of ['lioness_scapula_l', 'lioness_scapula_r', 'lioness_haunch_l', 'lioness_haunch_r']) {
        const m = bodyPivot.getObjectByName(partName);
        if (m) blendSeamNormals(m, m.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.06 * S);
    }

    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.014 * S,
        browRidge: 0.08,
        cheekboneFlare: 0.14
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'lioness_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.135 * S,
        rMid: 0.114 * S,
        rTip: 0.094 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (const [idx, u] of [0.28, 0.56].entries()) {
        const thInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.005 * S);
        const thGeo = makeSmoothBlob((0.068 - idx * 0.01) * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.1, seed: 31 + idx });
        const thMesh = makeMesh(`lioness_throat_fur_${idx}`, thGeo, matBelly);
        thMesh.position.set(...thInfo.localPos);
        thMesh.rotation.x = thInfo.rotX;
        thInfo.bone.add(thMesh);
        thGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-52, 52], z: [-24, 24] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('lioness_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const facialRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matDarkFur, horn: matClaw, teeth: matClaw, nostril: matDarkFur
    }, {
        faceHost: headOffset,
        archetypeRole: 'feline',
        irisColor: eyeHex,
        pupilShape: 'slit',
        hasArticulatedJaw: true,
        fangPairs: 1,
        attachCorrectives: true
    });

    const chinGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.18, scaleY: 0.72, scaleZ: 1.12, seed: 40 });
    const chinMesh = makeMesh('lioness_chin_fur', chinGeo, matBelly);
    chinMesh.position.set(0, -0.046 * S, L.headLen * 0.58);
    if (facialRes && facialRes.jawHost) {
        chinMesh.position.set(0, -0.022 * S, L.headLen * 0.44);
        facialRes.jawHost.add(chinMesh);
    } else {
        headOffset.add(chinMesh);
    }
    chinGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.26, sgn * 48, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 28], z: sgn > 0 ? [-15, 25] : [-25, 15] }
        }));

        const earOuterGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.96, scaleY: 1.12, scaleZ: 0.42, seed: side === 'l' ? 51 : 52 });
        const earOuter = makeMesh(`lioness_ear_outer_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(sgn * 0.012 * S, 0.032 * S, -0.004 * S);
        earOuter.rotation.set(-0.18, sgn * 0.34, -sgn * 0.24);
        earPivot.add(earOuter);
        earOuterGeo.dispose();

        const earInnerGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.88, scaleY: 0.96, scaleZ: 0.28, seed: side === 'l' ? 53 : 54 });
        const earInner = makeMesh(`lioness_ear_inner_${side}`, earInnerGeo, matBelly);
        earInner.position.set(sgn * 0.013 * S, 0.030 * S, 0.005 * S);
        earInner.rotation.set(-0.18, sgn * 0.34, -sgn * 0.24);
        earPivot.add(earInner);
        earInnerGeo.dispose();

        const earBackGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.88, scaleY: 0.94, scaleZ: 0.30, seed: side === 'l' ? 55 : 56 });
        const earBack = makeMesh(`lioness_ear_back_${side}`, earBackGeo, matDarkFur);
        earBack.position.set(sgn * 0.011 * S, 0.035 * S, -0.012 * S);
        earBack.rotation.set(-0.18, sgn * 0.34, -sgn * 0.24);
        earPivot.add(earBack);
        earBackGeo.dispose();

        const padPos = evalCreatureHeadPoint(headSpec, 0.72, sgn * 105, -0.004 * S);
        const wPadGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.92, scaleY: 0.86, scaleZ: 1.15, seed: side === 'l' ? 61 : 62 });
        const wPad = makeMesh(`lioness_whisker_pad_${side}`, wPadGeo, matBelly);
        wPad.position.set(...padPos);
        headOffset.add(wPad);
        wPadGeo.dispose();

        for (const [wi, dy] of [-0.007 * S, 0.007 * S].entries()) {
            const wPts = [
                [padPos[0], padPos[1] + dy, padPos[2] + 0.006 * S],
                [padPos[0] + sgn * 0.048 * S, padPos[1] + dy - 0.004 * S, padPos[2] - 0.006 * S],
                [padPos[0] + sgn * 0.092 * S, padPos[1] + dy - 0.014 * S, padPos[2] - 0.024 * S]
            ];
            const wGeo = makeTaperedTube(wPts, [0.0028 * S, 0.002 * S, 0.001 * S], 5, 5);
            headOffset.add(makeMesh(`lioness_whisker_${side}_${wi}`, wGeo, matBelly, false));
            wGeo.dispose();
        }
    }

    if (L.coatDetailTier >= 1) {
        const scarPts = [
            [0.042 * S, 0.068 * S, L.headLen * 0.38],
            [0.058 * S, 0.042 * S, L.headLen * 0.44],
            [0.066 * S, 0.014 * S, L.headLen * 0.47]
        ];
        const scarGeo = makeTaperedTube(scarPts, [0.004 * S, 0.0065 * S, 0.0035 * S], 6, 5);
        headOffset.add(makeMesh('lioness_brow_scar_l', scarGeo, matScar, false));
        scarGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekPos = evalCreatureHeadPoint(headSpec, 0.34, sgn * 102, -0.006 * S);
            const ruffGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 0.65, scaleY: 0.92, scaleZ: 1.25, seed: side === 'l' ? 71 : 72 });
            const ruffMesh = makeMesh(`lioness_cheek_ruff_${side}`, ruffGeo, matBelly);
            ruffMesh.position.set(...cheekPos);
            ruffMesh.rotation.set(0.18, sgn * 0.25, -sgn * 0.15);
            headOffset.add(ruffMesh);
            ruffGeo.dispose();
        }

        for (const [ti, u] of [0.22, 0.50, 0.76].entries()) {
            const nInfo = neckRes.evalNeckAt(u, 0.006 * S);
            const crestGeo = makeSmoothBlob((0.042 - ti * 0.004) * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.55, scaleY: 0.72, scaleZ: 1.35, seed: 75 + ti });
            const crestMesh = makeMesh(`lioness_neck_crest_${ti}`, crestGeo, matCoat);
            crestMesh.position.set(...nInfo.localPos);
            nInfo.bone.add(crestMesh);
            crestGeo.dispose();
        }
    }

    if (L.coatDetailTier >= 2) {
        const colInfo = neckRes.evalNeckAt(0.32, 0);
        const rCollar = colInfo.radius + 0.012 * S;
        const collarPts = [];
        const segC = 14;
        for (let i = 0; i <= segC; i++) {
            const ang = (i / segC) * Math.PI * 2;
            collarPts.push([Math.sin(ang) * rCollar, Math.cos(ang) * rCollar * 1.04, 0]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.018 * S, 18, 8, { closed: true, profile: 'strap', aspect: 1.45 });
        const collarMesh = markNamedPart(makeMesh('lioness_safari_collar', collarGeo, matLeather));
        collarMesh.position.set(...colInfo.localPos);
        collarMesh.rotation.x = -0.32;
        colInfo.bone.add(collarMesh);
        collarGeo.dispose();

        const tagPivotPos = neckRes.evalNeckSurfaceAt(0.32, Math.PI, 0.018 * S);
        const tagGeo = makeLatheProfile([
            [0, -0.008 * S], [0.028 * S, -0.008 * S], [0.032 * S, 0], [0.028 * S, 0.008 * S], [0, 0.008 * S]
        ], 12);
        const tagMesh = makeMesh('lioness_collar_medallion', tagGeo, matBrass);
        tagMesh.position.set(tagPivotPos.localPos[0] + 0.014 * S, tagPivotPos.localPos[1] - 0.012 * S, tagPivotPos.localPos[2] + 0.014 * S);
        tagMesh.rotation.x = Math.PI * 0.42;
        tagPivotPos.bone.add(tagMesh);
        tagGeo.dispose();

        const gemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.007 * S, 1, 2.4);
        const gemMesh = makeMesh('lioness_collar_beacon', gemGeo, matGlow);
        gemMesh.position.set(tagPivotPos.localPos[0] + 0.014 * S, tagPivotPos.localPos[1] - 0.014 * S, tagPivotPos.localPos[2] + 0.022 * S);
        tagPivotPos.bone.add(gemMesh);
        gemGeo.dispose();

        const buckleGeo = makeRoundedBox(0.026 * S, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.3);
        const buckleMesh = makeMesh('lioness_collar_buckle_l', buckleGeo, matBrass);
        const bPos = neckRes.evalNeckSurfaceAt(0.32, Math.PI * 0.55, 0.016 * S);
        buckleMesh.position.set(...bPos.localPos);
        bPos.bone.add(buckleMesh);
        buckleGeo.dispose();
    }

    if (L.coatDetailTier >= 3) {
        const harnessPts = [];
        const hSeg = 14;
        const zHarness = L.frontZ - 0.14 * S;
        const sH = torsoSpec.evalAtZ(zHarness);
        for (let i = 0; i <= hSeg; i++) {
            const ang = (i / hSeg) * Math.PI * 2;
            const p = torsoSpec.evalSurfaceAt(zHarness, ang, 0.012 * S);
            harnessPts.push(p);
        }
        const harnessGeo = makeTaperedTube(harnessPts, 0.015 * S, 18, 7, { closed: true, profile: 'strap', aspect: 1.5 });
        bodyPivot.add(makeMesh('lioness_matriarch_girth', harnessGeo, matLeather));
        harnessGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const crestPos = torsoSpec.evalSurfaceAt(zHarness, sgn * Math.PI * 0.45, 0.018 * S);
            const studGeo = makeLatheProfile([
                [0, -0.006 * S], [0.024 * S, -0.006 * S], [0.026 * S, 0.002 * S], [0.018 * S, 0.008 * S], [0, 0.008 * S]
            ], 10);
            const stud = makeMesh(`lioness_girth_boss_${side}`, studGeo, matBrass);
            stud.position.set(...crestPos);
            stud.rotation.z = -sgn * Math.PI * 0.5;
            bodyPivot.add(stud);
            studGeo.dispose();

            const tuftGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 0.62, scaleY: 0.85, scaleZ: 1.45, seed: side === 'l' ? 81 : 82 });
            const tuft = makeMesh(`lioness_shoulder_tuft_${side}`, tuftGeo, matBelly);
            tuft.position.set(sgn * (sH.rx * 0.92), sH.cy + sH.ry * 0.24, L.frontZ + 0.03 * S);
            bodyPivot.add(tuft);
            tuftGeo.dispose();
        }
    }

    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.048 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.088 : 0.098) * S,
                chubbyFlare: 0.18,
                rJoint: 0.056 * S,
                rEnd: 0.044 * S,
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
                primary: matCoat, claw: matClaw, pad: matPad
            }, { scale: S * 0.92 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (L.coatDetailTier >= 1) {
                const elbowGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.65, scaleY: 0.85, scaleZ: 1.25, seed: isFront ? 91 : 92 });
                const elbowTuft = makeMesh(`lioness_joint_tuft_${prefix}${side}`, elbowGeo, matBelly);
                elbowTuft.position.set(0, 0.012 * S, -0.036 * S);
                leg.lowerAttachFrame.add(elbowTuft);
                elbowGeo.dispose();
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'lioness_tail',
        points: [
            [0, 0, 0],
            [0, -0.14 * S, -0.24 * S],
            [0, -0.22 * S, -0.48 * S],
            [0, -0.10 * S, -0.68 * S]
        ],
        radii: [0.042 * S, 0.031 * S, 0.025 * S, 0.021 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-28, 32], y: [-40, 40] }
        });
    }

    const tuftBaseGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 0.82, scaleY: 0.88, scaleZ: 1.55, seed: 95 });
    const tuftBase = markNamedPart(makeMesh('lioness_tail_tuft_base', tuftBaseGeo, matDarkFur));
    tuftBase.position.set(0, 0.008 * S, -0.028 * S);
    tailRes.tipBone.add(tuftBase);
    tuftBaseGeo.dispose();

    const tuftTipGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.72, scaleY: 0.78, scaleZ: 1.65, seed: 96 });
    const tuftTip = makeMesh('lioness_tail_tuft_tip', tuftTipGeo, matDarkFur);
    tuftTip.position.set(0, 0.016 * S, -0.072 * S);
    tailRes.tipBone.add(tuftTip);
    tuftTipGeo.dispose();

    if (L.coatDetailTier >= 3) {
        const ringGeo = makeLatheProfile([
            [0.020 * S, -0.010 * S], [0.032 * S, -0.010 * S], [0.034 * S, 0], [0.032 * S, 0.010 * S], [0.020 * S, 0.010 * S]
        ], 10);
        const tailRing = makeMesh('lioness_tail_brass_band', ringGeo, matBrass);
        tailRing.rotation.x = Math.PI * 0.5;
        tailRing.position.set(0, 0.002 * S, 0.012 * S);
        tailRes.tipBone.add(tailRing);
        ringGeo.dispose();
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.seatZ, 0, 0.024 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.62, L.headLen * 0.14], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (facialRes && facialRes.jawPivot) ? facialRes.jawPivot : headOffset;
    const mouthPos = (facialRes && facialRes.jawMouthAnchorLocal) ? facialRes.jawMouthAnchorLocal : [0, -0.036 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_lioness_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_lioness_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.048 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.048 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.048 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}