// Asset: snowboarder | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'snowboarder',
    name: 'Alpine Snowboarder',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'snowboarder', 'winter_sports', 'alpine', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_blaze', options: ['alpine_blaze', 'glacier_teal', 'summit_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'helmet_goggles', options: ['helmet_goggles', 'beanie_pom', 'visor_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Freerider', values: { colorway: 'alpine_blaze', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'helmet_goggles', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Park Rider', values: { colorway: 'glacier_teal', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'beanie_pom', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Summit Expedition', values: { colorway: 'alpine_blaze', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'visor_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Patrol', values: { colorway: 'summit_stealth', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'visor_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slalom Sprinter', values: { colorway: 'glacier_teal', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'helmet_goggles', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alpine_snowboard', 'ski_goggles_helmet', 'alpine_ski_lodge', 'snow_groomer_cat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_blaze', 'glacier_teal', 'summit_stealth'], 'alpine_blaze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['helmet_goggles', 'beanie_pom', 'visor_helm'], 'helmet_goggles');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        alpine_blaze: {
            jacket: '#D94A38', pants: '#2C3440', scarf: '#F2ECE1', leather: '#4A3426',
            shell: '#EEF5FB', metal: '#C4CFD9', skin: '#F4C6A8', hair: '#3B2820',
            lens: '#FF9E2C', beacon: '#00E5FF', board: '#2F6FD6'
        },
        glacier_teal: {
            jacket: '#1E8E9E', pants: '#253244', scarf: '#FFD166', leather: '#3C312B',
            shell: '#E6F4F8', metal: '#D4A24C', skin: '#F2C1A0', hair: '#2B303C',
            lens: '#00E5FF', beacon: '#FF9E2C', board: '#C93B4B'
        },
        summit_stealth: {
            jacket: '#343D4D', pants: '#1E222B', scarf: '#C93B4B', leather: '#2A2D34',
            shell: '#262B36', metal: '#9AA7B4', skin: '#EBC0A3', hair: '#232732',
            lens: '#00E5FF', beacon: '#00E5FF', board: '#E2A03F'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.alpine_blaze;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const lensHex = resolveHex(accentColor, pal.lens);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S,
        packW: 0.24 * S * buildWidth, packH: 0.31 * S, packD: 0.11 * S,
        boardLen: 1.08 * S, boardW: 0.22 * S, boardThick: 0.018 * S
    });

    const matSkin = makeMat('mat_sb_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_sb_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.01 });
    const matJacket = makeMat('mat_sb_jacket', 'primary_surface', { color: pal.jacket, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_sb_pants', 'secondary_trim', { color: pal.pants, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_sb_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_sb_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matShell = makeMat('mat_sb_shell', 'primary_surface', { color: pal.shell, roughness: 0.32, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.18 });
    const matBoard = makeMat('mat_sb_board', 'primary_surface', { color: pal.board, roughness: 0.28, metalness: 0.08, clearcoat: 0.42, clearcoatRoughness: 0.16 });
    const matMetal = makeMat('mat_sb_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_sb_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGoggleLens = makeMat('mat_sb_lens', 'glass_clear', {
        color: lensHex, roughness: 0.10, metalness: 0.28, transparent: true, opacity: 0.86, depthWrite: false,
        emissive: lensHex, emissiveIntensity: nightMode ? 0.35 : 0.05,
        dayEmissive: lensHex, dayEmissiveIntensity: 0.05, nightEmissive: lensHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_sb_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25, nightEmissive: beaconHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalChestPatch = makeCanvasDecal('decal_sb_chest_patch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242E';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(42, h * 0.62);
        ctx.lineTo(w * 0.38, h * 0.28);
        ctx.lineTo(w * 0.54, h * 0.48);
        ctx.lineTo(w * 0.68, h * 0.24);
        ctx.lineTo(w - 42, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('07', w * 0.5, h * 0.86, w - 60);
    }, { width: 256, height: 256, roughness: 0.65 });

    const decalBoardArt = makeCanvasDecal('decal_sb_board_art', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.22);
        ctx.lineTo(w * 0.86, h * 0.14);
        ctx.lineTo(w * 0.86, h * 0.30);
        ctx.lineTo(w * 0.14, h * 0.38);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.42);
        ctx.lineTo(w * 0.86, h * 0.34);
        ctx.lineTo(w * 0.86, h * 0.44);
        ctx.lineTo(w * 0.14, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1E242E';
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.78);
        ctx.lineTo(w * 0.50, h * 0.54);
        ctx.lineTo(w * 0.82, h * 0.78);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('APEX', w * 0.5, h * 0.89, w - 36);
    }, { width: 256, height: 512, roughness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_blaze;
        const bHex = rHex(applied.accentColor, p.beacon);
        const lHex = rHex(applied.accentColor, p.lens);
        if (matByName.mat_sb_jacket) matByName.mat_sb_jacket.color.set(p.jacket);
        if (matByName.mat_sb_pants) matByName.mat_sb_pants.color.set(p.pants);
        if (matByName.mat_sb_scarf) matByName.mat_sb_scarf.color.set(p.scarf);
        if (matByName.mat_sb_leather) matByName.mat_sb_leather.color.set(p.leather);
        if (matByName.mat_sb_shell) matByName.mat_sb_shell.color.set(p.shell);
        if (matByName.mat_sb_board) matByName.mat_sb_board.color.set(p.board);
        if (matByName.mat_sb_metal) matByName.mat_sb_metal.color.set(p.metal);
        if (matByName.mat_sb_lens) {
            matByName.mat_sb_lens.color.set(lHex);
            setDayEmissive(matByName.mat_sb_lens, lHex, 0.05);
            setNightEmissive(matByName.mat_sb_lens, lHex, 0.35);
        }
        if (matByName.mat_sb_beacon) {
            matByName.mat_sb_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_sb_beacon, bHex, 0.25);
            setNightEmissive(matByName.mat_sb_beacon, bHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Pelvis & Torso Core
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('sb_torso', torsoSpec.makeTorsoGeo(), matPants));
    trunk.torsoPivot.add(torsoMesh);

    // Layered Alpine Parka (<= 3 conformal shells)
    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, { clearance: 0.016 * S, thickness: 0.020 * S, hemFlare: 0.026 * S });
    const jacketMesh = markNamedPart(makeMesh('sb_parka_shell', jacketGeo, matJacket));
    trunk.torsoPivot.add(jacketMesh);
    jacketGeo.dispose();

    const yokeGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.58, L.torsoH * 0.93, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.014 * S });
    const yokeMesh = markNamedPart(makeMesh('sb_shoulder_yoke', yokeGeo, matPants));
    yokeMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(yokeMesh);
    yokeGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(makeMesh('sb_waist_belt', beltGeo, matLeather));
    beltGeo.dispose();

    // Front Zipper Placket, Buckle & Chest Patch Decal
    const zipPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.44, 0, -0.002 * S);
    const zipPlacket = makeMesh('sb_zip_placket', makeRoundedBox(0.026 * S, L.torsoH * 0.66, 0.016 * S, 0.006 * S, 2, 2.4), matPants);
    zipPlacket.position.set(0, L.torsoH * 0.44, zipPos[2]);
    trunk.torsoPivot.add(zipPlacket);

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.004 * S);
    const buckle = makeMesh('sb_belt_buckle', makeRoundedBox(0.056 * S, 0.044 * S, 0.020 * S, 0.008 * S, 2, 2.5), matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    const patchAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, -0.42, 0.002 * S);
    const patchBadge = makeMesh('sb_chest_badge_base', makeRoundedBox(0.068 * S, 0.068 * S, 0.014 * S, 0.005 * S, 2, 2.4), matPants);
    patchBadge.position.set(patchAnchor[0], trunk.toUpperTorsoY(patchAnchor[1]), patchAnchor[2]);
    patchBadge.rotation.y = -0.34;
    trunk.upperTorsoHost.add(patchBadge);
    mountSurfaceDecal('decal_chest_emblem', patchBadge, decalChestPatch, [0.058 * S, 0.058 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: patchBadge
    });

    // Asymmetric Diagonal Avalanche Strap + Radio Beacon + Hip Lift-Pass Pouch
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.56, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.18, 0.004 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('sb_cross_strap', strapGeo, matLeather));
    strapGeo.dispose();

    const radioPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.46, 0.016 * S);
    const radioBody = markNamedPart(makeMesh('sb_avalanche_radio', makeRoundedBox(0.048 * S, 0.078 * S, 0.028 * S, 0.009 * S, 2, 2.4), matPants));
    radioBody.position.set(radioPos[0], trunk.toUpperTorsoY(radioPos[1]), radioPos[2]);
    radioBody.rotation.set(0, 0.36, -0.14);
    trunk.upperTorsoHost.add(radioBody);

    const radioAnt = makeMesh('sb_radio_antenna', new THREE.CylinderGeometry(0.0045 * S, 0.006 * S, 0.065 * S, 8), matMetal);
    radioAnt.position.set(0.012 * S, 0.062 * S, 0);
    radioBody.add(radioAnt);

    const radioLed = makeMesh('sb_radio_beacon_led', makeRoundedBox(0.018 * S, 0.012 * S, 0.010 * S, 0.003 * S, 2, 2.2), matBeacon, false);
    radioLed.position.set(-0.008 * S, 0.022 * S, 0.013 * S);
    radioBody.add(radioLed);

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.014 * S);
    const hipPouch = markNamedPart(makeMesh('sb_lift_pass_pouch', makeRoundedBox(0.048 * S, 0.092 * S, 0.084 * S, 0.014 * S, 2, 2.3), matLeather));
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1], hipPouchPos[2]);
    trunk.torsoPivot.add(hipPouch);

    const pouchClip = makeMesh('sb_pouch_carabiner', makeRoundedBox(0.014 * S, 0.032 * S, 0.022 * S, 0.004 * S, 2, 2.2), matMetal);
    pouchClip.position.set(0.022 * S, 0.032 * S, 0.022 * S);
    hipPouch.add(pouchClip);

    // Knit Snow Scarf (after jacket & belt shells)
    buildHumanoidScarf(torsoSpec, trunk, matScarf, { scale: S, side: 'l', tasselMat: matMetal });

    // Neck & Stylized Vinyl Head
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('sb_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: beaconHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.038 * L.headH, 10, 8), matBlush, false);
        blushMesh.scale.set(1.35, 0.65, 0.35);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    // Headgear Variants (Helmet + Goggles / Knit Beanie + Pom-Pom / Visor Helm)
    if (headgearStyle === 'helmet_goggles') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'open_face', faceOpenHalfWDeg: 58, faceTopElevDeg: 30, faceBotElevDeg: -34,
            expand: 0.022 * S, wallThick: 0.015 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('sb_helmet_shell', helmGeo, matShell));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Forehead Ski Goggles
        const gogPt = evalVinylHeadPoint(L.headH, 0, 34, 0.034 * S);
        const gogFrame = markNamedPart(makeMesh('sb_goggles_frame', makeRoundedBox(0.24 * S, 0.094 * S, 0.068 * S, 0.024 * S, 2, 2.3), matPants));
        gogFrame.position.set(gogPt[0], L.headH * 0.46 + gogPt[1], gogPt[2]);
        gogFrame.rotation.x = -0.34;
        trunk.headPivot.add(gogFrame);

        const gogLens = makeMesh('sb_goggles_lens', makeRoundedBox(0.214 * S, 0.072 * S, 0.026 * S, 0.018 * S, 2, 2.4), matGoggleLens, false);
        gogLens.position.set(0, 0, 0.026 * S);
        gogFrame.add(gogLens);

        for (const sgn of [-1, 1]) {
            const clipPt = evalVinylHeadPoint(L.headH, sgn * 84, 24, 0.030 * S);
            const strapClip = makeMesh(`sb_goggle_clip_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.044 * S, 0.042 * S, 0.006 * S, 2, 2.3), matMetal);
            strapClip.position.set(clipPt[0], L.headH * 0.46 + clipPt[1], clipPt[2]);
            trunk.headPivot.add(strapClip);
        }

        // Asymmetric Helmet Action Cam on Left Temple
        const camPt = evalVinylHeadPoint(L.headH, 76, 38, 0.034 * S);
        const camBody = markNamedPart(makeMesh('sb_action_cam', makeRoundedBox(0.038 * S, 0.042 * S, 0.056 * S, 0.009 * S, 2, 2.4), matPants));
        camBody.position.set(camPt[0], L.headH * 0.46 + camPt[1], camPt[2]);
        trunk.headPivot.add(camBody);
        const camLens = makeMesh('sb_action_cam_lens', new THREE.CylinderGeometry(0.014 * S, 0.015 * S, 0.016 * S, 12), matMetal);
        camLens.rotation.x = Math.PI * 0.5;
        camLens.position.set(0, 0, 0.028 * S);
        camBody.add(camLens);
        const camLed = makeMesh('sb_action_cam_led', makeRoundedBox(0.008 * S, 0.008 * S, 0.006 * S, 0.002 * S, 2, 2.2), matBeacon, false);
        camLed.position.set(0.012 * S, 0.012 * S, 0.027 * S);
        camBody.add(camLed);
    } else if (headgearStyle === 'visor_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', faceOpenHalfWDeg: 58, faceTopElevDeg: 32, faceBotElevDeg: -26,
            expand: 0.024 * S, wallThick: 0.015 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('sb_visor_helmet', helmGeo, matShell));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotOffset = [0, 0.06 * S, 0.02 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotOffset[0], L.headH * 0.46 + visorPivotOffset[1], visorPivotOffset[2]
        ], { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] } });

        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: visorPivotOffset
        });
        const visorMesh = markNamedPart(makeMesh('sb_helmet_visor', visorGeo, matGoggleLens, false));
        visorPivot.add(visorMesh);
        visorGeo.dispose();
    } else {
        // Knit Beanie + Tilted Vinyl Pom-Pom + Forehead Goggles
        const hair = buildStylizedHairstyle(L.headH, 'bob_cut', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const beanieGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', expand: 0.018 * S, wallThick: 0.014 * S, bottomCutRatio: 0.14
        });
        const beanieMesh = markNamedPart(makeMesh('sb_knit_beanie', beanieGeo, matScarf));
        beanieMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(beanieMesh);
        beanieGeo.dispose();

        const rPom = 0.062 * S;
        const pomPt = evalVinylHeadPoint(L.headH, 165, 76, 0.044 * S);
        const pomGeo = makeSmoothBlob(rPom, { wSeg: 14, hSeg: 10, amp: 0.12, freq: 3.2, seed: 17 });
        const pomMesh = markNamedPart(makeMesh('sb_beanie_pom', pomGeo, matJacket));
        pomMesh.position.set(pomPt[0] + 0.018 * S, L.headH * 0.46 + pomPt[1], pomPt[2]);
        trunk.headPivot.add(pomMesh);
        pomGeo.dispose();

        const gogPt = evalVinylHeadPoint(L.headH, 0, 32, 0.032 * S);
        const gogFrame = markNamedPart(makeMesh('sb_goggles_frame', makeRoundedBox(0.23 * S, 0.088 * S, 0.062 * S, 0.022 * S, 2, 2.3), matPants));
        gogFrame.position.set(gogPt[0], L.headH * 0.46 + gogPt[1], gogPt[2]);
        gogFrame.rotation.x = -0.30;
        trunk.headPivot.add(gogFrame);
        const gogLens = makeMesh('sb_goggles_lens', makeRoundedBox(0.205 * S, 0.068 * S, 0.024 * S, 0.016 * S, 2, 2.4), matGoggleLens, false);
        gogLens.position.set(0, 0, 0.024 * S);
        gogFrame.add(gogLens);
    }

    // Back Focal Anchor: Alpine Avalanche Pack + Diagonal Snowboard (pauldronsTier >= 2)
    const backSurfaceZ = -torsoSpec.evalOuterAtY(L.torsoH * 0.56).rz;
    const packGroup = new THREE.Group();
    packGroup.name = 'sb_avalanche_pack_group';
    packGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.54), backSurfaceZ - L.packD * 0.42);
    trunk.upperTorsoHost.add(packGroup);

    const packBodyGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.028 * S, 2, 2.3, 0.92);
    const packBody = markNamedPart(makeMesh('sb_alpine_pack', packBodyGeo, matPants));
    packGroup.add(packBody);
    packBodyGeo.dispose();

    const packPocketGeo = makeRoundedBox(L.packW * 0.80, L.packH * 0.48, 0.044 * S, 0.016 * S, 2, 2.3);
    const packPocket = makeMesh('sb_pack_pocket', packPocketGeo, matJacket);
    packPocket.position.set(0, -L.packH * 0.16, -L.packD * 0.46);
    packGroup.add(packPocket);
    packPocketGeo.dispose();

    const packHandle = makeMesh('sb_pack_handle', makeRoundedBox(0.082 * S, 0.022 * S, 0.024 * S, 0.008 * S, 2, 2.2), matLeather);
    packHandle.position.set(0, L.packH * 0.50, 0);
    packGroup.add(packHandle);

    const packReflector = makeMesh('sb_pack_beacon_strip', makeRoundedBox(L.packW * 0.56, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.2), matBeacon, false);
    packReflector.position.set(0, L.packH * 0.26, -L.packD * 0.49);
    packGroup.add(packReflector);

    if (pauldronsTier >= 2) {
        const boardGroup = new THREE.Group();
        boardGroup.name = 'sb_back_board_assembly';
        boardGroup.position.set(0.02 * S, 0.04 * S, -L.packD * 0.62);
        boardGroup.rotation.z = -0.34;
        packGroup.add(boardGroup);

        const hw = L.boardW * 0.5;
        const hh = L.boardLen * 0.5;
        const boardPts = [
            [-hw * 0.72, -hh], [hw * 0.72, -hh],
            [hw, -hh * 0.72], [hw * 0.90, 0], [hw, hh * 0.72],
            [hw * 0.72, hh], [-hw * 0.72, hh],
            [-hw, hh * 0.72], [-hw * 0.90, 0], [-hw, -hh * 0.72]
        ];
        const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boardPts, L.boardThick, 0.006 * S, {
            axis: 'z', cornerRadius: 0.055 * S, cornerSegments: 5, bevelSegments: 2
        }), 0.10);
        const boardMesh = markNamedPart(makeMesh('sb_snowboard_deck', boardGeo, matBoard));
        boardGroup.add(boardMesh);
        boardGeo.dispose();

        mountSurfaceDecal('decal_snowboard_graphic', boardMesh, decalBoardArt, [L.boardW * 0.84, L.boardLen * 0.76], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: boardMesh
        });

        // Twin Bindings + Retention Straps
        for (const [idx, by] of [-0.22 * S, 0.22 * S].entries()) {
            const bindBase = makeMesh(`sb_binding_base_${idx}`, makeRoundedBox(L.boardW * 0.86, 0.095 * S, 0.032 * S, 0.010 * S, 2, 2.3), matLeather);
            bindBase.position.set(0, by, -L.boardThick * 0.55 - 0.010 * S);
            bindBase.rotation.z = idx === 0 ? -0.18 : 0.22;
            boardGroup.add(bindBase);

            const bindStrap = makeMesh(`sb_binding_strap_${idx}`, makeRoundedBox(L.boardW * 0.92, 0.032 * S, 0.044 * S, 0.008 * S, 2, 2.2), matMetal);
            bindStrap.position.set(0, 0, -0.014 * S);
            bindBase.add(bindStrap);
        }

        for (const [idx, sy] of [-0.08 * S, 0.10 * S].entries()) {
            const retStrap = makeMesh(`sb_pack_board_strap_${idx}`, makeRoundedBox(L.boardW * 1.06, 0.028 * S, 0.048 * S, 0.006 * S, 2, 2.2), matLeather);
            retStrap.position.set(0, sy, 0.012 * S);
            boardGroup.add(retStrap);
        }

        if (pauldronsTier >= 3) {
            // Rescue Shovel Shaft & T-Handle Tucked Along Right Side of Pack
            const shovelShaft = makeMesh('sb_rescue_shovel_shaft', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.36 * S, 10), matMetal);
            shovelShaft.position.set(-L.packW * 0.54, 0.08 * S, -0.01 * S);
            packGroup.add(shovelShaft);
            const shovelGrip = makeMesh('sb_rescue_shovel_grip', makeRoundedBox(0.085 * S, 0.024 * S, 0.026 * S, 0.008 * S, 2, 2.2), matJacket);
            shovelGrip.position.set(-L.packW * 0.54, 0.26 * S, -0.01 * S);
            packGroup.add(shovelGrip);
        }
    }

    // Arms, Snow Cuffs, Mitten Gloves & Tiered Freeride Shoulder Guards
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matJacket, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`sb_wrist_cuff_${side}`, cuffGeo, matPants));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.115 * S * (0.88 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`sb_shoulder_guard_${side}`, pGeo, matShell);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimBar = makeMesh(`sb_guard_beacon_${side}`, makeRoundedBox(0.044 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.2), matBeacon, false);
                trimBar.position.set(sgn * (pW * 0.38), 0.038 * S, 0.028 * S);
                pPivot.add(trimBar);
            }
        }
    }

    // Legs, Snow-Pant Gaiters, Optional Knee Pads & Chunky Snowboard Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const gaiterGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.32, yEndFrac: 0.86,
            clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.014 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`sb_snow_gaiter_${side}`, gaiterGeo, matJacket));
        gaiterGeo.dispose();

        if (pauldronsTier >= 3) {
            const kneePad = makeMesh(`sb_knee_pad_${side}`, makeRoundedBox(0.074 * S, 0.078 * S, 0.032 * S, 0.014 * S, 2, 2.3), matShell);
            kneePad.position.set(0, -0.022 * S, 0.058 * S);
            leg.lowerAttachFrame.add(kneePad);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard + Role Sockets & Physics Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.05 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addAutoCollider(animGroup, { name: 'col_snowboarder_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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