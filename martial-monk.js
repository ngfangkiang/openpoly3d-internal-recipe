// Asset: martial_monk | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl Chibi Martial Monk with asymmetric kasaya drape, diagonal wooden mala beads,
// hip calabash gourd, back sutra scroll, skinned robe hem, and swappable temple headgear.

export const meta = {
    id: 'martial_monk',
    name: 'Martial Monk',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'monk', 'martial_arts', 'temple', 'fantasy', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saffron_temple', options: ['saffron_temple', 'crimson_lotus', 'jade_mountain'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'shaved_dots', options: ['shaved_dots', 'bamboo_kasa', 'topknot'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Temple Disciple', values: { colorway: 'saffron_temple', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'shaved_dots', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Initiate', values: { colorway: 'saffron_temple', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'topknot', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Abbot', values: { colorway: 'crimson_lotus', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'bamboo_kasa', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Chi Awakened', values: { colorway: 'jade_mountain', accentColor: '#2CE5C5', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'shaved_dots', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wandering Monk', values: { colorway: 'crimson_lotus', accentColor: '#FFAE2C', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'bamboo_kasa', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['monk_bo_staff', 'prayer_bead_bracelet', 'temple_incense_burner', 'pagoda_courtyard_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saffron_temple', 'crimson_lotus', 'jade_mountain'], 'saffron_temple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['shaved_dots', 'bamboo_kasa', 'topknot'], 'shaved_dots');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        saffron_temple: { robe: '#D97A2B', linen: '#EDE2CC', sash: '#8F3224', wood: '#5A3620', bamboo: '#C9A463', metal: '#D4A24C', skin: '#F4C6A8', hair: '#2B2F3A', chi: '#FFAE2C', iris: '#6E4726' },
        crimson_lotus: { robe: '#B8383B', linen: '#F0E6D6', sash: '#3E2A26', wood: '#46281C', bamboo: '#BD965A', metal: '#DFB04A', skin: '#F2C1A0', hair: '#262A34', chi: '#FF5A79', iris: '#5A2A27' },
        jade_mountain: { robe: '#3B7E68', linen: '#E6E2D6', sash: '#2C4249', wood: '#3E2D22', bamboo: '#BFA065', metal: '#C89B54', skin: '#F0C4A6', hair: '#282D38', chi: '#2CE5C5', iris: '#2E5E54' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.saffron_temple;
    const chiHex = resolveHex(accentColor, pal.chi);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.24 * S,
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
        soleH: 0.044 * S,
        rEye: 0.064 * 0.42 * S,
        rBead: 0.022 * S,
        rGourd: 0.062 * S,
        rScroll: 0.044 * S
    });

    const matSkin = makeMat('mat_monk_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_monk_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_monk_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLinen = makeMat('mat_monk_linen', 'primary_surface', { color: pal.linen, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_monk_sash', 'secondary_trim', { color: pal.sash, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matWood = makeMat('mat_monk_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
    const matBamboo = makeMat('mat_monk_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.74, metalness: 0.02, microKind: 'woven_basket' });
    const matLeather = makeMat('mat_monk_leather', 'secondary_trim', { color: '#4B3222', roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_monk_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_monk_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matChi = makeMat('mat_monk_chi', 'emissive_core', {
        color: chiHex, roughness: 0.12, metalness: 0.10,
        emissive: chiHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: chiHex, dayEmissiveIntensity: 0.22,
        nightEmissive: chiHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const lotusDecalMat = makeCanvasDecal('mat_monk_lotus_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#3B2316';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B852';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E5B852';
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx + Math.cos(ang) * rad * 0.42, cy + Math.sin(ang) * rad * 0.42);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.ellipse(0, 0, rad * 0.24, rad * 0.11, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = chiHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.20, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25, nightEmissive: chiHex, nightEmissiveIntensity: 0.35, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saffron_temple;
        const c = rHex(applied.accentColor, p.chi);
        if (matByName.mat_monk_robe) matByName.mat_monk_robe.color.set(p.robe);
        if (matByName.mat_monk_linen) matByName.mat_monk_linen.color.set(p.linen);
        if (matByName.mat_monk_sash) matByName.mat_monk_sash.color.set(p.sash);
        if (matByName.mat_monk_wood) matByName.mat_monk_wood.color.set(p.wood);
        if (matByName.mat_monk_bamboo) matByName.mat_monk_bamboo.color.set(p.bamboo);
        if (matByName.mat_monk_metal) matByName.mat_monk_metal.color.set(p.metal);
        if (matByName.mat_monk_chi) {
            matByName.mat_monk_chi.color.set(c);
            setDayEmissive(matByName.mat_monk_chi, c, 0.22);
            setNightEmissive(matByName.mat_monk_chi, c, 1.45);
        }
        if (matByName.mat_monk_lotus_decal) {
            setNightEmissive(matByName.mat_monk_lotus_decal, c, 0.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Pelvis & Torso Core
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLinen));
    trunk.torsoPivot.add(torsoMesh);

    // Garment Layer 1: Inner Linen Tunic
    const innerTunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('monk_inner_tunic', innerTunicGeo, matLinen)));
    innerTunicGeo.dispose();

    // Garment Layer 2: Open-Front Kasaya Robe
    const kasayaGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, L.torsoH * 0.93, { clearance: 0.024 * S, thickness: 0.016 * S, openFrontDeg: 58, lapelFlare: 0.014 * S, hemFlare: 0.022 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('monk_kasaya_robe', kasayaGeo, matRobe)));
    kasayaGeo.dispose();

    // Garment Layer 3: Obi Waist Sash
    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.035 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('monk_obi_sash', obiGeo, matSash)));
    obiGeo.dispose();

    // Obi Front Knot & Lotus Medallion
    const obiFront = torsoSpec.evalOuterSurfaceAt(0.088 * S, 0, 0.004 * S);
    const obiKnotGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.036 * S, 0.014 * S, 2, 2.4);
    const obiKnot = makeMesh('obi_knot_center', obiKnotGeo, matSash);
    obiKnot.position.set(obiFront[0], obiFront[1], obiFront[2]);
    trunk.torsoPivot.add(obiKnot);
    obiKnotGeo.dispose();

    const obiMedallionGeo = makeLatheProfile([
        [0, -0.008 * S], [0.028 * S, -0.008 * S], [0.032 * S, 0], [0.028 * S, 0.009 * S], [0, 0.009 * S]
    ], 16);
    const obiMedallion = makeMesh('obi_lotus_medallion', obiMedallionGeo, matMetal);
    obiMedallion.rotation.x = Math.PI * 0.5;
    obiMedallion.position.set(obiFront[0], obiFront[1], obiFront[2] + 0.018 * S);
    trunk.torsoPivot.add(obiMedallion);
    obiMedallionGeo.dispose();

    mountSurfaceDecal('decal_obi_lotus', obiMedallion, lotusDecalMat, [0.048 * S, 0.048 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Hanging Front Sash Ribbons (asymmetric lengths)
    for (const [idx, sgn] of [-1, 1].entries()) {
        const ribLen = (idx === 0 ? 0.21 : 0.16) * S;
        const ribPts = [
            [obiFront[0] + sgn * 0.024 * S, obiFront[1] - 0.01 * S, obiFront[2] + 0.006 * S],
            [obiFront[0] + sgn * 0.038 * S, obiFront[1] - ribLen * 0.55, obiFront[2] + 0.018 * S],
            [obiFront[0] + sgn * 0.048 * S, obiFront[1] - ribLen, obiFront[2] + 0.024 * S]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.022 * S, 0.026 * S, 0.028 * S], 8, 8, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] });
        trunk.torsoPivot.add(makeMesh(`obi_ribbon_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matSash));
        ribGeo.dispose();
    }

    // Skinned Back Robe Coattail (robe_hem_1..2_bone)
    const robeBackZ = -(Math.max(hipSlice.rz, 0.105 * S) + 0.024 * S);
    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.04 * S, robeBackZ], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 36], z: [-18, 18] }
    });
    const robeHemGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.36 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.18,
        curveZ: -0.045 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('monk_robe_hem', robeHemGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    robeHemGeo.dispose();
    robeHemRig.bones.forEach((b) => {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 32], z: [-16, 16] } });
    });

    // Diagonal Mala Prayer Beads (Hero Asymmetry: Left Shoulder -> Right Hip)
    const malaBeadCount = 16;
    const beadGeo = makeSmoothBlob(L.rBead, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 19 });
    const guruBeadGeo = makeSmoothBlob(L.rBead * 1.28, { wSeg: 12, hSeg: 10, amp: 0.03, seed: 37 });
    for (let i = 0; i < malaBeadCount; i++) {
        const t = i / malaBeadCount;
        const isFront = t < 0.5;
        const u = isFront ? t * 2 : (t - 0.5) * 2;
        const yVal = isFront
            ? L.torsoH * (0.91 - u * 0.72)
            : L.torsoH * (0.19 + u * 0.72);
        const angRad = isFront
            ? THREE.MathUtils.lerp(0.62, -1.28, u)
            : THREE.MathUtils.lerp(-1.58, 2.52, u);
        const pos = torsoSpec.evalOuterSurfaceAt(yVal, angRad, L.rBead * 0.85);
        const isGuru = i === 4;
        const beadMesh = makeMesh(isGuru ? 'mala_guru_bead' : `mala_bead_${i}`, isGuru ? guruBeadGeo : beadGeo, isGuru ? matChi : matWood);
        beadMesh.position.set(pos[0], pos[1], pos[2]);
        trunk.torsoPivot.add(beadMesh);
    }
    beadGeo.dispose();
    guruBeadGeo.dispose();

    // Right-Hip Calabash Gourd (Asymmetric Hip Prop)
    const gourdOrigin = torsoSpec.evalOuterSurfaceAt(0.05 * S, -1.52, L.rGourd * 0.85);
    const gourdGeo = makeLatheProfile([
        [0, -0.095 * S], [0.036 * S, -0.092 * S], [L.rGourd, -0.062 * S], [L.rGourd * 0.92, -0.025 * S],
        [L.rGourd * 0.44, 0.005 * S], [L.rGourd * 0.68, 0.038 * S], [L.rGourd * 0.52, 0.068 * S],
        [L.rGourd * 0.24, 0.088 * S], [0, 0.090 * S]
    ], 16);
    const gourdMesh = markNamedPart(makeMesh('monk_calabash_gourd', gourdGeo, matBamboo));
    gourdMesh.position.set(gourdOrigin[0], gourdOrigin[1] - 0.03 * S, gourdOrigin[2] - 0.01 * S);
    gourdMesh.rotation.set(0.14, 0.08, -0.22);
    trunk.hipsPivot.add(gourdMesh);
    gourdGeo.dispose();

    const gourdWaistGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rGourd * 0.56, -0.010 * S], [L.rGourd * 0.58, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const gourdWaist = makeMesh('gourd_sash_tie', gourdWaistGeo, matSash);
    gourdWaist.position.set(0, 0.005 * S, 0);
    gourdMesh.add(gourdWaist);
    gourdWaistGeo.dispose();

    const gourdCorkGeo = makeLatheProfile([
        [0, 0], [L.rGourd * 0.20, 0], [L.rGourd * 0.24, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const gourdCork = makeMesh('gourd_cork', gourdCorkGeo, matWood);
    gourdCork.position.set(0, 0.086 * S, 0);
    gourdMesh.add(gourdCork);
    gourdCorkGeo.dispose();

    // Back Sutra Scroll Case (Back-3/4 Focal Anchor)
    const backScrollY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const backScrollZ = -(L.torsoD * 0.5 + 0.062 * S);
    const scrollGroup = new THREE.Group();
    scrollGroup.name = 'back_sutra_scroll_group';
    scrollGroup.position.set(0, backScrollY, backScrollZ);
    scrollGroup.rotation.set(0, 0, 0.52);
    trunk.upperTorsoHost.add(scrollGroup);

    const scrollTubeGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rScroll, -0.18 * S], [L.rScroll, 0.18 * S], [0, 0.18 * S]
    ], 16);
    const scrollTube = markNamedPart(makeMesh('back_scroll_tube', scrollTubeGeo, matWood));
    scrollGroup.add(scrollTube);
    scrollTubeGeo.dispose();

    for (const [idx, sgn] of [-1, 1].entries()) {
        const capGeo = makeLatheProfile([
            [0, -0.022 * S], [L.rScroll * 1.14, -0.022 * S], [L.rScroll * 1.18, 0], [L.rScroll * 1.10, 0.022 * S], [0, 0.022 * S]
        ], 16);
        const cap = makeMesh(`scroll_cap_${idx === 0 ? 'bot' : 'top'}`, capGeo, matMetal);
        cap.position.set(0, sgn * 0.175 * S, 0);
        scrollGroup.add(cap);
        capGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, -0.014 * S], [L.rScroll * 1.09, -0.014 * S], [L.rScroll * 1.09, 0.014 * S], [0, 0.014 * S]
        ], 16);
        const band = makeMesh(`scroll_band_${idx === 0 ? 'l' : 'r'}`, bandGeo, matSash);
        band.position.set(0, sgn * 0.085 * S, 0);
        scrollGroup.add(band);
        bandGeo.dispose();
    }

    const scrollSealGeo = makeLatheProfile([
        [0, -0.008 * S], [0.032 * S, -0.008 * S], [0.036 * S, 0], [0.032 * S, 0.009 * S], [0, 0.009 * S]
    ], 16);
    const scrollSeal = makeMesh('scroll_seal_pad', scrollSealGeo, matMetal);
    scrollSeal.rotation.x = -Math.PI * 0.5;
    scrollSeal.position.set(0, 0, -(L.rScroll + 0.004 * S));
    scrollGroup.add(scrollSeal);
    scrollSealGeo.dispose();

    mountSurfaceDecal('decal_scroll_lotus', scrollSeal, lotusDecalMat, [0.054 * S, 0.054 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Sculpted Neck Column & Robe Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.022 * S], [0.088 * S, 0.042 * S], [0.068 * S, 0.038 * S], [0, 0.020 * S]
    ], 16);
    const collarMesh = makeMesh('monk_robe_collar', collarGeo, matLinen);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Ears, Eyes, Blush & Facial Features
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const earGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.45, scaleY: 1.25, scaleZ: 0.72, seed: 7 });
    for (const sgn of [-1, 1]) {
        const earPt = evalVinylHeadPoint(L.headH, sgn * 92, -6, -0.006 * S);
        const earMesh = makeMesh(`ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin);
        earMesh.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(earMesh);

        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: pal.iris, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.32, seed: 11 });
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }
    earGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    // Headgear Variants (Structure Knob)
    if (headgearStyle === 'shaved_dots') {
        const dotGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleZ: 0.55, seed: 23 });
        const rows = [
            { el: 27, azList: [-9, 0, 9] },
            { el: 36, azList: [-8, 0, 8] }
        ];
        let dotIdx = 0;
        for (const row of rows) {
            for (const az of row.azList) {
                const pt = evalVinylHeadPoint(L.headH, az, row.el, 0.0015 * S);
                const dot = makeMesh(`temple_dot_${dotIdx++}`, dotGeo, matChi, false);
                dot.position.set(pt[0], L.headH * 0.46 + pt[1], pt[2]);
                trunk.headPivot.add(dot);
            }
        }
        dotGeo.dispose();
    } else if (headgearStyle === 'topknot') {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matMetal, hasTail: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else if (headgearStyle === 'bamboo_kasa') {
        const kasaGeo = makeLatheProfile([
            [0, 0.165 * S], [0.055 * S, 0.152 * S], [0.16 * S, 0.105 * S], [0.31 * S, 0.036 * S],
            [0.39 * S, 0.0], [0.382 * S, -0.016 * S], [0.27 * S, 0.022 * S], [0.14 * S, 0.072 * S],
            [0, 0.095 * S]
        ], 24);
        const kasaMesh = markNamedPart(makeMesh('monk_bamboo_kasa', kasaGeo, matBamboo));
        kasaMesh.position.set(0, L.headH * 0.78, -0.01 * S);
        kasaMesh.rotation.set(-0.08, 0, 0.06);
        trunk.headPivot.add(kasaMesh);
        kasaGeo.dispose();

        const kasaCrownGeo = makeLatheProfile([
            [0, 0.158 * S], [0.058 * S, 0.146 * S], [0.066 * S, 0.128 * S], [0, 0.135 * S]
        ], 16);
        const kasaCrown = makeMesh('kasa_brass_finial', kasaCrownGeo, matMetal);
        kasaMesh.add(kasaCrown);
        kasaCrownGeo.dispose();

        const kasaRimGeo = makeLatheProfile([
            [0, -0.012 * S], [0.388 * S, -0.012 * S], [0.398 * S, -0.002 * S], [0.388 * S, 0.008 * S], [0.368 * S, 0.002 * S], [0, 0.002 * S]
        ], 24);
        const kasaRim = makeMesh('kasa_woven_rim', kasaRimGeo, matSash);
        kasaMesh.add(kasaRim);
        kasaRimGeo.dispose();
    }

    // Arms, Forearm Wraps, Wrist Beads, Mitten Hands & Pauldron Tiers
    const wristBeadGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.03, seed: 41 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // Upper Sleeve Cuff
        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.05, yEndFrac: 0.65, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.016 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_${side}`, sleeveGeo, side === 'l' ? matRobe : matLinen));
        sleeveGeo.dispose();

        // Forearm Cloth Wraps (Bracer)
        const wrapGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.88, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`forearm_wrap_${side}`, wrapGeo, matLinen));
        wrapGeo.dispose();

        // Wrist Prayer Beads (on lowerAttachFrame near wrist)
        const wristY = -L.lowerArmLen * 0.82;
        const rWristRing = 0.056 * S;
        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2;
            const wb = makeMesh(`wrist_bead_${side}_${b}`, wristBeadGeo, b === 0 ? matMetal : matWood);
            wb.position.set(Math.cos(ang) * rWristRing, wristY, Math.sin(ang) * rWristRing);
            arm.lowerAttachFrame.add(wb);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const lowerLameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.92, 0.085 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.085 * S), { oval: 0.65 }), 0.10);
                const lowerLame = makeMesh(`pauldron_lame_${side}`, lowerLameGeo, matSash);
                lowerLame.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                lowerLame.position.set(sgn * (pW * 0.56), -0.022 * S, 0);
                pPivot.add(lowerLame);
                lowerLameGeo.dispose();

                const crestGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleY: 0.6, seed: 53 });
                const crest = makeMesh(`pauldron_chi_crest_${side}`, crestGeo, matChi, false);
                crest.position.set(sgn * (pW * 0.38), 0.044 * S, 0);
                pPivot.add(crest);
                crestGeo.dispose();
            }
        }
    }
    wristBeadGeo.dispose();

    // Legs, Shin Puttees & Temple Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matRobe, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const putteeGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.68, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_puttee_${side}`, putteeGeo, matLinen));
        putteeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    // Mandatory & Role-Specific Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + 0.095 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'prop_small']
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