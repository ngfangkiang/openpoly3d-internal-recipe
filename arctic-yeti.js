// Asset: arctic_yeti | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi
// Hero Asymmetry: diagonal frost-leather bandolier, left hip pouch, optional broken brawler horn

export const meta = {
    id: 'arctic_yeti',
    name: 'Arctic Yeti',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'monster', 'yeti', 'arctic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_white', options: ['glacier_white', 'frostbite_slate', 'midnight_tundra'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.26, min: 1.08, max: 1.38, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hornStyle: { type: 'select', group: 'structure', default: 'curved_ram', options: ['curved_ram', 'broken_brawler', 'frost_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Yeti', values: { colorway: 'glacier_white', accentColor: '', buildWidth: 1.26, pauldronsTier: 2, hornStyle: 'curved_ram', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Yeti', values: { colorway: 'glacier_white', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, hornStyle: 'broken_brawler', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Frost Titan', values: { colorway: 'frostbite_slate', accentColor: '', buildWidth: 1.38, pauldronsTier: 3, hornStyle: 'frost_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Aurora Stalker', values: { colorway: 'midnight_tundra', accentColor: '#00E5FF', buildWidth: 1.26, pauldronsTier: 3, hornStyle: 'curved_ram', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Summit Brawler', values: { colorway: 'frostbite_slate', accentColor: '#FF9E2C', buildWidth: 1.20, pauldronsTier: 2, hornStyle: 'broken_brawler', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['glacier_ice_club', 'arctic_fur_cloak', 'frozen_totem_shrine', 'tundra_ice_cave'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead,
        mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, evalVinylHeadPoint,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_white', 'frostbite_slate', 'midnight_tundra'], 'glacier_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.38, 1.26);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hornStyle = pick(options.hornStyle, ['curved_ram', 'broken_brawler', 'frost_crown'], 'curved_ram');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hornStyle, nightMode, scale: S });

    const PALETTES = {
        glacier_white: { fur: '#EEF5FB', furDeep: '#DCE8F2', skin: '#7BA7C7', leather: '#5A3A22', horn: '#D8CCB8', metal: '#D4A24C', ice: '#6BE6FF', eye: '#00E5FF' },
        frostbite_slate: { fur: '#CEDBE8', furDeep: '#AEBFD2', skin: '#6789A6', leather: '#4B3322', horn: '#C7BDA8', metal: '#A8B6C4', ice: '#4FD1FF', eye: '#FF9E2C' },
        midnight_tundra: { fur: '#3E4E66', furDeep: '#2C384B', skin: '#587492', leather: '#332520', horn: '#9EA8B5', metal: '#8897A8', ice: '#00E5FF', eye: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.glacier_white;
    const iceHex = resolveHex(accentColor, pal.ice);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.224 * S,
        headRz: 0.208 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.208 * S * buildWidth,
        upperArmLen: 0.24 * S,
        lowerArmLen: 0.23 * S,
        hipSpreadX: 0.105 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.31 * S,
        soleH: 0.048 * S
    });

    const matFur = makeMat('mat_yeti_fur', 'primary_surface', {
        color: pal.fur, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'cool', aoBottom: 0.72
    });
    const matFurDeep = makeMat('mat_yeti_fur_deep', 'cloth_accent', {
        color: pal.furDeep, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'cool', aoBottom: 0.70
    });
    const matSkin = makeMat('mat_yeti_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.46, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matLeather = makeMat('mat_yeti_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matHorn = makeMat('mat_yeti_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone'
    });
    const matMetal = makeMat('mat_yeti_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30
    });
    const matIce = makeMat('mat_yeti_ice', 'emissive_core', {
        color: iceHex, roughness: 0.14, metalness: 0.12,
        emissive: iceHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: iceHex, dayEmissiveIntensity: 0.18,
        nightEmissive: iceHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_yeti_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#253344';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = iceHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = w * 0.036;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang) * rOuter * 0.66, cy + Math.sin(ang) * rOuter * 0.66);
            ctx.stroke();
        }
        ctx.fillStyle = iceHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.15,
        emissive: iceHex, emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: iceHex, dayEmissiveIntensity: 0.12,
        nightEmissive: iceHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_white;
        const g = rHex(applied.accentColor, p.ice);
        if (matByName.mat_yeti_fur) matByName.mat_yeti_fur.color.set(p.fur);
        if (matByName.mat_yeti_fur_deep) matByName.mat_yeti_fur_deep.color.set(p.furDeep);
        if (matByName.mat_yeti_skin) matByName.mat_yeti_skin.color.set(p.skin);
        if (matByName.mat_yeti_leather) matByName.mat_yeti_leather.color.set(p.leather);
        if (matByName.mat_yeti_horn) matByName.mat_yeti_horn.color.set(p.horn);
        if (matByName.mat_yeti_metal) matByName.mat_yeti_metal.color.set(p.metal);
        if (matByName.mat_yeti_ice) {
            matByName.mat_yeti_ice.color.set(g);
            setDayEmissive(matByName.mat_yeti_ice, g, 0.18);
            setNightEmissive(matByName.mat_yeti_ice, g, 1.35);
        }
        if (matByName.mat_yeti_rune_decal) {
            setDayEmissive(matByName.mat_yeti_rune_decal, g, 0.12);
            setNightEmissive(matByName.mat_yeti_rune_decal, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.86, hipFlare: 1.04
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.076 * S * 1.3);
    const pelvisWrap = makeMesh(
        'pelvis_wrap',
        makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.046 * S, 2, 2.35, 1.0),
        matFurDeep
    );
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);

    const torsoMesh = markNamedPart(makeMesh('yeti_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const furMantle = markNamedPart(makeMesh(
        'yeti_fur_mantle',
        makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.96, {
            clearance: 0.018 * S, thickness: 0.022 * S, hemFlare: 0.030 * S, openFrontDeg: 28, lapelFlare: 0.014 * S
        }),
        matFur
    ));
    trunk.torsoPivot.add(furMantle);

    const chestTuft = makeMesh(
        'yeti_chest_tuft',
        makeSmoothBlob(0.11 * S, { scaleX: 1.32 * (buildWidth / 1.26), scaleY: 0.92, scaleZ: 0.55, amp: 0.14, freq: 3.6, seed: 11 }),
        matFur
    );
    const chestFrontPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, -0.010 * S);
    chestTuft.position.set(0, trunk.toUpperTorsoY(chestFrontPt[1]), chestFrontPt[2]);
    trunk.upperTorsoHost.add(chestTuft);

    const beltMesh = markNamedPart(makeMesh(
        'yeti_belt',
        makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S }),
        matLeather
    ));
    trunk.torsoPivot.add(beltMesh);

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrame = makeMesh(
        'yeti_belt_buckle',
        makeRoundedBox(0.078 * S, 0.068 * S, 0.028 * S, 0.012 * S, 2, 2.4),
        matMetal
    );
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleGem = makeMesh(
        'yeti_belt_gem',
        bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.022 * S, { wSeg: 6, hSeg: 5, scaleX: 1.0, scaleY: 1.18, scaleZ: 0.65, amp: 0.05, seed: 4 })), 0.14),
        matIce,
        false
    );
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.016 * S);
    trunk.torsoPivot.add(buckleGem);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.32, 0.012 * S);
    const hipPouch = markNamedPart(makeMesh(
        'yeti_hip_pouch_l',
        makeRoundedBox(0.072 * S, 0.088 * S, 0.056 * S, 0.016 * S, 2, 2.3),
        matLeather
    ));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.set(0, 1.32, 0.12);
    trunk.torsoPivot.add(hipPouch);

    const pouchClasp = makeMesh(
        'yeti_hip_pouch_clasp',
        makeRoundedBox(0.022 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.5),
        matMetal,
        false
    );
    pouchClasp.position.set(pouchPos[0] + 0.032 * S, pouchPos[1] + 0.014 * S, pouchPos[2] + 0.006 * S);
    trunk.torsoPivot.add(pouchClasp);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.105 * S, -1.30, 0.006 * S);
    const bandolier = markNamedPart(makeMesh(
        'yeti_bandolier',
        makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
            mode: 'cross_chest', inBackMountSpace: false, clearance: 0.024 * S, strapWidth: 0.048 * S, strapThick: 0.014 * S
        }),
        matLeather
    ));
    trunk.torsoPivot.add(bandolier);

    const amuletPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.22, 0.024 * S);
    const amuletRing = makeMesh(
        'yeti_bandolier_ring',
        new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 16),
        matMetal
    );
    amuletRing.position.set(amuletPt[0], amuletPt[1], amuletPt[2]);
    amuletRing.rotation.set(0.10, 0.22, 0);
    trunk.torsoPivot.add(amuletRing);

    const amuletFang = makeMesh(
        'yeti_bandolier_fang',
        makeTaperedTube([[0, 0, 0], [0.006 * S, -0.036 * S, 0.010 * S], [0.002 * S, -0.072 * S, 0.002 * S]], [0.012 * S, 0.009 * S, 0.002 * S], 8, 8),
        matHorn
    );
    amuletFang.position.set(amuletPt[0], amuletPt[1] - 0.016 * S, amuletPt[2] + 0.006 * S);
    trunk.torsoPivot.add(amuletFang);

    const backCenterPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.60, Math.PI, 0.012 * S);
    const backDiscGeo = makeLatheProfile([
        [0, -0.016 * S], [0.095 * S, -0.016 * S], [0.102 * S, -0.006 * S],
        [0.102 * S, 0.008 * S], [0.092 * S, 0.018 * S], [0, 0.018 * S]
    ], 18);
    backDiscGeo.rotateX(Math.PI * 0.5);
    const backTotem = markNamedPart(makeMesh('yeti_back_totem', backDiscGeo, matLeather));
    backTotem.position.set(0, trunk.toUpperTorsoY(backCenterPt[1]), backCenterPt[2] - 0.012 * S);
    trunk.upperTorsoHost.add(backTotem);

    mountSurfaceDecal('decal_yeti_back_rune', backTotem, matRuneDecal, [0.16 * S, 0.16 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const backRuff = makeMesh(
        'yeti_back_fur_ruff',
        makeSmoothBlob(0.125 * S, { scaleX: 1.55 * (buildWidth / 1.26), scaleY: 0.72, scaleZ: 0.58, amp: 0.15, freq: 3.4, seed: 23 }),
        matFur
    );
    const backTopPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI, 0.004 * S);
    backRuff.position.set(0, trunk.toUpperTorsoY(backTopPt[1]), backTopPt[2]);
    trunk.upperTorsoHost.add(backRuff);

    if (pauldronsTier >= 3) {
        for (const [idx, dx] of [-0.075 * S, 0, 0.075 * S].entries()) {
            const hSpike = (idx === 1 ? 0.145 : 0.108) * S;
            const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
                [[0, 0, 0], [dx * 0.25, hSpike * 0.55, -0.032 * S], [dx * 0.45, hSpike, -0.068 * S]],
                [0.026 * S, 0.018 * S, 0.003 * S], 6, 6
            )), 0.16);
            const spikeMesh = makeMesh(`yeti_dorsal_ice_${idx}`, spikeGeo, matIce);
            spikeMesh.position.set(dx, trunk.toUpperTorsoY(L.torsoH * 0.84), backTopPt[2] - 0.010 * S);
            trunk.upperTorsoHost.add(spikeMesh);
        }
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.064 * S, 0.072 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    for (const [idx, ang] of [-1.25, 0, 1.25].entries()) {
        const ruff = makeMesh(
            `yeti_neck_ruff_${idx}`,
            makeSmoothBlob(0.068 * S, { scaleX: 1.25, scaleY: 0.72, scaleZ: 0.92, amp: 0.16, freq: 3.5, seed: 30 + idx }),
            matFur
        );
        ruff.position.set(Math.sin(ang) * 0.088 * S, trunk.toUpperTorsoY(L.torsoH - 0.010 * S), Math.cos(ang) * 0.076 * S);
        trunk.upperTorsoHost.add(ruff);
    }

    const headMesh = markNamedPart(makeMesh('yeti_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: eyeHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22
        });
    }

    const browPts = [-36, -18, 0, 18, 36].map((az) => {
        const pt = evalVinylHeadPoint(L.headH, az, az === 0 ? 11 : 15, 0.012 * S);
        return [pt[0], pt[1] + L.headH * 0.46, pt[2]];
    });
    const browRidge = markNamedPart(makeMesh(
        'yeti_brow_ridge',
        makeTaperedTube(browPts, [0.020 * S, 0.030 * S, 0.028 * S, 0.030 * S, 0.020 * S], 12, 8),
        matFur
    ));
    trunk.headPivot.add(browRidge);

    const beardPt = evalVinylHeadPoint(L.headH, 0, -56, 0.008 * S);
    const beardMesh = makeMesh(
        'yeti_beard_tuft',
        makeSmoothBlob(0.085 * S, { scaleX: 1.48, scaleY: 0.78, scaleZ: 0.68, amp: 0.16, freq: 3.4, seed: 41 }),
        matFur
    );
    beardMesh.position.set(beardPt[0], beardPt[1] + L.headH * 0.46 - 0.012 * S, beardPt[2] + 0.010 * S);
    trunk.headPivot.add(beardMesh);

    for (const sgn of [-1, 1]) {
        const cheekPt = evalVinylHeadPoint(L.headH, sgn * 56, -18, 0.006 * S);
        const cheekTuft = makeMesh(
            `yeti_cheek_fur_${sgn > 0 ? 'l' : 'r'}`,
            makeSmoothBlob(0.068 * S, { scaleX: 0.88, scaleY: 1.12, scaleZ: 0.85, amp: 0.16, freq: 3.8, seed: sgn > 0 ? 52 : 53 }),
            matFur
        );
        cheekTuft.position.set(cheekPt[0], cheekPt[1] + L.headH * 0.46, cheekPt[2]);
        trunk.headPivot.add(cheekTuft);
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matSkin, teeth: matHorn },
        {
            headH: L.headH,
            noseStyle: roleProfile.noseStyle,
            mouthStyle: roleProfile.mouthStyle,
            extraFeatureMeshes: [{ mesh: beardMesh, partRole: 'beard' }]
        }
    );

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matFur, {
        hasAhoge: false, crownExpand: 1.12, sideExpand: 1.09, backExpand: 1.12
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 84, -2, -0.010 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-18, 18], z: [-15, 15] }
        });
        const earMesh = makeMesh(
            `yeti_ear_${side}`,
            makeRoundedBox(0.052 * S, 0.072 * S, 0.032 * S, 0.014 * S, 2, 2.3),
            matSkin
        );
        earMesh.position.set(sgn * 0.022 * S, 0.008 * S, -0.004 * S);
        earMesh.rotation.set(0, -sgn * 0.25, -sgn * 0.18);
        earPivot.add(earMesh);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hornBase = evalVinylHeadPoint(L.headH, sgn * 48, 42, -0.012 * S);
        const hOrigin = [hornBase[0], hornBase[1] + L.headH * 0.46, hornBase[2]];
        const isBrokenRight = hornStyle === 'broken_brawler' && side === 'r';
        const hornPts = isBrokenRight
            ? [[0, 0, 0], [sgn * 0.048 * S, 0.036 * S, 0.016 * S], [sgn * 0.078 * S, 0.052 * S, 0.024 * S]]
            : [
                [0, 0, 0],
                [sgn * 0.056 * S, 0.046 * S, 0.012 * S],
                [sgn * 0.110 * S, 0.068 * S, 0.042 * S],
                [sgn * 0.122 * S, 0.120 * S, 0.078 * S],
                [sgn * 0.094 * S, 0.168 * S, 0.094 * S]
            ];
        const hornRadii = isBrokenRight
            ? [0.036 * S, 0.028 * S, 0.022 * S]
            : [0.036 * S, 0.030 * S, 0.024 * S, 0.016 * S, 0.004 * S];
        const hornMesh = markNamedPart(makeMesh(
            `yeti_horn_${side}`,
            makeTaperedTube(hornPts, hornRadii, 12, 10),
            matHorn
        ));
        hornMesh.position.set(hOrigin[0], hOrigin[1], hOrigin[2]);
        trunk.headPivot.add(hornMesh);

        const hornCollar = makeMesh(
            `yeti_horn_ring_${side}`,
            new THREE.TorusGeometry(0.038 * S, 0.010 * S, 8, 14),
            matMetal
        );
        hornCollar.position.set(hOrigin[0] + sgn * 0.014 * S, hOrigin[1] + 0.012 * S, hOrigin[2] + 0.004 * S);
        hornCollar.rotation.set(0.35, -sgn * 0.72, -sgn * 0.45);
        trunk.headPivot.add(hornCollar);
    }

    if (hornStyle === 'frost_crown') {
        for (const [idx, az] of [-22, 0, 22].entries()) {
            const cPt = evalVinylHeadPoint(L.headH, az, 58, -0.006 * S);
            const cH = (idx === 1 ? 0.115 : 0.082) * S;
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
                [[0, 0, 0], [0, cH * 0.55, 0.010 * S], [0, cH, 0.018 * S]],
                [0.022 * S, 0.016 * S, 0.002 * S], 6, 6
            )), 0.18);
            const cMesh = makeMesh(`yeti_frost_crown_${idx}`, cGeo, matIce);
            cMesh.position.set(cPt[0], cPt[1] + L.headH * 0.46, cPt[2]);
            cMesh.rotation.set(0.18, (az * Math.PI) / 180, -(az * Math.PI) / 260);
            trunk.headPivot.add(cMesh);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFur, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.072 * S, rJoint: 0.064 * S, rEnd: 0.056 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.lowerAttachFrame.add(makeMesh(
            `arm_fur_cuff_${side}`,
            makeConformedLimbCuff(arm, { yStartFrac: 0.08, yEndFrac: 0.62, clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.010 * S }),
            matFurDeep
        ));
        arm.lowerAttachFrame.add(makeMesh(
            `wrist_wrap_${side}`,
            makeConformedLimbCuff(arm, { yStartFrac: 0.64, yEndFrac: 0.94, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S }),
            matLeather
        ));

        const wristStud = makeMesh(
            `wrist_stud_${side}`,
            makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.4),
            matMetal,
            false
        );
        wristStud.position.set(sgn * 0.068 * S, -L.lowerArmLen * 0.78, 0.016 * S);
        arm.lowerAttachFrame.add(wristStud);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.14
        });
        for (const [ci, cz] of [-0.018 * S, 0, 0.018 * S].entries()) {
            const claw = makeMesh(
                `hand_claw_${side}_${ci}`,
                makeTaperedTube([[0, 0, 0], [0, -0.026 * S, 0.012 * S]], [0.009 * S, 0.002 * S], 6, 6),
                matHorn,
                false
            );
            claw.position.set(mitten.gripLocalPos[0] + sgn * 0.014 * S, mitten.gripLocalPos[1] - 0.032 * S, mitten.gripLocalPos[2] + cz + 0.018 * S);
            mitten.host.add(claw);
        }

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.040 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
                }
            );
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeCurvedPatch(
                pW, 0.145 * S, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.72 }
            )), 0.16);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, pauldronsTier >= 3 ? matIce : matFurDeep));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);

            const pSpike = makeMesh(
                `pauldron_spike_${side}`,
                bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
                    [[0, 0, 0], [sgn * 0.032 * S, 0.052 * S, 0], [sgn * 0.058 * S, 0.095 * S, -0.008 * S]],
                    [0.022 * S, 0.014 * S, 0.003 * S], 6, 6
                )), 0.16),
                matIce
            );
            pSpike.position.set(sgn * (pW * 0.30), 0.032 * S, 0);
            pPivot.add(pSpike);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFur, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.078 * S, rJoint: 0.066 * S, rEnd: 0.058 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true, profile: 'anatomical_leg', lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        leg.lowerAttachFrame.add(makeMesh(
            `shin_fur_cuff_${side}`,
            makeConformedLimbCuff(leg, { yStartFrac: 0.38, yEndFrac: 0.86, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.016 * S }),
            matFurDeep
        ));

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(
            side, footPivot ?? leg.lowerAttachFrame,
            { leather: matLeather, sole: matSkin, hardware: matMetal },
            { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true }
        );
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.015 * S, -L.torsoD * 0.44], {
        role: 'tail_base', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 32], y: [-32, 32] }
    });
    const tailRig = makeSkinnedTube(
        'yeti_tail',
        [[0, 0, 0.02 * S], [0, -0.02 * S, -0.07 * S], [0, -0.04 * S, -0.16 * S], [0, -0.01 * S, -0.23 * S]],
        [0.054 * S, 0.058 * S, 0.048 * S, 0.026 * S],
        matFur,
        { boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 10, radialSeg: 8 }
    );
    for (const [bi, bone] of tailRig.bones.entries()) {
        registerJoint(bone, {
            role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 28], y: [-30 - bi * 4, 30 + bi * 4] }
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.01 * S, 0.14 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0], pouchPos[1], pouchPos[2]], [0, 1.32, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_yeti_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}