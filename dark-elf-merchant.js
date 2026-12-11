// Asset: dark_elf_merchant | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Dark Elf Merchant with articulated pointed ears, layered velvet coat, cross-chest bandolier, and tiered relic pack.
export const meta = {
    id: 'dark_elf_merchant',
    name: 'Dark Elf Merchant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dark_elf', 'merchant', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_velvet', options: ['obsidian_velvet', 'midnight_sapphire', 'crimson_bazaar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'merchant_hood', options: ['merchant_hood', 'circlet_veil', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Merchant', values: { colorway: 'obsidian_velvet', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'merchant_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Swift Broker', values: { colorway: 'obsidian_velvet', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Guild Master', values: { colorway: 'crimson_bazaar', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'circlet_veil', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Shadow Smuggler', values: { colorway: 'midnight_sapphire', accentColor: '#00E5FF', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'merchant_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Court Jeweler', values: { colorway: 'crimson_bazaar', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'circlet_veil', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_merchant_stall', 'arcane_balance_scale', 'velvet_coin_satchel', 'underdark_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeVaultedChestBox, bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell,
        evalVinylHeadPoint, makeBonePivot, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        snapToSurface, registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_velvet', 'midnight_sapphire', 'crimson_bazaar'], 'obsidian_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['merchant_hood', 'circlet_veil', 'none'], 'merchant_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_velvet: {
            tunic: '#4A2B5E', under: '#272334', leather: '#4B3228', wood: '#6E4726',
            metal: '#D4A24C', skin: '#645A76', blush: '#9A627E', hair: '#E6ECF5',
            silk: '#9E3858', gem: '#FF3B6B', eye: '#FF9E2C'
        },
        midnight_sapphire: {
            tunic: '#263E68', under: '#1D2434', leather: '#3D2F28', wood: '#5E4229',
            metal: '#C2CDD8', skin: '#5C5872', blush: '#86668E', hair: '#DCE6F4',
            silk: '#2C7A8C', gem: '#00E5FF', eye: '#00E5FF'
        },
        crimson_bazaar: {
            tunic: '#7E2436', under: '#2C2028', leather: '#5A3A22', wood: '#7D512C',
            metal: '#E2B44E', skin: '#6C5E78', blush: '#A86274', hair: '#F0ECE4',
            silk: '#2F6FD6', gem: '#FF9E2C', eye: '#FF5E78'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_velvet;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        packW: 0.25 * S, packH: 0.22 * S, packD: 0.15 * S
    });

    const matSkin = makeMat('mat_elf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_elf_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.01 });
    const matUnder = makeMat('mat_elf_under', 'primary_surface', { color: pal.under, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold' });
    const matTunic = makeMat('mat_elf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matSilk = makeMat('mat_elf_silk', 'cloth_accent', { color: pal.silk, roughness: 0.64, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_elf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_elf_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matMetal = makeMat('mat_elf_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_elf_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.74 });
    const matParchment = makeMat('mat_elf_parchment', 'secondary_trim', { color: '#E8D8B8', roughness: 0.84, metalness: 0.01 });
    const matGlass = makeMat('mat_elf_glass', 'glass_clear', { color: '#9FD8F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false });
    const matGem = makeMat('mat_elf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matGuildCrest = makeCanvasDecal('mat_merchant_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.under, primaryColor: pal.metal, accentColor: gemHex, transparentBg: false
        });
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.74);
        ctx2d.moveTo(w * 0.28, h * 0.38);
        ctx2d.lineTo(w * 0.72, h * 0.38);
        ctx2d.stroke();
        ctx2d.fillStyle = gemHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.38, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.30 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_velvet;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_elf_skin) matByName.mat_elf_skin.color.set(p.skin);
        if (matByName.mat_elf_blush) matByName.mat_elf_blush.color.set(p.blush);
        if (matByName.mat_elf_under) matByName.mat_elf_under.color.set(p.under);
        if (matByName.mat_elf_tunic) matByName.mat_elf_tunic.color.set(p.tunic);
        if (matByName.mat_elf_silk) matByName.mat_elf_silk.color.set(p.silk);
        if (matByName.mat_elf_leather) matByName.mat_elf_leather.color.set(p.leather);
        if (matByName.mat_elf_wood) matByName.mat_elf_wood.color.set(p.wood);
        if (matByName.mat_elf_metal) matByName.mat_elf_metal.color.set(p.metal);
        if (matByName.mat_elf_hair) matByName.mat_elf_hair.color.set(p.hair);
        if (matByName.mat_elf_gem) {
            matByName.mat_elf_gem.color.set(g);
            setDayEmissive(matByName.mat_elf_gem, g, 0.28);
            setNightEmissive(matByName.mat_elf_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.80, hipFlare: 1.06
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUnder);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.018 * S, 0.008 * S, 2, 2.2);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.56, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -0.82, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.020 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, uVal] of [0.34, 0.64].entries()) {
        const vY = L.torsoH * (0.82 - uVal * 0.58);
        const vAng = 0.44 - uVal * 1.12;
        const vPos = torsoSpec.evalOuterSurfaceAt(vY, vAng, 0.022 * S);
        const rVial = 0.014 * S;
        const vialGeo = makeLatheProfile([
            [0, -0.026 * S], [rVial * 0.85, -0.024 * S], [rVial, -0.008 * S],
            [rVial * 0.92, 0.012 * S], [rVial * 0.52, 0.020 * S], [0, 0.022 * S]
        ], 10);
        const vialMesh = makeMesh(`bandolier_vial_${idx + 1}`, vialGeo, matGlass, false);
        vialMesh.position.set(vPos[0], vPos[1], vPos[2]);
        vialMesh.rotation.set(0.10, vAng, -0.35);
        trunk.torsoPivot.add(vialMesh);
        vialGeo.dispose();

        const coreGeo = new THREE.SphereGeometry(rVial * 0.66, 8, 8);
        const coreMesh = makeMesh(`bandolier_elixir_${idx + 1}`, coreGeo, matGem, false);
        coreMesh.position.set(0, -0.006 * S, 0);
        vialMesh.add(coreMesh);
        coreGeo.dispose();

        const corkGeo = new THREE.CylinderGeometry(rVial * 0.46, rVial * 0.40, 0.014 * S, 8);
        const corkMesh = makeMesh(`bandolier_cork_${idx + 1}`, corkGeo, matMetal);
        corkMesh.position.set(0, 0.024 * S, 0);
        vialMesh.add(corkMesh);
        corkGeo.dispose();
    }

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, -0.36, 0.012 * S);
    const broochGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.016 * S, 0.014 * S, 2, 2.2);
    const broochMesh = makeMesh('guild_brooch_base', broochGeo, matMetal);
    broochMesh.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    broochMesh.rotation.set(0, -0.32, 0);
    trunk.upperTorsoHost.add(broochMesh);
    broochGeo.dispose();
    mountSurfaceDecal('guild_crest_decal', broochMesh, matGuildCrest, [0.054 * S, 0.054 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.020 * S);
    const pouchGeo = makeLatheProfile([
        [0, -0.052 * S], [0.044 * S, -0.044 * S], [0.052 * S, -0.012 * S],
        [0.032 * S, 0.022 * S], [0.040 * S, 0.036 * S], [0, 0.040 * S]
    ], 12);
    const pouchMesh = markNamedPart(makeMesh('hip_coin_pouch_l', pouchGeo, matSilk));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.025 * S, pouchPos[2]);
    pouchMesh.rotation.set(0.10, 0, 0.22);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchTieGeo = new THREE.TorusGeometry(0.032 * S, 0.007 * S, 6, 12);
    const pouchTie = makeMesh('pouch_drawstring_l', pouchTieGeo, matMetal);
    pouchTie.rotation.x = Math.PI * 0.5;
    pouchTie.position.set(0, 0.020 * S, 0);
    pouchMesh.add(pouchTie);
    pouchTieGeo.dispose();

    const scrollPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.42, 0.018 * S);
    const rScroll = 0.024 * S;
    const scrollGeo = new THREE.CylinderGeometry(rScroll, rScroll, 0.13 * S, 10);
    const scrollCase = markNamedPart(makeMesh('hip_scroll_case_r', scrollGeo, matLeather));
    scrollCase.position.set(scrollPos[0], scrollPos[1] - 0.012 * S, scrollPos[2]);
    scrollCase.rotation.set(0.32, 0, -0.22);
    trunk.torsoPivot.add(scrollCase);
    scrollGeo.dispose();

    for (const [idx, capY] of [-0.062 * S, 0.062 * S].entries()) {
        const capGeo = new THREE.CylinderGeometry(rScroll * 1.18, rScroll * 1.18, 0.018 * S, 10);
        const capMesh = makeMesh(`scroll_cap_${idx === 0 ? 'bot' : 'top'}_r`, capGeo, matMetal);
        capMesh.position.set(0, capY, 0);
        scrollCase.add(capMesh);
        capGeo.dispose();
    }

    const robePivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 32], z: [-16, 16] }
    });
    const tailGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.34 * S, 0.016 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.86, bottomWidthRatio: 1.24,
        curveZ: -0.045 * S, wrapCurvX: 1.35, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coatTailRig = bindAutoSkinByAxis('coat_tail_back', tailGeo, matTunic, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robePivot
    });
    tailGeo.dispose();
    for (const [bIdx, bNode] of coatTailRig.bones.entries()) {
        registerJoint(bNode, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-14 - bIdx * 6, 36 + bIdx * 8], z: [-16, 16] }
        });
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rCollar = 0.070 * S;
    const collarGeo = makeLatheProfile([
        [0, 0], [rCollar * 0.96, 0.004 * S], [rCollar * 1.18, 0.032 * S],
        [rCollar * 1.28, 0.062 * S], [rCollar * 0.90, 0.066 * S], [0, 0.054 * S]
    ], 14);
    const collarMesh = markNamedPart(makeMesh('merchant_collar', collarGeo, matTunic));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), -0.006 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.eye, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.024 * L.headH, 8, 6);
        blushGeo.scale(1.5, 0.72, 0.35);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, -3, -0.014 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [
            earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]
        ], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-14, 14], z: [-18, 18] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.048 * S, 0.016 * S, -0.018 * S],
            [sgn * 0.102 * S, 0.042 * S, -0.044 * S],
            [sgn * 0.132 * S, 0.056 * S, -0.056 * S]
        ], [0.024 * S, 0.020 * S, 0.011 * S, 0.003 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.78, normalHint: [0, 1, 0]
        });
        earPivot.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 10);
            const cuffMesh = makeMesh('ear_cuff_l', cuffGeo, matMetal);
            cuffMesh.position.set(0.068 * S, 0.026 * S, -0.028 * S);
            cuffMesh.rotation.set(0.25, 0.40, 0.95);
            earPivot.add(cuffMesh);
            cuffGeo.dispose();

            const dropGeo = new THREE.OctahedronGeometry(0.011 * S, 0);
            const dropMesh = makeMesh('ear_drop_gem_l', dropGeo, matGem, false);
            dropMesh.position.set(0.070 * S, 0.006 * S, -0.028 * S);
            earPivot.add(dropMesh);
            dropGeo.dispose();
        }
    }

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        underHelmet: headgearStyle === 'merchant_hood', hasAhoge: headgearStyle !== 'merchant_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'merchant_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 60, browOverhang: 0.05 * S, tailLength: 0.18 * S, foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('merchant_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 52, 0.052 * S);
        const hoodGemGeo = new THREE.OctahedronGeometry(0.020 * S, 0);
        const hoodGem = makeMesh('hood_brow_gem', hoodGemGeo, matGem, false);
        hoodGem.position.set(0, L.headH * 0.46 + browPt[1] + 0.012 * S, browPt[2] + 0.018 * S);
        trunk.headPivot.add(hoodGem);
        hoodGemGeo.dispose();
    } else if (headgearStyle === 'circlet_veil') {
        const circPts = [];
        for (let i = -4; i <= 4; i++) {
            const az = i * 24;
            const el = 34 - Math.abs(i) * 3.5;
            circPts.push(evalVinylHeadPoint(L.headH, az, el, 0.020 * S));
        }
        const circGeo = makeTaperedTube(circPts, 0.010 * S, 16, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        const circMesh = markNamedPart(makeMesh('elven_circlet', circGeo, matMetal));
        circMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(circMesh);
        circGeo.dispose();

        const cFront = evalVinylHeadPoint(L.headH, 0, 36, 0.026 * S);
        const cGemGeo = new THREE.OctahedronGeometry(0.022 * S, 0);
        const cGem = makeMesh('circlet_gem', cGemGeo, matGem, false);
        cGem.position.set(0, L.headH * 0.46 + cFront[1] + 0.008 * S, cFront[2] + 0.006 * S);
        trunk.headPivot.add(cGem);
        cGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.08, yEndFrac: 0.24, clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.010 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, trimGeo, matMetal));
        trimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const tierGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.76, 0.105 * S, 0.018 * S, 2.8 / Math.max(0.05, pW * 0.76), 1.4 / Math.max(0.05, 0.105 * S), { oval: 0.76 }), 0.10);
                const tierMesh = makeMesh(`pauldron_crest_${side}`, tierGeo, matTunic);
                tierMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.34);
                tierMesh.position.set(sgn * (pW * 0.22), 0.044 * S, 0);
                pPivot.add(tierMesh);
                tierGeo.dispose();

                const studGeo = new THREE.OctahedronGeometry(0.015 * S, 0);
                const studMesh = makeMesh(`pauldron_gem_${side}`, studGeo, matGem, false);
                studMesh.position.set(sgn * (pW * 0.38), 0.048 * S, 0.012 * S);
                pPivot.add(studMesh);
                studGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnder, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matUnder, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    const backZ = -(torsoSpec.evalOuterAtY(L.torsoH * 0.56, 0).rz + 0.012 * S);
    if (pauldronsTier >= 2) {
        const packBaseY = trunk.toUpperTorsoY(L.torsoH * 0.42);
        const chestGeo = makeVaultedChestBox(L.packW, L.packW * 1.04, L.packH, L.packD, L.packD * 1.04, 0.036 * S);
        const packChest = markNamedPart(makeMesh('merchant_pack_chest', chestGeo, matWood));
        packChest.position.set(0, packBaseY, backZ - L.packD * 0.42);
        trunk.upperTorsoHost.add(packChest);
        chestGeo.dispose();

        for (const [idx, bandX] of [-L.packW * 0.32, L.packW * 0.32].entries()) {
            const bandGeo = makeRoundedBox(0.022 * S, L.packH + 0.044 * S, L.packD + 0.016 * S, 0.006 * S, 2, 2.2);
            const bandMesh = makeMesh(`pack_brass_band_${idx === 0 ? 'r' : 'l'}`, bandGeo, matMetal);
            bandMesh.position.set(bandX, 0.012 * S, 0);
            packChest.add(bandMesh);
            bandGeo.dispose();
        }

        const lockGeo = makeRoundedBox(0.042 * S, 0.046 * S, 0.020 * S, 0.008 * S, 2, 2.2);
        const lockMesh = makeMesh('pack_lock_clasp', lockGeo, matMetal);
        lockMesh.position.set(0, 0.020 * S, -(L.packD * 0.5 + 0.008 * S));
        packChest.add(lockMesh);
        lockGeo.dispose();

        const silkGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, L.packW * 1.18, 12);
        silkGeo.rotateZ(Math.PI * 0.5);
        const silkRoll = markNamedPart(makeMesh('pack_silk_bundle', silkGeo, matSilk));
        silkRoll.position.set(0, L.packH * 0.5 + 0.056 * S, 0.006 * S);
        packChest.add(silkRoll);
        silkGeo.dispose();

        for (const [idx, strapX] of [-L.packW * 0.32, L.packW * 0.32].entries()) {
            const cinchGeo = new THREE.TorusGeometry(0.046 * S, 0.007 * S, 6, 12);
            cinchGeo.rotateY(Math.PI * 0.5);
            const cinchMesh = makeMesh(`pack_silk_strap_${idx === 0 ? 'r' : 'l'}`, cinchGeo, matLeather);
            cinchMesh.position.set(strapX, 0, 0);
            silkRoll.add(cinchMesh);
            cinchGeo.dispose();
        }

        const sideScrollGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.22 * S, 10);
        const sideScroll = makeMesh('pack_parchment_roll', sideScrollGeo, matParchment);
        sideScroll.position.set(L.packW * 0.5 + 0.016 * S, 0.020 * S, 0);
        sideScroll.rotation.set(0.12, 0, -0.10);
        packChest.add(sideScroll);
        sideScrollGeo.dispose();

        if (pauldronsTier >= 3) {
            const hookGeo = makeTaperedTube([
                [-L.packW * 0.42, L.packH * 0.42, -0.01 * S],
                [-L.packW * 0.62, L.packH * 0.62, -0.04 * S],
                [-L.packW * 0.72, L.packH * 0.52, -0.06 * S]
            ], 0.009 * S, 10, 6);
            packChest.add(makeMesh('pack_lantern_hook', hookGeo, matMetal));
            hookGeo.dispose();

            const rLantern = 0.036 * S;
            const lanternCoreGeo = makeLatheProfile([
                [0, -0.042 * S], [rLantern * 0.76, -0.036 * S], [rLantern, 0],
                [rLantern * 0.76, 0.036 * S], [0, 0.044 * S]
            ], 8);
            const lanternCore = markNamedPart(makeMesh('trade_lantern_core', lanternCoreGeo, matGem, false));
            lanternCore.position.set(-L.packW * 0.72, L.packH * 0.52 - 0.056 * S, -0.06 * S);
            packChest.add(lanternCore);
            lanternCoreGeo.dispose();

            const lanternCapGeo = makeLatheProfile([
                [0, 0.032 * S], [rLantern * 1.15, 0.036 * S], [rLantern * 0.55, 0.062 * S], [0, 0.068 * S]
            ], 8);
            const lanternCap = makeMesh('trade_lantern_cap', lanternCapGeo, matMetal);
            lanternCore.add(lanternCap);
            lanternCapGeo.dispose();
        }
    } else {
        const satchelGeo = makeRoundedBox(0.18 * S, 0.14 * S, 0.075 * S, 0.024 * S, 2, 2.3);
        const satchelMesh = markNamedPart(makeMesh('back_broker_satchel', satchelGeo, matLeather));
        satchelMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.48), backZ - 0.022 * S);
        trunk.upperTorsoHost.add(satchelMesh);
        satchelGeo.dispose();

        const claspGeo = makeRoundedBox(0.038 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.2);
        const claspMesh = makeMesh('back_satchel_clasp', claspGeo, matMetal);
        claspMesh.position.set(0, 0.006 * S, -0.038 * S);
        satchelMesh.add(claspMesh);
        claspGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.04 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-L.torsoW * 0.54, 0.04 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'tool']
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