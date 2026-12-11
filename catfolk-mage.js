// Asset: catfolk_mage | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Feline beastkin arcane mage in vinyl_chibi proportions with articulated ears, tail, and robe coattail.
// Supports wizard_hat, mage_hood, and circlet headgear plus tiered pauldrons and day/night arcane runes.

export const meta = {
    id: 'catfolk_mage',
    name: 'Catfolk Arcane Mage',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'mage', 'catfolk', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_indigo', options: ['astral_indigo', 'sunlit_ginger', 'emerald_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'wizard_hat', options: ['wizard_hat', 'mage_hood', 'circlet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Apprentice', values: { colorway: 'astral_indigo', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'wizard_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Kitten', values: { colorway: 'sunlit_ginger', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'circlet', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archmage Elder', values: { colorway: 'emerald_sage', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'wizard_hat', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Starlight Caster', values: { colorway: 'astral_indigo', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cloaked Mystic', values: { colorway: 'emerald_sage', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'mage_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['astral_crystal_staff', 'arcane_spellbook_tome', 'floating_familiar_owl', 'alchemist_potion_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, makeBonePivot, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_indigo', 'sunlit_ginger', 'emerald_sage'], 'astral_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['wizard_hat', 'mage_hood', 'circlet'], 'wizard_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        astral_indigo: {
            robe: '#2E3B6E', mantle: '#1F284D', trim: '#5A3A22', metal: '#D4A24C',
            fur: '#F2DEC4', furTip: '#C9A482', innerEar: '#F2A7A0', hair: '#3A3248', gem: '#00E5FF', blush: '#FF8A80'
        },
        sunlit_ginger: {
            robe: '#8C3B4A', mantle: '#5C2532', trim: '#4F3420', metal: '#E6B84C',
            fur: '#E6A86E', furTip: '#FFF3E0', innerEar: '#F5A598', hair: '#5C3220', gem: '#FF9E2C', blush: '#FF7E73'
        },
        emerald_sage: {
            robe: '#2C6352', mantle: '#1E4238', trim: '#543822', metal: '#D4A24C',
            fur: '#D6D9E0', furTip: '#8E96A6', innerEar: '#E8A5AE', hair: '#2C3340', gem: '#FF3B6B', blush: '#F48FB1'
        }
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
        tailLen: 0.54 * S
    });

    const matFur = makeMat('mat_cat_fur', 'organic_skin', { color: pal.fur, roughness: 0.50, metalness: 0.02 });
    const matFurTip = makeMat('mat_cat_fur_tip', 'organic_skin', { color: pal.furTip, roughness: 0.52, metalness: 0.02 });
    const matInnerEar = makeMat('mat_cat_inner_ear', 'organic_skin', { color: pal.innerEar, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_cat_blush', 'organic_skin', { color: pal.blush, roughness: 0.42, metalness: 0.02 });
    const matHair = makeMat('mat_cat_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matRobe = makeMat('mat_mage_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matMantle = makeMat('mat_mage_mantle', 'primary_surface', { color: pal.mantle, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_mage_leather', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matParchment = makeMat('mat_mage_parchment', 'secondary_trim', { color: '#F3E5C8', roughness: 0.88, metalness: 0.01 });
    const matMetal = makeMat('mat_mage_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGlass = makeMat('mat_vial_glass', 'glass_clear', { color: '#B8E8FF', roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.42, depthWrite: false });
    const matGem = makeMat('mat_arcane_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const decalSigil = makeCanvasDecal('decal_arcane_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.42;
        ctx.fillStyle = pal.mantle;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI / 2;
            const px = cx + Math.cos(a) * rOut * 0.68;
            const py = cy + Math.sin(a) * rOut * 0.68;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.20, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12, nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const decalTome = makeCanvasDecal('decal_tome_cover', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.12, h * 0.10, w * 0.76, h * 0.80);
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.mantle;
        ctx.beginPath();
        ctx.arc(w * 0.57, h * 0.40, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.metal;
        ctx.fillRect(w * 0.28, h * 0.72, w * 0.44, h * 0.06);
    }, {
        size: 256, roughness: 0.45, metalness: 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.10, nightEmissive: gemHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cat_fur) matByName.mat_cat_fur.color.set(p.fur);
        if (matByName.mat_cat_fur_tip) matByName.mat_cat_fur_tip.color.set(p.furTip);
        if (matByName.mat_cat_inner_ear) matByName.mat_cat_inner_ear.color.set(p.innerEar);
        if (matByName.mat_cat_blush) matByName.mat_cat_blush.color.set(p.blush);
        if (matByName.mat_cat_hair) matByName.mat_cat_hair.color.set(p.hair);
        if (matByName.mat_mage_robe) matByName.mat_mage_robe.color.set(p.robe);
        if (matByName.mat_mage_mantle) matByName.mat_mage_mantle.color.set(p.mantle);
        if (matByName.mat_mage_leather) matByName.mat_mage_leather.color.set(p.trim);
        if (matByName.mat_mage_metal) matByName.mat_mage_metal.color.set(p.metal);
        if (matByName.mat_arcane_gem) {
            matByName.mat_arcane_gem.color.set(g);
            setDayEmissive(matByName.mat_arcane_gem, g, 0.28);
            setNightEmissive(matByName.mat_arcane_gem, g, 1.4);
        }
        if (matByName.decal_arcane_sigil) {
            setDayEmissive(matByName.decal_arcane_sigil, g, 0.12);
            setNightEmissive(matByName.decal_arcane_sigil, g, 0.85);
        }
        if (matByName.decal_tome_cover) {
            setDayEmissive(matByName.decal_tome_cover, g, 0.10);
            setNightEmissive(matByName.decal_tome_cover, g, 0.75);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matMantle);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matMantle));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('mage_inner_robe', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const mantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.95, {
        openFrontDeg: 44, clearance: 0.024 * S, thickness: 0.014 * S, lapelFlare: 0.016 * S
    });
    const mantleMesh = markNamedPart(makeMesh('mage_shoulder_mantle', mantleGeo, matMantle));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('mage_waist_sash', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrame = makeMesh('belt_buckle_frame', makeRoundedBox(0.068 * S, 0.056 * S, 0.020 * S, 0.010 * S, 2, 2.5), matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    const buckleGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.032 * S, 0.032 * S, 0.016 * S, 0.008 * S, 2, 2.4), matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleGem);

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0.24, 0.006 * S);
    const broochRing = makeMesh('chest_brooch_ring', makeLatheProfile([
        [0, -0.008 * S], [0.028 * S, -0.008 * S], [0.032 * S, 0], [0.024 * S, 0.010 * S], [0, 0.010 * S]
    ], 14), matMetal);
    broochRing.rotation.x = Math.PI * 0.5;
    broochRing.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    trunk.upperTorsoHost.add(broochRing);
    const broochGem = makeMesh('chest_brooch_gem', new THREE.OctahedronGeometry(0.018 * S, 1), matGem, false);
    broochGem.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2] + 0.008 * S);
    trunk.upperTorsoHost.add(broochGem);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.65, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -0.95, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.038 * S, strapWidth: 0.038 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('arcane_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const vialSpecs = [
        { y: L.torsoH * 0.66, az: 0.36, tilt: -0.22 },
        { y: L.torsoH * 0.50, az: 0.08, tilt: -0.28 }
    ];
    for (const [idx, vs] of vialSpecs.entries()) {
        const vp = torsoSpec.evalOuterSurfaceAt(vs.y, vs.az, 0.016 * S);
        const vialGroup = K.makeGroup(`mana_vial_${idx + 1}`);
        vialGroup.position.set(vp[0], vp[1], vp[2]);
        vialGroup.rotation.set(0.10, vs.az, vs.tilt);
        const rVial = 0.016 * S;
        const vGlassGeo = makeLatheProfile([
            [0, -0.026 * S], [rVial, -0.022 * S], [rVial, 0.012 * S], [rVial * 0.55, 0.022 * S], [rVial * 0.68, 0.028 * S], [0, 0.028 * S]
        ], 10);
        const vLiqGeo = makeLatheProfile([
            [0, -0.020 * S], [rVial * 0.76, -0.018 * S], [rVial * 0.76, 0.006 * S], [0, 0.006 * S]
        ], 10);
        vialGroup.add(makeMesh(`mana_vial_liquid_${idx + 1}`, vLiqGeo, matGem, false));
        vialGroup.add(makeMesh(`mana_vial_glass_${idx + 1}`, vGlassGeo, matGlass, false));
        const vCork = makeMesh(`mana_vial_cork_${idx + 1}`, new THREE.CylinderGeometry(rVial * 0.45, rVial * 0.38, 0.014 * S, 8), matLeather, false);
        vCork.position.set(0, 0.032 * S, 0);
        vialGroup.add(vCork);
        trunk.torsoPivot.add(vialGroup);
        vGlassGeo.dispose();
        vLiqGeo.dispose();
    }

    const backMedallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.006 * S);
    const rMedallion = 0.072 * S;
    const medGeo = makeLatheProfile([
        [0, -0.012 * S], [rMedallion, -0.012 * S], [rMedallion * 1.04, 0], [rMedallion * 0.94, 0.014 * S], [0, 0.014 * S]
    ], 18);
    const backMedallion = markNamedPart(makeMesh('back_astrolabe_medallion', medGeo, matMetal));
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(backMedallionPos[0], trunk.toUpperTorsoY(backMedallionPos[1]), backMedallionPos[2]);
    trunk.upperTorsoHost.add(backMedallion);
    medGeo.dispose();
    mountSurfaceDecal('back_sigil_decal', backMedallion, decalSigil, [rMedallion * 1.65, rMedallion * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const tomeGroup = K.makeGroup('hip_spellbook_satchel');
    tomeGroup.position.set(pelvisW * 0.5 + 0.032 * S, 0.02 * S, -0.01 * S);
    tomeGroup.rotation.set(0.08, 0.14, -0.16);
    const tomeCoverGeo = makeRoundedBox(0.048 * S, 0.155 * S, 0.125 * S, 0.008 * S, 2, 2.4);
    const tomeCover = markNamedPart(makeMesh('hip_spellbook_cover', tomeCoverGeo, matLeather));
    tomeGroup.add(tomeCover);
    tomeCoverGeo.dispose();
    const tomePages = makeMesh('hip_spellbook_pages', makeRoundedBox(0.034 * S, 0.138 * S, 0.112 * S, 0.005 * S, 2, 2.4), matParchment);
    tomePages.position.set(0.006 * S, 0, 0.008 * S);
    tomeGroup.add(tomePages);
    const tomeClasp = makeMesh('hip_spellbook_clasp', makeRoundedBox(0.056 * S, 0.026 * S, 0.022 * S, 0.005 * S, 2, 2.4), matMetal, false);
    tomeClasp.position.set(0, 0, 0.058 * S);
    tomeGroup.add(tomeClasp);
    mountSurfaceDecal('hip_tome_decal', tomeCover, decalTome, [0.10 * S, 0.13 * S], { face: '+x', surfaceOffset: 0.0045 });
    trunk.hipsPivot.add(tomeGroup);

    const scrollGroup = K.makeGroup('hip_scroll_case');
    scrollGroup.position.set(-(pelvisW * 0.5 + 0.026 * S), 0.03 * S, -0.02 * S);
    scrollGroup.rotation.set(0.32, -0.12, 0.18);
    const scrollTubeGeo = makeLatheProfile([
        [0, -0.085 * S], [0.024 * S, -0.085 * S], [0.022 * S, 0.085 * S], [0, 0.085 * S]
    ], 12);
    scrollGroup.add(makeMesh('hip_scroll_tube', scrollTubeGeo, matParchment));
    scrollTubeGeo.dispose();
    for (const [ci, cy] of [-0.078 * S, 0.078 * S].entries()) {
        const cap = makeMesh(`hip_scroll_cap_${ci + 1}`, new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.022 * S, 10), matMetal, false);
        cap.position.set(0, cy, 0);
        scrollGroup.add(cap);
    }
    trunk.hipsPivot.add(scrollGroup);

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.05 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 38], z: [-18, 18] }
    });
    const robeHemGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.48 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.76, bottomWidthRatio: 1.24,
        curveZ: -0.065 * S, wrapCurvX: 1.35, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('mage_robe_coattail', robeHemGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    if (robeHemRig.mesh) robeHemRig.mesh.receiveShadow = false;
    robeHemGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -(pelvisD * 0.44)], {
        role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-40, 40], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0.02 * S, -0.04 * S, -0.14 * S],
        [0.09 * S, 0.04 * S, -0.28 * S],
        [0.14 * S, 0.20 * S, -0.34 * S],
        [0.11 * S, 0.34 * S, -0.31 * S]
    ];
    const tailRadii = [0.042 * S, 0.036 * S, 0.033 * S, 0.038 * S, 0.024 * S];
    const tailRig = makeSkinnedTube('catfolk_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 10
    });
    const tailTip = makeMesh('catfolk_tail_tip', new THREE.SphereGeometry(0.032 * S, 10, 8), matFurTip, false);
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailTip);
    const tailRing = makeMesh('catfolk_tail_ribbon', new THREE.TorusGeometry(0.038 * S, 0.008 * S, 8, 14), matMetal, false);
    tailRing.position.set(tailRig.tipLocalPos[0] * 0.45, tailRig.tipLocalPos[1] * 0.45, tailRig.tipLocalPos[2] * 0.45);
    tailRing.rotation.x = Math.PI * 0.35;
    tailRig.tipBone.add(tailRing);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const neckCollarGeo = makeLatheProfile([
        [0.062 * S, -0.022 * S], [0.098 * S, -0.016 * S], [0.106 * S, 0.006 * S], [0.088 * S, 0.024 * S], [0.062 * S, 0.018 * S]
    ], 16);
    const neckCollar = makeMesh('mage_neck_collar', neckCollarGeo, matMantle);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.032 * L.headH, 10, 8), matBlush, false);
        blushMesh.scale.set(1.45, 0.72, 0.35);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });

        for (const [wi, elev] of [-11, -17].entries()) {
            const wp0 = evalVinylHeadPoint(L.headH, sgn * 36, elev, -0.006 * S);
            const wp1 = evalVinylHeadPoint(L.headH, sgn * 52, elev - 2, 0.048 * S);
            const whiskGeo = makeTaperedTube([
                [wp0[0], wp0[1] + L.headH * 0.46, wp0[2]],
                [wp1[0], wp1[1] + L.headH * 0.46, wp1[2]]
            ], [0.0045 * S, 0.0018 * S], 6, 6);
            trunk.headPivot.add(makeMesh(`cat_whisker_${sgn > 0 ? 'l' : 'r'}_${wi + 1}`, whiskGeo, matHair, false));
            whiskGeo.dispose();
        }
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matInnerEar }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'circlet',
        underHelmet: headgearStyle === 'mage_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const earAz = headgearStyle === 'wizard_hat' ? 60 : 52;
    const earEl = headgearStyle === 'wizard_hat' ? 40 : 52;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ep = evalVinylHeadPoint(L.headH, sgn * earAz, earEl, -0.016 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [ep[0], ep[1] + L.headH * 0.46, ep[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 22], z: [-22, 22] }
        });
        const earOuterGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0.012 * S], [0.046 * S, 0.075 * S], [0.022 * S, 0.135 * S], [0, 0.155 * S]
        ], 10, [1.0, 1.0, 0.56]);
        const earOuter = markNamedPart(makeMesh(`cat_ear_${side}`, earOuterGeo, matFur));
        earOuter.rotation.set(0.16, sgn * 0.24, -sgn * (headgearStyle === 'wizard_hat' ? 0.62 : 0.42));
        earPivot.add(earOuter);
        earOuterGeo.dispose();

        const earInnerGeo = makeLatheProfile([
            [0, 0.018 * S], [0.032 * S, 0.024 * S], [0.026 * S, 0.074 * S], [0.010 * S, 0.118 * S], [0, 0.128 * S]
        ], 8, [1.0, 1.0, 0.38]);
        const earInner = makeMesh(`cat_ear_inner_${side}`, earInnerGeo, matInnerEar, false);
        earInner.position.set(0, 0.004 * S, 0.016 * S);
        earOuter.add(earInner);
        earInnerGeo.dispose();

        const earTuft = makeMesh(`cat_ear_tuft_${side}`, new THREE.ConeGeometry(0.016 * S, 0.042 * S, 6), matFurTip, false);
        earTuft.position.set(0, 0.158 * S, 0);
        earOuter.add(earTuft);
    }

    if (headgearStyle === 'wizard_hat') {
        const hatGroup = K.makeGroup('wizard_hat_assembly');
        hatGroup.position.set(-0.014 * S, L.headH * 0.84, -0.012 * S);
        hatGroup.rotation.set(-0.10, 0.06, -0.14);

        const brimGeo = makeLatheProfile([
            [0, -0.014 * S], [0.165 * S, -0.022 * S], [0.245 * S, -0.006 * S],
            [0.258 * S, 0.014 * S], [0.228 * S, 0.026 * S], [0.145 * S, 0.018 * S], [0, 0.024 * S]
        ], 24);
        hatGroup.add(markNamedPart(makeMesh('wizard_hat_brim', brimGeo, matMantle)));
        brimGeo.dispose();

        const coneGeo = makeTaperedTube([
            [0, 0.008 * S, 0],
            [0.015 * S, 0.14 * S, -0.02 * S],
            [0.065 * S, 0.27 * S, -0.08 * S],
            [0.135 * S, 0.34 * S, -0.14 * S],
            [0.175 * S, 0.31 * S, -0.17 * S]
        ], [0.148 * S, 0.112 * S, 0.068 * S, 0.026 * S, 0.007 * S], 18, 16);
        hatGroup.add(markNamedPart(makeMesh('wizard_hat_crown', coneGeo, matRobe)));
        coneGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0.138 * S, 0.018 * S], [0.156 * S, 0.020 * S], [0.150 * S, 0.068 * S], [0.134 * S, 0.068 * S]
        ], 20);
        hatGroup.add(makeMesh('wizard_hat_band', bandGeo, matMetal));
        bandGeo.dispose();

        const hatBuckle = makeMesh('wizard_hat_buckle', makeRoundedBox(0.056 * S, 0.048 * S, 0.020 * S, 0.008 * S, 2, 2.5), matGem, false);
        hatBuckle.position.set(0.022 * S, 0.045 * S, 0.152 * S);
        hatGroup.add(hatBuckle);

        const tipStar = makeMesh('wizard_hat_tip_star', new THREE.OctahedronGeometry(0.024 * S, 0), matMetal, false);
        tipStar.position.set(0.180 * S, 0.300 * S, -0.176 * S);
        hatGroup.add(tipStar);

        trunk.headPivot.add(hatGroup);
    } else if (headgearStyle === 'mage_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.036 * S, tailLength: 0.22 * S
        });
        const hoodMesh = markNamedPart(makeMesh('mage_deep_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodGem = makeMesh('mage_hood_brow_gem', new THREE.OctahedronGeometry(0.020 * S, 0), matGem, false);
        const browPt = evalVinylHeadPoint(L.headH, 0, 42, 0.036 * S);
        hoodGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        trunk.headPivot.add(hoodGem);
    } else {
        const circletGeo = makeLatheProfile([
            [0.205 * S, -0.012 * S], [0.222 * S, -0.010 * S], [0.222 * S, 0.012 * S], [0.205 * S, 0.010 * S]
        ], 24, [1.0, 1.0, 0.94]);
        const circlet = markNamedPart(makeMesh('arcane_circlet', circletGeo, matMetal));
        circlet.position.set(0, L.headH * 0.66, 0);
        trunk.headPivot.add(circlet);
        circletGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 26, 0.020 * S);
        const circletGem = makeMesh('arcane_circlet_gem', new THREE.OctahedronGeometry(0.024 * S, 1), matGem, false);
        circletGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        trunk.headPivot.add(circletGem);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.026 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`mage_cuff_${side}`, cuffGeo, matMantle));
        cuffGeo.dispose();

        const cuffTrim = makeMesh(`mage_cuff_trim_${side}`, new THREE.TorusGeometry(0.068 * S, 0.007 * S, 8, 16), matMetal, false);
        cuffTrim.rotation.x = Math.PI * 0.5;
        cuffTrim.position.set(0, -L.lowerArmLen * 0.78, 0);
        arm.lowerAttachFrame.add(cuffTrim);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.76 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const pGem = makeMesh(`pauldron_gem_${side}`, new THREE.OctahedronGeometry(0.016 * S, 0), matGem, false);
                pGem.position.set(sgn * (pW * 0.48), 0.038 * S, 0);
                pPivot.add(pGem);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matMantle, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.04 * S, 0.03 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}