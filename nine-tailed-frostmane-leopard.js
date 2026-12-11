// Asset: nine_tailed_frostmane_leopard | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Blueprint: Mythical feline quadruped with layered frostmane ruff, 3-9 fanned skinned tails, and crystalline ice accents.
// Rig: quadruped_creature unified skeleton (<= 44 bones at 9 tails), 3-bone digitigrade feline limbs, articulated jaw & ears.

export const meta = {
    id: 'nine_tailed_frostmane_leopard',
    name: 'Nine-Tailed Frostmane Snow Leopard',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_beast', 'rideable_mount', 'equippable_sockets'],
    sceneTags: ['snow_leopard', 'nine_tailed', 'frost', 'mythical', 'feline', 'quadruped', 'arctic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_spirit', options: ['glacier_spirit', 'aurora_midnight', 'alpine_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tailCount: { type: 'number', group: 'structure', default: 9, min: 3, max: 9, step: 2 },
        frostTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        maneScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Spirit', values: { colorway: 'glacier_spirit', accentColor: '', tailCount: 9, frostTier: 2, maneScale: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Cub', values: { colorway: 'alpine_ivory', accentColor: '', tailCount: 3, frostTier: 0, maneScale: 0.75, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign Frostmane', values: { colorway: 'glacier_spirit', accentColor: '#00E5FF', tailCount: 9, frostTier: 3, maneScale: 1.35, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Aurora Stalker', values: { colorway: 'aurora_midnight', accentColor: '#00E5FF', tailCount: 9, frostTier: 2, maneScale: 1.1, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Five-Tail Sentinel', values: { colorway: 'alpine_ivory', accentColor: '#7CE8FF', tailCount: 5, frostTier: 1, maneScale: 0.95, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_frost_shrine', 'glacier_spirit_cub', 'frostmane_ice_spear', 'snow_peak_boulder_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedLimbCuff, makeSkinnedLimb,
        makeSkinnedTube, makeSculptedPawOrHoof, makeCurvedPatch, makeTaperedTube,
        makeSmoothBlob, makeRoundedBox, makeDiamondBlade, makeFaceted,
        bakeConvexEdgeHighlight, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_spirit', 'aurora_midnight', 'alpine_ivory'], 'glacier_spirit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawTails = clampInt(options.tailCount, 3, 9, 9);
    const tailCount = rawTails % 2 === 0 ? Math.min(9, rawTails + 1) : rawTails;
    const frostTier = clampInt(options.frostTier, 0, 3, 2);
    const maneScale = clamp(options.maneScale, 0.75, 1.35, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tailCount, frostTier, maneScale, nightMode, scale: S });

    const PALETTES = {
        glacier_spirit: {
            coat: '#DCE6F0', belly: '#F4F8FC', mane: '#C8DFF0', rosette: '#4E5D70',
            ice: '#8FD8F8', metal: '#B8C8DC', core: '#00E5FF', gum: '#5C2C38', ivory: '#F2EFE6'
        },
        aurora_midnight: {
            coat: '#344259', belly: '#6D819E', mane: '#4A6B8A', rosette: '#1E2636',
            ice: '#5AD6F5', metal: '#8DA3BD', core: '#00E5FF', gum: '#4A2030', ivory: '#E8EDF5'
        },
        alpine_ivory: {
            coat: '#EAE4DA', belly: '#FBF8F2', mane: '#D7E2EB', rosette: '#5C5854',
            ice: '#A5E2FA', metal: '#C9B382', core: '#5CE1FF', gum: '#63333D', ivory: '#F5F1E6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_spirit;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: 1.28 * S,
        halfL: 0.64 * S,
        chestRx: 0.235 * S,
        chestRy: 0.245 * S,
        hipY: 0.72 * S,
        frontZ: 0.40 * S,
        rearZ: -0.40 * S,
        headLen: 0.34 * S,
        craniumW: 0.22 * S,
        craniumH: 0.20 * S,
        snoutW: 0.125 * S,
        snoutH: 0.105 * S,
        neckH: 0.32 * S,
        neckFwd: 0.23 * S,
        tailBaseLen: 0.96 * S,
        maneScale,
        tailCount,
        frostTier
    });

    const matCoat = makeMat('mat_leopard_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_leopard_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.72, metalness: 0.01
    });
    const matMane = makeMat('mat_leopard_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRosette = makeMat('mat_leopard_rosette', 'secondary_trim', {
        color: pal.rosette, roughness: 0.70, metalness: 0.02
    });
    const matIce = makeMat('mat_frost_ice', 'stone_mineral', {
        color: pal.ice, roughness: 0.14, metalness: 0.18, clearcoat: 0.75, clearcoatRoughness: 0.12
    });
    const matMetal = makeMat('mat_frost_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGum = makeMat('mat_leopard_gum', 'organic_skin', {
        color: pal.gum, roughness: 0.44, metalness: 0.01
    });
    const matIvory = makeMat('mat_leopard_ivory', 'secondary_trim', {
        color: pal.ivory, roughness: 0.28, metalness: 0.04, microKind: 'horn_bone'
    });
    const matCore = makeMat('mat_frost_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_spirit;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_leopard_coat) matByName.mat_leopard_coat.color.set(p.coat);
        if (matByName.mat_leopard_belly) matByName.mat_leopard_belly.color.set(p.belly);
        if (matByName.mat_leopard_mane) matByName.mat_leopard_mane.color.set(p.mane);
        if (matByName.mat_leopard_rosette) matByName.mat_leopard_rosette.color.set(p.rosette);
        if (matByName.mat_frost_ice) matByName.mat_frost_ice.color.set(p.ice);
        if (matByName.mat_frost_metal) matByName.mat_frost_metal.color.set(p.metal);
        if (matByName.mat_frost_core) {
            matByName.mat_frost_core.color.set(cHex);
            setDayEmissive(matByName.mat_frost_core, cHex, 0.22);
            setNightEmissive(matByName.mat_frost_core, cHex, 1.4);
        }
    });

    // ---- 1. Root & 3-Zone Muscular Feline Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.90, 0.036 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.03,
        sternalKeel: 0.10,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.05, flankTuck: 0.14, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('leopard_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    // Ventral cream fur belly patch (countershading)
    const bellyZSpan = L.halfL * 1.24;
    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, bellyZSpan, 0.018 * S, 2.4, 0.25, { segX: 6, segY: 3, oval: 0.85 });
    const bellyMesh = makeMesh('leopard_belly_fur', bellyGeo, matBelly);
    bellyMesh.position.set(0, sMid.botY + 0.008 * S, 0.02 * S);
    bellyMesh.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyMesh);

    // Static shoulder scapula & rear haunch muscle masses blended into torso
    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.115 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.68, scaleY: 1.22, scaleZ: 1.15, seed: sgn > 0 ? 11 : 17 });
        const scapMesh = makeMesh(`leopard_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.78), sFront.cy + sFront.ry * 0.16, L.frontZ - 0.02 * S);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.06 * S);

        const haunchGeo = makeSmoothBlob(0.13 * S, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 0.72, scaleY: 1.16, scaleZ: 1.24, seed: sgn > 0 ? 23 : 29 });
        const haunchMesh = makeMesh(`leopard_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.76), sRear.cy + sRear.ry * 0.08, L.rearZ + 0.03 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.06 * S);
    }

    // Conformed flank snow-leopard rosette markings (embedded cleanly along torso surface)
    const rosetteCoords = [
        [0.18, 0.92, 0.062], [-0.14, 1.05, 0.056], [-0.36, 0.86, 0.064],
        [0.04, 1.28, 0.050], [-0.26, 1.24, 0.052]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let idx = 0; idx < rosetteCoords.length; idx++) {
            const [zFrac, angRad, rSpot] = rosetteCoords[idx];
            const zPos = zFrac * L.halfL;
            const frame = torsoSpec.evalSurfaceFrameAt(zPos, sgn * angRad, -0.004 * S);
            const spotGeo = makeSmoothBlob(rSpot * S, { wSeg: 6, hSeg: 5, amp: 0.12, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.18, seed: 40 + idx * 7 + (sgn > 0 ? 0 : 3) });
            const spot = makeMesh(`rosette_${side}_${idx + 1}`, spotGeo, matRosette);
            spot.position.set(...frame.pos);
            spot.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...frame.normal).normalize());
            bodyPivot.add(spot);
        }
    }

    // Hero Asymmetric Accent #1: Left chest frost-rune talisman clasp + Right shoulder glacier-crystal cluster
    if (L.frostTier >= 1) {
        const claspFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.72, 0.72, 0.004 * S);
        const talismanGrp = new THREE.Group();
        talismanGrp.name = 'frost_talisman_l';
        talismanGrp.position.set(...claspFrame.pos);
        talismanGrp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...claspFrame.normal).normalize());
        const ringGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.088 * S, 0.008 * S, 1, 2.6);
        talismanGrp.add(makeMesh('talisman_frame_l', ringGeo, matMetal));
        const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.028 * S, { wSeg: 6, hSeg: 5, scaleY: 0.7 })));
        const coreMesh = makeMesh('talisman_core_l', coreGeo, matCore);
        coreMesh.position.set(0, 0.012 * S, 0);
        talismanGrp.add(coreMesh);
        bodyPivot.add(talismanGrp);

        // Right-flank asymmetric frost crystal cluster on upper scapula
        const crystalCount = L.frostTier >= 3 ? 4 : 2;
        for (let c = 0; c < crystalCount; c++) {
            const zC = L.frontZ - (0.04 + c * 0.055) * S;
            const angC = -(0.52 + (c % 2) * 0.26);
            const cFrame = torsoSpec.evalSurfaceFrameAt(zC, angC, -0.012 * S);
            const shardH = (0.14 + (c === 0 ? 0.06 : 0) + (L.frostTier >= 3 ? 0.04 : 0)) * S;
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(shardH, 0.036 * S, 0.044 * S, 0.028 * S, 0.28)));
            const shard = makeMesh(`shoulder_ice_r_${c + 1}`, shardGeo, matIce);
            shard.position.set(...cFrame.pos);
            shard.rotation.set(-0.62 - c * 0.08, -0.25, 0.58 + (c % 2) * 0.14);
            bodyPivot.add(shard);
        }
    }

    // Tier 3 grand glacial croup crest (strictly aft of rider seat clearance |z| > 0.18 * S)
    if (L.frostTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const crestFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ + 0.06 * S, sgn * 0.42, -0.014 * S);
            const crestGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(0.18 * S, 0.040 * S, 0.048 * S, 0.030 * S, 0.30)));
            const crest = makeMesh(`croup_ice_crest_${side}`, crestGeo, matIce);
            crest.position.set(...crestFrame.pos);
            crest.rotation.set(-0.78, sgn * 0.22, -sgn * 0.48);
            bodyPivot.add(crest);
        }
    }

    // ---- 2. Neck, Frostmane Ruff & Feline Head ----
    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.022 * S,
        browRidge: 0.015 * S,
        cheekboneFlare: 0.022 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'leopard_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.145 * S, rMid: 0.125 * S, rTip: 0.105 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 2
    });
    for (const nb of neckRes.bones) {
        registerJoint(nb, { role: 'neck_bend', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-22, 26], y: [-35, 35], z: [-18, 18] } });
    }

    // Layered Frostmane Ruff along neckRes (strictly using evalNeckSurfaceAt on bones[0..boneCount-2])
    const maneRings = [
        { u: 0.20, count: 10, len: 0.20 * L.maneScale * S, rBase: 0.048 * L.maneScale * S },
        { u: 0.48, count: 9, len: 0.165 * L.maneScale * S, rBase: 0.042 * L.maneScale * S },
        { u: 0.72, count: 8, len: 0.13 * L.maneScale * S, rBase: 0.036 * L.maneScale * S }
    ];
    for (let rIdx = 0; rIdx < maneRings.length; rIdx++) {
        const ring = maneRings[rIdx];
        for (let k = 0; k < ring.count; k++) {
            const ang = (k / ring.count) * Math.PI * 2 + rIdx * 0.34;
            const info = neckRes.evalNeckSurfaceAt(ring.u, ang, -0.014 * S);
            const jitter = (rand() - 0.5) * 0.14;
            const tuftLen = ring.len * (1 + jitter);
            const dirX = Math.sin(ang);
            const dirY = Math.cos(ang);
            const pts = [
                [0, 0, 0],
                [dirX * tuftLen * 0.42, dirY * tuftLen * 0.36, -tuftLen * 0.46],
                [dirX * tuftLen * 0.62, dirY * tuftLen * 0.48, -tuftLen * 0.96]
            ];
            const tuftGeo = makeTaperedTube(pts, [ring.rBase, ring.rBase * 0.78, 0.008 * S], 5, 5, {
                profile: 'blade_lock', aspect: 0.72
            });
            const tuftMat = (rIdx === 0 && k % 2 === 1) ? matCoat : matMane;
            const tuft = makeMesh(`frostmane_tuft_${rIdx}_${k}`, tuftGeo, tuftMat);
            tuft.position.set(...info.localPos);
            info.bone.add(tuft);
        }
    }

    // Crystalline ice shards emerging from the upper frostmane collar
    if (L.frostTier >= 1) {
        const shardAngles = [0, 0.56, -0.56, 1.12, -1.12];
        const useCount = L.frostTier >= 2 ? 5 : 3;
        for (let i = 0; i < useCount; i++) {
            const ang = shardAngles[i];
            const info = neckRes.evalNeckSurfaceAt(0.36 + (i === 0 ? 0.12 : 0), ang, -0.012 * S);
            const sLen = (0.17 + (i === 0 ? 0.05 : 0) + (L.frostTier >= 3 ? 0.04 : 0)) * L.maneScale * S;
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(sLen, 0.032 * S, 0.042 * S, 0.024 * S, 0.26)));
            const shard = makeMesh(`mane_ice_shard_${i + 1}`, shardGeo, matIce);
            shard.position.set(...info.localPos);
            shard.rotation.set(-0.74, -ang * 0.35, -ang * 0.65);
            info.bone.add(shard);
        }
    }

    // Head Pivot + Feline Craniofacial Assembly
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.12, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('leopard_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matCoat, primary: matCoat, trim: matRosette, horn: matIce, nostril: matRosette, gum: matGum, teeth: matIvory },
        { faceHost: headOffset, archetypeRole: 'feline', irisColor: coreHex, pupilShape: 'slit', hasArticulatedJaw: true, fangPairs: 2, jawOpenRatio: 0.0 }
    );

    // Sculpted Rounded Snow-Leopard Ears (with asymmetric frost cuff on left ear)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 48, -0.008 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-20, 20] }
        });
        const outerGeo = makeSmoothBlob(0.052 * S, { wSeg: 7, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 1.05, scaleZ: 0.42, seed: sgn > 0 ? 71 : 79 });
        const outerEar = makeMesh(`ear_outer_${side}`, outerGeo, matCoat);
        outerEar.position.set(sgn * 0.010 * S, 0.038 * S, -0.006 * S);
        outerEar.rotation.set(-0.18, sgn * 0.28, -sgn * 0.24);
        earPivot.add(outerEar);

        const backSpotGeo = makeSmoothBlob(0.036 * S, { wSeg: 6, hSeg: 5, scaleX: 0.82, scaleY: 0.92, scaleZ: 0.28 });
        const backSpot = makeMesh(`ear_back_${side}`, backSpotGeo, matRosette);
        backSpot.position.set(sgn * 0.012 * S, 0.036 * S, -0.016 * S);
        backSpot.rotation.set(-0.18, sgn * 0.28, -sgn * 0.24);
        earPivot.add(backSpot);

        const innerGeo = makeSmoothBlob(0.032 * S, { wSeg: 6, hSeg: 5, scaleX: 0.72, scaleY: 0.86, scaleZ: 0.24 });
        const innerEar = makeMesh(`ear_inner_${side}`, innerGeo, matBelly);
        innerEar.position.set(sgn * 0.008 * S, 0.034 * S, 0.004 * S);
        innerEar.rotation.set(-0.18, sgn * 0.28, -sgn * 0.24);
        earPivot.add(innerEar);

        // Hero Asymmetric Accent #2: Frost-silver ear cuff on left ear
        if (side === 'l' && L.frostTier >= 1) {
            const cuffGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.026 * S, 0.005 * S, 1, 2.5);
            const cuff = makeMesh('ear_frost_cuff_l', cuffGeo, matMetal);
            cuff.position.set(0.036 * S, 0.044 * S, -0.004 * S);
            cuff.rotation.set(0, 0.25, -0.32);
            earPivot.add(cuff);
        }
    }

    // Cheek fur ruffs framing the feline face
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 102, -0.006 * S);
        const pts = [
            [0, 0, 0],
            [sgn * 0.045 * S, -0.022 * S, -0.038 * S],
            [sgn * 0.068 * S, -0.036 * S, -0.088 * S]
        ];
        const cheekGeo = makeTaperedTube(pts, [0.032 * S, 0.024 * S, 0.006 * S], 5, 5, { profile: 'blade_lock', aspect: 0.75 });
        const cheekTuft = makeMesh(`cheek_ruff_${side}`, cheekGeo, matMane);
        cheekTuft.position.set(...cheekPt);
        headOffset.add(cheekTuft);
    }

    // Conformed Frost-Silver Brow Coronet & Forehead Crystal Gem (Tier >= 2)
    if (L.frostTier >= 2) {
        const coronetGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.52, clearance: 0.010 * S, thickness: 0.012 * S, spanAngleDeg: 64, crestHeight: 0.006 * S
        });
        headOffset.add(markNamedPart(makeMesh('frost_brow_coronet', coronetGeo, matMetal)));
    }
    if (L.frostTier >= 1) {
        const gemOff = L.frostTier >= 2 ? 0.032 * S : 0.008 * S;
        const browPt = evalCreatureHeadPoint(headSpec, 0.36, 0, gemOff);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(0.056 * S, 0.020 * S, 0.026 * S, 0.018 * S, 0.35)));
        const browGem = makeMesh('frost_brow_gem', gemGeo, matCore);
        browGem.position.set(...browPt);
        browGem.rotation.set(-0.35, 0, 0);
        headOffset.add(browGem);
    }

    // ---- 3. Four 3-Bone Digitigrade Feline Limbs + Sculpted Paws ----
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? 2 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.052 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.095 : 0.105) * S,
                rJoint: 0.064 * S,
                rEnd: 0.050 * S,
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'feline_paw', {
                primary: matCoat, claw: L.frostTier >= 1 ? matIce : matIvory, pad: matRosette
            }, { scale: S * 1.06 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (L.frostTier >= 2) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.48, yEndFrac: 0.88,
                    clearance: 0.012 * S, flareTop: 0.015 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`frost_bracer_${prefix}${side}`, cuffGeo, matMetal));
            }
        }
    }

    // ---- 4. Nine-Tailed Plush Frostmane Tail Fan (Staggered Roots, 2 Bones/Tail <= 44 Total Bones) ----
    const midIdx = Math.floor(L.tailCount / 2);
    const sCroup = torsoSpec.evalAtZ(-L.halfL * 0.82);

    // Center hero tail via buildCreatureTail (2 bones)
    const centerTailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'leopard_tail_center',
        pivotName: 'tail_pivot', bonePrefix: 'tail', boneCount: 2,
        zAttach: -L.halfL * 0.82, tubularSeg: 10, radialSeg: 7,
        points: [
            [0, 0, 0],
            [0, 0.24 * S, -L.tailBaseLen * 0.36],
            [0, 0.48 * S, -L.tailBaseLen * 0.72],
            [0, 0.38 * S, -L.tailBaseLen * 1.04]
        ],
        radii: [0.056 * S, 0.088 * S, 0.084 * S, 0.034 * S]
    });
    for (const tb of centerTailRes.bones) {
        registerJoint(tb, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tipPlumeGeo = makeSmoothBlob(0.054 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 0.9, scaleY: 0.9, scaleZ: 1.45, seed: 101 });
    const centerTip = makeMesh('tail_tip_center', tipPlumeGeo, L.frostTier >= 1 ? matIce : matMane);
    centerTip.position.set(...centerTailRes.caudalAnchorLocal);
    centerTailRes.tipBone.add(centerTip);

    // Tier 3 frost halo ring framing the central spirit tail
    if (L.frostTier >= 3) {
        const ringPts = [];
        for (let a = 0; a <= 12; a++) {
            const th = (a / 12) * Math.PI * 2;
            ringPts.push([Math.cos(th) * 0.14 * S, Math.sin(th) * 0.14 * S, 0]);
        }
        const haloGeo = makeTaperedTube(ringPts, 0.012 * S, 12, 5, { closed: true });
        const haloMesh = makeMesh('tail_frost_halo', haloGeo, matCore);
        haloMesh.position.set(centerTailRes.caudalAnchorLocal[0], centerTailRes.caudalAnchorLocal[1], centerTailRes.caudalAnchorLocal[2] + 0.06 * S);
        centerTailRes.tipBone.add(haloMesh);
    }

    // Surrounding fanned tails (direct 2-bone makeSkinnedTube under bodyPivot to keep unified skeleton <= 44 bones)
    for (let i = 0; i < L.tailCount; i++) {
        if (i === midIdx) continue;
        const offsetIdx = i - midIdx;
        const tNorm = offsetIdx / Math.max(1, midIdx); // -1 .. +1
        const absN = Math.abs(tNorm);
        const sgn = tNorm >= 0 ? 1 : -1;
        const tierLift = (Math.abs(offsetIdx) % 2 === 1) ? 0.045 * S : -0.020 * S;

        const rootX = sgn * sCroup.rx * (0.20 + absN * 0.42);
        const rootY = sCroup.cy + sCroup.ry * (0.22 - absN * 0.18) + tierLift * 0.45;
        const rootZ = -L.halfL * (0.76 - absN * 0.06);

        const fanLen = L.tailBaseLen * (0.96 - absN * 0.14);
        const spreadX = sgn * (0.18 + absN * 0.56) * S;
        const archY = (0.42 - absN * 0.24) * S + tierLift;

        const pts = [
            [rootX, rootY, rootZ + 0.04 * S],
            [rootX + spreadX * 0.34, rootY + archY * 0.48, rootZ - fanLen * 0.34],
            [rootX + spreadX * 0.80, rootY + archY * 0.96, rootZ - fanLen * 0.68],
            [rootX + spreadX * 1.06, rootY + archY * 0.72, rootZ - fanLen * 0.96]
        ];
        const radii = [0.046 * S, 0.076 * S, 0.072 * S, 0.028 * S];
        const fanMat = (Math.abs(offsetIdx) % 2 === 1) ? matMane : matCoat;
        const fanRes = makeSkinnedTube(`leopard_tail_fan_${i + 1}`, pts, radii, fanMat, {
            boneCount: 2, bonePrefix: `tail_fan_${i + 1}`, parent: bodyPivot,
            tubularSeg: 10, radialSeg: 7
        });
        registerJoint(fanRes.bones[0], {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 26], y: [-30, 30] }
        });

        // Sculpted frost-crystal or fluffy fur tip on each outer tail
        const tipMat = (L.frostTier >= 1 && Math.abs(offsetIdx) % 2 === 1) ? matIce : (L.frostTier >= 2 && absN > 0.7 ? matCore : matBelly);
        const outerTipGeo = (L.frostTier >= 1 && Math.abs(offsetIdx) % 2 === 1)
            ? bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.044 * S, { wSeg: 6, hSeg: 5, scaleX: 0.85, scaleY: 0.85, scaleZ: 1.5, seed: 110 + i })))
            : makeSmoothBlob(0.046 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 0.88, scaleY: 0.88, scaleZ: 1.38, seed: 120 + i });
        const outerTip = makeMesh(`tail_tip_fan_${i + 1}`, outerTipGeo, tipMat);
        outerTip.position.set(...fanRes.tipLocalPos);
        fanRes.tipBone.add(outerTip);
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(0, 0, 0.024 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.13 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', faceRes?.jawPivot || headOffset, faceRes?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_leopard_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_leopard_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            tailLength: Number(L.tailBaseLen.toFixed(4))
        }
    });
}