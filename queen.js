// Asset: queen | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Royal Queen humanoid character in vinyl_chibi proportions with hybrid skinning, crown/diadem headgear, regal mantle cape, and royal crest hardware.

export const meta = {
    id: 'queen',
    name: 'Royal Queen',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'queen', 'royal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_sovereign', options: ['crimson_sovereign', 'sapphire_empress', 'obsidian_monarch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'royal_crown', options: ['royal_crown', 'diadem_circlet', 'none'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Sovereign',
            values: { colorway: 'crimson_sovereign', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'royal_crown', hasCape: true, scale: 1.0 }
        },
        compact_min: {
            label: 'Court Princess',
            values: { colorway: 'crimson_sovereign', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'diadem_circlet', hasCape: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Empress',
            values: { colorway: 'sapphire_empress', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'royal_crown', hasCape: true, scale: 1.2 }
        },
        night_or_state: {
            label: 'Obsidian Monarch',
            values: { colorway: 'obsidian_monarch', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 3, headgearStyle: 'royal_crown', hasCape: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sapphire Regent',
            values: { colorway: 'sapphire_empress', accentColor: '#FF3B6B', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'none', hasCape: true, scale: 1.0 }
        }
    },
    relatedAssets: ['royal_scepter', 'golden_throne', 'medieval_castle_keep', 'royal_knight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, bindAutoSkinByAxis,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_sovereign', 'sapphire_empress', 'obsidian_monarch'], 'crimson_sovereign');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['royal_crown', 'diadem_circlet', 'none'], 'royal_crown');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        crimson_sovereign: {
            gown: '#9E2A3B', bodice: '#3D2332', trim: '#F6EFE2', gold: '#D8A84E',
            skin: '#F4C6A8', hair: '#3B2820', leather: '#5A3A22', gem: '#FF3B6B', blush: '#FF8A80'
        },
        sapphire_empress: {
            gown: '#25539E', bodice: '#1D2C4D', trim: '#EEF5FB', gold: '#D4A858',
            skin: '#F2C2A4', hair: '#4A3426', leather: '#3A2B24', gem: '#00E5FF', blush: '#FF8A80'
        },
        obsidian_monarch: {
            gown: '#2B2E3D', bodice: '#1E202B', trim: '#C8CDD6', gold: '#C59B52',
            skin: '#EBC2A8', hair: '#262A34', leather: '#23262E', gem: '#00E5FF', blush: '#E57A76'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_sovereign;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.33 * S * buildWidth, torsoD: 0.235 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_queen_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_queen_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matGown = makeMat('mat_queen_gown', 'cloth_accent', { color: pal.gown, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBodice = makeMat('mat_queen_bodice', 'primary_surface', { color: pal.bodice, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_queen_trim', 'secondary_trim', { color: pal.trim, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_queen_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matGold = makeMat('mat_queen_gold', 'metal_hardware', { color: pal.gold, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_queen_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_queen_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_queen_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.bodice;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.28);
        ctx.quadraticCurveTo(cx + w * 0.10, cy - h * 0.04, cx + w * 0.04, cy + h * 0.12);
        ctx.lineTo(cx - w * 0.04, cy + h * 0.12);
        ctx.quadraticCurveTo(cx - w * 0.10, cy - h * 0.04, cx, cy - h * 0.28);
        ctx.fill();
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx, cy + h * 0.06);
            ctx.quadraticCurveTo(cx + sgn * w * 0.24, cy - h * 0.12, cx + sgn * w * 0.20, cy + h * 0.08);
            ctx.quadraticCurveTo(cx + sgn * w * 0.14, cy + h * 0.16, cx, cy + h * 0.12);
            ctx.fill();
        }
        ctx.fillRect(cx - w * 0.16, cy + h * 0.09, w * 0.32, h * 0.06);
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.02, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.38 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_sovereign;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_queen_gown) matByName.mat_queen_gown.color.set(p.gown);
        if (matByName.mat_queen_bodice) matByName.mat_queen_bodice.color.set(p.bodice);
        if (matByName.mat_queen_trim) matByName.mat_queen_trim.color.set(p.trim);
        if (matByName.mat_queen_gold) matByName.mat_queen_gold.color.set(p.gold);
        if (matByName.mat_queen_skin) matByName.mat_queen_skin.color.set(p.skin);
        if (matByName.mat_queen_hair) matByName.mat_queen_hair.color.set(p.hair);
        if (matByName.mat_queen_leather) matByName.mat_queen_leather.color.set(p.leather);
        if (matByName.mat_queen_gem) {
            matByName.mat_queen_gem.color.set(g);
            setDayEmissive(matByName.mat_queen_gem, g, 0.22);
            setNightEmissive(matByName.mat_queen_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5,
        waistTuck: 0.20, hipFlare: 0.18
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matBodice);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('queen_torso', torsoSpec.makeTorsoGeo(), matBodice));
    trunk.torsoPivot.add(torsoMesh);

    const gownBodiceGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, {
        clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('queen_gown_bodice', gownBodiceGeo, matGown)));
    gownBodiceGeo.dispose();

    const corsetGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.88, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.014 * S
    });
    const corsetMesh = markNamedPart(makeMesh('queen_corset_plate', corsetGeo, matGold));
    corsetMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(corsetMesh);
    corsetGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, {
        overOuterGarment: true, thickness: 0.015 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('queen_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const buckleMesh = makeMesh('queen_belt_buckle', buckleGeo, matGold);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const rBeltGem = 0.016 * S;
    const beltGem = makeMesh('queen_belt_gem', new THREE.OctahedronGeometry(rBeltGem, 1), matGem, false);
    beltGem.scale.set(1.0, 1.2, 0.55);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(beltGem);

    const backClaspPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI, 0.003 * S);
    const backClaspGeo = makeRoundedBox(0.056 * S, 0.042 * S, 0.018 * S, 0.008 * S, 2, 2.4);
    const backClasp = makeMesh('queen_back_clasp', backClaspGeo, matGold);
    backClasp.position.set(backClaspPos[0], backClaspPos[1], backClaspPos[2]);
    trunk.torsoPivot.add(backClasp);
    backClaspGeo.dispose();

    for (const [idx, ang] of [-2.55, 2.55].entries()) {
        const studPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, ang, 0.004 * S);
        const stud = makeMesh(`queen_back_stud_${idx === 0 ? 'r' : 'l'}`, new THREE.SphereGeometry(0.011 * S, 8, 6), matGold, false);
        stud.position.set(studPos[0], studPos[1], studPos[2]);
        trunk.torsoPivot.add(stud);
    }

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, 0, 0.009 * S);
    const rBrooch = 0.036 * S;
    const broochGeo = makeLatheProfile([
        [0, -0.008 * S], [rBrooch * 0.92, -0.008 * S], [rBrooch, -0.002 * S],
        [rBrooch, 0.006 * S], [rBrooch * 0.88, 0.009 * S], [0, 0.009 * S]
    ], 16);
    broochGeo.rotateX(Math.PI * 0.5);
    const broochMesh = markNamedPart(makeMesh('royal_brooch_bezel', broochGeo, matGold));
    broochMesh.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    trunk.upperTorsoHost.add(broochMesh);
    broochGeo.dispose();
    mountSurfaceDecal('royal_crest_decal', broochMesh, matCrestDecal, [rBrooch * 1.65, rBrooch * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const sashStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, 0.72, 0.014 * S);
    const sashEnd = torsoSpec.evalOuterSurfaceAt(0.09 * S, -1.25, 0.016 * S);
    const sashGeo = makeTorsoConformedStrap(torsoSpec, sashStart, sashEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.044 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_sash', sashGeo, matTrim)));
    sashGeo.dispose();

    const sashClaspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.52, 0.018 * S);
    const sashClasp = makeMesh('sash_clasp', new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.014 * S, 10), matGold);
    sashClasp.rotation.set(Math.PI * 0.5, 0, -0.45);
    sashClasp.position.set(sashClaspPos[0], sashClaspPos[1], sashClaspPos[2]);
    trunk.torsoPivot.add(sashClasp);

    const sashGem = makeMesh('sash_gem', new THREE.OctahedronGeometry(0.013 * S, 1), matGem, false);
    sashGem.position.set(sashClaspPos[0] + 0.004 * S, sashClaspPos[1], sashClaspPos[2] + 0.009 * S);
    trunk.torsoPivot.add(sashGem);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.38, 0.018 * S);
    const pouchBodyGeo = makeRoundedBox(0.056 * S, 0.082 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const pouchBody = markNamedPart(makeMesh('belt_pouch_body', pouchBodyGeo, matLeather));
    pouchBody.position.set(pouchPos[0], 0.01 * S, pouchPos[2]);
    pouchBody.rotation.set(0, 0.15, 0.14);
    trunk.hipsPivot.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.062 * S, 0.032 * S, 0.076 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('belt_pouch_flap', pouchFlapGeo, matGown);
    pouchFlap.position.set(pouchPos[0] + 0.004 * S, 0.044 * S, pouchPos[2]);
    pouchFlap.rotation.set(0, 0.15, 0.14);
    trunk.hipsPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClasp = makeMesh('belt_pouch_clasp', new THREE.SphereGeometry(0.010 * S, 8, 6), matGold, false);
    pouchClasp.position.set(pouchPos[0] + 0.032 * S, 0.030 * S, pouchPos[2] + 0.004 * S);
    trunk.hipsPivot.add(pouchClasp);

    const signetPos = torsoSpec.evalOuterSurfaceAt(0.07 * S, -1.35, 0.016 * S);
    const signetChainGeo = makeTaperedTube([
        [signetPos[0], 0.05 * S, signetPos[2]],
        [signetPos[0] - 0.014 * S, -0.02 * S, signetPos[2] + 0.006 * S],
        [signetPos[0] - 0.018 * S, -0.09 * S, signetPos[2] + 0.008 * S]
    ], 0.006 * S, 8, 6);
    trunk.hipsPivot.add(makeMesh('hip_signet_chain', signetChainGeo, matGold));
    signetChainGeo.dispose();

    const signetDisc = makeMesh('hip_signet_medallion', new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.010 * S, 10), matGold);
    signetDisc.rotation.set(0, 0, Math.PI * 0.5);
    signetDisc.position.set(signetPos[0] - 0.020 * S, -0.105 * S, signetPos[2] + 0.008 * S);
    trunk.hipsPivot.add(signetDisc);

    const backSkirtGeo = makeSubdividedSheet(0.38 * S * buildWidth, 0.45 * S, 0.014 * S, {
        segX: 10, segY: 8, topWidthRatio: 0.68, bottomWidthRatio: 1.18,
        wrapCurvX: 1.45, curveZ: -0.05 * S, pleatAmp: 0.012 * S, pleatCount: 5, centered: false
    });
    const backSkirtRig = bindAutoSkinByAxis('royal_overskirt_back', backSkirtGeo, matGown, {
        boneCount: 2, bonePrefix: 'skirt_back', axis: 'y', invert: true, pinRoot: true, parent: trunk.hipsPivot
    });
    backSkirtRig.group.position.set(0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S));
    backSkirtRig.mesh.receiveShadow = false;
    backSkirtGeo.dispose();

    const frontTabardGeo = makeSubdividedSheet(0.145 * S * buildWidth, 0.36 * S, 0.012 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.78, bottomWidthRatio: 1.08,
        wrapCurvX: 0.35, curveZ: 0.025 * S, centered: false
    });
    const frontTabardRig = bindAutoSkinByAxis('royal_tabard_front', frontTabardGeo, matTrim, {
        boneCount: 2, bonePrefix: 'tabard', axis: 'y', invert: true, pinRoot: true, parent: trunk.hipsPivot
    });
    frontTabardRig.group.position.set(0, 0.045 * S, pelvisD * 0.5 + 0.014 * S);
    frontTabardRig.mesh.receiveShadow = false;
    frontTabardGeo.dispose();

    const tabardHemBar = makeMesh('tabard_hem_bar', makeRoundedBox(0.14 * S * buildWidth, 0.020 * S, 0.018 * S, 0.005 * S, 2, 2.4), matGold);
    tabardHemBar.position.set(0, -0.02 * S, 0.005 * S);
    frontTabardRig.tipBone.add(tabardHemBar);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.088 * S, 0.014 * S], [0.098 * S, 0.046 * S],
        [0.086 * S, 0.054 * S], [0.066 * S, 0.036 * S], [0, 0.036 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('royal_collar_ring', collarGeo, matTrim));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const collarRim = makeMesh('collar_gold_trim', new THREE.TorusGeometry(0.092 * S, 0.007 * S, 8, 20), matGold);
    collarRim.rotation.x = Math.PI * 0.5;
    collarRim.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.022 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarRim);

    for (const [idx, ang] of [-0.36, 0, 0.36].entries()) {
        const bPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.85, ang, 0.010 * S);
        const bead = makeMesh(`necklace_bead_${idx + 1}`, new THREE.SphereGeometry(0.011 * S, 8, 6), matGold, false);
        bead.position.set(bPos[0], trunk.toUpperTorsoY(bPos[1]), bPos[2]);
        trunk.upperTorsoHost.add(bead);
    }
    const pendPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.82, 0, 0.014 * S);
    const pendGem = makeMesh('necklace_pendant', new THREE.OctahedronGeometry(0.015 * S, 1), matGem, false);
    pendGem.scale.set(0.9, 1.35, 0.65);
    pendGem.position.set(pendPos[0], trunk.toUpperTorsoY(pendPos[1]), pendPos[2]);
    trunk.upperTorsoHost.add(pendGem);

    const headMesh = markNamedPart(makeMesh('queen_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        blushGeo.scale(1.35, 0.65, 0.35);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const pinPt = evalVinylHeadPoint(L.headH, 58, 34, 0.022 * S);
    const hairPinBase = makeMesh('hair_pin_base', new THREE.CylinderGeometry(0.022 * S, 0.018 * S, 0.012 * S, 10), matGold);
    hairPinBase.position.set(pinPt[0], L.headH * 0.46 + pinPt[1], pinPt[2]);
    hairPinBase.rotation.set(0.35, 0.85, -0.55);
    trunk.headPivot.add(hairPinBase);
    const hairPinGem = makeMesh('hair_pin_gem', new THREE.OctahedronGeometry(0.013 * S, 1), matGem, false);
    hairPinGem.position.set(pinPt[0] + 0.008 * S, L.headH * 0.46 + pinPt[1] + 0.004 * S, pinPt[2] + 0.006 * S);
    trunk.headPivot.add(hairPinGem);

    if (headgearStyle === 'royal_crown') {
        const crownBaseY = L.headH * 0.88;
        const rCrown = 0.118 * S;
        const crownCapGeo = makeLatheProfile([
            [0, 0], [rCrown * 0.90, 0], [rCrown * 0.86, 0.055 * S], [rCrown * 0.62, 0.088 * S], [0, 0.098 * S]
        ], 16);
        const crownCap = makeMesh('crown_velvet_cap', crownCapGeo, matGown);
        crownCap.position.set(0, crownBaseY, -0.004 * S);
        trunk.headPivot.add(crownCap);
        crownCapGeo.dispose();

        const crownBandGeo = makeLatheProfile([
            [0, -0.008 * S], [rCrown * 0.94, -0.008 * S], [rCrown * 1.04, 0.006 * S],
            [rCrown * 1.00, 0.020 * S], [rCrown * 1.08, 0.044 * S], [rCrown * 0.94, 0.048 * S],
            [rCrown * 0.88, 0.012 * S], [0, 0.012 * S]
        ], 20);
        const crownBand = markNamedPart(makeMesh('royal_crown_band', crownBandGeo, matGold));
        crownBand.position.set(0, crownBaseY, -0.004 * S);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const spireAngles = [0, 0.72, -0.72, 1.55, -1.55, 2.45, -2.45];
        for (const [idx, ang] of spireAngles.entries()) {
            const isFront = idx === 0;
            const spireH = (isFront ? 0.088 : idx <= 2 ? 0.068 : 0.054) * S;
            const spireW = (isFront ? 0.036 : 0.026) * S;
            const spireGeo = makeRoundedBox(spireW, spireH, 0.016 * S, 0.005 * S, 2, 2.4, 0.45);
            const spire = makeMesh(`crown_spire_${idx + 1}`, spireGeo, matGold);
            const sx = Math.sin(ang) * (rCrown * 1.02);
            const sz = Math.cos(ang) * (rCrown * 1.02) - 0.004 * S;
            spire.position.set(sx, crownBaseY + 0.036 * S + spireH * 0.45, sz);
            spire.rotation.set(0, ang, 0);
            trunk.headPivot.add(spire);
            spireGeo.dispose();

            const orb = makeMesh(`crown_orb_${idx + 1}`, new THREE.SphereGeometry((isFront ? 0.016 : 0.011) * S, 8, 6), isFront ? matGem : matGold, false);
            orb.position.set(sx, crownBaseY + 0.038 * S + spireH, sz);
            trunk.headPivot.add(orb);
        }

        for (const [idx, ang] of [0, 0.85, -0.85].entries()) {
            const gx = Math.sin(ang) * (rCrown * 1.06);
            const gz = Math.cos(ang) * (rCrown * 1.06) - 0.004 * S;
            const cGem = makeMesh(`crown_gem_${idx + 1}`, new THREE.OctahedronGeometry(0.014 * S, 1), matGem, false);
            cGem.position.set(gx, crownBaseY + 0.024 * S, gz);
            trunk.headPivot.add(cGem);
        }
    } else if (headgearStyle === 'diadem_circlet') {
        const diademPts = [];
        for (const az of [-68, -42, -18, 0, 18, 42, 68]) {
            const el = 46 + (1 - Math.abs(az) / 68) * 10;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.024 * S);
            diademPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const diademGeo = makeTaperedTube(diademPts, [0.006 * S, 0.009 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.009 * S, 0.006 * S], 18, 8);
        trunk.headPivot.add(markNamedPart(makeMesh('royal_diadem_band', diademGeo, matGold)));
        diademGeo.dispose();

        const centerPt = evalVinylHeadPoint(L.headH, 0, 58, 0.030 * S);
        const diademGem = makeMesh('diadem_center_gem', new THREE.OctahedronGeometry(0.019 * S, 1), matGem, false);
        diademGem.scale.set(0.9, 1.35, 0.6);
        diademGem.position.set(centerPt[0], L.headH * 0.46 + centerPt[1], centerPt[2]);
        trunk.headPivot.add(diademGem);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBodice, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const puffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.05, yEndFrac: 0.56,
            clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`royal_sleeve_puff_${side}`, puffGeo, matGown));
        puffGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.34, yEndFrac: 0.90,
            clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`royal_bracer_${side}`, bracerGeo, matGold));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const trimRing = makeMesh(`shoulder_trim_${side}`, new THREE.TorusGeometry(0.064 * S, 0.010 * S, 8, 16), matGold);
            trimRing.position.set(sgn * (L.shoulderHalfW - 0.008 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.010 * S), 0);
            trimRing.rotation.set(0, Math.PI * 0.5, sgn * 0.32);
            trunk.upperTorsoHost.add(trimRing);
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matGold));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pGem = makeMesh(`pauldron_gem_${side}`, new THREE.OctahedronGeometry(0.015 * S, 1), matGem, false);
            pGem.position.set(sgn * (pW * 0.48), 0.036 * S, 0.010 * S);
            pPivot.add(pGem);

            if (pauldronsTier === 3) {
                const flangeGeo = makeCurvedPatch(pW * 0.85, 0.11 * S, 0.016 * S, 2.4 / Math.max(0.05, pW), 1.1 / Math.max(0.05, 0.11 * S), { oval: 0.65 });
                const flange = makeMesh(`pauldron_flange_${side}`, flangeGeo, matTrim);
                flange.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.28);
                flange.position.set(sgn * (pW * 0.46), 0.044 * S, 0);
                pPivot.add(flange);
                flangeGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBodice, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matGown, {
            scale: S, style: 'full_cape', length: 0.72 * S,
            topWidth: 0.34 * S * buildWidth, bottomWidthRatio: 1.48,
            flareZ: -0.11 * S, pleatAmp: 0.016 * S, pleatCount: 5,
            boneCount: 3, claspMat: matGold, shoulderStrap: true
        });
        const mantlePts = [];
        for (const ang of [-1.2, -0.6, 0, 0.6, 1.2]) {
            const p = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, Math.PI + ang, 0.020 * S);
            mantlePts.push([p[0], trunk.toUpperTorsoY(p[1]), p[2]]);
        }
        const mantleTrimGeo = makeTaperedTube(mantlePts, [0.018 * S, 0.024 * S, 0.028 * S, 0.024 * S, 0.018 * S], 16, 8);
        trunk.upperTorsoHost.add(markNamedPart(makeMesh('royal_ermine_mantle_trim', mantleTrimGeo, matTrim)));
        mantleTrimGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.03 * S, 0.01 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_queen_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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