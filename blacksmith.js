// Asset: blacksmith | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Forge Master Blacksmith (dwarf_veteran) with leather apron, braided beard, asymmetric tool harness & forged pauldrons.
// Rig: biped_humanoid (11-joint baseline + standard_15 ready + pauldron_l/r_pivot, apron_1..2_bone, braid_1..2_bone).

export const meta = {
    id: 'blacksmith',
    name: 'Forge Master Blacksmith',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'npc_artisan', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'blacksmith', 'dwarf_veteran', 'medieval', 'forge', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ember_forge', options: ['ember_forge', 'iron_guild', 'royal_armorer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'bandana_goggles', options: ['none', 'bandana_goggles', 'forge_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ember Forge Master', values: { colorway: 'ember_forge', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'bandana_goggles', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Smith', values: { colorway: 'ember_forge', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Iron Guild Titan', values: { colorway: 'iron_guild', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'forge_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Cinder Night Smith', values: { colorway: 'iron_guild', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'forge_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Armorer', values: { colorway: 'royal_armorer', accentColor: '#FF5A2C', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'bandana_goggles', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['blacksmith_forge_hammer', 'heavy_iron_anvil', 'medieval_smithy_workshop', 'molten_ingot_tongs'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ember_forge', 'iron_guild', 'royal_armorer'], 'ember_forge');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['none', 'bandana_goggles', 'forge_helm'], 'bandana_goggles');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ember_forge: {
            shirt: '#D8C7AE', apron: '#5E3820', pants: '#3B342E', glove: '#3E271A',
            iron: '#3D444E', brass: '#D4A24C', bandana: '#A83232', skin: '#EBB896',
            hair: '#3A261B', ember: '#FF9E2C', eye: '#7A4B2A'
        },
        iron_guild: {
            shirt: '#B5BCC4', apron: '#3B322C', pants: '#292E36', glove: '#2B2522',
            iron: '#4E5866', brass: '#C49A45', bandana: '#2F557A', skin: '#E6B392',
            hair: '#2E3138', ember: '#FF6B2C', eye: '#4A6E8A'
        },
        royal_armorer: {
            shirt: '#E8DFD0', apron: '#4F2B28', pants: '#2E3545', glove: '#3A231E',
            iron: '#586272', brass: '#E2B44F', bandana: '#2F6FD6', skin: '#F0C0A0',
            hair: '#5A3420', ember: '#FFB838', eye: '#3B7A57'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ember_forge;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.048 * S,
        rNeck: 0.062 * S,
        rEye: 0.064 * 0.42 * S,
        rGoggle: 0.042 * S
    });

    const matSkin = makeMat('mat_smith_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02 });
    const matBlush = makeMat('mat_smith_blush', 'organic_skin', { color: '#E88A7A', roughness: 0.48, metalness: 0.02 });
    const matShirt = makeMat('mat_smith_shirt', 'cloth_accent', { color: pal.shirt, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matApron = makeMat('mat_smith_apron', 'primary_surface', { color: pal.apron, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matPants = makeMat('mat_smith_pants', 'secondary_trim', { color: pal.pants, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlove = makeMat('mat_smith_glove', 'secondary_trim', { color: pal.glove, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBandana = makeMat('mat_smith_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_smith_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.20 });
    const matBrass = makeMat('mat_smith_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_smith_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_smith_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.58, depthWrite: false });
    const matEmber = makeMat('mat_smith_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.30,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGuildDecal = makeCanvasDecal('mat_smith_guild_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2420';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.44);
        ctx.lineTo(w * 0.76, h * 0.44);
        ctx.lineTo(w * 0.64, h * 0.58);
        ctx.lineTo(w * 0.68, h * 0.70);
        ctx.lineTo(w * 0.32, h * 0.70);
        ctx.lineTo(w * 0.36, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF0CC';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('FORGE', w * 0.5, h * 0.34, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    const matScarDecal = makeCanvasDecal('mat_smith_scar_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#B86A58';
        ctx.lineWidth = w * 0.11;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.16);
        ctx.lineTo(w * 0.72, h * 0.84);
        ctx.stroke();
        ctx.strokeStyle = '#D99482';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.16);
        ctx.lineTo(w * 0.72, h * 0.84);
        ctx.stroke();
    }, { size: 128, roughness: 0.52, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ember_forge;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_smith_shirt) matByName.mat_smith_shirt.color.set(p.shirt);
        if (matByName.mat_smith_apron) matByName.mat_smith_apron.color.set(p.apron);
        if (matByName.mat_smith_pants) matByName.mat_smith_pants.color.set(p.pants);
        if (matByName.mat_smith_glove) matByName.mat_smith_glove.color.set(p.glove);
        if (matByName.mat_smith_bandana) matByName.mat_smith_bandana.color.set(p.bandana);
        if (matByName.mat_smith_iron) matByName.mat_smith_iron.color.set(p.iron);
        if (matByName.mat_smith_brass) matByName.mat_smith_brass.color.set(p.brass);
        if (matByName.mat_smith_hair) matByName.mat_smith_hair.color.set(p.hair);
        if (matByName.mat_smith_ember) {
            matByName.mat_smith_ember.color.set(eHex);
            setDayEmissive(matByName.mat_smith_ember, eHex, 0.30);
            setNightEmissive(matByName.mat_smith_ember, eHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.08
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const apronBibGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.88, {
        clearance: 0.015 * S,
        thickness: 0.018 * S,
        hemFlare: 0.022 * S
    });
    const apronBib = markNamedPart(makeMesh('char_apron_bib', apronBibGeo, matApron));
    trunk.torsoPivot.add(apronBib);
    apronBibGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true,
        thickness: 0.018 * S
    });
    const beltMesh = markNamedPart(makeMesh('char_belt', beltGeo, matGlove));
    trunk.torsoPivot.add(beltMesh);
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.026 * S, 0.010 * S, 2, 2.5), 0.14);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const emberStudGeo = makeRoundedBox(0.034 * S, 0.028 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const emberStud = makeMesh('belt_ember_gem', emberStudGeo, matEmber, false);
    emberStud.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(emberStud);
    emberStudGeo.dispose();

    const apronPivot = makeBonePivot('apron_pivot', trunk.hipsPivot, [0, 0.05 * S, pelvisD * 0.5 + 0.022 * S], {
        role: 'apron_skirt',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-28, 12], z: [-12, 12] }
    });
    const apronSkirtGeo = makeSubdividedSheet(pelvisW * 0.78, 0.25 * S, 0.014 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.12,
        curveZ: 0.024 * S, wrapCurvX: 1.15, centered: false
    });
    const apronSkirtRig = bindAutoSkinByAxis('apron_skirt_front', apronSkirtGeo, matApron, {
        boneCount: 2, bonePrefix: 'apron', axis: 'y', invert: true, pinRoot: true, parent: apronPivot
    });
    apronSkirtRig.mesh.receiveShadow = false;
    apronSkirtGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.52, L.torsoH * 0.94, 0.02 * S],
        [-torsoSpec.evalOuterAtY(0.11 * S).rx * 0.86, 0.11 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandolierGeo, matGlove)));
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.34, 0.022 * S);
    const bandolierBuckleGeo = makeRoundedBox(0.046 * S, 0.038 * S, 0.020 * S, 0.008 * S, 2, 2.4);
    const bandolierBuckle = makeMesh('bandolier_buckle', bandolierBuckleGeo, matBrass);
    bandolierBuckle.position.set(claspPos[0], claspPos[1], claspPos[2]);
    bandolierBuckle.rotation.set(0, 0.34, -0.58);
    trunk.torsoPivot.add(bandolierBuckle);
    bandolierBuckleGeo.dispose();

    const pouchPosL = [pelvisW * 0.5 + 0.022 * S, 0.04 * S, 0.02 * S];
    const pouchGeo = makeRoundedBox(0.068 * S, 0.105 * S, 0.095 * S, 0.018 * S, 2, 2.4);
    const pouchL = markNamedPart(makeMesh('belt_tongs_pouch_l', pouchGeo, matGlove));
    pouchL.position.set(pouchPosL[0], pouchPosL[1], pouchPosL[2]);
    trunk.hipsPivot.add(pouchL);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.076 * S, 0.044 * S, 0.102 * S, 0.012 * S, 2, 2.4);
    const pouchFlap = makeMesh('belt_pouch_flap_l', pouchFlapGeo, matApron);
    pouchFlap.position.set(pouchPosL[0] + 0.006 * S, pouchPosL[1] + 0.036 * S, pouchPosL[2]);
    trunk.hipsPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('belt_pouch_clasp_l', pouchClaspGeo, matBrass);
    pouchClasp.position.set(pouchPosL[0] + 0.042 * S, pouchPosL[1] + 0.018 * S, pouchPosL[2]);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 16);
    const hammerLoopR = makeMesh('belt_hammer_loop_r', loopGeo, matIron);
    hammerLoopR.position.set(-(pelvisW * 0.5 + 0.018 * S), 0.045 * S, 0.01 * S);
    hammerLoopR.rotation.set(0, Math.PI * 0.5, 0);
    trunk.hipsPivot.add(hammerLoopR);
    loopGeo.dispose();

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.36, 0.012 * S);
    const backPackZ = -(backSlice.rz + 0.024 * S);
    const backPackY = trunk.toUpperTorsoY(L.torsoH * 0.36);
    const backHarnessGeo = makeRoundedBox(0.22 * S, 0.15 * S, 0.056 * S, 0.016 * S, 2, 2.4);
    const backHarness = markNamedPart(makeMesh('back_forge_harness', backHarnessGeo, matGlove));
    backHarness.position.set(0, backPackY, backPackZ);
    trunk.upperTorsoHost.add(backHarness);
    backHarnessGeo.dispose();

    for (const [idx, yOff] of [-0.032 * S, 0.032 * S].entries()) {
        const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.042 * S, 0.044 * S, 0.008 * S, 2, 2.5, 0.86), 0.12);
        const ingot = makeMesh(`back_ingot_bar_${idx + 1}`, ingotGeo, idx === 0 ? matIron : matBrass);
        ingot.position.set(0, backPackY + yOff, backPackZ - 0.030 * S);
        trunk.upperTorsoHost.add(ingot);
        ingotGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cinchGeo = makeRoundedBox(0.024 * S, 0.158 * S, 0.068 * S, 0.006 * S, 2, 2.4);
        const cinch = makeMesh(`back_cinch_${side}`, cinchGeo, matApron);
        cinch.position.set(sgn * 0.064 * S, backPackY, backPackZ - 0.022 * S);
        trunk.upperTorsoHost.add(cinch);
        cinchGeo.dispose();
    }

    const sealGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.008 * S], [0.042 * S, 0.016 * S], [0, 0.016 * S]
    ], 18);
    const backForgeSeal = makeMesh('back_forge_seal', sealGeo, matBrass);
    backForgeSeal.rotation.set(-Math.PI * 0.5, 0, 0);
    backForgeSeal.position.set(0, backPackY, backPackZ - 0.056 * S);
    trunk.upperTorsoHost.add(backForgeSeal);
    sealGeo.dispose();

    mountSurfaceDecal('back_guild_crest_decal', backForgeSeal, matGuildDecal, [0.072 * S, 0.072 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: false
    });

    const collarGeo = makeLatheProfile([
        [L.rNeck * 0.96, 0], [L.rNeck * 1.38, 0.008 * S], [L.rNeck * 1.44, 0.034 * S],
        [L.rNeck * 1.24, 0.052 * S], [L.rNeck * 0.96, 0.042 * S], [L.rNeck * 0.96, 0]
    ], 18);
    const shirtCollar = makeMesh('shirt_collar', collarGeo, matShirt);
    shirtCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0);
    trunk.upperTorsoHost.add(shirtCollar);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck * 0.94, L.rNeck * 1.04, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: L.rEye, irisColor: pal.eye, pupilShape: 'round',
            highlightStyle: 'single', showLash: false, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.036 * S, 0.020 * S, 0.010 * S, 0.008 * S, 2, 2.5);
        const blushMesh = makeMesh(`blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -15, normalOffset: -0.002 * S
        });
        blushGeo.dispose();

        const browP0 = evalVinylHeadPoint(L.headH, sgn * 10, 12, 0.008 * S);
        const browP1 = evalVinylHeadPoint(L.headH, sgn * 26, 15, 0.010 * S);
        const browP2 = evalVinylHeadPoint(L.headH, sgn * 38, 10, 0.007 * S);
        const browGeo = makeTaperedTube([browP0, browP1, browP2], [0.013 * S, 0.015 * S, 0.009 * S], 8, 8, { profile: 'd_trim' });
        const browMesh = makeMesh(`brow_${side}`, browGeo, matHair);
        browMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    mountSurfaceDecal('cheek_scar_decal', headMesh, matScarDecal, [0.044 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [-0.072 * S, -0.018 * S], conformToSurface: 'auto'
    });

    const chinPt = evalVinylHeadPoint(L.headH, 0, -48, 0.018 * S);
    const beardGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.12 * S, 0.048 * S, 2, 2.3, 0.72);
    const beardMain = markNamedPart(makeMesh('beard_main', beardGeo, matHair));
    beardMain.position.set(0, L.headH * 0.46 + chinPt[1] - 0.045 * S, chinPt[2] + 0.012 * S);
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    const mustacheMeshes = [];
    for (const sgn of [-1, 1]) {
        const m0 = evalVinylHeadPoint(L.headH, sgn * 4, -22, 0.012 * S);
        const m1 = evalVinylHeadPoint(L.headH, sgn * 22, -24, 0.022 * S);
        const m2 = evalVinylHeadPoint(L.headH, sgn * 42, -32, 0.016 * S);
        const mGeo = makeTaperedTube([m0, m1, m2], [0.022 * S, 0.024 * S, 0.012 * S], 10, 8, { profile: 'round' });
        const mMesh = makeMesh(`mustache_${sgn > 0 ? 'l' : 'r'}`, mGeo, matHair);
        mMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mMesh);
        mGeo.dispose();
        mustacheMeshes.push({ mesh: mMesh, partRole: 'beard' });
    }

    const braidPivot = makeBonePivot('braid_pivot', trunk.headPivot, [0, L.headH * 0.46 + chinPt[1] - 0.105 * S, chinPt[2] + 0.036 * S], {
        role: 'beard_braid',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-25, 25], z: [-22, 22] }
    });
    const braidRig = makeSkinnedTube('beard_braid', [
        [0, 0, 0], [0, -0.055 * S, 0.010 * S], [0, -0.115 * S, 0.004 * S], [0, -0.165 * S, -0.008 * S]
    ], [0.038 * S, 0.032 * S, 0.024 * S, 0.010 * S], matHair, {
        boneCount: 2, bonePrefix: 'braid', parent: braidPivot, pinRoot: true, tubularSeg: 12, radialSeg: 10
    });
    const braidClaspGeo = makeLatheProfile([
        [0.024 * S, -0.016 * S], [0.033 * S, -0.014 * S], [0.035 * S, 0],
        [0.033 * S, 0.014 * S], [0.024 * S, 0.016 * S], [0.024 * S, -0.016 * S]
    ], 14);
    const braidClasp = makeMesh('beard_braid_clasp', braidClaspGeo, matBrass);
    braidClasp.position.set(0, -0.018 * S, 0);
    braidRig.tipBone.add(braidClasp);
    braidClaspGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle,
        extraFeatureMeshes: [{ mesh: beardMain, partRole: 'beard' }, ...mustacheMeshes]
    });

    const hair = buildStylizedHairstyle(L.headH, headgearStyle === 'forge_helm' ? 'short_crop' : 'spiky_hero', matHair, {
        hasAhoge: false,
        underHelmet: headgearStyle === 'forge_helm'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'bandana_goggles') {
        const bandPts = [];
        for (let i = 0; i <= 20; i++) {
            const az = (i / 20) * 360 - 180;
            bandPts.push(evalVinylHeadPoint(L.headH, az, 26, 0.016 * S));
        }
        const bandGeo = makeTaperedTube(bandPts, 0.022 * S, 24, 8, { profile: 'strap', aspect: 1.4, closed: true });
        const bandanaMesh = markNamedPart(makeMesh('smith_bandana', bandGeo, matBandana));
        bandanaMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bandanaMesh);
        bandGeo.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, 165, 22, 0.024 * S);
        const knotGeo = makeRoundedBox(0.048 * S, 0.042 * S, 0.040 * S, 0.014 * S, 2, 2.4);
        const knotMesh = makeMesh('bandana_knot', knotGeo, matBandana);
        knotMesh.position.set(knotPt[0], L.headH * 0.46 + knotPt[1], knotPt[2]);
        trunk.headPivot.add(knotMesh);
        knotGeo.dispose();

        for (const sgn of [-1, 1]) {
            const gPt = evalVinylHeadPoint(L.headH, sgn * 22, 29, 0.030 * S);
            const frameGeo = makeLatheProfile([
                [L.rGoggle * 0.72, 0], [L.rGoggle, 0], [L.rGoggle * 1.05, 0.014 * S],
                [L.rGoggle, 0.034 * S], [L.rGoggle * 0.72, 0.034 * S], [L.rGoggle * 0.72, 0]
            ], 18);
            const gFrame = markNamedPart(makeMesh(`goggle_frame_${sgn > 0 ? 'l' : 'r'}`, frameGeo, matBrass));
            gFrame.position.set(gPt[0], L.headH * 0.46 + gPt[1], gPt[2]);
            gFrame.rotation.set(Math.PI * 0.5 - 0.38, sgn * 0.34, 0);
            trunk.headPivot.add(gFrame);
            frameGeo.dispose();

            const lensGeo = makeLatheProfile([
                [0, 0.010 * S], [L.rGoggle * 0.76, 0.010 * S], [L.rGoggle * 0.76, 0.024 * S], [0, 0.028 * S]
            ], 16);
            const gLens = makeMesh(`goggle_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlass, false);
            gFrame.add(gLens);
            lensGeo.dispose();
        }
        const bridgePt = evalVinylHeadPoint(L.headH, 0, 29, 0.036 * S);
        const bridgeGeo = makeRoundedBox(0.052 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const bridgeMesh = makeMesh('goggle_bridge', bridgeGeo, matGlove);
        bridgeMesh.position.set(bridgePt[0], L.headH * 0.46 + bridgePt[1], bridgePt[2]);
        trunk.headPivot.add(bridgeMesh);
        bridgeGeo.dispose();
    } else if (headgearStyle === 'forge_helm') {
        const helmCfg = {
            style: 'dome_helm',
            expand: 0.024 * S,
            crownExpand: 0.032 * S,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: 58,
            faceTopElevDeg: 22,
            crownRidge: 0.024 * S,
            brimWidth: 0.026 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('smith_forge_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', visorThick: 0.010 * S });
        const visorMesh = makeMesh('smith_helm_visor', visorGeo, matGlass, false);
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 52, 0.044 * S);
        const crestGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.024 * S, 0.008 * S, 2, 2.4);
        const crestMesh = makeMesh('helm_ember_crest', crestGeo, matEmber, false);
        crestMesh.position.set(crestPt[0], L.headH * 0.46 + crestPt[1], crestPt[2]);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.068 * S,
            rJoint: 0.056 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.62,
            clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.014 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_roll_${side}`, sleeveGeo, matShirt));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88,
            clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matGlove)));
        bracerGeo.dispose();

        const bracerTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.36,
            clearance: 0.022 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, bracerTrimGeo, matBrass));
        bracerTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matGlove, {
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
                [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.040 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.10);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rivetGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.008 * S, 2, 2.5);
            const rivetMesh = makeMesh(`pauldron_rivet_${side}`, rivetGeo, matBrass);
            rivetMesh.position.set(sgn * (pW * 0.38), 0.044 * S, 0.038 * S);
            pPivot.add(rivetMesh);
            rivetGeo.dispose();

            if (pauldronsTier >= 3) {
                const lameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, pH * 0.62, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.2 / Math.max(0.05, pH), { oval: 0.70 }), 0.12);
                const lameMesh = makeMesh(`pauldron_lame_${side}`, lameGeo, matBrass);
                lameMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                lameMesh.position.set(sgn * (pW * 0.52), -0.024 * S, 0);
                pPivot.add(lameMesh);
                lameGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.074 * S,
            rJoint: 0.062 * S,
            rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.078 * S, 0.018 * S, 6.5, 4.5, { oval: 0.78 }), 0.12);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneeGuard.position.set(0, -0.015 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matGlove, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.68), -(L.torsoD * 0.54)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.060 * S, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-(pelvisW * 0.5 + 0.045 * S), 0.045 * S, 0.01 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['tool', 'weapon_melee']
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