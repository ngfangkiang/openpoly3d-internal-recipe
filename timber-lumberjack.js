// Asset: timber_lumberjack | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: dwarf_veteran | Rig: biped_humanoid | Vinyl Chibi Woodsman with Beard, Suspenders & Logging Pack

export const meta = {
    id: 'timber_lumberjack',
    name: 'Timber Lumberjack',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'lumberjack', 'woodsman', 'veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_flannel', options: ['red_flannel', 'pine_warden', 'nordic_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.16, min: 0.94, max: 1.28, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'knit_beanie', options: ['knit_beanie', 'trapper_hat', 'bare_head'] },
        hasBackPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Flannel Woodsman', values: { colorway: 'red_flannel', accentColor: '', buildWidth: 1.16, headgearStyle: 'knit_beanie', hasBackPack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Sawman', values: { colorway: 'pine_warden', accentColor: '', buildWidth: 0.94, headgearStyle: 'bare_head', hasBackPack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Timber Boss', values: { colorway: 'nordic_frost', accentColor: '', buildWidth: 1.28, headgearStyle: 'trapper_hat', hasBackPack: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Camp Watch', values: { colorway: 'pine_warden', accentColor: '#FF9E2C', buildWidth: 1.16, headgearStyle: 'trapper_hat', hasBackPack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Trail Chopper', values: { colorway: 'red_flannel', accentColor: '#00E5FF', buildWidth: 1.06, headgearStyle: 'knit_beanie', hasBackPack: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['felling_double_axe', 'timber_log_stack', 'forest_camp_lantern', 'woodcutter_cabin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeVinylHead, makeHelmetShell, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, evalVinylHeadPoint, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_flannel', 'pine_warden', 'nordic_frost'], 'red_flannel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.28, 1.16);
    const headgearStyle = pick(options.headgearStyle, ['knit_beanie', 'trapper_hat', 'bare_head'], 'knit_beanie');
    const hasBackPack = options.hasBackPack !== undefined ? Boolean(options.hasBackPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasBackPack, nightMode, scale: S });

    const PALETTES = {
        red_flannel: {
            flannel: '#B8333D', vest: '#4E5746', denim: '#324863', leather: '#5A3A22',
            hat: '#C9423B', fur: '#E8DFD1', hair: '#4A2C1D', skin: '#F2C0A2',
            metal: '#D4A24C', wood: '#8F6039', glow: '#FF9E2C', eye: '#3B6E52'
        },
        pine_warden: {
            flannel: '#2F6F4E', vest: '#634A32', denim: '#2D3A4A', leather: '#4A2F1D',
            hat: '#C97B2E', fur: '#DFD6C5', hair: '#2E2520', skin: '#EDC0A0',
            metal: '#C99A44', wood: '#7E5230', glow: '#FF9E2C', eye: '#4E7A44'
        },
        nordic_frost: {
            flannel: '#3A5F8A', vest: '#3F4754', denim: '#2A3342', leather: '#4D3629',
            hat: '#7A3238', fur: '#EEF3F7', hair: '#5A3A28', skin: '#F5C8AE',
            metal: '#B8C4D0', wood: '#9C6B3F', glow: '#00E5FF', eye: '#2F6FD6'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.red_flannel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, buildWidth,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S, headCenterY: 0.42 * S * 0.46,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.202 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.048 * S,
        rEye: 0.062 * 0.42 * S, rBadge: 0.028 * S, rLantern: 0.032 * S, rLog: 0.038 * S
    });

    const matSkin = makeMat('mat_lj_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matFlannel = makeMat('mat_lj_flannel', 'cloth_accent', { color: pal.flannel, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_lj_vest', 'primary_surface', { color: pal.vest, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matDenim = makeMat('mat_lj_denim', 'primary_surface', { color: pal.denim, roughness: 0.86, metalness: 0.02, microKind: 'cloth' });
    const matLeather = makeMat('mat_lj_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matHat = makeMat('mat_lj_hat', 'cloth_accent', { color: pal.hat, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold' });
    const matFur = makeMat('mat_lj_fur', 'secondary_trim', { color: pal.fur, roughness: 0.92, metalness: 0.01, microKind: 'cloth' });
    const matHair = makeMat('mat_lj_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_lj_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matWood = makeMat('mat_lj_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark' });
    const matWoodCut = makeMat('mat_lj_wood_cut', 'wood_natural', { color: '#D8B484', roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matBlush = makeMat('mat_lj_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.01 });
    const matGlow = makeMat('mat_lj_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const guildPatchMat = makeCanvasDecal('mat_lj_guild_patch', (ctx, w, h) => {
        ctx.fillStyle = '#2B3A2E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#56A846';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.72, h * 0.56);
        ctx.lineTo(w * 0.28, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#8F6039';
        ctx.fillRect(w * 0.45, h * 0.56, w * 0.10, h * 0.18);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('TIMBER', w * 0.5, h * 0.84, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.74, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_flannel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lj_flannel) matByName.mat_lj_flannel.color.set(p.flannel);
        if (matByName.mat_lj_vest) matByName.mat_lj_vest.color.set(p.vest);
        if (matByName.mat_lj_denim) matByName.mat_lj_denim.color.set(p.denim);
        if (matByName.mat_lj_leather) matByName.mat_lj_leather.color.set(p.leather);
        if (matByName.mat_lj_hat) matByName.mat_lj_hat.color.set(p.hat);
        if (matByName.mat_lj_fur) matByName.mat_lj_fur.color.set(p.fur);
        if (matByName.mat_lj_hair) matByName.mat_lj_hair.color.set(p.hair);
        if (matByName.mat_lj_metal) matByName.mat_lj_metal.color.set(p.metal);
        if (matByName.mat_lj_wood) matByName.mat_lj_wood.color.set(p.wood);
        if (matByName.mat_lj_glow) {
            matByName.mat_lj_glow.color.set(g);
            setDayEmissive(matByName.mat_lj_glow, g, 0.28);
            setNightEmissive(matByName.mat_lj_glow, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDenim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matFlannel));
    trunk.torsoPivot.add(torsoMesh);

    const flannelGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('flannel_shirt', flannelGeo, matFlannel)));
    flannelGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.90, { openFrontDeg: 54, clearance: 0.016 * S, thickness: 0.016 * S, lapelFlare: 0.014 * S, hemFlare: 0.014 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('work_vest', vestGeo, matVest)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.002 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.020 * S, 0.009 * S, 2, 2.4);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleCoreGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const buckleCore = makeMesh('belt_buckle_core', buckleCoreGeo, matGlow, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.006 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const suspGeo = makeTorsoConformedStrap(
            torsoSpec,
            [sgn * 0.088 * S * buildWidth, 0.12 * S, L.torsoD * 0.5],
            [sgn * 0.068 * S * buildWidth, 0.12 * S, -L.torsoD * 0.5],
            { mode: 'over_shoulder', clearance: 0.036 * S, strapWidth: 0.028 * S, strapThick: 0.010 * S, inBackMountSpace: false }
        );
        trunk.torsoPivot.add(makeMesh(`suspender_${tag}`, suspGeo, matLeather));
        suspGeo.dispose();

        const clipPos = torsoSpec.evalOuterSurfaceAt(0.145 * S, sgn * 0.36, 0.006 * S);
        const clipGeo = makeRoundedBox(0.026 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const clipMesh = makeMesh(`suspender_clip_${tag}`, clipGeo, matMetal);
        clipMesh.position.set(clipPos[0], clipPos[1], clipPos[2]);
        clipMesh.rotation.y = sgn * 0.34;
        trunk.torsoPivot.add(clipMesh);
        clipGeo.dispose();
    }

    const yokePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.44, Math.PI, 0.004 * S);
    const yokeGeo = makeRoundedBox(0.086 * S, 0.072 * S, 0.022 * S, 0.010 * S, 2, 2.4);
    const yokeMesh = makeMesh('suspender_back_yoke', yokeGeo, matLeather);
    yokeMesh.position.set(yokePos[0], trunk.toUpperTorsoY(yokePos[1]), yokePos[2]);
    trunk.upperTorsoHost.add(yokeMesh);
    yokeGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [0.125 * S * buildWidth, L.torsoH * 0.88, 0.03 * S],
        [-0.145 * S * buildWidth, 0.13 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.040 * S, strapWidth: 0.032 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('tool_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.56, 0.006 * S);
    const badgeGeo = new THREE.CylinderGeometry(L.rBadge, L.rBadge, 0.012 * S, 16);
    badgeGeo.rotateX(Math.PI * 0.5);
    const badgeMesh = makeMesh('chest_guild_badge', badgeGeo, matMetal);
    badgeMesh.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgeMesh.rotation.y = 0.52;
    trunk.upperTorsoHost.add(badgeMesh);
    mountSurfaceDecal('guild_patch_decal', badgeMesh, guildPatchMat, [L.rBadge * 1.80, L.rBadge * 1.80], { face: '+z', shape: 'circle', surfaceOffset: 0.003 * S });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI * 0.48, -0.006 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.088 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_tool_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0] + 0.020 * S, pouchPos[1] - 0.015 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.062 * S, 0.038 * S, 0.092 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap', pouchFlapGeo, matVest);
    pouchFlap.position.set(pouchPos[0] + 0.024 * S, pouchPos[1] + 0.022 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] + 0.054 * S, pouchPos[1] + 0.006 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const whetPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI, -0.006 * S);
    const whetGeo = makeRoundedBox(0.095 * S, 0.058 * S, 0.044 * S, 0.010 * S, 2, 2.4);
    const whetMesh = makeMesh('belt_whetstone_case', whetGeo, matLeather);
    whetMesh.position.set(whetPos[0] - 0.035 * S, whetPos[1] - 0.008 * S, whetPos[2] - 0.014 * S);
    trunk.torsoPivot.add(whetMesh);
    whetGeo.dispose();

    const lantAnchor = torsoSpec.evalOuterSurfaceAt(0.082 * S, -Math.PI * 0.44, 0.012 * S);
    const lantX = lantAnchor[0] - 0.024 * S;
    const lantY = lantAnchor[1] - 0.058 * S;
    const lantZ = lantAnchor[2] + 0.008 * S;
    const lantStrapGeo = makeRoundedBox(0.020 * S, 0.048 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    const lantStrap = makeMesh('hip_lantern_strap', lantStrapGeo, matLeather);
    lantStrap.position.set(lantX + 0.010 * S, lantAnchor[1] - 0.012 * S, lantZ);
    trunk.torsoPivot.add(lantStrap);
    lantStrapGeo.dispose();

    const lantBaseGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 1.12, 0.016 * S], [L.rLantern * 0.92, 0.024 * S], [0, 0.024 * S]], 12);
    const lantBase = makeMesh('hip_lantern_base', lantBaseGeo, matMetal);
    lantBase.position.set(lantX, lantY - 0.038 * S, lantZ);
    trunk.torsoPivot.add(lantBase);
    lantBaseGeo.dispose();

    const lantCoreGeo = makeLatheProfile([[0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.80, 0.026 * S], [L.rLantern * 0.70, 0.052 * S], [0, 0.052 * S]], 12);
    const lantCore = markNamedPart(makeMesh('hip_lantern_core', lantCoreGeo, matGlow, false));
    lantCore.position.set(lantX, lantY - 0.016 * S, lantZ);
    trunk.torsoPivot.add(lantCore);
    lantCoreGeo.dispose();

    const lantCapGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.82, 0.020 * S], [L.rLantern * 0.35, 0.032 * S], [0, 0.034 * S]], 12);
    const lantCap = makeMesh('hip_lantern_cap', lantCapGeo, matMetal);
    lantCap.position.set(lantX, lantY + 0.034 * S, lantZ);
    trunk.torsoPivot.add(lantCap);
    lantCapGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.096 * S, 0.018 * S], [0.084 * S, 0.042 * S], [0.068 * S, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const collarMesh = makeMesh('shirt_collar', collarGeo, matFlannel);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.026 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: pal.eye, pupilShape: 'round', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -L.rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, scaleX: 1.3, scaleY: 0.72, scaleZ: 0.45 });
        const blushMesh = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    const browMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const b0 = evalVinylHeadPoint(L.headH, sgn * 10, 11, 0.006 * S);
        const b1 = evalVinylHeadPoint(L.headH, sgn * 22, 15, 0.008 * S);
        const b2 = evalVinylHeadPoint(L.headH, sgn * 34, 12, 0.004 * S);
        const browGeo = makeTaperedTube(
            [[b0[0], b0[1] + L.headCenterY, b0[2]], [b1[0], b1[1] + L.headCenterY, b1[2]], [b2[0], b2[1] + L.headCenterY, b2[2]]],
            [0.011 * S, 0.014 * S, 0.009 * S], 8, 8, { profile: 'd_trim', capEnds: true }
        );
        const browMesh = makeMesh(`eyebrow_${tag}`, browGeo, matHair);
        trunk.headPivot.add(browMesh);
        browMeshes.push({ mesh: browMesh, partRole: sgn > 0 ? 'brow_l' : 'brow_r' });
        browGeo.dispose();
    }

    const jawArcPts = [];
    const jawArcAz = [-76, -54, -30, 0, 30, 54, 76];
    const jawArcEl = [-16, -34, -48, -56, -48, -34, -16];
    for (let i = 0; i < jawArcAz.length; i++) {
        const pt = evalVinylHeadPoint(L.headH, jawArcAz[i], jawArcEl[i], 0.012 * S);
        jawArcPts.push([pt[0], pt[1] + L.headCenterY, pt[2]]);
    }
    const beardRimGeo = makeTaperedTube(jawArcPts, [0.022 * S, 0.036 * S, 0.048 * S, 0.056 * S, 0.048 * S, 0.036 * S, 0.022 * S], 18, 10, { profile: 'round', capEnds: true });
    const beardRim = markNamedPart(makeMesh('beard_jaw_wrap', beardRimGeo, matHair));
    trunk.headPivot.add(beardRim);
    beardRimGeo.dispose();

    const chinPt = evalVinylHeadPoint(L.headH, 0, -56, 0.016 * S);
    const beardSpadeGeo = makeRoundedBox(0.165 * S, 0.145 * S, 0.095 * S, 0.038 * S, 3, 2.3, 0.72);
    const beardSpade = markNamedPart(makeMesh('beard_chin_spade', beardSpadeGeo, matHair));
    beardSpade.position.set(0, chinPt[1] + L.headCenterY - 0.032 * S, chinPt[2] - 0.006 * S);
    beardSpade.rotation.x = 0.14;
    trunk.headPivot.add(beardSpade);
    beardSpadeGeo.dispose();

    const extraBeardMeshes = [
        ...browMeshes,
        { mesh: beardRim, partRole: 'beard' },
        { mesh: beardSpade, partRole: 'beard' }
    ];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const m0 = evalVinylHeadPoint(L.headH, sgn * 3, -24, 0.016 * S);
        const m1 = evalVinylHeadPoint(L.headH, sgn * 18, -28, 0.020 * S);
        const m2 = evalVinylHeadPoint(L.headH, sgn * 34, -34, 0.014 * S);
        const mustGeo = makeTaperedTube(
            [[m0[0], m0[1] + L.headCenterY, m0[2]], [m1[0], m1[1] + L.headCenterY, m1[2]], [m2[0], m2[1] + L.headCenterY, m2[2]]],
            [0.018 * S, 0.022 * S, 0.011 * S], 10, 8, { profile: 'round', capEnds: true }
        );
        const mustMesh = makeMesh(`mustache_${tag}`, mustGeo, matHair);
        trunk.headPivot.add(mustMesh);
        extraBeardMeshes.push({ mesh: mustMesh, partRole: 'beard' });
        mustGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle,
        extraFeatureMeshes: extraBeardMeshes
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'bare_head',
        hasAhoge: headgearStyle === 'bare_head'
    });
    hair.group.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'knit_beanie') {
        const beanieGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', expand: 1.07, crownExpand: 1.14, sideExpand: 1.07, backExpand: 1.09,
            wallThick: 0.018 * S, frontCutRatio: 0.24, sideCutRatio: 0.08, backCutRatio: -0.14
        });
        const beanieMesh = markNamedPart(makeMesh('knit_beanie_dome', beanieGeo, matHat));
        beanieMesh.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(beanieMesh);
        beanieGeo.dispose();

        const cuffPts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            const az = (ang * 180) / Math.PI;
            const el = 18 - Math.cos(ang) * 4;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.022 * S);
            cuffPts.push([pt[0], pt[1] + L.headCenterY, pt[2]]);
        }
        const beanieCuffGeo = makeTaperedTube(cuffPts, 0.026 * S, 24, 10, { closed: true, profile: 'round' });
        trunk.headPivot.add(makeMesh('knit_beanie_cuff', beanieCuffGeo, matHat));
        beanieCuffGeo.dispose();

        const pomGeo = makeSmoothBlob(0.052 * S, { wSeg: 14, hSeg: 10, amp: 0.008 * S, freq: 5.2, seed: 17 });
        const pomMesh = markNamedPart(makeMesh('knit_beanie_pom', pomGeo, matFur));
        pomMesh.position.set(0.026 * S, L.headCenterY + L.headH * 0.56, -0.032 * S);
        trunk.headPivot.add(pomMesh);
        pomGeo.dispose();
    } else if (headgearStyle === 'trapper_hat') {
        const trapperGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', expand: 1.08, crownExpand: 1.13, sideExpand: 1.08, backExpand: 1.10,
            wallThick: 0.020 * S, frontCutRatio: 0.20, sideCutRatio: 0.04, backCutRatio: -0.18
        });
        const trapperMesh = markNamedPart(makeMesh('trapper_hat_crown', trapperGeo, matHat));
        trapperMesh.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(trapperMesh);
        trapperGeo.dispose();

        const frontFurPt = evalVinylHeadPoint(L.headH, 0, 26, 0.028 * S);
        const frontFurGeo = makeRoundedBox(L.headRx * 1.48, 0.088 * S, 0.054 * S, 0.024 * S, 2, 2.3);
        const frontFur = makeMesh('trapper_front_fur', frontFurGeo, matFur);
        frontFur.position.set(0, frontFurPt[1] + L.headCenterY, frontFurPt[2]);
        frontFur.rotation.x = -0.18;
        trunk.headPivot.add(frontFur);
        frontFurGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const earPt = evalVinylHeadPoint(L.headH, sgn * 88, -6, 0.024 * S);
            const flapGeo = makeRoundedBox(0.040 * S, 0.145 * S, 0.092 * S, 0.016 * S, 2, 2.3);
            const flap = makeMesh(`trapper_earflap_${tag}`, flapGeo, matHat);
            flap.position.set(earPt[0], earPt[1] + L.headCenterY - 0.018 * S, earPt[2] - 0.008 * S);
            flap.rotation.z = sgn * 0.14;
            trunk.headPivot.add(flap);
            flapGeo.dispose();

            const liningGeo = makeRoundedBox(0.024 * S, 0.120 * S, 0.076 * S, 0.010 * S, 2, 2.3);
            const lining = makeMesh(`trapper_earfur_${tag}`, liningGeo, matFur);
            lining.position.set(earPt[0] - sgn * 0.012 * S, earPt[1] + L.headCenterY - 0.020 * S, earPt[2] - 0.008 * S);
            lining.rotation.z = sgn * 0.14;
            trunk.headPivot.add(lining);
            liningGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFlannel, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const rolledCuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.34, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.010 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, rolledCuffGeo, matVest));
        rolledCuffGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.44, yEndFrac: 0.92, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_guard_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const studGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const stud = makeMesh(`wrist_buckle_${side}`, studGeo, matMetal);
        stud.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.68, 0);
        arm.lowerAttachFrame.add(stud);
        studGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDenim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.074 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePadGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.28, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S });
        leg.lowerAttachFrame.add(makeMesh(`knee_patch_${side}`, kneePadGeo, matLeather));
        kneePadGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    if (hasBackPack) {
        const backAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, -0.008 * S);
        const packY = trunk.toUpperTorsoY(backAnchor[1]);
        const packZ = backAnchor[2] - 0.078 * S;

        const packGeo = makeRoundedBox(0.24 * S, 0.26 * S, 0.145 * S, 0.032 * S, 2, 2.3);
        const packMesh = markNamedPart(makeMesh('timber_pack_body', packGeo, matVest));
        packMesh.position.set(0, packY, packZ);
        trunk.upperTorsoHost.add(packMesh);
        packGeo.dispose();

        const flapGeo = makeRoundedBox(0.252 * S, 0.088 * S, 0.158 * S, 0.024 * S, 2, 2.3);
        const flapMesh = makeMesh('timber_pack_flap', flapGeo, matLeather);
        flapMesh.position.set(0, packY + 0.098 * S, packZ - 0.004 * S);
        trunk.upperTorsoHost.add(flapMesh);
        flapGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strapGeo = makeRoundedBox(0.026 * S, 0.17 * S, 0.018 * S, 0.005 * S, 2, 2.4);
            const strapMesh = makeMesh(`pack_strap_${tag}`, strapGeo, matLeather);
            strapMesh.position.set(sgn * 0.068 * S, packY + 0.010 * S, packZ - 0.072 * S);
            trunk.upperTorsoHost.add(strapMesh);
            strapGeo.dispose();

            const bklGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.022 * S, 0.005 * S, 2, 2.4);
            const bklMesh = makeMesh(`pack_buckle_${tag}`, bklGeo, matMetal);
            bklMesh.position.set(sgn * 0.068 * S, packY - 0.035 * S, packZ - 0.076 * S);
            trunk.upperTorsoHost.add(bklMesh);
            bklGeo.dispose();
        }

        const rollGeo = makeLatheProfile([[0, -0.14 * S], [0.048 * S, -0.14 * S], [0.052 * S, 0], [0.048 * S, 0.14 * S], [0, 0.14 * S]], 14);
        rollGeo.rotateZ(Math.PI * 0.5);
        const rollMesh = makeMesh('pack_wool_bedroll', rollGeo, matFlannel);
        rollMesh.position.set(0, packY + 0.165 * S, packZ + 0.006 * S);
        trunk.upperTorsoHost.add(rollMesh);
        rollGeo.dispose();

        for (const [idx, zOff] of [[0, -0.022 * S], [1, 0.022 * S]]) {
            const logLen = 0.30 * S;
            const logGeo = makeLatheProfile([[0, -logLen * 0.5], [L.rLog, -logLen * 0.5], [L.rLog * 1.04, 0], [L.rLog, logLen * 0.5], [0, logLen * 0.5]], 12);
            logGeo.rotateZ(Math.PI * 0.5);
            const logMesh = markNamedPart(makeMesh(`pack_firewood_log_${idx + 1}`, logGeo, matWood));
            logMesh.position.set(0.012 * S * (idx === 0 ? 1 : -1), packY - 0.132 * S, packZ + zOff);
            logMesh.rotation.y = idx === 0 ? 0.06 : -0.05;
            trunk.upperTorsoHost.add(logMesh);
            logGeo.dispose();

            for (const endSgn of [-1, 1]) {
                const capGeo = new THREE.CylinderGeometry(L.rLog * 0.86, L.rLog * 0.86, 0.008 * S, 10);
                capGeo.rotateZ(Math.PI * 0.5);
                const capMesh = makeMesh(`pack_log_cut_${idx + 1}_${endSgn > 0 ? 'l' : 'r'}`, capGeo, matWoodCut);
                capMesh.position.set(logMesh.position.x + endSgn * (logLen * 0.5 + 0.001 * S), logMesh.position.y, logMesh.position.z);
                trunk.upperTorsoHost.add(capMesh);
            }
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.08 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-L.torsoW * 0.54, 0.08 * S, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_melee', 'tool']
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