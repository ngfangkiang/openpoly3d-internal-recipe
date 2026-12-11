// Asset: idol | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Stylized Vinyl-Chibi Pop Star Idol with stage jacket, pleated skirt, wireless pack, and concert headgear.
export const meta = {
    id: 'idol',
    name: 'Pop Star Idol',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'idol', 'pop_star', 'music', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sakura_pop', options: ['sakura_pop', 'neon_cyber', 'royal_encore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        headgearStyle: { type: 'select', group: 'structure', default: 'star_headset', options: ['star_headset', 'stage_beret', 'none'] },
        hasBackRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sakura Stage', values: { colorway: 'sakura_pop', accentColor: '', buildWidth: 1.0, headgearStyle: 'star_headset', hasBackRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Studio Rehearsal', values: { colorway: 'sakura_pop', accentColor: '', buildWidth: 0.92, headgearStyle: 'none', hasBackRibbon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Encore', values: { colorway: 'royal_encore', accentColor: '', buildWidth: 1.12, headgearStyle: 'stage_beret', hasBackRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Concert', values: { colorway: 'neon_cyber', accentColor: '#00E5FF', buildWidth: 0.96, headgearStyle: 'star_headset', hasBackRibbon: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Acoustic Beret', values: { colorway: 'royal_encore', accentColor: '#FF9E2C', buildWidth: 0.96, headgearStyle: 'stage_beret', hasBackRibbon: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['idol_stage_microphone', 'concert_fan_lightstick', 'portable_stage_speaker', 'idol_spotlight_truss'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeBeveledExtrude, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeBonePivot, registerJoint, registerStyleUpdater, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, snapToSurface,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeSkinnedTube,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sakura_pop', 'neon_cyber', 'royal_encore'], 'sakura_pop');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['star_headset', 'stage_beret', 'none'], 'star_headset');
    const hasBackRibbon = options.hasBackRibbon !== undefined ? Boolean(options.hasBackRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasBackRibbon, nightMode, scale: S });

    const PALETTES = {
        sakura_pop: { jacket: '#E04F7B', skirt: '#2B3248', blouse: '#FFF6E5', leather: '#3A3242', metal: '#E6B84C', skin: '#F4C6A8', hair: '#3B2838', gem: '#FF3B6B', sock: '#FFF2F6' },
        neon_cyber: { jacket: '#2F6FD6', skirt: '#232838', blouse: '#EEF5FB', leather: '#242936', metal: '#B8C4D0', skin: '#F2C4A6', hair: '#262A3C', gem: '#00E5FF', sock: '#E4F4FF' },
        royal_encore: { jacket: '#C93B4B', skirt: '#2A2F3D', blouse: '#FFF6E5', leather: '#4D3226', metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', gem: '#FF9E2C', sock: '#FFF6E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.sakura_pop;
    const gemHex = resolveHex(accentColor, pal.gem);
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.43 * S,
        torsoW: 0.32 * S * buildWidth,
        torsoD: 0.23 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S,
        shoulderHalfW: 0.185 * S * buildWidth,
        upperArmLen: 0.215 * S,
        lowerArmLen: 0.205 * S,
        hipSpreadX: 0.090 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_idol_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_idol_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.02 });
    const matJacket = makeMat('mat_idol_jacket', 'cloth_accent', { color: pal.jacket, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matSkirt = makeMat('mat_idol_skirt', 'secondary_trim', { color: pal.skirt, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold' });
    const matBlouse = makeMat('mat_idol_blouse', 'primary_surface', { color: pal.blouse, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matSock = makeMat('mat_idol_sock', 'primary_surface', { color: pal.sock, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_idol_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_idol_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_idol_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_idol_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPackScreen = makeCanvasDecal('mat_idol_pack_screen', (ctx, w, h) => {
        ctx.fillStyle = '#141924';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = gemHex;
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CH 01', w * 0.5, h * 0.44, w - 32);
        const bars = [0.35, 0.72, 0.92, 0.60, 0.84, 0.46, 0.68];
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i] * (h * 0.28);
            ctx.fillRect(28 + i * 30, h * 0.84 - bh, 18, bh);
        }
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.14, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sakura_pop;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_idol_jacket) matByName.mat_idol_jacket.color.set(p.jacket);
        if (matByName.mat_idol_skirt) matByName.mat_idol_skirt.color.set(p.skirt);
        if (matByName.mat_idol_blouse) matByName.mat_idol_blouse.color.set(p.blouse);
        if (matByName.mat_idol_sock) matByName.mat_idol_sock.color.set(p.sock);
        if (matByName.mat_idol_leather) matByName.mat_idol_leather.color.set(p.leather);
        if (matByName.mat_idol_metal) matByName.mat_idol_metal.color.set(p.metal);
        if (matByName.mat_idol_hair) matByName.mat_idol_hair.color.set(p.hair);
        if (matByName.mat_idol_gem) {
            matByName.mat_idol_gem.color.set(g);
            setDayEmissive(matByName.mat_idol_gem, g, 0.28);
            setNightEmissive(matByName.mat_idol_gem, g, 1.45);
        }
        if (matByName.mat_idol_pack_screen) {
            setDayEmissive(matByName.mat_idol_pack_screen, g, 0.30);
            setNightEmissive(matByName.mat_idol_pack_screen, g, 1.15);
        }
    });

    const makeStarPts = (rOuter, rInner) => {
        const pts = [];
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
            const rad = i % 2 === 0 ? rOuter : rInner;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.064 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.13 * S, Math.max(hipSlice.rz * 2, 0.19 * S), 0.04 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSkirt);
    pelvisWrap.position.set(0, 0.025 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('idol_blouse_torso', torsoSpec.makeTorsoGeo(), matBlouse));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.12 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 48, lapelFlare: 0.016 * S, hemFlare: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('idol_stage_jacket', jacketGeo, matJacket)));
    jacketGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.12 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('idol_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.052 * S, 0.046 * S, 0.020 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('idol_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeStarPts(0.017 * S, 0.008 * S), 0.010 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
    const beltStar = makeMesh('idol_belt_star', beltStarGeo, matGem, false);
    beltStar.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(beltStar);
    beltStarGeo.dispose();

    const bowAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0, 0.006 * S);
    const bowKnotGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const bowKnot = makeMesh('idol_chest_bow_knot', bowKnotGeo, matJacket);
    bowKnot.position.set(bowAnchor[0], trunk.toUpperTorsoY(bowAnchor[1]), bowAnchor[2]);
    trunk.upperTorsoHost.add(bowKnot);
    bowKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const wingGeo = makeRoundedBox(0.054 * S, 0.038 * S, 0.016 * S, 0.009 * S, 2, 2.3, 0.85);
        const wing = makeMesh(`idol_chest_bow_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matJacket);
        wing.position.set(sgn * 0.034 * S, trunk.toUpperTorsoY(bowAnchor[1] - 0.004 * S), bowAnchor[2] - 0.002 * S);
        wing.rotation.set(0, -sgn * 0.24, -sgn * 0.18);
        trunk.upperTorsoHost.add(wing);
        wingGeo.dispose();
    }

    const chestStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeStarPts(0.020 * S, 0.009 * S), 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.15);
    const chestStar = markNamedPart(makeMesh('idol_chest_star_brooch', chestStarGeo, matGem, false));
    chestStar.position.set(bowAnchor[0], trunk.toUpperTorsoY(bowAnchor[1]), bowAnchor[2] + 0.012 * S);
    trunk.upperTorsoHost.add(chestStar);
    chestStarGeo.dispose();

    const btnGeo = new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.009 * S, 8);
    btnGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        for (const [idx, yFrac] of [0.46, 0.64].entries()) {
            const bp = torsoSpec.evalOuterSurfaceAt(L.torsoH * yFrac, sgn * 0.42, 0.004 * S);
            const btn = makeMesh(`jacket_button_${sgn > 0 ? 'l' : 'r'}_${idx + 1}`, btnGeo, matMetal, false);
            btn.position.set(bp[0], trunk.toUpperTorsoY(bp[1]), bp[2]);
            btn.rotation.y = sgn * 0.36;
            trunk.upperTorsoHost.add(btn);
        }
    }
    btnGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.38, 0.09 * S, -0.02 * S],
        { mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.026 * S, strapThick: 0.008 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('idol_asymm_sash', strapGeo, matMetal)));
    strapGeo.dispose();

    const packPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI, 0.014 * S);
    const packW = 0.092 * S;
    const packH = 0.068 * S;
    const packD = 0.036 * S;
    const packGeo = makeRoundedBox(packW, packH, packD, 0.008 * S, 2, 2.5);
    const wirelessPack = markNamedPart(makeMesh('back_wireless_pack', packGeo, matLeather));
    wirelessPack.position.set(packPos[0], packPos[1], packPos[2] - packD * 0.32);
    trunk.torsoPivot.add(wirelessPack);
    packGeo.dispose();

    mountSurfaceDecal('pack_oled_decal', wirelessPack, matPackScreen, [packW * 0.72, packH * 0.68], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const antGeo = makeTaperedTube([[0, 0, 0], [0, 0.055 * S, -0.008 * S], [0, 0.095 * S, -0.012 * S]], [0.006 * S, 0.004 * S, 0.003 * S], 6, 8);
    const packAnt = makeMesh('pack_antenna', antGeo, matMetal);
    packAnt.position.set(packPos[0] + packW * 0.30, packPos[1] + packH * 0.42, packPos[2] - packD * 0.34);
    trunk.torsoPivot.add(packAnt);
    antGeo.dispose();

    const packLedGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    const packLed = makeMesh('pack_status_led', packLedGeo, matGem, false);
    packLed.position.set(packPos[0] - packW * 0.32, packPos[1] + packH * 0.46, packPos[2] - packD * 0.32);
    trunk.torsoPivot.add(packLed);
    packLedGeo.dispose();

    const rSkirtTop = Math.max(hipSlice.rx, hipSlice.rz) + 0.022 * S;
    const underFrillGeo = makeLatheProfile([
        [0, 0.03 * S], [rSkirtTop * 0.95, 0.03 * S], [rSkirtTop * 1.18, -0.06 * S],
        [rSkirtTop * 1.44, -0.172 * S], [rSkirtTop * 1.38, -0.180 * S], [0, -0.175 * S]
    ], 24);
    trunk.hipsPivot.add(makeMesh('skirt_under_frill', underFrillGeo, matBlouse));
    underFrillGeo.dispose();

    const mainSkirtGeo = makeLatheProfile([
        [0, 0.08 * S], [rSkirtTop * 1.02, 0.08 * S], [rSkirtTop * 1.14, 0.01 * S],
        [rSkirtTop * 1.34, -0.08 * S], [rSkirtTop * 1.54, -0.148 * S], [rSkirtTop * 1.46, -0.156 * S], [0, -0.148 * S]
    ], 24);
    trunk.hipsPivot.add(markNamedPart(makeMesh('idol_pleated_skirt', mainSkirtGeo, matSkirt)));
    mainSkirtGeo.dispose();

    const hemTrimGeo = makeLatheProfile([
        [0, -0.122 * S], [rSkirtTop * 1.49, -0.122 * S], [rSkirtTop * 1.56, -0.132 * S],
        [rSkirtTop * 1.57, -0.144 * S], [rSkirtTop * 1.51, -0.148 * S], [0, -0.144 * S]
    ], 24);
    trunk.hipsPivot.add(makeMesh('skirt_hem_trim', hemTrimGeo, matMetal));
    hemTrimGeo.dispose();

    const hipCharmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeStarPts(0.026 * S, 0.012 * S), 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
    const hipCharm = makeMesh('skirt_side_charm_r', hipCharmGeo, matMetal);
    hipCharm.position.set(-(rSkirtTop * 1.24), -0.03 * S, 0.065 * S);
    hipCharm.rotation.set(0.18, -1.15, 0.12);
    trunk.hipsPivot.add(hipCharm);
    hipCharmGeo.dispose();

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.03 * S, -(rSkirtTop * 1.04)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.34 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.22,
        curveZ: -0.05 * S, wrapCurvX: 1.2, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('idol_stage_coattail', coattailGeo, matJacket, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();

    const neckCollarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.072 * S, 0.014 * S], [0.069 * S, 0.032 * S], [0.064 * S, 0.036 * S], [0, 0.036 * S]
    ], 18);
    const neckCollar = makeMesh('idol_choker_collar', neckCollarGeo, matLeather);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('idol_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.45, 0.65, 0.35);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity',
        roleHint: roleProfile.roleTrack
    });

    const hair = buildStylizedHairstyle(L.headH, 'twin_tails', matHair, { hasAhoge: true, claspMat: matMetal });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const rEarring = 0.016 * S;
    const earringGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeStarPts(rEarring, rEarring * 0.45), 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
    for (const sgn of [-1, 1]) {
        const ep = evalVinylHeadPoint(L.headH, sgn * 90, -16, 0.012 * S);
        const earMesh = makeMesh(`earring_${sgn > 0 ? 'l' : 'r'}`, earringGeo, matMetal, false);
        earMesh.position.set(ep[0], ep[1] + L.headH * 0.46, ep[2]);
        earMesh.rotation.y = sgn * Math.PI * 0.42;
        trunk.headPivot.add(earMesh);
    }
    earringGeo.dispose();

    if (headgearStyle === 'star_headset') {
        const bandPts = [];
        for (let i = 0; i <= 8; i++) {
            const az = -88 + (i / 8) * 176;
            const el = 90 - Math.abs(az) * 0.92;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.028 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const hbGeo = makeTaperedTube(bandPts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 0.55 });
        trunk.headPivot.add(markNamedPart(makeMesh('headset_band', hbGeo, matLeather)));
        hbGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, -0.014 * S], [0.042 * S, -0.014 * S], [0.046 * S, 0], [0.036 * S, 0.018 * S], [0, 0.020 * S]
        ], 16);
        const cupGlowGeo = new THREE.TorusGeometry(0.030 * S, 0.006 * S, 8, 16);
        for (const sgn of [-1, 1]) {
            const cp = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.022 * S);
            const cup = makeMesh(`headset_earcup_${sgn > 0 ? 'l' : 'r'}`, cupGeo, matLeather);
            cup.position.set(cp[0], cp[1] + L.headH * 0.46, cp[2]);
            cup.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(cup);

            const ring = makeMesh(`headset_ring_${sgn > 0 ? 'l' : 'r'}`, cupGlowGeo, matGem, false);
            ring.position.set(cp[0] + sgn * 0.018 * S, cp[1] + L.headH * 0.46, cp[2]);
            ring.rotation.y = Math.PI * 0.5;
            trunk.headPivot.add(ring);
        }
        cupGeo.dispose();
        cupGlowGeo.dispose();

        const earL = evalVinylHeadPoint(L.headH, 86, -8, 0.028 * S);
        const cheekL = evalVinylHeadPoint(L.headH, 42, -22, 0.034 * S);
        const mouthL = evalVinylHeadPoint(L.headH, 16, -28, 0.028 * S);
        const boomGeo = makeTaperedTube([
            [earL[0], earL[1] + L.headH * 0.46, earL[2]],
            [cheekL[0], cheekL[1] + L.headH * 0.46, cheekL[2]],
            [mouthL[0], mouthL[1] + L.headH * 0.46, mouthL[2]]
        ], [0.007 * S, 0.005 * S, 0.005 * S], 10, 8);
        trunk.headPivot.add(makeMesh('headset_mic_boom', boomGeo, matMetal));
        boomGeo.dispose();

        const micTipGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
        const micTip = makeMesh('headset_mic_tip', micTipGeo, matGem, false);
        micTip.position.set(mouthL[0], mouthL[1] + L.headH * 0.46, mouthL[2]);
        trunk.headPivot.add(micTip);
        micTipGeo.dispose();

        const clipPos = evalVinylHeadPoint(L.headH, -48, 48, 0.032 * S);
        const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeStarPts(0.042 * S, 0.018 * S), 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.15);
        const clipMesh = makeMesh('headset_star_clip', clipGeo, matGem, false);
        clipMesh.position.set(clipPos[0], clipPos[1] + L.headH * 0.46, clipPos[2]);
        clipMesh.rotation.set(-0.42, -0.52, -0.25);
        trunk.headPivot.add(clipMesh);
        clipGeo.dispose();
    } else if (headgearStyle === 'stage_beret') {
        const beretPos = evalVinylHeadPoint(L.headH, -28, 72, 0.016 * S);
        const beretGeo = makeLatheProfile([
            [0, 0], [0.135 * S, 0], [0.155 * S, 0.018 * S], [0.185 * S, 0.052 * S],
            [0.145 * S, 0.088 * S], [0.065 * S, 0.098 * S], [0, 0.100 * S]
        ], 22);
        const beretMesh = markNamedPart(makeMesh('idol_stage_beret', beretGeo, matJacket));
        beretMesh.position.set(beretPos[0], beretPos[1] + L.headH * 0.46, beretPos[2]);
        beretMesh.rotation.set(-0.18, 0.12, -0.34);
        trunk.headPivot.add(beretMesh);
        beretGeo.dispose();

        const beretBandGeo = makeLatheProfile([
            [0, -0.004 * S], [0.144 * S, -0.004 * S], [0.148 * S, 0.014 * S], [0.140 * S, 0.018 * S], [0, 0.018 * S]
        ], 22);
        const beretBand = makeMesh('beret_trim_band', beretBandGeo, matMetal);
        beretBand.position.copy(beretMesh.position);
        beretBand.rotation.copy(beretMesh.rotation);
        trunk.headPivot.add(beretBand);
        beretBandGeo.dispose();

        const stemGeo = makeTaperedTube([[0, 0.092 * S, 0], [0.008 * S, 0.125 * S, -0.006 * S]], [0.009 * S, 0.005 * S], 6, 8);
        const beretStem = makeMesh('beret_stem', stemGeo, matJacket);
        beretStem.position.copy(beretMesh.position);
        beretStem.rotation.copy(beretMesh.rotation);
        trunk.headPivot.add(beretStem);
        stemGeo.dispose();

        const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeStarPts(0.032 * S, 0.014 * S), 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
        const beretBadge = makeMesh('beret_star_badge', badgeGeo, matGem, false);
        beretBadge.position.set(beretPos[0] - 0.035 * S, beretPos[1] + L.headH * 0.46 + 0.032 * S, beretPos[2] + 0.148 * S);
        beretBadge.rotation.set(-0.22, -0.20, -0.28);
        trunk.headPivot.add(beretBadge);
        badgeGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBlouse, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.052 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const puffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.05, yEndFrac: 0.62,
            clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.014 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_puff_${side}`, puffGeo, matJacket));
        puffGeo.dispose();

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.94,
            clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_cuff_${side}`, cuffGeo, matJacket));
        cuffGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.78, yEndFrac: 0.96,
            clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_band_${side}`, bandGeo, side === 'l' ? matGem : matMetal, false));
        bandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const sockStart = side === 'l' ? 0.56 : 0.72;
        const sockGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: sockStart, yEndFrac: 0.99,
            clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        });
        leg.upperAttachFrame.add(makeMesh(`sock_cuff_${side}`, sockGeo, matSock));
        sockGeo.dispose();

        const shinSockGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.52,
            clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_sock_${side}`, shinSockGeo, matSock));
        shinSockGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootHost = footPivot ?? leg.lowerAttachFrame;
        buildStylizedBoot(side, bootHost, { leather: matLeather, sole: matSkirt, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });

        const bootStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeStarPts(0.018 * S, 0.008 * S), 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
        const bootStar = makeMesh(`boot_star_${side}`, bootStarGeo, matGem, false);
        bootStar.position.set(sgn * 0.062 * S, footPivot ? 0.12 * S : -L.lowerLegLen + 0.12 * S, 0.012 * S);
        bootStar.rotation.y = sgn * Math.PI * 0.5;
        bootHost.add(bootStar);
        bootStarGeo.dispose();
    }

    if (hasBackRibbon) {
        const bowBackPos = torsoSpec.evalOuterSurfaceAt(0.16 * S, Math.PI, 0.014 * S);
        const backKnotGeo = makeRoundedBox(0.048 * S, 0.042 * S, 0.032 * S, 0.010 * S, 2, 2.4);
        const backKnot = markNamedPart(makeMesh('back_bow_knot', backKnotGeo, matJacket));
        backKnot.position.set(bowBackPos[0], bowBackPos[1], bowBackPos[2] - 0.014 * S);
        trunk.torsoPivot.add(backKnot);
        backKnotGeo.dispose();

        for (const sgn of [-1, 1]) {
            const loopPts = [
                [0, 0, 0],
                [sgn * 0.068 * S, 0.036 * S, -0.024 * S],
                [sgn * 0.118 * S, 0.008 * S, -0.036 * S],
                [sgn * 0.072 * S, -0.032 * S, -0.022 * S],
                [0, -0.006 * S, 0]
            ];
            const loopGeo = makeTaperedTube(loopPts, [0.014 * S, 0.024 * S, 0.028 * S, 0.022 * S, 0.014 * S], 14, 8, {
                profile: 'ribbon', aspect: 0.42, normalHint: [0, 0, -1]
            });
            const loopMesh = makeMesh(`back_bow_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matJacket);
            loopMesh.position.copy(backKnot.position);
            trunk.torsoPivot.add(loopMesh);
            loopGeo.dispose();
        }

        const ribbonPivot = makeBonePivot('ribbon_pivot', trunk.torsoPivot, [bowBackPos[0], bowBackPos[1] - 0.012 * S, bowBackPos[2] - 0.022 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-12, 40], y: [-18, 18], z: [-20, 20] }
        });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const tailPts = [
                [sgn * 0.016 * S, 0, 0],
                [sgn * 0.056 * S, -0.11 * S, -0.048 * S],
                [sgn * 0.096 * S, -0.24 * S, -0.088 * S],
                [sgn * 0.125 * S, -0.38 * S, -0.115 * S]
            ];
            makeSkinnedTube(`back_ribbon_${side}`, tailPts, [0.016 * S, 0.024 * S, 0.028 * S, 0.032 * S], matJacket, {
                boneCount: 3, bonePrefix: `ribbon_${side}`, parent: ribbonPivot,
                profile: 'ribbon', aspect: 0.32, normalHint: [0, 0, -1], tubularSeg: 14, radialSeg: 8
            });
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.48, 0.05 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_idol_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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