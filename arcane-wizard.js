// Asset: arcane_wizard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Role: mage_chibi

export const meta = {
    id: 'arcane_wizard',
    name: 'Arcane Wizard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'wizard', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_indigo', options: ['astral_indigo', 'crimson_pyromancer', 'emerald_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'pointed_hat', options: ['pointed_hat', 'mage_hood', 'circlet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Archmage', values: { colorway: 'astral_indigo', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'pointed_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Sage', values: { colorway: 'emerald_sage', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'circlet', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Pyromancer', values: { colorway: 'crimson_pyromancer', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'pointed_hat', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Starlight Mystic', values: { colorway: 'astral_indigo', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Forest Enchanter', values: { colorway: 'emerald_sage', accentColor: '#FF9E2C', buildWidth: 1.00, pauldronsTier: 3, headgearStyle: 'mage_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['astral_spell_staff', 'arcane_spellbook_tome', 'alchemist_mana_potion', 'wizard_observatory_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell, makeStrutBetween,
        mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildHumanoidCape,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_indigo', 'crimson_pyromancer', 'emerald_sage'], 'astral_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['pointed_hat', 'mage_hood', 'circlet'], 'pointed_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        astral_indigo: { robe: '#2B3E78', cape: '#3C2A6A', leather: '#5A3A22', metal: '#D4A24C', skin: '#F4C6A8', hair: '#D8DFE8', sole: '#262A34', gem: '#00E5FF', parchment: '#E8D7B4' },
        crimson_pyromancer: { robe: '#9A2B38', cape: '#5A1B29', leather: '#4B2D1E', metal: '#E2AF4A', skin: '#F2C1A0', hair: '#3B2820', sole: '#262428', gem: '#FF9E2C', parchment: '#EAD9B7' },
        emerald_sage: { robe: '#2D6E4E', cape: '#1F4938', leather: '#5A3A22', metal: '#D4A24C', skin: '#F4C6A8', hair: '#C8C2B4', sole: '#272C2A', gem: '#3FB950', parchment: '#E6D6B0' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.astral_indigo;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        pelvisD: 0.21 * S,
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
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_wiz_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_wiz_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_wiz_robe', 'cloth_accent', { color: pal.robe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_wiz_cape', 'primary_surface', { color: pal.cape, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_wiz_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_wiz_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_wiz_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_wiz_sole', 'secondary_trim', { color: pal.sole, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matParchment = makeMat('mat_wiz_parchment', 'wood_natural', { color: pal.parchment, roughness: 0.78, metalness: 0.02 });
    const matGlass = makeMat('mat_wiz_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false });
    const matGem = makeMat('mat_wiz_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matRuneSeal = makeCanvasDecal('mat_wiz_rune_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.42;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#241838';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rr = i % 2 === 0 ? rOuter * 0.68 : rOuter * 0.28;
            const px = cx + Math.cos(a) * rr;
            const py = cy + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.20, dayEmissive: gemHex, dayEmissiveIntensity: 0.15, nightEmissive: gemHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_wiz_robe) matByName.mat_wiz_robe.color.set(p.robe);
        if (matByName.mat_wiz_cape) matByName.mat_wiz_cape.color.set(p.cape);
        if (matByName.mat_wiz_leather) matByName.mat_wiz_leather.color.set(p.leather);
        if (matByName.mat_wiz_metal) matByName.mat_wiz_metal.color.set(p.metal);
        if (matByName.mat_wiz_hair) matByName.mat_wiz_hair.color.set(p.hair);
        if (matByName.mat_wiz_gem) {
            matByName.mat_wiz_gem.color.set(g);
            setDayEmissive(matByName.mat_wiz_gem, g, 0.28);
            setNightEmissive(matByName.mat_wiz_gem, g, 1.40);
        }
        if (matByName.mat_wiz_rune_seal) {
            setDayEmissive(matByName.mat_wiz_rune_seal, g, 0.15);
            setNightEmissive(matByName.mat_wiz_rune_seal, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, L.pelvisD), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matCape));
    trunk.torsoPivot.add(torsoMesh);

    const robeTunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('wizard_robe_tunic', robeTunicGeo, matRobe)));
    robeTunicGeo.dispose();

    const mantleTrimGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.72, L.torsoH * 0.90, {
        isTrimBand: true, thickness: 0.011 * S
    });
    const mantleTrim = markNamedPart(makeMesh('arcane_mantle_trim', mantleTrimGeo, matMetal));
    mantleTrim.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleTrim);
    mantleTrimGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('wizard_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.056 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeFaceted(makeSmoothBlob(0.018 * S, { wSeg: 6, hSeg: 5, amp: 0.04, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.7 }));
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0, 0.008 * S);
    const broochGeo = makeLatheProfile([[0, -0.008 * S], [0.026 * S, -0.008 * S], [0.030 * S, 0], [0.024 * S, 0.010 * S], [0, 0.012 * S]], 12);
    const brooch = makeMesh('chest_arcane_brooch', broochGeo, matMetal);
    brooch.rotation.x = Math.PI * 0.5;
    brooch.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    trunk.upperTorsoHost.add(brooch);
    broochGeo.dispose();

    const broochGemGeo = makeFaceted(makeSmoothBlob(0.014 * S, { wSeg: 6, hSeg: 5, amp: 0.03, scaleZ: 0.7 }));
    const broochGem = makeMesh('chest_brooch_gem', broochGemGeo, matGem, false);
    broochGem.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2] + 0.010 * S);
    trunk.upperTorsoHost.add(broochGem);
    broochGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.52, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, -1.10, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('arcane_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const rVial = 0.015 * S;
    for (const [idx, vFrac] of [0.64, 0.46].entries()) {
        const az = 0.18 - idx * 0.44;
        const vPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * vFrac, az, 0.018 * S);
        const vialGrp = makeGroup(`chest_vial_${idx + 1}`);
        vialGrp.position.set(vPos[0], vPos[1], vPos[2]);
        vialGrp.rotation.set(0.08, az * 0.5, -0.34);
        const bottleGeo = makeLatheProfile([[0, -0.024 * S], [rVial, -0.022 * S], [rVial, 0.006 * S], [rVial * 0.55, 0.016 * S], [rVial * 0.65, 0.024 * S], [0, 0.024 * S]], 10);
        vialGrp.add(makeMesh(`vial_glass_${idx + 1}`, bottleGeo, matGlass, false));
        bottleGeo.dispose();
        const liqGeo = makeLatheProfile([[0, -0.019 * S], [rVial * 0.72, -0.017 * S], [rVial * 0.72, 0.002 * S], [0, 0.003 * S]], 8);
        vialGrp.add(makeMesh(`vial_liquid_${idx + 1}`, liqGeo, matGem, false));
        liqGeo.dispose();
        const corkGeo = makeLatheProfile([[0, 0.020 * S], [rVial * 0.50, 0.020 * S], [rVial * 0.56, 0.032 * S], [0, 0.032 * S]], 8);
        vialGrp.add(makeMesh(`vial_cork_${idx + 1}`, corkGeo, matParchment));
        corkGeo.dispose();
        trunk.torsoPivot.add(vialGrp);
    }

    const tomePos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.026 * S);
    const tomeGrp = makeGroup('hip_spellbook');
    tomeGrp.position.set(tomePos[0], 0.06 * S, tomePos[2]);
    tomeGrp.rotation.set(0.08, 1.38, -0.14);
    const tomeBodyGeo = makeRoundedBox(0.11 * S, 0.145 * S, 0.042 * S, 0.008 * S, 2, 2.6);
    const tomeBody = markNamedPart(makeMesh('hip_tome_cover', tomeBodyGeo, matLeather));
    tomeGrp.add(tomeBody);
    tomeBodyGeo.dispose();
    const tomePagesGeo = makeRoundedBox(0.098 * S, 0.132 * S, 0.030 * S, 0.004 * S, 2, 2.4);
    const tomePages = makeMesh('hip_tome_pages', tomePagesGeo, matParchment);
    tomePages.position.set(0.008 * S, 0, 0);
    tomeGrp.add(tomePages);
    tomePagesGeo.dispose();
    const tomeClaspGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.048 * S, 0.005 * S, 2, 2.4);
    const tomeClasp = makeMesh('hip_tome_clasp', tomeClaspGeo, matMetal);
    tomeClasp.position.set(0.048 * S, 0, 0);
    tomeGrp.add(tomeClasp);
    tomeClaspGeo.dispose();
    mountSurfaceDecal('hip_tome_rune_decal', tomeBody, matRuneSeal, [0.072 * S, 0.072 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tomeGrp
    });
    trunk.hipsPivot.add(tomeGrp);

    const scrollPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -1.42, 0.022 * S);
    const rScroll = 0.020 * S;
    const scrollGrp = makeGroup('hip_scroll_case');
    scrollGrp.position.set(scrollPos[0], 0.07 * S, scrollPos[2]);
    scrollGrp.rotation.set(0.28, -0.25, 0.42);
    const scrollTubeGeo = makeLatheProfile([[0, -0.075 * S], [rScroll, -0.075 * S], [rScroll, 0.075 * S], [0, 0.075 * S]], 10);
    scrollGrp.add(makeMesh('hip_scroll_parchment', scrollTubeGeo, matParchment));
    scrollTubeGeo.dispose();
    for (const endY of [-0.070 * S, 0.070 * S]) {
        const capGeo = makeLatheProfile([[0, -0.012 * S], [rScroll * 1.18, -0.012 * S], [rScroll * 1.18, 0.012 * S], [0, 0.012 * S]], 10);
        const capMesh = makeMesh(`hip_scroll_cap_${endY > 0 ? 'top' : 'bot'}`, capGeo, matMetal);
        capMesh.position.set(0, endY, 0);
        scrollGrp.add(capMesh);
        capGeo.dispose();
    }
    trunk.hipsPivot.add(scrollGrp);

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 32], z: [-14, 14] }
    });
    const robeHemGeo = makeSubdividedSheet(0.30 * S * buildWidth, 0.44 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.80, bottomWidthRatio: 1.24, curveZ: -0.05 * S, wrapCurvX: 1.20, pleatAmp: 0.012 * S, pleatCount: 4, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('robe_hem', robeHemGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    robeHemGeo.dispose();
    for (const b of robeHemRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-10, 26], z: [-12, 12] } });
    }

    if (pauldronsTier >= 2) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.72 * S, flareZ: -0.10 * S, claspMat: matMetal
        });
    }

    if (pauldronsTier >= 3) {
        const haloZ = -(L.torsoD * 0.5 + 0.095 * S);
        const haloY = trunk.toUpperTorsoY(L.torsoH * 0.84);
        makeStrutBetween('halo_mount_strut', [0, haloY, -(L.torsoD * 0.42)], [0, haloY, haloZ + 0.01 * S], [0.012 * S, 0.010 * S], matMetal, {
            embed: 0.014 * S, parent: trunk.upperTorsoHost
        });
        const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, haloY, haloZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 14, spinAxis: 'z' }
        });
        const rHalo = 0.20 * S;
        const ringPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rHalo, Math.sin(a) * rHalo, 0]);
        }
        const haloRingGeo = makeTaperedTube(ringPts, 0.010 * S, 24, 8, { closed: true, profile: 'd_trim' });
        haloPivot.add(markNamedPart(makeMesh('arcane_halo_ring', haloRingGeo, matMetal)));
        haloRingGeo.dispose();
        const hubGeo = makeLatheProfile([[0, -0.014 * S], [0.022 * S, -0.010 * S], [0.022 * S, 0.010 * S], [0, 0.014 * S]], 10);
        const hubMesh = makeMesh('arcane_halo_hub', hubGeo, matMetal);
        hubMesh.rotation.x = Math.PI * 0.5;
        haloPivot.add(hubMesh);
        hubGeo.dispose();
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) / 2;
            const px = Math.cos(a) * rHalo;
            const py = Math.sin(a) * rHalo;
            makeStrutBetween(`halo_spoke_${i + 1}`, [0, 0, 0], [px, py, 0], [0.006 * S, 0.005 * S], matMetal, { embed: 0.006 * S, parent: haloPivot });
            const nodeGeo = makeFaceted(makeSmoothBlob(0.018 * S, { wSeg: 6, hSeg: 5, amp: 0.04, scaleY: 1.3 }));
            const nodeMesh = makeMesh(`halo_rune_gem_${i + 1}`, nodeGeo, matGem, false);
            nodeMesh.position.set(px, py, 0);
            nodeMesh.rotation.z = a;
            haloPivot.add(nodeMesh);
            nodeGeo.dispose();
        }
    }

    const neckCollarGeo = makeLatheProfile([
        [0.062 * S, 0], [0.088 * S, 0.012 * S], [0.094 * S, 0.042 * S], [0.072 * S, 0.056 * S], [0.058 * S, 0.046 * S]
    ], 14);
    const neckCollar = makeMesh('wizard_neck_collar', neckCollarGeo, matRobe);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blushGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.35 });
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    const chinPt = evalVinylHeadPoint(L.headH, 0, -56, 0.008 * S);
    const beardPts = [
        [chinPt[0], chinPt[1] + L.headH * 0.46 + 0.012 * S, chinPt[2] - 0.006 * S],
        [0, chinPt[1] + L.headH * 0.46 - 0.055 * S, chinPt[2] + 0.022 * S],
        [0.008 * S, chinPt[1] + L.headH * 0.46 - 0.125 * S, chinPt[2] + 0.016 * S]
    ];
    const beardGeo = makeTaperedTube(beardPts, [0.056 * S, 0.044 * S, 0.012 * S], 12, 10, {
        profile: 'blade_lock', aspect: 0.65, widthHint: [1, 0, 0]
    });
    const beardMesh = markNamedPart(makeMesh('wizard_beard', beardGeo, matHair));
    trunk.headPivot.add(beardMesh);
    beardGeo.dispose();

    for (const sgn of [-1, 1]) {
        const lipPt = evalVinylHeadPoint(L.headH, sgn * 10, -34, 0.010 * S);
        const mPts = [
            [lipPt[0] * 0.4, lipPt[1] + L.headH * 0.46, lipPt[2] + 0.004 * S],
            [lipPt[0] + sgn * 0.036 * S, lipPt[1] + L.headH * 0.46 - 0.012 * S, lipPt[2] + 0.008 * S],
            [lipPt[0] + sgn * 0.068 * S, lipPt[1] + L.headH * 0.46 + 0.006 * S, lipPt[2] - 0.006 * S]
        ];
        const mGeo = makeTaperedTube(mPts, [0.018 * S, 0.015 * S, 0.005 * S], 10, 8, { profile: 'round' });
        trunk.headPivot.add(makeMesh(`wizard_mustache_${sgn > 0 ? 'l' : 'r'}`, mGeo, matHair));
        mGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle,
        extraFeatureMeshes: [{ mesh: beardMesh, partRole: 'beard' }]
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        underHelmet: headgearStyle !== 'circlet',
        hasAhoge: headgearStyle === 'circlet'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'pointed_hat') {
        const hatGrp = makeGroup('wizard_hat_assembly');
        hatGrp.position.set(0, L.headH * 0.80, -0.012 * S);
        hatGrp.rotation.set(-0.14, 0.08, 0.12);
        const brimGeo = makeLatheProfile([
            [0, -0.014 * S], [0.16 * S, -0.014 * S], [0.27 * S, -0.022 * S],
            [0.34 * S, -0.012 * S], [0.35 * S, 0.004 * S], [0.26 * S, 0.014 * S],
            [0.16 * S, 0.026 * S], [0, 0.026 * S]
        ], 20);
        hatGrp.add(markNamedPart(makeMesh('wizard_hat_brim', brimGeo, matRobe)));
        brimGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0.158 * S, 0.012 * S], [0.166 * S, 0.012 * S], [0.156 * S, 0.062 * S], [0.146 * S, 0.062 * S]
        ], 18);
        hatGrp.add(makeMesh('wizard_hat_band', bandGeo, matLeather));
        bandGeo.dispose();

        const hatBuckleGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.4);
        const hatBuckle = makeMesh('wizard_hat_buckle', hatBuckleGeo, matMetal);
        hatBuckle.position.set(0, 0.038 * S, 0.158 * S);
        hatGrp.add(hatBuckle);
        hatBuckleGeo.dispose();

        const conePts = [
            [0, 0.022 * S, 0],
            [0.012 * S, 0.14 * S, -0.014 * S],
            [-0.036 * S, 0.27 * S, -0.056 * S],
            [-0.105 * S, 0.36 * S, -0.115 * S],
            [-0.148 * S, 0.31 * S, -0.155 * S]
        ];
        const coneGeo = makeTaperedTube(conePts, [0.154 * S, 0.112 * S, 0.066 * S, 0.028 * S, 0.008 * S], 18, 14, { profile: 'round' });
        hatGrp.add(markNamedPart(makeMesh('wizard_hat_crown', coneGeo, matRobe)));
        coneGeo.dispose();

        const tipGemGeo = makeFaceted(makeSmoothBlob(0.024 * S, { wSeg: 6, hSeg: 5, amp: 0.04, scaleY: 1.35 }));
        const tipGem = makeMesh('wizard_hat_tip_charm', tipGemGeo, matGem, false);
        tipGem.position.set(-0.152 * S, 0.292 * S, -0.158 * S);
        hatGrp.add(tipGem);
        tipGemGeo.dispose();

        trunk.headPivot.add(hatGrp);
    } else if (headgearStyle === 'mage_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 0.024 * S, crownExpand: 0.028 * S, wallThick: 0.016 * S,
            faceOpenHalfWDeg: 54, tailLength: 0.26 * S
        });
        const hoodMesh = markNamedPart(makeMesh('wizard_mage_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 38, 0.038 * S);
        const hoodGemGeo = makeFaceted(makeSmoothBlob(0.020 * S, { wSeg: 6, hSeg: 5, amp: 0.04, scaleY: 1.3 }));
        const hoodGem = makeMesh('hood_brow_gem', hoodGemGeo, matGem, false);
        hoodGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        trunk.headPivot.add(hoodGem);
        hoodGemGeo.dispose();
    } else {
        const circPts = [];
        for (let i = -4; i <= 4; i++) {
            const pt = evalVinylHeadPoint(L.headH, i * 24, 26, 0.018 * S);
            circPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circGeo = makeTaperedTube(circPts, 0.012 * S, 16, 8, { profile: 'd_trim' });
        trunk.headPivot.add(markNamedPart(makeMesh('arcane_circlet_band', circGeo, matMetal)));
        circGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 30, 0.026 * S);
        const crestGeo = makeFaceted(makeSmoothBlob(0.024 * S, { wSeg: 6, hSeg: 5, amp: 0.04, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.65 }));
        const crestMesh = makeMesh('arcane_circlet_gem', crestGeo, matGem, false);
        crestMesh.position.set(crestPt[0], crestPt[1] + L.headH * 0.46, crestPt[2]);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bellCuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.028 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_bell_${side}`, bellCuffGeo, matRobe));
        bellCuffGeo.dispose();

        const goldTrimGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.74, yEndFrac: 0.96, clearance: 0.023 * S, flareTop: 0.016 * S, flareBot: 0.032 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_gold_trim_${side}`, goldTrimGeo, matMetal));
        goldTrimGeo.dispose();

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
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, pauldronsTier >= 3 ? matMetal : matCape);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const pGemGeo = makeFaceted(makeSmoothBlob(0.016 * S, { wSeg: 6, hSeg: 5, amp: 0.04, scaleY: 1.25 }));
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.44), 0.042 * S, 0.016 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCape, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [tomePos[0] + 0.04 * S, 0.06 * S, tomePos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.88, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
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