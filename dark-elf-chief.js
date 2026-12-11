// Asset: dark_elf_chief | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-Chibi Dark Elf Chief with articulated pointed ears, layered elven cuirass, asymmetric bandolier, tiered crescent pauldrons, and skinned royal cloak.

export const meta = {
    id: 'dark_elf_chief',
    name: 'Dark Elf Chief',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'boss_leader'],
    sceneTags: ['character', 'dark_elf', 'chief', 'fantasy', 'elven', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_dusk', options: ['obsidian_dusk', 'crimson_eclipse', 'moonlit_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'diadem_crown', options: ['diadem_crown', 'shadow_hood', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Chieftain',
            values: { colorway: 'obsidian_dusk', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'diadem_crown', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dusk Skirmisher',
            values: { colorway: 'obsidian_dusk', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Eclipse Warlord',
            values: { colorway: 'crimson_eclipse', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'diadem_crown', nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Moonlit Sovereign',
            values: { colorway: 'moonlit_frost', accentColor: '#FF3B6B', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'shadow_hood', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Shadow Stalker',
            values: { colorway: 'crimson_eclipse', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'shadow_hood', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['dark_elf_crescent_glaive', 'obsidian_runic_shield', 'shadow_panther_mount', 'elven_moon_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildHumanoidCape,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_dusk', 'crimson_eclipse', 'moonlit_frost'], 'obsidian_dusk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['diadem_crown', 'shadow_hood', 'bare_head'], 'diadem_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);
    const hasCape = pauldronsTier >= 2;

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_dusk: {
            tunic: '#2A2E3D', cape: '#4E2646', leather: '#3A3242',
            metal: '#A8B4C4', darkMetal: '#343A46', skin: '#746B84',
            hair: '#DCE3EE', gem: '#D946EF'
        },
        crimson_eclipse: {
            tunic: '#242530', cape: '#7D2335', leather: '#3B282E',
            metal: '#D4A24C', darkMetal: '#383238', skin: '#6A617A',
            hair: '#ECE8DF', gem: '#FF3B6B'
        },
        moonlit_frost: {
            tunic: '#232E47', cape: '#255B6E', leather: '#283244',
            metal: '#B8C8D8', darkMetal: '#2D3A4E', skin: '#6B7591',
            hair: '#E8F0FA', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_dusk;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.242 * S,
        hipY: 0.69 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.325 * S,
        lowerLegLen: 0.325 * S,
        soleH: 0.044 * S,
        rNeckTop: 0.055 * S,
        rNeckBot: 0.062 * S,
        rEye: 0.064 * 0.42 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_char_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_char_cape', 'cloth_accent', { color: pal.cape, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matDarkMetal = makeMat('mat_char_dark_metal', 'primary_surface', { color: pal.darkMetal, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.74 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_elven_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.darkMetal,
            primaryColor: pal.metal,
            accentColor: gemHex,
            transparentBg: true
        });
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });

    const matWarpaintDecal = makeCanvasDecal('mat_chief_warpaint', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.085;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.30);
        ctx.lineTo(w * 0.82, h * 0.52);
        ctx.moveTo(w * 0.28, h * 0.62);
        ctx.lineTo(w * 0.74, h * 0.74);
        ctx.stroke();
    }, { size: 128, roughness: 0.48, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_dusk;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_tunic) matByName.mat_char_tunic.color.set(p.tunic);
        if (matByName.mat_char_cape) matByName.mat_char_cape.color.set(p.cape);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_dark_metal) matByName.mat_char_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.30);
            setNightEmissive(matByName.mat_char_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.024 * S
    });
    const tunicMesh = markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic));
    trunk.torsoPivot.add(tunicMesh);
    tunicGeo.dispose();

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const chestPlate = markNamedPart(makeMesh('char_cuirass', chestPlateGeo, matDarkMetal));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    for (const [idx, ribFrac] of [0.34, 0.44].entries()) {
        const ribY = L.torsoH * ribFrac;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.016 * S, ribY + 0.016 * S, {
            isTrimBand: true, clearance: 0.010 * S, thickness: 0.010 * S
        });
        const ribMesh = markNamedPart(makeMesh(`cuirass_rib_${idx + 1}`, ribGeo, matMetal));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const coreSurface = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreSurface[0], trunk.toUpperTorsoY(coreSurface[1]), coreSurface[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const coreBezelGeo = makeLatheProfile([
        [0, -0.012 * S], [0.036 * S, -0.010 * S], [0.044 * S, 0.002 * S], [0.032 * S, 0.010 * S], [0, 0.010 * S]
    ], 12);
    const coreBezel = makeMesh('chest_core_bezel', coreBezelGeo, matMetal);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreGemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.052 * S, 0.022 * S, 0.009 * S, 2, 2.2), 0.14);
    const coreGem = markNamedPart(makeMesh('chest_core_gem', coreGemGeo, matGem, false));
    coreGem.position.set(0, 0, 0.006 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.003 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.058 * S, 0.022 * S, 0.010 * S, 2, 2.4), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.030 * S, 0.032 * S, 0.016 * S, 0.008 * S, 2, 2.2);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, Math.PI * 0.36, 0.006 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, -Math.PI * 0.38, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest', clearance: 0.008 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chief_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, claspU] of [0.35, 0.68].entries()) {
        const cY = L.torsoH * (0.90 - claspU * 0.62);
        const cAng = Math.PI * (0.36 - claspU * 0.74);
        const cPos = torsoSpec.evalOuterSurfaceAt(cY, cAng, 0.014 * S);
        const claspGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const clasp = makeMesh(`bandolier_clasp_${idx + 1}`, claspGeo, matMetal);
        clasp.position.set(cPos[0], cPos[1], cPos[2]);
        clasp.rotation.y = cAng;
        trunk.torsoPivot.add(clasp);
        claspGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, -Math.PI * 0.44, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.054 * S, 0.072 * S, 0.038 * S, 0.012 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_relic_pouch_r', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.y = -Math.PI * 0.44;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.042 * S, 0.008 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_clasp_r', pouchFlapGeo, matMetal);
    pouchFlap.position.set(pouchPos[0], pouchPos[1] + 0.024 * S, pouchPos[2]);
    pouchFlap.rotation.y = -Math.PI * 0.44;
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const frontTabardGeo = makeCurvedPatch(0.145 * S, 0.24 * S, 0.014 * S, 1.8 / (0.145 * S), 0.35 / (0.24 * S), { oval: 0.25 });
    const frontTabard = markNamedPart(makeMesh('waist_front_tabard', frontTabardGeo, matCape));
    frontTabard.position.set(0, -0.08 * S, hipSlice.rz + 0.024 * S);
    frontTabard.rotation.x = -0.06;
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.095 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.2);
    const tabardTrim = makeMesh('tabard_hem_trim', tabardTrimGeo, matMetal);
    tabardTrim.position.set(0, -0.175 * S, hipSlice.rz + 0.032 * S);
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    const backPanelPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.006 * S);
    const backCrestGeo = makeLatheProfile([
        [0, -0.008 * S], [0.062 * S, -0.008 * S], [0.068 * S, 0.004 * S], [0.054 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const backCrestDisc = makeMesh('back_insignia_plate', backCrestGeo, matDarkMetal);
    backCrestDisc.position.set(backPanelPos[0], trunk.toUpperTorsoY(backPanelPos[1]), backPanelPos[2] - 0.004 * S);
    backCrestDisc.rotation.x = -Math.PI * 0.5;
    trunk.upperTorsoHost.add(backCrestDisc);
    backCrestGeo.dispose();

    mountSurfaceDecal('back_elven_crest', backCrestDisc, matCrestDecal, [0.095 * S, 0.095 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: backCrestDisc
    });

    const collarGeo = makeLatheProfile([
        [0, -0.018 * S], [0.072 * S, -0.018 * S], [0.082 * S, 0.016 * S],
        [0.074 * S, 0.036 * S], [0.064 * S, 0.036 * S], [0, 0.024 * S]
    ], 18);
    const highCollar = makeMesh('elven_neck_collar', collarGeo, matDarkMetal);
    highCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), -0.006 * S);
    trunk.upperTorsoHost.add(highCollar);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeckTop, L.rNeckBot, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });
    }

    const cheekMarkHost = new THREE.Object3D();
    snapToSurface(cheekMarkHost, headMesh, {
        parent: trunk.headPivot, azimuthDeg: -34, elevationDeg: -12, normalOffset: 0.003 * S
    });
    const warpaintGeo = makeCurvedPatch(0.052 * S, 0.034 * S, 0.002 * S, 1.4 / (0.052 * S), 0.6 / (0.034 * S));
    const warpaintMesh = makeMesh('chief_cheek_mark_r', warpaintGeo, matWarpaintDecal, false);
    cheekMarkHost.add(warpaintMesh);
    warpaintGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-12, 12], z: [-14, 14] }
        });
        const earPts = [
            [0, 0, 0],
            [sgn * 0.052 * S, 0.014 * S, -0.016 * S],
            [sgn * 0.112 * S, 0.036 * S, -0.038 * S],
            [sgn * 0.156 * S, 0.056 * S, -0.054 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.022 * S, 0.020 * S, 0.012 * S, 0.003 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.45, widthHint: [0, 1, 0]
        });
        earPivot.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.015 * S, 0.0035 * S, 6, 12);
            const earCuff = makeMesh('elf_ear_cuff_l', cuffGeo, matMetal);
            earCuff.position.set(sgn * 0.078 * S, 0.024 * S, -0.026 * S);
            earCuff.rotation.set(0.25, 0.85, 0.2);
            earPivot.add(earCuff);
            cuffGeo.dispose();
        }
    }

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        underHelmet: headgearStyle === 'shadow_hood', hasAhoge: false
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'diadem_crown') {
        const bandPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -92 + (184 * i) / 12;
            const el = 34 - Math.abs(az) * 0.14;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.014 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.012 * S, 20, 8, { profile: 'd_trim', aspect: 1.5, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('chief_diadem_band', bandGeo, matMetal)));
        bandGeo.dispose();

        const spireSpecs = [
            { az: 0, h: 0.105 * S, r: 0.018 * S, leanZ: 0.016 * S },
            { az: 34, h: 0.082 * S, r: 0.013 * S, leanZ: -0.012 * S },
            { az: -34, h: 0.082 * S, r: 0.013 * S, leanZ: -0.012 * S }
        ];
        for (const [idx, sp] of spireSpecs.entries()) {
            const base = evalVinylHeadPoint(L.headH, sp.az, 33, 0.014 * S);
            const bx = base[0], by = L.headH * 0.46 + base[1], bz = base[2];
            const sgnX = sp.az === 0 ? 0 : Math.sign(sp.az);
            const spirePts = [
                [bx, by - 0.008 * S, bz],
                [bx + sgnX * 0.012 * S, by + sp.h * 0.55, bz + sp.leanZ * 0.4],
                [bx + sgnX * 0.028 * S, by + sp.h, bz + sp.leanZ]
            ];
            const spireGeo = makeTaperedTube(spirePts, [sp.r, sp.r * 0.65, 0.003 * S], 8, 6, {
                profile: 'blade_lock', widthHint: [1, 0, 0]
            });
            trunk.headPivot.add(makeMesh(`diadem_spire_${idx + 1}`, spireGeo, idx === 0 ? matDarkMetal : matMetal));
            spireGeo.dispose();
        }

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 32, 0.024 * S);
        const crownGemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.2), 0.14);
        const crownGem = makeMesh('diadem_center_gem', crownGemGeo, matGem, false);
        crownGem.position.set(browGemPt[0], L.headH * 0.46 + browGemPt[1], browGemPt[2]);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    } else if (headgearStyle === 'shadow_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl',
            browPeak: 0.044 * S,
            browOverhang: 0.034 * S,
            tailLength: 0.18 * S,
            faceOpenHalfWDeg: 52
        });
        const hoodMesh = markNamedPart(makeMesh('chief_shadow_hood', hoodGeo, matCape));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodGemPt = evalVinylHeadPoint(L.headH, 0, 42, 0.052 * S);
        const hoodBroochGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.2);
        const hoodBrooch = makeMesh('hood_brow_gem', hoodBroochGeo, matGem, false);
        hoodBrooch.position.set(hoodGemPt[0], L.headH * 0.46 + hoodGemPt[1], hoodGemPt[2]);
        trunk.headPivot.add(hoodBrooch);
        hoodBroochGeo.dispose();
    } else {
        const pinPt = evalVinylHeadPoint(L.headH, 42, 36, 0.018 * S);
        const hairPinGeo = makeRoundedBox(0.042 * S, 0.016 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const hairPin = makeMesh('elven_hair_clasp_l', hairPinGeo, matMetal);
        hairPin.position.set(pinPt[0], L.headH * 0.46 + pinPt[1], pinPt[2]);
        hairPin.rotation.y = 0.72;
        trunk.headPivot.add(hairPin);
        hairPinGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.057 * S, rJoint: 0.047 * S, rEnd: 0.041 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.86,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`elven_vambrace_${side}`, bracerGeo, matDarkMetal)));
        bracerGeo.dispose();

        const trimCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.24,
            clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.010 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_trim_${side}`, trimCuffGeo, matMetal));
        trimCuffGeo.dispose();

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
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.132 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.70 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matDarkMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeCurvedPatch(pW * 1.04, 0.026 * S, 0.024 * S, 2.5 / Math.max(0.05, pW), 0.8 / (0.026 * S));
            const rimMesh = makeMesh(`pauldron_rim_${side}`, rimGeo, matMetal);
            rimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            rimMesh.position.set(sgn * (pW * 0.42), 0.012 * S, 0);
            pPivot.add(rimMesh);
            rimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finPts = [
                    [sgn * 0.024 * S, 0.030 * S, 0],
                    [sgn * 0.072 * S, 0.088 * S, -0.012 * S],
                    [sgn * 0.118 * S, 0.135 * S, -0.028 * S]
                ];
                const finGeo = makeTaperedTube(finPts, [0.018 * S, 0.013 * S, 0.003 * S], 8, 6, {
                    profile: 'blade_lock', widthHint: [0, 0, 1]
                });
                pPivot.add(makeMesh(`pauldron_crest_${side}`, finGeo, matMetal));
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.74,
            clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_guard_${side}`, cuisseGeo, matDarkMetal));
        cuisseGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.064 * S, 0.026 * S, 0.010 * S, 2, 2.2), 0.12);
        const kneeGuard = makeMesh(`knee_crest_${side}`, kneeGeo, matMetal);
        kneeGuard.position.set(0, -0.020 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDarkMetal, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S,
            style: 'full_cape',
            length: 0.72 * S,
            flareZ: -0.11 * S,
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
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.04 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.085 * S, 0.05 * S, 0.06 * S], [0, 0.45, 0], {
        accepts: ['pickup', 'tome']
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