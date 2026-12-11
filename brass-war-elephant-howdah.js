// Asset: brass_war_elephant_howdah | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Brass-Armored War-Elephant with Howdah Saddle (quadruped_creature · vinyl_chibi · hybrid skinning)
export const meta = {
    id: 'brass_war_elephant_howdah',
    name: 'Brass-Armored War-Elephant with Howdah Saddle',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'elephant', 'war_elephant', 'howdah', 'brass', 'armored', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_brass', options: ['imperial_brass', 'crimson_maharaja', 'obsidian_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.05, min: 1.82, max: 2.32, step: 0.06 },
        tuskScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.72, max: 1.32, step: 0.08 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Brass Howdah', values: { colorway: 'imperial_brass', accentColor: '', bodyLength: 2.05, tuskScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Unarmored Bull', values: { colorway: 'imperial_brass', accentColor: '', bodyLength: 1.82, tuskScale: 0.72, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Maharaja Siege Titan', values: { colorway: 'crimson_maharaja', accentColor: '', bodyLength: 2.32, tuskScale: 1.32, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Obsidian Night March', values: { colorway: 'obsidian_siege', accentColor: '#FF9E2C', bodyLength: 2.08, tuskScale: 1.08, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Deck Scout', values: { colorway: 'crimson_maharaja', accentColor: '#00E5FF', bodyLength: 1.96, tuskScale: 1.16, armorTier: 1, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['mahout_rider_character', 'brass_war_horn', 'imperial_siege_tent', 'ornate_ammo_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedSaddlePad,
        buildSaddleBedroll, makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSmoothBlob, makeFlaredRoof, blendSeamNormals,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_brass', 'crimson_maharaja', 'obsidian_siege'], 'imperial_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.82, 2.32, 2.05);
    const tuskScale = clamp(options.tuskScale, 0.72, 1.32, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tuskScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        imperial_brass: {
            hide: '#62666E', hideLight: '#82868D', hideDark: '#43474F',
            brass: '#D4A24C', iron: '#3A414A', wood: '#7D512D', leather: '#5A3A22',
            cloth: '#A82E3B', clothTrim: '#E2C285', ivory: '#F2EAD8', glow: '#FF9E2C'
        },
        crimson_maharaja: {
            hide: '#6D6560', hideLight: '#8D847E', hideDark: '#4D4642',
            brass: '#E0B24C', iron: '#443B3A', wood: '#6E3B26', leather: '#5C3420',
            cloth: '#C93B4B', clothTrim: '#F5D68B', ivory: '#F6EFE0', glow: '#FF9E2C'
        },
        obsidian_siege: {
            hide: '#494E58', hideLight: '#686E7A', hideDark: '#30343C',
            brass: '#B89456', iron: '#2B3038', wood: '#523B2B', leather: '#3B2820',
            cloth: '#2F4D7A', clothTrim: '#C9A258', ivory: '#E8DFCC', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.56 * S,
        chestRy: 0.62 * S,
        hipY: 1.18 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.04 * S,
        neckH: 0.24 * S,
        neckFwd: 0.26 * S,
        headLen: 0.72 * S,
        craniumW: 0.52 * S,
        craniumH: 0.56 * S,
        howdahW: 0.96 * S,
        howdahD: 1.08 * S,
        howdahWallH: 0.38 * S,
        canopyH: 0.68 * S,
        tuskScale,
        armorTier
    });

    const matHide = makeMat('mat_ele_hide', 'organic_skin', { color: pal.hide, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matHideLight = makeMat('mat_ele_hide_light', 'organic_skin', { color: pal.hideLight, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm' });
    const matHideDark = makeMat('mat_ele_hide_dark', 'organic_skin', { color: pal.hideDark, roughness: 0.76, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matIvory = makeMat('mat_ele_ivory', 'secondary_trim', { color: pal.ivory, roughness: 0.42, metalness: 0.03, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_ele_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal' });
    const matIron = makeMat('mat_ele_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal' });
    const matWood = makeMat('mat_ele_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_ele_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_ele_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matClothTrim = makeMat('mat_ele_cloth_trim', 'cloth_accent', { color: pal.clothTrim, roughness: 0.66, metalness: 0.08, microKind: 'cloth' });
    const matGlow = makeMat('mat_ele_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matShieldDecal = makeCanvasDecal('decal_howdah_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.cloth, primaryColor: pal.brass, accentColor: pal.clothTrim, transparentBg: false
        });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ele_hide) matByName.mat_ele_hide.color.set(p.hide);
        if (matByName.mat_ele_hide_light) matByName.mat_ele_hide_light.color.set(p.hideLight);
        if (matByName.mat_ele_hide_dark) matByName.mat_ele_hide_dark.color.set(p.hideDark);
        if (matByName.mat_ele_brass) matByName.mat_ele_brass.color.set(p.brass);
        if (matByName.mat_ele_iron) matByName.mat_ele_iron.color.set(p.iron);
        if (matByName.mat_ele_wood) matByName.mat_ele_wood.color.set(p.wood);
        if (matByName.mat_ele_leather) matByName.mat_ele_leather.color.set(p.leather);
        if (matByName.mat_ele_cloth) matByName.mat_ele_cloth.color.set(p.cloth);
        if (matByName.mat_ele_cloth_trim) matByName.mat_ele_cloth_trim.color.set(p.clothTrim);
        if (matByName.mat_ele_glow) {
            matByName.mat_ele_glow.color.set(g);
            setDayEmissive(matByName.mat_ele_glow, g, 0.18);
            setNightEmissive(matByName.mat_ele_glow, g, 1.45);
        }
    });

    // ---- 1. Root Body & Anatomical Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-14, 14], y: [-24, 24], z: [-10, 10] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 0.88, 0.08 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.06, sternalKeel: 0.10, bellyFlat: 0.14,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.06, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('elephant_torso', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(16, 10) }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Lighter ventral countershading patch
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.15, L.len * 0.62, 0.018 * S, 1.35 / S, 0.18 / S, { segX: 6, segY: 3, oval: 0.72 });
    const bellyMesh = makeMesh('elephant_belly_patch', bellyGeo, matHideLight);
    bellyMesh.position.set(0, sMid.botY + 0.022 * S, L.saddleZ);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyMesh);

    // Sculpted static scapula & haunch muscle masses blended smoothly into torso
    for (const [tag, zPos, sl, rScale] of [['shoulder', L.frontZ, sFront, 0.34], ['haunch', L.rearZ, sRear, 0.32]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mGeo = makeSmoothBlob(rScale * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.12, seed: sgn > 0 ? 11 : 17 });
            const mMesh = makeMesh(`elephant_${tag}_${side}`, mGeo, matHide);
            mMesh.position.set(sgn * (sl.rx * 0.76), sl.cy - sl.ry * 0.10, zPos);
            bodyPivot.add(mMesh);
            mMesh.updateMatrixWorld(true);
            torsoMesh.updateMatrixWorld(true);
            blendSeamNormals(mMesh, mMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.10 * S);
        }
    }

    // ---- 2. Neck, Head, Cranial Domes, Ears, Skinned Trunk & Tusks ----
    const headSpec = {
        headProfile: 'default',
        headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.30 * S, snoutH: 0.32 * S, snoutDrop: 0.06 * S,
        browRidge: 0.055 * S, cheekboneFlare: 0.045 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'elephant_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.34 * S, rMid: 0.30 * S, rTip: 0.26 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3,
        limitsDeg: { x: [-18, 22], y: [-26, 26], z: [-12, 12] }
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 26], y: [-35, 35], z: [-15, 15] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('elephant_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matHide, trim: matHideDark, horn: matIvory }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', pupilShape: 'round',
        irisColor: '#5A3A1E', hasArticulatedJaw: false, skipNose: true
    });

    // Twin iconic elephant forehead domes
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const domePt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 26, -0.025 * S);
        const domeGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.92, scaleY: 1.04, scaleZ: 1.0, seed: sgn > 0 ? 31 : 37 });
        const dome = makeMesh(`elephant_dome_${side}`, domeGeo, matHide);
        dome.position.set(...domePt);
        headOffset.add(dome);
    }

    // Articulated fan ears
    const earShapePts = [
        [0, -0.26 * S], [0.16 * S, -0.34 * S], [0.36 * S, -0.22 * S],
        [0.44 * S, 0.04 * S], [0.38 * S, 0.26 * S], [0.14 * S, 0.30 * S], [0, 0.20 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.16, sgn * 88, -0.025 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-28, 36], z: [-14, 14] }
        }));
        const earRest = makeBoneOffset(earPivot, `ear_${side}_rest`, [0.06, -sgn * 0.42, -sgn * 0.08], [0, 0, 0], { isPreview: false });
        const ptsSide = sgn > 0 ? earShapePts : earShapePts.map(([x, y]) => [-x, y]).reverse();
        const earGeo = makeBeveledExtrude(ptsSide, 0.036 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.05 * S, cornerSegments: 3 });
        const earMesh = makeMesh(`elephant_ear_${side}`, earGeo, matHide);
        earMesh.position.set(0, 0, -0.018 * S);
        earRest.add(earMesh);

        const innerPts = ptsSide.map(([x, y]) => [x * 0.78, y * 0.78]);
        const innerGeo = makeBeveledExtrude(innerPts, 0.016 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.04 * S, cornerSegments: 2 });
        const innerMesh = makeMesh(`elephant_ear_inner_${side}`, innerGeo, matHideLight);
        innerMesh.position.set(sgn * 0.02 * S, 0, 0.014 * S);
        earRest.add(innerMesh);

        if (armorTier >= 2) {
            const guardGeo = makeTaperedTube([
                [sgn * 0.04 * S, 0.24 * S, 0.004 * S],
                [sgn * 0.28 * S, 0.25 * S, 0.004 * S],
                [sgn * 0.42 * S, 0.04 * S, 0.004 * S],
                [sgn * 0.34 * S, -0.22 * S, 0.004 * S]
            ], [0.020 * S, 0.024 * S, 0.022 * S, 0.016 * S], 10, 6);
            earRest.add(makeMesh(`ear_brass_rim_${side}`, guardGeo, matBrass));
        }
    }

    // Skinned prehensile trunk
    const trunkAnchor = evalCreatureHeadPoint(headSpec, 0.74, 0, -0.05 * S);
    const trunkPivot = markNamedPart(makeBonePivot('trunk_pivot', headOffset, trunkAnchor, {
        role: 'trunk_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-40, 45], y: [-35, 35] }
    }));
    const trunkPts = [
        [0, 0.02 * S, -0.04 * S],
        [0, -0.18 * S, 0.16 * S],
        [0, -0.48 * S, 0.24 * S],
        [0, -0.78 * S, 0.20 * S],
        [0, -0.96 * S, 0.34 * S]
    ];
    const trunkRadii = [0.155 * S, 0.125 * S, 0.095 * S, 0.068 * S, 0.048 * S];
    const trunkRig = makeSkinnedTube('elephant_trunk', trunkPts, trunkRadii, matHide, {
        boneCount: 4, bonePrefix: 'trunk', parent: trunkPivot,
        tubularSeg: lodSeg(18, 12), radialSeg: lodSeg(10, 8)
    });
    for (const b of trunkRig.bones) {
        registerJoint(b, { role: 'trunk_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 32], y: [-24, 24] } });
    }
    const trunkLip = makeMesh('elephant_trunk_tip', makeRoundedBox(0.088 * S, 0.064 * S, 0.082 * S, 0.022 * S, 1, 2.3), matHideLight);
    trunkLip.position.set(0, -0.012 * S, 0.02 * S);
    trunkRig.tipBone.add(trunkLip);

    if (armorTier >= 2) {
        for (const [idx, rBand] of [[1, 0.118 * S], [2, 0.086 * S]]) {
            const bandGeo = makeLatheProfile([
                [rBand, -0.028 * S], [rBand + 0.016 * S, -0.018 * S],
                [rBand + 0.016 * S, 0.018 * S], [rBand, 0.028 * S]
            ], 12);
            const band = makeMesh(`trunk_brass_band_${idx}`, bandGeo, matBrass);
            trunkRig.bones[idx].add(band);
        }
    }

    // Curved Ivory Tusks + Brass Bands & Tier-3 Tusk Blades
    const rTusk = 0.056 * S * (0.85 + 0.15 * tuskScale);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuskRoot = evalCreatureHeadPoint(headSpec, 0.58, sgn * 48, -0.03 * S);
        const tuskPts = [
            [tuskRoot[0], tuskRoot[1], tuskRoot[2] - 0.04 * S],
            [tuskRoot[0] + sgn * 0.08 * S * tuskScale, tuskRoot[1] - 0.14 * S * tuskScale, tuskRoot[2] + 0.24 * S * tuskScale],
            [tuskRoot[0] + sgn * 0.13 * S * tuskScale, tuskRoot[1] - 0.12 * S * tuskScale, tuskRoot[2] + 0.56 * S * tuskScale],
            [tuskRoot[0] + sgn * 0.11 * S * tuskScale, tuskRoot[1] + 0.08 * S * tuskScale, tuskRoot[2] + 0.80 * S * tuskScale]
        ];
        headOffset.add(markNamedPart(makeMesh(`elephant_tusk_${side}`, makeTaperedTube(tuskPts, [rTusk, rTusk * 0.84, rTusk * 0.56, 0.012 * S], 12, 8), matIvory)));

        if (armorTier >= 1) {
            for (const [bIdx, tPt, rRing] of [[0, tuskPts[1], rTusk * 0.88], [1, tuskPts[2], rTusk * 0.62]]) {
                const ringGeo = makeLatheProfile([
                    [rRing, -0.022 * S], [rRing + 0.014 * S, -0.014 * S],
                    [rRing + 0.014 * S, 0.014 * S], [rRing, 0.022 * S]
                ], 10);
                const ring = makeMesh(`tusk_ring_${side}_${bIdx}`, ringGeo, matBrass);
                ring.position.set(...tPt);
                ring.rotation.x = Math.PI * 0.42 - bIdx * 0.32;
                headOffset.add(ring);
            }
        }
        if (armorTier >= 3) {
            const tipPt = tuskPts[3];
            const bladeGeo = makeBeveledExtrude([
                [0, -0.018 * S], [0.24 * S * tuskScale, -0.008 * S],
                [0.28 * S * tuskScale, 0.028 * S], [0.06 * S * tuskScale, 0.032 * S]
            ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S });
            const blade = makeMesh(`tusk_war_blade_${side}`, bladeGeo, matIron);
            blade.position.set(tipPt[0], tipPt[1] - 0.04 * S, tipPt[2] - 0.08 * S);
            blade.rotation.x = -0.52;
            headOffset.add(blade);
        }
    }

    // Conformed Brass Chamfron & Brow Gem
    if (armorTier >= 1) {
        const chamfGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.12, tEnd: 0.72, clearance: 0.014 * S, thickness: 0.018 * S,
            spanAngleDeg: 74, crestHeight: 0.022 * S
        });
        headOffset.add(markNamedPart(makeMesh('elephant_chamfron', chamfGeo, matBrass)));
    }
    const browGemPt = evalCreatureHeadPoint(headSpec, 0.34, 0, (armorTier >= 1 ? 0.062 : 0.014) * S);
    const browBezel = makeMesh('elephant_brow_bezel', makeRoundedBox(0.072 * S, 0.082 * S, 0.030 * S, 0.016 * S, 1, 2.4), matBrass);
    browBezel.position.set(...browGemPt);
    browBezel.rotation.x = -0.45;
    headOffset.add(browBezel);
    const browGem = makeMesh('elephant_brow_gem', makeRoundedBox(0.044 * S, 0.052 * S, 0.024 * S, 0.012 * S, 1, 2.4), matGlow);
    browGem.position.set(browGemPt[0], browGemPt[1] + 0.006 * S, browGemPt[2] + 0.014 * S);
    browGem.rotation.x = -0.45;
    headOffset.add(browGem);

    // ---- 3. Four Columnar Elephant Legs (Sign-Law Compliant + Sculpted Feet & Greaves) ----
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    const footPadH = 0.11 * S;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 8 : -16;
        const lowerX = isFront ? -10 : 34;
        const ankleX = isFront ? 2 : -18;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - footPadH * 0.85) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.21 * S, rJoint: 0.165 * S, rEnd: 0.145 * S, chubbyFlare: 0.18,
                profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.66), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`, ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            // Sculpted broad elephant foot + 3 ivory toenails
            const footGrp = makeGroup(`foot_${prefix}${side}_group`);
            footGrp.position.set(...leg.footLocalPos);
            footGrp.rotation.set(...leg.footWorldFlatRot);
            const rFoot = 0.168 * S;
            const padGeo = makeLatheProfile([
                [0, 0], [rFoot, 0], [rFoot * 1.04, footPadH * 0.45],
                [rFoot * 0.92, footPadH], [0, footPadH]
            ], 12);
            const padMesh = makeMesh(`elephant_foot_${prefix}${side}`, padGeo, matHideDark);
            padMesh.position.y = -footPadH * 0.85;
            footGrp.add(padMesh);
            for (const nailAng of [-0.46, 0, 0.46]) {
                const nail = makeMesh(`toenail_${prefix}${side}_${Math.round(nailAng * 10)}`, makeRoundedBox(0.052 * S, 0.056 * S, 0.036 * S, 0.012 * S, 1, 2.3), matIvory);
                nail.position.set(Math.sin(nailAng) * rFoot * 0.92, -footPadH * 0.50, Math.cos(nailAng) * rFoot * 0.92);
                nail.rotation.y = nailAng;
                footGrp.add(nail);
            }
            leg.ankleBone.add(footGrp);

            // Tier-3 Conformed Brass Leg Greaves
            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
                    clearance: 0.016 * S, flareTop: 0.018 * S, flareBot: 0.014 * S, radialSeg: 12
                });
                leg.lowerAttachFrame.add(makeMesh(`leg_greave_${prefix}${side}`, greaveGeo, matBrass));
            }
        }
    }

    // ---- 4. Skinned Tail & Tuft ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'elephant_tail',
        length: 0.72 * S, droopY: -0.58 * S,
        rBase: 0.056 * S, rMid: 0.034 * S, rTip: 0.022 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTuft = makeMesh('elephant_tail_tuft', makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.5, scaleZ: 0.9 }), matHideDark);
    tailTuft.position.set(0, -0.03 * S, 0);
    tailRes.tipBone.add(tailTuft);

    // ---- 5. Caparison Blanket, Girth Straps, Barding & Hero Asymmetric Bedroll ----
    const caparisonGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.58 * S, L.saddleZ + 0.54 * S, {
        segZ: 10, segA: 14, spanAngleDeg: 148, thickness: 0.026 * S, clearance: 0.012 * S
    });
    bodyPivot.add(markNamedPart(makeMesh('elephant_caparison', caparisonGeo, matCloth)));

    // Heavy leather belly girth straps + brass cinch buckles
    for (const [gIdx, zGirth] of [[0, L.saddleZ - 0.34 * S], [1, L.saddleZ + 0.34 * S]]) {
        const gPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = -Math.PI + (i / 12) * Math.PI * 2;
            gPts.push(torsoSpec.evalSurfaceAt(zGirth, ang, 0.020 * S));
        }
        bodyPivot.add(makeMesh(`girth_strap_${gIdx}`, makeTaperedTube(gPts, 0.024 * S, 18, 6, { profile: 'strap', aspect: 0.45, closed: true }), matLeather));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bPt = torsoSpec.evalSurfaceAt(zGirth, sgn * Math.PI * 0.58, 0.034 * S);
            const buckle = makeMesh(`girth_buckle_${gIdx}_${side}`, makeRoundedBox(0.034 * S, 0.072 * S, 0.078 * S, 0.010 * S, 1, 2.3), matBrass);
            buckle.position.set(...bPt);
            bodyPivot.add(buckle);
        }
    }

    // Asymmetric rolled expedition bedroll on right flank
    buildSaddleBedroll('elephant_bedroll_r', torsoSpec, { cloth: matClothTrim, strap: matLeather, buckle: matBrass }, {
        scale: S, zCenter: L.saddleZ - 0.62 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
    });

    // Brass Chest Breastplate & Flank Barding Plates (armorTier >= 2)
    if (armorTier >= 2) {
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.78, Math.PI * 0.5, 0);
        const breastGeo = makeCurvedPatch(sFront.rx * 1.38, sFront.ry * 0.72, 0.024 * S, 1.45 / S, 0.35 / S, { segX: 8, segY: 4, oval: 0.62 });
        const breastPlate = markNamedPart(makeMesh('elephant_breastplate', breastGeo, matBrass));
        breastPlate.position.set(0, chestPt[1] - 0.10 * S, L.halfL * 0.90);
        breastPlate.rotation.x = 0.22;
        bodyPivot.add(breastPlate);

        const chestBoss = makeMesh('breastplate_boss', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.095 * S, 0.028 * S], [0, 0.042 * S]], 12), matIron);
        chestBoss.position.set(0, chestPt[1] - 0.08 * S, L.halfL * 0.92);
        chestBoss.rotation.x = Math.PI * 0.5 + 0.22;
        bodyPivot.add(chestBoss);

        // Hanging Brass Flank Tasset Lames
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (const [lIdx, zOff] of [[0, -0.26 * S], [1, 0.04 * S], [2, 0.32 * S]]) {
                const frame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + zOff, sgn * Math.PI * 0.44, 0.044 * S);
                const lame = makeMesh(`flank_barding_${side}_${lIdx}`, makeRoundedBox(0.026 * S, 0.30 * S, 0.24 * S, 0.008 * S, 1, 2.3), matBrass);
                lame.position.set(...frame.pos);
                lame.rotation.z = -sgn * 0.14;
                bodyPivot.add(lame);
            }
        }
    }

    // ---- 6. Howdah Saddle Platform, Parapets, Canopy, Shields, Lanterns & Banners ----
    const deckBaseY = sMid.topY + 0.036 * S;
    const deckH = 0.072 * S;
    const deckTopY = deckBaseY + deckH * 0.5;
    let riderSeatY = sMid.topY + 0.042 * S;

    if (armorTier >= 1) {
        const howdahGrp = markNamedPart(makeGroup('howdah_saddle_assembly'));
        howdahGrp.position.set(0, deckBaseY, L.saddleZ);
        bodyPivot.add(howdahGrp);
        riderSeatY = deckTopY + 0.015 * S;

        // Contoured cradle runners seating the howdah solidly into the elephant's back
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const runner = makeMesh(`howdah_runner_${side}`, makeRoundedBox(0.085 * S, 0.14 * S, L.howdahD * 0.94, 0.020 * S, 1, 2.3), matWood);
            runner.position.set(sgn * (L.howdahW * 0.38), -0.055 * S, 0);
            howdahGrp.add(runner);
        }

        // Timber deck & stepped brass perimeter molding
        const deckMesh = markNamedPart(makeMesh('howdah_deck', makeRoundedBox(L.howdahW, deckH, L.howdahD, 0.018 * S, 2, 2.35), matWood));
        howdahGrp.add(deckMesh);

        const brassTrim = makeMesh('howdah_deck_trim', makeRoundedBox(L.howdahW + 0.024 * S, deckH * 0.56, L.howdahD + 0.024 * S, 0.012 * S, 1, 2.3), matBrass);
        brassTrim.position.y = -0.008 * S;
        howdahGrp.add(brassTrim);

        // Plush cushioned rider floor mat inside the howdah well
        const cushion = makeMesh('howdah_cushion', makeRoundedBox(L.howdahW * 0.72, 0.042 * S, L.howdahD * 0.72, 0.016 * S, 1, 2.4), matCloth);
        cushion.position.y = deckH * 0.5 + 0.016 * S;
        howdahGrp.add(cushion);

        // Front, Rear & Side Parapet Walls (clear interior cockpit well)
        const wallT = 0.068 * S;
        const wallY = deckH * 0.5 + L.howdahWallH * 0.5 - 0.010 * S;
        const frontWall = makeMesh('howdah_wall_front', makeRoundedBox(L.howdahW - 0.08 * S, L.howdahWallH, wallT, 0.014 * S, 1, 2.35), matWood);
        frontWall.position.set(0, wallY, L.howdahD * 0.5 - wallT * 0.5);
        howdahGrp.add(frontWall);

        const rearWall = makeMesh('howdah_wall_rear', makeRoundedBox(L.howdahW - 0.08 * S, L.howdahWallH * 1.12, wallT, 0.014 * S, 1, 2.35), matWood);
        rearWall.position.set(0, wallY + L.howdahWallH * 0.06, -L.howdahD * 0.5 + wallT * 0.5);
        howdahGrp.add(rearWall);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const sideWall = makeMesh(`howdah_wall_${side}`, makeRoundedBox(wallT, L.howdahWallH, L.howdahD - 0.14 * S, 0.014 * S, 1, 2.35), matWood);
            sideWall.position.set(sgn * (L.howdahW * 0.5 - wallT * 0.5), wallY, 0);
            howdahGrp.add(sideWall);

            // Stepped brass top handrail cap
            const topRail = makeMesh(`howdah_rail_${side}`, makeRoundedBox(wallT + 0.022 * S, 0.036 * S, L.howdahD - 0.12 * S, 0.010 * S, 1, 2.4), matBrass);
            topRail.position.set(sgn * (L.howdahW * 0.5 - wallT * 0.5), wallY + L.howdahWallH * 0.5 + 0.012 * S, 0);
            howdahGrp.add(topRail);
        }

        // Front & rear brass crest rails
        const frontRail = makeMesh('howdah_rail_front', makeRoundedBox(L.howdahW - 0.04 * S, 0.040 * S, wallT + 0.022 * S, 0.010 * S, 1, 2.4), matBrass);
        frontRail.position.set(0, wallY + L.howdahWallH * 0.5 + 0.016 * S, L.howdahD * 0.5 - wallT * 0.5);
        howdahGrp.add(frontRail);

        const rearRail = makeMesh('howdah_rail_rear', makeRoundedBox(L.howdahW - 0.04 * S, 0.040 * S, wallT + 0.022 * S, 0.010 * S, 1, 2.4), matBrass);
        rearRail.position.set(0, wallY + L.howdahWallH * 0.56 + 0.016 * S, -L.howdahD * 0.5 + wallT * 0.5);
        howdahGrp.add(rearRail);

        // Asymmetric left-side brass war-horn & leather quiver satchel
        const hornPts = [[0, 0, 0], [0.04 * S, -0.08 * S, 0.12 * S], [0.09 * S, -0.16 * S, 0.26 * S], [0.11 * S, -0.10 * S, 0.36 * S]];
        const warHorn = makeMesh('howdah_war_horn_l', makeTaperedTube(hornPts, [0.016 * S, 0.024 * S, 0.038 * S, 0.068 * S], 10, 8), matBrass);
        warHorn.position.set(L.howdahW * 0.5 + 0.01 * S, wallY + 0.04 * S, -0.12 * S);
        howdahGrp.add(warHorn);

        // Corner posts: short newels at Tier 1, full turned brass canopy columns at Tier >= 2
        const postX = L.howdahW * 0.5 - 0.045 * S;
        const postZ = L.howdahD * 0.5 - 0.045 * S;
        const rCol = 0.038 * S;
        for (const [cx, cz, tag] of [
            [postX, postZ, 'fl'], [-postX, postZ, 'fr'],
            [postX, -postZ, 'rl'], [-postX, -postZ, 'rr']
        ]) {
            if (armorTier >= 2) {
                const colH = L.howdahWallH + L.canopyH;
                const colGeo = makeLatheProfile([
                    [0, 0], [rCol * 1.35, 0], [rCol * 1.35, 0.06 * S],
                    [rCol * 0.92, 0.14 * S], [rCol * 1.18, L.howdahWallH],
                    [rCol * 0.85, L.howdahWallH + 0.08 * S], [rCol * 0.85, colH - 0.08 * S],
                    [rCol * 1.32, colH], [0, colH]
                ], 10);
                const col = makeMesh(`howdah_column_${tag}`, colGeo, matBrass);
                col.position.set(cx, deckH * 0.5 - 0.01 * S, cz);
                howdahGrp.add(col);
            } else {
                const newel = makeMesh(`howdah_newel_${tag}`, makeRoundedBox(0.082 * S, L.howdahWallH + 0.08 * S, 0.082 * S, 0.014 * S, 1, 2.3), matBrass);
                newel.position.set(cx, wallY + 0.03 * S, cz);
                howdahGrp.add(newel);
            }
        }

        // Tier >= 2: Imperial Flared Canopy Roof, Finial, Hanging Round Shields & War-Lanterns
        if (armorTier >= 2) {
            const roofBaseY = deckH * 0.5 + L.howdahWallH + L.canopyH - 0.02 * S;
            const roofFrame = makeMesh('howdah_canopy_beam', makeRoundedBox(L.howdahW + 0.06 * S, 0.064 * S, L.howdahD + 0.06 * S, 0.014 * S, 1, 2.3), matBrass);
            roofFrame.position.set(0, roofBaseY, 0);
            howdahGrp.add(roofFrame);

            const canopyGeo = makeFlaredRoof(L.howdahW + 0.22 * S, 0.28 * S, L.howdahD + 0.22 * S, 0.042 * S, 0.055 * S, { ridgeAxis: 'x' });
            const canopyRoof = markNamedPart(makeMesh('howdah_canopy_roof', canopyGeo, matCloth));
            canopyRoof.position.set(0, roofBaseY + 0.032 * S, 0);
            howdahGrp.add(canopyRoof);

            const finialGeo = makeLatheProfile([
                [0, 0], [0.095 * S, 0], [0.068 * S, 0.06 * S],
                [0.088 * S, 0.12 * S], [0.034 * S, 0.20 * S], [0, 0.30 * S]
            ], 10);
            const finial = makeMesh('howdah_canopy_finial', finialGeo, matBrass);
            finial.position.set(0, roofBaseY + 0.29 * S, 0);
            howdahGrp.add(finial);

            // Hanging round embossed brass buckler shields on both outer parapets + circular decals
            const rShield = 0.165 * S;
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const shGeo = makeLatheProfile([
                    [0, 0], [rShield, 0], [rShield, 0.020 * S],
                    [rShield * 0.78, 0.032 * S], [0, 0.046 * S]
                ], 14);
                const shMesh = makeMesh(`howdah_shield_${side}`, shGeo, matBrass);
                shMesh.position.set(sgn * (L.howdahW * 0.5 + 0.008 * S), wallY, 0.08 * S);
                shMesh.rotation.z = -sgn * Math.PI * 0.5;
                howdahGrp.add(shMesh);

                mountSurfaceDecal(`howdah_shield_decal_${side}`, shMesh, matShieldDecal, [rShield * 1.56, rShield * 1.56], {
                    face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: shMesh
                });
            }

            // Twin localized Brass War-Lanterns hanging from front canopy eaves
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const lX = sgn * (L.howdahW * 0.5 + 0.06 * S);
                const lY = roofBaseY - 0.08 * S;
                const lZ = L.howdahD * 0.5 + 0.05 * S;
                const lanternCap = makeMesh(`lantern_cap_${side}`, makeLatheProfile([[0, 0], [0.068 * S, 0], [0.022 * S, 0.055 * S], [0, 0.065 * S]], 8), matIron);
                lanternCap.position.set(lX, lY + 0.052 * S, lZ);
                howdahGrp.add(lanternCap);

                const lanternCore = makeMesh(`lantern_glow_${side}`, makeRoundedBox(0.072 * S, 0.096 * S, 0.072 * S, 0.018 * S, 1, 2.3), matGlow);
                lanternCore.position.set(lX, lY, lZ);
                howdahGrp.add(lanternCore);

                const lanternBase = makeMesh(`lantern_base_${side}`, makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.006 * S, 1, 2.3), matIron);
                lanternBase.position.set(lX, lY - 0.054 * S, lZ);
                howdahGrp.add(lanternBase);
            }
        }

        // Tier 3: Rear Twin Imperial War-Banners + Lower Brass Skirt Plates
        if (armorTier >= 3) {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const poleGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.016 * S, 0.92 * S], [0, 0.98 * S]], 8);
                const pole = makeMesh(`howdah_banner_pole_${side}`, poleGeo, matBrass);
                pole.position.set(sgn * postX, deckH * 0.5 + L.howdahWallH + 0.16 * S, -postZ - 0.04 * S);
                pole.rotation.x = -0.24;
                howdahGrp.add(pole);

                const flagGeo = makeBeveledExtrude([
                    [0, 0], [0.22 * S, -0.04 * S], [0.18 * S, -0.52 * S], [0.09 * S, -0.44 * S], [0, -0.56 * S]
                ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.010 * S });
                const flag = makeMesh(`howdah_banner_flag_${side}`, flagGeo, matCloth);
                flag.position.set(0, 0.86 * S, -0.02 * S);
                pole.add(flag);

                const skirt = makeMesh(`howdah_skirt_${side}`, makeRoundedBox(0.022 * S, 0.18 * S, L.howdahD * 0.84, 0.008 * S, 1, 2.3), matBrass);
                skirt.position.set(sgn * (L.howdahW * 0.5 + 0.014 * S), -0.10 * S, 0);
                skirt.rotation.z = -sgn * 0.12;
                howdahGrp.add(skirt);
            }
        }
    }

    // ---- 7. Mandatory Sockets, Swinging Stirrups, Colliders & Finalize ----
    addSocket('rider_seat', bodyPivot, [0, riderSeatY, L.saddleZ], [0, 0, 0], { accepts: ['character_rider'] });

    const stirrupDrop = 0.44 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.036 * S), sMid.cy + 0.18 * S, L.saddleZ + 0.16 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.028 * S, stirrupDrop, 0.052 * S, 0.008 * S, 1, 2.3), matLeather);
        strap.position.set(0, -stirrupDrop * 0.5, 0);
        stPivot.add(strap);
        const stirrupIron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.044 * S, 0.10 * S, 0.12 * S, 0.012 * S, 1, 2.4), matBrass);
        stirrupIron.position.set(0, -stirrupDrop - 0.03 * S, 0);
        stPivot.add(stirrupIron);

        addSocket(`stirrup_${side}`, stPivot, [0, -stirrupDrop - 0.04 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * (L.craniumW * 0.46), -0.06 * S, L.headLen * 0.56], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sRear.rx + 0.04 * S), sRear.cy + 0.12 * S, L.saddleZ - 0.46 * S], [0, sgn * Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addSocket('head_top', headOffset, [0, L.craniumH * 0.58, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.14 * S, L.headLen * 0.80], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_elephant_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_elephant_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(stirrupDrop.toFixed(4))
        }
    });
}