// Asset: campus_school_boy | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi School Boy — Biped Humanoid with Academy Uniform, Satchel/Book-Strap & Campus Headgear
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'campus_school_boy',
    name: 'Campus School Boy',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.46, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'school', 'student', 'campus', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'academy_navy', options: ['academy_navy', 'summer_sky', 'autumn_prep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.06 },
        backpackStyle: { type: 'select', group: 'structure', default: 'satchel_pack', options: ['none', 'satchel_pack', 'book_strap'] },
        headgearStyle: { type: 'select', group: 'structure', default: 'none', options: ['none', 'campus_cap', 'glasses'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Academy Uniform',
            values: { colorway: 'academy_navy', accentColor: '', buildWidth: 1.0, backpackStyle: 'satchel_pack', headgearStyle: 'none', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Junior Class',
            values: { colorway: 'summer_sky', accentColor: '', buildWidth: 0.88, backpackStyle: 'none', headgearStyle: 'none', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Senior Prefect',
            values: { colorway: 'autumn_prep', accentColor: '', buildWidth: 1.14, backpackStyle: 'satchel_pack', headgearStyle: 'campus_cap', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Evening Cram School',
            values: { colorway: 'academy_navy', accentColor: '#FF9E2C', buildWidth: 1.0, backpackStyle: 'satchel_pack', headgearStyle: 'glasses', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'After-School Runner',
            values: { colorway: 'summer_sky', accentColor: '#C93B4B', buildWidth: 0.94, backpackStyle: 'book_strap', headgearStyle: 'campus_cap', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['campus_student_desk', 'school_locker_bank', 'campus_bicycle_rack', 'classroom_chalkboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeVinylHead, makeHelmetShell,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, evalVinylHeadPoint,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['academy_navy', 'summer_sky', 'autumn_prep'], 'academy_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.14, 1.0);
    const backpackStyle = pick(options.backpackStyle, ['none', 'satchel_pack', 'book_strap'], 'satchel_pack');
    const headgearStyle = pick(options.headgearStyle, ['none', 'campus_cap', 'glasses'], 'none');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, backpackStyle, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        academy_navy: {
            blazer: '#263859', shorts: '#323B4C', shirt: '#F7F5F0', tie: '#C93B4B',
            leather: '#6E4726', shoe: '#3A2A22', sole: '#EAE6DC', metal: '#D4A24C',
            skin: '#F4C6A8', hair: '#2B2624', iris: '#3A5BA0', glow: '#FF9E2C', cap: '#263859'
        },
        summer_sky: {
            blazer: '#3B78B8', shorts: '#4B5568', shirt: '#FFFDF8', tie: '#E69F2C',
            leather: '#8C5830', shoe: '#2E62A8', sole: '#F4F4F0', metal: '#C8D2DC',
            skin: '#F5C9AC', hair: '#3B2820', iris: '#2E856E', glow: '#00E5FF', cap: '#3B78B8'
        },
        autumn_prep: {
            blazer: '#3B6E4C', shorts: '#5C4634', shirt: '#FFF6E5', tie: '#B83A3A',
            leather: '#5A3A22', shoe: '#472E1E', sole: '#E5DEC9', metal: '#D4A24C',
            skin: '#F2C1A0', hair: '#32241E', iris: '#8C5828', glow: '#FF9E2C', cap: '#3B6E4C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.academy_navy;
    const tieHex = resolveHex(accentColor, pal.tie);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.218 * S, headRz: 0.202 * S,
        torsoH: 0.43 * S, torsoW: 0.32 * S * buildWidth, torsoD: 0.225 * S,
        hipY: 0.66 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.17 * S, neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S, shoulderHalfW: 0.185 * S * buildWidth,
        upperArmLen: 0.21 * S, lowerArmLen: 0.20 * S,
        hipSpreadX: 0.088 * S * buildWidth, upperLegLen: 0.31 * S, lowerLegLen: 0.31 * S, soleH: 0.042 * S,
        packW: 0.26 * S, packH: 0.31 * S, packD: 0.13 * S
    });

    const matSkin = makeMat('mat_boy_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_boy_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matHair = makeMat('mat_boy_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlazer = makeMat('mat_boy_blazer', 'primary_surface', { color: pal.blazer, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matShorts = makeMat('mat_boy_shorts', 'secondary_trim', { color: pal.shorts, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_boy_shirt', 'cloth_accent', { color: pal.shirt, roughness: 0.80, metalness: 0.01, microKind: 'cloth_fold' });
    const matTie = makeMat('mat_boy_tie', 'cloth_accent', { color: tieHex, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_boy_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matShoe = makeMat('mat_boy_shoe', 'secondary_trim', { color: pal.shoe, roughness: 0.64, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_boy_sole', 'stone_mineral', { color: pal.sole, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matMetal = makeMat('mat_boy_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGlass = makeMat('mat_boy_glass', 'glass_clear', { color: '#C8ECFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false });
    const matGlow = makeMat('mat_boy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_boy_crest_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.blazer;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.12);
        ctx2d.lineTo(w * 0.84, h * 0.12);
        ctx2d.lineTo(w * 0.84, h * 0.56);
        ctx2d.quadraticCurveTo(w * 0.50, h * 0.92, w * 0.16, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.lineWidth = w * 0.06;
        ctx2d.strokeStyle = pal.metal;
        ctx2d.stroke();
        ctx2d.fillStyle = tieHex;
        ctx2d.fillRect(w * 0.26, h * 0.34, w * 0.48, h * 0.12);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(w * 0.28)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('A', w * 0.50, h * 0.56, w * 0.42);
    }, { size: 256, roughness: 0.65, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.academy_navy;
        const tHex = rHex(applied.accentColor, p.tie);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boy_blazer) matByName.mat_boy_blazer.color.set(p.blazer);
        if (matByName.mat_boy_shorts) matByName.mat_boy_shorts.color.set(p.shorts);
        if (matByName.mat_boy_shirt) matByName.mat_boy_shirt.color.set(p.shirt);
        if (matByName.mat_boy_tie) matByName.mat_boy_tie.color.set(tHex);
        if (matByName.mat_boy_leather) matByName.mat_boy_leather.color.set(p.leather);
        if (matByName.mat_boy_shoe) matByName.mat_boy_shoe.color.set(p.shoe);
        if (matByName.mat_boy_sole) matByName.mat_boy_sole.color.set(p.sole);
        if (matByName.mat_boy_metal) matByName.mat_boy_metal.color.set(p.metal);
        if (matByName.mat_boy_hair) matByName.mat_boy_hair.color.set(p.hair);
        if (matByName.mat_boy_glow) {
            matByName.mat_boy_glow.color.set(gHex);
            setDayEmissive(matByName.mat_boy_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_boy_glow, gHex, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.135 * S, Math.max(hipSlice.rz * 2, 0.195 * S), 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_shorts', pelvisGeo, matShorts));
    pelvisWrap.position.set(0, 0.028 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('school_shirt_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const blazerGeo = makeConformedGarmentShell(torsoSpec, 0.025 * S, L.torsoH * 0.93, {
        clearance: 0.013 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.018 * S
    });
    const blazerMesh = markNamedPart(makeMesh('school_blazer', blazerGeo, matBlazer));
    trunk.torsoPivot.add(blazerMesh);
    blazerGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.12 * S, { overOuterGarment: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(makeMesh('uniform_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.088 * S, 0, 0.002 * S);
    const beltBuckle = makeMesh('uniform_belt_buckle', makeRoundedBox(0.048 * S, 0.040 * S, 0.018 * S, 0.006 * S, 2, 2.4), matMetal);
    beltBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(beltBuckle);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.076 * S, 0.014 * S], [0.072 * S, 0.036 * S], [0.054 * S, 0.036 * S], [0, 0.034 * S]
    ], 16);
    const collarRing = makeMesh('shirt_collar_ring', collarGeo, matShirt);
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0);
    trunk.upperTorsoHost.add(collarRing);
    collarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const lapel = makeMesh(`collar_flap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.046 * S, 0.036 * S, 0.014 * S, 0.005 * S, 2, 2.3), matShirt);
        lapel.position.set(sgn * 0.036 * S, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0.068 * S);
        lapel.rotation.set(-0.22, sgn * 0.35, -sgn * 0.34);
        trunk.upperTorsoHost.add(lapel);
    }

    const tieTopPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.88, 0, 0.018 * S);
    const tieKnot = makeMesh('school_tie_knot', makeRoundedBox(0.034 * S, 0.034 * S, 0.022 * S, 0.008 * S, 2, 2.4), matTie);
    tieKnot.position.set(tieTopPos[0], trunk.toUpperTorsoY(tieTopPos[1]), tieTopPos[2]);
    trunk.upperTorsoHost.add(tieKnot);

    const tieBladeGeo = makeRoundedBox(0.042 * S, 0.165 * S, 0.014 * S, 0.005 * S, 2, 2.3, 0.72);
    const tieBlade = markNamedPart(makeMesh('school_tie_blade', tieBladeGeo, matTie));
    tieBlade.position.set(0.004 * S, trunk.toUpperTorsoY(L.torsoH * 0.66), tieTopPos[2] + 0.012 * S);
    tieBlade.rotation.set(-0.08, 0, -0.05);
    trunk.upperTorsoHost.add(tieBlade);
    tieBladeGeo.dispose();

    const crestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0.42, 0.003 * S);
    const crestPatch = makeMesh('academy_crest_patch', makeRoundedBox(0.056 * S, 0.062 * S, 0.014 * S, 0.006 * S, 2, 2.4), matBlazer);
    crestPatch.position.set(crestPos[0], trunk.toUpperTorsoY(crestPos[1]), crestPos[2]);
    crestPatch.rotation.set(0, 0.36, 0);
    trunk.upperTorsoHost.add(crestPatch);
    mountSurfaceDecal('academy_crest_decal', crestPatch, matCrestDecal, [0.044 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const penMesh = makeMesh('pocket_pen', new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.042 * S, 8), matMetal);
    penMesh.position.set(crestPos[0] + 0.024 * S, trunk.toUpperTorsoY(crestPos[1] + 0.032 * S), crestPos[2] - 0.002 * S);
    penMesh.rotation.set(0, 0, -0.14);
    trunk.upperTorsoHost.add(penMesh);

    const rBtn = 0.012 * S;
    for (let bi = 0; bi < 2; bi++) {
        const by = L.torsoH * (0.42 - bi * 0.13);
        const bPos = torsoSpec.evalOuterSurfaceAt(by, 0.14, 0.002 * S);
        const btn = makeMesh(`blazer_btn_${bi + 1}`, new THREE.CylinderGeometry(rBtn, rBtn, 0.010 * S, 10), matMetal);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(btn);
    }

    for (const sgn of [-1, 1]) {
        const pPos = torsoSpec.evalOuterSurfaceAt(0.145 * S, sgn * 0.58, 0.003 * S);
        const pFlap = makeMesh(`blazer_pocket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.072 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.3), matBlazer);
        pFlap.position.set(pPos[0], pPos[1], pPos[2]);
        pFlap.rotation.set(0, sgn * 0.48, 0);
        trunk.torsoPivot.add(pFlap);
    }

    const backTabPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.34, Math.PI, 0.003 * S);
    const backTab = makeMesh('blazer_back_tab', makeRoundedBox(0.11 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.3), matBlazer);
    backTab.position.set(backTabPos[0], backTabPos[1], backTabPos[2]);
    trunk.torsoPivot.add(backTab);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEar = 0.036 * S;
    for (const sgn of [-1, 1]) {
        const earPt = evalVinylHeadPoint(L.headH, sgn * 88, -6, -0.006 * S);
        const earGeo = makeSmoothBlob(rEar, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.58, scaleY: 1.05, scaleZ: 0.78, seed: sgn > 0 ? 11 : 17 });
        const earMesh = makeMesh(`ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin);
        earMesh.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();
    }

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.35 });
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        hasAhoge: headgearStyle !== 'campus_cap',
        underHelmet: headgearStyle === 'campus_cap'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'campus_cap') {
        const capCrownGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', expand: 1.07, crownExpand: 1.11, sideExpand: 1.06, backExpand: 1.07,
            bottomCutRatio: 0.24, wallThick: 0.012 * S
        });
        const capCrown = markNamedPart(makeMesh('campus_cap_crown', capCrownGeo, matBlazer));
        capCrown.position.set(0, L.headH * 0.46, 0);
        capCrown.rotation.set(-0.08, 0, -0.05);
        trunk.headPivot.add(capCrown);
        capCrownGeo.dispose();

        const capVisor = makeMesh('campus_cap_visor', makeRoundedBox(0.22 * S, 0.020 * S, 0.14 * S, 0.008 * S, 2, 2.3), matShorts);
        capVisor.position.set(0.006 * S, L.headH * 0.72, L.headRz * 0.96);
        capVisor.rotation.set(0.18, 0, -0.05);
        trunk.headPivot.add(capVisor);

        const capBtn = makeMesh('campus_cap_button', makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleY: 0.6 }), matMetal);
        capBtn.position.set(0.010 * S, L.headH * 0.97, -0.015 * S);
        trunk.headPivot.add(capBtn);

        const capPin = makeMesh('campus_cap_pin', makeRoundedBox(0.036 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.4), matMetal);
        capPin.position.set(0.004 * S, L.headH * 0.80, L.headRz * 1.04);
        capPin.rotation.set(-0.22, 0, -0.05);
        trunk.headPivot.add(capPin);
    } else if (headgearStyle === 'glasses') {
        const rLens = 0.044 * S;
        for (const sgn of [-1, 1]) {
            const gPt = evalVinylHeadPoint(L.headH, sgn * 22, -4, 0.026 * S);
            const rim = makeMesh(`glasses_rim_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(rLens, 0.0055 * S, 8, 18), matMetal);
            rim.position.set(gPt[0], L.headH * 0.46 + gPt[1], gPt[2]);
            rim.rotation.y = sgn * 0.24;
            trunk.headPivot.add(rim);

            const lens = makeMesh(`glasses_lens_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(rLens * 0.92, rLens * 0.92, 0.004 * S, 16), matGlass, false);
            lens.rotation.x = Math.PI * 0.5;
            lens.rotation.z = -sgn * 0.24;
            lens.position.set(gPt[0], L.headH * 0.46 + gPt[1], gPt[2]);
            trunk.headPivot.add(lens);

            const temple = makeMesh(`glasses_temple_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.008 * S, 0.008 * S, 0.16 * S, 0.003 * S, 1, 2.2), matMetal);
            temple.position.set(sgn * (L.headRx * 0.96), L.headH * 0.46 + gPt[1], gPt[2] - 0.095 * S);
            trunk.headPivot.add(temple);
        }
        const bridgePt = evalVinylHeadPoint(L.headH, 0, -3, 0.030 * S);
        const bridge = makeMesh('glasses_bridge', makeRoundedBox(0.044 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.2), matMetal);
        bridge.position.set(0, L.headH * 0.46 + bridgePt[1], bridgePt[2]);
        trunk.headPivot.add(bridge);
    }

    if (backpackStyle === 'satchel_pack') {
        const packZ = -(L.torsoD * 0.5 + L.packD * 0.52 + 0.012 * S);
        const packY = trunk.toUpperTorsoY(L.torsoH * 0.56);

        const packBody = markNamedPart(makeMesh('school_satchel_body', makeRoundedBox(L.packW, L.packH, L.packD, 0.028 * S, 2, 2.3), matLeather));
        packBody.position.set(0, packY, packZ);
        trunk.upperTorsoHost.add(packBody);

        const packFlap = makeMesh('school_satchel_flap', makeRoundedBox(L.packW * 1.03, L.packH * 0.62, 0.024 * S, 0.010 * S, 2, 2.3), matLeather);
        packFlap.position.set(0, packY + L.packH * 0.16, packZ - L.packD * 0.50);
        packFlap.rotation.x = 0.08;
        trunk.upperTorsoHost.add(packFlap);

        const packPocket = makeMesh('school_satchel_pocket', makeRoundedBox(L.packW * 0.72, L.packH * 0.34, 0.032 * S, 0.010 * S, 2, 2.3), matShorts);
        packPocket.position.set(0, packY - L.packH * 0.24, packZ - L.packD * 0.52);
        trunk.upperTorsoHost.add(packPocket);

        for (const sgn of [-1, 1]) {
            const clasp = makeMesh(`satchel_clasp_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.042 * S, 0.018 * S, 0.005 * S, 2, 2.4), matMetal);
            clasp.position.set(sgn * (L.packW * 0.26), packY - L.packH * 0.12, packZ - L.packD * 0.58);
            trunk.upperTorsoHost.add(clasp);

            const strapGeo = makeTorsoConformedStrap(
                torsoSpec,
                [sgn * 0.095 * S, L.torsoH * 0.88, -L.torsoD * 0.52],
                [sgn * 0.115 * S, L.torsoH * 0.18, -L.torsoD * 0.50],
                { mode: 'over_shoulder', clearance: 0.016 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false }
            );
            const strapMesh = makeMesh(`satchel_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
            strapMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
            trunk.upperTorsoHost.add(strapMesh);
            strapGeo.dispose();
        }

        const handle = makeMesh('satchel_top_handle', new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 14, Math.PI), matLeather);
        handle.position.set(0, packY + L.packH * 0.48, packZ);
        trunk.upperTorsoHost.add(handle);

        const bottle = makeMesh('satchel_water_bottle', makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.028 * S, 0.095 * S], [0.018 * S, 0.115 * S], [0.020 * S, 0.132 * S], [0, 0.132 * S]
        ], 12), matTie);
        bottle.position.set(L.packW * 0.56, packY - L.packH * 0.34, packZ);
        trunk.upperTorsoHost.add(bottle);

        const reflector = makeMesh('satchel_reflector_tag', makeRoundedBox(0.044 * S, 0.044 * S, 0.014 * S, 0.008 * S, 2, 2.5), matGlow, false);
        reflector.position.set(-L.packW * 0.32, packY - L.packH * 0.24, packZ - L.packD * 0.62);
        reflector.rotation.z = 0.24;
        trunk.upperTorsoHost.add(reflector);
    } else if (backpackStyle === 'book_strap') {
        const crossGeo = makeTorsoConformedStrap(
            torsoSpec,
            [0.105 * S, L.torsoH * 0.88, -L.torsoD * 0.48],
            [-0.125 * S, L.torsoH * 0.20, -L.torsoD * 0.48],
            { mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.038 * S, strapThick: 0.010 * S, inBackMountSpace: false }
        );
        const crossStrap = markNamedPart(makeMesh('book_cross_strap', crossGeo, matLeather));
        crossStrap.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(crossStrap);
        crossGeo.dispose();

        const bundleZ = -(L.torsoD * 0.5 + 0.055 * S);
        const bundleY = trunk.toUpperTorsoY(L.torsoH * 0.34);
        const book1 = markNamedPart(makeMesh('textbook_lower', makeRoundedBox(0.22 * S, 0.036 * S, 0.16 * S, 0.006 * S, 2, 2.3), matTie));
        book1.position.set(-0.02 * S, bundleY, bundleZ);
        book1.rotation.set(0.18, 0.14, 0.12);
        trunk.upperTorsoHost.add(book1);

        const book2 = makeMesh('textbook_upper', makeRoundedBox(0.20 * S, 0.034 * S, 0.145 * S, 0.006 * S, 2, 2.3), matBlazer);
        book2.position.set(-0.025 * S, bundleY + 0.038 * S, bundleZ - 0.006 * S);
        book2.rotation.set(0.18, 0.06, 0.12);
        trunk.upperTorsoHost.add(book2);

        const cinch = makeMesh('textbook_cinch_band', makeRoundedBox(0.032 * S, 0.088 * S, 0.175 * S, 0.005 * S, 2, 2.3), matLeather);
        cinch.position.set(-0.022 * S, bundleY + 0.020 * S, bundleZ - 0.003 * S);
        cinch.rotation.set(0.18, 0.10, 0.12);
        trunk.upperTorsoHost.add(cinch);

        const charm = makeMesh('book_charm_glow', makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matGlow, false);
        charm.position.set(-0.09 * S, bundleY + 0.045 * S, bundleZ - 0.085 * S);
        trunk.upperTorsoHost.add(charm);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBlazer, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.054 * S, rJoint: 0.045 * S, rEnd: 0.039 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.68, yEndFrac: 0.96, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`shirt_cuff_${side}`, cuffGeo, matShirt));
        cuffGeo.dispose();

        const cuffBtn = makeMesh(`cuff_btn_${side}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 8), matMetal);
        cuffBtn.rotation.z = Math.PI * 0.5;
        cuffBtn.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.78, -0.006 * S);
        arm.lowerAttachFrame.add(cuffBtn);

        if (side === 'l') {
            const watchBand = makeMesh('smartwatch_band', new THREE.TorusGeometry(0.046 * S, 0.008 * S, 8, 16), matShorts);
            watchBand.rotation.x = Math.PI * 0.5;
            watchBand.position.set(0, -L.lowerArmLen * 0.88, 0);
            arm.lowerAttachFrame.add(watchBand);

            const watchFace = makeMesh('smartwatch_face', makeRoundedBox(0.026 * S, 0.028 * S, 0.012 * S, 0.005 * S, 2, 2.4), matGlow, false);
            watchFace.position.set(0.048 * S, -L.lowerArmLen * 0.88, 0.008 * S);
            watchFace.rotation.y = Math.PI * 0.5;
            arm.lowerAttachFrame.add(watchFace);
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

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shortsGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.92, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.014 * S
        });
        leg.upperAttachFrame.add(makeMesh(`shorts_leg_${side}`, shortsGeo, matShorts));
        shortsGeo.dispose();

        const sockGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.34, yEndFrac: 0.94, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`crew_sock_${side}`, sockGeo, matShirt));
        sockGeo.dispose();

        const stripeGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.38, yEndFrac: 0.48, clearance: 0.016 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`sock_stripe_${side}`, stripeGeo, matTie));
        stripeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matShoe, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, bootH: 0.095 * S, scale: S, hasToeCap: true, hasBuckle: false });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.52)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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