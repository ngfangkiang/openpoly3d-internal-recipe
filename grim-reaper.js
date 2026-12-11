// Asset: grim_reaper | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi hooded Grim Reaper with conformed layered robe, bone rib harness, soul lantern, and skinned cape.
// Unified biped_humanoid hybrid skeleton (lite_11 / standard_15), facial morphs, and blind-plug equipment sockets.

export const meta = {
    id: 'grim_reaper',
    name: 'Grim Reaper',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'reaper', 'undead', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_soul', options: ['obsidian_soul', 'crimson_wraith', 'frost_lich'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'deep_cowl', options: ['deep_cowl', 'horned_cowl', 'hoodless_skull'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Reaper', values: { colorway: 'obsidian_soul', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'deep_cowl', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Acolyte', values: { colorway: 'obsidian_soul', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'deep_cowl', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Harbinger', values: { colorway: 'crimson_wraith', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'horned_cowl', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Soul Harvest', values: { colorway: 'frost_lich', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'horned_cowl', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowned Wraith', values: { colorway: 'crimson_wraith', accentColor: '#FF3B6B', buildWidth: 0.94, pauldronsTier: 3, headgearStyle: 'hoodless_skull', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['grim_soul_scythe', 'spectral_lantern_prop', 'gothic_graveyard_gate', 'shadow_wraith_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal, snapToSurface, evalVinylHeadPoint,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildHumanoidCape,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_soul', 'crimson_wraith', 'frost_lich'], 'obsidian_soul');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['deep_cowl', 'horned_cowl', 'hoodless_skull'], 'deep_cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_soul: { robe: '#2A2F3A', trim: '#3D3532', metal: '#9AA4B2', bone: '#E8DFD0', shadow: '#222630', soul: '#00E5FF' },
        crimson_wraith: { robe: '#6E2230', trim: '#3A2628', metal: '#D4A24C', bone: '#EADAC8', shadow: '#241E24', soul: '#FF3B6B' },
        frost_lich: { robe: '#253650', trim: '#2A3342', metal: '#B8C8DC', bone: '#DDE8F2', shadow: '#1C2432', soul: '#40F0C8' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_soul;
    const soulHex = resolveHex(accentColor, pal.soul);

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
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.068 * 0.42 * S,
        rLantern: 0.044 * S
    });

    const matBone = makeMat('mat_reaper_bone', 'organic_skin', { color: pal.bone, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matShadow = makeMat('mat_reaper_shadow', 'primary_surface', { color: pal.shadow, roughness: 0.88, metalness: 0.02, aoBottom: 0.72 });
    const matRobe = makeMat('mat_reaper_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_reaper_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_reaper_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matGlass = makeMat('mat_reaper_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false });
    const matSoul = makeMat('mat_reaper_soul', 'emissive_core', {
        color: soulHex, roughness: 0.12, metalness: 0.10,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.40 : 0.35,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.35, nightEmissive: soulHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_reaper_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1E232E';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = soulHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.lineTo(cx + rad * 0.42, cy);
        ctx.lineTo(cx, cy + rad * 0.62);
        ctx.lineTo(cx - rad * 0.42, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = soulHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.15, emissive: soulHex, dayEmissive: soulHex, dayEmissiveIntensity: 0.25, nightEmissive: soulHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_soul;
        const sHex = rHex(applied.accentColor, p.soul);
        if (matByName.mat_reaper_robe) matByName.mat_reaper_robe.color.set(p.robe);
        if (matByName.mat_reaper_trim) matByName.mat_reaper_trim.color.set(p.trim);
        if (matByName.mat_reaper_metal) matByName.mat_reaper_metal.color.set(p.metal);
        if (matByName.mat_reaper_bone) matByName.mat_reaper_bone.color.set(p.bone);
        if (matByName.mat_reaper_shadow) matByName.mat_reaper_shadow.color.set(p.shadow);
        if (matByName.mat_reaper_soul) {
            matByName.mat_reaper_soul.color.set(sHex);
            setDayEmissive(matByName.mat_reaper_soul, sHex, 0.35);
            setNightEmissive(matByName.mat_reaper_soul, sHex, 1.40);
        }
        if (matByName.mat_reaper_sigil) {
            setDayEmissive(matByName.mat_reaper_sigil, sHex, 0.25);
            setNightEmissive(matByName.mat_reaper_sigil, sHex, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('reaper_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.95, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.028 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('reaper_robe_tunic', robeGeo, matRobe)));
    robeGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.90, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S });
    const cuirassMesh = markNamedPart(makeMesh('reaper_rib_harness', cuirassGeo, matMetal));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ribY = L.torsoH * (0.56 + i * 0.11);
        for (const sgn of [-1, 1]) {
            const p0 = torsoSpec.evalOuterSurfaceAt(ribY, sgn * 0.14, 0.005 * S);
            const p1 = torsoSpec.evalOuterSurfaceAt(ribY + 0.012 * S, sgn * 0.56, 0.006 * S);
            const p2 = torsoSpec.evalOuterSurfaceAt(ribY - 0.006 * S, sgn * 0.98, 0.004 * S);
            const ribGeo = makeTaperedTube([p0, p1, p2], [0.011 * S, 0.013 * S, 0.008 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
            const ribMesh = makeMesh(`reaper_rib_${i}_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matBone);
            ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
            trunk.upperTorsoHost.add(ribMesh);
            ribGeo.dispose();
        }
    }

    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const medGeo = makeLatheProfile([[0, -0.010 * S], [0.044 * S, -0.010 * S], [0.048 * S, 0], [0.042 * S, 0.012 * S], [0, 0.012 * S]], 16);
    medGeo.rotateX(Math.PI * 0.5);
    const chestMedallion = markNamedPart(makeMesh('reaper_chest_medallion', medGeo, matMetal));
    chestMedallion.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    trunk.upperTorsoHost.add(chestMedallion);
    medGeo.dispose();
    mountSurfaceDecal('reaper_chest_sigil', chestMedallion, matSigilDecal, [0.072 * S, 0.072 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('reaper_belt', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const buckleFrame = makeMesh('reaper_belt_buckle', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeFaceted(makeRoundedBox(0.026 * S, 0.026 * S, 0.018 * S, 0.006 * S, 1, 2.0));
    const buckleGem = makeMesh('reaper_belt_gem', buckleGemGeo, matSoul, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.004 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, { mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false });
    trunk.torsoPivot.add(markNamedPart(makeMesh('reaper_bandolier', bandolierGeo, matTrim)));
    bandolierGeo.dispose();

    const hipAnchorR = torsoSpec.evalOuterSurfaceAt(0.09 * S, -1.48, 0.014 * S);
    const lanternGroupPos = [hipAnchorR[0] - 0.015 * S, 0.06 * S, hipAnchorR[2] + 0.01 * S];
    const lanternCapGeo = makeLatheProfile([[0, 0.036 * S], [L.rLantern * 1.15, 0.026 * S], [L.rLantern * 0.85, 0.056 * S], [0.012 * S, 0.072 * S], [0, 0.074 * S]], 8);
    const lanternCap = markNamedPart(makeMesh('reaper_hip_lantern_cap', lanternCapGeo, matMetal));
    lanternCap.position.set(lanternGroupPos[0], lanternGroupPos[1], lanternGroupPos[2]);
    trunk.hipsPivot.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([[0, -0.052 * S], [L.rLantern * 0.72, -0.050 * S], [L.rLantern * 1.08, -0.028 * S], [0, -0.028 * S]], 8);
    const lanternBase = makeMesh('reaper_hip_lantern_base', lanternBaseGeo, matMetal);
    lanternBase.position.set(lanternGroupPos[0], lanternGroupPos[1], lanternGroupPos[2]);
    trunk.hipsPivot.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([[0, -0.030 * S], [L.rLantern * 0.92, -0.030 * S], [L.rLantern * 0.98, 0.0], [L.rLantern * 0.90, 0.030 * S], [0, 0.030 * S]], 8);
    const lanternGlass = makeMesh('reaper_hip_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lanternGroupPos[0], lanternGroupPos[1], lanternGroupPos[2]);
    trunk.hipsPivot.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCoreGeo = makeFaceted(makeRoundedBox(L.rLantern * 0.82, 0.044 * S, L.rLantern * 0.82, 0.008 * S, 1, 2.0));
    const lanternCore = makeMesh('reaper_hip_lantern_core', lanternCoreGeo, matSoul, false);
    lanternCore.position.set(lanternGroupPos[0], lanternGroupPos[1], lanternGroupPos[2]);
    trunk.hipsPivot.add(lanternCore);
    lanternCoreGeo.dispose();

    const hipAnchorL = torsoSpec.evalOuterSurfaceAt(0.085 * S, 1.48, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.052 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('reaper_hip_pouch_l', pouchGeo, matTrim));
    pouchMesh.position.set(hipAnchorL[0] + 0.012 * S, 0.04 * S, hipAnchorL[2]);
    pouchMesh.rotation.y = 0.25;
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('reaper_pouch_clasp_l', pouchClaspGeo, matMetal);
    pouchClasp.position.set(hipAnchorL[0] + 0.034 * S, 0.056 * S, hipAnchorL[2] + 0.014 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 12), matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.058 * S, 0], [0.095 * S, 0.006 * S], [0.112 * S, 0.028 * S],
        [0.098 * S, 0.046 * S], [0.068 * S, 0.038 * S], [0.058 * S, 0.012 * S]
    ], 16);
    const collarMesh = makeMesh('reaper_collar_ring', collarGeo, matRobe);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, Math.PI, 0.012 * S);
    const reliquaryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.048 * S, 0.014 * S, 2, 2.3), 0.12);
    const reliquaryMesh = markNamedPart(makeMesh('reaper_back_reliquary', reliquaryGeo, matMetal));
    reliquaryMesh.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2] - 0.012 * S);
    trunk.upperTorsoHost.add(reliquaryMesh);
    reliquaryGeo.dispose();

    const backCoreGeo = makeFaceted(makeRoundedBox(0.042 * S, 0.062 * S, 0.034 * S, 0.008 * S, 1, 2.0));
    const backCore = makeMesh('reaper_back_core', backCoreGeo, matSoul, false);
    backCore.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2] - 0.028 * S);
    trunk.upperTorsoHost.add(backCore);
    backCoreGeo.dispose();

    const headMesh = markNamedPart(makeMesh('reaper_skull_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: soulHex, scleraColor: '#1E232E',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.bone
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 13, 0.008 * S);
        const browGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.3);
        const browMesh = makeMesh(`skull_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matBone);
        browMesh.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        browMesh.rotation.set(0, sgn * 0.24, -sgn * 0.18);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matBone }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle === 'none' ? 'chiseled_bridge' : 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'deep_cowl' || headgearStyle === 'horned_cowl') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: headgearStyle === 'deep_cowl' ? 'mage_deep' : 'assassin_cowl',
            browOverhang: headgearStyle === 'deep_cowl' ? 0.044 * S : 0.032 * S,
            tailLength: headgearStyle === 'deep_cowl' ? 0.14 * S : 0.16 * S,
            foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('reaper_hood_shell', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const broochPt = evalVinylHeadPoint(L.headH, 0, 44, 0.034 * S);
        const broochGeo = makeFaceted(makeRoundedBox(0.032 * S, 0.038 * S, 0.018 * S, 0.006 * S, 1, 2.0));
        const broochMesh = makeMesh('reaper_hood_brooch', broochGeo, matMetal);
        broochMesh.position.set(broochPt[0], L.headH * 0.46 + broochPt[1], broochPt[2]);
        trunk.headPivot.add(broochMesh);
        broochGeo.dispose();

        if (headgearStyle === 'horned_cowl') {
            for (const sgn of [-1, 1]) {
                const hBase = evalVinylHeadPoint(L.headH, sgn * 44, 48, 0.012 * S);
                const hPts = [
                    [hBase[0], L.headH * 0.46 + hBase[1], hBase[2]],
                    [hBase[0] + sgn * 0.055 * S, L.headH * 0.46 + hBase[1] + 0.068 * S, hBase[2] + 0.015 * S],
                    [hBase[0] + sgn * 0.088 * S, L.headH * 0.46 + hBase[1] + 0.155 * S, hBase[2] - 0.025 * S],
                    [hBase[0] + sgn * 0.062 * S, L.headH * 0.46 + hBase[1] + 0.225 * S, hBase[2] - 0.048 * S]
                ];
                const hornGeo = makeTaperedTube(hPts, [0.026 * S, 0.020 * S, 0.012 * S, 0.004 * S], 10, 8, { profile: 'round' });
                trunk.headPivot.add(markNamedPart(makeMesh(`reaper_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone)));
                hornGeo.dispose();

                const hRingGeo = makeLatheProfile([[0.020 * S, -0.012 * S], [0.032 * S, -0.010 * S], [0.032 * S, 0.010 * S], [0.020 * S, 0.012 * S]], 10);
                const hRing = makeMesh(`reaper_horn_ring_${sgn > 0 ? 'l' : 'r'}`, hRingGeo, matMetal);
                hRing.position.set(hBase[0] + sgn * 0.010 * S, L.headH * 0.46 + hBase[1] + 0.012 * S, hBase[2] + 0.004 * S);
                hRing.rotation.z = -sgn * 0.58;
                trunk.headPivot.add(hRing);
                hRingGeo.dispose();
            }
        }
    } else {
        const crownBandGeo = makeLatheProfile([
            [L.headRx * 0.78, 0], [L.headRx * 0.90, 0.004 * S], [L.headRx * 0.94, 0.046 * S],
            [L.headRx * 0.82, 0.046 * S], [L.headRx * 0.78, 0.004 * S]
        ], 18);
        const crownBand = markNamedPart(makeMesh('reaper_iron_crown', crownBandGeo, matMetal));
        crownBand.position.set(0, L.headH * 0.81, -0.006 * S);
        crownBand.rotation.x = -0.14;
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const ang = (i - 2) * 0.58;
            const rCrown = L.headRx * 0.86;
            const spikeH = (i === 2 ? 0.115 : (i === 1 || i === 3 ? 0.082 : 0.058)) * S;
            const sx = Math.sin(ang) * rCrown;
            const sz = Math.cos(ang) * rCrown - 0.006 * S;
            const spikeGeo = makeTaperedTube([[sx, L.headH * 0.84, sz], [sx * 1.08, L.headH * 0.84 + spikeH, sz * 1.06]], [0.016 * S, 0.004 * S], 6, 6);
            trunk.headPivot.add(makeMesh(`reaper_crown_spike_${i}`, spikeGeo, matMetal));
            spikeGeo.dispose();
        }
        const crownGemGeo = makeFaceted(makeRoundedBox(0.030 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.0));
        const crownGem = makeMesh('reaper_crown_gem', crownGemGeo, matSoul, false);
        crownGem.position.set(0, L.headH * 0.85, L.headRz * 0.90);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperWrapGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.24, yEndFrac: 0.68, clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.upperAttachFrame.add(makeMesh(`arm_wrap_${side}`, upperWrapGeo, matTrim));
        upperWrapGeo.dispose();

        const sleeveCuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.90, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.022 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matRobe)));
        sleeveCuffGeo.dispose();

        const wristBandGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.68, yEndFrac: 0.88, clearance: 0.022 * S, flareTop: 0.004 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_band_${side}`, wristBandGeo, matMetal));
        wristBandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(pW * 0.84, 0.018 * S, 0.034 * S, 0.005 * S, 2, 2.3);
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matBone);
            pTrim.position.set(sgn * (pW * 0.36), 0.044 * S, 0);
            pTrim.rotation.z = -sgn * 0.36;
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeTaperedTube([[sgn * (pW * 0.46), 0.042 * S, 0], [sgn * (pW * 0.86), 0.115 * S, -0.012 * S]], [0.020 * S, 0.004 * S], 6, 6);
                pPivot.add(makeMesh(`pauldron_spike_${side}`, spikeGeo, matBone));
                spikeGeo.dispose();

                const pGemGeo = makeFaceted(makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.0));
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matSoul, false);
                pGem.position.set(sgn * (pW * 0.38), 0.040 * S, 0.046 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.56, clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.004 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, shinWrapGeo, matRobe));
        shinWrapGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.072 * S, 0.076 * S, 0.016 * S, 2.2 / (0.072 * S), 1.2 / (0.076 * S), { oval: 0.78 }), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneeMesh.position.set(0, -0.024 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matTrim, sole: matShadow, hardware: matMetal }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidCape(torsoSpec, trunk, matRobe, {
        scale: S, style: 'full_cape', length: 0.78 * S, flareZ: -0.11 * S,
        pleatAmp: 0.018 * S, pleatCount: 5, claspMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipAnchorL[0] + 0.04 * S, 0.05 * S, hipAnchorL[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addAutoCollider(animGroup, { name: 'col_reaper_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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