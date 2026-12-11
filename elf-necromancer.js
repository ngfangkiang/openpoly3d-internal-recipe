// Asset: elf_necromancer | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'elf_necromancer',
    name: 'Elf Necromancer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'elf', 'necromancer', 'mage', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soul_obsidian', options: ['soul_obsidian', 'crimson_lich', 'ashen_wraith'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hooded_cowl', options: ['hooded_cowl', 'bone_circlet', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Soul Obsidian', values: { colorway: 'soul_obsidian', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'hooded_cowl', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ashen Initiate', values: { colorway: 'ashen_wraith', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Archlich', values: { colorway: 'crimson_lich', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'hooded_cowl', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spectral Ritual', values: { colorway: 'soul_obsidian', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'bone_circlet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blood Circlet', values: { colorway: 'crimson_lich', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'bone_circlet', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['necromancer_skull_staff', 'arcane_soul_grimoire', 'bone_wing_mantle', 'cursed_graveyard_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soul_obsidian', 'crimson_lich', 'ashen_wraith'], 'soul_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['hooded_cowl', 'bone_circlet', 'none'], 'hooded_cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        soul_obsidian: { robe: '#2B2E42', leather: '#463834', bone: '#E4DAC8', metal: '#C6A45C', skin: '#EBD8CE', hair: '#D6DFEA', sole: '#232632', gem: '#38E8A8' },
        crimson_lich: { robe: '#5B2336', leather: '#382628', bone: '#E6D9C2', metal: '#D4A24C', skin: '#F0D5C6', hair: '#3B2F47', sole: '#241B20', gem: '#FF3B6B' },
        ashen_wraith: { robe: '#444E5E', leather: '#2E3440', bone: '#EBF0F2', metal: '#B4C2D0', skin: '#E6D8D4', hair: '#C8D4E2', sole: '#20242C', gem: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.soul_obsidian;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.33 * S * buildWidth, torsoD: 0.235 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rHalo: 0.165 * S
    });

    const matSkin = makeMat('mat_necro_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRobe = makeMat('mat_necro_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_necro_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_necro_bone', 'stone_mineral', { color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_necro_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_necro_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_necro_sole', 'secondary_trim', { color: pal.sole, roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matBlush = makeMat('mat_necro_blush', 'organic_skin', { color: '#E88B98', roughness: 0.48, metalness: 0.0 });
    const matSoulGem = makeMat('mat_necro_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_necro_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1E1D2A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.64);
        ctx.lineTo(cx + rad * 0.52, cy + rad * 0.38);
        ctx.lineTo(cx - rad * 0.52, cy + rad * 0.38);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + rad * 0.06, rad * 0.22, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18, nightEmissive: gemHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soul_obsidian;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_necro_robe) matByName.mat_necro_robe.color.set(p.robe);
        if (matByName.mat_necro_leather) matByName.mat_necro_leather.color.set(p.leather);
        if (matByName.mat_necro_bone) matByName.mat_necro_bone.color.set(p.bone);
        if (matByName.mat_necro_metal) matByName.mat_necro_metal.color.set(p.metal);
        if (matByName.mat_necro_skin) matByName.mat_necro_skin.color.set(p.skin);
        if (matByName.mat_necro_hair) matByName.mat_necro_hair.color.set(p.hair);
        if (matByName.mat_necro_sole) matByName.mat_necro_sole.color.set(p.sole);
        if (matByName.mat_necro_gem) {
            matByName.mat_necro_gem.color.set(g);
            setDayEmissive(matByName.mat_necro_gem, g, 0.30);
            setNightEmissive(matByName.mat_necro_gem, g, 1.40);
        }
        if (matByName.mat_necro_rune_decal) {
            setDayEmissive(matByName.mat_necro_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_necro_rune_decal, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.195 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 24, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('necromancer_robe', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const corsetGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.86, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.014 * S
    });
    const corsetMesh = markNamedPart(makeMesh('bone_corset', corsetGeo, matLeather));
    corsetMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(corsetMesh);
    corsetGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ribY = L.torsoH * (0.52 + i * 0.11);
        for (const sgn of [-1, 1]) {
            const p0 = torsoSpec.evalOuterSurfaceAt(ribY, sgn * 0.14, 0.004 * S);
            const p1 = torsoSpec.evalOuterSurfaceAt(ribY + 0.012 * S, sgn * 0.62, 0.006 * S);
            const p2 = torsoSpec.evalOuterSurfaceAt(ribY - 0.004 * S, sgn * 1.02, 0.002 * S);
            const ribGeo = makeTaperedTube([p0, p1, p2], [0.012 * S, 0.009 * S, 0.005 * S], 8, 6, { profile: 'd_trim' });
            const ribMesh = makeMesh(`chest_rib_${sgn > 0 ? 'l' : 'r'}_${i}`, ribGeo, matBone);
            ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
            trunk.upperTorsoHost.add(ribMesh);
            ribGeo.dispose();
        }
    }

    const medalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0, 0.006 * S);
    const medalGeo = makeLatheProfile([
        [0, -0.008 * S], [0.036 * S, -0.008 * S], [0.042 * S, 0.0], [0.038 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const chestMedallion = makeMesh('chest_sigil_medallion', medalGeo, matMetal);
    chestMedallion.rotation.x = Math.PI * 0.5;
    chestMedallion.position.set(medalPos[0], trunk.toUpperTorsoY(medalPos[1]), medalPos[2]);
    trunk.upperTorsoHost.add(chestMedallion);
    medalGeo.dispose();
    mountSurfaceDecal('chest_sigil_decal', chestMedallion, matRuneDecal, [0.064 * S, 0.064 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, -0.82, 0.004 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        inBackMountSpace: false, clearance: 0.008 * S, strapWidth: 0.032 * S, strapThick: 0.009 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.004 * S);
    const buckleFrame = makeMesh('belt_skull_buckle', makeRoundedBox(0.062 * S, 0.054 * S, 0.024 * S, 0.010 * S, 2, 2.4), matBone);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    const buckleGem = makeMesh('belt_buckle_gem', new THREE.OctahedronGeometry(0.016 * S, 0), matSoulGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1] + 0.002 * S, bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);

    const phylPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, 1.38, 0.022 * S);
    const phylCapGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.022 * S], [0, 0.026 * S]], 10);
    const phylCap = makeMesh('belt_phylactery_cap', phylCapGeo, matMetal);
    phylCap.position.set(phylPos[0], phylPos[1] + 0.015 * S, phylPos[2]);
    trunk.torsoPivot.add(phylCap);
    phylCapGeo.dispose();
    const phylCoreGeo = makeLatheProfile([[0, -0.048 * S], [0.018 * S, -0.028 * S], [0.022 * S, 0.0], [0.015 * S, 0.016 * S], [0, 0.016 * S]], 10);
    const phylCore = makeMesh('belt_phylactery_core', phylCoreGeo, matSoulGem, false);
    phylCore.position.set(phylPos[0], phylPos[1], phylPos[2]);
    trunk.torsoPivot.add(phylCore);
    phylCoreGeo.dispose();

    const scrollPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -1.45, 0.018 * S);
    const scrollTube = makeMesh('belt_scroll_case', makeRoundedBox(0.036 * S, 0.036 * S, 0.11 * S, 0.014 * S, 2, 2.4), matBone);
    scrollTube.position.set(scrollPos[0], scrollPos[1], scrollPos[2]);
    scrollTube.rotation.set(0.28, 0.22, -0.15);
    trunk.torsoPivot.add(scrollTube);

    const robePivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.012 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 35], y: [-18, 18], z: [-18, 18] }
    });
    const robeSheetGeo = makeSubdividedSheet(pelvisW * 1.18, 0.52 * S, 0.014 * S, {
        segX: 10, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.34,
        curveZ: -0.055 * S, wrapCurvX: 1.35, pleatAmp: 0.012 * S, pleatCount: 4, centered: false
    });
    const robeRig = bindAutoSkinByAxis('necromancer_coattail', robeSheetGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robePivot
    });
    robeSheetGeo.dispose();
    robeRig.bones.forEach((b) => registerJoint(b, {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-10, 30], y: [-16, 16], z: [-16, 16] }
    }));

    const backHubPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, 0.008 * S);
    const backHubY = trunk.toUpperTorsoY(backHubPos[1]);
    const backHub = makeMesh('back_reliquary_hub', makeRoundedBox(0.09 * S, 0.11 * S, 0.036 * S, 0.012 * S, 2, 2.4), matMetal);
    backHub.position.set(0, backHubY, backHubPos[2]);
    trunk.upperTorsoHost.add(backHub);

    const haloCenterZ = backHubPos[2] - 0.042 * S;
    const haloCenterY = backHubY + 0.075 * S;
    makeStrutBetween('back_halo_strut', [0, backHubY, backHubPos[2] + 0.012 * S], [0, haloCenterY, haloCenterZ + 0.008 * S], [0.014 * S, 0.011 * S], matMetal, {
        embed: 0.010 * S, parent: trunk.upperTorsoHost
    });
    const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, haloCenterY, haloCenterZ], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 10, spinAxis: 'z' }
    });
    const haloPts = [];
    for (let i = 0; i <= 20; i++) {
        const ang = (i / 20) * Math.PI * 2;
        haloPts.push([Math.cos(ang) * L.rHalo, Math.sin(ang) * L.rHalo, 0]);
    }
    const haloRingGeo = makeTaperedTube(haloPts, 0.011 * S, 24, 8, { closed: true, profile: 'd_trim' });
    haloPivot.add(markNamedPart(makeMesh('dorsal_rune_halo', haloRingGeo, matMetal)));
    haloRingGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const px = Math.cos(ang) * L.rHalo;
        const py = Math.sin(ang) * L.rHalo;
        const prongGeo = makeTaperedTube([[px * 0.92, py * 0.92, 0], [px * 1.24, py * 1.24, -0.006 * S]], [0.010 * S, 0.003 * S], 6, 6, { profile: 'blade_lock' });
        haloPivot.add(makeMesh(`halo_bone_prong_${i}`, prongGeo, matBone));
        prongGeo.dispose();
        if (i % 2 === 0) {
            const hGem = makeMesh(`halo_soul_pip_${i}`, new THREE.OctahedronGeometry(0.013 * S, 0), matSoulGem, false);
            hGem.position.set(px, py, -0.008 * S);
            haloPivot.add(hGem);
        }
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.088 * S, 0.025 * S], [0.104 * S, 0.068 * S],
        [0.090 * S, 0.072 * S], [0.076 * S, 0.026 * S], [0.062 * S, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const highCollar = markNamedPart(makeMesh('necromancer_collar', collarGeo, matRobe));
    highCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), -0.006 * S);
    trunk.upperTorsoHost.add(highCollar);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, -5, -0.014 * S);
        const earMid = [earRoot[0] + sgn * 0.068 * S, earRoot[1] + 0.018 * S, earRoot[2] - 0.028 * S];
        const earTip = [earRoot[0] + sgn * 0.138 * S, earRoot[1] + 0.052 * S, earRoot[2] - 0.062 * S];
        const earGeo = makeTaperedTube([earRoot, earMid, earTip], [0.024 * S, 0.015 * S, 0.004 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.72, normalHint: [0, 1, 0]
        });
        const earMesh = markNamedPart(makeMesh(`elf_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin));
        earMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();
        if (sgn > 0) {
            const cuffRing = makeMesh('elf_ear_cuff_l', new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12), matMetal);
            cuffRing.position.set(earMid[0], earMid[1] + L.headH * 0.46, earMid[2]);
            cuffRing.rotation.set(0.3, Math.PI * 0.42, 0.35);
            trunk.headPivot.add(cuffRing);
        }
    }

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.022 * S, 8, 6), matBlush, false);
        blushMesh.scale.set(1.25, 0.65, 0.35);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle !== 'hooded_cowl', underHelmet: headgearStyle === 'hooded_cowl'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'hooded_cowl') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.024 * S, tailLength: 0.14 * S, tailDroop: 0.05 * S
        });
        const hoodMesh = markNamedPart(makeMesh('necromancer_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 44, 0.036 * S);
        const browClasp = makeMesh('hood_brow_clasp', makeRoundedBox(0.044 * S, 0.036 * S, 0.022 * S, 0.008 * S, 2, 2.4), matBone);
        browClasp.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        trunk.headPivot.add(browClasp);
        const browGem = makeMesh('hood_brow_gem', new THREE.OctahedronGeometry(0.013 * S, 0), matSoulGem, false);
        browGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2] + 0.012 * S);
        trunk.headPivot.add(browGem);
    } else if (headgearStyle === 'bone_circlet') {
        const bandPts = [];
        for (let i = -6; i <= 6; i++) {
            bandPts.push(evalVinylHeadPoint(L.headH, i * 15, 28, 0.018 * S));
        }
        const circletGeo = makeTaperedTube(bandPts, 0.011 * S, 20, 8, { profile: 'd_trim' });
        const circletMesh = markNamedPart(makeMesh('bone_circlet_band', circletGeo, matMetal));
        circletMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(circletMesh);
        circletGeo.dispose();

        for (const [idx, az] of [-26, 0, 26].entries()) {
            const basePt = evalVinylHeadPoint(L.headH, az, 30, 0.016 * S);
            const tipH = az === 0 ? 0.072 * S : 0.048 * S;
            const spikeGeo = makeTaperedTube([
                basePt,
                [basePt[0] * 1.06, basePt[1] + tipH * 0.55, basePt[2] + 0.010 * S],
                [basePt[0] * 1.12, basePt[1] + tipH, basePt[2] + 0.004 * S]
            ], [0.014 * S, 0.009 * S, 0.003 * S], 8, 6, { profile: 'blade_lock' });
            const spike = makeMesh(`circlet_bone_spike_${idx}`, spikeGeo, matBone);
            spike.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(spike);
            spikeGeo.dispose();
        }
        const cGemPt = evalVinylHeadPoint(L.headH, 0, 36, 0.028 * S);
        const cGem = makeMesh('circlet_soul_gem', new THREE.OctahedronGeometry(0.016 * S, 0), matSoulGem, false);
        cGem.position.set(cGemPt[0], cGemPt[1] + L.headH * 0.46, cGemPt[2]);
        trunk.headPivot.add(cGem);
    } else {
        const pinPt = evalVinylHeadPoint(L.headH, 42, 32, 0.022 * S);
        const hairPin = makeMesh('bone_hairpin_l', makeRoundedBox(0.048 * S, 0.018 * S, 0.016 * S, 0.006 * S, 2, 2.4), matBone);
        hairPin.position.set(pinPt[0], pinPt[1] + L.headH * 0.46, pinPt[2]);
        hairPin.rotation.set(0.15, 0.55, -0.25);
        trunk.headPivot.add(hairPin);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.022 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const wristTrim = makeMesh(`wrist_trim_${side}`, new THREE.TorusGeometry(0.054 * S, 0.007 * S, 6, 14), matMetal);
        wristTrim.rotation.x = Math.PI * 0.5;
        wristTrim.position.set(0, -L.lowerArmLen * 0.78, 0);
        arm.lowerAttachFrame.add(wristTrim);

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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRim = makeMesh(`pauldron_trim_${side}`, makeRoundedBox(0.036 * S, 0.020 * S, 0.10 * S, 0.006 * S, 2, 2.4), matMetal);
            pRim.position.set(sgn * (pW * 0.46), 0.034 * S, 0);
            pRim.rotation.z = -sgn * 0.38;
            pPivot.add(pRim);

            if (pauldronsTier >= 3) {
                const hornGeo = makeTaperedTube([
                    [sgn * (pW * 0.36), 0.036 * S, 0],
                    [sgn * (pW * 0.68), 0.088 * S, -0.012 * S],
                    [sgn * (pW * 0.84), 0.132 * S, -0.026 * S]
                ], [0.018 * S, 0.012 * S, 0.004 * S], 8, 6, { profile: 'blade_lock' });
                pPivot.add(makeMesh(`pauldron_spike_${side}`, hornGeo, matBone));
                hornGeo.dispose();

                const pGem = makeMesh(`pauldron_gem_${side}`, new THREE.OctahedronGeometry(0.014 * S, 0), matSoulGem, false);
                pGem.position.set(sgn * (pW * 0.48), 0.044 * S, 0.024 * S);
                pPivot.add(pGem);
            }
        }
    }

    const legLimitsScale = roleProfile.limitsScale || 0.85;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-Math.round(34 * legLimitsScale), Math.round(34 * legLimitsScale)], y: [-20, 20], z: [-18, 18] }
        };
        registerJoint(leg.upperBone, upSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.072 * S, 0.068 * S, 0.016 * S, 8.0 / S, 4.0 / S, { oval: 0.78 }), 0.10);
        const kneeGuard = makeMesh(`knee_bone_guard_${side}`, kneeGeo, matBone);
        kneeGuard.position.set(0, -0.012 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.07 * S, 0.04 * S], [0, Math.PI * 0.4, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW + 0.03 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.14 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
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