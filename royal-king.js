// Asset: royal_king | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Sovereign medieval king in unified vinyl_chibi proportions with articulated pauldrons, 3 crown tiers & royal cape.
// Skeleton: biped_humanoid (lite_11 / standard_15 ready) | Faceted heraldic hardware & 6-channel facial morphs.

export const meta = {
    id: 'royal_king',
    name: 'Royal King',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'king', 'royal', 'medieval', 'paladin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_sovereign', options: ['crimson_sovereign', 'sapphire_monarch', 'obsidian_emperor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'imperial_crown', options: ['imperial_crown', 'battle_crown', 'royal_circlet'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Sovereign',
            values: { colorway: 'crimson_sovereign', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'imperial_crown', hasCape: true, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Prince',
            values: { colorway: 'crimson_sovereign', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'royal_circlet', hasCape: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Monarch',
            values: { colorway: 'sapphire_monarch', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'imperial_crown', hasCape: true, scale: 1.2 }
        },
        night_or_state: {
            label: 'Obsidian Emperor',
            values: { colorway: 'obsidian_emperor', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'battle_crown', hasCape: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Battle King',
            values: { colorway: 'sapphire_monarch', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'battle_crown', hasCape: false, scale: 0.95 }
        }
    },
    relatedAssets: ['royal_scepter_mace', 'heraldic_kite_shield', 'gilded_throne_chair', 'medieval_castle_keep'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, bindAutoSkinByAxis,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_sovereign', 'sapphire_monarch', 'obsidian_emperor'], 'crimson_sovereign');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['imperial_crown', 'battle_crown', 'royal_circlet'], 'imperial_crown');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        crimson_sovereign: {
            tunic: '#B8293D', cape: '#9E1F32', armor: '#B8C4D0', gold: '#D8A648',
            leather: '#523420', ermine: '#FFF6E5', skin: '#F4C6A8', hair: '#4A362B',
            iron: '#3A414A', gem: '#FF3B6B', sash: '#D4A24C'
        },
        sapphire_monarch: {
            tunic: '#2458B3', cape: '#1D448C', armor: '#C4CFD9', gold: '#E0B24C',
            leather: '#483224', ermine: '#F7F4EC', skin: '#F2C1A0', hair: '#5A4A3E',
            iron: '#363E4A', gem: '#00E5FF', sash: '#C93B4B'
        },
        obsidian_emperor: {
            tunic: '#2B3140', cape: '#3B2038', armor: '#4B5363', gold: '#C89B42',
            leather: '#262228', ermine: '#E6E2DC', skin: '#EBC0A4', hair: '#2E323C',
            iron: '#242932', gem: '#00E5FF', sash: '#7A2848'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_sovereign;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rCrown: 0.168 * S,
        crownBaseY: 0.42 * S * 0.81
    });

    const matSkin = makeMat('mat_king_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_king_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matTunic = makeMat('mat_king_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_king_cape', 'cloth_accent', { color: pal.cape, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_king_sash', 'cloth_accent', { color: pal.sash, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold' });
    const matErmine = makeMat('mat_king_ermine', 'secondary_trim', { color: pal.ermine, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_king_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_king_armor', 'metal_hardware', { color: pal.armor, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matGold = makeMat('mat_king_gold', 'metal_hardware', { color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matDarkIron = makeMat('mat_king_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82 });
    const matHair = makeMat('mat_king_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matParchment = makeMat('mat_king_parchment', 'secondary_trim', { color: '#EAD8B1', roughness: 0.86, metalness: 0.0 });
    const matGem = makeMat('mat_king_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.12,
        emissive: gemHex,
        emissiveIntensity: nightMode || colorway === 'obsidian_emperor' ? 1.25 : 0.28,
        dayEmissive: gemHex,
        dayEmissiveIntensity: colorway === 'obsidian_emperor' ? 0.65 : 0.28,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const heraldryDecalMat = makeCanvasDecal('decal_king_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.tunic,
            primaryColor: pal.gold,
            accentColor: gemHex,
            transparentBg: false
        });
    }, { size: 512, clipCircle: true, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_sovereign;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_king_tunic) matByName.mat_king_tunic.color.set(p.tunic);
        if (matByName.mat_king_cape) matByName.mat_king_cape.color.set(p.cape);
        if (matByName.mat_king_sash) matByName.mat_king_sash.color.set(p.sash);
        if (matByName.mat_king_armor) matByName.mat_king_armor.color.set(p.armor);
        if (matByName.mat_king_gold) matByName.mat_king_gold.color.set(p.gold);
        if (matByName.mat_king_leather) matByName.mat_king_leather.color.set(p.leather);
        if (matByName.mat_king_ermine) matByName.mat_king_ermine.color.set(p.ermine);
        if (matByName.mat_king_hair) matByName.mat_king_hair.color.set(p.hair);
        if (matByName.mat_king_iron) matByName.mat_king_iron.color.set(p.iron);
        if (matByName.mat_king_gem) {
            matByName.mat_king_gem.color.set(g);
            setDayEmissive(matByName.mat_king_gem, g, applied.colorway === 'obsidian_emperor' ? 0.65 : 0.28);
            setNightEmissive(matByName.mat_king_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('king_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S,
        thickness: 0.016 * S,
        hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, {
        isArmorPlate: true,
        clearance: 0.008 * S,
        thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('royal_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.138 * S, {
        overOuterGarment: true,
        thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.002 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.058 * S, 0.024 * S, 0.01 * S, 2, 2.4), 0.12);
    const buckleMesh = makeMesh('royal_belt_buckle', buckleGeo, matGold);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const beltGem = makeMesh('royal_belt_gem', beltGemGeo, matGem, false);
    beltGem.scale.set(1.0, 1.15, 0.65);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const medallionPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0, 0.004 * S);
    const rMedallion = 0.044 * S;
    const medallionGeo = makeLatheProfile([
        [0, 0],
        [rMedallion, 0],
        [rMedallion * 1.04, 0.008 * S],
        [rMedallion * 0.92, 0.016 * S],
        [0, 0.016 * S]
    ], 18);
    medallionGeo.rotateX(Math.PI * 0.5);
    const chestMedallion = markNamedPart(makeMesh('chest_medallion', medallionGeo, matGold));
    chestMedallion.position.set(medallionPt[0], trunk.toUpperTorsoY(medallionPt[1]), medallionPt[2] - 0.004 * S);
    trunk.upperTorsoHost.add(chestMedallion);
    medallionGeo.dispose();
    mountSurfaceDecal('chest_heraldry_decal', chestMedallion, heraldryDecalMat, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: trunk.upperTorsoHost
    });

    const sashStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.72, 0.008 * S);
    const sashEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.82, 0.008 * S);
    const sashGeo = makeTorsoConformedStrap(torsoSpec, sashStart, sashEnd, {
        mode: 'cross_chest',
        clearance: 0.012 * S,
        strapWidth: 0.042 * S,
        strapThick: 0.012 * S,
        inBackMountSpace: false
    });
    const sashMesh = markNamedPart(makeMesh('royal_sash', sashGeo, matSash));
    trunk.torsoPivot.add(sashMesh);
    sashGeo.dispose();

    const broochPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, 0.66, 0.012 * S);
    const broochGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.009 * S], [0.018 * S, 0.015 * S], [0, 0.015 * S]
    ], 14), 0.14);
    broochGeo.rotateX(Math.PI * 0.5);
    const broochMesh = makeMesh('sash_brooch', broochGeo, matGold);
    broochMesh.position.set(broochPt[0], trunk.toUpperTorsoY(broochPt[1]), broochPt[2] - 0.004 * S);
    broochMesh.rotation.y = 0.52;
    trunk.upperTorsoHost.add(broochMesh);
    broochGeo.dispose();

    const chainPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = -1.15 + (i / 10) * 2.3;
        const dip = Math.cos(ang * 1.1) * 0.055 * S;
        const p = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88 - dip, ang, 0.012 * S);
        chainPts.push([p[0], trunk.toUpperTorsoY(p[1]), p[2]]);
    }
    const chainGeo = makeTaperedTube(chainPts, 0.011 * S, 18, 8);
    trunk.upperTorsoHost.add(makeMesh('chain_of_office', chainGeo, matGold));
    chainGeo.dispose();

    const backCrestPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI, 0.002 * S);
    const backCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.18 * S, 0.028 * S, 0.01 * S, 2, 2.3, 0.85), 0.12);
    const backCrest = makeMesh('back_spine_crest', backCrestGeo, matGold);
    backCrest.position.set(backCrestPt[0], trunk.toUpperTorsoY(backCrestPt[1]), backCrestPt[2] + 0.006 * S);
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    const pouchPt = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.48, 0.004 * S);
    const pouchGeo = makeRoundedBox(0.055 * S, 0.072 * S, 0.068 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('royal_signet_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPt[0] - 0.018 * S, pouchPt[1] - 0.012 * S, pouchPt[2]);
    pouchMesh.rotation.z = -0.14;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const scrollGeo = makeLatheProfile([
        [0, -0.042 * S], [0.013 * S, -0.042 * S], [0.014 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);
    scrollGeo.rotateX(Math.PI * 0.5);
    const scrollMesh = makeMesh('royal_decree_scroll', scrollGeo, matParchment);
    scrollMesh.position.set(pouchPt[0] - 0.024 * S, pouchPt[1] + 0.03 * S, pouchPt[2] + 0.004 * S);
    trunk.torsoPivot.add(scrollMesh);
    scrollGeo.dispose();

    const frogPt = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.48, 0.004 * S);
    const frogGeo = makeRoundedBox(0.032 * S, 0.068 * S, 0.056 * S, 0.008 * S, 2, 2.3);
    const frogMesh = makeMesh('scabbard_frog_l', frogGeo, matLeather);
    frogMesh.position.set(frogPt[0] + 0.01 * S, frogPt[1] - 0.01 * S, frogPt[2]);
    trunk.torsoPivot.add(frogMesh);
    frogGeo.dispose();

    const frogRingGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 14);
    const frogRing = makeMesh('scabbard_ring_l', frogRingGeo, matGold);
    frogRing.rotation.y = Math.PI * 0.5;
    frogRing.position.set(frogPt[0] + 0.026 * S, frogPt[1] - 0.032 * S, frogPt[2]);
    trunk.torsoPivot.add(frogRing);
    frogRingGeo.dispose();

    const tabardGeo = makeSubdividedSheet(0.145 * S * buildWidth, 0.28 * S, 0.014 * S, {
        segX: 5,
        segY: 8,
        topWidthRatio: 0.88,
        bottomWidthRatio: 1.12,
        curveZ: 0.026 * S,
        wrapCurvX: 1.1,
        pleatAmp: 0.005 * S,
        pleatCount: 2,
        centered: false
    });
    const tabardRig = bindAutoSkinByAxis('royal_tabard', tabardGeo, matTunic, {
        boneCount: 2,
        bonePrefix: 'tabard',
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: trunk.hipsPivot
    });
    tabardRig.group.position.set(0, 0.05 * S, hipSlice.rz + 0.034 * S);
    tabardGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.058 * S, 0.065 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const rCollar = 0.088 * S * (0.94 + buildWidth * 0.08);
    const collarGeo = makeLatheProfile([
        [0.056 * S, 0],
        [rCollar * 1.18, 0.004 * S],
        [rCollar * 1.24, 0.024 * S],
        [rCollar * 1.06, 0.046 * S],
        [0.062 * S, 0.044 * S],
        [0.056 * S, 0]
    ], 20);
    const ermineCollar = markNamedPart(makeMesh('ermine_neck_collar', collarGeo, matErmine));
    ermineCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(ermineCollar);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('king_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: colorway === 'obsidian_emperor' ? gemHex : '#2F6FD6',
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.35, 0.72, 0.45);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 30,
            elevationDeg: -14,
            normalOffset: -0.004 * S
        });
        blushGeo.dispose();
    }

    const beardGeo = makeSmoothBlob(0.115 * S, { wSeg: 14, hSeg: 12, amp: 0.06, freq: 2.2, scaleX: 1.12, scaleY: 0.92, scaleZ: 0.68, seed: 17 });
    const beardMesh = markNamedPart(makeMesh('royal_beard', beardGeo, matHair));
    beardMesh.position.set(0, L.headH * 0.14, L.headRz * 0.78);
    trunk.headPivot.add(beardMesh);
    beardGeo.dispose();

    const beardClaspGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.016 * S], [0.019 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const beardClasp = makeMesh('beard_gold_clasp', beardClaspGeo, matGold);
    beardClasp.position.set(0, L.headH * 0.015, L.headRz * 0.86);
    trunk.headPivot.add(beardClasp);
    beardClaspGeo.dispose();

    const mustacheMeshes = [];
    for (const sgn of [-1, 1]) {
        const mPts = [
            [sgn * 0.008 * S, L.headH * 0.26, L.headRz * 0.98],
            [sgn * 0.052 * S, L.headH * 0.245, L.headRz * 0.96],
            [sgn * 0.095 * S, L.headH * 0.22, L.headRz * 0.85],
            [sgn * 0.115 * S, L.headH * 0.255, L.headRz * 0.76]
        ];
        const mGeo = makeTaperedTube(mPts, [0.022 * S, 0.024 * S, 0.017 * S, 0.008 * S], 12, 8);
        const mMesh = makeMesh(`royal_mustache_${sgn > 0 ? 'l' : 'r'}`, mGeo, matHair);
        trunk.headPivot.add(mMesh);
        mustacheMeshes.push({ mesh: mMesh, partRole: 'beard' });
        mGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: 'stoic_line',
        extraFeatureMeshes: [{ mesh: beardMesh, partRole: 'beard' }, ...mustacheMeshes]
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: false,
        underHelmet: true
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const crownGroup = new THREE.Group();
    crownGroup.name = 'royal_headgear';
    crownGroup.position.set(0, L.crownBaseY, -0.008 * S);
    crownGroup.rotation.x = -0.08;
    trunk.headPivot.add(crownGroup);

    const rCrown = L.rCrown;
    if (headgearStyle === 'imperial_crown') {
        const bandGeo = makeLatheProfile([
            [rCrown * 0.86, 0],
            [rCrown * 1.0, 0],
            [rCrown * 1.05, 0.016 * S],
            [rCrown * 1.03, 0.052 * S],
            [rCrown * 1.09, 0.072 * S],
            [rCrown * 0.98, 0.082 * S],
            [rCrown * 0.86, 0.076 * S],
            [rCrown * 0.86, 0]
        ], 24);
        crownGroup.add(markNamedPart(makeMesh('crown_circlet_band', bandGeo, matGold)));
        bandGeo.dispose();

        const velvetCapGeo = makeLatheProfile([
            [0, 0.025 * S],
            [rCrown * 0.90, 0.025 * S],
            [rCrown * 0.92, 0.072 * S],
            [rCrown * 0.78, 0.128 * S],
            [rCrown * 0.42, 0.162 * S],
            [0, 0.172 * S]
        ], 20);
        crownGroup.add(makeMesh('crown_velvet_cap', velvetCapGeo, matTunic));
        velvetCapGeo.dispose();

        const spireShape = [
            [-0.022 * S, 0],
            [0.022 * S, 0],
            [0.015 * S, 0.036 * S],
            [0.026 * S, 0.052 * S],
            [0, 0.082 * S],
            [-0.026 * S, 0.052 * S],
            [-0.015 * S, 0.036 * S]
        ];
        const spireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spireShape, 0.014 * S, 0.003 * S, { bevelSegments: 2 }), 0.14);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const spire = makeMesh(`crown_spire_${i + 1}`, spireGeo, matGold);
            spire.position.set(Math.sin(ang) * rCrown * 0.99, 0.068 * S, Math.cos(ang) * rCrown * 0.99);
            spire.rotation.y = ang;
            crownGroup.add(spire);
        }
        spireGeo.dispose();

        for (let a = 0; a < 2; a++) {
            const rotY = a * Math.PI * 0.5;
            const archPts = [];
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const theta = -Math.PI * 0.48 + t * Math.PI * 0.96;
                const px = Math.sin(theta) * rCrown * 0.96;
                const py = 0.068 * S + Math.cos(theta) * 0.126 * S;
                archPts.push([px * Math.cos(rotY), py, px * Math.sin(rotY)]);
            }
            const archGeo = makeTaperedTube(archPts, 0.013 * S, 16, 8, { profile: 'strap', aspect: 0.55 });
            crownGroup.add(makeMesh(`crown_arch_${a + 1}`, archGeo, matGold));
            archGeo.dispose();
        }

        const rOrb = 0.026 * S;
        const orbGeo = new THREE.SphereGeometry(rOrb, 14, 12);
        const orbMesh = makeMesh('crown_orb_finial', orbGeo, matGold);
        orbMesh.position.set(0, 0.205 * S, 0);
        crownGroup.add(orbMesh);
        orbGeo.dispose();

        const crossVGeo = makeRoundedBox(0.012 * S, 0.048 * S, 0.012 * S, 0.003 * S, 1, 2.2);
        const crossV = makeMesh('crown_cross_v', crossVGeo, matGold);
        crossV.position.set(0, 0.245 * S, 0);
        crownGroup.add(crossV);
        crossVGeo.dispose();

        const crossHGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.2);
        const crossH = makeMesh('crown_cross_h', crossHGeo, matGold);
        crossH.position.set(0, 0.252 * S, 0);
        crownGroup.add(crossH);
        crossHGeo.dispose();

        const cGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        for (let g = 0; g < 4; g++) {
            const ang = g * Math.PI * 0.5;
            const cGem = makeMesh(`crown_gem_${g + 1}`, cGemGeo, matGem, false);
            cGem.position.set(Math.sin(ang) * (rCrown * 1.04), 0.038 * S, Math.cos(ang) * (rCrown * 1.04));
            cGem.rotation.y = ang;
            cGem.scale.set(0.95, 1.25, 0.65);
            crownGroup.add(cGem);
        }
        cGemGeo.dispose();
    } else if (headgearStyle === 'battle_crown') {
        const bandGeo = makeLatheProfile([
            [rCrown * 0.88, 0],
            [rCrown * 1.02, 0],
            [rCrown * 1.06, 0.02 * S],
            [rCrown * 1.04, 0.068 * S],
            [rCrown * 0.90, 0.068 * S],
            [rCrown * 0.88, 0]
        ], 20);
        crownGroup.add(markNamedPart(makeMesh('war_crown_band', bandGeo, matDarkIron)));
        bandGeo.dispose();

        const spikeShape = [[-0.02 * S, 0], [0.02 * S, 0], [0.008 * S, 0.085 * S], [0, 0.105 * S], [-0.008 * S, 0.085 * S]];
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spikeShape, 0.015 * S, 0.003 * S, { bevelSegments: 2 }), 0.15);
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const spike = makeMesh(`war_crown_spire_${i + 1}`, spikeGeo, matGold);
            spike.position.set(Math.sin(ang) * rCrown * 1.0, 0.06 * S, Math.cos(ang) * rCrown * 1.0);
            spike.rotation.y = ang;
            crownGroup.add(spike);
        }
        spikeGeo.dispose();

        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.072 * S, 0.024 * S, 0.008 * S, 2, 2.3, 0.82), 0.12);
        const browShield = makeMesh('war_crown_brow', browGeo, matGold);
        browShield.position.set(0, 0.048 * S, rCrown * 1.03);
        crownGroup.add(browShield);
        browGeo.dispose();

        const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0));
        const browGem = makeMesh('war_crown_gem', browGemGeo, matGem, false);
        browGem.position.set(0, 0.048 * S, rCrown * 1.09);
        browGem.scale.set(0.85, 1.3, 0.6);
        crownGroup.add(browGem);
        browGemGeo.dispose();
    } else {
        const circletGeo = makeLatheProfile([
            [rCrown * 0.90, 0],
            [rCrown * 1.02, 0.004 * S],
            [rCrown * 1.04, 0.024 * S],
            [rCrown * 0.98, 0.036 * S],
            [rCrown * 0.90, 0.032 * S],
            [rCrown * 0.90, 0]
        ], 24);
        crownGroup.add(markNamedPart(makeMesh('royal_circlet_band', circletGeo, matGold)));
        circletGeo.dispose();

        const cGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        const cGem = makeMesh('circlet_center_gem', cGemGeo, matGem, false);
        cGem.position.set(0, 0.026 * S, rCrown * 1.05);
        cGem.scale.set(0.9, 1.35, 0.6);
        crownGroup.add(cGem);
        cGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.06 * S,
            rJoint: 0.049 * S,
            rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.007 * S });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_bracer_${side}`, cuffGeo, matArmor));
        cuffGeo.dispose();

        const trimRingGeo = new THREE.TorusGeometry(0.056 * S, 0.006 * S, 8, 16);
        trimRingGeo.rotateX(Math.PI * 0.5);
        const trimRing = makeMesh(`gauntlet_trim_${side}`, trimRingGeo, matGold);
        trimRing.position.set(0, -L.lowerArmLen * 0.24, 0);
        arm.lowerAttachFrame.add(trimRing);
        trimRingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });

        if (side === 'r' && mitten) {
            const signetGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 12);
            const signetRing = makeMesh('royal_signet_ring', signetGeo, matGold);
            signetRing.position.set(mitten.gripLocalPos[0] - 0.018 * S, mitten.gripLocalPos[1] + 0.008 * S, mitten.gripLocalPos[2] + 0.012 * S);
            mitten.host.add(signetRing);
            signetGeo.dispose();
        }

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
                    role: 'pauldron_hinge',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.128 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeCurvedPatch(pW * 1.04, 0.03 * S, 0.026 * S, 2.6 / Math.max(0.05, pW), 0.4, { oval: 0.3 });
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matGold);
            pTrim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pTrim.position.set(sgn * (pW * 0.42), -0.008 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(
                    makeCurvedPatch(pW * 0.88, 0.08 * S, 0.018 * S, 2.8 / Math.max(0.05, pW), 1.0, { oval: 0.65 }),
                    0.12
                );
                const subPlate = makeMesh(`pauldron_lame_${side}`, subGeo, matGold);
                subPlate.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                subPlate.position.set(sgn * (pW * 0.52), -0.045 * S, 0);
                pPivot.add(subPlate);
                subGeo.dispose();

                const studGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
                const studMesh = makeMesh(`pauldron_gem_${side}`, studGeo, matGem, false);
                studMesh.position.set(sgn * (pW * 0.38), 0.044 * S, 0);
                pPivot.add(studMesh);
                studGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.07 * S,
            rJoint: 0.058 * S,
            rEnd: 0.049 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { ...(leg.jointSpecs.upper.limitsDeg || {}), x: [-28, 28] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.095 * S, 0.085 * S, 0.016 * S, 9.5, 6.0, { oval: 0.7 }), 0.12);
        const kneePad = makeMesh(`knee_poleyn_${side}`, kneeGeo, matArmor);
        kneePad.position.set(0, -0.012 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const bossGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
        const bossMesh = makeMesh(`knee_boss_${side}`, bossGeo, matGold);
        bossMesh.position.set(0, -0.012 * S, 0.072 * S);
        leg.lowerAttachFrame.add(bossMesh);
        bossGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matDarkIron,
            hardware: matGold
        }, {
            leg,
            soleH: L.soleH,
            scale: S,
            hasToeCap: true,
            hasBuckle: true
        });
    }

    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S,
            style: 'full_cape',
            length: 0.72 * S,
            bottomWidthRatio: 1.48,
            flareZ: -0.11 * S,
            pleatAmp: 0.012 * S,
            pleatCount: 4,
            claspMat: matGold,
            shoulderStrap: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.11 * S, 0.04 * S, -0.02 * S], [0.35, 0, 0.12], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_king_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}