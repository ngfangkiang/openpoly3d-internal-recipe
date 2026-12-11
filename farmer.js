// Asset: farmer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Cozy Vinyl Chibi Harvest Farmer with overalls, straw hat/cap options, hip lantern & harvest basket.
// Archetype: humanoid_character | Rig: biped_humanoid (lite_11 / standard_15)

export const meta = {
    id: 'farmer',
    name: 'Cozy Harvest Farmer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'farmer', 'villager', 'farm', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_denim', options: ['classic_denim', 'autumn_harvest', 'orchard_keeper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.20, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'straw_hat', options: ['straw_hat', 'bandana_cap', 'bare_head'] },
        hasBackBasket: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Farmer',
            values: { colorway: 'classic_denim', accentColor: '', buildWidth: 1.04, headgearStyle: 'straw_hat', hasBackBasket: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Farmhand',
            values: { colorway: 'orchard_keeper', accentColor: '', buildWidth: 0.90, headgearStyle: 'bare_head', hasBackBasket: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Stout Harvester',
            values: { colorway: 'autumn_harvest', accentColor: '', buildWidth: 1.20, headgearStyle: 'straw_hat', hasBackBasket: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Watchman',
            values: { colorway: 'classic_denim', accentColor: '#FF9E2C', buildWidth: 1.04, headgearStyle: 'bandana_cap', hasBackBasket: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Orchard Picker',
            values: { colorway: 'orchard_keeper', accentColor: '#C93B4B', buildWidth: 0.96, headgearStyle: 'bandana_cap', hasBackBasket: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wooden_pitchfork', 'woven_harvest_basket', 'farmhouse_barn', 'brass_farm_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeVinylHead, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_denim', 'autumn_harvest', 'orchard_keeper'], 'classic_denim');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.04);
    const headgearStyle = pick(options.headgearStyle, ['straw_hat', 'bandana_cap', 'bare_head'], 'straw_hat');
    const hasBackBasket = options.hasBackBasket !== undefined ? Boolean(options.hasBackBasket) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasBackBasket, nightMode, scale: S });

    const PALETTES = {
        classic_denim: {
            overalls: '#2F6FD6', shirt: '#FFF6E5', bandana: '#C93B4B', leather: '#5A3A22',
            straw: '#E2C285', brass: '#D4A24C', skin: '#F4C6A8', hair: '#4A3122',
            iris: '#3B6E4C', lantern: '#FF9E2C'
        },
        autumn_harvest: {
            overalls: '#8F4E32', shirt: '#F5E4C8', bandana: '#D48C2E', leather: '#4B2E1A',
            straw: '#DFB66E', brass: '#E0AE48', skin: '#F1BE9E', hair: '#3A261B',
            iris: '#6E4B2A', lantern: '#FFB347'
        },
        orchard_keeper: {
            overalls: '#3B7A57', shirt: '#FAF3E3', bandana: '#C94A38', leather: '#634026',
            straw: '#E8CA8C', brass: '#D4A24C', skin: '#F4C8AC', hair: '#5A3A24',
            iris: '#2F6F8F', lantern: '#FFAE42'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_denim;
    const accentHex = resolveHex(accentColor, pal.bandana);
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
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
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_farmer_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_farmer_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.42, metalness: 0.02 });
    const matShirt = makeMat('mat_farmer_shirt', 'cloth_accent', { color: pal.shirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matOveralls = makeMat('mat_farmer_overalls', 'primary_surface', { color: pal.overalls, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBandana = makeMat('mat_farmer_bandana', 'cloth_accent', { color: accentHex, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_farmer_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBootSole = makeMat('mat_farmer_sole', 'secondary_trim', { color: '#332B26', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matStraw = makeMat('mat_farmer_straw', 'wood_natural', { color: pal.straw, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matBrass = makeMat('mat_farmer_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_farmer_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matLanternGlass = makeMat('mat_farmer_lantern_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLanternCore = makeMat('mat_farmer_lantern_core', 'emissive_core', {
        color: lanternHex, roughness: 0.14, metalness: 0.10,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.20,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matApple = makeMat('mat_farmer_apple', 'primary_surface', { color: '#C93B4B', roughness: 0.32, metalness: 0.04 });
    const matCarrot = makeMat('mat_farmer_carrot', 'primary_surface', { color: '#E87A24', roughness: 0.52, metalness: 0.02 });
    const matLeaf = makeMat('mat_farmer_leaf', 'cloth_accent', { color: '#56A846', roughness: 0.76, metalness: 0.02 });

    const matBibDecal = makeCanvasDecal('decal_overalls_patch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255, 246, 229, 0.92)';
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.roundRect(18, 18, w - 36, h - 36, 24);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 5;
        ctx.setLineDash([10, 8]);
        ctx.beginPath();
        ctx.roundRect(30, 30, w - 60, h - 60, 16);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#56A846';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.40, 26, 46, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.40, 22, 42, 0.35, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HARVEST', w * 0.5, h * 0.76, w - 76);
    }, { size: 256, roughness: 0.80, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_denim;
        const acc = rHex(applied.accentColor, p.bandana);
        const lan = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_farmer_overalls) matByName.mat_farmer_overalls.color.set(p.overalls);
        if (matByName.mat_farmer_shirt) matByName.mat_farmer_shirt.color.set(p.shirt);
        if (matByName.mat_farmer_bandana) matByName.mat_farmer_bandana.color.set(acc);
        if (matByName.mat_farmer_leather) matByName.mat_farmer_leather.color.set(p.leather);
        if (matByName.mat_farmer_straw) matByName.mat_farmer_straw.color.set(p.straw);
        if (matByName.mat_farmer_brass) matByName.mat_farmer_brass.color.set(p.brass);
        if (matByName.mat_farmer_hair) matByName.mat_farmer_hair.color.set(p.hair);
        if (matByName.mat_farmer_lantern_core) {
            matByName.mat_farmer_lantern_core.color.set(lan);
            setDayEmissive(matByName.mat_farmer_lantern_core, lan, 0.20);
            setNightEmissive(matByName.mat_farmer_lantern_core, lan, 1.50);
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
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matOveralls);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('farmer_shirt_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const overallsGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.72, {
        clearance: 0.013 * S,
        thickness: 0.015 * S,
        hemFlare: 0.016 * S
    });
    const overallsMesh = markNamedPart(makeMesh('farmer_overalls', overallsGeo, matOveralls));
    trunk.torsoPivot.add(overallsMesh);
    overallsGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const strapGeo = makeTorsoConformedStrap(
            torsoSpec,
            [sgn * 0.072 * S * buildWidth, L.torsoH * 0.68, L.torsoD * 0.50],
            [sgn * 0.072 * S * buildWidth, L.torsoH * 0.42, -L.torsoD * 0.48],
            { mode: 'over_shoulder', clearance: 0.022 * S, strapWidth: 0.034 * S, strapThick: 0.011 * S, inBackMountSpace: false }
        );
        trunk.torsoPivot.add(makeMesh(`overalls_strap_${side}`, strapGeo, matOveralls));
        strapGeo.dispose();

        const btnPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, sgn * 0.42, 0.004 * S);
        const btnGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.012 * S, 10);
        const btnMesh = makeMesh(`overalls_button_${side}`, btnGeo, matBrass, false);
        btnMesh.rotation.x = Math.PI * 0.5;
        btnMesh.position.set(btnPos[0], btnPos[1], btnPos[2]);
        trunk.torsoPivot.add(btnMesh);
        btnGeo.dispose();
    }

    const bibFrontPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.50, 0, 0.004 * S);
    const pocketGeo = makeRoundedBox(0.115 * S * buildWidth, 0.095 * S, 0.024 * S, 0.009 * S, 2, 2.4);
    const bibPocket = markNamedPart(makeMesh('overalls_bib_pocket', pocketGeo, matOveralls));
    bibPocket.position.set(bibFrontPos[0], bibFrontPos[1], bibFrontPos[2] + 0.004 * S);
    trunk.torsoPivot.add(bibPocket);
    pocketGeo.dispose();

    mountSurfaceDecal('decal_bib_emblem', bibPocket, matBibDecal, [0.088 * S, 0.072 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const backPocketPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.24, Math.PI - 0.36, 0.003 * S);
    const backPocketGeo = makeRoundedBox(0.092 * S, 0.084 * S, 0.020 * S, 0.008 * S, 2, 2.4);
    const backPocket = makeMesh('overalls_back_pocket', backPocketGeo, matOveralls);
    backPocket.position.set(backPocketPos[0], backPocketPos[1], backPocketPos[2] - 0.002 * S);
    backPocket.rotation.y = -0.32;
    trunk.torsoPivot.add(backPocket);
    backPocketGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.115 * S, {
        overOuterGarment: true,
        thickness: 0.015 * S
    });
    trunk.torsoPivot.add(makeMesh('farmer_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.080 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.056 * S, 0.046 * S, 0.020 * S, 0.008 * S, 2, 2.6);
    const buckle = makeMesh('farmer_belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.065 * S, Math.PI * 0.48, 0.016 * S);
    const pouchGroup = makeOffsetGroup(trunk.torsoPivot, 'hip_pouch_offset', { rot: [0, Math.PI * 0.48, -0.08], pos: pouchPos });
    const pouchBodyGeo = makeRoundedBox(0.095 * S, 0.105 * S, 0.055 * S, 0.018 * S, 2, 2.4);
    pouchGroup.add(markNamedPart(makeMesh('seed_pouch_body', pouchBodyGeo, matLeather)));
    pouchBodyGeo.dispose();
    const pouchFlapGeo = makeRoundedBox(0.100 * S, 0.046 * S, 0.062 * S, 0.014 * S, 2, 2.4);
    const pouchFlap = makeMesh('seed_pouch_flap', pouchFlapGeo, matLeather);
    pouchFlap.position.set(0, 0.032 * S, 0.004 * S);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();
    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.6);
    const pouchClasp = makeMesh('seed_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(0, 0.006 * S, 0.032 * S);
    pouchGroup.add(pouchClasp);
    pouchClaspGeo.dispose();

    const lanternPos = torsoSpec.evalOuterSurfaceAt(0.060 * S, -Math.PI * 0.46, 0.028 * S);
    const lanternGroup = makeOffsetGroup(trunk.torsoPivot, 'hip_lantern_offset', { rot: [0.06, 0, 0.12], pos: lanternPos });
    const lanternHookGeo = makeTaperedTube([[0, 0.035 * S, 0], [0, 0.005 * S, 0]], 0.008 * S, 6, 8);
    lanternGroup.add(makeMesh('belt_lantern_hook', lanternHookGeo, matBrass, false));
    lanternHookGeo.dispose();
    const lanternBaseGeo = makeLatheProfile([[0, -0.085 * S], [0.034 * S, -0.085 * S], [0.038 * S, -0.068 * S], [0.030 * S, -0.058 * S], [0, -0.058 * S]], 12);
    lanternGroup.add(makeMesh('belt_lantern_base', lanternBaseGeo, matBrass));
    lanternBaseGeo.dispose();
    const lanternCapGeo = makeLatheProfile([[0, -0.008 * S], [0.034 * S, -0.008 * S], [0.024 * S, 0.008 * S], [0.010 * S, 0.016 * S], [0, 0.016 * S]], 12);
    lanternGroup.add(makeMesh('belt_lantern_cap', lanternCapGeo, matBrass));
    lanternCapGeo.dispose();
    const lanternGlassGeo = makeLatheProfile([[0, -0.060 * S], [0.028 * S, -0.060 * S], [0.031 * S, -0.034 * S], [0.027 * S, -0.006 * S], [0, -0.006 * S]], 12);
    lanternGroup.add(makeMesh('belt_lantern_glass', lanternGlassGeo, matLanternGlass, false));
    lanternGlassGeo.dispose();
    const lanternCoreGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, scaleY: 1.35, amp: 0.06 });
    const lanternCore = markNamedPart(makeMesh('belt_lantern_core', lanternCoreGeo, matLanternCore, false));
    lanternCore.position.set(0, -0.034 * S, 0);
    lanternGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.088 * S, 0.024 * S], [0.072 * S, 0.046 * S], [0.058 * S, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const shirtCollar = makeMesh('farmer_shirt_collar', collarGeo, matShirt);
    shirtCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.020 * S), 0);
    trunk.upperTorsoHost.add(shirtCollar);
    collarGeo.dispose();

    buildHumanoidScarf(torsoSpec, trunk, matBandana, {
        scale: S,
        side: 'l',
        hasFrontDrape: true,
        frontDrapeLen: 0.13 * S,
        frontDrapeWidth: 0.068 * S,
        hasTail: true,
        tailLen: 0.17 * S,
        tailWidth: 0.058 * S,
        tasselMat: matBrass
    });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.063 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('farmer_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: pal.iris,
            pupilShape: 'round',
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

        const blushGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.45, amp: 0.02 });
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 30,
            elevationDeg: -14,
            normalOffset: -0.005 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: 'sculpted_cavity'
    });

    const hairStyleName = headgearStyle === 'bare_head' ? 'ahoge_classic' : 'short_crop';
    const hair = buildStylizedHairstyle(L.headH, hairStyleName, matHair, {
        hasAhoge: headgearStyle === 'bare_head',
        underHelmet: headgearStyle !== 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'straw_hat') {
        const hatOffset = makeOffsetGroup(trunk.headPivot, 'straw_hat_offset', {
            rot: [-0.08, 0.04, 0.07],
            pos: [0, L.headH * 0.76, -0.01 * S]
        });
        const brimGeo = makeLatheProfile([
            [0, -0.012 * S], [0.16 * S, -0.010 * S], [0.28 * S, -0.018 * S], [0.36 * S, -0.030 * S],
            [0.37 * S, -0.016 * S], [0.28 * S, 0.002 * S], [0.18 * S, 0.018 * S], [0, 0.018 * S]
        ], 24);
        hatOffset.add(markNamedPart(makeMesh('straw_hat_brim', brimGeo, matStraw)));
        brimGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0.002 * S], [0.188 * S, 0.002 * S], [0.182 * S, 0.068 * S],
            [0.158 * S, 0.132 * S], [0.105 * S, 0.156 * S], [0, 0.150 * S]
        ], 20);
        hatOffset.add(markNamedPart(makeMesh('straw_hat_crown', crownGeo, matStraw)));
        crownGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.014 * S], [0.194 * S, 0.014 * S], [0.196 * S, 0.048 * S], [0.186 * S, 0.052 * S], [0, 0.052 * S]
        ], 20);
        hatOffset.add(makeMesh('straw_hat_band', bandGeo, matBandana));
        bandGeo.dispose();

        const wheatStemGeo = makeTaperedTube(
            [[0.185 * S, 0.032 * S, 0.04 * S], [0.225 * S, 0.088 * S, 0.02 * S], [0.250 * S, 0.145 * S, -0.01 * S]],
            [0.007 * S, 0.006 * S, 0.004 * S], 8, 8
        );
        hatOffset.add(makeMesh('hat_wheat_stem', wheatStemGeo, matStraw, false));
        wheatStemGeo.dispose();

        const wheatEarGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 2.1, scaleZ: 0.72, amp: 0.12 });
        const wheatEar = makeMesh('hat_wheat_ear', wheatEarGeo, matBrass, false);
        wheatEar.position.set(0.246 * S, 0.148 * S, -0.008 * S);
        wheatEar.rotation.z = -0.32;
        hatOffset.add(wheatEar);
        wheatEarGeo.dispose();
    } else if (headgearStyle === 'bandana_cap') {
        const capOffset = makeOffsetGroup(trunk.headPivot, 'farmer_cap_offset', {
            rot: [-0.06, 0, 0.04],
            pos: [0, L.headH * 0.72, -0.01 * S]
        });
        const capDomeGeo = makeLatheProfile([
            [0, -0.015 * S], [0.215 * S, -0.015 * S], [0.222 * S, 0.040 * S],
            [0.190 * S, 0.105 * S], [0.110 * S, 0.138 * S], [0, 0.142 * S]
        ], 20, [1.0, 1.0, 1.05]);
        capOffset.add(markNamedPart(makeMesh('farmer_cap_crown', capDomeGeo, matBandana)));
        capDomeGeo.dispose();

        const capVisorGeo = makeRoundedBox(0.24 * S, 0.022 * S, 0.14 * S, 0.010 * S, 2, 2.4, 0.90);
        const capVisor = makeMesh('farmer_cap_visor', capVisorGeo, matLeather);
        capVisor.position.set(0, -0.008 * S, 0.18 * S);
        capVisor.rotation.x = 0.16;
        capOffset.add(capVisor);
        capVisorGeo.dispose();

        const capBtnGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 8, scaleY: 0.65, amp: 0.02 });
        const capBtn = makeMesh('farmer_cap_button', capBtnGeo, matBrass, false);
        capBtn.position.set(0, 0.146 * S, 0);
        capOffset.add(capBtn);
        capBtnGeo.dispose();
    } else {
        const earWheatGeo = makeTaperedTube(
            [[0.185 * S, L.headH * 0.48, 0.02 * S], [0.220 * S, L.headH * 0.58, -0.02 * S], [0.235 * S, L.headH * 0.68, -0.06 * S]],
            [0.006 * S, 0.005 * S, 0.004 * S], 8, 8
        );
        trunk.headPivot.add(makeMesh('ear_wheat_sprig', earWheatGeo, matStraw, false));
        earWheatGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.056 * S,
            rJoint: 0.046 * S,
            rEnd: 0.041 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper',
            yStartFrac: 0.06,
            yEndFrac: 0.86,
            clearance: 0.015 * S,
            flareTop: 0.008 * S,
            flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`shirt_sleeve_${side}`, sleeveGeo, matShirt));
        sleeveGeo.dispose();

        const wristCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.54,
            yEndFrac: 0.86,
            clearance: 0.012 * S,
            flareTop: 0.008 * S,
            flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_cuff_${side}`, wristCuffGeo, matLeather));
        wristCuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matOveralls, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.068 * S,
            rJoint: 0.056 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const hemCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower',
            yStartFrac: 0.14,
            yEndFrac: 0.36,
            clearance: 0.013 * S,
            flareTop: 0.006 * S,
            flareBot: 0.010 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`pant_cuff_${side}`, hemCuffGeo, matShirt));
        hemCuffGeo.dispose();

        if (side === 'l') {
            const kneePatchGeo = makeRoundedBox(0.068 * S, 0.064 * S, 0.022 * S, 0.008 * S, 2, 2.4);
            const kneePatch = makeMesh('denim_knee_patch_l', kneePatchGeo, matBandana);
            kneePatch.position.set(0, -L.upperLegLen * 0.88, 0.050 * S);
            leg.upperAttachFrame.add(kneePatch);
            kneePatchGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(
            side,
            footPivot ?? leg.lowerAttachFrame,
            { leather: matLeather, sole: matBootSole, hardware: matBrass },
            { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true }
        );
    }

    if (hasBackBasket) {
        const basketY = trunk.toUpperTorsoY(L.torsoH * 0.44);
        const basketZ = -(L.torsoD * 0.5 + 0.105 * S);
        const basketGroup = makeOffsetGroup(trunk.upperTorsoHost, 'harvest_basket_offset', {
            rot: [0.06, 0, 0],
            pos: [0, basketY, basketZ]
        });

        const basketBodyGeo = makeLatheProfile([
            [0, -0.155 * S], [0.095 * S, -0.155 * S], [0.118 * S, -0.050 * S],
            [0.136 * S, 0.085 * S], [0.144 * S, 0.135 * S], [0.118 * S, 0.135 * S],
            [0.106 * S, 0.085 * S], [0, 0.085 * S]
        ], 18, [1.08, 1.0, 0.88]);
        basketGroup.add(markNamedPart(makeMesh('harvest_basket_body', basketBodyGeo, matStraw)));
        basketBodyGeo.dispose();

        const basketBandGeo = makeLatheProfile([
            [0, -0.018 * S], [0.128 * S, -0.018 * S], [0.130 * S, 0.018 * S], [0, 0.018 * S]
        ], 18, [1.08, 1.0, 0.88]);
        basketGroup.add(makeMesh('harvest_basket_band', basketBandGeo, matLeather));
        basketBandGeo.dispose();

        for (const sgn of [-1, 1]) {
            const bStrapGeo = makeTaperedTube(
                [[sgn * 0.075 * S, 0.075 * S, 0.095 * S], [sgn * 0.085 * S, 0.020 * S, 0.145 * S], [sgn * 0.075 * S, -0.090 * S, 0.115 * S]],
                0.012 * S, 8, 8, { profile: 'strap' }
            );
            basketGroup.add(makeMesh(`basket_mount_strap_${sgn > 0 ? 'l' : 'r'}`, bStrapGeo, matLeather));
            bStrapGeo.dispose();
        }

        const appleOffsets = [
            [-0.052 * S, 0.122 * S, -0.018 * S],
            [0.048 * S, 0.126 * S, -0.025 * S],
            [0.002 * S, 0.132 * S, 0.032 * S]
        ];
        for (const [idx, pos] of appleOffsets.entries()) {
            const appleGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, scaleY: 0.92, amp: 0.04, seed: idx + 11 });
            const apple = makeMesh(`basket_apple_${idx + 1}`, appleGeo, matApple);
            apple.position.set(pos[0], pos[1], pos[2]);
            apple.rotation.set((rand() - 0.5) * 0.25, rand() * 3.14, (rand() - 0.5) * 0.25);
            basketGroup.add(apple);
            appleGeo.dispose();
        }

        const carrotDefs = [
            { pos: [-0.024 * S, 0.145 * S, -0.055 * S], rot: [-0.38, 0.15, 0.24] },
            { pos: [0.056 * S, 0.140 * S, 0.028 * S], rot: [0.22, -0.20, -0.35] }
        ];
        for (const [idx, c] of carrotDefs.entries()) {
            const cGeo = makeLatheProfile([
                [0, -0.055 * S], [0.012 * S, -0.020 * S], [0.026 * S, 0.042 * S], [0.022 * S, 0.060 * S], [0, 0.062 * S]
            ], 10);
            const cMesh = makeMesh(`basket_carrot_${idx + 1}`, cGeo, matCarrot);
            cMesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
            cMesh.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
            basketGroup.add(cMesh);
            cGeo.dispose();

            const leafGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, scaleX: 0.9, scaleY: 1.45, scaleZ: 0.7, amp: 0.18, seed: idx + 33 });
            const leafMesh = makeMesh(`basket_carrot_leaf_${idx + 1}`, leafGeo, matLeaf, false);
            leafMesh.position.set(0, 0.078 * S, 0);
            cMesh.add(leafMesh);
            leafGeo.dispose();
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
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.14 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_farmer_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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