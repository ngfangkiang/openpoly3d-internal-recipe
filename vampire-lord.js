// Asset: vampire_lord | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'vampire_lord',
    name: 'Vampire Lord',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'vampire', 'gothic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_count', options: ['crimson_count', 'obsidian_sovereign', 'silver_bloodmoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.02, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'crown', options: ['crown', 'circlet', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Count', values: { colorway: 'crimson_count', accentColor: '', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Noble', values: { colorway: 'crimson_count', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Sovereign', values: { colorway: 'obsidian_sovereign', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'crown', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bloodmoon Awakening', values: { colorway: 'silver_bloodmoon', accentColor: '#FF2A55', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'circlet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Court Duelist', values: { colorway: 'obsidian_sovereign', accentColor: '#C84BFF', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'circlet', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crimson_gothic_rapier', 'bat_wing_mantle', 'blood_chalice_relic', 'victorian_gothic_cathedral'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_count', 'obsidian_sovereign', 'silver_bloodmoon'], 'crimson_count');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.02);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['crown', 'circlet', 'none'], 'crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_count: {
            coat: '#28222C', cape: '#8E1B2B', trim: '#3E2A28', metal: '#D4A24C',
            skin: '#E6DCE2', hair: '#24232E', cravat: '#F2EADF', blush: '#C97B8A', gem: '#FF2A55'
        },
        obsidian_sovereign: {
            coat: '#1F2430', cape: '#4B1C3D', trim: '#2D2838', metal: '#B8C4D0',
            skin: '#E2DCE6', hair: '#2A2835', cravat: '#EAE6F0', blush: '#B07A96', gem: '#B84CFF'
        },
        silver_bloodmoon: {
            coat: '#353947', cape: '#A82438', trim: '#443235', metal: '#DCE4EE',
            skin: '#EAE2E8', hair: '#D6DCE6', cravat: '#FFF6E8', blush: '#D4808E', gem: '#FF3B6B'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_count;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.238 * S,
        hipY: 0.69 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.325 * S,
        lowerLegLen: 0.325 * S,
        soleH: 0.044 * S,
        hasCape: pauldronsTier >= 2
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.01 });
    const matCoat = makeMat('mat_char_coat', 'primary_surface', { color: pal.coat, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_char_cape', 'cloth_accent', { color: pal.cape, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matCravat = makeMat('mat_char_cravat', 'cloth_accent', { color: pal.cravat, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.05, microKind: 'leather' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matFang = makeMat('mat_char_fang', 'secondary_trim', { color: '#F8F4EC', roughness: 0.18, metalness: 0.04 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('decal_vampire_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#241B26';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.42);
        ctx.quadraticCurveTo(cx + r * 0.32, cy - r * 0.55, cx + r * 0.68, cy - r * 0.10);
        ctx.quadraticCurveTo(cx + r * 0.42, cy + r * 0.05, cx + r * 0.34, cy + r * 0.36);
        ctx.quadraticCurveTo(cx + r * 0.14, cy + r * 0.16, cx, cy + r * 0.48);
        ctx.quadraticCurveTo(cx - r * 0.14, cy + r * 0.16, cx - r * 0.34, cy + r * 0.36);
        ctx.quadraticCurveTo(cx - r * 0.42, cy + r * 0.05, cx - r * 0.68, cy - r * 0.10);
        ctx.quadraticCurveTo(cx - r * 0.32, cy - r * 0.55, cx, cy - r * 0.42);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_count;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_coat) matByName.mat_char_coat.color.set(p.coat);
        if (matByName.mat_char_cape) matByName.mat_char_cape.color.set(p.cape);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.trim);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_cravat) matByName.mat_char_cravat.color.set(p.cravat);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.30);
            setNightEmissive(matByName.mat_char_gem, g, 1.45);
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
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S,
        thickness: 0.016 * S,
        openFrontDeg: 28,
        lapelFlare: 0.016 * S,
        hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.91, {
        isArmorPlate: true,
        clearance: 0.008 * S,
        thickness: 0.015 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matCoat));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true,
        thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeLatheProfile([[0, -0.018 * S], [0.015 * S, -0.004 * S], [0.016 * S, 0.006 * S], [0, 0.018 * S]], 10);
    const beltGem = makeMesh('belt_ruby_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    beltGem.scale.set(1.0, 1.0, 0.55);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const cravatTopPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.82, 0, 0.006 * S);
    const cravatTopGeo = makeRoundedBox(0.072 * S, 0.068 * S, 0.032 * S, 0.014 * S, 2, 2.4, 0.84);
    const cravatTop = makeMesh('cravat_upper', cravatTopGeo, matCravat);
    cravatTop.position.set(cravatTopPos[0], trunk.toUpperTorsoY(cravatTopPos[1]), cravatTopPos[2]);
    trunk.upperTorsoHost.add(cravatTop);
    cravatTopGeo.dispose();

    const cravatBotPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.67, 0, 0.005 * S);
    const cravatBotGeo = makeRoundedBox(0.056 * S, 0.075 * S, 0.026 * S, 0.010 * S, 2, 2.4, 1.18);
    const cravatBot = makeMesh('cravat_lower', cravatBotGeo, matCravat);
    cravatBot.position.set(cravatBotPos[0], trunk.toUpperTorsoY(cravatBotPos[1]), cravatBotPos[2]);
    trunk.upperTorsoHost.add(cravatBot);
    cravatBotGeo.dispose();

    const broochFrameGeo = makeLatheProfile([[0, -0.024 * S], [0.022 * S, -0.010 * S], [0.024 * S, 0.010 * S], [0, 0.024 * S]], 10);
    const broochFrame = makeMesh('cravat_brooch_frame', broochFrameGeo, matMetal);
    broochFrame.position.set(cravatTopPos[0], trunk.toUpperTorsoY(cravatTopPos[1] + 0.012 * S), cravatTopPos[2] + 0.014 * S);
    broochFrame.scale.set(0.95, 1.15, 0.45);
    trunk.upperTorsoHost.add(broochFrame);
    broochFrameGeo.dispose();

    const broochGemGeo = makeLatheProfile([[0, -0.016 * S], [0.014 * S, 0], [0, 0.016 * S]], 10);
    const broochGem = makeMesh('cravat_brooch_gem', broochGemGeo, matGem, false);
    broochGem.position.set(cravatTopPos[0], trunk.toUpperTorsoY(cravatTopPos[1] + 0.012 * S), cravatTopPos[2] + 0.022 * S);
    broochGem.scale.set(0.85, 1.1, 0.50);
    trunk.upperTorsoHost.add(broochGem);
    broochGemGeo.dispose();

    const sashGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.42, L.torsoH * 0.90, -0.015 * S],
        [L.torsoW * 0.43, 0.11 * S, 0.015 * S],
        { mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.042 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('noble_shoulder_sash', sashGeo, matCape)));
    sashGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.46, 0.016 * S);
    const vialGroup = K.makeGroup('hip_blood_vial_l');
    vialGroup.position.set(vialPos[0], vialPos[1], vialPos[2]);
    vialGroup.rotation.set(0.08, 0, -0.18);
    const vialBodyGeo = makeLatheProfile([
        [0, -0.042 * S], [0.020 * S, -0.036 * S], [0.024 * S, -0.012 * S],
        [0.014 * S, 0.018 * S], [0.012 * S, 0.034 * S], [0, 0.036 * S]
    ], 12);
    vialGroup.add(makeMesh('hip_vial_body', vialBodyGeo, matGem, false));
    vialBodyGeo.dispose();
    const vialCapGeo = makeLatheProfile([[0, 0.028 * S], [0.018 * S, 0.030 * S], [0.016 * S, 0.048 * S], [0, 0.052 * S]], 10);
    vialGroup.add(makeMesh('hip_vial_cap', vialCapGeo, matMetal));
    vialCapGeo.dispose();
    trunk.torsoPivot.add(vialGroup);

    const backCrestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.006 * S);
    const backMedallionGeo = makeLatheProfile([
        [0, -0.010 * S], [0.056 * S, -0.010 * S], [0.060 * S, 0.002 * S], [0.052 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const backMedallion = markNamedPart(makeMesh('back_spine_crest', backMedallionGeo, matMetal));
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(backCrestPos[0], trunk.toUpperTorsoY(backCrestPos[1]), backCrestPos[2]);
    trunk.upperTorsoHost.add(backMedallion);
    backMedallionGeo.dispose();
    mountSurfaceDecal('back_crest_decal', backMedallion, crestDecalMat, [0.090 * S, 0.090 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const backBeltPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI, 0.005 * S);
    const backBeltClaspGeo = makeRoundedBox(0.088 * S, 0.042 * S, 0.020 * S, 0.008 * S, 2, 2.4);
    const backBeltClasp = makeMesh('back_belt_clasp', backBeltClaspGeo, matMetal);
    backBeltClasp.position.set(backBeltPos[0], backBeltPos[1], backBeltPos[2]);
    trunk.torsoPivot.add(backBeltClasp);
    backBeltClaspGeo.dispose();

    const collarY = trunk.toUpperTorsoY(L.torsoH - 0.012 * S);
    const collarBackPts = [
        [-0.088 * S, 0], [0.088 * S, 0], [0.145 * S, 0.145 * S],
        [0.062 * S, 0.118 * S], [0, 0.165 * S], [-0.062 * S, 0.118 * S], [-0.145 * S, 0.145 * S]
    ];
    const collarBackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarBackPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.10);
    const collarBack = markNamedPart(makeMesh('vampire_collar_back', collarBackGeo, matCape));
    collarBack.position.set(0, collarY, -0.092 * S);
    collarBack.rotation.x = -0.34;
    trunk.upperTorsoHost.add(collarBack);
    collarBackGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPts = [
            [0, 0], [0.086 * S, 0.012 * S], [0.112 * S, 0.132 * S], [0.026 * S, 0.108 * S], [-0.012 * S, 0.050 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.015 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.10);
        const wingMesh = makeMesh(`vampire_collar_${side}`, wingGeo, matCoat);
        wingMesh.position.set(sgn * 0.078 * S, collarY, -0.072 * S);
        wingMesh.rotation.set(-0.24, sgn * 1.05, sgn * 0.16);
        trunk.upperTorsoHost.add(wingMesh);
        wingGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye,
            irisColor: gemHex,
            pupilShape: 'slit',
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

        const blushGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.008 * S, 0.004 * S, 2, 2.2);
        const blush = makeMesh(`cheek_blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 29,
            elevationDeg: -14,
            normalOffset: -0.001 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'chiseled_bridge',
        mouthStyle: 'stoic_line'
    });

    const fangGeo = makeLatheProfile([[0, -0.014 * S], [0.0042 * S, 0.002 * S], [0.0048 * S, 0.009 * S], [0, 0.010 * S]], 8);
    for (const sgn of [-1, 1]) {
        const fPt = evalVinylHeadPoint(L.headH, sgn * 7.5, -21.5, 0.004 * S);
        const fang = makeMesh(`vampire_fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matFang, false);
        fang.position.set(fPt[0], L.headH * 0.46 + fPt[1], fPt[2]);
        fang.rotation.x = 0.14;
        trunk.headPivot.add(fang);
    }
    fangGeo.dispose();

    const earPts = [
        [0, -0.022 * S], [0.068 * S, 0.036 * S], [0.038 * S, 0.028 * S], [0.010 * S, 0.024 * S], [-0.010 * S, 0.005 * S]
    ];
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const earPt = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.012 * S);
        const earGeo = makeBeveledExtrude(earPts, 0.016 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 });
        const earMesh = makeMesh(`vampire_ear_${side}`, earGeo, matSkin);
        earMesh.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        earMesh.rotation.set(0.06, sgn > 0 ? -0.34 : Math.PI + 0.34, sgn * 0.12);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.012 * S, 0.0032 * S, 8, 12);
            const cuff = makeMesh('ear_cuff_l', cuffGeo, matMetal);
            cuff.position.set(earPt[0] + 0.030 * S, L.headH * 0.46 + earPt[1] + 0.012 * S, earPt[2] - 0.004 * S);
            cuff.rotation.set(0.2, 0.5, 0.3);
            trunk.headPivot.add(cuff);
            cuffGeo.dispose();
        }
    }

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'crown') {
        const crownGroup = markNamedPart(K.makeGroup('vampire_crown'));
        crownGroup.position.set(0, L.headH * 0.87, -0.004 * S);
        crownGroup.rotation.set(-0.08, 0, 0.055);
        const rCrown = 0.148 * S;
        const bandGeo = makeLatheProfile([
            [rCrown * 0.90, -0.018 * S], [rCrown, -0.018 * S], [rCrown * 1.04, 0.022 * S],
            [rCrown * 0.92, 0.022 * S], [rCrown * 0.90, -0.018 * S]
        ], 20);
        crownGroup.add(makeMesh('crown_band', bandGeo, matMetal));
        bandGeo.dispose();

        const spireAngles = [0, 0.68, -0.68, 1.48, -1.48, Math.PI];
        for (const [idx, ang] of spireAngles.entries()) {
            const isFront = idx === 0;
            const spireH = (isFront ? 0.095 : idx <= 2 ? 0.068 : 0.052) * S;
            const spireW = (isFront ? 0.036 : 0.024) * S;
            const spirePts = [[-spireW, 0], [spireW, 0], [spireW * 0.45, spireH * 0.55], [0, spireH], [-spireW * 0.45, spireH * 0.55]];
            const spireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spirePts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
            const spire = makeMesh(`crown_spire_${idx}`, spireGeo, matMetal);
            spire.position.set(Math.sin(ang) * rCrown * 0.98, 0.012 * S, Math.cos(ang) * rCrown * 0.98);
            spire.rotation.y = ang;
            crownGroup.add(spire);
            spireGeo.dispose();
        }
        const crownGemGeo = makeLatheProfile([[0, -0.022 * S], [0.016 * S, 0], [0, 0.022 * S]], 10);
        const crownGem = makeMesh('crown_ruby_gem', crownGemGeo, matGem, false);
        crownGem.position.set(0, 0.036 * S, rCrown * 1.03);
        crownGem.scale.set(0.85, 1.15, 0.50);
        crownGroup.add(crownGem);
        crownGemGeo.dispose();
        trunk.headPivot.add(crownGroup);
    } else if (headgearStyle === 'circlet') {
        const circletGroup = markNamedPart(K.makeGroup('vampire_circlet'));
        circletGroup.position.set(0, L.headH * 0.68, 0.008 * S);
        const rCirc = 0.212 * S;
        const ringGeo = new THREE.TorusGeometry(rCirc, 0.008 * S, 8, 24);
        const ringMesh = makeMesh('circlet_band', ringGeo, matMetal);
        ringMesh.rotation.x = Math.PI * 0.5;
        ringMesh.scale.set(1.0, 0.94, 1.0);
        circletGroup.add(ringMesh);
        ringGeo.dispose();
        const dropGemGeo = makeLatheProfile([[0, -0.024 * S], [0.015 * S, 0.002 * S], [0, 0.018 * S]], 10);
        const dropGem = makeMesh('circlet_ruby_gem', dropGemGeo, matGem, false);
        dropGem.position.set(0, -0.012 * S, rCirc * 0.95);
        dropGem.scale.set(0.85, 1.1, 0.50);
        circletGroup.add(dropGem);
        dropGemGeo.dispose();
        trunk.headPivot.add(circletGroup);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.42, yEndFrac: 0.94, clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matCape));
        cuffGeo.dispose();

        const laceGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.86, yEndFrac: 1.0, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.012 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`lace_ruffle_${side}`, laceGeo, matCravat));
        laceGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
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
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }),
                0.14
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const flangePts = [[0, 0], [0.072 * S, 0.012 * S], [0.095 * S, 0.064 * S], [0.028 * S, 0.050 * S]];
                const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
                const flange = makeMesh(`pauldron_flange_${side}`, flangeGeo, matMetal);
                flange.position.set(sgn * 0.030 * S, 0.044 * S, 0);
                flange.rotation.set(0, sgn > 0 ? 0 : Math.PI, sgn * 0.24);
                pPivot.add(flange);
                flangeGeo.dispose();

                const studGeo = makeLatheProfile([[0, -0.012 * S], [0.012 * S, 0], [0, 0.012 * S]], 8);
                const stud = makeMesh(`pauldron_gem_${side}`, studGeo, matGem, false);
                stud.position.set(sgn * (pW * 0.36), 0.044 * S, 0.036 * S);
                pPivot.add(stud);
                studGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.055 * S, rEnd: 0.047 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.068 * S, 0.028 * S, 0.012 * S, 2, 2.5, 0.85), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneeMesh.position.set(0, -0.018 * S, 0.048 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matCoat, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (L.hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S,
            style: 'full_cape',
            topYFrac: 0.91,
            length: 0.78 * S,
            bottomWidthRatio: 1.52,
            flareZ: -0.14 * S,
            pleatAmp: 0.022 * S,
            pleatCount: 5,
            claspMat: matMetal,
            shoulderStrap: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.04 * S, -0.02 * S], [0.22, 0, 0.18], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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