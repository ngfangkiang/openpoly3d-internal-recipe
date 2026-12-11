// Asset: ghoul | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Crypt Ghoul — Exposed Ribcage, Iron Grave-Yoke, Tusked Jaw & Clawed Mitten Hands

export const meta = {
    id: 'ghoul',
    name: 'Crypt Ghoul',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'ghoul', 'undead', 'monster', 'dungeon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'grave_moss', options: ['grave_moss', 'ashen_crypt', 'blight_plague'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.86, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tattered_cowl', options: ['tattered_cowl', 'grave_shackle', 'bare_scalp'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grave Moss Ghoul', values: { colorway: 'grave_moss', accentColor: '', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'tattered_cowl', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Feral Crypt Stalker', values: { colorway: 'ashen_crypt', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'bare_scalp', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Blight Hulker', values: { colorway: 'blight_plague', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'grave_shackle', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spectral Night Ghoul', values: { colorway: 'blight_plague', accentColor: '#39FF14', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'grave_shackle', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ashen Shroud Warden', values: { colorway: 'ashen_crypt', accentColor: '#00E5FF', buildWidth: 0.92, pauldronsTier: 3, headgearStyle: 'tattered_cowl', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rusted_grave_cleaver', 'crypt_bone_shield', 'cursed_soul_lantern', 'gothic_crypt_mausoleum'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grave_moss', 'ashen_crypt', 'blight_plague'], 'grave_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.16, 0.96);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['tattered_cowl', 'grave_shackle', 'bare_scalp'], 'tattered_cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        grave_moss: { skin: '#8FA08E', cloth: '#474C54', leather: '#3D312A', iron: '#555F68', bone: '#DDD2B8', hair: '#272B33', glow: '#4AF2A1', blush: '#6E8273' },
        ashen_crypt: { skin: '#9B97A8', cloth: '#3B404E', leather: '#352B2B', iron: '#768292', bone: '#E5DEC9', hair: '#232631', glow: '#00E5FF', blush: '#7B728A' },
        blight_plague: { skin: '#9BA271', cloth: '#4A3F35', leather: '#382B22', iron: '#6B5344', bone: '#D8C798', hair: '#2B2621', glow: '#9EFF3B', blush: '#7D8458' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.grave_moss;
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
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_ghoul_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matCloth = makeMat('mat_ghoul_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_ghoul_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_ghoul_bone', 'primary_surface', { color: pal.bone, roughness: 0.60, metalness: 0.04, microKind: 'horn_bone' });
    const matIron = makeMat('mat_ghoul_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matHair = makeMat('mat_ghoul_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_ghoul_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.02 });
    const matOral = makeMat('mat_ghoul_oral', 'organic_skin', { color: '#3A1E28', roughness: 0.50, metalness: 0.02 });
    const matTeeth = makeMat('mat_ghoul_teeth', 'primary_surface', { color: '#EAE1C8', roughness: 0.22, metalness: 0.04 });
    const matGlow = makeMat('mat_ghoul_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_ghoul_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#2B3038';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#DDD2B8';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.55);
        ctx.lineTo(cx, cy + rad * 0.55);
        ctx.moveTo(cx - rad * 0.36, cy - rad * 0.18);
        ctx.lineTo(cx, cy - rad * 0.42);
        ctx.lineTo(cx + rad * 0.36, cy - rad * 0.18);
        ctx.moveTo(cx - rad * 0.28, cy + rad * 0.22);
        ctx.lineTo(cx + rad * 0.28, cy + rad * 0.22);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grave_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ghoul_skin) matByName.mat_ghoul_skin.color.set(p.skin);
        if (matByName.mat_ghoul_cloth) matByName.mat_ghoul_cloth.color.set(p.cloth);
        if (matByName.mat_ghoul_leather) matByName.mat_ghoul_leather.color.set(p.leather);
        if (matByName.mat_ghoul_iron) matByName.mat_ghoul_iron.color.set(p.iron);
        if (matByName.mat_ghoul_bone) matByName.mat_ghoul_bone.color.set(p.bone);
        if (matByName.mat_ghoul_hair) matByName.mat_ghoul_hair.color.set(p.hair);
        if (matByName.mat_ghoul_blush) matByName.mat_ghoul_blush.color.set(p.blush);
        if (matByName.mat_ghoul_glow) {
            matByName.mat_ghoul_glow.color.set(g);
            setDayEmissive(matByName.mat_ghoul_glow, g, 0.28);
            setNightEmissive(matByName.mat_ghoul_glow, g, 1.45);
        }
        if (matByName.mat_ghoul_rune_decal) {
            setNightEmissive(matByName.mat_ghoul_rune_decal, g, 0.65);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const shroudGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.90, {
        openFrontDeg: 52, clearance: 0.012 * S, thickness: 0.014 * S, lapelFlare: 0.012 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_shroud_vest', shroudGeo, matCloth)));
    shroudGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ribY = L.torsoH * (0.48 + i * 0.13);
        const spanDeg = 34 - i * 3;
        for (const sgn of [-1, 1]) {
            const p0 = torsoSpec.evalSurfaceAt(ribY - 0.008 * S, sgn * 0.14, 0.005 * S);
            const p1 = torsoSpec.evalSurfaceAt(ribY + 0.004 * S, sgn * (spanDeg * 0.55 * Math.PI / 180), 0.009 * S);
            const p2 = torsoSpec.evalSurfaceAt(ribY - 0.006 * S, sgn * (spanDeg * Math.PI / 180), 0.004 * S);
            const ribGeo = makeTaperedTube([p0, p1, p2], [0.009 * S, 0.013 * S, 0.008 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
            const ribMesh = makeMesh(`chest_rib_${sgn > 0 ? 'l' : 'r'}_${i}`, ribGeo, matBone);
            ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
            trunk.upperTorsoHost.add(ribMesh);
            ribGeo.dispose();
        }
    }

    const coreSurface = torsoSpec.evalSurfaceAt(L.torsoH * 0.64, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreSurface[0], trunk.toUpperTorsoY(coreSurface[1]), coreSurface[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const rCore = 0.026 * S;
    const coreBezelGeo = makeLatheProfile([
        [0, -0.012 * S], [rCore * 1.32, -0.008 * S], [rCore * 1.38, 0.008 * S], [rCore * 0.92, 0.016 * S], [0, 0.014 * S]
    ], 10);
    const coreBezel = makeMesh('soul_core_bezel', coreBezelGeo, matIron);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();
    const coreGemGeo = makeRoundedBox(rCore * 1.4, rCore * 1.75, rCore * 1.2, rCore * 0.35, 2, 2.2);
    const coreGem = markNamedPart(makeMesh('soul_core_gem', coreGemGeo, matGlow, false));
    coreGem.position.set(0, 0, 0.010 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_grave_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.005 * S);
    const buckleGeo = makeLatheProfile([
        [0, -0.012 * S], [0.036 * S, -0.010 * S], [0.038 * S, 0.008 * S], [0.032 * S, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matIron);
    buckleMesh.rotation.x = Math.PI * 0.5;
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('buckle_rune_decal', buckleMesh, matRuneDecal, [0.056 * S, 0.056 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.58, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -0.78, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.038 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('grave_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.25, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.085 * S, 0.056 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = makeMesh('trophy_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, -0.35, -0.12);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();
    const pouchClaspGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('trophy_pouch_clasp', pouchClaspGeo, matBone);
    pouchClasp.position.set(pouchPos[0] - 0.028 * S, pouchPos[1] + 0.012 * S, pouchPos[2] + 0.014 * S);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const yFrac = 0.28 + i * 0.19;
        const spinePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * yFrac, Math.PI, 0.002 * S);
        const vSize = (0.034 - i * 0.002) * S;
        const vertGeo = bakeConvexEdgeHighlight(makeRoundedBox(vSize * 1.15, vSize * 0.92, vSize * 1.65, vSize * 0.28, 2, 2.2), 0.10);
        const vertMesh = makeMesh(`back_vertebra_${i}`, vertGeo, matBone);
        vertMesh.position.set(spinePos[0], trunk.toUpperTorsoY(spinePos[1]), spinePos[2] - vSize * 0.35);
        vertMesh.rotation.x = 0.22 - i * 0.06 + (rand() - 0.5) * 0.05;
        trunk.upperTorsoHost.add(vertMesh);
        vertGeo.dispose();
    }

    const yokeY = trunk.toUpperTorsoY(L.torsoH * 0.74);
    const yokeBack = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, Math.PI, 0.012 * S);
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 1.06, 0.048 * S, 0.034 * S, 0.010 * S, 2, 2.4), 0.12);
    const yokeMesh = markNamedPart(makeMesh('back_grave_yoke', yokeGeo, matIron));
    yokeMesh.position.set(0, yokeY, yokeBack[2] - 0.012 * S);
    yokeMesh.rotation.z = 0.11;
    trunk.upperTorsoHost.add(yokeMesh);
    yokeGeo.dispose();

    const rBolt = 0.012 * S;
    for (const sgn of [-1, 1]) {
        const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.038 * S, 8);
        const boltMesh = makeMesh(`yoke_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matBone);
        boltMesh.rotation.x = Math.PI * 0.5;
        boltMesh.position.set(sgn * L.torsoW * 0.40, yokeY + sgn * 0.014 * S, yokeBack[2] - 0.018 * S);
        trunk.upperTorsoHost.add(boltMesh);
        boltGeo.dispose();

        const linkGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 10);
        const linkMesh = makeMesh(`yoke_chain_${sgn > 0 ? 'l' : 'r'}`, linkGeo, matIron);
        linkMesh.position.set(sgn * L.torsoW * 0.44, yokeY - 0.034 * S + sgn * 0.012 * S, yokeBack[2] - 0.014 * S);
        linkMesh.rotation.y = sgn * 0.35;
        trunk.upperTorsoHost.add(linkMesh);
        linkGeo.dispose();
    }

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(pelvisW * 0.92, 0.34 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.95, bottomWidthRatio: 1.25, curveZ: -0.05 * S, wrapCurvX: 1.1, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const coattailRes = bindAutoSkinByAxis('ghoul_coattail', coattailGeo, matCloth, {
        boneCount: 3, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    coattailGeo.dispose();
    if (coattailRes && coattailRes.mesh) coattailRes.mesh.receiveShadow = false;

    const neckGeo = new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const rCollar = 0.068 * S;
    const collarGeo = makeLatheProfile([
        [rCollar * 0.88, -0.016 * S], [rCollar * 1.12, -0.014 * S], [rCollar * 1.16, 0.012 * S], [rCollar * 0.90, 0.016 * S], [rCollar * 0.88, -0.016 * S]
    ], 14);
    const collarMesh = makeMesh('iron_neck_shackle', collarGeo, matIron);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headGeo = makeVinylHead(L.headH, 20);
    const headMesh = markNamedPart(makeMesh('char_head', headGeo, matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.038 * S, 0.020 * S, 0.012 * S, 0.006 * S, 2, 2.4);
        const blushMesh = makeMesh(`cheek_hollow_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, oralCavity: matOral, teeth: matTeeth
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earPt[0], L.headH * 0.46 + earPt[1], earPt[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['z', 'y'], limitsDeg: { z: [-15, 15], y: [-12, 12] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0], [sgn * 0.055 * S, 0.018 * S, -0.014 * S], [sgn * 0.115 * S, 0.044 * S, -0.036 * S]
        ], [0.024 * S, 0.018 * S, 0.005 * S], 8, 6, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        earPivot.add(makeMesh(`ghoul_ear_${side}`, earGeo, matSkin));
        earGeo.dispose();
        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 10);
            const ringMesh = makeMesh('ear_iron_ring_l', ringGeo, matIron);
            ringMesh.position.set(0.058 * S, 0.004 * S, -0.014 * S);
            ringMesh.rotation.y = Math.PI * 0.42;
            earPivot.add(ringMesh);
            ringGeo.dispose();
        }
    }

    if (headgearStyle === 'tattered_cowl') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', faceOpenHalfWDeg: 56, tailLength: 0.16 * S, tailDroop: 0.08 * S, browOverhang: 0.018 * S
        });
        const hoodMesh = markNamedPart(makeMesh('ghoul_tattered_cowl', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 48, 0.030 * S);
        const claspGeo = makeRoundedBox(0.046 * S, 0.028 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        const claspMesh = makeMesh('cowl_brow_clasp', claspGeo, matIron);
        claspMesh.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(claspMesh);
        claspGeo.dispose();
    } else if (headgearStyle === 'grave_shackle') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true, underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const crownPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -150 + i * 25;
            const pt = evalVinylHeadPoint(L.headH, az, 34, 0.016 * S);
            crownPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(crownPts, 0.013 * S, 16, 6, { profile: 'strap', normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('grave_shackle_crown', bandGeo, matIron)));
        bandGeo.dispose();

        for (const az of [-36, 0, 36]) {
            const spBase = evalVinylHeadPoint(L.headH, az, 38, 0.014 * S);
            const spTip = evalVinylHeadPoint(L.headH, az, 56, 0.056 * S);
            const spGeo = makeTaperedTube([
                [spBase[0], L.headH * 0.46 + spBase[1], spBase[2]],
                [spTip[0], L.headH * 0.46 + spTip[1], spTip[2]]
            ], [0.013 * S, 0.004 * S], 6, 6);
            trunk.headPivot.add(makeMesh(`shackle_spike_${az < 0 ? 'r' : az > 0 ? 'l' : 'c'}`, spGeo, matIron));
            spGeo.dispose();
        }
        const templePt = evalVinylHeadPoint(L.headH, -76, 26, 0.022 * S);
        const chainGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 10);
        const chainMesh = makeMesh('shackle_broken_link_r', chainGeo, matIron);
        chainMesh.position.set(templePt[0], L.headH * 0.46 + templePt[1] - 0.018 * S, templePt[2]);
        chainMesh.rotation.y = 0.45;
        trunk.headPivot.add(chainMesh);
        chainGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasAhoge: false, hasTail: true, claspMat: matBone });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        for (const az of [-24, 28]) {
            const studPt = evalVinylHeadPoint(L.headH, az, 36, 0.004 * S);
            const studGeo = makeRoundedBox(0.022 * S, 0.020 * S, 0.024 * S, 0.006 * S, 2, 2.2);
            const studMesh = makeMesh(`brow_bone_stud_${az > 0 ? 'l' : 'r'}`, studGeo, matBone);
            studMesh.position.set(studPt[0], L.headH * 0.46 + studPt[1], studPt[2]);
            trunk.headPivot.add(studMesh);
            studGeo.dispose();
        }
    }

    const limitsScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armWrapGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.35, yEndFrac: 0.85, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`arm_rag_${side}`, armWrapGeo, matCloth));
        armWrapGeo.dispose();

        const shackleGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.90, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`wrist_shackle_${side}`, shackleGeo, matIron)));
        shackleGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });

        for (let c = 0; c < 3; c++) {
            const cx = (c - 1) * 0.016 * S;
            const clawGeo = makeTaperedTube([
                [cx, -0.020 * S, 0.018 * S],
                [cx * 1.15, -0.042 * S, 0.030 * S],
                [cx * 1.25, -0.060 * S, 0.022 * S]
            ], [0.0065 * S, 0.0048 * S, 0.0018 * S], 6, 5);
            const clawMesh = makeMesh(`ghoul_claw_${side}_${c}`, clawGeo, matBone);
            clawMesh.position.set(mitten.gripLocalPos[0], mitten.gripLocalPos[1], mitten.gripLocalPos[2]);
            mitten.host.add(clawMesh);
            clawGeo.dispose();
        }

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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, pauldronsTier >= 3 ? matBone : matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
            const rivetMesh = makeMesh(`pauldron_rivet_${side}`, rivetGeo, matIron);
            rivetMesh.position.set(sgn * (pW * 0.48), 0.044 * S, 0.018 * S);
            pPivot.add(rivetMesh);
            rivetGeo.dispose();

            if (pauldronsTier >= 3) {
                for (let k = 0; k < 2; k++) {
                    const zOff = (k === 0 ? 0.024 : -0.024) * S;
                    const spurGeo = makeTaperedTube([
                        [sgn * (pW * 0.36), 0.034 * S, zOff],
                        [sgn * (pW * 0.62), 0.088 * S, zOff * 1.25]
                    ], [0.013 * S, 0.003 * S], 6, 6);
                    pPivot.add(makeMesh(`pauldron_spike_${side}_${k}`, spurGeo, matBone));
                    spurGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const legUpperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-44 * limitsScale, 44 * limitsScale], z: [-28, 28] } };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.72, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, shinWrapGeo, matCloth));
        shinWrapGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.064 * S, 0.034 * S, 0.014 * S, 2, 2.3), 0.10);
        const kneeMesh = makeMesh(`knee_bone_guard_${side}`, kneeGeo, matBone);
        kneeMesh.position.set(0, -0.028 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matIron, hardware: matBone }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : trunk.headPivot, [0, -0.02 * S, 0.14 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.06 * S, 0.04 * S], [0, Math.PI * 0.45, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_ghoul_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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