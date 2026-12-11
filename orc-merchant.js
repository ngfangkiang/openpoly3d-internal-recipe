// Asset: orc_merchant | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi tusked Orc Merchant with tiered leather-brass pauldrons, 3 headgear styles & caravan trade pack.
export const meta = {
    id: 'orc_merchant',
    name: 'Orc Merchant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'npc_vendor', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'orc', 'merchant', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'caravan_gold', options: ['caravan_gold', 'crimson_bazaar', 'obsidian_guild'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.36, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'turban', options: ['turban', 'topknot', 'hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Caravan Master', values: { colorway: 'caravan_gold', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'turban', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Peddler', values: { colorway: 'caravan_gold', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'topknot', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Guildlord', values: { colorway: 'crimson_bazaar', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'turban', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Smuggler', values: { colorway: 'obsidian_guild', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bazaar Broker', values: { colorway: 'crimson_bazaar', accentColor: '#00E5FF', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'topknot', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['merchant_coin_scales', 'caravan_treasure_chest', 'bazaar_spice_stall', 'goblin_pack_mule'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight, makeVinylHead,
        evalVinylHeadPoint, makeHoodShell, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['caravan_gold', 'crimson_bazaar', 'obsidian_guild'], 'caravan_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['turban', 'topknot', 'hood'], 'turban');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        caravan_gold: { skin: '#6B934E', vest: '#8C3B2B', sash: '#D49A3A', leather: '#5A3A22', metal: '#D4A24C', dark: '#262A34', wood: '#9C6B3F', ivory: '#EFE4C8', gem: '#FF9E2C', eye: '#FFB300' },
        crimson_bazaar: { skin: '#5E8845', vest: '#B83344', sash: '#E2C285', leather: '#4B2E1E', metal: '#E0B24F', dark: '#29252C', wood: '#8A5A36', ivory: '#F2E7CC', gem: '#FF3B6B', eye: '#FF9E2C' },
        obsidian_guild: { skin: '#567465', vest: '#2E384D', sash: '#4A7885', leather: '#332C2A', metal: '#9BA8B8', dark: '#232732', wood: '#6E4726', ivory: '#E6DEC8', gem: '#00E5FF', eye: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.caravan_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.225 * S, headRz: 0.208 * S,
        torsoH: 0.45 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.26 * S,
        hipY: 0.67 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.315 * S, lowerLegLen: 0.315 * S, soleH: 0.046 * S,
        packW: 0.30 * S, packH: 0.30 * S, packD: 0.18 * S,
        rEye: 0.064 * 0.42 * S, rCollar: 0.072 * S, rRug: 0.056 * S, rLantern: 0.044 * S
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02 });
    const matVest = makeMat('mat_merchant_vest', 'cloth_accent', { color: pal.vest, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_merchant_sash', 'cloth_accent', { color: pal.sash, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_merchant_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_merchant_brass', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matDark = makeMat('mat_merchant_dark', 'primary_surface', { color: pal.dark, roughness: 0.48, metalness: 0.06, aoBottom: 0.72 });
    const matWood = makeMat('mat_merchant_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matIvory = makeMat('mat_orc_ivory', 'stone_mineral', { color: pal.ivory, roughness: 0.42, metalness: 0.02, microKind: 'horn_bone' });
    const matGlass = makeMat('mat_merchant_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide });
    const matGem = makeMat('mat_merchant_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGuildDecal = makeCanvasDecal('mat_guild_emblem', (ctx, w, h) => {
        ctx.fillStyle = '#3B2820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0B24F';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.5, h * 0.72);
        ctx.moveTo(w * 0.26, h * 0.38);
        ctx.lineTo(w * 0.74, h * 0.38);
        ctx.stroke();
        ctx.fillStyle = '#E0B24F';
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.54, w * 0.09, 0, Math.PI);
        ctx.arc(w * 0.70, h * 0.54, w * 0.09, 0, Math.PI);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('GUILD', w * 0.5, h * 0.84, w * 0.65);
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.caravan_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_merchant_vest) matByName.mat_merchant_vest.color.set(p.vest);
        if (matByName.mat_merchant_sash) matByName.mat_merchant_sash.color.set(p.sash);
        if (matByName.mat_merchant_leather) matByName.mat_merchant_leather.color.set(p.leather);
        if (matByName.mat_merchant_brass) matByName.mat_merchant_brass.color.set(p.metal);
        if (matByName.mat_merchant_dark) matByName.mat_merchant_dark.color.set(p.dark);
        if (matByName.mat_merchant_wood) matByName.mat_merchant_wood.color.set(p.wood);
        if (matByName.mat_merchant_gem) {
            matByName.mat_merchant_gem.color.set(g);
            setDayEmissive(matByName.mat_merchant_gem, g, 0.25);
            setNightEmissive(matByName.mat_merchant_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.074 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('orc_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        openFrontDeg: 44, clearance: 0.014 * S, thickness: 0.016 * S, lapelFlare: 0.015 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_vest', vestGeo, matVest)));
    vestGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.155 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_sash', sashGeo, matSash)));
    sashGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.022 * S, 0.010 * S, 2, 2.4);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.034 * S, 0.030 * S, 0.018 * S, 0.008 * S, 2, 2.5);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.58, 0.006 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.13 * S, -0.82, 0.006 * S);
    const bandGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.008 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_bandolier', bandGeo, matLeather)));
    bandGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = 0.25 + i * 0.24;
        const ang = 0.58 * (1 - u) + (-0.82) * u;
        const yStud = (L.torsoH * 0.88) * (1 - u) + (0.13 * S) * u;
        const pStud = torsoSpec.evalOuterSurfaceAt(yStud, ang, 0.014 * S);
        const studGeo = new THREE.CylinderGeometry(0.013 * S, 0.014 * S, 0.012 * S, 8);
        const stud = makeMesh(`bandolier_coin_${i + 1}`, studGeo, matBrass);
        stud.position.set(pStud[0], pStud[1], pStud[2]);
        stud.rotation.set(Math.PI * 0.5, 0, -ang);
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, 1.32, 0.026 * S);
    const pouchGeo = makeLatheProfile([
        [0, -0.048 * S], [0.036 * S, -0.044 * S], [0.052 * S, -0.016 * S],
        [0.048 * S, 0.022 * S], [0.022 * S, 0.040 * S], [0.030 * S, 0.054 * S], [0, 0.056 * S]
    ], 12);
    const coinPouch = markNamedPart(makeMesh('belt_coin_pouch_l', pouchGeo, matLeather));
    coinPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    coinPouch.rotation.z = -0.18;
    trunk.torsoPivot.add(coinPouch);
    pouchGeo.dispose();

    const pouchRingGeo = new THREE.TorusGeometry(0.023 * S, 0.005 * S, 6, 12);
    const pouchRing = makeMesh('pouch_cinch_ring', pouchRingGeo, matBrass);
    pouchRing.position.set(pouchPos[0] - 0.004 * S, pouchPos[1] + 0.038 * S, pouchPos[2]);
    pouchRing.rotation.set(Math.PI * 0.5, 0, -0.18);
    trunk.torsoPivot.add(pouchRing);
    pouchRingGeo.dispose();

    const scrollPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.35, 0.022 * S);
    const scrollTubeGeo = makeLatheProfile([
        [0, -0.075 * S], [0.022 * S, -0.075 * S], [0.022 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);
    const scrollTube = makeMesh('hip_ledger_scroll_r', scrollTubeGeo, matIvory);
    scrollTube.position.set(scrollPos[0], scrollPos[1], scrollPos[2]);
    scrollTube.rotation.set(0.32, 0, 0.14);
    trunk.torsoPivot.add(scrollTube);
    scrollTubeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const capGeo = makeLatheProfile([
            [0, -0.012 * S], [0.026 * S, -0.012 * S], [0.026 * S, 0.012 * S], [0, 0.012 * S]
        ], 10);
        const cap = makeMesh(`scroll_cap_${sgn > 0 ? 'top' : 'bot'}`, capGeo, matBrass);
        cap.position.set(0, sgn * 0.068 * S, 0);
        scrollTube.add(cap);
        capGeo.dispose();
    }

    const tailSheetGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.26 * S, 0.012 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.85, bottomWidthRatio: 1.12, curveZ: -0.045 * S, wrapCurvX: 1.1, centered: false
    });
    const tailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 38], z: [-18, 18] }
    });
    const tailRig = bindAutoSkinByAxis('merchant_coattail', tailSheetGeo, matSash, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: tailPivot
    });
    if (tailRig && tailRig.mesh) tailRig.mesh.receiveShadow = false;
    tailSheetGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.066 * S, -0.020 * S], [L.rCollar + 0.016 * S, -0.016 * S],
        [L.rCollar + 0.012 * S, 0.016 * S], [0.064 * S, 0.020 * S]
    ], 16);
    const collarMesh = makeMesh('merchant_neck_collar', collarGeo, matSash);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    for (let i = -1; i <= 1; i++) {
        const ang = i * 0.42;
        const rNeckBead = L.rCollar + 0.020 * S;
        const beadGeo = new THREE.SphereGeometry(0.018 * S, 8, 8);
        const bead = makeMesh(`merchant_bead_${i + 2}`, beadGeo, i === 0 ? matBrass : matIvory);
        bead.position.set(Math.sin(ang) * rNeckBead, trunk.toUpperTorsoY(L.torsoH - 0.026 * S), Math.cos(ang) * rNeckBead);
        trunk.upperTorsoHost.add(bead);
        beadGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('orc_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: pal.eye, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.010 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]], {
            role: 'ear_emote', order: 'XYZ', axes: ['z', 'y'], limitsDeg: { z: [-18, 18], y: [-15, 15] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0], [sgn * 0.042 * S, 0.012 * S, -0.014 * S], [sgn * 0.088 * S, 0.036 * S, -0.028 * S]
        ], [0.024 * S, 0.018 * S, 0.005 * S], 8, 8, { profile: 'ribbon', aspect: 0.65, normalHint: [0, 0, 1] });
        earPivot.add(makeMesh(`orc_ear_${side}`, earGeo, matSkin));
        earGeo.dispose();
        if (side === 'l') {
            const hoopGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 6, 12);
            const hoop = makeMesh('orc_gold_earring_l', hoopGeo, matBrass);
            hoop.position.set(0.046 * S, -0.008 * S, -0.012 * S);
            hoop.rotation.y = Math.PI * 0.42;
            earPivot.add(hoop);
            hoopGeo.dispose();
        }
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matIvory }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle === 'turban') {
        const turbanHost = makeOffsetGroup(trunk.headPivot, 'turban_offset', { rot: [0.06, 0, 0.05], pos: [0, L.headH * 0.46 + L.headH * 0.24, -0.008 * S] });
        const turbanBaseGeo = makeLatheProfile([
            [0, -0.02 * S], [L.headRx * 1.06, -0.01 * S], [L.headRx * 1.24, 0.045 * S],
            [L.headRx * 1.18, 0.115 * S], [L.headRx * 0.72, 0.155 * S], [0, 0.165 * S]
        ], 18, [1.0, 1.0, 0.96]);
        turbanHost.add(markNamedPart(makeMesh('merchant_turban_crown', turbanBaseGeo, matSash)));
        turbanBaseGeo.dispose();

        const wrapGeo = makeLatheProfile([
            [0, -0.025 * S], [L.headRx * 1.14, -0.020 * S], [L.headRx * 1.28, 0.025 * S],
            [L.headRx * 1.16, 0.068 * S], [0, 0.072 * S]
        ], 18, [1.02, 1.0, 0.98]);
        const wrapBand = makeMesh('merchant_turban_wrap', wrapGeo, matVest);
        wrapBand.position.set(0, 0.012 * S, 0.006 * S);
        wrapBand.rotation.z = -0.08;
        turbanHost.add(wrapBand);
        wrapGeo.dispose();

        const jewelMountGeo = makeRoundedBox(0.056 * S, 0.066 * S, 0.024 * S, 0.012 * S, 2, 2.4);
        const jewelMount = makeMesh('turban_brooch_frame', jewelMountGeo, matBrass);
        jewelMount.position.set(0, 0.056 * S, L.headRz * 1.18);
        turbanHost.add(jewelMount);
        jewelMountGeo.dispose();

        const jewelGemGeo = new THREE.OctahedronGeometry(0.024 * S, 1);
        const jewelGem = makeMesh('turban_brooch_gem', jewelGemGeo, matGem, false);
        jewelGem.scale.set(0.85, 1.15, 0.65);
        jewelGem.position.set(0, 0.056 * S, L.headRz * 1.24);
        turbanHost.add(jewelGem);
        jewelGemGeo.dispose();

        const plumeGeo = makeTaperedTube([
            [0.018 * S, 0.075 * S, L.headRz * 1.10],
            [0.065 * S, 0.165 * S, L.headRz * 0.95],
            [0.105 * S, 0.240 * S, L.headRz * 0.68],
            [0.125 * S, 0.265 * S, L.headRz * 0.42]
        ], [0.008 * S, 0.024 * S, 0.022 * S, 0.005 * S], 10, 8, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] });
        turbanHost.add(makeMesh('turban_feather_plume', plumeGeo, matIvory));
        plumeGeo.dispose();
    } else if (headgearStyle === 'topknot') {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matDark, { claspMat: matBrass, hasTail: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else {
        const hoodGeo = makeHoodShell(L.headH, { style: 'nomad_drape', expand: 1.08, crownExpand: 1.10 });
        const hoodMesh = markNamedPart(makeMesh('merchant_nomad_hood', hoodGeo, matVest));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.05, yEndFrac: 0.68, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.014 * S });
        arm.upperAttachFrame.add(makeMesh(`merchant_sleeve_${side}`, sleeveGeo, matVest));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`merchant_bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const cuffRimGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.24, clearance: 0.020 * S, flareTop: 0.006 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_rim_${side}`, cuffRimGeo, matBrass));
        cuffRimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const studGeo = new THREE.SphereGeometry(0.013 * S, 8, 8);
            const stud = makeMesh(`pauldron_boss_${side}`, studGeo, matBrass);
            stud.position.set(sgn * (pW * 0.38), 0.040 * S, 0.012 * S);
            pPivot.add(stud);
            studGeo.dispose();

            if (pauldronsTier >= 3) {
                const rimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.86, 0.095 * S, 0.016 * S, 2.6 / Math.max(0.05, pW * 0.86), 1.2 / Math.max(0.05, 0.095 * S), { oval: 0.70 }), 0.14);
                const rimMesh = makeMesh(`pauldron_trim_${side}`, rimGeo, matBrass);
                rimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
                rimMesh.position.set(sgn * (pW * 0.36), 0.038 * S, 0);
                pPivot.add(rimMesh);
                rimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.074 * S, rJoint: 0.060 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matDark, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    const packY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const packZ = -(L.torsoD * 0.5 + L.packD * 0.5 + 0.012 * S);
    const packBodyGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.034 * S, 2, 2.3);
    const packBody = markNamedPart(makeMesh('merchant_trade_pack', packBodyGeo, matWood));
    packBody.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(packBody);
    packBodyGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`pack_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.08 * S, packY + 0.06 * S, -(L.torsoD * 0.42)], [sgn * 0.08 * S, packY + 0.06 * S, packZ + 0.02 * S], 0.018 * S, matLeather, { embed: 0.02 * S, parent: trunk.upperTorsoHost });
        const strapGeo = makeRoundedBox(0.032 * S, L.packH + 0.016 * S, L.packD + 0.016 * S, 0.008 * S, 2, 2.4);
        const strap = makeMesh(`pack_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
        strap.position.set(sgn * (L.packW * 0.28), packY, packZ);
        trunk.upperTorsoHost.add(strap);
        strapGeo.dispose();
    }

    const emblemDiscGeo = new THREE.CylinderGeometry(0.068 * S, 0.068 * S, 0.014 * S, 18);
    emblemDiscGeo.rotateX(Math.PI * 0.5);
    const emblemDisc = makeMesh('pack_guild_medallion', emblemDiscGeo, matBrass);
    emblemDisc.position.set(0, packY - 0.01 * S, packZ - L.packD * 0.5 - 0.008 * S);
    trunk.upperTorsoHost.add(emblemDisc);
    emblemDiscGeo.dispose();
    mountSurfaceDecal('guild_medallion_decal', emblemDisc, matGuildDecal, [0.118 * S, 0.118 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 });

    const rugGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rRug, -0.18 * S], [L.rRug * 1.03, 0], [L.rRug, 0.18 * S], [0, 0.18 * S]
    ], 14);
    rugGeo.rotateZ(Math.PI * 0.5);
    const rugRoll = markNamedPart(makeMesh('pack_caravan_rug', rugGeo, matVest));
    rugRoll.position.set(0, packY + L.packH * 0.5 + L.rRug * 0.72, packZ + 0.01 * S);
    trunk.upperTorsoHost.add(rugRoll);
    rugGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tieGeo = new THREE.TorusGeometry(L.rRug + 0.004 * S, 0.007 * S, 6, 14);
        tieGeo.rotateY(Math.PI * 0.5);
        const tie = makeMesh(`rug_strap_${sgn > 0 ? 'l' : 'r'}`, tieGeo, matLeather);
        tie.position.set(sgn * 0.10 * S, packY + L.packH * 0.5 + L.rRug * 0.72, packZ + 0.01 * S);
        trunk.upperTorsoHost.add(tie);
        tieGeo.dispose();
    }

    const lanternX = -(L.packW * 0.5 + 0.048 * S);
    const lanternY = packY - 0.02 * S;
    const lanternZ = packZ - 0.02 * S;
    makeStrutBetween('lantern_hook_arm', [-(L.packW * 0.44), lanternY + 0.085 * S, lanternZ], [lanternX, lanternY + 0.085 * S, lanternZ], 0.010 * S, matBrass, { embed: 0.015 * S, parent: trunk.upperTorsoHost });
    const lanternCapGeo = makeLatheProfile([
        [0, -0.005 * S], [L.rLantern * 1.12, -0.005 * S], [L.rLantern * 0.75, 0.026 * S], [0.012 * S, 0.044 * S], [0, 0.046 * S]
    ], 10);
    const lanternCap = markNamedPart(makeMesh('merchant_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(lanternX, lanternY + 0.042 * S, lanternZ);
    trunk.upperTorsoHost.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rLantern * 0.95, -0.018 * S], [L.rLantern * 1.05, 0.008 * S], [0, 0.008 * S]
    ], 10);
    const lanternBase = makeMesh('merchant_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(lanternX, lanternY - 0.046 * S, lanternZ);
    trunk.upperTorsoHost.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.88, L.rLantern * 0.84, 0.086 * S, 10);
    const lanternGlass = makeMesh('merchant_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, lanternY, lanternZ);
    trunk.upperTorsoHost.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCoreGeo = new THREE.SphereGeometry(L.rLantern * 0.44, 10, 8);
    const lanternCore = makeMesh('merchant_lantern_core', lanternCoreGeo, matGem, false);
    lanternCore.position.set(lanternX, lanternY, lanternZ);
    trunk.upperTorsoHost.add(lanternCore);
    lanternCoreGeo.dispose();

    if (pauldronsTier >= 2) {
        const flaskX = L.packW * 0.5 + 0.036 * S;
        const flaskGeo = makeLatheProfile([
            [0, -0.045 * S], [0.034 * S, -0.040 * S], [0.040 * S, -0.010 * S],
            [0.016 * S, 0.024 * S], [0.020 * S, 0.042 * S], [0, 0.042 * S]
        ], 12);
        const flask = makeMesh('pack_elixir_flask', flaskGeo, matGlass, false);
        flask.position.set(flaskX, packY - 0.02 * S, packZ);
        trunk.upperTorsoHost.add(flask);
        flaskGeo.dispose();

        const liquidGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
        const liquid = makeMesh('pack_elixir_liquid', liquidGeo, matGem, false);
        liquid.position.set(flaskX, packY - 0.036 * S, packZ);
        trunk.upperTorsoHost.add(liquid);
        liquidGeo.dispose();

        const corkGeo = new THREE.CylinderGeometry(0.013 * S, 0.011 * S, 0.018 * S, 8);
        const cork = makeMesh('pack_elixir_cork', corkGeo, matWood);
        cork.position.set(flaskX, packY + 0.026 * S, packZ);
        trunk.upperTorsoHost.add(cork);
        corkGeo.dispose();
    }

    if (pauldronsTier >= 3) {
        const poleX = L.packW * 0.40;
        const poleZ = packZ - 0.04 * S;
        makeStrutBetween('guild_banner_pole', [poleX, packY + 0.02 * S, poleZ], [poleX + 0.04 * S, packY + 0.44 * S, poleZ - 0.04 * S], 0.011 * S, matBrass, { embed: 0.02 * S, parent: trunk.upperTorsoHost });
        const finialGeo = new THREE.OctahedronGeometry(0.024 * S, 0);
        const finial = makeMesh('guild_banner_finial', finialGeo, matBrass);
        finial.position.set(poleX + 0.04 * S, packY + 0.45 * S, poleZ - 0.04 * S);
        trunk.upperTorsoHost.add(finial);
        finialGeo.dispose();

        const pennantGeo = makeSubdividedSheet(0.14 * S, 0.22 * S, 0.008 * S, { segX: 4, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.45, curveZ: -0.025 * S, centered: false });
        const pennant = makeMesh('guild_banner_pennant', pennantGeo, matSash);
        pennant.position.set(poleX + 0.04 * S, packY + 0.41 * S, poleZ - 0.045 * S);
        pennant.rotation.y = 0.35;
        trunk.upperTorsoHost.add(pennant);
        pennantGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.06 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, 0, 0.08 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    addAutoCollider(animGroup, { name: 'col_orc_merchant_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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