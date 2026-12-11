// Asset: streamer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Live Gaming Streamer — Vinyl Chibi Humanoid with RGB Headset, Articulated Mic Boom & Tech Pack
// Archetype: humanoid_character | Rig: biped_humanoid (lite_11 / standard_15)

export const meta = {
    id: 'streamer',
    name: 'Live Gaming Streamer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'streamer', 'creator', 'esports', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_cyber', options: ['neon_cyber', 'cozy_pastel', 'esports_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'cat_ear_headset', options: ['cat_ear_headset', 'studio_headset', 'beanie_mic'] },
        hasTechPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Cat-Ear Streamer', values: { colorway: 'neon_cyber', accentColor: '', buildWidth: 1.0, headgearStyle: 'cat_ear_headset', hasTechPack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Beanie Creator', values: { colorway: 'cozy_pastel', accentColor: '', buildWidth: 0.88, headgearStyle: 'beanie_mic', hasTechPack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro Esports Caster', values: { colorway: 'esports_pro', accentColor: '', buildWidth: 1.18, headgearStyle: 'studio_headset', hasTechPack: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Late-Night Live Mode', values: { colorway: 'neon_cyber', accentColor: '#FF3B6B', buildWidth: 1.0, headgearStyle: 'cat_ear_headset', hasTechPack: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Studio Minimalist', values: { colorway: 'esports_pro', accentColor: '#FF9E2C', buildWidth: 0.94, headgearStyle: 'studio_headset', hasTechPack: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['streaming_desk_rig', 'rgb_condenser_mic', 'ergonomic_gaming_chair', 'ring_light_tripod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_cyber', 'cozy_pastel', 'esports_pro'], 'neon_cyber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['cat_ear_headset', 'studio_headset', 'beanie_mic'], 'cat_ear_headset');
    const hasTechPack = options.hasTechPack !== undefined ? Boolean(options.hasTechPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasTechPack, nightMode, scale: S });

    const PALETTES = {
        neon_cyber: { hoodie: '#2B3245', pants: '#232733', trim: '#1D212B', metal: '#B8C4D0', skin: '#F4C6A8', hair: '#2D2A4A', rgb: '#00E5FF', secondary: '#8E44AD', sneaker: '#EEF5FB' },
        cozy_pastel: { hoodie: '#7C9CE6', pants: '#3E4759', trim: '#4A5166', metal: '#D4A24C', skin: '#F5CBB0', hair: '#4A342B', rgb: '#FF8A80', secondary: '#FFF6E5', sneaker: '#FFF6E5' },
        esports_pro: { hoodie: '#C93B4B', pants: '#242933', trim: '#1C2029', metal: '#C6D0DC', skin: '#F0C0A0', hair: '#262A34', rgb: '#FF9E2C', secondary: '#EEF5FB', sneaker: '#2E333B' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.neon_cyber;
    const rgbHex = resolveHex(accentColor, pal.rgb);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.218 * S,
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
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        rEarCup: 0.068 * S,
        rMicTip: 0.017 * S
    });

    const matSkin = makeMat('mat_streamer_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_streamer_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.01 });
    const matHoodie = makeMat('mat_streamer_hoodie', 'cloth_accent', { color: pal.hoodie, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_streamer_pants', 'secondary_trim', { color: pal.pants, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_streamer_trim', 'secondary_trim', { color: pal.trim, roughness: 0.66, metalness: 0.06, microKind: 'rubber' });
    const matSecondary = makeMat('mat_streamer_secondary', 'cloth_accent', { color: pal.secondary, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matSneaker = makeMat('mat_streamer_sneaker', 'primary_surface', { color: pal.sneaker, roughness: 0.54, metalness: 0.03, microKind: 'leather' });
    const matMetal = makeMat('mat_streamer_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_streamer_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matRgb = makeMat('mat_streamer_rgb', 'emissive_core', {
        color: rgbHex, roughness: 0.14, metalness: 0.12,
        emissive: rgbHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: rgbHex, dayEmissiveIntensity: 0.35,
        nightEmissive: rgbHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matChestBadgeDecal = makeCanvasDecal('mat_streamer_live_badge', (ctx, w, h) => {
        ctx.fillStyle = '#181C26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = rgbHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FF3B6B';
        ctx.beginPath();
        ctx.arc(54, h * 0.5, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LIVE', 86, h * 0.53, w - 104);
    }, {
        width: 256, height: 128, roughness: 0.32, metalness: 0.08,
        emissive: rgbHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: rgbHex, dayEmissiveIntensity: 0.18,
        nightEmissive: rgbHex, nightEmissiveIntensity: 0.95
    });

    const matBackGraphicDecal = makeCanvasDecal('mat_streamer_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = rgbHex;
        ctx.lineWidth = 12;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ON AIR', w * 0.5, h * 0.38, w - 72);
        ctx.fillStyle = rgbHex;
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('GG // 24H', w * 0.5, h * 0.68, w - 72);
    }, {
        width: 256, height: 256, roughness: 0.72, metalness: 0.04, transparent: true, alphaTest: 0.25
    });

    const matWatchScreen = makeCanvasDecal('mat_streamer_watch_ui', (ctx, w, h) => {
        ctx.fillStyle = '#101520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = rgbHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = rgbHex;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('9.8K', w * 0.5, h * 0.5, w - 28);
    }, {
        width: 128, height: 128, roughness: 0.16, metalness: 0.10, transparent: false,
        emissive: rgbHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: rgbHex, dayEmissiveIntensity: 0.30,
        nightEmissive: rgbHex, nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_cyber;
        const g = rHex(applied.accentColor, p.rgb);
        if (matByName.mat_streamer_hoodie) matByName.mat_streamer_hoodie.color.set(p.hoodie);
        if (matByName.mat_streamer_pants) matByName.mat_streamer_pants.color.set(p.pants);
        if (matByName.mat_streamer_trim) matByName.mat_streamer_trim.color.set(p.trim);
        if (matByName.mat_streamer_secondary) matByName.mat_streamer_secondary.color.set(p.secondary);
        if (matByName.mat_streamer_sneaker) matByName.mat_streamer_sneaker.color.set(p.sneaker);
        if (matByName.mat_streamer_metal) matByName.mat_streamer_metal.color.set(p.metal);
        if (matByName.mat_streamer_hair) matByName.mat_streamer_hair.color.set(p.hair);
        if (matByName.mat_streamer_rgb) {
            matByName.mat_streamer_rgb.color.set(g);
            setDayEmissive(matByName.mat_streamer_rgb, g, 0.35);
            setNightEmissive(matByName.mat_streamer_rgb, g, 1.45);
        }
        if (matByName.mat_streamer_live_badge) {
            setDayEmissive(matByName.mat_streamer_live_badge, g, 0.18);
            setNightEmissive(matByName.mat_streamer_live_badge, g, 0.95);
        }
        if (matByName.mat_streamer_watch_ui) {
            setDayEmissive(matByName.mat_streamer_watch_ui, g, 0.30);
            setNightEmissive(matByName.mat_streamer_watch_ui, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('streamer_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const hoodieGeo = makeConformedGarmentShell(torsoSpec, 0.018 * S, L.torsoH * 0.95, { clearance: 0.016 * S, thickness: 0.018 * S, hemFlare: 0.024 * S });
    const hoodieMesh = markNamedPart(makeMesh('streamer_hoodie', hoodieGeo, matHoodie));
    trunk.torsoPivot.add(hoodieMesh);
    hoodieGeo.dispose();

    const hemBandGeo = makeConformedGarmentShell(torsoSpec, 0.012 * S, 0.072 * S, { isTrimBand: true, thickness: 0.012 * S });
    trunk.torsoPivot.add(makeMesh('hoodie_hem_rib', hemBandGeo, matTrim));
    hemBandGeo.dispose();

    const pocketPos = torsoSpec.evalOuterSurfaceAt(0.115 * S, 0, 0.002 * S);
    const pocketGeo = makeRoundedBox(L.torsoW * 0.58, 0.105 * S, 0.036 * S, 0.012 * S, 2, 2.4, 0.88);
    const pocketMesh = makeMesh('hoodie_kangaroo_pocket', pocketGeo, matSecondary);
    pocketMesh.position.set(0, pocketPos[1], pocketPos[2] - 0.006 * S);
    trunk.torsoPivot.add(pocketMesh);
    pocketGeo.dispose();

    const pocketTrimGeo = makeRoundedBox(L.torsoW * 0.54, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.2);
    const pocketTrim = makeMesh('hoodie_pocket_trim', pocketTrimGeo, matRgb, false);
    pocketTrim.position.set(0, pocketPos[1] + 0.048 * S, pocketPos[2] + 0.008 * S);
    trunk.torsoPivot.add(pocketTrim);
    pocketTrimGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.068 * S, 0],
        [0.106 * S, 0.008 * S],
        [0.114 * S, 0.036 * S],
        [0.098 * S, 0.058 * S],
        [0.072 * S, 0.048 * S],
        [0.068 * S, 0]
    ], 18);
    const collarMesh = makeMesh('hoodie_neck_cowl', collarGeo, matSecondary);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.90), -0.006 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dTop = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, sgn * 0.24, 0.008 * S);
        const dMid = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, sgn * 0.27, 0.010 * S);
        const dBot = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.50, sgn * 0.25, 0.012 * S);
        const cordGeo = makeTaperedTube([dTop, dMid, dBot], [0.006 * S, 0.0055 * S, 0.0055 * S], 10, 6);
        trunk.torsoPivot.add(makeMesh(`hoodie_drawstring_${tag}`, cordGeo, matSecondary, false));
        cordGeo.dispose();

        const agletGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.022 * S, 8);
        const aglet = makeMesh(`hoodie_aglet_${tag}`, agletGeo, matMetal, false);
        aglet.position.set(dBot[0], dBot[1] - 0.008 * S, dBot[2]);
        trunk.torsoPivot.add(aglet);
        agletGeo.dispose();
    }

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, -0.34, 0.005 * S);
    const badgeGeo = makeRoundedBox(0.076 * S, 0.038 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const badgeHost = makeMesh('chest_live_badge', badgeGeo, matTrim, false);
    badgeHost.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgeHost.rotation.y = -0.26;
    trunk.upperTorsoHost.add(badgeHost);
    badgeGeo.dispose();
    mountSurfaceDecal('chest_live_decal', badgeHost, matChestBadgeDecal, [0.068 * S, 0.032 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const lavPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.76, 0.36, 0.008 * S);
    const lavGeo = makeRoundedBox(0.034 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    const lavMesh = makeMesh('chest_lavalier_mic', lavGeo, matTrim, false);
    lavMesh.position.set(lavPos[0], trunk.toUpperTorsoY(lavPos[1]), lavPos[2]);
    lavMesh.rotation.y = 0.28;
    trunk.upperTorsoHost.add(lavMesh);
    lavGeo.dispose();

    const lavLedGeo = makeRoundedBox(0.014 * S, 0.008 * S, 0.008 * S, 0.002 * S, 2, 2.2);
    const lavLed = makeMesh('chest_lavalier_led', lavLedGeo, matRgb, false);
    lavLed.position.set(0, 0.010 * S, 0.009 * S);
    lavMesh.add(lavLed);
    lavLedGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.56, 0.014 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.18, 0.014 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.036 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('creator_cross_strap', strapGeo, matTrim)));
    strapGeo.dispose();

    const clipPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.44, -0.30, 0.016 * S);
    const clipGeo = makeRoundedBox(0.040 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const clipMesh = makeMesh('strap_buckle_clip', clipGeo, matMetal, false);
    clipMesh.position.set(clipPos[0], clipPos[1], clipPos[2]);
    clipMesh.rotation.set(0, -0.25, -0.58);
    trunk.torsoPivot.add(clipMesh);
    clipGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.05 * S, -1.48, 0.014 * S);
    const hipPouchGeo = makeRoundedBox(0.056 * S, 0.088 * S, 0.078 * S, 0.014 * S, 2, 2.4);
    const hipPouch = makeMesh('hip_audio_pack', hipPouchGeo, matTrim);
    hipPouch.position.set(hipPouchPos[0] - 0.012 * S, hipPouchPos[1] + 0.02 * S, hipPouchPos[2]);
    trunk.hipsPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const hipPouchLedGeo = makeRoundedBox(0.010 * S, 0.032 * S, 0.014 * S, 0.003 * S, 2, 2.2);
    const hipPouchLed = makeMesh('hip_audio_pack_led', hipPouchLedGeo, matRgb, false);
    hipPouchLed.position.set(-0.028 * S, 0.012 * S, 0);
    hipPouch.add(hipPouchLed);
    hipPouchLedGeo.dispose();

    const foldedHoodPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, Math.PI, 0.014 * S);
    const foldedHoodGeo = makeRoundedBox(L.torsoW * 0.62, 0.12 * S, 0.088 * S, 0.032 * S, 2, 2.4, 0.86);
    const foldedHood = makeMesh('hoodie_folded_hood', foldedHoodGeo, matHoodie);
    foldedHood.position.set(0, trunk.toUpperTorsoY(foldedHoodPos[1]), foldedHoodPos[2] - 0.024 * S);
    foldedHood.rotation.x = 0.24;
    trunk.upperTorsoHost.add(foldedHood);
    foldedHoodGeo.dispose();

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.44, Math.PI, 0.006 * S);
    const backPlateGeo = makeRoundedBox(L.torsoW * 0.52, 0.15 * S, 0.014 * S, 0.004 * S, 2, 2.2);
    const backPlate = makeMesh('hoodie_back_patch', backPlateGeo, matTrim, false);
    backPlate.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();
    mountSurfaceDecal('hoodie_back_graphic', backPlate, matBackGraphicDecal, [L.torsoW * 0.46, 0.135 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    if (hasTechPack) {
        const packAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.46, Math.PI, 0.016 * S);
        const packW = L.torsoW * 0.72;
        const packH = 0.27 * S;
        const packD = 0.105 * S;
        const packGeo = makeRoundedBox(packW, packH, packD, 0.028 * S, 2, 2.5, 0.92);
        const techPack = markNamedPart(makeMesh('creator_tech_pack', packGeo, matTrim));
        techPack.position.set(0, trunk.toUpperTorsoY(packAnchor[1]), packAnchor[2] - packD * 0.42);
        trunk.upperTorsoHost.add(techPack);
        packGeo.dispose();

        const packBayGeo = makeRecessedPanel(packW * 0.78, packH * 0.56, 0.024 * S, 0.016 * S, 0.012 * S, 0.005 * S, { face: '-z' });
        const packBay = makeMesh('tech_pack_recess', packBayGeo, matSecondary);
        packBay.position.set(0, -0.015 * S, -packD * 0.48);
        techPack.add(packBay);
        packBayGeo.dispose();

        const packLedGeo = makeRoundedBox(packW * 0.62, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.2);
        const packLed = makeMesh('tech_pack_rgb_bar', packLedGeo, matRgb, false);
        packLed.position.set(0, packH * 0.34, -packD * 0.50);
        techPack.add(packLed);
        packLedGeo.dispose();

        const handleGeo = makeTaperedTube([
            [-0.042 * S, packH * 0.46, 0],
            [-0.024 * S, packH * 0.58, 0],
            [0.024 * S, packH * 0.58, 0],
            [0.042 * S, packH * 0.46, 0]
        ], 0.009 * S, 10, 6);
        techPack.add(makeMesh('tech_pack_handle', handleGeo, matMetal, false));
        handleGeo.dispose();

        const antGeo = makeTaperedTube([
            [packW * 0.34, packH * 0.42, -0.01 * S],
            [packW * 0.38, packH * 0.66, -0.02 * S],
            [packW * 0.40, packH * 0.84, -0.025 * S]
        ], [0.008 * S, 0.006 * S, 0.004 * S], 8, 6);
        techPack.add(makeMesh('tech_pack_antenna', antGeo, matMetal, false));
        antGeo.dispose();

        const antTipGeo = new THREE.SphereGeometry(0.010 * S, 8, 8);
        const antTip = makeMesh('tech_pack_antenna_tip', antTipGeo, matRgb, false);
        antTip.position.set(packW * 0.40, packH * 0.85, -0.025 * S);
        techPack.add(antTip);
        antTipGeo.dispose();

        for (const sgn of [-1, 1]) {
            const sidePouchGeo = makeRoundedBox(0.036 * S, 0.11 * S, 0.064 * S, 0.010 * S, 2, 2.4);
            const sidePouch = makeMesh(`tech_pack_pouch_${sgn > 0 ? 'l' : 'r'}`, sidePouchGeo, matHoodie);
            sidePouch.position.set(sgn * (packW * 0.50 + 0.010 * S), -0.045 * S, 0);
            techPack.add(sidePouch);
            sidePouchGeo.dispose();
        }
    }

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('streamer_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: rgbHex, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.010 * S, 0.005 * S, 2, 2.4);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'sculpted_cavity'
    });

    const hairStyleName = headgearStyle === 'beanie_mic' ? 'bob_cut' : 'spiky_hero';
    const hair = buildStylizedHairstyle(L.headH, hairStyleName, matHair, {
        hasAhoge: headgearStyle !== 'beanie_mic',
        underHelmet: headgearStyle === 'beanie_mic'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const micPivotPos = evalVinylHeadPoint(L.headH, 90, -2, 0.038 * S);
    const micBoomPivot = mountPivotAtLocal('mic_boom_pivot', trunk.headPivot, [
        micPivotPos[0],
        L.headH * 0.46 + micPivotPos[1],
        micPivotPos[2]
    ], {
        role: 'mic_boom_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 75] }
    });

    const boomCurve = [
        [0, 0, 0],
        [0.018 * S, -0.022 * S, 0.075 * S],
        [-0.018 * S, -0.044 * S, 0.148 * S],
        [-0.088 * S, -0.048 * S, 0.172 * S]
    ];
    const boomGeo = makeTaperedTube(boomCurve, [0.0075 * S, 0.006 * S, 0.0055 * S, 0.005 * S], 12, 6);
    micBoomPivot.add(makeMesh('headset_mic_boom', boomGeo, matMetal, false));
    boomGeo.dispose();

    const micTipGeo = makeLatheProfile([
        [0, -0.024 * S],
        [L.rMicTip * 0.82, -0.020 * S],
        [L.rMicTip, 0],
        [L.rMicTip * 0.85, 0.020 * S],
        [0, 0.024 * S]
    ], 12);
    const micTip = makeMesh('headset_mic_windscreen', micTipGeo, matTrim, false);
    micTip.position.set(-0.098 * S, -0.048 * S, 0.174 * S);
    micTip.rotation.z = Math.PI * 0.5;
    micBoomPivot.add(micTip);
    micTipGeo.dispose();

    if (headgearStyle === 'cat_ear_headset' || headgearStyle === 'studio_headset') {
        const bandPts = [];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            const az = -90 + t * 180;
            const el = Math.sin(t * Math.PI) * 90;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.042 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.022 * S, 16, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] });
        trunk.headPivot.add(markNamedPart(makeMesh('headset_band', bandGeo, matTrim)));
        bandGeo.dispose();

        const crownPt = evalVinylHeadPoint(L.headH, 0, 90, 0.032 * S);
        const cushionGeo = makeRoundedBox(0.14 * S, 0.024 * S, 0.044 * S, 0.009 * S, 2, 2.4);
        const cushion = makeMesh('headset_crown_cushion', cushionGeo, matSecondary, false);
        cushion.position.set(0, L.headH * 0.46 + crownPt[1], crownPt[2]);
        trunk.headPivot.add(cushion);
        cushionGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.022 * S);
            const earY = L.headH * 0.46 + earPt[1];

            const padGeo = makeLatheProfile([
                [0, -0.018 * S],
                [L.rEarCup * 0.94, -0.018 * S],
                [L.rEarCup * 1.04, 0],
                [L.rEarCup * 0.90, 0.018 * S],
                [0, 0.018 * S]
            ], 16);
            const pad = makeMesh(`headset_earpad_${tag}`, padGeo, matSecondary);
            pad.position.set(earPt[0], earY, earPt[2]);
            pad.rotation.z = sgn * Math.PI * 0.5;
            trunk.headPivot.add(pad);
            padGeo.dispose();

            const cupGeo = makeLatheProfile([
                [0, -0.020 * S],
                [L.rEarCup * 0.92, -0.020 * S],
                [L.rEarCup * 0.88, 0.016 * S],
                [L.rEarCup * 0.62, 0.032 * S],
                [0, 0.034 * S]
            ], 16);
            const cup = markNamedPart(makeMesh(`headset_cup_${tag}`, cupGeo, matTrim));
            cup.position.set(earPt[0] + sgn * 0.022 * S, earY, earPt[2]);
            cup.rotation.z = -sgn * Math.PI * 0.5;
            trunk.headPivot.add(cup);
            cupGeo.dispose();

            const ringGeo = new THREE.TorusGeometry(L.rEarCup * 0.66, 0.007 * S, 8, 18);
            const ring = makeMesh(`headset_rgb_ring_${tag}`, ringGeo, matRgb, false);
            ring.position.set(earPt[0] + sgn * 0.044 * S, earY, earPt[2]);
            ring.rotation.y = Math.PI * 0.5;
            trunk.headPivot.add(ring);
            ringGeo.dispose();

            const yokeGeo = makeRoundedBox(0.018 * S, 0.056 * S, 0.022 * S, 0.005 * S, 2, 2.2);
            const yoke = makeMesh(`headset_yoke_${tag}`, yokeGeo, matMetal, false);
            yoke.position.set(earPt[0] + sgn * 0.022 * S, earY + L.rEarCup * 0.96, earPt[2]);
            trunk.headPivot.add(yoke);
            yokeGeo.dispose();

            if (headgearStyle === 'cat_ear_headset') {
                const catAnchor = evalVinylHeadPoint(L.headH, sgn * 48, 62, 0.038 * S);
                const catPts = [[-0.042 * S, 0], [0.042 * S, 0], [0.006 * S, 0.088 * S]];
                const catGeo = makeBeveledExtrude(catPts, 0.028 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S });
                const catEar = makeMesh(`headset_cat_ear_${tag}`, catGeo, matTrim);
                catEar.position.set(catAnchor[0], L.headH * 0.46 + catAnchor[1], catAnchor[2]);
                catEar.rotation.set(0.06, 0, -sgn * 0.38);
                trunk.headPivot.add(catEar);
                catGeo.dispose();

                const catCorePts = [[-0.022 * S, 0.012 * S], [0.022 * S, 0.012 * S], [0.003 * S, 0.062 * S]];
                const catCoreGeo = makeBeveledExtrude(catCorePts, 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S });
                const catCore = makeMesh(`headset_cat_core_${tag}`, catCoreGeo, matRgb, false);
                catCore.position.set(0, 0, 0.014 * S);
                catEar.add(catCore);
                catCoreGeo.dispose();
            }
        }

        if (headgearStyle === 'studio_headset') {
            for (const zOff of [-0.018 * S, 0.018 * S]) {
                const wirePts = bandPts.map((p) => [p[0], p[1] + 0.020 * S, p[2] + zOff]);
                const wireGeo = makeTaperedTube(wirePts, 0.005 * S, 14, 6);
                trunk.headPivot.add(makeMesh(`studio_wire_${zOff > 0 ? 'f' : 'b'}`, wireGeo, matMetal, false));
                wireGeo.dispose();
            }
        }
    } else {
        const beanieGeo = makeLatheProfile([
            [0, 0.020 * S],
            [L.headRx * 1.07, 0.020 * S],
            [L.headRx * 1.11, 0.085 * S],
            [L.headRx * 0.96, 0.175 * S],
            [L.headRx * 0.56, 0.235 * S],
            [0, 0.250 * S]
        ], 20, [1.0, 1.0, L.headRz / L.headRx]);
        const beanie = markNamedPart(makeMesh('streamer_beanie', beanieGeo, matHoodie));
        beanie.position.set(0, L.headH * 0.50, -0.012 * S);
        beanie.rotation.x = -0.22;
        trunk.headPivot.add(beanie);
        beanieGeo.dispose();

        const cuffGeo = makeLatheProfile([
            [L.headRx * 1.02, 0],
            [L.headRx * 1.15, 0.006 * S],
            [L.headRx * 1.16, 0.048 * S],
            [L.headRx * 1.04, 0.054 * S],
            [L.headRx * 1.02, 0]
        ], 20, [1.0, 1.0, L.headRz / L.headRx]);
        const beanieCuff = makeMesh('streamer_beanie_cuff', cuffGeo, matSecondary);
        beanieCuff.position.set(0, 0.008 * S, 0);
        beanie.add(beanieCuff);
        cuffGeo.dispose();

        const pinGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.4);
        const beaniePin = makeMesh('beanie_rgb_pin', pinGeo, matRgb, false);
        beaniePin.position.set(L.headRx * 0.62, 0.034 * S, L.headRz * 0.92);
        beaniePin.rotation.y = 0.52;
        beanie.add(beaniePin);
        pinGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -4, 0.014 * S);
            const podGeo = makeRoundedBox(0.024 * S, 0.042 * S, 0.030 * S, 0.008 * S, 2, 2.4);
            const pod = makeMesh(`wireless_earpiece_${sgn > 0 ? 'l' : 'r'}`, podGeo, matTrim, false);
            pod.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
            trunk.headPivot.add(pod);
            podGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matHoodie, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.72, yEndFrac: 0.98, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`hoodie_cuff_${side}`, cuffGeo, matTrim));
        cuffGeo.dispose();

        if (side === 'l') {
            const watchBodyGeo = makeRoundedBox(0.036 * S, 0.038 * S, 0.016 * S, 0.005 * S, 2, 2.4);
            const watchBody = makeMesh('streamer_smartwatch', watchBodyGeo, matMetal, false);
            watchBody.position.set(0, -L.lowerArmLen * 0.86, 0.052 * S);
            arm.lowerAttachFrame.add(watchBody);
            watchBodyGeo.dispose();
            mountSurfaceDecal('smartwatch_screen', watchBody, matWatchScreen, [0.028 * S, 0.030 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
        } else {
            const bandGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.42, yEndFrac: 0.68, clearance: 0.014 * S, flareTop: 0.005 * S, flareBot: 0.005 * S });
            arm.lowerAttachFrame.add(makeMesh('esports_wristband_r', bandGeo, matSecondary, false));
            bandGeo.dispose();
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
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const joggerCuffGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.68, yEndFrac: 0.88, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.004 * S });
        leg.lowerAttachFrame.add(makeMesh(`jogger_cuff_${side}`, joggerCuffGeo, matTrim));
        joggerCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matSneaker, sole: matTrim, hardware: matRgb
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.088 * S, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_streamer_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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