// Asset: alien_commander | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Alien Commander (Vinyl Chibi 4.2x | Hybrid Skinned Biped | 3 Headgear Modes)
// Features: Conformed Armor, Articulated Pauldrons & Visor, Dorsal Relay Pack, 6-Channel Morphs

export const meta = {
    id: 'alien_commander',
    name: 'Alien Commander',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'alien', 'commander', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nebula_teal', options: ['nebula_teal', 'crimson_warlord', 'void_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.92, max: 1.20, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_crest', options: ['open_crest', 'battle_visor', 'bare_antennae'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nebula Commander', values: { colorway: 'nebula_teal', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'open_crest', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Envoy', values: { colorway: 'nebula_teal', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'bare_antennae', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Warlord', values: { colorway: 'crimson_warlord', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'battle_visor', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Void Vanguard', values: { colorway: 'void_vanguard', accentColor: '#FF3B6B', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'battle_visor', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Imperial Tactician', values: { colorway: 'crimson_warlord', accentColor: '#FF9E2C', buildWidth: 0.99, pauldronsTier: 3, headgearStyle: 'open_crest', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_plasma_carbine', 'exo_command_jetpack', 'holo_tactical_table', 'alien_drop_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nebula_teal', 'crimson_warlord', 'void_vanguard'], 'nebula_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.20, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['open_crest', 'battle_visor', 'bare_antennae'], 'open_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        nebula_teal: { skin: '#6EC8A8', suit: '#272E40', armor: '#B4C2D2', trim: '#D8A84E', leather: '#4B2E58', visor: '#1A3A52', core: '#00E5FF' },
        crimson_warlord: { skin: '#9A8FB8', suit: '#262A34', armor: '#586170', trim: '#D4A24C', leather: '#8E2838', visor: '#3A1E28', core: '#FF9E2C' },
        void_vanguard: { skin: '#7EB8C4', suit: '#1E2538', armor: '#D8E0EA', trim: '#3A414A', leather: '#2C3866', visor: '#241B40', core: '#FF3B6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.nebula_teal;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        packW: 0.24 * S * Math.min(1.12, buildWidth), packH: 0.26 * S, packD: 0.11 * S
    });

    const matSkin = makeMat('mat_alien_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.04 });
    const matSuit = makeMat('mat_alien_suit', 'primary_surface', { color: pal.suit, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_alien_armor', 'metal_hardware', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.35, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_alien_trim', 'secondary_trim', { color: pal.trim, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, hdrClearcoat: 0.25 });
    const matLeather = makeMat('mat_alien_leather', 'cloth_accent', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matVisor = makeMat('mat_alien_visor', 'glass_clear', { color: pal.visor, roughness: 0.10, metalness: 0.25, hdrMetalness: 0.48, hdrClearcoat: 0.90 });
    const matCore = makeMat('mat_alien_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30, nightEmissive: coreHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const decalInsignia = makeCanvasDecal('decal_alien_insignia', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1B2230';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.27);
        ctx.lineTo(cx + w * 0.20, cy + h * 0.14);
        ctx.lineTo(cx, cy + h * 0.04);
        ctx.lineTo(cx - w * 0.20, cy + h * 0.14);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#EAF6FF';
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.02, w * 0.07, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35, nightEmissive: coreHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nebula_teal;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_alien_skin) matByName.mat_alien_skin.color.set(p.skin);
        if (matByName.mat_alien_suit) matByName.mat_alien_suit.color.set(p.suit);
        if (matByName.mat_alien_armor) matByName.mat_alien_armor.color.set(p.armor);
        if (matByName.mat_alien_trim) matByName.mat_alien_trim.color.set(p.trim);
        if (matByName.mat_alien_leather) matByName.mat_alien_leather.color.set(p.leather);
        if (matByName.mat_alien_visor) matByName.mat_alien_visor.color.set(p.visor);
        if (matByName.mat_alien_core) {
            matByName.mat_alien_core.color.set(c);
            setDayEmissive(matByName.mat_alien_core, c, 0.30);
            setNightEmissive(matByName.mat_alien_core, c, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const codGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.052 * S, 0.06 * S], [0.052 * S, 0.06 * S], [0.036 * S, -0.055 * S], [0, -0.075 * S], [-0.036 * S, -0.055 * S]
    ], 0.024 * S, 0.006 * S), 0.10);
    const codpiece = makeMesh('pelvis_codpiece', codGeo, matArmor);
    codpiece.position.set(0, 0.025 * S, pelvisD * 0.5 - 0.004 * S);
    trunk.hipsPivot.add(codpiece);
    codGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matLeather)));
    tunicGeo.dispose();

    const chestPlateGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S }), 0.12);
    const chestPlate = markNamedPart(makeMesh('char_chest_plate', chestPlateGeo, matArmor));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matSuit));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matTrim, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const pouchPosL = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI * 0.48, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.044 * S, 0.072 * S, 0.066 * S, 0.010 * S, 2, 2.4);
    const pouchL = makeMesh('belt_pouch_l', pouchGeo, matLeather);
    pouchL.position.set(pouchPosL[0], pouchPosL[1], pouchPosL[2]);
    trunk.torsoPivot.add(pouchL);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.020 * S, 0.032 * S, 0.004 * S, 1, 2.4);
    const pouchClasp = makeMesh('belt_pouch_l_clasp', pouchClaspGeo, matTrim, false);
    pouchClasp.position.set(pouchPosL[0] + 0.020 * S, pouchPosL[1] + 0.010 * S, pouchPosL[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const holoPosR = torsoSpec.evalOuterSurfaceAt(0.100 * S, -Math.PI * 0.46, 0.012 * S);
    const holoGeo = makeRoundedBox(0.036 * S, 0.064 * S, 0.058 * S, 0.008 * S, 2, 2.5);
    const holoR = makeMesh('belt_datapad_r', holoGeo, matArmor);
    holoR.position.set(holoPosR[0], holoPosR[1], holoPosR[2]);
    trunk.torsoPivot.add(holoR);
    holoGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, -1.05, 0.012 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', strapGeo, matTrim)));
    strapGeo.dispose();

    const coreSurface = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const coreBezelGeo = makeLatheProfile([
        [0, -0.012 * S], [0.044 * S, -0.012 * S], [0.048 * S, 0.004 * S], [0.034 * S, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const coreBezel = makeMesh('chest_core_bezel', coreBezelGeo, matTrim);
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(coreSurface[0], trunk.toUpperTorsoY(coreSurface[1]), coreSurface[2]);
    trunk.upperTorsoHost.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreSurface[0], trunk.toUpperTorsoY(coreSurface[1]), coreSurface[2] + 0.010 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const rCore = 0.028 * S;
    const coreCrystalGeo = makeLatheProfile([
        [0, -0.008 * S], [rCore, 0], [rCore * 0.65, 0.012 * S], [0, 0.016 * S]
    ], 8);
    const coreCrystal = markNamedPart(makeMesh('chest_core_crystal', coreCrystalGeo, matCore, false));
    coreCrystal.rotation.x = Math.PI * 0.5;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const pipPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.78 - i * 0.045), 0.36, 0.006 * S);
        const pipGeo = makeRoundedBox(0.026 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4);
        const pipMesh = makeMesh(`chest_rank_bar_${i + 1}`, pipGeo, matTrim, false);
        pipMesh.position.set(pipPos[0], trunk.toUpperTorsoY(pipPos[1]), pipPos[2]);
        pipMesh.rotation.y = 0.32;
        trunk.upperTorsoHost.add(pipMesh);
        pipGeo.dispose();
    }

    const collarGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.104 * S, 0.036 * S], [0.092 * S, 0.068 * S],
        [0.074 * S, 0.068 * S], [0.068 * S, 0.024 * S], [0, 0.024 * S]
    ], 18, [1.06, 1.0, 0.98]);
    const collarMesh = makeMesh('chest_collar_ring', collarGeo, matArmor);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), -0.006 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const packBackPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI, 0.006 * S);
    const packZ = packBackPos[2] - L.packD * 0.42;
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.66);
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.022 * S, 2, 2.4, 0.92), 0.12);
    const backPack = markNamedPart(makeMesh('back_pack_housing', packGeo, matArmor));
    backPack.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(backPack);
    packGeo.dispose();

    mountSurfaceDecal('back_pack_insignia', backPack, decalInsignia, [L.packW * 0.48, L.packW * 0.48], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.022 * S], parent: trunk.upperTorsoHost
    });

    const spineRailGeo = makeRoundedBox(0.044 * S, L.packH * 0.88, 0.026 * S, 0.008 * S, 2, 2.4);
    const spineRail = makeMesh('back_pack_trim', spineRailGeo, matTrim);
    spineRail.position.set(0, packY, packZ - L.packD * 0.44);
    trunk.upperTorsoHost.add(spineRail);
    spineRailGeo.dispose();

    const packCoreGeo = makeRoundedBox(0.020 * S, L.packH * 0.42, 0.016 * S, 0.005 * S, 1, 2.4);
    const packCore = makeMesh('back_pack_core_bar', packCoreGeo, matCore, false);
    packCore.position.set(0, packY - 0.045 * S, packZ - L.packD * 0.52);
    trunk.upperTorsoHost.add(packCore);
    packCoreGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nozzleGeo = makeLatheProfile([
            [0, -0.045 * S], [0.028 * S, -0.045 * S], [0.036 * S, -0.018 * S],
            [0.024 * S, 0.022 * S], [0.030 * S, 0.042 * S], [0, 0.042 * S]
        ], 14);
        const nozzle = makeMesh(`back_thruster_${side}`, nozzleGeo, matSuit);
        nozzle.position.set(sgn * (L.packW * 0.34), packY - L.packH * 0.44, packZ - 0.008 * S);
        nozzle.rotation.x = 0.22;
        trunk.upperTorsoHost.add(nozzle);
        nozzleGeo.dispose();
    }

    const mastPts = [
        [L.packW * 0.34, packY + L.packH * 0.40, packZ],
        [L.packW * 0.40, packY + L.packH * 0.78, packZ - 0.025 * S],
        [L.packW * 0.44, packY + L.packH * 1.15, packZ - 0.052 * S]
    ];
    const mastGeo = makeTaperedTube(mastPts, [0.012 * S, 0.008 * S, 0.005 * S], 10, 8);
    trunk.upperTorsoHost.add(makeMesh('back_comm_mast', mastGeo, matTrim));
    mastGeo.dispose();

    const mastTipGeo = makeLatheProfile([[0, -0.014 * S], [0.013 * S, 0], [0, 0.016 * S]], 10);
    const mastTip = makeMesh('back_comm_tip', mastTipGeo, matCore, false);
    mastTip.position.set(mastPts[2][0], mastPts[2][1], mastPts[2][2]);
    trunk.upperTorsoHost.add(mastTip);
    mastTipGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.072 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const markGeo = makeRoundedBox(0.026 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4);
        const markMesh = makeMesh(`cheek_mark_${sgn > 0 ? 'l' : 'r'}`, markGeo, matCore, false);
        snapToSurface(markMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 33, elevationDeg: -14, normalOffset: 0.002 * S });
        markGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'chiseled_bridge' : roleProfile.noseStyle,
        mouthStyle: 'stoic_line'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.010 * S);
        const earMid = [earRoot[0] + sgn * 0.055 * S, earRoot[1] + 0.028 * S, earRoot[2] - 0.036 * S];
        const earTip = [earRoot[0] + sgn * 0.092 * S, earRoot[1] + 0.068 * S, earRoot[2] - 0.078 * S];
        const earGeo = makeTaperedTube([earRoot, earMid, earTip], [0.022 * S, 0.015 * S, 0.005 * S], 10, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        const earMesh = makeMesh(`alien_ear_${side}`, earGeo, matSkin);
        earMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();

        const browA = evalVinylHeadPoint(L.headH, sgn * 16, 28, -0.004 * S);
        const browB = evalVinylHeadPoint(L.headH, sgn * 38, 36, 0.002 * S);
        const browGeo = makeTaperedTube([browA, browB], [0.010 * S, 0.006 * S], 8, 8);
        const browMesh = makeMesh(`alien_brow_ridge_${side}`, browGeo, matSkin);
        browMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    if (headgearStyle === 'open_crest') {
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, {
            style: 'open_face', faceOpenHalfWDeg: 56, crownRidge: 0.022 * S, browPeak: 0.016 * S, napeFlare: 0.012 * S
        }), 0.12);
        const helmMesh = markNamedPart(makeMesh('alien_command_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const jewelPos = evalVinylHeadPoint(L.headH, 0, 44, 0.024 * S);
        const jewelGeo = makeBeveledExtrude([[0, 0.024 * S], [0.016 * S, 0], [0, -0.020 * S], [-0.016 * S, 0]], 0.014 * S, 0.004 * S);
        const jewelMesh = makeMesh('helm_forehead_jewel', jewelGeo, matCore, false);
        jewelMesh.position.set(jewelPos[0], L.headH * 0.46 + jewelPos[1], jewelPos[2]);
        jewelMesh.rotation.x = -0.35;
        trunk.headPivot.add(jewelMesh);
        jewelGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const finBase = evalVinylHeadPoint(L.headH, sgn * 48, 52, 0.006 * S);
            const finMid = [finBase[0] + sgn * 0.042 * S, finBase[1] + 0.062 * S, finBase[2] - 0.055 * S];
            const finTip = [finBase[0] + sgn * 0.066 * S, finBase[1] + 0.105 * S, finBase[2] - 0.115 * S];
            const finGeo = makeTaperedTube([finBase, finMid, finTip], [0.018 * S, 0.013 * S, 0.004 * S], 10, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
            const finMesh = makeMesh(`helm_crest_fin_${side}`, finGeo, matTrim);
            finMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(finMesh);
            finGeo.dispose();
        }
    } else if (headgearStyle === 'battle_visor') {
        const helmCfg = { style: 'combat_helm', faceOpenHalfWDeg: 54, chinGuard: true, crownRidge: 0.024 * S, browPeak: 0.016 * S };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('alien_battle_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotOffset = [0, 0.09 * S, 0.14 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotOffset[0], L.headH * 0.46 + visorPivotOffset[1], visorPivotOffset[2]
        ], { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] } });
        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored', pivotOrigin: visorPivotOffset });
        const visorMesh = markNamedPart(makeMesh('alien_tactical_visor', visorGeo, matVisor));
        visorPivot.add(visorMesh);
        visorGeo.dispose();

        const browSensorPos = evalVinylHeadPoint(L.headH, 0, 48, 0.024 * S);
        const sensorGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.4);
        const sensorMesh = makeMesh('helm_brow_sensor', sensorGeo, matCore, false);
        sensorMesh.position.set(browSensorPos[0], L.headH * 0.46 + browSensorPos[1], browSensorPos[2]);
        trunk.headPivot.add(sensorMesh);
        sensorGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const podPos = evalVinylHeadPoint(L.headH, sgn * 92, 6, 0.014 * S);
            const podGeo = makeLatheProfile([[0, -0.016 * S], [0.036 * S, -0.016 * S], [0.032 * S, 0.014 * S], [0, 0.014 * S]], 14);
            const podMesh = makeMesh(`helm_earpod_${side}`, podGeo, matTrim);
            podMesh.rotation.z = -sgn * Math.PI * 0.5;
            podMesh.position.set(podPos[0], L.headH * 0.46 + podPos[1], podPos[2]);
            trunk.headPivot.add(podMesh);
            podGeo.dispose();
        }
    } else {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const antBase = evalVinylHeadPoint(L.headH, sgn * 32, 58, -0.010 * S);
            const antMid = [antBase[0] + sgn * 0.036 * S, antBase[1] + 0.072 * S, antBase[2] - 0.024 * S];
            const antTip = [antBase[0] + sgn * 0.058 * S, antBase[1] + 0.118 * S, antBase[2] - 0.068 * S];
            const antGeo = makeTaperedTube([antBase, antMid, antTip], [0.014 * S, 0.009 * S, 0.006 * S], 10, 8);
            const antMesh = makeMesh(`alien_antenna_${side}`, antGeo, matSkin);
            antMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(antMesh);
            antGeo.dispose();

            const bulbGeo = makeLatheProfile([[0, -0.014 * S], [0.014 * S, 0], [0, 0.016 * S]], 10);
            const bulbMesh = makeMesh(`alien_antenna_bulb_${side}`, bulbGeo, matCore, false);
            bulbMesh.position.set(antTip[0], L.headH * 0.46 + antTip[1], antTip[2]);
            trunk.headPivot.add(bulbMesh);
            bulbGeo.dispose();
        }
        const commPos = evalVinylHeadPoint(L.headH, -86, 4, 0.008 * S);
        const commGeo = makeRoundedBox(0.024 * S, 0.054 * S, 0.044 * S, 0.007 * S, 2, 2.4);
        const commMesh = makeMesh('tactical_earpiece_r', commGeo, matArmor);
        commMesh.position.set(commPos[0], L.headH * 0.46 + commPos[1], commPos[2]);
        trunk.headPivot.add(commMesh);
        commGeo.dispose();

        const lensPos = evalVinylHeadPoint(L.headH, -22, -3, 0.024 * S);
        const lensGeo = makeRoundedBox(0.072 * S, 0.042 * S, 0.010 * S, 0.004 * S, 1, 2.4);
        const lensMesh = makeMesh('tactical_monocle_r', lensGeo, matCore, false);
        lensMesh.position.set(lensPos[0], L.headH * 0.46 + lensPos[1], lensPos[2]);
        lensMesh.rotation.y = -0.34;
        trunk.headPivot.add(lensMesh);
        lensGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.20, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`bicep_guard_${side}`, sleeveGeo, matArmor));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matArmor));
        bracerGeo.dispose();

        if (side === 'l') {
            const wristPadGeo = makeRoundedBox(0.036 * S, 0.062 * S, 0.022 * S, 0.006 * S, 1, 2.4);
            const wristPad = makeMesh('bracer_holo_pad_l', wristPadGeo, matTrim);
            wristPad.position.set(0.052 * S, -L.lowerArmLen * 0.52, 0.010 * S);
            arm.lowerAttachFrame.add(wristPad);
            wristPadGeo.dispose();

            const wristGlowGeo = makeRoundedBox(0.010 * S, 0.038 * S, 0.016 * S, 0.003 * S, 1, 2.4);
            const wristGlow = makeMesh('bracer_holo_strip_l', wristGlowGeo, matCore, false);
            wristGlow.position.set(0.068 * S, -L.lowerArmLen * 0.52, 0.010 * S);
            arm.lowerAttachFrame.add(wristGlow);
            wristGlowGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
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
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.70 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.88, 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.4);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matTrim);
            trimMesh.position.set(sgn * (pW * 0.38), 0.036 * S, 0);
            trimMesh.rotation.z = -sgn * 0.34;
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeBeveledExtrude([[0, 0], [0.052 * S, 0.018 * S], [0.034 * S, 0.072 * S], [0, 0.056 * S]], 0.014 * S, 0.004 * S);
                const finMesh = makeMesh(`pauldron_fin_${side}`, finGeo, matTrim);
                finMesh.position.set(sgn * (pW * 0.24), 0.042 * S, -0.007 * S);
                if (side === 'r') finMesh.rotation.y = Math.PI;
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_guard_${side}`, thighGeo, matArmor));
        thighGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.074 * S, 0.032 * S, 0.010 * S, 2, 2.4), 0.12);
        const kneeMesh = makeMesh(`kneepad_${side}`, kneeGeo, matTrim);
        kneeMesh.position.set(0, -0.016 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matSuit, hardware: matTrim }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW - 0.01 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPosL[0], pouchPosL[1], pouchPosL[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('thruster_fx', trunk.upperTorsoHost, [0, packY - L.packH * 0.46, packZ - 0.02 * S], [Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_thruster']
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