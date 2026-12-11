// Asset: santa_claus | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Santa Claus with articulated biped rig, facial morphs, beard, spectacles & gift sack.
// Presets cover classic crimson, compact bare-crown, grand nordic pine, night frost ushanka & alt silhouette.

export const meta = {
    id: 'santa_claus',
    name: 'Santa Claus',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'santa', 'holiday', 'winter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'nordic_pine', 'frost_royal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.18, min: 1.0, max: 1.32, step: 0.04 },
        hatStyle: { type: 'select', group: 'structure', default: 'floppy_pom', options: ['floppy_pom', 'fur_ushanka', 'bare_crown'] },
        hasGiftSack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Santa', values: { colorway: 'classic_crimson', accentColor: '', buildWidth: 1.18, hatStyle: 'floppy_pom', hasGiftSack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Workshop Santa', values: { colorway: 'classic_crimson', accentColor: '', buildWidth: 1.04, hatStyle: 'bare_crown', hasGiftSack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Nordic Father', values: { colorway: 'nordic_pine', accentColor: '', buildWidth: 1.32, hatStyle: 'floppy_pom', hasGiftSack: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Delivery', values: { colorway: 'frost_royal', accentColor: '#FF9E2C', buildWidth: 1.18, hatStyle: 'fur_ushanka', hasGiftSack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pine Fur Cap', values: { colorway: 'nordic_pine', accentColor: '#00E5FF', buildWidth: 1.12, hatStyle: 'fur_ushanka', hasGiftSack: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['festive_gift_sleigh', 'reindeer_mount', 'holiday_candy_staff', 'north_pole_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeVinylHead, evalVinylHeadPoint, makeCanvasDecal, mountSurfaceDecal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'nordic_pine', 'frost_royal'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.0, 1.32, 1.18);
    const hatStyle = pick(options.hatStyle, ['floppy_pom', 'fur_ushanka', 'bare_crown'], 'floppy_pom');
    const hasGiftSack = options.hasGiftSack !== undefined ? Boolean(options.hasGiftSack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, hatStyle, hasGiftSack, nightMode, scale: S });

    const PALETTES = {
        classic_crimson: { coat: '#C93B4B', fur: '#F4F7FA', leather: '#3A261B', brass: '#D4A24C', skin: '#F4C6A8', beard: '#EEF3F8', sack: '#9C6B3F', ribbon: '#2E6F40', eye: '#3B78B8', glow: '#FF9E2C' },
        nordic_pine: { coat: '#2E6F40', fur: '#F2ECE1', leather: '#4A3122', brass: '#DFB054', skin: '#F3C4A6', beard: '#ECE8DF', sack: '#8B5A32', ribbon: '#C93B4B', eye: '#428A5B', glow: '#FFB84D' },
        frost_royal: { coat: '#2F6FD6', fur: '#EEF5FB', leather: '#283142', brass: '#C4D0DC', skin: '#F2C5AB', beard: '#F0F5FA', sack: '#6F5849', ribbon: '#D4A24C', eye: '#2D82D6', glow: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        headCenterY: 0.42 * S * 0.46,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.27 * S * (0.94 + (buildWidth - 1.0) * 0.45),
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_santa_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_santa_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matCoat = makeMat('mat_santa_coat', 'cloth_accent', { color: pal.coat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matFur = makeMat('mat_santa_fur', 'primary_surface', { color: pal.fur, roughness: 0.90, metalness: 0.0, aoBottom: 0.78 });
    const matBeard = makeMat('mat_santa_beard', 'primary_surface', { color: pal.beard, roughness: 0.82, metalness: 0.0, aoBottom: 0.76 });
    const matLeather = makeMat('mat_santa_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_santa_sole', 'secondary_trim', { color: '#282C34', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matBrass = makeMat('mat_santa_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSack = makeMat('mat_santa_sack', 'wood_natural', { color: pal.sack, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matRibbon = makeMat('mat_santa_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.76, metalness: 0.02 });
    const matHolly = makeMat('mat_santa_holly', 'cloth_accent', { color: '#2E6F40', roughness: 0.74, metalness: 0.02 });
    const matBerry = makeMat('mat_santa_berry', 'cloth_accent', { color: '#D62839', roughness: 0.28, metalness: 0.04 });
    const matParchment = makeMat('mat_santa_parchment', 'secondary_trim', { color: '#FFF6E5', roughness: 0.78, metalness: 0.0 });
    const matGlass = makeMat('mat_santa_glass', 'glass_clear', { color: '#C8EEFF', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.36, depthWrite: false });
    const matGlow = makeMat('mat_santa_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('decal_north_pole_seal', (ctx, w, h) => {
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NP', w * 0.5, h * 0.52, w * 0.72);
    }, { size: 256, clipCircle: true, roughness: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_santa_coat) matByName.mat_santa_coat.color.set(p.coat);
        if (matByName.mat_santa_fur) matByName.mat_santa_fur.color.set(p.fur);
        if (matByName.mat_santa_leather) matByName.mat_santa_leather.color.set(p.leather);
        if (matByName.mat_santa_brass) matByName.mat_santa_brass.color.set(p.brass);
        if (matByName.mat_santa_sack) matByName.mat_santa_sack.color.set(p.sack);
        if (matByName.mat_santa_ribbon) matByName.mat_santa_ribbon.color.set(p.ribbon);
        if (matByName.mat_santa_glow) {
            matByName.mat_santa_glow.color.set(g);
            setDayEmissive(matByName.mat_santa_glow, g, 0.25);
            setNightEmissive(matByName.mat_santa_glow, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5,
        waistTuck: 0.03, hipFlare: 0.12
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.23 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCoat);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('santa_torso', torsoSpec.makeTorsoGeo(), matCoat));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.95, { clearance: 0.014 * S, thickness: 0.018 * S, hemFlare: 0.030 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('santa_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const furHemGeo = makeConformedGarmentShell(torsoSpec, 0.005 * S, 0.072 * S, { isTrimBand: true, thickness: 0.018 * S, hemFlare: 0.034 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('coat_fur_hem', furHemGeo, matFur)));
    furHemGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.105 * S, 0.195 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('santa_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const placketPts = [];
    for (let i = 0; i <= 5; i++) {
        const y = (0.04 + i * 0.072) * S;
        placketPts.push(torsoSpec.evalOuterSurfaceAt(y, 0, 0.004 * S));
    }
    const placketGeo = makeTaperedTube(placketPts, 0.026 * S, 12, 8, { profile: 'd_trim', aspect: 0.65, normalHint: [0, 0, 1] });
    trunk.torsoPivot.add(makeMesh('coat_front_placket', placketGeo, matFur));
    placketGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const btnY = (0.25 + i * 0.085) * S;
        const bp = torsoSpec.evalOuterSurfaceAt(btnY, 0, 0.018 * S);
        const btn = makeMesh(`coat_btn_${i + 1}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.009 * S, 2, 2.6), matBrass, false);
        btn.position.set(bp[0], bp[1], bp[2]);
        trunk.torsoPivot.add(btn);
    }

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.15 * S, 0, 0.006 * S);
    const buckleFrame = makeMesh('belt_buckle_frame', makeRoundedBox(0.088 * S, 0.082 * S, 0.024 * S, 0.012 * S, 2, 2.4), matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleInner = makeMesh('belt_buckle_inner', makeRoundedBox(0.052 * S, 0.048 * S, 0.028 * S, 0.006 * S, 2, 2.4), matLeather, false);
    buckleInner.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.001 * S);
    trunk.torsoPivot.add(buckleInner);

    const buckleStar = makeMesh('belt_buckle_star', makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.4), matGlow, false);
    buckleStar.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    buckleStar.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleStar);

    for (const sgn of [-1, 1]) {
        const bp = torsoSpec.evalOuterSurfaceAt(0.15 * S, Math.PI + sgn * 0.42, 0.006 * S);
        const ring = makeMesh(`back_belt_ring_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.036 * S, 0.016 * S, 0.008 * S, 2, 2.4), matBrass, false);
        ring.position.set(bp[0], bp[1], bp[2]);
        trunk.torsoPivot.add(ring);
    }

    const collarPts = [];
    const rCollarX = 0.118 * S * (0.94 + (buildWidth - 1.0) * 0.25);
    const rCollarZ = 0.112 * S;
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(a) * rCollarX, trunk.toUpperTorsoY(L.torsoH - 0.006 * S) + Math.cos(a) * 0.008 * S, Math.cos(a) * rCollarZ]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.034 * S, 20, 8, { closed: true });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('santa_fur_collar', collarGeo, matFur)));
    collarGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.14 * S, -1.25, 0.010 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, { mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.038 * S, strapThick: 0.012 * S, inBackMountSpace: false });
    trunk.torsoPivot.add(markNamedPart(makeMesh('sack_bandolier_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, 0.36, 0.018 * S);
    const strapClasp = makeMesh('strap_clasp_l', makeRoundedBox(0.036 * S, 0.044 * S, 0.018 * S, 0.007 * S, 2, 2.4), matBrass, false);
    strapClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
    strapClasp.rotation.set(0, 0.36, -0.52);
    trunk.torsoPivot.add(strapClasp);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.13 * S, 1.38, 0.022 * S);
    const pouchBody = markNamedPart(makeMesh('nice_list_pouch', makeRoundedBox(0.056 * S, 0.092 * S, 0.088 * S, 0.014 * S, 2, 2.4), matLeather));
    pouchBody.position.set(pouchPos[0], pouchPos[1] - 0.025 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchBody);

    const pouchFlap = makeMesh('nice_list_flap', makeRoundedBox(0.062 * S, 0.044 * S, 0.092 * S, 0.012 * S, 2, 2.4), matCoat, false);
    pouchFlap.position.set(pouchPos[0] + 0.006 * S, pouchPos[1] + 0.004 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    mountSurfaceDecal('nice_list_seal', pouchFlap, matSealDecal, [0.032 * S, 0.032 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 });

    const scrollGeo = makeLatheProfile([[0, -0.055 * S], [0.016 * S, -0.055 * S], [0.016 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const scrollMesh = makeMesh('nice_list_scroll', scrollGeo, matParchment, false);
    scrollMesh.position.set(pouchPos[0] + 0.005 * S, pouchPos[1] + 0.036 * S, pouchPos[2] + 0.012 * S);
    scrollMesh.rotation.set(0.35, 0, -0.22);
    trunk.torsoPivot.add(scrollMesh);
    scrollGeo.dispose();

    const charmPos = torsoSpec.evalOuterSurfaceAt(0.12 * S, -1.42, 0.024 * S);
    const lanternCap = makeMesh('hip_lantern_cap', makeRoundedBox(0.046 * S, 0.020 * S, 0.046 * S, 0.006 * S, 2, 2.4), matBrass, false);
    lanternCap.position.set(charmPos[0], charmPos[1] + 0.004 * S, charmPos[2]);
    trunk.torsoPivot.add(lanternCap);

    const lanternCore = makeMesh('hip_lantern_core', makeRoundedBox(0.036 * S, 0.056 * S, 0.036 * S, 0.012 * S, 2, 2.5), matGlow, false);
    lanternCore.position.set(charmPos[0], charmPos[1] - 0.032 * S, charmPos[2]);
    trunk.torsoPivot.add(lanternCore);

    const lanternBase = makeMesh('hip_lantern_base', makeRoundedBox(0.044 * S, 0.016 * S, 0.044 * S, 0.005 * S, 2, 2.4), matBrass, false);
    lanternBase.position.set(charmPos[0], charmPos[1] - 0.064 * S, charmPos[2]);
    trunk.torsoPivot.add(lanternBase);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('santa_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.eye, highlightStyle: 'anime_dual',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22 });

        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, 0.022 * S, 0.012 * S, 0.008 * S, 2, 2.5), matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: -0.003 * S });

        const bInner = evalVinylHeadPoint(L.headH, sgn * 11, 13, 0.009 * S);
        const bMid = evalVinylHeadPoint(L.headH, sgn * 22, 16, 0.011 * S);
        const bOuter = evalVinylHeadPoint(L.headH, sgn * 33, 12, 0.008 * S);
        const browGeo = makeTaperedTube([
            [bInner[0], bInner[1] + L.headCenterY, bInner[2]],
            [bMid[0], bMid[1] + L.headCenterY, bMid[2]],
            [bOuter[0], bOuter[1] + L.headCenterY, bOuter[2]]
        ], [0.014 * S, 0.016 * S, 0.010 * S], 8, 6);
        trunk.headPivot.add(makeMesh(`brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matBeard, false));
        browGeo.dispose();
    }

    const rLens = 0.044 * S;
    const bridgePt = evalVinylHeadPoint(L.headH, 0, -4, 0.028 * S);
    const bridgeMesh = makeMesh('glasses_bridge', makeRoundedBox(0.036 * S, 0.008 * S, 0.008 * S, 0.003 * S, 2, 2.2), matBrass, false);
    bridgeMesh.position.set(bridgePt[0], bridgePt[1] + L.headCenterY, bridgePt[2]);
    trunk.headPivot.add(bridgeMesh);

    for (const sgn of [-1, 1]) {
        const gCenter = evalVinylHeadPoint(L.headH, sgn * 22, -5, 0.026 * S);
        const rimPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            rimPts.push([Math.cos(a) * rLens, Math.sin(a) * rLens * 0.88, 0]);
        }
        const rimGeo = makeTaperedTube(rimPts, 0.0045 * S, 16, 6, { closed: true });
        const rimMesh = makeMesh(`glasses_rim_${sgn > 0 ? 'l' : 'r'}`, rimGeo, matBrass, false);
        rimMesh.position.set(gCenter[0], gCenter[1] + L.headCenterY, gCenter[2]);
        rimMesh.rotation.y = sgn * 0.24;
        trunk.headPivot.add(rimMesh);
        rimGeo.dispose();

        const lensGeo = makeLatheProfile([[0, -0.002 * S], [rLens * 0.92, -0.002 * S], [rLens * 0.92, 0.002 * S], [0, 0.002 * S]], 12);
        const lensMesh = makeMesh(`glasses_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlass, false);
        lensMesh.position.set(gCenter[0], gCenter[1] + L.headCenterY, gCenter[2]);
        lensMesh.rotation.set(Math.PI * 0.5, 0, -sgn * 0.24);
        trunk.headPivot.add(lensMesh);
        lensGeo.dispose();

        const tFront = evalVinylHeadPoint(L.headH, sgn * 40, -4, 0.020 * S);
        const tEar = evalVinylHeadPoint(L.headH, sgn * 84, -3, 0.006 * S);
        const templeGeo = makeTaperedTube([
            [tFront[0], tFront[1] + L.headCenterY, tFront[2]],
            [tEar[0], tEar[1] + L.headCenterY, tEar[2]]
        ], 0.004 * S, 6, 6);
        trunk.headPivot.add(makeMesh(`glasses_temple_${sgn > 0 ? 'l' : 'r'}`, templeGeo, matBrass, false));
        templeGeo.dispose();
    }

    const beardGeo = makeSmoothBlob(0.145 * S, { wSeg: 14, hSeg: 12, amp: 0.06, freq: 3.2, scaleX: 1.24, scaleY: 1.18, scaleZ: 0.82, seed: 42 });
    const beardMesh = markNamedPart(makeMesh('santa_beard_main', beardGeo, matBeard));
    const chinPt = evalVinylHeadPoint(L.headH, 0, -48, 0.024 * S);
    beardMesh.position.set(0, chinPt[1] + L.headCenterY - 0.065 * S, chinPt[2] + 0.018 * S);
    trunk.headPivot.add(beardMesh);
    beardGeo.dispose();

    for (const sgn of [-1, 1]) {
        const mStart = evalVinylHeadPoint(L.headH, sgn * 6, -24, 0.018 * S);
        const mMid = evalVinylHeadPoint(L.headH, sgn * 24, -27, 0.024 * S);
        const mTip = evalVinylHeadPoint(L.headH, sgn * 44, -22, 0.018 * S);
        const mustGeo = makeTaperedTube([
            [mStart[0], mStart[1] + L.headCenterY, mStart[2]],
            [mMid[0], mMid[1] + L.headCenterY, mMid[2]],
            [mTip[0], mTip[1] + L.headCenterY, mTip[2]]
        ], [0.026 * S, 0.028 * S, 0.012 * S], 10, 8);
        trunk.headPivot.add(markNamedPart(makeMesh(`mustache_${sgn > 0 ? 'l' : 'r'}`, mustGeo, matBeard)));
        mustGeo.dispose();

        const sideStart = evalVinylHeadPoint(L.headH, sgn * 56, -24, 0.010 * S);
        const sideEnd = evalVinylHeadPoint(L.headH, sgn * 28, -62, 0.026 * S);
        const curlGeo = makeTaperedTube([
            [sideStart[0], sideStart[1] + L.headCenterY, sideStart[2]],
            [sideEnd[0], sideEnd[1] + L.headCenterY - 0.04 * S, sideEnd[2] + 0.012 * S]
        ], [0.032 * S, 0.042 * S], 8, 8);
        trunk.headPivot.add(makeMesh(`beard_curl_${sgn > 0 ? 'l' : 'r'}`, curlGeo, matBeard));
        curlGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, nose: matBlush }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: roleProfile.mouthStyle,
        extraFeatureMeshes: [{ mesh: beardMesh, partRole: 'beard' }]
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matBeard, { underHelmet: hatStyle !== 'bare_crown', hasAhoge: false });
    hair.group.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(hair.group);

    if (hatStyle === 'floppy_pom') {
        const brimPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            const p = evalVinylHeadPoint(L.headH, az, 26, 0.018 * S);
            brimPts.push([p[0], p[1] + L.headCenterY, p[2]]);
        }
        const brimGeo = makeTaperedTube(brimPts, 0.042 * S, 24, 10, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('hat_fur_brim', brimGeo, matFur)));
        brimGeo.dispose();

        const conePts = [
            [0, L.headCenterY + L.headH * 0.24, 0],
            [-0.035 * S, L.headCenterY + L.headH * 0.56, -0.025 * S],
            [-0.145 * S, L.headCenterY + L.headH * 0.72, -0.065 * S],
            [-0.245 * S, L.headCenterY + L.headH * 0.54, -0.095 * S],
            [-0.275 * S, L.headCenterY + L.headH * 0.34, -0.105 * S]
        ];
        const coneGeo = makeTaperedTube(conePts, [0.188 * S, 0.142 * S, 0.088 * S, 0.044 * S, 0.022 * S], 18, 12);
        trunk.headPivot.add(markNamedPart(makeMesh('hat_cone', coneGeo, matCoat)));
        coneGeo.dispose();

        const rPom = 0.056 * S;
        const pomMesh = markNamedPart(makeMesh('hat_pom', makeSmoothBlob(rPom, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 4.0, seed: 7 }), matFur));
        pomMesh.position.set(-0.28 * S, L.headCenterY + L.headH * 0.30, -0.108 * S);
        trunk.headPivot.add(pomMesh);

        const hollyAnchor = evalVinylHeadPoint(L.headH, 42, 30, 0.052 * S);
        for (const [idx, rotZ] of [-0.45, 0.38].entries()) {
            const leaf = makeMesh(`holly_leaf_${idx + 1}`, makeRoundedBox(0.052 * S, 0.024 * S, 0.010 * S, 0.004 * S, 2, 2.2), matHolly, false);
            leaf.position.set(hollyAnchor[0] + idx * 0.012 * S, hollyAnchor[1] + L.headCenterY + idx * 0.010 * S, hollyAnchor[2] + 0.008 * S);
            leaf.rotation.set(0, 0.65, rotZ);
            trunk.headPivot.add(leaf);
        }
        for (let b = 0; b < 2; b++) {
            const berry = makeMesh(`holly_berry_${b + 1}`, makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBerry, false);
            berry.position.set(hollyAnchor[0] + b * 0.014 * S, hollyAnchor[1] + L.headCenterY - 0.004 * S, hollyAnchor[2] + 0.016 * S);
            trunk.headPivot.add(berry);
        }
    } else if (hatStyle === 'fur_ushanka') {
        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            const p = evalVinylHeadPoint(L.headH, az, 30, 0.022 * S);
            bandPts.push([p[0], p[1] + L.headCenterY, p[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.052 * S, 22, 10, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('ushanka_band', bandGeo, matFur)));
        bandGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0], [0.195 * S, 0], [0.185 * S, 0.075 * S], [0.13 * S, 0.13 * S], [0, 0.145 * S]
        ], 16);
        const crownMesh = markNamedPart(makeMesh('ushanka_crown', crownGeo, matCoat));
        crownMesh.position.set(0, L.headCenterY + L.headH * 0.28, 0);
        trunk.headPivot.add(crownMesh);
        crownGeo.dispose();

        for (const sgn of [-1, 1]) {
            const flapPt = evalVinylHeadPoint(L.headH, sgn * 88, 6, 0.024 * S);
            const flap = makeMesh(`ushanka_flap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.135 * S, 0.092 * S, 0.014 * S, 2, 2.4), matFur);
            flap.position.set(flapPt[0], flapPt[1] + L.headCenterY - 0.02 * S, flapPt[2]);
            flap.rotation.z = sgn * 0.14;
            trunk.headPivot.add(flap);
        }

        const badgePt = evalVinylHeadPoint(L.headH, 0, 34, 0.068 * S);
        const badge = makeMesh('ushanka_badge', makeRoundedBox(0.044 * S, 0.044 * S, 0.016 * S, 0.008 * S, 2, 2.4), matBrass, false);
        badge.position.set(badgePt[0], badgePt[1] + L.headCenterY, badgePt[2]);
        badge.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(badge);
    } else {
        const sprigPt = evalVinylHeadPoint(L.headH, 62, 18, 0.022 * S);
        const sprigLeaf = makeMesh('ear_holly_leaf', makeRoundedBox(0.048 * S, 0.022 * S, 0.010 * S, 0.004 * S, 2, 2.2), matHolly, false);
        sprigLeaf.position.set(sprigPt[0], sprigPt[1] + L.headCenterY, sprigPt[2]);
        sprigLeaf.rotation.set(0, 1.0, 0.35);
        trunk.headPivot.add(sprigLeaf);

        const sprigBerry = makeMesh('ear_holly_berry', makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBerry, false);
        sprigBerry.position.set(sprigPt[0] + 0.008 * S, sprigPt[1] + L.headCenterY - 0.006 * S, sprigPt[2] + 0.012 * S);
        trunk.headPivot.add(sprigBerry);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.016 * S, yStartFrac: 0.62, yEndFrac: 0.96 });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matFur));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCoat, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const bootCuffGeo = makeConformedLimbCuff(leg, { clearance: 0.016 * S, flareTop: 0.014 * S, flareBot: 0.008 * S, yStartFrac: 0.28, yEndFrac: 0.48 });
        leg.lowerAttachFrame.add(makeMesh(`boot_fur_cuff_${side}`, bootCuffGeo, matFur));
        bootCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasGiftSack) {
        const sackPivot = makeBonePivot('sack_pivot', trunk.upperTorsoHost, [
            -0.02 * S, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.50 + 0.055 * S)
        ], {
            role: 'backpack_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-8, 12], z: [-10, 10] }
        });

        const sackBodyGeo = makeSmoothBlob(0.205 * S, { wSeg: 14, hSeg: 12, amp: 0.06, freq: 2.6, scaleX: 1.05, scaleY: 1.24, scaleZ: 0.88, seed: 19 });
        const sackBody = markNamedPart(makeMesh('gift_sack_body', sackBodyGeo, matSack));
        sackBody.position.set(0, -0.06 * S, -0.095 * S);
        sackPivot.add(sackBody);
        sackBodyGeo.dispose();

        const sackNeckGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.062 * S, 0.045 * S], [0.115 * S, 0.105 * S], [0.095 * S, 0.112 * S], [0, 0.095 * S]
        ], 14);
        const sackNeck = makeMesh('gift_sack_neck', sackNeckGeo, matSack);
        sackNeck.position.set(0.01 * S, 0.145 * S, -0.075 * S);
        sackNeck.rotation.set(-0.22, 0, -0.12);
        sackPivot.add(sackNeck);
        sackNeckGeo.dispose();

        const ropePts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ropePts.push([0.01 * S + Math.cos(a) * 0.070 * S, 0.185 * S, -0.082 * S + Math.sin(a) * 0.070 * S]);
        }
        const ropeGeo = makeTaperedTube(ropePts, 0.014 * S, 16, 6, { closed: true });
        sackPivot.add(makeMesh('gift_sack_rope', ropeGeo, matBrass, false));
        ropeGeo.dispose();

        const giftBox = markNamedPart(makeMesh('gift_box_1', makeRoundedBox(0.115 * S, 0.115 * S, 0.115 * S, 0.012 * S, 2, 2.2), matCoat));
        giftBox.position.set(0.055 * S, 0.245 * S, -0.088 * S);
        giftBox.rotation.set(-0.18, 0.32, -0.24);
        sackPivot.add(giftBox);

        const ribA = makeMesh('gift_ribbon_a', makeRoundedBox(0.124 * S, 0.124 * S, 0.024 * S, 0.004 * S, 2, 2.2), matRibbon, false);
        ribA.position.copy(giftBox.position);
        ribA.rotation.copy(giftBox.rotation);
        sackPivot.add(ribA);

        const ribB = makeMesh('gift_ribbon_b', makeRoundedBox(0.024 * S, 0.124 * S, 0.124 * S, 0.004 * S, 2, 2.2), matRibbon, false);
        ribB.position.copy(giftBox.position);
        ribB.rotation.copy(giftBox.rotation);
        sackPivot.add(ribB);

        const caneGeo = makeTaperedTube([
            [-0.045 * S, 0.16 * S, -0.085 * S],
            [-0.075 * S, 0.30 * S, -0.095 * S],
            [-0.088 * S, 0.345 * S, -0.098 * S],
            [-0.122 * S, 0.348 * S, -0.098 * S],
            [-0.138 * S, 0.312 * S, -0.098 * S]
        ], 0.016 * S, 16, 8);
        sackPivot.add(makeMesh('gift_candy_cane', caneGeo, matFur));
        caneGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.14 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_santa_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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