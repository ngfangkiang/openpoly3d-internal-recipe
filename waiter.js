// Asset: waiter | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Classic Bistro Waiter (vinyl_chibi · biped_humanoid · hybrid soft-rigging)

export const meta = {
    id: 'waiter',
    name: 'Classic Bistro Waiter',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'waiter', 'bistro', 'hospitality', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'paris_bistro', options: ['paris_bistro', 'royal_maitre', 'night_lounge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        apronStyle: { type: 'select', group: 'structure', default: 'full_bistro', options: ['none', 'waist_bistro', 'full_bistro'] },
        hasTowelAndPad: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Paris Bistro', values: { colorway: 'paris_bistro', accentColor: '', buildWidth: 1.0, apronStyle: 'full_bistro', hasTowelAndPad: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cafe Runner', values: { colorway: 'paris_bistro', accentColor: '', buildWidth: 0.88, apronStyle: 'waist_bistro', hasTowelAndPad: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Head Maitre d', values: { colorway: 'royal_maitre', accentColor: '', buildWidth: 1.18, apronStyle: 'none', hasTowelAndPad: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Lounge', values: { colorway: 'night_lounge', accentColor: '#FF9E2C', buildWidth: 1.06, apronStyle: 'waist_bistro', hasTowelAndPad: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sommelier', values: { colorway: 'royal_maitre', accentColor: '#C93B4B', buildWidth: 0.94, apronStyle: 'full_bistro', hasTowelAndPad: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['silver_serving_tray', 'bistro_cafe_table', 'espresso_coffee_machine', 'french_bistro_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeBonePivot, bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['paris_bistro', 'royal_maitre', 'night_lounge'], 'paris_bistro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const apronStyle = pick(options.apronStyle, ['none', 'waist_bistro', 'full_bistro'], 'full_bistro');
    const hasTowelAndPad = options.hasTowelAndPad !== undefined ? Boolean(options.hasTowelAndPad) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, apronStyle, hasTowelAndPad, nightMode, scale: S });

    const PALETTES = {
        paris_bistro: { vest: '#2F343F', vestTrim: '#22262F', shirt: '#F7F4EE', trouser: '#282C35', apron: '#F4EFE6', accent: '#B83344', brass: '#D4A24C', skin: '#F4C6A8', hair: '#322621', shoe: '#24272E', leather: '#4B3222', glow: '#FF9E2C' },
        royal_maitre: { vest: '#233554', vestTrim: '#1A2740', shirt: '#FFF8EC', trouser: '#1F2A3E', apron: '#E6E1D6', accent: '#C9963B', brass: '#E2B659', skin: '#F2C1A0', hair: '#2A2D36', shoe: '#20232B', leather: '#523421', glow: '#FFD166' },
        night_lounge: { vest: '#262934', vestTrim: '#1B1E27', shirt: '#DCE2EC', trouser: '#1E212B', apron: '#303644', accent: '#2F6FD6', brass: '#C5CBD6', skin: '#ECC0A2', hair: '#252934', shoe: '#1C1F26', leather: '#3A2A20', glow: '#00E5FF' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.paris_bistro;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        apronLen: (apronStyle === 'full_bistro' ? 0.38 : 0.32) * S
    });

    const matSkin = makeMat('mat_waiter_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_waiter_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matLip = makeMat('mat_waiter_lip', 'organic_skin', { color: '#D47B6A', roughness: 0.42, metalness: 0.02 });
    const matHair = makeMat('mat_waiter_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matShirt = makeMat('mat_waiter_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_waiter_vest', 'secondary_trim', { color: pal.vest, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matVestTrim = makeMat('mat_waiter_vest_trim', 'secondary_trim', { color: pal.vestTrim, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold' });
    const matTrouser = makeMat('mat_waiter_trouser', 'primary_surface', { color: pal.trouser, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matApron = makeMat('mat_waiter_apron', 'cloth_accent', { color: pal.apron, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matAccent = makeMat('mat_waiter_accent', 'cloth_accent', { color: accentHex, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_waiter_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matShoe = makeMat('mat_waiter_shoe', 'secondary_trim', { color: pal.shoe, roughness: 0.28, metalness: 0.08, microKind: 'leather' });
    const matShoeSole = makeMat('mat_waiter_sole', 'stone_mineral', { color: '#262930', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matBrass = makeMat('mat_waiter_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matPaper = makeMat('mat_waiter_paper', 'primary_surface', { color: '#FFF6E5', roughness: 0.84, metalness: 0.0 });
    const matGlow = makeMat('mat_waiter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_waiter_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#232833';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E2B659';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BISTRO', w * 0.5, h * 0.42, w - 40);
        ctx.fillStyle = '#E2B659';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('★ SERVICE ★', w * 0.5, h * 0.75, w - 40);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.2, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.paris_bistro;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_waiter_vest) matByName.mat_waiter_vest.color.set(p.vest);
        if (matByName.mat_waiter_vest_trim) matByName.mat_waiter_vest_trim.color.set(p.vestTrim);
        if (matByName.mat_waiter_shirt) matByName.mat_waiter_shirt.color.set(p.shirt);
        if (matByName.mat_waiter_trouser) matByName.mat_waiter_trouser.color.set(p.trouser);
        if (matByName.mat_waiter_apron) matByName.mat_waiter_apron.color.set(p.apron);
        if (matByName.mat_waiter_accent) matByName.mat_waiter_accent.color.set(aHex);
        if (matByName.mat_waiter_brass) matByName.mat_waiter_brass.color.set(p.brass);
        if (matByName.mat_waiter_shoe) matByName.mat_waiter_shoe.color.set(p.shoe);
        if (matByName.mat_waiter_glow) {
            matByName.mat_waiter_glow.color.set(gHex);
            setDayEmissive(matByName.mat_waiter_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_waiter_glow, gHex, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrouser);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, L.torsoH * 0.93, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 26, lapelFlare: 0.012 * S, hemFlare: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('waiter_waistcoat', vestGeo, matVest)));
    vestGeo.dispose();

    const placketPt = torsoSpec.evalSurfaceAt(L.torsoH * 0.58, 0, 0.008 * S);
    const placketGeo = makeRoundedBox(0.034 * S, L.torsoH * 0.56, 0.016 * S, 0.005 * S, 2, 2.4);
    const placketMesh = makeMesh('shirt_placket', placketGeo, matShirt);
    placketMesh.position.set(0, placketPt[1], placketPt[2]);
    trunk.torsoPivot.add(placketMesh);
    placketGeo.dispose();

    const rBtn = 0.011 * S;
    for (let i = 0; i < 3; i++) {
        const btnY = L.torsoH * (0.28 + i * 0.15);
        const btnPt = torsoSpec.evalOuterSurfaceAt(btnY, 0, 0.004 * S);
        const btnGeo = new THREE.CylinderGeometry(rBtn, rBtn, 0.008 * S, 8);
        btnGeo.rotateX(Math.PI * 0.5);
        const btn = makeMesh(`vest_btn_${i + 1}`, btnGeo, matBrass, false);
        btn.position.set(btnPt[0], btnPt[1], btnPt[2]);
        trunk.torsoPivot.add(btn);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.30, sgn * 0.42, 0.004 * S);
        const pGeo = makeRoundedBox(0.058 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const pWelt = makeMesh(`vest_pocket_${side}`, pGeo, matVestTrim, false);
        pWelt.position.set(pPt[0], pPt[1], pPt[2]);
        pWelt.rotation.y = sgn * 0.38;
        trunk.torsoPivot.add(pWelt);
        pGeo.dispose();
    }

    const watchStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.43, 0.03, 0.006 * S);
    const watchMid = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.31, 0.24, 0.012 * S);
    const watchEnd = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.32, 0.42, 0.006 * S);
    const watchChainGeo = makeTaperedTube([watchStart, watchMid, watchEnd], 0.0045 * S, 10, 6);
    trunk.torsoPivot.add(makeMesh('watch_chain', watchChainGeo, matBrass, false));
    watchChainGeo.dispose();

    const fobPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.40, 0.04, 0.008 * S);
    const fobGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.012 * S, 0.006 * S, 2, 2.4);
    const fobMesh = makeMesh('watch_fob', fobGeo, matGlow, false);
    fobMesh.position.set(fobPt[0], fobPt[1], fobPt[2]);
    trunk.torsoPivot.add(fobMesh);
    fobGeo.dispose();

    const psPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.38, 0.006 * S);
    const psGeo = makeRoundedBox(0.042 * S, 0.034 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const pocketSquare = makeMesh('pocket_square', psGeo, matAccent, false);
    pocketSquare.position.set(psPt[0], psPt[1], psPt[2]);
    pocketSquare.rotation.set(0, 0.36, -0.18);
    trunk.torsoPivot.add(pocketSquare);
    psGeo.dispose();

    const badgePt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.73, -0.38, 0.006 * S);
    const badgeGeo = makeRoundedBox(0.068 * S, 0.034 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const badgeMesh = makeMesh('name_badge', badgeGeo, matBrass, false);
    badgeMesh.position.set(badgePt[0], badgePt[1], badgePt[2]);
    badgeMesh.rotation.y = -0.36;
    trunk.torsoPivot.add(badgeMesh);
    badgeGeo.dispose();
    mountSurfaceDecal('name_badge_decal', badgeMesh, badgeDecalMat, [0.060 * S, 0.028 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const backSeamPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.50, Math.PI, 0.002 * S);
    const backSeamGeo = makeRoundedBox(0.016 * S, L.torsoH * 0.74, 0.012 * S, 0.004 * S, 2, 2.4);
    const backSeam = makeMesh('vest_back_seam', backSeamGeo, matVestTrim, false);
    backSeam.position.set(backSeamPt[0], backSeamPt[1], backSeamPt[2]);
    trunk.torsoPivot.add(backSeam);
    backSeamGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cinchPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.34, Math.PI - sgn * 0.24, 0.005 * S);
        const cinchGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.4);
        const cinchStrap = makeMesh(`back_cinch_${side}`, cinchGeo, matVestTrim, false);
        cinchStrap.position.set(cinchPt[0], cinchPt[1], cinchPt[2]);
        cinchStrap.rotation.y = -sgn * 0.22;
        trunk.torsoPivot.add(cinchStrap);
        cinchGeo.dispose();
    }
    const cinchBklPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.34, Math.PI, 0.008 * S);
    const cinchBklGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const cinchBuckle = makeMesh('back_cinch_buckle', cinchBklGeo, matBrass, false);
    cinchBuckle.position.set(cinchBklPt[0], cinchBklPt[1], cinchBklPt[2]);
    trunk.torsoPivot.add(cinchBuckle);
    cinchBklGeo.dispose();

    const beltMat = apronStyle === 'none' ? matLeather : matApron;
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.125 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('waiter_belt', beltGeo, beltMat)));
    beltGeo.dispose();

    if (apronStyle === 'none') {
        const bklPos = torsoSpec.evalOuterSurfaceAt(0.088 * S, 0, 0.004 * S);
        const bklGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.020 * S, 0.007 * S, 2, 2.5);
        const bklMesh = makeMesh('belt_buckle', bklGeo, matBrass, false);
        bklMesh.position.set(bklPos[0], bklPos[1], bklPos[2]);
        trunk.torsoPivot.add(bklMesh);
        bklGeo.dispose();
    } else {
        const tiePt = torsoSpec.evalOuterSurfaceAt(0.088 * S, Math.PI, 0.006 * S);
        const tieKnotGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.026 * S, 0.010 * S, 2, 2.5);
        const tieKnot = makeMesh('apron_tie_knot', tieKnotGeo, matApron, false);
        tieKnot.position.set(tiePt[0], tiePt[1], tiePt[2]);
        trunk.torsoPivot.add(tieKnot);
        tieKnotGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const tailPts = [
                [tiePt[0] + sgn * 0.012 * S, tiePt[1], tiePt[2] - 0.004 * S],
                [tiePt[0] + sgn * 0.045 * S, tiePt[1] - 0.075 * S, tiePt[2] - 0.022 * S],
                [tiePt[0] + sgn * 0.062 * S, tiePt[1] - 0.165 * S, tiePt[2] - 0.030 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.016 * S, 0.018 * S, 0.014 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, -1] });
            trunk.torsoPivot.add(makeMesh(`apron_tie_tail_${side}`, tailGeo, matApron, false));
            tailGeo.dispose();
        }

        const frontWaistPt = torsoSpec.evalOuterSurfaceAt(0.065 * S, 0, 0.008 * S);
        const apronPivot = makeBonePivot('apron_pivot', trunk.hipsPivot, [0, L.torsoLocalY + 0.065 * S, frontWaistPt[2]], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-32, 16], z: [-14, 14] }
        });
        const apronSheetGeo = makeSubdividedSheet(L.torsoW * 1.06, L.apronLen, 0.014 * S, {
            segX: 8, segY: 8, topWidthRatio: 0.94, bottomWidthRatio: 1.08,
            wrapCurvX: 1.35, curveZ: 0.028 * S, pleatAmp: 0.005 * S, pleatCount: 3, centered: false
        });
        const apronRig = bindAutoSkinByAxis('waiter_apron_skirt', apronSheetGeo, matApron, {
            boneCount: 3, bonePrefix: 'apron', axis: 'y', invert: true, pinRoot: true, parent: apronPivot
        });
        markNamedPart(apronRig.mesh);
        apronSheetGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const apGeo = makeRoundedBox(0.088 * S, 0.092 * S, 0.014 * S, 0.005 * S, 2, 2.4);
            const apMesh = makeMesh(`apron_pocket_${side}`, apGeo, matApron, false);
            apMesh.position.set(sgn * 0.078 * S, -0.095 * S, 0.012 * S);
            apMesh.rotation.y = sgn * 0.24;
            apronRig.bones[0].add(apMesh);
            apGeo.dispose();
        }

        if (apronStyle === 'full_bistro') {
            const bibH = L.torsoH * 0.64;
            const bibW = L.torsoW * 0.56;
            const bibCenterPt = torsoSpec.evalOuterSurfaceAt(0.11 * S + bibH * 0.5, 0, 0.012 * S);
            const bibGeo = makeCurvedPatch(bibW, bibH, 0.014 * S, 1.45 / Math.max(0.1, bibW), 0.35 / Math.max(0.1, bibH), { segX: 8, segY: 8, oval: 0.12 });
            const bibMesh = markNamedPart(makeMesh('apron_bib', bibGeo, matApron));
            bibMesh.position.set(0, bibCenterPt[1], bibCenterPt[2]);
            trunk.torsoPivot.add(bibMesh);
            bibGeo.dispose();

            const strapPts = [
                [bibW * 0.38, 0.11 * S + bibH - 0.012 * S, bibCenterPt[2] - 0.008 * S],
                [0.072 * S, L.torsoH + 0.018 * S, 0.032 * S],
                [0, L.torsoH + 0.028 * S, -0.068 * S],
                [-0.072 * S, L.torsoH + 0.018 * S, 0.032 * S],
                [-bibW * 0.38, 0.11 * S + bibH - 0.012 * S, bibCenterPt[2] - 0.008 * S]
            ];
            const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 18, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] });
            trunk.torsoPivot.add(makeMesh('apron_neck_strap', strapGeo, matApron, false));
            strapGeo.dispose();
        }
    }

    const rNeck = 0.056 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.074 * S, 0], [0.078 * S, 0.014 * S], [0.072 * S, 0.044 * S], [0.064 * S, 0.050 * S], [0, 0.050 * S]
    ], 16);
    const collarMesh = makeMesh('shirt_collar_band', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = makeRoundedBox(0.046 * S, 0.030 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const wingMesh = makeMesh(`collar_wing_${side}`, wingGeo, matShirt, false);
        wingMesh.position.set(sgn * 0.036 * S, trunk.toUpperTorsoY(L.torsoH + 0.008 * S), 0.072 * S);
        wingMesh.rotation.set(0.16, sgn * 0.42, -sgn * 0.28);
        trunk.upperTorsoHost.add(wingMesh);
        wingGeo.dispose();
    }

    const bowY = trunk.toUpperTorsoY(L.torsoH + 0.002 * S);
    const bowZ = 0.084 * S;
    const bowKnotGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.018 * S, 0.007 * S, 2, 2.5);
    const bowKnot = markNamedPart(makeMesh('bowtie_knot', bowKnotGeo, matAccent, false));
    bowKnot.position.set(0, bowY, bowZ);
    trunk.upperTorsoHost.add(bowKnot);
    bowKnotGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bwGeo = makeRoundedBox(0.048 * S, 0.034 * S, 0.018 * S, 0.008 * S, 2, 2.4, 1.25);
        const bwMesh = makeMesh(`bowtie_wing_${side}`, bwGeo, matAccent, false);
        bwMesh.position.set(sgn * 0.034 * S, bowY, bowZ - 0.002 * S);
        bwMesh.rotation.set(0, -sgn * 0.16, sgn * 0.12);
        trunk.upperTorsoHost.add(bwMesh);
        bwGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: '#3D2B1F', highlightStyle: 'anime_dual', showLash: true, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.044 * S, 0.020 * S, 0.010 * S, 0.008 * S, 2, 2.4);
        const blushMesh = makeMesh(`blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();

        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.006 * S);
        const earGeo = makeRoundedBox(0.034 * S, 0.062 * S, 0.038 * S, 0.014 * S, 2, 2.4);
        const earMesh = makeMesh(`ear_${side}`, earGeo, matSkin);
        earMesh.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();
    }

    const mustacheMeshes = [];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const m0 = evalVinylHeadPoint(L.headH, sgn * 2, -20, 0.006 * S);
        const m1 = evalVinylHeadPoint(L.headH, sgn * 16, -22, 0.014 * S);
        const m2 = evalVinylHeadPoint(L.headH, sgn * 27, -17, 0.018 * S);
        const mGeo = makeTaperedTube([
            [m0[0], L.headH * 0.46 + m0[1], m0[2]],
            [m1[0], L.headH * 0.46 + m1[1], m1[2]],
            [m2[0], L.headH * 0.46 + m2[1], m2[2]]
        ], [0.013 * S, 0.015 * S, 0.005 * S], 10, 6, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        const mMesh = makeMesh(`mustache_${side}`, mGeo, matHair, false);
        trunk.headPivot.add(mMesh);
        mustacheMeshes.push({ mesh: mMesh, partRole: 'beard' });
        mGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, lip: matLip, nose: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle || 'vinyl_button',
        mouthStyle: 'sculpted_cavity',
        extraFeatureMeshes: mustacheMeshes
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false, partXRatio: 0.32 });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    let armLRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShirt, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        if (side === 'l') armLRef = arm;
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const capGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.34, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_cap_${side}`, capGeo, matShirt));
        capGeo.dispose();

        const cuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.64, yEndFrac: 0.96, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.009 * S });
        arm.lowerAttachFrame.add(makeMesh(`french_cuff_${side}`, cuffGeo, matShirt));
        cuffGeo.dispose();

        const linkGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 8);
        linkGeo.rotateZ(Math.PI * 0.5);
        const cufflink = makeMesh(`cufflink_${side}`, linkGeo, matBrass, false);
        cufflink.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.80, 0);
        arm.lowerAttachFrame.add(cufflink);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matShirt, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    if (hasTowelAndPad && armLRef) {
        const towelTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.088 * S, 0.022 * S, 0.008 * S, 2, 2.4), 0.08);
        const towelTop = markNamedPart(makeMesh('service_towel_wrap', towelTopGeo, matApron));
        towelTop.position.set(0.010 * S, -L.lowerArmLen * 0.44, 0.044 * S);
        armLRef.lowerAttachFrame.add(towelTop);
        towelTopGeo.dispose();

        const towelDrapeGeo = makeRoundedBox(0.104 * S, 0.145 * S, 0.018 * S, 0.007 * S, 2, 2.4);
        const towelDrape = makeMesh('service_towel_drape', towelDrapeGeo, matApron);
        towelDrape.position.set(0.012 * S, -L.lowerArmLen * 0.44 - 0.072 * S, 0.056 * S);
        towelDrape.rotation.x = 0.08;
        armLRef.lowerAttachFrame.add(towelDrape);
        towelDrapeGeo.dispose();

        const stripeGeo = makeRoundedBox(0.106 * S, 0.018 * S, 0.022 * S, 0.004 * S, 2, 2.4);
        const towelStripe = makeMesh('service_towel_stripe', stripeGeo, matAccent, false);
        towelStripe.position.set(0.012 * S, -L.lowerArmLen * 0.44 - 0.122 * S, 0.060 * S);
        armLRef.lowerAttachFrame.add(towelStripe);
        stripeGeo.dispose();

        const padGeo = makeRoundedBox(0.026 * S, 0.115 * S, 0.082 * S, 0.006 * S, 2, 2.4);
        const orderPad = markNamedPart(makeMesh('order_pad_cover', padGeo, matLeather));
        orderPad.position.set(-(pelvisW * 0.5 + 0.010 * S), 0.018 * S, 0.028 * S);
        orderPad.rotation.z = 0.08;
        trunk.hipsPivot.add(orderPad);
        padGeo.dispose();

        const pagesGeo = makeRoundedBox(0.018 * S, 0.102 * S, 0.072 * S, 0.004 * S, 2, 2.4);
        const orderPages = makeMesh('order_pad_pages', pagesGeo, matPaper, false);
        orderPages.position.set(-(pelvisW * 0.5 + 0.016 * S), 0.020 * S, 0.028 * S);
        orderPages.rotation.z = 0.08;
        trunk.hipsPivot.add(orderPages);
        pagesGeo.dispose();

        const penGeo = new THREE.CylinderGeometry(0.006 * S, 0.004 * S, 0.118 * S, 8);
        const orderPen = makeMesh('order_pen', penGeo, matBrass, false);
        orderPen.position.set(-(pelvisW * 0.5 + 0.022 * S), 0.028 * S, 0.062 * S);
        orderPen.rotation.set(0.12, 0, 0.08);
        trunk.hipsPivot.add(orderPen);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrouser, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const tCuffGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.68, yEndFrac: 0.94, clearance: 0.013 * S, flareTop: 0.005 * S, flareBot: 0.008 * S });
        leg.lowerAttachFrame.add(makeMesh(`trouser_cuff_${side}`, tCuffGeo, matTrouser));
        tCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matShoe, sole: matShoeSole, hardware: matBrass
        }, { leg, soleH: L.soleH, bootH: 0.088 * S, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.016 * S, 0.025 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_waiter_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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