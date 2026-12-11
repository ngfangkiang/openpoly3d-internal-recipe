// Asset: cyberpunk_mercenary | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi Cyber-Mercenary

export const meta = {
    id: 'cyberpunk_mercenary',
    name: 'Cyberpunk Mercenary',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'cyberpunk', 'mercenary', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_ronin', options: ['neon_ronin', 'arasaka_ops', 'street_nomad'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'cyber_visor', options: ['cyber_visor', 'combat_helm', 'mohawk_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Neon Ronin',
            values: { colorway: 'neon_ronin', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'cyber_visor', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Street Runner',
            values: { colorway: 'street_nomad', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'mohawk_bare', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Ops Enforcer',
            values: { colorway: 'arasaka_ops', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'combat_helm', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Overdrive',
            values: { colorway: 'neon_ronin', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'combat_helm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Nomad Heavy Gunner',
            values: { colorway: 'street_nomad', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 3, headgearStyle: 'mohawk_bare', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cyberpunk_smart_rifle', 'cyber_holo_visor', 'neon_street_drone', 'cyberpunk_ramen_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_ronin', 'arasaka_ops', 'street_nomad'], 'neon_ronin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['cyber_visor', 'combat_helm', 'mohawk_bare'], 'cyber_visor');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        neon_ronin: {
            jacket: '#262E40', suit: '#1D222C', leather: '#4A362B', armor: '#384152',
            chrome: '#B2C0D0', brass: '#D49B4B', skin: '#F2C2A2', hair: '#262B3A',
            sole: '#22262E', visor: '#1A2D3D', neon: '#00E5FF', neonAlt: '#FF3B6B'
        },
        arasaka_ops: {
            jacket: '#8E2434', suit: '#1F232A', leather: '#362D2C', armor: '#2E333D',
            chrome: '#BCC6D4', brass: '#D4A24C', skin: '#F0BEA0', hair: '#242830',
            sole: '#1D2026', visor: '#2C1B24', neon: '#FF3B6B', neonAlt: '#FF9E2C'
        },
        street_nomad: {
            jacket: '#B67632', suit: '#282E36', leather: '#5A3A22', armor: '#464D58',
            chrome: '#9CA8B5', brass: '#D4A24C', skin: '#E6B28F', hair: '#3B2820',
            sole: '#252930', visor: '#202E2A', neon: '#FF9E2C', neonAlt: '#00E5FF'
        }
    };

    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.neon_ronin;
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.242 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.452 * S,
        shoulderLocalY: 0.372 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        deckW: 0.22 * S * Math.min(1.12, buildWidth),
        deckH: 0.25 * S,
        deckD: 0.088 * S
    });

    const matSkin = makeMat('mat_merc_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matSuit = makeMat('mat_merc_suit', 'cloth_accent', { color: pal.suit, roughness: 0.86, metalness: 0.04, microKind: 'carbon_weave' });
    const matJacket = makeMat('mat_merc_jacket', 'primary_surface', { color: pal.jacket, roughness: 0.72, metalness: 0.05, microKind: 'leather' });
    const matLeather = makeMat('mat_merc_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_merc_armor', 'secondary_trim', { color: pal.armor, roughness: 0.48, metalness: 0.32, microKind: 'panel_lines' });
    const matChrome = makeMat('mat_merc_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_merc_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matHair = makeMat('mat_merc_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_merc_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matBlush = makeMat('mat_merc_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0, transparent: true, opacity: 0.42, depthWrite: false });
    const matVisorGlass = makeMat('mat_merc_visor_glass', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.28, transparent: true, opacity: 0.82, depthWrite: false,
        emissive: neonHex, emissiveIntensity: nightMode ? 0.55 : 0.14,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.14, nightEmissive: neonHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matNeon = makeMat('mat_merc_neon', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.12,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.38, nightEmissive: neonHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matNeon, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });

    const matDecalBadge = makeCanvasDecal('mat_merc_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.26);
        ctx.lineTo(w * 0.50, h * 0.14);
        ctx.lineTo(w * 0.84, h * 0.26);
        ctx.lineTo(w * 0.76, h * 0.78);
        ctx.lineTo(w * 0.50, h * 0.90);
        ctx.lineTo(w * 0.24, h * 0.78);
        ctx.closePath();
        ctx.fillStyle = 'rgba(20, 26, 36, 0.88)';
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = pal.neonAlt;
        ctx.fillRect(w * 0.28, h * 0.36, w * 0.44, h * 0.08);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M-09', w * 0.50, h * 0.64, w * 0.56);
    }, { size: 256, roughness: 0.40, metalness: 0.15, dayEmissive: neonHex, dayEmissiveIntensity: 0.15, nightEmissive: neonHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    const matDeckScreen = makeCanvasDecal('mat_merc_deck_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = neonHex;
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(28, 36 + i * 32, (w - 56) * (0.9 - i * 0.14), 16);
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('SYNC OK', 28, h - 34, w - 56);
    }, { size: 256, transparent: false, roughness: 0.18, metalness: 0.05, dayEmissive: neonHex, dayEmissiveIntensity: 0.28, nightEmissive: neonHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_ronin;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_merc_jacket) matByName.mat_merc_jacket.color.set(p.jacket);
        if (matByName.mat_merc_suit) matByName.mat_merc_suit.color.set(p.suit);
        if (matByName.mat_merc_leather) matByName.mat_merc_leather.color.set(p.leather);
        if (matByName.mat_merc_armor) matByName.mat_merc_armor.color.set(p.armor);
        if (matByName.mat_merc_chrome) matByName.mat_merc_chrome.color.set(p.chrome);
        if (matByName.mat_merc_brass) matByName.mat_merc_brass.color.set(p.brass);
        if (matByName.mat_merc_hair) matByName.mat_merc_hair.color.set(p.hair);
        if (matByName.mat_merc_skin) matByName.mat_merc_skin.color.set(p.skin);
        if (matByName.mat_merc_visor_glass) {
            matByName.mat_merc_visor_glass.color.set(p.visor);
            setDayEmissive(matByName.mat_merc_visor_glass, nHex, 0.14);
            setNightEmissive(matByName.mat_merc_visor_glass, nHex, 0.55);
        }
        if (matByName.mat_merc_neon) {
            matByName.mat_merc_neon.color.set(nHex);
            setDayEmissive(matByName.mat_merc_neon, nHex, 0.38);
            setNightEmissive(matByName.mat_merc_neon, nHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, {
        clearance: 0.015 * S, thickness: 0.018 * S, openFrontDeg: 38, lapelFlare: 0.018 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cyber_jacket', jacketGeo, matJacket)));
    jacketGeo.dispose();

    const chestArmorGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const chestArmor = markNamedPart(makeMesh('chest_armor_plate', chestArmorGeo, matArmor));
    chestArmor.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestArmor);
    chestArmorGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('tactical_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.4), 0.10);
    const buckle = makeMesh('belt_buckle', buckleGeo, matChrome);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleLed = makeMesh('belt_buckle_led', makeRoundedBox(0.036 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.2), matNeon, false);
    buckleLed.position.set(0, 0, 0.010 * S);
    buckle.add(buckleLed);

    const pouchPosL = torsoSpec.evalOuterSurfaceAt(0.092 * S, 1.38, 0.004 * S);
    const hipPouchL = makeMesh('belt_pouch_l', makeRoundedBox(0.048 * S, 0.082 * S, 0.072 * S, 0.012 * S, 2, 2.4), matLeather);
    hipPouchL.position.set(pouchPosL[0] + 0.012 * S, pouchPosL[1], pouchPosL[2]);
    trunk.torsoPivot.add(hipPouchL);

    const hipPouchClasp = makeMesh('belt_pouch_clasp_l', makeRoundedBox(0.016 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.2), matBrass, false);
    hipPouchClasp.position.set(0.022 * S, 0.016 * S, 0);
    hipPouchL.add(hipPouchClasp);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.56, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const magPos1 = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.34, 0.010 * S);
    const chestMag1 = makeMesh('chest_data_pouch_1', makeRoundedBox(0.042 * S, 0.064 * S, 0.032 * S, 0.008 * S, 2, 2.3), matArmor);
    chestMag1.position.set(magPos1[0], magPos1[1], magPos1[2]);
    chestMag1.rotation.set(0, 0.32, -0.45);
    trunk.torsoPivot.add(chestMag1);

    const magPos2 = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.42, -0.22, 0.010 * S);
    const chestMag2 = makeMesh('chest_data_pouch_2', makeRoundedBox(0.042 * S, 0.064 * S, 0.032 * S, 0.008 * S, 2, 2.3), matArmor);
    chestMag2.position.set(magPos2[0], magPos2[1], magPos2[2]);
    chestMag2.rotation.set(0, -0.22, -0.45);
    trunk.torsoPivot.add(chestMag2);

    const coreSurface = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.002 * S);
    const coreHousingGeo = makeRecessedPanel(0.088 * S, 0.068 * S, 0.026 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
    const coreHousing = makeMesh('chest_core_housing', coreHousingGeo, matChrome);
    coreHousing.position.set(0, trunk.toUpperTorsoY(coreSurface[1]), coreSurface[2]);
    trunk.upperTorsoHost.add(coreHousing);
    coreHousingGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(coreSurface[1]), coreSurface[2] + 0.005 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreMesh = markNamedPart(makeMesh('chest_neural_core', makeRoundedBox(0.052 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.2), matNeon, false));
    corePivot.add(coreMesh);

    const collarPairs = [
        [0.068 * S, 0.0],
        [0.098 * S, 0.0],
        [0.114 * S, 0.035 * S],
        [0.122 * S, 0.072 * S],
        [0.106 * S, 0.078 * S],
        [0.086 * S, 0.028 * S],
        [0.068 * S, 0.0]
    ];
    const collarGeo = makeLatheProfile(collarPairs, 18, [1.06, 1.0, 0.98], 35);
    const highCollar = markNamedPart(makeMesh('cyber_high_collar', collarGeo, matJacket));
    highCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), -0.014 * S);
    trunk.upperTorsoHost.add(highCollar);
    collarGeo.dispose();

    const collarRimPts = [];
    for (let i = 0; i <= 12; i++) {
        const ang = (-0.72 + (1.44 * i) / 12) * Math.PI;
        collarRimPts.push([Math.sin(ang) * 0.118 * S, trunk.toUpperTorsoY(L.torsoH + 0.050 * S), -0.014 * S - Math.cos(ang) * 0.112 * S]);
    }
    const collarPipingGeo = makeTaperedTube(collarRimPts, 0.0065 * S, 16, 8, { capEnds: true });
    trunk.upperTorsoHost.add(makeMesh('collar_neon_piping', collarPipingGeo, matNeon, false));
    collarPipingGeo.dispose();

    const backSurfaceZ = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0)[2];
    const deckY = trunk.toUpperTorsoY(L.torsoH * 0.64);
    const deckZ = backSurfaceZ - L.deckD * 0.36;
    const backDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.020 * S, 2, 2.4, 0.92), 0.12);
    const backDeck = markNamedPart(makeMesh('back_cyberdeck_pack', backDeckGeo, matArmor));
    backDeck.position.set(0, deckY, deckZ);
    trunk.upperTorsoHost.add(backDeck);
    backDeckGeo.dispose();

    const deckRecessGeo = makeRecessedPanel(L.deckW * 0.72, L.deckH * 0.44, 0.022 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
    const deckRecess = makeMesh('back_deck_vent_bay', deckRecessGeo, matChrome);
    deckRecess.position.set(0, 0.032 * S, -L.deckD * 0.46);
    backDeck.add(deckRecess);
    deckRecessGeo.dispose();

    mountSurfaceDecal('back_deck_badge', backDeck, matDecalBadge, [L.deckW * 0.48, L.deckH * 0.34], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.058 * S], conformToSurface: 'auto'
    });

    const rCell = 0.024 * S;
    const cellGeo = makeLatheProfile([
        [0, 0], [rCell, 0], [rCell, 0.15 * S], [rCell * 0.72, 0.168 * S], [0, 0.168 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const cell = makeMesh(`back_battery_cell_${sgn > 0 ? 'l' : 'r'}`, cellGeo, matChrome);
        cell.position.set(sgn * (L.deckW * 0.42), -0.075 * S, -0.012 * S);
        backDeck.add(cell);

        const cablePts = [
            [sgn * (L.deckW * 0.34), deckY - L.deckH * 0.42, deckZ],
            [sgn * (L.deckW * 0.40), deckY - L.deckH * 0.68, deckZ + 0.018 * S],
            [sgn * (L.torsoW * 0.28), trunk.toUpperTorsoY(0.12 * S), backSurfaceZ + 0.016 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.012 * S, 0.010 * S, 0.011 * S], 10, 8, { capEnds: true });
        trunk.upperTorsoHost.add(makeMesh(`spine_conduit_${sgn > 0 ? 'l' : 'r'}`, cableGeo, matLeather));
        cableGeo.dispose();
    }
    cellGeo.dispose();

    const deckLed = makeMesh('back_deck_led_bar', makeRoundedBox(L.deckW * 0.56, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.2), matNeon, false);
    deckLed.position.set(0, 0.032 * S, -L.deckD * 0.54);
    backDeck.add(deckLed);

    const rMast = 0.007 * S;
    const antennaGeo = makeLatheProfile([
        [0, 0], [rMast * 1.9, 0], [rMast * 1.7, 0.032 * S], [rMast, 0.042 * S], [rMast * 0.65, 0.22 * S], [0, 0.228 * S]
    ], 10);
    const antennaMast = makeMesh('comms_antenna_mast', antennaGeo, matChrome);
    antennaMast.position.set(L.deckW * 0.38, L.deckH * 0.42, 0.006 * S);
    antennaMast.rotation.set(-0.14, 0, 0.12);
    backDeck.add(antennaMast);
    antennaGeo.dispose();

    const antennaTip = makeMesh('comms_antenna_tip', makeRoundedBox(0.016 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.2), matNeon, false);
    antennaTip.position.set(0, 0.224 * S, 0);
    antennaMast.add(antennaTip);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const neckRingGeo = makeLatheProfile([
        [0.055 * S, 0], [0.068 * S, 0.004 * S], [0.068 * S, 0.022 * S], [0.055 * S, 0.026 * S]
    ], 14);
    const neckRing = makeMesh('neck_cyber_ring', neckRingGeo, matChrome);
    neckRing.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckRing);
    neckRingGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: neonHex, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, 0.020 * S, 0.010 * S, 0.006 * S, 2, 2.4), matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'combat_helm') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.13, crownExpand: 1.15, sideExpand: 1.13, backExpand: 1.15,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 22, faceBotElevDeg: -22,
            chinGuard: false, browOverhang: 0.012 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('cyber_combat_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotLocal = [0, 0.025 * S, 0.018 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotLocal[0], L.headH * 0.46 + visorPivotLocal[1], visorPivotLocal[2]
        ], {
            role: 'helmet_visor', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-68, 0] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'tactical_armored', visorThick: 0.012 * S, pivotOrigin: visorPivotLocal
        });
        visorOffset.add(markNamedPart(makeMesh('helmet_armored_visor', visorGeo, matVisorGlass)));
        visorGeo.dispose();

        const browSensor = makeMesh('helmet_brow_sensor', makeRoundedBox(0.072 * S, 0.026 * S, 0.036 * S, 0.008 * S, 2, 2.3), matChrome);
        const browPt = evalVinylHeadPoint(L.headH, 0, 44, 0.032 * S);
        browSensor.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        browSensor.rotation.set(-0.32, 0, 0);
        trunk.headPivot.add(browSensor);

        const browLed = makeMesh('helmet_brow_led', makeRoundedBox(0.044 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.2), matNeon, false);
        browLed.position.set(0, 0, 0.016 * S);
        browSensor.add(browLed);

        for (const sgn of [-1, 1]) {
            const earPodPt = evalVinylHeadPoint(L.headH, sgn * 90, 2, 0.030 * S);
            const earPod = makeMesh(`helm_comm_pod_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.076 * S, 0.078 * S, 0.012 * S, 2, 2.4), matChrome);
            earPod.position.set(earPodPt[0], L.headH * 0.46 + earPodPt[1], earPodPt[2]);
            trunk.headPivot.add(earPod);
        }
    } else if (headgearStyle === 'cyber_visor') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const goggleGeo = makeHelmetVisor(L.headH, {
            helmetStyle: 'combat_helm', visorStyle: 'combat_goggle', expand: 1.06, sideExpand: 1.07,
            faceOpenHalfWDeg: 64, faceTopElevDeg: 14, faceBotElevDeg: -14, visorThick: 0.012 * S, domeBulge: 0.012 * S
        });
        const goggleMesh = markNamedPart(makeMesh('cyber_wrap_visor', goggleGeo, matVisorGlass));
        goggleMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(goggleMesh);
        goggleGeo.dispose();

        for (const sgn of [-1, 1]) {
            const templePt = evalVinylHeadPoint(L.headH, sgn * 84, -2, 0.016 * S);
            const templeCap = makeMesh(`visor_temple_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.056 * S, 0.062 * S, 0.010 * S, 2, 2.3), matChrome);
            templeCap.position.set(templePt[0], L.headH * 0.46 + templePt[1], templePt[2]);
            trunk.headPivot.add(templeCap);

            const templeLed = makeMesh(`visor_temple_led_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, 0.032 * S, 0.016 * S, 0.003 * S, 1, 2.2), matNeon, false);
            templeLed.position.set(sgn * 0.012 * S, 0, 0.010 * S);
            templeCap.add(templeLed);
        }
    } else {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        mohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mohawk.group);

        const monoclePt = evalVinylHeadPoint(L.headH, -36, -2, 0.018 * S);
        const monocleFrame = makeMesh('cyber_eye_scanner', makeRoundedBox(0.072 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.3), matChrome);
        monocleFrame.position.set(monoclePt[0], L.headH * 0.46 + monoclePt[1], monoclePt[2]);
        monocleFrame.rotation.set(0, -0.46, 0);
        trunk.headPivot.add(monocleFrame);

        const monocleLens = makeMesh('cyber_scanner_lens', makeRoundedBox(0.052 * S, 0.028 * S, 0.012 * S, 0.005 * S, 2, 2.2), matVisorGlass, false);
        monocleLens.position.set(0, 0, 0.008 * S);
        monocleFrame.add(monocleLens);

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.014 * S);
            const earComm = makeMesh(`ear_comm_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.052 * S, 0.052 * S, 0.010 * S, 2, 2.4), matChrome);
            earComm.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
            trunk.headPivot.add(earComm);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isCyberArm = side === 'r';
        const arm = makeSkinnedLimb(`arm_${side}`, isCyberArm ? matChrome : matJacket, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.059 * S, rJoint: 0.048 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, cuffGeo, isCyberArm ? matArmor : matLeather));
        cuffGeo.dispose();

        if (isCyberArm) {
            const bicepCuffGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.25, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
            arm.upperAttachFrame.add(makeMesh('cyber_bicep_cuff_r', bicepCuffGeo, matArmor));
            bicepCuffGeo.dispose();

            const armLed = makeMesh('cyber_forearm_led_r', makeRoundedBox(0.012 * S, 0.088 * S, 0.012 * S, 0.004 * S, 1, 2.2), matNeon, false);
            armLed.position.set(-0.056 * S, -L.lowerArmLen * 0.46, 0.014 * S);
            arm.lowerAttachFrame.add(armLed);
        } else {
            const wristDeck = makeMesh('wrist_deck_l', makeRoundedBox(0.022 * S, 0.072 * S, 0.054 * S, 0.007 * S, 2, 2.3), matArmor);
            wristDeck.position.set(0.056 * S, -L.lowerArmLen * 0.56, 0.006 * S);
            arm.lowerAttachFrame.add(wristDeck);
            mountSurfaceDecal('wrist_deck_screen_l', wristDeck, matDeckScreen, [0.038 * S, 0.052 * S], {
                face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, isCyberArm ? matChrome : matLeather, {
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
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrim = makeMesh(`pauldron_trim_${side}`, makeRoundedBox(0.018 * S, 0.020 * S, 0.082 * S, 0.005 * S, 2, 2.2), matNeon, false);
            pTrim.position.set(sgn * (pW * 0.42), 0.036 * S, 0);
            pTrim.rotation.set(0, 0, -sgn * 0.34);
            pPivot.add(pTrim);

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.84, pH * 0.74, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, pH), { oval: 0.68 }), 0.10);
                const subPlate = makeMesh(`pauldron_sub_${side}`, subGeo, matChrome);
                subPlate.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.52);
                subPlate.position.set(sgn * (pW * 0.52), -0.024 * S, 0);
                pPivot.add(subPlate);
                subGeo.dispose();

                if (side === 'r') {
                    const pod = makeMesh('shoulder_sensor_pod_r', makeRoundedBox(0.058 * S, 0.068 * S, 0.092 * S, 0.012 * S, 2, 2.3), matChrome);
                    pod.position.set(-pW * 0.24, 0.074 * S, -0.008 * S);
                    pPivot.add(pod);

                    const podLens = makeMesh('shoulder_pod_lens_r', makeRoundedBox(0.036 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.2), matNeon, false);
                    podLens.position.set(0, 0.004 * S, 0.044 * S);
                    pod.add(podLens);
                }
            }
        }
    }

    let legRefR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        if (side === 'r') legRefR = leg;
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePad = makeMesh(`knee_pad_${side}`, makeRoundedBox(0.078 * S, 0.072 * S, 0.036 * S, 0.014 * S, 2, 2.4), matArmor);
        kneePad.position.set(0, -0.024 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneePad);

        const kneeStud = makeMesh(`knee_stud_${side}`, makeRoundedBox(0.042 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.2), matBrass, false);
        kneeStud.position.set(0, 0.014 * S, 0.016 * S);
        kneePad.add(kneeStud);

        if (side === 'r') {
            const thighStrapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.58, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            leg.upperAttachFrame.add(makeMesh('thigh_strap_r', thighStrapGeo, matLeather));
            thighStrapGeo.dispose();

            const holster = makeMesh('thigh_holster_r', makeRoundedBox(0.044 * S, 0.118 * S, 0.078 * S, 0.012 * S, 2, 2.3), matArmor);
            holster.position.set(-0.072 * S, -L.upperLegLen * 0.46, 0.008 * S);
            leg.upperAttachFrame.add(holster);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matChrome
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.13 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW * 0.88), trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), -0.012 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    if (legRefR) {
        addSocket('thigh_holster_r', legRefR.upperAttachFrame, [-0.095 * S, -L.upperLegLen * 0.46, 0.012 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_ranged', 'weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_merc_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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