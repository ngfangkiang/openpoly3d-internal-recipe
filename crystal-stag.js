// Asset: crystal_stag | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Majestic crystalline stag mount with branching faceted antlers, 3-zone countershading,
// digitigrade quadruped rig, conformed saddle/barding tiers, and asymmetric crystal accents.

export const meta = {
    id: 'crystal_stag',
    name: 'Crystal Stag',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'stag', 'deer', 'crystal', 'fantasy', 'quadruped', 'elven'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_quartz', options: ['glacier_quartz', 'amethyst_royal', 'emerald_sylvan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.44, min: 1.28, max: 1.62, step: 0.06 },
        antlerScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacier Quartz Stag',
            values: { colorway: 'glacier_quartz', accentColor: '', bodyLength: 1.44, antlerScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Crystal Hart',
            values: { colorway: 'glacier_quartz', accentColor: '', bodyLength: 1.28, antlerScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Amethyst Sovereign',
            values: { colorway: 'amethyst_royal', accentColor: '', bodyLength: 1.62, antlerScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Astral Aurora Stag',
            values: { colorway: 'glacier_quartz', accentColor: '#00E5FF', bodyLength: 1.48, antlerScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sylvan Ranger Mount',
            values: { colorway: 'emerald_sylvan', accentColor: '#FF9E2C', bodyLength: 1.50, antlerScale: 1.25, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['elven_crystal_rider', 'crystalline_lance', 'elven_grove_shrine', 'glowing_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_quartz', 'amethyst_royal', 'emerald_sylvan'], 'glacier_quartz');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.28, 1.62, 1.44);
    const antlerScale = clamp(options.antlerScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, antlerScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        glacier_quartz: {
            coat: '#DCE8F4', belly: '#F4F9FD', crystal: '#7FD8FF',
            leather: '#4E3B33', cloth: '#2B5B84', metal: '#D4B876',
            hoof: '#2F3946', gem: '#00E5FF'
        },
        amethyst_royal: {
            coat: '#E3DCF0', belly: '#F6F1FC', crystal: '#B87BFF',
            leather: '#483246', cloth: '#5B2C6F', metal: '#E2BA5B',
            hoof: '#312A3E', gem: '#FF3B6B'
        },
        emerald_sylvan: {
            coat: '#DDEAE0', belly: '#F3FAF4', crystal: '#64E3A1',
            leather: '#5A3A22', cloth: '#2D6B4A', metal: '#D4A24C',
            hoof: '#2C3830', gem: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_quartz;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.275 * S,
        chestRy: 0.315 * S,
        hipY: 0.94 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.02 * S,
        headLen: 0.45 * S,
        neckH: 0.58 * S,
        neckFwd: 0.34 * S,
        headPitch: 0.78,
        antlerS: antlerScale * S,
        stirrupDrop: 0.36 * S
    });

    const matCoat = makeMat('mat_stag_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.04,
        microKind: 'hide_wrinkle', aoMode: 'cool', weathering: 'subtle'
    });
    const matBelly = makeMat('mat_stag_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.52, metalness: 0.02, aoMode: 'cool'
    });
    const matCrystal = makeMat('mat_stag_crystal', 'stone_mineral', {
        color: pal.crystal, roughness: 0.14, metalness: 0.16,
        clearcoat: 0.65, clearcoatRoughness: 0.12,
        emissive: pal.crystal, emissiveIntensity: nightMode ? 0.58 : 0.08,
        dayEmissive: pal.crystal, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.crystal, nightEmissiveIntensity: 0.58
    });
    const matCore = makeMat('mat_stag_core', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.26,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matLeather = makeMat('mat_stag_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_stag_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_stag_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHoof = makeMat('mat_stag_hoof', 'stone_mineral', {
        color: pal.hoof, roughness: 0.36, metalness: 0.10, microKind: 'horn_bone'
    });

    const matCrestDecal = makeCanvasDecal('mat_stag_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.cloth, primaryColor: pal.metal, accentColor: gemHex, transparentBg: false
        });
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.06,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_quartz;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_stag_coat) matByName.mat_stag_coat.color.set(p.coat);
        if (matByName.mat_stag_belly) matByName.mat_stag_belly.color.set(p.belly);
        if (matByName.mat_stag_leather) matByName.mat_stag_leather.color.set(p.leather);
        if (matByName.mat_stag_cloth) matByName.mat_stag_cloth.color.set(p.cloth);
        if (matByName.mat_stag_metal) matByName.mat_stag_metal.color.set(p.metal);
        if (matByName.mat_stag_hoof) matByName.mat_stag_hoof.color.set(p.hoof);
        if (matByName.mat_stag_crystal) {
            matByName.mat_stag_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_stag_crystal, p.crystal, 0.08);
            setNightEmissive(matByName.mat_stag_crystal, p.crystal, 0.58);
        }
        if (matByName.mat_stag_core) {
            matByName.mat_stag_core.color.set(g);
            setDayEmissive(matByName.mat_stag_core, g, 0.26);
            setNightEmissive(matByName.mat_stag_core, g, 1.45);
        }
    });

    const makeCrystalShardGeo = (h, rBase, rMid) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase, h * 0.08],
            [rMid, h * 0.62],
            [rBase * 0.35, h * 0.88],
            [0, h]
        ], 6);
        const faceted = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(faceted, 0.24, 0.25);
    };

    // 1. Torso & 3-Zone Anatomy
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.82, 0.90, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.05,
        sternalKeel: 0.14,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.05, flankTuck: 0.10, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('stag_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershading belly patch (strictly inside [-0.65*halfL, +0.65*halfL])
    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.48, L.len * 0.62, 0.014 * S, 1.55, 0.35, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('stag_ventral_belly', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, 0.01 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    // Static shoulder & haunch musculature blobs blended into torso normals
    for (const [tag, zPos, sSlice, rScale, yBias] of [
        ['shoulder', L.frontZ, sFront, 0.44, -0.05],
        ['haunch', L.rearZ, sRear, 0.48, -0.04]
    ]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const blobGeo = makeSmoothBlob(sSlice.ry * rScale, {
                wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.0, scaleX: 0.68, scaleY: 1.15, scaleZ: 1.05, seed: sgn > 0 ? 11 : 23
            });
            const blobMesh = makeMesh(`stag_${tag}_muscle_${side}`, blobGeo, matCoat);
            blobMesh.position.set(sgn * sSlice.rx * 0.72, sSlice.cy + sSlice.ry * yBias, zPos);
            bodyPivot.add(blobMesh);
            blendSeamNormals(blobMesh, null, torsoMesh, null, 0.08 * S);
        }
    }

    // Crystalline dorsal outcrops (strictly outside |z - L.saddleZ| <= 0.16 * S for seat clearance)
    const shardSpecs = [
        { name: 'withers_main', z: L.saddleZ + 0.30 * S, ang: 0, h: 0.17 * S, r: 0.032 * S, tiltX: -0.45, tiltZ: 0.04 },
        { name: 'withers_l', z: L.saddleZ + 0.25 * S, ang: 0.28, h: 0.12 * S, r: 0.024 * S, tiltX: -0.35, tiltZ: 0.28 },
        { name: 'withers_r', z: L.saddleZ + 0.26 * S, ang: -0.30, h: 0.11 * S, r: 0.022 * S, tiltX: -0.38, tiltZ: -0.26 },
        { name: 'croup_main', z: L.saddleZ - 0.34 * S, ang: 0, h: 0.15 * S, r: 0.028 * S, tiltX: -0.58, tiltZ: -0.03 },
        { name: 'croup_l', z: L.saddleZ - 0.38 * S, ang: 0.26, h: 0.10 * S, r: 0.020 * S, tiltX: -0.52, tiltZ: 0.24 },
        { name: 'croup_r', z: L.saddleZ - 0.37 * S, ang: -0.26, h: 0.11 * S, r: 0.021 * S, tiltX: -0.54, tiltZ: -0.24 }
    ];
    for (const sp of shardSpecs) {
        const pt = torsoSpec.evalSurfaceAt(sp.z, sp.ang, -0.018 * S);
        const shard = makeMesh(`stag_crystal_${sp.name}`, makeCrystalShardGeo(sp.h, sp.r, sp.r * 0.82), matCrystal);
        shard.position.set(...pt);
        shard.rotation.set(sp.tiltX + (rand() - 0.5) * 0.06, 0, sp.tiltZ + (rand() - 0.5) * 0.06);
        bodyPivot.add(shard);
    }

    // 2. Neck, Crystalline Mane & Throat Ruff
    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.195 * S,
        craniumH: 0.215 * S,
        snoutW: 0.10 * S,
        snoutH: 0.106 * S,
        snoutDrop: 0.032 * S,
        browRidge: 0.018 * S,
        cheekboneFlare: 0.014 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'stag_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.155 * S, rMid: 0.118 * S, rTip: 0.086 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Dorsal crystalline mane along neck bones (via evalNeckAt, never on tipBone +Y)
    for (const [i, u] of [0.18, 0.36, 0.54, 0.72].entries()) {
        const info = neckRes.evalNeckAt(u, -0.012 * S);
        const hShard = (0.14 - i * 0.016) * S;
        const rShard = (0.028 - i * 0.003) * S;
        const maneShard = makeMesh(`stag_neck_crystal_${i}`, makeCrystalShardGeo(hShard, rShard, rShard * 0.78), matCrystal);
        maneShard.position.set(...info.localPos);
        maneShard.rotation.set(-0.75 - i * 0.08, 0, (i % 2 === 0 ? 0.05 : -0.05));
        info.bone.add(maneShard);
    }

    // Ventral neck crystalline ruff via evalNeckSurfaceAt(u, Math.PI)
    for (const [i, u] of [0.16, 0.34, 0.52].entries()) {
        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.010 * S);
        const ruff = makeMesh(`stag_throat_ruff_${i}`, makeRoundedBox((0.12 - i * 0.018) * S, 0.065 * S, 0.055 * S, 0.018 * S, 1, 2.3), matBelly);
        ruff.position.set(...vInfo.localPos);
        ruff.rotation.set(vInfo.rotX + 0.32, 0, 0);
        vInfo.bone.add(ruff);
    }

    // 3. Head, Facial Features, Alert Ears & Hero Branching Crystal Antlers
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('stag_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, trim: matHoof, nostril: matHoof
    }, {
        faceHost: headOffset, archetypeRole: 'equine_horse',
        irisColor: gemHex, pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    // Alert counter-pitched stag ears
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.14, sgn * 52, -0.008 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-18, 18] }
        });
        const earGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0.025 * S], [0.032 * S, 0.08 * S], [0.018 * S, 0.14 * S], [0, 0.17 * S]
        ], 8, [0.55, 1.0, 0.95]);
        const earMesh = makeMesh(`stag_ear_${side}`, earGeo, matCoat);
        earMesh.rotation.set(-L.headPitch * 0.78 - 0.12, sgn * 0.22, -sgn * 0.42);
        earPivot.add(earMesh);
        const earInnerGeo = makeLatheProfile([
            [0, 0.02 * S], [0.016 * S, 0.06 * S], [0.010 * S, 0.12 * S], [0, 0.14 * S]
        ], 6, [0.35, 1.0, 0.72]);
        const earInner = makeMesh(`stag_ear_inner_${side}`, earInnerGeo, matBelly);
        earInner.position.set(0, 0, 0.006 * S);
        earMesh.add(earInner);
    }

    // Hero Branching Crystal Antlers with subtle natural asymmetry + glowing prism focal accent
    const aS = L.antlerS;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const asym = side === 'l' ? 1.04 : 0.97;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.20, sgn * 28, -0.012 * S);
        const antlerRoot = new THREE.Group();
        antlerRoot.name = `stag_antler_${side}_group`;
        antlerRoot.position.set(...rootPt);
        antlerRoot.rotation.set(-L.headPitch * 0.88, 0, 0);
        headOffset.add(antlerRoot);

        // Sculpted pedicle crystal collar
        const pedicle = makeMesh(`stag_antler_pedicle_${side}`, makeLatheProfile([
            [0, -0.01 * S], [0.028 * S, 0], [0.024 * S, 0.032 * S], [0, 0.038 * S]
        ], 6), matMetal);
        antlerRoot.add(pedicle);

        // Sweeping main beam
        const beamPts = [
            [0, 0.015 * aS, 0],
            [sgn * 0.09 * aS, 0.16 * aS, -0.04 * aS],
            [sgn * 0.22 * aS, 0.34 * aS * asym, -0.10 * aS],
            [sgn * 0.30 * aS, 0.50 * aS * asym, -0.04 * aS],
            [sgn * 0.25 * aS, 0.64 * aS * asym, 0.05 * aS]
        ];
        const beamRaw = makeTaperedTube(beamPts, [0.022 * S, 0.019 * S, 0.016 * S, 0.012 * S, 0.005 * S], 8, 5);
        const beamGeo = bakeConvexEdgeHighlight(makeFaceted(beamRaw, true), 0.24, 0.25);
        antlerRoot.add(markNamedPart(makeMesh(`stag_antler_beam_${side}`, beamGeo, matCrystal)));

        // 4 branching crystal tines (brow, bez, trez, royal crown)
        const tineList = [
            { tag: 'brow', pts: [[sgn * 0.04 * aS, 0.08 * aS, -0.01 * aS], [sgn * 0.07 * aS, 0.14 * aS, 0.10 * aS], [sgn * 0.06 * aS, 0.22 * aS, 0.17 * aS]], r0: 0.014 * S },
            { tag: 'bez', pts: [[sgn * 0.14 * aS, 0.23 * aS, -0.06 * aS], [sgn * 0.21 * aS, 0.32 * aS, 0.04 * aS], [sgn * 0.23 * aS, 0.42 * aS, 0.10 * aS]], r0: 0.013 * S },
            { tag: 'trez', pts: [[sgn * 0.24 * aS, 0.38 * aS * asym, -0.08 * aS], [sgn * 0.34 * aS, 0.46 * aS * asym, -0.16 * aS], [sgn * 0.38 * aS, 0.56 * aS * asym, -0.19 * aS]], r0: 0.012 * S },
            { tag: 'crown', pts: [[sgn * 0.28 * aS, 0.52 * aS * asym, -0.02 * aS], [sgn * 0.36 * aS, 0.60 * aS * asym, 0.03 * aS], [sgn * 0.39 * aS, 0.69 * aS * asym, 0.07 * aS]], r0: 0.010 * S }
        ];
        for (const t of tineList) {
            const tRaw = makeTaperedTube(t.pts, [t.r0, t.r0 * 0.68, 0.003 * S], 6, 5);
            const tGeo = bakeConvexEdgeHighlight(makeFaceted(tRaw, true), 0.22, 0.25);
            antlerRoot.add(makeMesh(`stag_antler_${t.tag}_${side}`, tGeo, matCrystal));
        }

        // Hero Asymmetry #1: Glowing crystal prism suspended in the left antler crown fork
        if (side === 'l') {
            const prismRing = makeMesh('stag_antler_prism_ring', makeLatheProfile([
                [0, -0.006 * S], [0.036 * S, -0.004 * S], [0.038 * S, 0.004 * S], [0, 0.006 * S]
            ], 6), matMetal);
            prismRing.position.set(0.24 * aS, 0.47 * aS, 0.01 * aS);
            prismRing.rotation.set(0.2, 0.35, -0.25);
            antlerRoot.add(prismRing);
            const prismGem = makeMesh('stag_antler_prism_core', makeCrystalShardGeo(0.085 * S, 0.022 * S, 0.026 * S), matCore);
            prismGem.position.set(0.24 * aS, 0.43 * aS, 0.01 * aS);
            prismGem.rotation.set(0.15, 0.2, -0.18);
            antlerRoot.add(prismGem);
        }
    }

    // Conformed Chamfron (armorTier >= 2) & Forehead Brow Gem (positioned proud of chamfron)
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.28, tEnd: 0.88, clearance: 0.012 * S, spanAngleDeg: 70, thickness: 0.014 * S, crestHeight: 0.010 * S
        });
        headOffset.add(markNamedPart(makeMesh('stag_chamfron', chamfronGeo, matMetal)));
    }
    const browPt = evalCreatureHeadPoint(headSpec, 0.25, 0, (armorTier >= 2 ? 0.038 : 0.014) * S);
    const browSocket = makeMesh('stag_brow_setting', makeRoundedBox(0.044 * S, 0.056 * S, 0.024 * S, 0.008 * S, 1, 2.2), matMetal);
    browSocket.position.set(...browPt);
    browSocket.rotation.x = -0.35;
    headOffset.add(browSocket);
    const browGem = makeMesh('stag_brow_gem', makeCrystalShardGeo(0.052 * S, 0.016 * S, 0.020 * S), matCore);
    browGem.position.set(0, -0.022 * S, 0.012 * S);
    browSocket.add(browGem);

    // 4. Four Digitigrade Quadruped Legs (+X Rotation Sign Law) & Crystal Fetlock Spurs
    const deg = Math.PI / 180;
    const legDrops = { f: 0, r: 0 };
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -8 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.058 * S) / Math.max(0.6, cosSum);
        legDrops[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.098 : 0.108) * S,
                rJoint: 0.064 * S,
                rEnd: 0.048 * S,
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matCoat, claw: matHoof
            }, { scale: S * 0.94 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            // Crystal fetlock spur on rear of each ankle
            const spur = makeMesh(`stag_fetlock_crystal_${prefix}${side}`, makeCrystalShardGeo(0.085 * S, 0.016 * S, 0.014 * S), matCrystal);
            spur.position.set(0, -totalDrop * 0.08, -0.036 * S);
            spur.rotation.set(-0.82, 0, 0);
            leg.ankleAttachFrame.add(spur);

            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.80,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                const greave = makeMesh(`stag_greave_${prefix}${side}`, greaveGeo, matMetal);
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    // 5. Skinned Stag Tail & Crystal Plume Tip
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBelly, {
        scale: S, style: 'terrestrial', name: 'stag_tail',
        points: [[0, 0, 0], [0, -0.08 * S, -0.14 * S], [0, -0.22 * S, -0.22 * S]],
        radii: [0.044 * S, 0.056 * S, 0.022 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailShard = makeMesh('stag_tail_crystal', makeCrystalShardGeo(0.11 * S, 0.020 * S, 0.018 * S), matCrystal);
    tailShard.position.set(0, 0, 0);
    tailShard.rotation.set(-1.35, 0, 0);
    tailRes.tipBone.add(tailShard);

    // 6. Tiered Saddle, Asymmetric Expedition Gear & Royal Crystal Barding
    if (armorTier >= 1) {
        const clothPadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.25 * S, L.saddleZ + 0.23 * S, {
            spanAngleDeg: 112, thickness: 0.016 * S, clearance: 0.006 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('stag_saddle_cloth', clothPadGeo, matCloth)));

        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.19 * S, L.saddleZ + 0.17 * S, {
            spanAngleDeg: 86, thickness: 0.020 * S, clearance: 0.024 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('stag_saddle_seat', saddleGeo, matLeather)));

        // Sculpted pommel & cantle outside the rider seat clearance zone
        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.17 * S, 0, 0.042 * S);
        const pommel = makeMesh('stag_saddle_pommel', makeRoundedBox(0.16 * S, 0.068 * S, 0.058 * S, 0.018 * S, 1, 2.3), matMetal);
        pommel.position.set(...pommelPt);
        pommel.rotation.x = 0.24;
        bodyPivot.add(pommel);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.19 * S, 0, 0.046 * S);
        const cantle = makeMesh('stag_saddle_cantle', makeRoundedBox(0.20 * S, 0.082 * S, 0.056 * S, 0.018 * S, 1, 2.3), matLeather);
        cantle.position.set(...cantlePt);
        cantle.rotation.x = -0.32;
        bodyPivot.add(cantle);

        // Conformed flank bedroll on right side (Hero Asymmetry #2a)
        buildSaddleBedroll('stag_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matMetal }, {
            scale: S, zCenter: L.saddleZ - 0.27 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Asymmetric crystal lantern satchel on left rear flank (Hero Asymmetry #2b)
        const flankL = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.25 * S, Math.PI * 0.36, 0.018 * S);
        const satchelGroup = new THREE.Group();
        satchelGroup.name = 'stag_satchel_l_group';
        satchelGroup.position.set(...flankL.pos);
        satchelGroup.rotation.set(...flankL.rotLongitudinal);
        bodyPivot.add(satchelGroup);

        const satchelBox = makeMesh('stag_satchel_l', makeRoundedBox(0.11 * S, 0.14 * S, 0.16 * S, 0.022 * S, 1, 2.2), matLeather);
        satchelGroup.add(satchelBox);
        const satchelClasp = makeMesh('stag_satchel_clasp_l', makeRoundedBox(0.032 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.2), matMetal);
        satchelClasp.position.set(0.055 * S, 0.01 * S, 0);
        satchelGroup.add(satchelClasp);
        const satchelVial = makeMesh('stag_satchel_lantern_l', makeCrystalShardGeo(0.075 * S, 0.018 * S, 0.022 * S), matCore);
        satchelVial.position.set(0.052 * S, -0.06 * S, 0.045 * S);
        satchelVial.rotation.set(0, 0, -0.18);
        satchelGroup.add(satchelVial);
    }

    if (armorTier >= 2) {
        // Sculpted pectoral chest plate with circular elven filigree decal
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.78, Math.PI * 0.86, 0.010 * S);
        const breastplate = makeMesh('stag_breastplate', makeCurvedPatch(0.28 * S, 0.22 * S, 0.018 * S, 1.4, 0.6, { segX: 6, segY: 3, oval: 0.78 }), matMetal);
        breastplate.position.set(0, chestPt[1] + 0.06 * S, L.halfL * 0.90);
        breastplate.rotation.x = 0.28;
        bodyPivot.add(markNamedPart(breastplate));
        mountSurfaceDecal('stag_chest_crest', breastplate, matCrestDecal, [0.13 * S, 0.13 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Gilded neck collar band
        const collarInfo = neckRes.evalNeckAt(0.12, 0);
        const collar = makeMesh('stag_neck_collar', makeLatheProfile([
            [0.135 * S, -0.022 * S], [0.168 * S, -0.018 * S], [0.172 * S, 0.018 * S], [0.135 * S, 0.022 * S]
        ], 12), matMetal);
        collar.position.set(...collarInfo.localPos);
        collar.rotation.x = 0.55;
        collarInfo.bone.add(collar);
    }

    if (armorTier >= 3) {
        // Royal flank barding plates + twin crystalline shoulder pauldrons
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * Math.PI * 0.46, 0.012 * S);
            const pauldron = makeMesh(`stag_pauldron_${side}`, makeCurvedPatch(0.22 * S, 0.20 * S, 0.018 * S, 1.35, 0.65, { segX: 6, segY: 3, oval: 0.8 }), matMetal);
            pauldron.position.set(...shFrame.pos);
            pauldron.rotation.set(0, sgn * Math.PI * 0.5, 0);
            bodyPivot.add(pauldron);

            const shGem = makeMesh(`stag_pauldron_crystal_${side}`, makeCrystalShardGeo(0.11 * S, 0.020 * S, 0.022 * S), matCore);
            shGem.position.set(0, 0.01 * S, 0.014 * S);
            shGem.rotation.set(0.55, 0, 0);
            pauldron.add(shGem);

            const crFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ - 0.02 * S, sgn * Math.PI * 0.44, 0.012 * S);
            const croupPlate = makeMesh(`stag_croup_barding_${side}`, makeCurvedPatch(0.24 * S, 0.21 * S, 0.016 * S, 1.25, 0.55, { segX: 6, segY: 3, oval: 0.82 }), matMetal);
            croupPlate.position.set(...crFrame.pos);
            croupPlate.rotation.set(0, sgn * Math.PI * 0.5, 0);
            bodyPivot.add(croupPlate);
        }
    }

    // 7. Mandatory Mount Sockets, Swinging Stirrups & Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.044 : 0.022) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.018 * S, L.stirrupDrop * 0.82, 0.032 * S, 0.005 * S, 1, 2.2), matLeather);
        strap.position.set(0, -L.stirrupDrop * 0.41, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.032 * S, 0.085 * S, 0.095 * S, 0.012 * S, 1, 2.4), matMetal);
        iron.position.set(0, -L.stirrupDrop * 0.86, 0);
        stPivot.add(iron);

        addSocket(`stirrup_${side}`, stPivot, [0, -L.stirrupDrop * 0.94, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.068 * S, -0.038 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sRear.rx + 0.03 * S), sRear.cy + 0.02 * S, L.saddleZ - 0.25 * S], [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.055 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_stag_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addCollider({
        name: 'col_stag_head', type: 'sphere', parentNode: headOffset,
        center: [0, 0.02 * S, L.headLen * 0.34], radius: 0.18 * S, layer: 'creature'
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
            legLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            frontLegLength: Number(legDrops.f.toFixed(4)),
            rearLegLength: Number(legDrops.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((legDrops.r * 0.24).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(L.stirrupDrop.toFixed(4))
        }
    });
}