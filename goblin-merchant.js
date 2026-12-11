// Asset: goblin_merchant | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Goblin Merchant with articulated ears, tusked jaw morphs,
// layered bazaar attire, asymmetric coin pouch/bandolier & tiered wares pack.

export const meta = {
    id: 'goblin_merchant',
    name: 'Goblin Merchant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'npc_vendor', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'merchant', 'fantasy', 'vinyl_chibi', 'npc'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bazaar_emerald', options: ['bazaar_emerald', 'crimson_caravan', 'midnight_smuggler'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.94, max: 1.24, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'merchant_turban', options: ['merchant_turban', 'goggles_band', 'bare_ears'] },
        packTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bazaar Merchant', values: { colorway: 'bazaar_emerald', accentColor: '', buildWidth: 1.06, headgearStyle: 'merchant_turban', packTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nimble Peddler', values: { colorway: 'bazaar_emerald', accentColor: '', buildWidth: 0.94, headgearStyle: 'bare_ears', packTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Caravan Tycoon', values: { colorway: 'crimson_caravan', accentColor: '', buildWidth: 1.24, headgearStyle: 'merchant_turban', packTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Smuggler', values: { colorway: 'midnight_smuggler', accentColor: '#FF9E2C', buildWidth: 1.06, headgearStyle: 'goggles_band', packTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Relic Appraiser', values: { colorway: 'crimson_caravan', accentColor: '#00E5FF', buildWidth: 1.0, headgearStyle: 'goggles_band', packTier: 3, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['merchant_loot_chest', 'goblin_trade_stall', 'brass_merchant_scale', 'gold_coin_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFeatherGeo,
        makeVinylHead, evalVinylHeadPoint, makeBonePivot, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bazaar_emerald', 'crimson_caravan', 'midnight_smuggler'], 'bazaar_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.06);
    const headgearStyle = pick(options.headgearStyle, ['merchant_turban', 'goggles_band', 'bare_ears'], 'merchant_turban');
    const packTier = clampInt(options.packTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, packTier, nightMode, scale: S });

    const PALETTES = {
        bazaar_emerald: {
            skin: '#6EA358', earInner: '#8AB870', blush: '#B87A56',
            vest: '#9E3242', shirt: '#E8DBC2', turban: '#2E6F5E', rug: '#C95D3B',
            leather: '#5A3A22', wood: '#8B5A34', brass: '#D4A24C', iron: '#3A414A',
            hair: '#2E2622', gem: '#FF9E2C', iris: '#E69A24'
        },
        crimson_caravan: {
            skin: '#7CA854', earInner: '#98BD72', blush: '#C47D54',
            vest: '#345880', shirt: '#EFE2C6', turban: '#B5383E', rug: '#D98A36',
            leather: '#4E301B', wood: '#7D4E2A', brass: '#E2B34B', iron: '#353C45',
            hair: '#28252A', gem: '#3FB950', iris: '#F0AD30'
        },
        midnight_smuggler: {
            skin: '#5C8A62', earInner: '#76A37A', blush: '#8C6A5C',
            vest: '#323A52', shirt: '#5E667A', turban: '#463254', rug: '#6E3B4E',
            leather: '#2D2724', wood: '#573D28', brass: '#C49A4C', iron: '#2A3038',
            hair: '#222630', gem: '#00E5FF', iris: '#FFB03B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.bazaar_emerald;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.43 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.66 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S,
        shoulderHalfW: 0.196 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.31 * S,
        soleH: 0.044 * S,
        packW: 0.30 * S * Math.min(1.12, buildWidth),
        packH: (0.28 + packTier * 0.03) * S,
        packD: 0.17 * S,
        rEye: 0.068 * 0.42 * S,
        rMedallion: 0.036 * S,
        rRug: 0.052 * S,
        rLantern: 0.034 * S
    });

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matEarInner = makeMat('mat_goblin_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.48, metalness: 0.02 });
    const matBlush = makeMat('mat_goblin_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.02 });
    const matVest = makeMat('mat_merchant_vest', 'cloth_accent', { color: pal.vest, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_merchant_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTurban = makeMat('mat_merchant_turban', 'cloth_accent', { color: pal.turban, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matRug = makeMat('mat_bazaar_rug', 'cloth_accent', { color: pal.rug, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matLeather = makeMat('mat_merchant_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_pack_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_merchant_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matIron = makeMat('mat_merchant_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matHair = makeMat('mat_goblin_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_merchant_glass', 'glass_clear', { color: '#9CE0FA', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, depthWrite: false });
    const matGem = makeMat('mat_merchant_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGuildCrest = makeCanvasDecal('mat_guild_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2514';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8BE5A';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5D47A';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.68, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.32, h * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3B2514';
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('G', w * 0.5, h * 0.52, w * 0.32);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bazaar_emerald;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_goblin_ear_inner) matByName.mat_goblin_ear_inner.color.set(p.earInner);
        if (matByName.mat_goblin_blush) matByName.mat_goblin_blush.color.set(p.blush);
        if (matByName.mat_merchant_vest) matByName.mat_merchant_vest.color.set(p.vest);
        if (matByName.mat_merchant_shirt) matByName.mat_merchant_shirt.color.set(p.shirt);
        if (matByName.mat_merchant_turban) matByName.mat_merchant_turban.color.set(p.turban);
        if (matByName.mat_bazaar_rug) matByName.mat_bazaar_rug.color.set(p.rug);
        if (matByName.mat_merchant_leather) matByName.mat_merchant_leather.color.set(p.leather);
        if (matByName.mat_pack_wood) matByName.mat_pack_wood.color.set(p.wood);
        if (matByName.mat_merchant_brass) matByName.mat_merchant_brass.color.set(p.brass);
        if (matByName.mat_merchant_iron) matByName.mat_merchant_iron.color.set(p.iron);
        if (matByName.mat_goblin_hair) matByName.mat_goblin_hair.color.set(p.hair);
        if (matByName.mat_merchant_gem) {
            matByName.mat_merchant_gem.color.set(g);
            setDayEmissive(matByName.mat_merchant_gem, g, 0.28);
            setNightEmissive(matByName.mat_merchant_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & Layered Merchant Torso
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('goblin_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 40, lapelFlare: 0.015 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_vest', vestGeo, matVest)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.14);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass, false);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleCoreGeo = makeRoundedBox(0.034 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const buckleCore = makeMesh('belt_buckle_gem', buckleCoreGeo, matGem, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    // Hero Asymmetry 1: Diagonal Cross-Chest Bandolier Strap + Clipped Elixir Vial
    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.36, 0.006 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.42, 0.006 * S);
    const bandGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.020 * S, strapWidth: 0.040 * S, strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_bandolier', bandGeo, matLeather)));
    bandGeo.dispose();

    for (const [idx, uY] of [0.68, 0.42].entries()) {
        const az = (idx === 0 ? 0.18 : -0.10) * Math.PI;
        const studPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * uY, az, 0.018 * S);
        const studGeo = makeLatheProfile([[0, -0.006 * S], [0.012 * S, -0.005 * S], [0.013 * S, 0.004 * S], [0, 0.007 * S]], 10);
        const stud = makeMesh(`bandolier_stud_${idx + 1}`, studGeo, matBrass, false);
        stud.position.set(studPos[0], studPos[1], studPos[2]);
        stud.rotation.set(Math.PI * 0.5, 0, -az);
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    // Chest Guild Medallion (Right Lapel) + Circular Decal
    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, -0.34, 0.010 * S);
    const medGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rMedallion, -0.007 * S], [L.rMedallion * 1.04, 0.004 * S], [L.rMedallion * 0.90, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const medMesh = makeMesh('chest_guild_medallion', medGeo, matBrass);
    medMesh.position.set(medPos[0], medPos[1], medPos[2]);
    medMesh.rotation.set(Math.PI * 0.5, 0, 0.30);
    trunk.torsoPivot.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('guild_crest_decal', medMesh, matGuildCrest, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    // Hero Asymmetry 2: Bulging Left-Hip Coin Pouch
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.40, 0.032 * S);
    const pouchGeo = makeSmoothBlob(0.064 * S, { wSeg: 14, hSeg: 12, amp: 0.06, freq: 2.2, scaleX: 0.92, scaleY: 1.08, scaleZ: 0.88, seed: 41 });
    const pouchMesh = markNamedPart(makeMesh('hip_coin_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.025 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchNeckGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0.002 * S], [0.020 * S, 0.016 * S], [0.034 * S, 0.032 * S], [0.026 * S, 0.036 * S], [0, 0.030 * S]
    ], 12);
    const pouchNeck = makeMesh('hip_coin_pouch_neck', pouchNeckGeo, matLeather, false);
    pouchNeck.position.set(pouchPos[0], pouchPos[1] + 0.030 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchNeck);
    pouchNeckGeo.dispose();

    const pouchTieGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14);
    const pouchTie = makeMesh('hip_coin_pouch_ring', pouchTieGeo, matBrass, false);
    pouchTie.position.set(pouchPos[0], pouchPos[1] + 0.044 * S, pouchPos[2]);
    pouchTie.rotation.x = Math.PI * 0.5;
    trunk.torsoPivot.add(pouchTie);
    pouchTieGeo.dispose();

    // Neck Bridge & Sculpted Shirt Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.094 * S, 0.012 * S], [0.088 * S, 0.036 * S], [0.068 * S, 0.040 * S], [0, 0.036 * S]
    ], 16);
    const collarMesh = makeMesh('merchant_neck_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Eyes, Blush & Tusked Goblin Facial Features
    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('goblin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: pal.iris, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const blushGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35, seed: sgn > 0 ? 11 : 12 });
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw'
    });

    // Articulated Long Pointed Goblin Ears (Bone Pivots + Asymmetric Gold Earrings)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.016 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], headCenterY + earBase[1], earBase[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: side === 'l' ? [-18, 26] : [-26, 18] }
        });

        const earPts = [
            [0, 0, 0],
            [sgn * 0.055 * S, 0.012 * S, -0.018 * S],
            [sgn * 0.135 * S, 0.036 * S, -0.044 * S],
            [sgn * 0.205 * S, 0.068 * S, -0.068 * S]
        ];
        const earOuterGeo = makeTaperedTube(earPts, [0.036 * S, 0.030 * S, 0.018 * S, 0.005 * S], 12, 10, {
            profile: 'blade_lock', aspect: 0.62, normalHint: [0, 0, 1]
        });
        earPivot.add(markNamedPart(makeMesh(`goblin_ear_${side}`, earOuterGeo, matSkin)));
        earOuterGeo.dispose();

        const earInnerPts = [
            [sgn * 0.020 * S, 0.004 * S, 0.006 * S],
            [sgn * 0.085 * S, 0.022 * S, -0.016 * S],
            [sgn * 0.150 * S, 0.044 * S, -0.038 * S]
        ];
        const earInnerGeo = makeTaperedTube(earInnerPts, [0.018 * S, 0.014 * S, 0.005 * S], 8, 8, {
            profile: 'ribbon', aspect: 0.45, normalHint: [0, 0, 1]
        });
        earPivot.add(makeMesh(`goblin_ear_inner_${side}`, earInnerGeo, matEarInner, false));
        earInnerGeo.dispose();

        if (side === 'l') {
            for (const [idx, frac] of [0.56, 0.72].entries()) {
                const ringGeo = new THREE.TorusGeometry((0.017 - idx * 0.003) * S, 0.0042 * S, 8, 14);
                const ring = makeMesh(`ear_ring_l_${idx + 1}`, ringGeo, matBrass, false);
                ring.position.set(sgn * (0.095 + idx * 0.032) * S, (0.012 + idx * 0.010) * S, -(0.028 + idx * 0.012) * S);
                ring.rotation.set(0.25, 0.45, 0);
                earPivot.add(ring);
                ringGeo.dispose();
            }
        } else {
            const cuffGeo = new THREE.CylinderGeometry(0.017 * S, 0.019 * S, 0.022 * S, 10);
            const cuff = makeMesh('ear_cuff_r', cuffGeo, matBrass, false);
            cuff.position.set(sgn * 0.115 * S, 0.028 * S, -0.036 * S);
            cuff.rotation.set(0.18, 0.25, -sgn * 1.28);
            earPivot.add(cuff);
            cuffGeo.dispose();
        }
    }

    // Headgear Variants (Structure Knob)
    if (headgearStyle === 'merchant_turban') {
        const turbCrown = makeLatheProfile([
            [0, 0], [0.228 * S, 0.012 * S], [0.252 * S, 0.070 * S], [0.236 * S, 0.138 * S],
            [0.172 * S, 0.184 * S], [0.088 * S, 0.202 * S], [0, 0.205 * S]
        ], 20, [1.02, 1.0, 0.96]);
        const turbMesh = markNamedPart(makeMesh('merchant_turban_crown', turbCrown, matTurban));
        turbMesh.position.set(0, headCenterY + L.headH * 0.20, -0.008 * S);
        turbMesh.rotation.set(-0.08, 0, 0.06);
        trunk.headPivot.add(turbMesh);
        turbCrown.dispose();

        for (const [idx, yOff] of [0.025, 0.085].entries()) {
            const wrapPts = [];
            for (let i = 0; i <= 16; i++) {
                const a = (i / 16) * Math.PI * 2;
                const rW = (0.242 - idx * 0.016) * S;
                wrapPts.push([Math.sin(a) * rW, headCenterY + L.headH * 0.22 + yOff * S + Math.cos(a * 2) * 0.012 * S, Math.cos(a) * rW * 0.95 - 0.008 * S]);
            }
            const wrapGeo = makeTaperedTube(wrapPts, 0.028 * S, 24, 10, { closed: true, profile: 'round' });
            trunk.headPivot.add(makeMesh(`turban_wrap_${idx + 1}`, wrapGeo, idx === 0 ? matVest : matTurban));
            wrapGeo.dispose();
        }

        const broochGeo = makeLatheProfile([[0, -0.008 * S], [0.036 * S, -0.006 * S], [0.038 * S, 0.008 * S], [0.026 * S, 0.014 * S], [0, 0.012 * S]], 14);
        const brooch = makeMesh('turban_brooch', broochGeo, matBrass);
        brooch.position.set(-0.024 * S, headCenterY + L.headH * 0.38, L.headRz + 0.026 * S);
        brooch.rotation.set(Math.PI * 0.44, 0, 0.14);
        trunk.headPivot.add(brooch);
        broochGeo.dispose();

        const turbGemGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.72, seed: 7 });
        const turbGem = makeMesh('turban_gem', turbGemGeo, matGem, false);
        turbGem.position.set(-0.024 * S, headCenterY + L.headH * 0.38, L.headRz + 0.038 * S);
        trunk.headPivot.add(turbGem);
        turbGemGeo.dispose();

        const plumeGeo = makeFeatherGeo(0.20 * S, 0.068 * S, 0.014 * S, { droop: 0.045 * S, curveX: -0.022 * S, side: 'r', style: 'plume_phoenix' });
        const plume = makeMesh('turban_plume', plumeGeo, matShirt);
        plume.position.set(-0.028 * S, headCenterY + L.headH * 0.42, L.headRz + 0.016 * S);
        plume.rotation.set(-Math.PI * 0.42, 0.22, 0.20);
        trunk.headPivot.add(plume);
        plumeGeo.dispose();
    } else if (headgearStyle === 'goggles_band') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: false });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const strapPts = [];
        for (let i = 0; i <= 18; i++) {
            const azDeg = -180 + (i / 18) * 360;
            const pt = evalVinylHeadPoint(L.headH, azDeg, 24, 0.012 * S);
            strapPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const gStrapGeo = makeTaperedTube(strapPts, 0.020 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.45 });
        trunk.headPivot.add(markNamedPart(makeMesh('goggles_head_strap', gStrapGeo, matLeather)));
        gStrapGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const gPt = evalVinylHeadPoint(L.headH, sgn * 22, 25, 0.026 * S);
            const rLens = (side === 'r' ? 0.048 : 0.042) * S;
            const bezelGeo = makeLatheProfile([
                [0, -0.018 * S], [rLens, -0.018 * S], [rLens * 1.10, 0.014 * S], [rLens * 0.96, 0.022 * S], [0, 0.016 * S]
            ], 16);
            const bezel = makeMesh(`goggle_bezel_${side}`, bezelGeo, matBrass);
            bezel.position.set(gPt[0], headCenterY + gPt[1], gPt[2]);
            bezel.rotation.set(Math.PI * 0.36, -sgn * 0.32, 0);
            trunk.headPivot.add(bezel);
            bezelGeo.dispose();

            const lensGeo = new THREE.CylinderGeometry(rLens * 0.84, rLens * 0.84, 0.008 * S, 14);
            const lens = makeMesh(`goggle_lens_${side}`, lensGeo, matGlass, false);
            lens.position.set(gPt[0], headCenterY + gPt[1] + 0.004 * S, gPt[2] + 0.016 * S);
            lens.rotation.set(Math.PI * 0.36, -sgn * 0.32, 0);
            trunk.headPivot.add(lens);
            lensGeo.dispose();

            if (side === 'r') {
                const loupeGeo = makeLatheProfile([[0, 0], [rLens * 0.62, 0], [rLens * 0.68, 0.022 * S], [0, 0.022 * S]], 12);
                const loupe = makeMesh('jeweler_loupe_r', loupeGeo, matIron, false);
                loupe.position.set(gPt[0] - 0.008 * S, headCenterY + gPt[1] + 0.008 * S, gPt[2] + 0.024 * S);
                loupe.rotation.set(Math.PI * 0.36, -sgn * 0.32, 0);
                trunk.headPivot.add(loupe);
                loupeGeo.dispose();
            }
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);
    }

    // Back-View Focal Anchor: Tiered Merchant Wares Pack (packTier 1..3)
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const packZ = -(L.torsoD * 0.5 + L.packD * 0.44);

    for (const sgn of [-1, 1]) {
        const railGeo = makeRoundedBox(0.028 * S, L.packH * 1.12, 0.028 * S, 0.008 * S, 2, 2.4);
        const rail = makeMesh(`pack_frame_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matWood);
        rail.position.set(sgn * (L.packW * 0.42), packY, packZ + L.packD * 0.42);
        trunk.upperTorsoHost.add(rail);
        railGeo.dispose();

        const hStrapGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.14 * S, 0.008 * S, 2, 2.3);
        const hStrap = makeMesh(`pack_shoulder_strap_${sgn > 0 ? 'l' : 'r'}`, hStrapGeo, matLeather, false);
        hStrap.position.set(sgn * (L.packW * 0.34), trunk.toUpperTorsoY(L.torsoH * 0.91), -L.torsoD * 0.24);
        hStrap.rotation.x = 0.22;
        trunk.upperTorsoHost.add(hStrap);
        hStrapGeo.dispose();
    }

    const packBodyGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.036 * S, 2, 2.4, 0.94);
    const packBody = markNamedPart(makeMesh('merchant_pack_body', packBodyGeo, matLeather));
    packBody.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(packBody);
    packBodyGeo.dispose();

    const packFlapGeo = makeRoundedBox(L.packW * 0.96, L.packH * 0.34, L.packD * 0.38, 0.022 * S, 2, 2.4);
    const packFlap = makeMesh('merchant_pack_flap', packFlapGeo, matVest);
    packFlap.position.set(0, packY + L.packH * 0.26, packZ - L.packD * 0.38);
    packFlap.rotation.x = 0.18;
    trunk.upperTorsoHost.add(packFlap);
    packFlapGeo.dispose();

    for (const sgn of [-1, 1]) {
        const claspGeo = makeRoundedBox(0.030 * S, 0.038 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        const clasp = makeMesh(`pack_clasp_${sgn > 0 ? 'l' : 'r'}`, claspGeo, matBrass, false);
        clasp.position.set(sgn * (L.packW * 0.28), packY + L.packH * 0.10, packZ - L.packD * 0.54);
        trunk.upperTorsoHost.add(clasp);
        claspGeo.dispose();
    }

    if (packTier >= 2) {
        const rugGeo = makeLatheProfile([
            [0, -L.packW * 0.56], [L.rRug * 0.96, -L.packW * 0.56], [L.rRug, -L.packW * 0.48],
            [L.rRug * 0.98, L.packW * 0.48], [L.rRug * 0.94, L.packW * 0.56], [0, L.packW * 0.56]
        ], 14);
        const rugMesh = markNamedPart(makeMesh('pack_rolled_rug', rugGeo, matRug));
        rugMesh.position.set(0, packY + L.packH * 0.52, packZ + 0.01 * S);
        rugMesh.rotation.z = Math.PI * 0.5;
        trunk.upperTorsoHost.add(rugMesh);
        rugGeo.dispose();

        for (const sgn of [-1, 1]) {
            const cinchGeo = new THREE.TorusGeometry(L.rRug * 1.03, 0.008 * S, 8, 14);
            const cinch = makeMesh(`rug_cinch_${sgn > 0 ? 'l' : 'r'}`, cinchGeo, matLeather, false);
            cinch.position.set(sgn * (L.packW * 0.30), packY + L.packH * 0.52, packZ + 0.01 * S);
            cinch.rotation.y = Math.PI * 0.5;
            trunk.upperTorsoHost.add(cinch);
            cinchGeo.dispose();
        }

        // Hanging Brass Merchant Lantern (Right side of pack, glows in nightMode)
        const lanX = -(L.packW * 0.54);
        const lanY = packY + L.packH * 0.12;
        const lanZ = packZ - 0.015 * S;
        const hookGeo = makeTaperedTube([[0, 0.05 * S, 0], [-0.042 * S, 0.058 * S, 0], [-0.042 * S, 0.025 * S, 0]], 0.007 * S, 8, 6);
        const hook = makeMesh('lantern_hook', hookGeo, matIron, false);
        hook.position.set(lanX + 0.042 * S, lanY + 0.03 * S, lanZ);
        trunk.upperTorsoHost.add(hook);
        hookGeo.dispose();

        const lanCapGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.92, 0.024 * S], [L.rLantern * 0.35, 0.042 * S], [0, 0.046 * S]
        ], 12);
        const lanCap = makeMesh('lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lanX, lanY + 0.012 * S, lanZ);
        trunk.upperTorsoHost.add(lanCap);
        lanCapGeo.dispose();

        const lanBaseGeo = makeLatheProfile([[0, -0.022 * S], [L.rLantern * 1.08, -0.020 * S], [L.rLantern * 1.12, 0], [0, 0]], 12);
        const lanBase = makeMesh('lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(lanX, lanY - 0.054 * S, lanZ);
        trunk.upperTorsoHost.add(lanBase);
        lanBaseGeo.dispose();

        const lanCoreGeo = makeSmoothBlob(L.rLantern * 0.58, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.35, seed: 19 });
        const lanCore = makeMesh('lantern_core_glow', lanCoreGeo, matGem, false);
        lanCore.position.set(lanX, lanY - 0.020 * S, lanZ);
        trunk.upperTorsoHost.add(lanCore);
        lanCoreGeo.dispose();

        const lanGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.92, L.rLantern * 0.86, 0.068 * S, 12);
        const lanGlass = makeMesh('lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanX, lanY - 0.020 * S, lanZ);
        trunk.upperTorsoHost.add(lanGlass);
        lanGlassGeo.dispose();
    }

    if (packTier >= 3) {
        const sackGeo = makeSmoothBlob(0.088 * S, { wSeg: 14, hSeg: 12, amp: 0.08, freq: 2.0, scaleX: 1.06, scaleY: 1.0, scaleZ: 0.92, seed: 88 });
        const sack = markNamedPart(makeMesh('pack_treasure_sack', sackGeo, matShirt));
        sack.position.set(L.packW * 0.24, packY + L.packH * 0.72, packZ - 0.02 * S);
        trunk.upperTorsoHost.add(sack);
        sackGeo.dispose();

        const scrollGeo = makeLatheProfile([
            [0, -0.11 * S], [0.026 * S, -0.11 * S], [0.028 * S, -0.095 * S], [0.024 * S, -0.092 * S],
            [0.024 * S, 0.092 * S], [0.028 * S, 0.095 * S], [0.026 * S, 0.11 * S], [0, 0.11 * S]
        ], 12);
        const scrollCase = makeMesh('pack_scroll_case', scrollGeo, matBrass);
        scrollCase.position.set(L.packW * 0.48, packY + 0.04 * S, packZ - 0.02 * S);
        scrollCase.rotation.set(0.16, 0, -0.22);
        trunk.upperTorsoHost.add(scrollCase);
        scrollGeo.dispose();

        const vialCoreGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0.004 * S], [0.028 * S, 0.024 * S], [0.014 * S, 0.044 * S], [0.016 * S, 0.056 * S], [0, 0.056 * S]
        ], 12);
        const vialCore = makeMesh('pack_elixir_bottle', vialCoreGeo, matGem, false);
        vialCore.position.set(-L.packW * 0.26, packY + L.packH * 0.62, packZ - 0.03 * S);
        vialCore.rotation.z = 0.24;
        trunk.upperTorsoHost.add(vialCore);
        vialCoreGeo.dispose();
    }

    // Skinned Arms, Puffed Sleeves, Brass Bangle & Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShirt, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.36, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matVest));
        cuffGeo.dispose();

        if (side === 'r') {
            const bangleGeo = new THREE.TorusGeometry(0.048 * S, 0.007 * S, 8, 16);
            const bangle = makeMesh('wrist_bangle_r', bangleGeo, matBrass, false);
            bangle.position.set(0, -L.lowerArmLen * 0.86, 0);
            bangle.rotation.x = Math.PI * 0.5;
            arm.lowerAttachFrame.add(bangle);
            bangleGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    // Skinned Legs & Cuffed Merchant Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const bootCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.28, yEndFrac: 0.56, clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_cuff_${side}`, bootCuffGeo, matVest));
        bootCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard Blind-Plug & Role Sockets + Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.12 * S, 0.08 * S, 0.04 * S], [0, Math.PI * 0.4, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, -0.02 * S, L.headRz * 0.96], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider(animGroup, { name: 'col_goblin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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