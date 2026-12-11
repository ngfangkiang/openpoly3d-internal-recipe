// Asset: crow | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// 3-Stage Z-Fold Avian Wing Chain + Teardrop Keel Torso + Corvid Wedge Tail + Brass Messenger Asymmetry

export const meta = {
    id: 'crow',
    name: 'Stylized Wild Crow',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'wing_flap', 'perch_tuck'],
    sceneTags: ['bird', 'crow', 'raven', 'avian', 'flyer', 'animal_wild', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crow', options: ['obsidian_crow', 'hooded_slate', 'albino_spirit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        wingFold: { type: 'number', group: 'proportion', default: 0.08, min: 0.0, max: 0.85, step: 0.05 },
        headCrestStyle: { type: 'select', group: 'structure', default: 'ruff_tuft', options: ['sleek', 'ruff_tuft', 'messenger_band'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Crow', values: { colorway: 'obsidian_crow', accentColor: '', wingSpan: 1.0, wingFold: 0.08, headCrestStyle: 'ruff_tuft', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Hooded Glider', values: { colorway: 'hooded_slate', accentColor: '', wingSpan: 0.82, wingFold: 0.65, headCrestStyle: 'sleek', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Raven Courier', values: { colorway: 'obsidian_crow', accentColor: '', wingSpan: 1.24, wingFold: 0.0, headCrestStyle: 'messenger_band', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Omen', values: { colorway: 'obsidian_crow', accentColor: '#00E5FF', wingSpan: 1.05, wingFold: 0.12, headCrestStyle: 'ruff_tuft', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Albino Spirit Messenger', values: { colorway: 'albino_spirit', accentColor: '#FF9E2C', wingSpan: 1.12, wingFold: 0.35, headCrestStyle: 'messenger_band', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wild_owl', 'wild_fox', 'wild_deer', 'wild_eagle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        evalCreatureHeadPoint, buildCreatureTail, makeBackMountWingChain, buildAvianWingPlumage,
        makeFeatherGeo, makeSculptedPawOrHoof, makeTaperedTube, makeCurvedPatch, makeLatheProfile,
        makeRoundedBox, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crow', 'hooded_slate', 'albino_spirit'], 'obsidian_crow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.80, 1.25, 1.0);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.08);
    const headCrestStyle = pick(options.headCrestStyle, ['sleek', 'ruff_tuft', 'messenger_band'], 'ruff_tuft');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, headCrestStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_crow: { plumage: '#242936', covert: '#1B2230', tip: '#2E3B52', beak: '#343942', talon: '#3E424B', hardware: '#D4A24C', scroll: '#FFF6E5', glow: '#FF9E2C' },
        hooded_slate: { plumage: '#6B7584', covert: '#262B34', tip: '#1D222B', beak: '#2E333B', talon: '#3A3F47', hardware: '#B8C4D0', scroll: '#F2E5C6', glow: '#FF9E2C' },
        albino_spirit: { plumage: '#E8EDF2', covert: '#CBD6E2', tip: '#9DB3C9', beak: '#C8A878', talon: '#B5946B', hardware: '#D4A24C', scroll: '#FFF6E5', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: 0.44 * S,
        halfL: 0.22 * S,
        chestRx: 0.115 * S,
        chestRy: 0.125 * S,
        neckH: 0.105 * S,
        neckFwd: 0.075 * S,
        headLen: 0.195 * S,
        craniumW: 0.118 * S,
        craniumH: 0.108 * S,
        snoutW: 0.056 * S,
        snoutH: 0.048 * S,
        humerusLen: 0.165 * wingSpan * S,
        radiusLen: 0.195 * wingSpan * S,
        manusLen: 0.175 * wingSpan * S,
        tailLen: 0.28 * S,
        drumstickLen: 0.085 * S,
        tarsusLen: 0.095 * S,
        rBand: 0.013 * S,
        rScroll: 0.011 * S
    });

    const matPlumage = makeMat('mat_crow_plumage', 'primary_surface', {
        color: pal.plumage, roughness: 0.48, metalness: 0.08, microKind: 'cloth_fold', aoMode: 'cool'
    });
    const matCovert = makeMat('mat_crow_covert', 'secondary_trim', {
        color: pal.covert, roughness: 0.38, metalness: 0.14, microKind: 'cloth_fold'
    });
    const matTip = makeMat('mat_crow_tip', 'cloth_accent', {
        color: pal.tip, roughness: 0.42, metalness: 0.10
    });
    const matBeak = makeMat('mat_crow_beak', 'organic_skin', {
        color: pal.beak, roughness: 0.28, metalness: 0.16, microKind: 'horn_bone'
    });
    const matTalon = makeMat('mat_crow_talon', 'wood_natural', {
        color: pal.talon, roughness: 0.72, metalness: 0.04, microKind: 'scales'
    });
    const matHardware = makeMat('mat_crow_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matScroll = makeMat('mat_crow_scroll', 'cloth_accent', {
        color: pal.scroll, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_crow_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crow_plumage) matByName.mat_crow_plumage.color.set(p.plumage);
        if (matByName.mat_crow_covert) matByName.mat_crow_covert.color.set(p.covert);
        if (matByName.mat_crow_tip) matByName.mat_crow_tip.color.set(p.tip);
        if (matByName.mat_crow_beak) matByName.mat_crow_beak.color.set(p.beak);
        if (matByName.mat_crow_talon) matByName.mat_crow_talon.color.set(p.talon);
        if (matByName.mat_crow_hardware) matByName.mat_crow_hardware.color.set(p.hardware);
        if (matByName.mat_crow_scroll) matByName.mat_crow_scroll.color.set(p.scroll);
        if (matByName.mat_crow_glow) {
            matByName.mat_crow_glow.color.set(g);
            setDayEmissive(matByName.mat_crow_glow, g, 0.20);
            setNightEmissive(matByName.mat_crow_glow, g, 1.55);
        }
    });

    // Root body pivot & avian nose-up flight pitch offset (wings parent onto bodyOffset so they pitch together)
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-35, 35] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.74, 0.52, 0.02 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.18
    });
    const torsoMesh = markNamedPart(makeMesh('crow_torso', torsoSpec.makeTorsoGeo(), matPlumage));
    bodyOffset.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0.02 * S);
    const breastGeo = makeCurvedPatch(sMid.rx * 1.18, L.bodyLen * 0.54, 0.008 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.86 });
    const breastMesh = makeMesh('crow_breast_plumage', breastGeo, matCovert);
    breastMesh.rotation.x = Math.PI * 0.5;
    breastMesh.position.set(0, sMid.botY + 0.004 * S, 0.02 * S);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    // Back-3/4 and top-down dorsal mantle feathers
    for (let i = 0; i < 4; i++) {
        const u = i / 3;
        const zPos = L.halfL * (0.42 - u * 0.78);
        const topPt = torsoSpec.evalSurfaceAt(zPos, 0, -0.004 * S);
        const fGeo = makeFeatherGeo((0.12 - u * 0.015) * S, (0.044 - u * 0.004) * S, 0.007 * S, {
            droop: 0.016 * S, tipSharpness: 0.55, style: 'avian_organic'
        });
        const mantle = makeMesh(`crow_mantle_${i + 1}`, fGeo, i % 2 === 0 ? matCovert : matTip);
        mantle.position.set(topPt[0], topPt[1], topPt[2]);
        mantle.rotation.set(0.14, Math.PI + (rand() - 0.5) * 0.08, 0);
        bodyOffset.add(mantle);
        fGeo.dispose();
    }

    // Skinned avian neck
    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matPlumage, {
        scale: S, zNeck: L.halfL * 0.80, neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56, rMid: L.chestRy * 0.44, rTip: L.craniumW * 0.42,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3, name: 'crow_neck'
    });
    markNamedPart(neckRes.neckPivot);
    for (const b of neckRes.bones) {
        registerJoint(b, { role: 'neck_flex', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 22], y: [-28, 28] } });
    }

    // Ventral throat hackles (corvid ruff)
    const ruffCount = headCrestStyle === 'sleek' ? 2 : 4;
    for (let i = 0; i < ruffCount; i++) {
        const u = 0.25 + (i / Math.max(1, ruffCount - 1)) * 0.52;
        const surf = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.004 * S);
        const rGeo = makeFeatherGeo((0.068 + (1 - u) * 0.025) * S, 0.032 * S, 0.006 * S, {
            droop: 0.012 * S, tipSharpness: 0.72, style: 'avian_organic'
        });
        const ruff = makeMesh(`crow_throat_ruff_${i + 1}`, rGeo, matCovert);
        ruff.position.set(surf.localPos[0], surf.localPos[1], surf.localPos[2]);
        ruff.rotation.set(surf.rotX + 0.55, Math.PI, 0);
        surf.bone.add(ruff);
        rGeo.dispose();
    }

    // Head & corvid beak
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 28], y: [-50, 50], z: [-22, 22] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.snoutW, snoutH: L.snoutH, snoutDrop: 0.022 * S
    };
    const headMesh = markNamedPart(makeMesh('crow_head', makeCreatureHeadLoft(headSpec), matCovert));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCovert, trim: matBeak, horn: matBeak, trimDark: matPlumage
    }, {
        archetypeRole: 'avian_raptor', irisColor: glowHex, pupilShape: 'round',
        hasArticulatedJaw: true, jawOpenRatio: 0.06
    });

    // Sculpted corvid upper culmen ridge & rictal nasal bristles
    const culmenBase = evalCreatureHeadPoint(headSpec, 0.54, 0, -0.006 * S);
    const culmenTip = evalCreatureHeadPoint(headSpec, 0.96, 0, -0.002 * S);
    const culmenGeo = makeTaperedTube([
        culmenBase,
        [0, culmenBase[1] * 0.65 + 0.006 * S, (culmenBase[2] + culmenTip[2]) * 0.54],
        [0, culmenTip[1] - 0.008 * S, culmenTip[2] + 0.018 * S]
    ], [0.016 * S, 0.012 * S, 0.004 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    headPivot.add(makeMesh('crow_beak_culmen', culmenGeo, matBeak));
    culmenGeo.dispose();

    for (const sgn of [-1, 1]) {
        const bristlePt = evalCreatureHeadPoint(headSpec, 0.56, sgn * 24, -0.003 * S);
        const bGeo = makeFeatherGeo(0.036 * S, 0.011 * S, 0.004 * S, {
            side: sgn > 0 ? 'l' : 'r', droop: 0.004 * S, tipSharpness: 0.85, style: 'avian_organic'
        });
        const bristle = makeMesh(`crow_rictal_bristle_${sgn > 0 ? 'l' : 'r'}`, bGeo, matPlumage);
        bristle.position.set(bristlePt[0], bristlePt[1], bristlePt[2]);
        bristle.rotation.set(0.18, sgn * 0.14, 0);
        headPivot.add(bristle);
        bGeo.dispose();
    }

    // Structural knob: headCrestStyle ('sleek' | 'ruff_tuft' | 'messenger_band')
    if (headCrestStyle === 'ruff_tuft') {
        for (let i = 0; i < 3; i++) {
            const offsetX = (i - 1) * 0.014 * S;
            const cPt = evalCreatureHeadPoint(headSpec, 0.24 + i * 0.05, (i - 1) * 14, -0.005 * S);
            const cGeo = makeFeatherGeo((0.072 - Math.abs(i - 1) * 0.014) * S, 0.018 * S, 0.005 * S, {
                droop: 0.014 * S, tipSharpness: 0.8, style: 'avian_organic'
            });
            const crest = makeMesh(`crow_crown_tuft_${i + 1}`, cGeo, i === 1 ? matTip : matCovert);
            crest.position.set(cPt[0] + offsetX * 0.3, cPt[1], cPt[2]);
            crest.rotation.set(-0.34 - i * 0.05, Math.PI + (i - 1) * 0.14, 0);
            headPivot.add(crest);
            cGeo.dispose();
        }
    } else if (headCrestStyle === 'messenger_band') {
        const browPt = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.002 * S);
        const bandGeo = makeTaperedTube([
            [-L.craniumW * 0.48, browPt[1] - 0.012 * S, browPt[2] - 0.022 * S],
            [0, browPt[1] + 0.003 * S, browPt[2] + 0.006 * S],
            [L.craniumW * 0.48, browPt[1] - 0.012 * S, browPt[2] - 0.022 * S]
        ], [0.006 * S, 0.008 * S, 0.006 * S], 10, 6, { profile: 'strap', normalHint: [0, 1, 0] });
        headPivot.add(makeMesh('crow_messenger_browband', bandGeo, matHardware));
        bandGeo.dispose();

        // Asymmetric brass rune medallion on left temple (+X)
        const gemPt = evalCreatureHeadPoint(headSpec, 0.38, 48, 0.004 * S);
        const bezelGeo = makeRoundedBox(0.010 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2);
        const bezel = makeMesh('crow_temple_bezel_l', bezelGeo, matHardware);
        bezel.position.set(gemPt[0], gemPt[1], gemPt[2]);
        bezel.rotation.set(0, 0.42, 0);
        headPivot.add(bezel);
        bezelGeo.dispose();

        const runeGeo = makeRoundedBox(0.008 * S, 0.013 * S, 0.013 * S, 0.003 * S, 2);
        const rune = makeMesh('crow_temple_rune_l', runeGeo, matGlow, false);
        rune.position.set(gemPt[0] + 0.003 * S, gemPt[1], gemPt[2] + 0.002 * S);
        rune.rotation.set(0, 0.42, 0);
        headPivot.add(rune);
        runeGeo.dispose();
    }

    // 3-Stage Z-Fold Avian Wings (left = +X, right = -X in creature_body space)
    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapulaPos = [sgn * L.chestRx * 0.78, L.chestRy * 0.34, L.halfL * 0.24];
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);
        buildAvianWingPlumage(chain, {
            primary: matPlumage, covert: matCovert, tip: matTip, frame: matCovert
        }, {
            scale: S, style: 'avian_organic',
            scapularCount: 4, secondaryCount: 7, primaryCount: 8, chordScale: 1.05
        });
        wingChains[side] = chain;
    }

    // Skinned tail root + corvid wedge-shaped rectrices fan
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matCovert, {
        scale: S, style: 'terrestrial', name: 'crow_tail_root',
        length: L.tailLen * 0.42, rMid: 0.036 * S, rTip: 0.020 * S,
        boneCount: 2, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_pitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 28], y: [-24, 24] } });
    }

    const tailFanCount = 7;
    for (let i = 0; i < tailFanCount; i++) {
        const frac = (i / (tailFanCount - 1)) * 2 - 1;
        const fanYaw = frac * 0.44;
        const wedgeLen = L.tailLen * (0.96 - Math.abs(frac) * 0.20);
        const fGeo = makeFeatherGeo(wedgeLen, 0.044 * S, 0.006 * S, {
            side: frac >= 0 ? 'l' : 'r', droop: 0.012 * S, tipSharpness: 0.50, style: 'avian_organic'
        });
        const rectrix = makeMesh(`crow_tail_feather_${i + 1}`, fGeo, Math.abs(frac) > 0.6 ? matTip : matPlumage);
        rectrix.position.set(frac * 0.012 * S, -Math.abs(frac) * 0.004 * S, 0.028 * S);
        rectrix.rotation.set(0.06, Math.PI + fanYaw, -frac * 0.06);
        tailRes.tipBone.add(rectrix);
        fGeo.dispose();
    }

    // Tucked flight legs, talons & asymmetric ornithology band / messenger scroll on left leg
    const drumstickGeo = makeLatheProfile([
        [0, 0.015 * S], [0.032 * S, 0.008 * S], [0.026 * S, -L.drumstickLen * 0.55],
        [0.014 * S, -L.drumstickLen], [0, -L.drumstickLen - 0.004 * S]
    ], 10);
    const tarsusGeo = makeTaperedTube([
        [0, 0.012 * S, 0], [0, -L.tarsusLen * 0.5, -0.008 * S], [0, -L.tarsusLen, 0.004 * S]
    ], [0.011 * S, 0.009 * S, 0.010 * S], 6, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.26, sgn * (135 * Math.PI / 180), -0.018 * S);
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, hipPt, {
            role: 'flight_tuck_leg', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-18, 18] }
        }));
        const legOffset = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [0.64, 0, sgn * 0.08], pos: [0, 0, 0] });
        legOffset.add(makeMesh(`crow_drumstick_${side}`, drumstickGeo, matCovert));

        const tarsusMesh = makeMesh(`crow_tarsus_${side}`, tarsusGeo, matTalon);
        tarsusMesh.position.set(0, -L.drumstickLen + 0.008 * S, 0);
        legOffset.add(tarsusMesh);

        const talon = makeSculptedPawOrHoof(`crow_talon_${side}`, 'reptile_talon', {
            primary: matTalon, claw: matBeak
        }, { scale: S * 0.46 });
        talon.position.set(0, -L.drumstickLen - L.tarsusLen + 0.014 * S, 0.006 * S);
        talon.rotation.set(0.32, 0, 0);
        legOffset.add(talon);

        // Hero asymmetry on left tarsus (+X)
        if (side === 'l') {
            const bandGeo = makeLatheProfile([
                [0, 0.010 * S], [L.rBand, 0.010 * S], [L.rBand, -0.010 * S], [0, -0.010 * S]
            ], 10);
            const band = makeMesh('crow_leg_band_l', bandGeo, matHardware);
            band.position.set(0, -L.drumstickLen - L.tarsusLen * 0.46, -0.005 * S);
            legOffset.add(band);
            bandGeo.dispose();

            if (headCrestStyle === 'messenger_band') {
                const scrollGeo = makeLatheProfile([
                    [0, 0.028 * S], [L.rScroll, 0.028 * S], [L.rScroll, -0.028 * S], [0, -0.028 * S]
                ], 10);
                const scroll = makeMesh('crow_messenger_scroll_l', scrollGeo, matScroll);
                scroll.position.set(L.rBand + L.rScroll * 0.55, -L.drumstickLen - L.tarsusLen * 0.46, -0.005 * S);
                scroll.rotation.set(0.18, 0, 0.14);
                legOffset.add(scroll);
                scrollGeo.dispose();

                const claspGeo = makeRoundedBox(0.010 * S, 0.010 * S, 0.012 * S, 0.002 * S, 2);
                const clasp = makeMesh('crow_scroll_clasp_l', claspGeo, matHardware);
                clasp.position.set(L.rBand + L.rScroll * 0.42, -L.drumstickLen - L.tarsusLen * 0.46, 0.005 * S);
                legOffset.add(clasp);
                claspGeo.dispose();
            }
        }
    }
    drumstickGeo.dispose();
    tarsusGeo.dispose();

    // Standard blind-plug sockets
    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.14], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.015 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath', 'pickup'] });
    addSocket('back_mount', bodyOffset, [0, L.chestRy * 0.86, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Analytical colliders (body capsule + wing OBB boxes)
    addAutoCollider(bodyOffset, { name: 'col_crow_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_crow_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_crow_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    const fullWingSpan = (L.chestRx * 0.78 + L.humerusLen + L.radiusLen + L.manusLen) * 2;
    const foldedWidth = (L.chestRx + L.humerusLen * (1 - wingFold * 0.58)) * 2;

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(fullWingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number(foldedWidth.toFixed(4))
        }
    });
}