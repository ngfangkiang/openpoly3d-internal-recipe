// Asset: elf_merchant | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi elven guild merchant with articulated ears, trade satchel, headgear, and optional travel pack.

export const meta = {
    id: 'elf_merchant',
    name: 'Elf Merchant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'npc_vendor'],
    sceneTags: ['character', 'elf', 'merchant', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_guild', options: ['emerald_guild', 'crimson_caravan', 'moonlit_silk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.14, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'feathered_beret', options: ['feathered_beret', 'circlet', 'hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Guild', values: { colorway: 'emerald_guild', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'feathered_beret', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Peddler', values: { colorway: 'emerald_guild', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'circlet', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Caravan Guildmaster', values: { colorway: 'crimson_caravan', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'feathered_beret', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Smuggler', values: { colorway: 'moonlit_silk', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hooded Envoy', values: { colorway: 'crimson_caravan', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_market_stall', 'merchant_coin_scale', 'gilded_trade_chest', 'elven_lantern_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeFeatherGeo, makeVinylHead, evalVinylHeadPoint, makeHoodShell, bakeConvexEdgeHighlight,
        makeOffsetGroup, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_guild', 'crimson_caravan', 'moonlit_silk'], 'emerald_guild');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.14, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['feathered_beret', 'circlet', 'hood'], 'feathered_beret');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        emerald_guild: {
            tunic: '#2E6F4E', accentCloth: '#C93B4B', linen: '#F5EBD6', leather: '#6B4226',
            darkLeather: '#3F2618', metal: '#D4A24C', skin: '#F6CEB2', hair: '#E3C98F',
            wood: '#8C5B32', gem: '#38D996', lantern: '#FFAE38'
        },
        crimson_caravan: {
            tunic: '#9B2D3C', accentCloth: '#2E6F4E', linen: '#FAF0DC', leather: '#5A3620',
            darkLeather: '#352014', metal: '#E0B24C', skin: '#F4C6A8', hair: '#4A3123',
            wood: '#7E4E28', gem: '#FF9E2C', lantern: '#FFB84D'
        },
        moonlit_silk: {
            tunic: '#2D3C63', accentCloth: '#7C4DA8', linen: '#E7ECF6', leather: '#3B3448',
            darkLeather: '#231F2C', metal: '#B8C4D0', skin: '#EED0BE', hair: '#D2DAE8',
            wood: '#564B62', gem: '#00E5FF', lantern: '#48E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.emerald_guild;
    const gemHex = resolveHex(accentColor, pal.gem);
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.452 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        earLen: 0.135 * S,
        packW: 0.25 * S,
        packH: 0.28 * S,
        packD: 0.135 * S
    });

    const matSkin = makeMat('mat_elf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_elf_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matTunic = makeMat('mat_elf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matAccentCloth = makeMat('mat_elf_accent_cloth', 'cloth_accent', { color: pal.accentCloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLinen = makeMat('mat_elf_linen', 'primary_surface', { color: pal.linen, roughness: 0.82, metalness: 0.02, microKind: 'cloth' });
    const matLeather = makeMat('mat_elf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matDarkLeather = makeMat('mat_elf_dark_leather', 'secondary_trim', { color: pal.darkLeather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_elf_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matMetal = makeMat('mat_elf_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_elf_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.74 });
    const matGlass = makeMat('mat_elf_glass', 'glass_clear', { color: '#B7E7FA', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false });
    const matGem = makeMat('mat_elf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_elf_lantern_glow', 'emissive_core', {
        color: lanternHex, roughness: 0.14, metalness: 0.08,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalEmblemMat = makeCanvasDecal('decal_elf_guild_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.darkLeather, primaryColor: pal.metal, accentColor: gemHex, transparentBg: true
        });
    }, { size: 256, roughness: 0.36, metalness: 0.42, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_guild;
        const g = rHex(applied.accentColor, p.gem);
        const lHex = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_elf_tunic) matByName.mat_elf_tunic.color.set(p.tunic);
        if (matByName.mat_elf_accent_cloth) matByName.mat_elf_accent_cloth.color.set(p.accentCloth);
        if (matByName.mat_elf_linen) matByName.mat_elf_linen.color.set(p.linen);
        if (matByName.mat_elf_leather) matByName.mat_elf_leather.color.set(p.leather);
        if (matByName.mat_elf_dark_leather) matByName.mat_elf_dark_leather.color.set(p.darkLeather);
        if (matByName.mat_elf_wood) matByName.mat_elf_wood.color.set(p.wood);
        if (matByName.mat_elf_metal) matByName.mat_elf_metal.color.set(p.metal);
        if (matByName.mat_elf_skin) matByName.mat_elf_skin.color.set(p.skin);
        if (matByName.mat_elf_hair) matByName.mat_elf_hair.color.set(p.hair);
        if (matByName.mat_elf_gem) {
            matByName.mat_elf_gem.color.set(g);
            setDayEmissive(matByName.mat_elf_gem, g, 0.22);
            setNightEmissive(matByName.mat_elf_gem, g, 1.35);
        }
        if (matByName.mat_elf_lantern_glow) {
            matByName.mat_elf_lantern_glow.color.set(lHex);
            setDayEmissive(matByName.mat_elf_lantern_glow, lHex, 0.32);
            setNightEmissive(matByName.mat_elf_lantern_glow, lHex, 1.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Torso, Layered Merchant Coat & Waist Sash ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLinen));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_coat', coatGeo, matTunic)));
    coatGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_sash_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.4), 0.12);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = new THREE.OctahedronGeometry(0.015 * S, 0);
    const beltGem = makeMesh('belt_buckle_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    beltGem.scale.set(1.0, 1.25, 0.55);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    // Sculpted standing merchant collar around neck_column
    const collarGeo = makeLatheProfile([
        [0, -0.02 * S], [0.095 * S, -0.02 * S], [0.098 * S, 0.012 * S],
        [0.088 * S, 0.048 * S], [0.072 * S, 0.052 * S], [0.062 * S, 0.012 * S], [0, 0.012 * S]
    ], 18);
    const collarMesh = makeMesh('merchant_collar', collarGeo, matAccentCloth);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.015 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Sculpted rear & side merchant coattails on hipsPivot
    const backTailGeo = makeCurvedPatch(0.24 * S * buildWidth, 0.21 * S, 0.016 * S, 2.4, 0.65, { segX: 8, segY: 6, oval: 0.35 });
    const backTail = makeMesh('coattail_back', backTailGeo, matTunic);
    backTail.position.set(0, -0.065 * S, -(pelvisD * 0.5 + 0.014 * S));
    backTail.rotation.set(0.22, Math.PI, 0);
    trunk.hipsPivot.add(backTail);
    backTailGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flapGeo = makeCurvedPatch(0.11 * S, 0.16 * S, 0.014 * S, 2.8, 0.5, { segX: 6, segY: 5, oval: 0.45 });
        const flap = makeMesh(`coattail_side_${side}`, flapGeo, matTunic);
        flap.position.set(sgn * (pelvisW * 0.48 + 0.012 * S), -0.045 * S, -0.01 * S);
        flap.rotation.set(0.08, sgn * Math.PI * 0.5, -sgn * 0.16);
        trunk.hipsPivot.add(flap);
        flapGeo.dispose();
    }

    // ---- Hero Asymmetry: Diagonal Satchel Strap, Right Trade Satchel & Left Coin Pouch ----
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.58, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.42, 0.012 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('satchel_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    const chestPinPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0.22, 0.016 * S);
    const pinGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.012 * S, 12);
    const chestPin = makeMesh('guild_brooch_pin', pinGeo, matMetal);
    chestPin.position.set(chestPinPos[0], chestPinPos[1], chestPinPos[2]);
    chestPin.rotation.set(Math.PI * 0.5, 0, 0);
    trunk.torsoPivot.add(chestPin);
    pinGeo.dispose();

    // Right hip trade satchel + guild emblem decal
    const satchelAnchor = torsoSpec.evalOuterSurfaceAt(0.075 * S, -Math.PI * 0.5, 0.024 * S);
    const satchelGroup = new THREE.Group();
    satchelGroup.name = 'merchant_satchel_r';
    satchelGroup.position.set(satchelAnchor[0] - 0.015 * S, satchelAnchor[1] - 0.045 * S, satchelAnchor[2]);
    satchelGroup.rotation.set(0.06, -Math.PI * 0.5, 0.14);
    trunk.torsoPivot.add(satchelGroup);

    const satchelBodyGeo = makeRoundedBox(0.135 * S, 0.13 * S, 0.056 * S, 0.014 * S, 2, 2.3);
    const satchelBody = markNamedPart(makeMesh('satchel_body_r', satchelBodyGeo, matLeather));
    satchelGroup.add(satchelBody);
    satchelBodyGeo.dispose();

    const satchelFlapGeo = makeRoundedBox(0.142 * S, 0.068 * S, 0.022 * S, 0.008 * S, 2, 2.2);
    const satchelFlap = makeMesh('satchel_flap_r', satchelFlapGeo, matDarkLeather);
    satchelFlap.position.set(0, 0.032 * S, 0.026 * S);
    satchelGroup.add(satchelFlap);
    satchelFlapGeo.dispose();

    const satchelClaspGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const satchelClasp = makeMesh('satchel_clasp_r', satchelClaspGeo, matMetal);
    satchelClasp.position.set(0, -0.004 * S, 0.036 * S);
    satchelGroup.add(satchelClasp);
    satchelClaspGeo.dispose();

    mountSurfaceDecal('satchel_emblem_decal', satchelFlap, decalEmblemMat, [0.046 * S, 0.046 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: satchelGroup
    });

    // Left hip coin pouch
    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.44, 0.016 * S);
    const pouchGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0.008 * S], [0.044 * S, 0.038 * S],
        [0.022 * S, 0.072 * S], [0.030 * S, 0.092 * S], [0, 0.092 * S]
    ], 14);
    const coinPouch = makeMesh('coin_pouch_l', pouchGeo, matAccentCloth);
    coinPouch.position.set(pouchAnchor[0] + 0.012 * S, pouchAnchor[1] - 0.082 * S, pouchAnchor[2]);
    coinPouch.rotation.z = -0.18;
    trunk.torsoPivot.add(coinPouch);
    pouchGeo.dispose();

    const pouchCordGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 12);
    const pouchCord = makeMesh('coin_pouch_cord', pouchCordGeo, matMetal);
    pouchCord.position.set(pouchAnchor[0] + 0.004 * S, pouchAnchor[1] - 0.014 * S, pouchAnchor[2]);
    pouchCord.rotation.set(Math.PI * 0.5, 0, -0.18);
    trunk.torsoPivot.add(pouchCord);
    pouchCordGeo.dispose();

    // ---- Neck, Head, Pointed Elven Ears, Eyes & Facial Morphs ----
    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        blushMesh.scale.set(1.35, 0.72, 0.35);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'sculpted_cavity'
    });

    // Articulated Pointed Elven Ears + Golden Ear Cuffs
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -6, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-12, 12], z: [-14, 14] }
        });
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [0.06, -sgn * 0.36, sgn * (headgearStyle === 'hood' ? -0.10 : 0.16)]
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * L.earLen * 0.42, 0.014 * S, -0.010 * S],
            [sgn * L.earLen * 0.82, 0.032 * S, -0.022 * S],
            [sgn * L.earLen, 0.044 * S, -0.028 * S]
        ], [0.026 * S, 0.024 * S, 0.015 * S, 0.004 * S], 10, 10, {
            profile: 'blade_lock', aspect: 0.58, widthHint: [0, 1, 0]
        });
        earOff.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(0.019 * S, 0.0045 * S, 8, 12);
        const earCuff = makeMesh(`ear_cuff_${side}`, cuffGeo, matMetal);
        earCuff.position.set(sgn * L.earLen * 0.50, 0.018 * S, -0.012 * S);
        earCuff.rotation.set(0, Math.PI * 0.5, 0);
        earOff.add(earCuff);
        cuffGeo.dispose();
    }

    // ---- Elven Hairstyle & Headgear ----
    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'circlet',
        underHelmet: headgearStyle !== 'circlet',
        hairOcclusion: headgearStyle === 'circlet' ? 'none' : 'flatten_crown'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'feathered_beret') {
        const beretGroup = new THREE.Group();
        beretGroup.name = 'merchant_beret_group';
        beretGroup.position.set(0.018 * S, L.headH * 0.84, -0.008 * S);
        beretGroup.rotation.set(-0.10, 0.08, -0.18);
        trunk.headPivot.add(beretGroup);

        const brimGeo = makeLatheProfile([
            [0, -0.015 * S], [0.215 * S, -0.015 * S], [0.228 * S, 0.008 * S],
            [0.218 * S, 0.036 * S], [0, 0.036 * S]
        ], 20);
        beretGroup.add(makeMesh('beret_band', brimGeo, matDarkLeather));
        brimGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0.020 * S], [0.222 * S, 0.025 * S], [0.268 * S, 0.072 * S],
            [0.238 * S, 0.132 * S], [0.115 * S, 0.165 * S], [0, 0.168 * S]
        ], 22);
        beretGroup.add(markNamedPart(makeMesh('beret_crown', crownGeo, matAccentCloth)));
        crownGeo.dispose();

        const broochGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.014 * S, 12);
        const hatBrooch = makeMesh('beret_brooch', broochGeo, matMetal);
        hatBrooch.position.set(0.205 * S, 0.024 * S, 0.085 * S);
        hatBrooch.rotation.set(Math.PI * 0.5, 0, -0.95);
        beretGroup.add(hatBrooch);
        broochGeo.dispose();

        const plumeGeo = makeFeatherGeo(0.22 * S, 0.056 * S, 0.010 * S, {
            side: 'l', droop: 0.24, curveX: 0.14, style: 'plume_phoenix'
        });
        const hatPlume = markNamedPart(makeMesh('beret_feather_plume', plumeGeo, matLinen));
        hatPlume.position.set(0.198 * S, 0.028 * S, 0.075 * S);
        hatPlume.rotation.set(-0.92, 0.45, -0.35);
        beretGroup.add(hatPlume);
        plumeGeo.dispose();
    } else if (headgearStyle === 'circlet') {
        const circPts = [];
        for (let i = 0; i <= 16; i++) {
            const ang = -Math.PI * 0.72 + (i / 16) * Math.PI * 1.44;
            const pt = evalVinylHeadPoint(L.headH, (ang * 180) / Math.PI, 28, 0.014 * S);
            circPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circGeo = makeTaperedTube(circPts, 0.010 * S, 18, 8, { profile: 'd_trim', aspect: 1.45 });
        trunk.headPivot.add(markNamedPart(makeMesh('elven_circlet_band', circGeo, matMetal)));
        circGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 26, 0.022 * S);
        const gemGeo = new THREE.OctahedronGeometry(0.024 * S, 0);
        const circGem = makeMesh('elven_circlet_gem', gemGeo, matGem, false);
        circGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        circGem.scale.set(0.85, 1.35, 0.55);
        trunk.headPivot.add(circGem);
        gemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const leafPt = evalVinylHeadPoint(L.headH, sgn * 30, 30, 0.018 * S);
            const leafGeo = makeFeatherGeo(0.068 * S, 0.022 * S, 0.006 * S, { side: sgn > 0 ? 'l' : 'r', droop: 0.10 });
            const leaf = makeMesh(`circlet_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matMetal);
            leaf.position.set(leafPt[0], leafPt[1] + L.headH * 0.46, leafPt[2]);
            leaf.rotation.set(-0.35, sgn * 1.1, -sgn * 0.25);
            trunk.headPivot.add(leaf);
            leafGeo.dispose();
        }
    } else {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'nomad_drape', faceOpenHalfWDeg: 58, browOverhang: 0.032 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('merchant_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodPinPos = evalVinylHeadPoint(L.headH, 0, -48, 0.035 * S);
        const hoodPinGeo = new THREE.OctahedronGeometry(0.018 * S, 0);
        const hoodPin = makeMesh('hood_clasp_gem', hoodPinGeo, matGem, false);
        hoodPin.position.set(hoodPinPos[0], hoodPinPos[1] + L.headH * 0.46, hoodPinPos[2]);
        trunk.headPivot.add(hoodPin);
        hoodPinGeo.dispose();
    }

    // ---- Arms, Embroidered Cuffs, Mitten Hands & Tiered Pauldrons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.047 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.35, yEndFrac: 0.94, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.014 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matAccentCloth));
        cuffGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.80, yEndFrac: 0.96, clearance: 0.020 * S, flareTop: 0.010 * S, flareBot: 0.012 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`cuff_gold_trim_${side}`, trimGeo, matMetal));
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
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 38] } : { z: [-38, 10] }
            });
            const pW = 0.115 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.78 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = makeCurvedPatch(pW * 0.86, 0.095 * S, 0.016 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.10 * S), { oval: 0.75 });
                const subMesh = makeMesh(`pauldron_trim_${side}`, subGeo, matAccentCloth);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.54);
                subMesh.position.set(sgn * (pW * 0.56), -0.012 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    // ---- Legs & Merchant Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDarkLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const bootCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.44, clearance: 0.014 * S, flareTop: 0.016 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_cuff_${side}`, bootCuffGeo, matLeather));
        bootCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDarkLeather, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- Back Focal Gear: Travel Rucksack + Lantern (Tier >= 2) or Silk Scarf + Scroll (Tier 1) ----
    if (pauldronsTier >= 2) {
        const packHost = new THREE.Group();
        packHost.name = 'merchant_pack_assembly';
        packHost.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.54), -(L.torsoD * 0.50 + L.packD * 0.44));
        trunk.upperTorsoHost.add(packHost);

        const packBodyGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.026 * S, 2, 2.3);
        const packBody = markNamedPart(makeMesh('merchant_rucksack', packBodyGeo, matLeather));
        packHost.add(packBody);
        packBodyGeo.dispose();

        const frameGeo = makeRoundedBox(L.packW + 0.022 * S, L.packH + 0.024 * S, 0.028 * S, 0.008 * S, 2, 2.4);
        const packFrame = makeMesh('rucksack_wood_frame', frameGeo, matWood);
        packFrame.position.set(0, 0, L.packD * 0.42);
        packHost.add(packFrame);
        frameGeo.dispose();

        const lidGeo = makeRoundedBox(L.packW + 0.014 * S, 0.088 * S, L.packD + 0.014 * S, 0.020 * S, 2, 2.3);
        const packLid = makeMesh('rucksack_flap', lidGeo, matDarkLeather);
        packLid.position.set(0, L.packH * 0.36, -0.006 * S);
        packHost.add(packLid);
        lidGeo.dispose();

        mountSurfaceDecal('rucksack_emblem_decal', packBody, decalEmblemMat, [0.095 * S, 0.095 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.03 * S], parent: packHost
        });

        // Rolled silk carpet on top of pack
        const rRoll = 0.044 * S;
        const rollGeo = makeLatheProfile([
            [0, -L.packW * 0.56], [rRoll, -L.packW * 0.56], [rRoll, L.packW * 0.56], [0, L.packW * 0.56]
        ], 16);
        const silkRoll = markNamedPart(makeMesh('pack_silk_carpet_roll', rollGeo, matAccentCloth));
        silkRoll.rotation.z = Math.PI * 0.5;
        silkRoll.position.set(0, L.packH * 0.54 + rRoll * 0.68, -0.005 * S);
        packHost.add(silkRoll);
        rollGeo.dispose();

        for (const sgn of [-1, 1]) {
            const strapBandGeo = new THREE.TorusGeometry(rRoll + 0.004 * S, 0.006 * S, 8, 16);
            const strapBand = makeMesh(`roll_cinch_${sgn > 0 ? 'l' : 'r'}`, strapBandGeo, matDarkLeather);
            strapBand.rotation.y = Math.PI * 0.5;
            strapBand.position.set(sgn * L.packW * 0.30, L.packH * 0.54 + rRoll * 0.68, -0.005 * S);
            packHost.add(strapBand);
            strapBandGeo.dispose();
        }

        // Swinging Brass Trade Lantern mounted on left corner of rucksack
        const lanternPivot = mountPivotAtLocal('lantern_pivot', trunk.upperTorsoHost, [
            L.packW * 0.52 + 0.025 * S,
            trunk.toUpperTorsoY(L.torsoH * 0.54 + L.packH * 0.36),
            -(L.torsoD * 0.50 + L.packD * 0.68)
        ], {
            role: 'hanging_lantern', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-28, 28] }
        });

        const hookGeo = new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 8, 12);
        const lanternHook = makeMesh('lantern_hook', hookGeo, matMetal);
        lanternHook.position.set(0, -0.008 * S, 0);
        lanternPivot.add(lanternHook);
        hookGeo.dispose();

        const rLantern = 0.032 * S;
        const capGeo = makeLatheProfile([
            [0, 0], [rLantern * 1.15, 0], [rLantern * 0.65, 0.024 * S], [0, 0.032 * S]
        ], 12);
        const lanternCap = makeMesh('lantern_cap', capGeo, matMetal);
        lanternCap.position.set(0, -0.052 * S, 0);
        lanternPivot.add(lanternCap);
        capGeo.dispose();

        const glassGeo = new THREE.CylinderGeometry(rLantern * 0.88, rLantern * 0.78, 0.064 * S, 12);
        const lanternGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(0, -0.084 * S, 0);
        lanternPivot.add(lanternGlass);
        glassGeo.dispose();

        const coreGeo = new THREE.OctahedronGeometry(rLantern * 0.46, 0);
        const lanternCore = markNamedPart(makeMesh('lantern_core', coreGeo, matLanternGlow, false));
        lanternCore.position.set(0, -0.084 * S, 0);
        lanternPivot.add(lanternCore);
        coreGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.92, 0], [rLantern * 0.98, 0.016 * S], [0, 0.016 * S]
        ], 12);
        const lanternBase = makeMesh('lantern_base', baseGeo, matMetal);
        lanternBase.position.set(0, -0.128 * S, 0);
        lanternPivot.add(lanternBase);
        baseGeo.dispose();

        // Grand Tier 3 Additions: Brass Scroll Tube & Twin Potion Vials
        if (pauldronsTier >= 3) {
            const scrollTubeGeo = makeLatheProfile([
                [0, -0.115 * S], [0.028 * S, -0.115 * S], [0.028 * S, 0.115 * S], [0, 0.115 * S]
            ], 12);
            const scrollTube = markNamedPart(makeMesh('guild_scroll_case', scrollTubeGeo, matMetal));
            scrollTube.position.set(-L.packW * 0.56, 0.01 * S, -0.01 * S);
            scrollTube.rotation.z = 0.14;
            packHost.add(scrollTube);
            scrollTubeGeo.dispose();

            const rVial = 0.018 * S;
            for (let i = 0; i < 2; i++) {
                const vx = (-0.036 + i * 0.072) * S;
                const vialGeo = makeLatheProfile([
                    [0, 0], [rVial, 0.008 * S], [rVial, 0.042 * S], [rVial * 0.48, 0.058 * S],
                    [rVial * 0.55, 0.072 * S], [0, 0.072 * S]
                ], 10);
                const vial = makeMesh(`pack_potion_vial_${i + 1}`, vialGeo, matGlass, false);
                vial.position.set(vx, -L.packH * 0.44, -L.packD * 0.48);
                packHost.add(vial);
                vialGeo.dispose();

                const liqGeo = new THREE.SphereGeometry(rVial * 0.72, 10, 8);
                const liq = makeMesh(`pack_potion_liquid_${i + 1}`, liqGeo, matGem, false);
                liq.position.set(vx, -L.packH * 0.44 + 0.024 * S, -L.packD * 0.48);
                packHost.add(liq);
                liqGeo.dispose();
            }
        }
    } else {
        buildHumanoidScarf(torsoSpec, trunk, matAccentCloth, {
            scale: S, side: 'l', tasselMat: matMetal
        });

        const rearScrollGeo = makeLatheProfile([
            [0, -0.095 * S], [0.024 * S, -0.095 * S], [0.024 * S, 0.095 * S], [0, 0.095 * S]
        ], 12);
        const rearScroll = markNamedPart(makeMesh('belt_trade_scroll', rearScrollGeo, matLinen));
        rearScroll.rotation.z = Math.PI * 0.5;
        rearScroll.position.set(0, 0.095 * S, -(L.torsoD * 0.52 + 0.028 * S));
        trunk.torsoPivot.add(rearScroll);
        rearScrollGeo.dispose();

        for (const sgn of [-1, 1]) {
            const capGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.016 * S, 10);
            const cap = makeMesh(`belt_scroll_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matMetal);
            cap.rotation.z = Math.PI * 0.5;
            cap.position.set(sgn * 0.095 * S, 0.095 * S, -(L.torsoD * 0.52 + 0.028 * S));
            trunk.torsoPivot.add(cap);
            capGeo.dispose();
        }
    }

    // ---- Mandatory & Role-Specific Sockets ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.05 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.86, trunk.toUpperTorsoY(L.torsoH * 0.96), 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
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