// Asset: crimson_vampire_bat | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02c_aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)

export const meta = {
    id: 'crimson_vampire_bat',
    name: 'Crimson Vampire Bat',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'sonic_screech', 'wing_fold'],
    sceneTags: ['vampire', 'bat', 'crimson', 'flyer', 'nocturnal', 'gothic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_lord', options: ['crimson_lord', 'obsidian_night', 'albino_blood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.64, max: 0.94, step: 0.06 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.88, min: 1.44, max: 2.28, step: 0.12 },
        crestStyle: { type: 'select', group: 'structure', default: 'royal_collar', options: ['royal_collar', 'horned_fiend', 'sleek_stalker'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Sovereign', values: { colorway: 'crimson_lord', accentColor: '', bodyLength: 0.78, wingSpan: 1.88, crestStyle: 'royal_collar', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cave Pipistrelle', values: { colorway: 'obsidian_night', accentColor: '', bodyLength: 0.64, wingSpan: 1.44, crestStyle: 'sleek_stalker', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Nosferatu', values: { colorway: 'crimson_lord', accentColor: '#FF3B6B', bodyLength: 0.94, wingSpan: 2.28, crestStyle: 'horned_fiend', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Blood Moon Hunt', values: { colorway: 'obsidian_night', accentColor: '#FF2A55', bodyLength: 0.80, wingSpan: 1.96, crestStyle: 'royal_collar', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Albino Gargoyle', values: { colorway: 'albino_blood', accentColor: '#FF3B6B', bodyLength: 0.84, wingSpan: 2.08, crestStyle: 'horned_fiend', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gothic_stone_gargoyle', 'vampire_blood_chalice', 'moonlit_crypt_lantern', 'shadow_wing_cloak'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, lodSeg,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeStrutBetween, makeBeveledExtrude, makeCurvedPatch, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_lord', 'obsidian_night', 'albino_blood'], 'crimson_lord');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.64, 0.94, 0.78);
    const wingSpan = clamp(options.wingSpan, 1.44, 2.28, 1.88);
    const crestStyle = pick(options.crestStyle, ['royal_collar', 'horned_fiend', 'sleek_stalker'], 'royal_collar');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_lord: { fur: '#4D1622', skin: '#6B2434', membrane: '#8F1D2C', bone: '#2A1820', metal: '#D4A24C', glow: '#FF2A55' },
        obsidian_night: { fur: '#221E2B', skin: '#3D2E45', membrane: '#5E1B30', bone: '#1B1622', metal: '#B8C4D0', glow: '#FF3B6B' },
        albino_blood: { fur: '#EAE2D6', skin: '#D49A9A', membrane: '#B83344', bone: '#9E8C84', metal: '#D4A24C', glow: '#FF2A55' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_lord;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = wingSpan * 0.5 * S;
    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.165 * S,
        chestRy: 0.185 * S,
        headLen: 0.30 * S,
        craniumW: 0.22 * S,
        craniumH: 0.20 * S,
        wingSpan: wingSpan * S,
        humerusLen: halfSpan * 0.28,
        radiusLen: halfSpan * 0.36,
        manusLen: halfSpan * 0.38,
        tailLen: 0.22 * S,
        earLen: 0.23 * S,
        earW: 0.105 * S
    });

    const matFur = makeMat('mat_bat_fur', 'primary_surface', { color: pal.fur, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm' });
    const matSkin = makeMat('mat_bat_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matMembrane = makeMat('mat_bat_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.56, metalness: 0.04, microKind: 'leather',
        side: THREE.DoubleSide, aoMode: 'warm'
    });
    const matBone = makeMat('mat_bat_bone', 'secondary_trim', { color: pal.bone, roughness: 0.68, metalness: 0.05, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_bat_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal' });
    const matGlow = makeMat('mat_bat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_lord;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bat_fur) matByName.mat_bat_fur.color.set(p.fur);
        if (matByName.mat_bat_skin) matByName.mat_bat_skin.color.set(p.skin);
        if (matByName.mat_bat_membrane) matByName.mat_bat_membrane.color.set(p.membrane);
        if (matByName.mat_bat_bone) matByName.mat_bat_bone.color.set(p.bone);
        if (matByName.mat_bat_metal) matByName.mat_bat_metal.color.set(p.metal);
        if (matByName.mat_bat_glow) {
            matByName.mat_bat_glow.color.set(g);
            setDayEmissive(matByName.mat_bat_glow, g, 0.38);
            setNightEmissive(matByName.mat_bat_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.26, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.74, 0.54, 0.025 * S, {
        dorsalRidge: 0.10, sternalKeel: 0.18
    });
    const torsoMesh = markNamedPart(makeMesh('bat_torso', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(14, 10) }), matFur));
    bodyOffset.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0.02 * S);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.18, L.len * 0.54, 0.010 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.82 });
    const bellyMesh = makeMesh('bat_belly_patch', bellyGeo, matSkin);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyOffset.add(bellyMesh);
    bellyGeo.dispose();

    const ruffAngles = [-0.46, 0, 0.46];
    for (let i = 0; i < ruffAngles.length; i++) {
        const ang = ruffAngles[i];
        const pt = torsoSpec.evalSurfaceAt(L.halfL * 0.64, Math.PI + ang, -0.008 * S);
        const tuftGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.25, seed: 31 + i * 7 });
        const tuft = makeMesh(`bat_chest_ruff_${i}`, tuftGeo, matFur);
        tuft.position.set(pt[0], pt[1], pt[2]);
        tuft.rotation.set(0.25, ang * 0.4, (rand() - 0.5) * 0.08);
        bodyOffset.add(tuft);
        tuftGeo.dispose();
    }

    const dorsalZ = [L.halfL * 0.46, L.halfL * 0.12, -L.halfL * 0.24];
    for (let i = 0; i < dorsalZ.length; i++) {
        const dPt = torsoSpec.evalSurfaceAt(dorsalZ[i], 0, -0.008 * S);
        const tScale = 1.0 - i * 0.16;
        const tuftGeo = makeTaperedTube(
            [[0, 0, 0.02 * S * tScale], [0, 0.032 * S * tScale, -0.025 * S * tScale], [0, 0.016 * S * tScale, -0.075 * S * tScale]],
            [0.030 * S * tScale, 0.024 * S * tScale, 0.006 * S * tScale], 6, 6
        );
        const tuft = makeMesh(`bat_dorsal_tuft_${i}`, tuftGeo, matFur);
        tuft.position.set(dPt[0], dPt[1], dPt[2]);
        bodyOffset.add(tuft);
        tuftGeo.dispose();
    }

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matFur, {
        scale: S, zNeck: L.halfL * 0.80, embedChest: 0.04 * S, embedHead: 0.03 * S,
        neckH: 0.10 * S, neckFwd: 0.095 * S,
        rBase: L.chestRy * 0.54, rMid: L.chestRy * 0.44, rTip: L.chestRy * 0.38,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 2
    });
    markNamedPart(neckRes.neckPivot);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-20, 20] }
    }));
    const headSpec = {
        headProfile: 'feline', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.145 * S, snoutH: 0.115 * S, snoutDrop: 0.012 * S,
        browRidge: 0.14, cheekboneFlare: 0.15
    };
    const headMesh = markNamedPart(makeMesh('bat_head', makeCreatureHeadLoft(headSpec), matFur));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matFur, primary: matFur, trim: matSkin, horn: matBone, teeth: matBone, gum: matSkin },
        { archetypeRole: 'feline', irisColor: glowHex, pupilShape: 'slit', hasArticulatedJaw: true, jawOpenRatio: 0.24, fangPairs: 1, browFierceness: 0.85 }
    );

    const nosePt = evalCreatureHeadPoint(headSpec, 0.93, 0, -0.006 * S);
    const noseLeafPts = [
        [0, -0.018 * S], [0.026 * S, 0.004 * S], [0.018 * S, 0.032 * S],
        [0, 0.068 * S], [-0.018 * S, 0.032 * S], [-0.026 * S, 0.004 * S]
    ];
    const noseLeafGeo = makeBeveledExtrude(noseLeafPts, 0.016 * S, 0.004 * S, { cornerRadius: 0.004 * S, bevelSegments: 2 });
    const noseLeaf = makeMesh('bat_nose_leaf', noseLeafGeo, matSkin);
    noseLeaf.position.set(nosePt[0], nosePt[1] + 0.008 * S, nosePt[2]);
    noseLeaf.rotation.x = 0.28;
    headPivot.add(noseLeaf);
    noseLeafGeo.dispose();

    const fangPairs = [[0, 0], [0.009 * S, 0.003 * S], [0.007 * S, 0.024 * S], [0.003 * S, 0.044 * S], [0, 0.052 * S]];
    const fangGeo = makeLatheProfile(fangPairs, 8);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fangPt = evalCreatureHeadPoint(headSpec, 0.82, sgn * 142, -0.010 * S);
        const fang = makeMesh(`bat_vampire_fang_${side}`, fangGeo, matBone);
        fang.position.set(fangPt[0], fangPt[1] - 0.002 * S, fangPt[2] + 0.006 * S);
        fang.rotation.set(Math.PI + 0.14, 0, sgn * -0.06);
        headPivot.add(fang);
    }
    fangGeo.dispose();

    const earOuterPts = [
        [-0.036 * S, 0], [0.036 * S, 0], [0.052 * S, L.earLen * 0.36],
        [0.038 * S, L.earLen * 0.72], [0.005 * S, L.earLen],
        [-0.034 * S, L.earLen * 0.68], [-0.048 * S, L.earLen * 0.32]
    ];
    const earInnerPts = [
        [-0.022 * S, 0.015 * S], [0.022 * S, 0.015 * S], [0.032 * S, L.earLen * 0.36],
        [0.020 * S, L.earLen * 0.68], [0.002 * S, L.earLen * 0.84],
        [-0.020 * S, L.earLen * 0.64], [-0.030 * S, L.earLen * 0.32]
    ];
    const earOuterGeo = makeBeveledExtrude(earOuterPts, 0.018 * S, 0.005 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 });
    const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.008 * S, 0.003 * S, { cornerRadius: 0.005 * S, bevelSegments: 2 });
    const tragusGeo = makeTaperedTube([[0, 0, 0], [0, 0.042 * S, 0.008 * S], [0, 0.068 * S, 0.004 * S]], [0.010 * S, 0.007 * S, 0.003 * S], 6, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalCreatureHeadPoint(headSpec, 0.28, sgn * 44, -0.016 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, earBase, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-18, 18] }
        }));
        const earOffset = makeBoneOffset(earPivot, `ear_${side}_offset`, [-0.14, sgn * 0.32, sgn * -0.28], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`bat_ear_outer_${side}`, earOuterGeo, matFur);
        earOffset.add(earOuter);
        const earInner = makeMesh(`bat_ear_inner_${side}`, earInnerGeo, matSkin);
        earInner.position.set(0, 0, 0.009 * S);
        earOffset.add(earInner);
        const tragus = makeMesh(`bat_ear_tragus_${side}`, tragusGeo, matSkin);
        tragus.position.set(sgn * -0.010 * S, 0.012 * S, 0.014 * S);
        earOffset.add(tragus);

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 14);
            const earRing = makeMesh('bat_ear_ring_l', ringGeo, matMetal);
            earRing.position.set(0.044 * S, L.earLen * 0.44, 0.004 * S);
            earRing.rotation.set(0.2, Math.PI * 0.48, 0.15);
            earOffset.add(earRing);
            ringGeo.dispose();
        }
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();
    tragusGeo.dispose();

    if (crestStyle === 'royal_collar') {
        const collarPts = [
            [-0.08 * S, 0], [0.08 * S, 0], [0.13 * S, 0.12 * S],
            [0.09 * S, 0.22 * S], [0, 0.18 * S], [-0.09 * S, 0.22 * S], [-0.13 * S, 0.12 * S]
        ];
        const collarGeo = makeBeveledExtrude(collarPts, 0.016 * S, 0.004 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 });
        const collarBack = makeMesh('bat_gothic_collar_back', collarGeo, matMembrane);
        const neckBackPt = torsoSpec.evalSurfaceAt(L.halfL * 0.72, 0, -0.008 * S);
        collarBack.position.set(neckBackPt[0], neckBackPt[1] - 0.01 * S, neckBackPt[2] - 0.02 * S);
        collarBack.rotation.x = -0.52;
        bodyOffset.add(collarBack);
        collarGeo.dispose();

        const claspPt = torsoSpec.evalSurfaceAt(L.halfL * 0.74, Math.PI, 0.004 * S);
        const claspGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0));
        const clasp = makeMesh('bat_collar_clasp', claspGeo, matMetal);
        clasp.position.set(claspPt[0] + 0.012 * S, claspPt[1], claspPt[2]);
        clasp.scale.set(1.1, 1.3, 0.55);
        bodyOffset.add(clasp);
        claspGeo.dispose();

        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
        const gem = makeMesh('bat_collar_gem', gemGeo, matGlow, false);
        gem.position.set(claspPt[0] + 0.012 * S, claspPt[1] - 0.004 * S, claspPt[2] + 0.014 * S);
        gem.scale.set(0.95, 1.25, 0.6);
        bodyOffset.add(gem);
        gemGeo.dispose();
    } else if (crestStyle === 'horned_fiend') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hornStart = evalCreatureHeadPoint(headSpec, 0.44, sgn * 28, -0.012 * S);
            const hornGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.045 * S, 0.055 * S, -0.035 * S], [sgn * 0.085 * S, 0.115 * S, -0.095 * S], [sgn * 0.072 * S, 0.155 * S, -0.135 * S]],
                [0.022 * S, 0.016 * S, 0.010 * S, 0.003 * S], 10, 8
            );
            const horn = makeMesh(`bat_brow_horn_${side}`, hornGeo, matBone);
            horn.position.set(hornStart[0], hornStart[1], hornStart[2]);
            bodyOffset.add(horn);
            headPivot.add(horn);
            hornGeo.dispose();
        }
        const spikeZ = [L.halfL * 0.58, L.halfL * 0.30, 0];
        for (let i = 0; i < spikeZ.length; i++) {
            const spPt = torsoSpec.evalSurfaceAt(spikeZ[i], 0, -0.010 * S);
            const spGeo = makeTaperedTube([[0, 0, 0], [0, 0.055 * S * (1 - i * 0.15), -0.032 * S]], [0.016 * S, 0.004 * S], 6, 6);
            const sp = makeMesh(`bat_spine_spike_${i}`, spGeo, matBone);
            sp.position.set(spPt[0], spPt[1], spPt[2]);
            bodyOffset.add(sp);
            spGeo.dispose();
        }
    } else {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekPt = evalCreatureHeadPoint(headSpec, 0.46, sgn * 92, -0.008 * S);
            const cheekGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.045 * S, -0.010 * S, -0.042 * S], [sgn * 0.070 * S, -0.016 * S, -0.088 * S]], [0.018 * S, 0.012 * S, 0.004 * S], 6, 6);
            const cheek = makeMesh(`bat_cheek_tuft_${side}`, cheekGeo, matFur);
            cheek.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
            headPivot.add(cheek);
            cheekGeo.dispose();
        }
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * L.chestRx * 0.78, L.chestRy * 0.32, L.halfL * 0.34],
            flankAnchorInHub: [sgn * L.chestRx * 0.62, -L.chestRy * 0.18, -L.halfL * 0.62],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: 0.08
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        const capGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.95, scaleZ: 1.2 });
        chain.shoulderHost.add(makeMesh(`bat_shoulder_cap_${side}`, capGeo, matFur));
        capGeo.dispose();

        makeStrutBetween(`bat_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.028 * S, 0.022 * S], matBone, {
            embed: 0.014 * S, radialSeg: 8, parent: chain.shoulderHost
        });

        const elbowGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.06 });
        chain.elbowHost.add(makeMesh(`bat_elbow_joint_${side}`, elbowGeo, matBone));
        elbowGeo.dispose();

        makeStrutBetween(`bat_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.022 * S, 0.016 * S], matBone, {
            embed: 0.012 * S, radialSeg: 8, parent: chain.elbowHost
        });

        makeStrutBetween(`bat_manus_lead_${side}`, [0, 0, 0], chain.manusEndLocal, [0.016 * S, 0.007 * S], matBone, {
            embed: 0.010 * S, radialSeg: 7, parent: chain.wristHost
        });

        const thumbGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.018 * S, 0.032 * S, 0.044 * S], [sgn * 0.010 * S, 0.020 * S, 0.082 * S]],
            [0.014 * S, 0.010 * S, 0.003 * S], 8, 6
        );
        chain.wristHost.add(makeMesh(`bat_thumb_claw_${side}`, thumbGeo, matBone));
        thumbGeo.dispose();

        let sparIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            makeStrutBetween(`bat_finger_spar_${side}_${sparIdx}`, spar.start, spar.end, [0.012 * S, 0.005 * S], matBone, {
                embedA: 0.010 * S, embedB: 0.004 * S, radialSeg: 6, parent: chain.wristHost
            });
            sparIdx++;
        }

        makeSkinnedWingMembrane(`bat_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            weightMode: 'span',
            parent: bodyOffset,
            segU: lodSeg(14, 10),
            segV: lodSeg(7, 5),
            scallopDepth: 0.22,
            camber: 0.06,
            expectedNormal: chain.wingPlaneNormal,
            curvesInRootBoneSpace: true,
            receiveShadow: false
        });
    }

    const talonGeo = makeTaperedTube([[0, 0, 0], [0, -0.022 * S, 0.012 * S], [0, -0.038 * S, 0.026 * S]], [0.006 * S, 0.0045 * S, 0.0018 * S], 6, 5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.62, sgn * (128 * Math.PI / 180), -0.014 * S);
        const legPivot = markNamedPart(mountPivotAtLocal(`hind_leg_${side}_pivot`, bodyOffset, hipPt, {
            role: 'hind_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-20, 20] }
        }));
        const legGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.022 * S, -0.055 * S, -0.065 * S], [sgn * 0.028 * S, -0.095 * S, -0.145 * S]],
            [0.026 * S, 0.018 * S, 0.011 * S], 8, 6
        );
        legPivot.add(makeMesh(`bat_hind_leg_${side}`, legGeo, matFur));
        legGeo.dispose();

        for (let t = -1; t <= 1; t++) {
            const talon = makeMesh(`bat_talon_${side}_${t + 1}`, talonGeo, matBone);
            talon.position.set(sgn * 0.028 * S + t * 0.010 * S, -0.095 * S, -0.145 * S);
            talon.rotation.set(0.55, t * 0.24, 0);
            legPivot.add(talon);
        }
    }
    talonGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matFur, {
        scale: S, style: 'terrestrial', name: 'bat_tail',
        length: L.tailLen, rMid: 0.022 * S, rTip: 0.009 * S, droopY: -0.035 * S,
        boneCount: 2, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-30, 30] } });
    }
    const tailWebPts = [
        [-0.095 * S, 0.015 * S], [0.095 * S, 0.015 * S], [0.055 * S, -0.08 * S],
        [0, -L.tailLen * 0.72], [-0.055 * S, -0.08 * S]
    ];
    const tailWebGeo = makeBeveledExtrude(tailWebPts, 0.008 * S, 0.002 * S, { cornerRadius: 0.006 * S, bevelSegments: 1 });
    const tailWeb = makeMesh('bat_tail_membrane', tailWebGeo, matMembrane);
    tailWeb.rotation.x = Math.PI * 0.5;
    tailWeb.position.set(0, 0, -0.01 * S);
    tailRes.bones[0].add(tailWeb);
    tailWebGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.62, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_bat_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowHost, { name: 'col_bat_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowHost, { name: 'col_bat_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}