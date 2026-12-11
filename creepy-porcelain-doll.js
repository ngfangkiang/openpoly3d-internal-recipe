// Asset: creepy_porcelain_doll | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: #1 humanoid_character (biped_humanoid · vinyl_chibi · Victorian Gothic Porcelain Doll)
// Features: BJD porcelain limbs, hairline crack decal, twin-ringlet hair, dress tiers, bonnet/bow, brass wind-up key & haunted glow

export const meta = {
    id: 'creepy_porcelain_doll',
    name: 'Creepy Porcelain Doll',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'horror', 'victorian', 'gothic', 'doll', 'porcelain', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_mourning', options: ['ivory_mourning', 'crimson_heirloom', 'ashen_attic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.94, min: 0.86, max: 1.12, step: 0.06 },
        dressTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'ribbon_bow', options: ['ribbon_bow', 'lace_bonnet', 'cracked_none'] },
        hauntedMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory Mourning', values: { colorway: 'ivory_mourning', accentColor: '', buildWidth: 0.94, dressTier: 2, headgearStyle: 'ribbon_bow', hauntedMode: false, scale: 1.0 } },
        compact_min: { label: 'Attic Waif', values: { colorway: 'ashen_attic', accentColor: '', buildWidth: 0.86, dressTier: 1, headgearStyle: 'cracked_none', hauntedMode: false, scale: 0.85 } },
        grand_max: { label: 'Heirloom Automaton', values: { colorway: 'crimson_heirloom', accentColor: '', buildWidth: 1.12, dressTier: 3, headgearStyle: 'lace_bonnet', hauntedMode: false, scale: 1.2 } },
        night_or_state: { label: 'Haunted Awakening', values: { colorway: 'ivory_mourning', accentColor: '#FF3B6B', buildWidth: 0.94, dressTier: 3, headgearStyle: 'ribbon_bow', hauntedMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bonnet Collector', values: { colorway: 'crimson_heirloom', accentColor: '#00E5FF', buildWidth: 1.0, dressTier: 2, headgearStyle: 'lace_bonnet', hauntedMode: false, scale: 1.05 } }
    },
    relatedAssets: ['victorian_music_box', 'haunted_rocking_chair', 'gothic_candelabra_lamp', 'antique_porcelain_tea_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, makeSubdividedSheet, makeVinylHead, makeHoodShell,
        evalVinylHeadPoint, bakeConvexEdgeHighlight,
        makeBonePivot, mountPivotAtLocal, registerJoint,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_mourning', 'crimson_heirloom', 'ashen_attic'], 'ivory_mourning');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.12, 0.94);
    const dressTier = clampInt(options.dressTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['ribbon_bow', 'lace_bonnet', 'cracked_none'], 'ribbon_bow');
    const hauntedMode = Boolean(options.hauntedMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, dressTier, headgearStyle, hauntedMode, scale: S });

    const PALETTES = {
        ivory_mourning: {
            porcelain: '#F2EBE5', dress: '#382C40', lace: '#EFE6D5', ribbon: '#7D2436',
            brass: '#C99B49', hair: '#25232D', shoe: '#221E26', blush: '#D96C74', core: '#FF3B6B'
        },
        crimson_heirloom: {
            porcelain: '#F5ECE4', dress: '#7A2433', lace: '#F4ECDC', ribbon: '#25232C',
            brass: '#D9AD52', hair: '#3A231E', shoe: '#261C1E', blush: '#E07078', core: '#FF9E2C'
        },
        ashen_attic: {
            porcelain: '#E3DED8', dress: '#3C434D', lace: '#D9D2C5', ribbon: '#4E4459',
            brass: '#A88950', hair: '#2E313B', shoe: '#24262B', blush: '#C46C72', core: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ivory_mourning;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.43 * S,
        headRx: 0.224 * S,
        headRz: 0.208 * S,
        torsoH: 0.43 * S,
        torsoW: 0.32 * S * buildWidth,
        torsoD: 0.23 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S,
        shoulderHalfW: 0.186 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.068 * 0.43 * S,
        rButton: 0.011 * S,
        skirtLen: (dressTier >= 3 ? 0.33 : dressTier === 2 ? 0.30 : 0.26) * S
    });

    const matPorcelain = makeMat('mat_doll_porcelain', 'organic_skin', {
        color: pal.porcelain, roughness: 0.32, metalness: 0.04, clearcoat: 0.38, clearcoatRoughness: 0.18,
        aoBottom: 0.78, aoMode: 'warm'
    });
    const matDress = makeMat('mat_doll_dress', 'cloth_accent', {
        color: pal.dress, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLace = makeMat('mat_doll_lace', 'primary_surface', {
        color: pal.lace, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRibbon = makeMat('mat_doll_ribbon', 'secondary_trim', {
        color: pal.ribbon, roughness: 0.48, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_doll_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30
    });
    const matHair = makeMat('mat_doll_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.44, metalness: 0.04, aoBottom: 0.72
    });
    const matShoe = makeMat('mat_doll_shoe', 'secondary_trim', {
        color: pal.shoe, roughness: 0.34, metalness: 0.06, microKind: 'leather'
    });
    const matBlush = makeMat('mat_doll_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.42, metalness: 0.02
    });
    const matCore = makeMat('mat_doll_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: hauntedMode ? 1.45 : 0.18,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrackDecal = makeCanvasDecal('mat_doll_crack_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(34, 24, 28, 0.92)';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(w * 0.78, h * 0.08);
        ctx.lineTo(w * 0.62, h * 0.28);
        ctx.lineTo(w * 0.52, h * 0.44);
        ctx.lineTo(w * 0.34, h * 0.64);
        ctx.lineTo(w * 0.24, h * 0.86);
        ctx.stroke();

        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.62, h * 0.28);
        ctx.lineTo(w * 0.76, h * 0.42);
        ctx.moveTo(w * 0.52, h * 0.44);
        ctx.lineTo(w * 0.30, h * 0.48);
        ctx.moveTo(w * 0.34, h * 0.64);
        ctx.lineTo(w * 0.48, h * 0.78);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 248, 242, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w * 0.79, h * 0.09);
        ctx.lineTo(w * 0.63, h * 0.29);
        ctx.lineTo(w * 0.53, h * 0.45);
        ctx.stroke();
    }, {
        size: 512, roughness: 0.36, metalness: 0.02, alphaTest: 0.22,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: coreHex, nightEmissiveIntensity: hauntedMode ? 0.85 : 0,
        nightUseAccent: true
    });

    const matApronDecal = makeCanvasDecal('mat_doll_apron_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6B5A4E';
        ctx.lineWidth = 8;
        ctx.strokeRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80);
        ctx.strokeStyle = '#9C8876';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.16, h * 0.16, w * 0.68, h * 0.68);
        ctx.fillStyle = '#7D2436';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.26);
        ctx.lineTo(w * 0.64, h * 0.50);
        ctx.lineTo(w * 0.50, h * 0.74);
        ctx.lineTo(w * 0.36, h * 0.50);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#C99B49';
        ctx.lineWidth = 5;
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const cx = w * (0.15 + i * 0.10);
            ctx.beginPath();
            ctx.arc(cx, h * 0.90, w * 0.045, 0, Math.PI, false);
            ctx.strokeStyle = '#D9CBB8';
            ctx.lineWidth = 5;
            ctx.stroke();
        }
    }, { size: 512, roughness: 0.80, metalness: 0.04, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_mourning;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_doll_porcelain) matByName.mat_doll_porcelain.color.set(p.porcelain);
        if (matByName.mat_doll_dress) matByName.mat_doll_dress.color.set(p.dress);
        if (matByName.mat_doll_lace) matByName.mat_doll_lace.color.set(p.lace);
        if (matByName.mat_doll_ribbon) matByName.mat_doll_ribbon.color.set(p.ribbon);
        if (matByName.mat_doll_brass) matByName.mat_doll_brass.color.set(p.brass);
        if (matByName.mat_doll_hair) matByName.mat_doll_hair.color.set(p.hair);
        if (matByName.mat_doll_shoe) matByName.mat_doll_shoe.color.set(p.shoe);
        if (matByName.mat_doll_blush) matByName.mat_doll_blush.color.set(p.blush);
        if (matByName.mat_doll_core) {
            matByName.mat_doll_core.color.set(g);
            setDayEmissive(matByName.mat_doll_core, g, 0.18);
            setNightEmissive(matByName.mat_doll_core, g, 1.45);
        }
        if (matByName.mat_doll_crack_decal) {
            setDayEmissive(matByName.mat_doll_crack_decal, '#000000', 0);
            setNightEmissive(matByName.mat_doll_crack_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.78,
        hipFlare: 1.08
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.064 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLace);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matDress));
    trunk.torsoPivot.add(torsoMesh);

    const bodiceGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.013 * S,
        thickness: 0.015 * S,
        hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('doll_bodice', bodiceGeo, matDress)));
    bodiceGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, {
        overOuterGarment: true,
        thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('doll_waist_sash', sashGeo, matRibbon)));
    sashGeo.dispose();

    const bibPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, 0, 0.006 * S);
    const bibGeo = makeCurvedPatch(0.14 * S * buildWidth, 0.19 * S, 0.012 * S, 1.6 / Math.max(0.08, 0.14 * S), 0.6, { oval: 0.25 });
    const bibMesh = markNamedPart(makeMesh('pinafore_bib', bibGeo, matLace));
    bibMesh.position.set(0, L.torsoH * 0.58, bibPos[2] - 0.002 * S);
    trunk.torsoPivot.add(bibMesh);
    bibGeo.dispose();

    mountSurfaceDecal('apron_lace_decal', bibMesh, matApronDecal, [0.115 * S * buildWidth, 0.155 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: trunk.torsoPivot
    });

    for (let i = 0; i < 3; i++) {
        const by = L.torsoH * (0.42 + i * 0.15);
        const bp = torsoSpec.evalOuterSurfaceAt(by, 0, 0.015 * S);
        const btnGeo = makeLatheProfile([
            [0, -0.004 * S], [L.rButton, -0.003 * S], [L.rButton * 0.95, 0.004 * S], [0, 0.006 * S]
        ], 10);
        const btn = makeMesh(`bodice_btn_${i}`, btnGeo, matBrass, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(0, by, bp[2]);
        trunk.torsoPivot.add(btn);
        btnGeo.dispose();
    }

    const locketStrapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-0.06 * S * buildWidth, L.torsoH * 0.92, 0.04 * S],
        [0.055 * S * buildWidth, L.torsoH * 0.38, 0.12 * S],
        { mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.010 * S, strapThick: 0.006 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(makeMesh('locket_chain_strap', locketStrapGeo, matBrass, false));
    locketStrapGeo.dispose();

    const locketPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.42, 0.34, 0.016 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        locketPos[0], trunk.toUpperTorsoY(locketPos[1]), locketPos[2]
    ], { role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-18, 18] } });
    const locketBezelGeo = makeLatheProfile([
        [0, -0.008 * S], [0.026 * S, -0.007 * S], [0.028 * S, 0.003 * S], [0.020 * S, 0.009 * S], [0, 0.009 * S]
    ], 14, [0.85, 1.0, 1.0]);
    const locketBezel = makeMesh('doll_locket_bezel', locketBezelGeo, matBrass, false);
    locketBezel.rotation.x = Math.PI * 0.5;
    locketBezel.rotation.z = -0.18;
    corePivot.add(locketBezel);
    locketBezelGeo.dispose();

    const locketGemGeo = makeRoundedBox(0.024 * S, 0.030 * S, 0.014 * S, 0.007 * S, 2, 2.4);
    const locketGem = markNamedPart(makeMesh('doll_locket_gem', locketGemGeo, matCore, false));
    locketGem.position.set(0, 0, 0.006 * S);
    locketGem.rotation.z = -0.18;
    corePivot.add(locketGem);
    locketGemGeo.dispose();

    const backBowZ = -(torsoSpec.evalOuterAtY(0.11 * S, 0.012 * S).rz);
    const bowKnotGeo = makeRoundedBox(0.056 * S, 0.054 * S, 0.044 * S, 0.014 * S, 2, 2.4);
    const bowKnot = markNamedPart(makeMesh('back_bow_knot', bowKnotGeo, matRibbon));
    bowKnot.position.set(0, 0.11 * S, backBowZ - 0.014 * S);
    trunk.torsoPivot.add(bowKnot);
    bowKnotGeo.dispose();

    const bowLoopPts = [
        [0, -0.016 * S], [0.095 * S, -0.048 * S], [0.135 * S, -0.020 * S],
        [0.135 * S, 0.032 * S], [0.095 * S, 0.052 * S], [0, 0.016 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const loopGeo = makeBeveledExtrude(bowLoopPts, 0.026 * S, 0.008 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 });
        const loopMesh = makeMesh(`back_bow_loop_${side}`, loopGeo, matRibbon);
        loopMesh.position.set(sgn * 0.016 * S, 0.112 * S, backBowZ - 0.020 * S);
        loopMesh.rotation.set(0.12, sgn > 0 ? Math.PI - 0.34 : 0.34, sgn * 0.08);
        trunk.torsoPivot.add(loopMesh);
        loopGeo.dispose();

        const tailPts = [
            [sgn * 0.018 * S, 0.09 * S, backBowZ - 0.020 * S],
            [sgn * 0.068 * S, -0.02 * S, backBowZ - 0.058 * S],
            [sgn * 0.095 * S, -0.15 * S, backBowZ - 0.086 * S]
        ];
        const tailGeo = makeTaperedTube(tailPts, [0.022 * S, 0.030 * S, 0.036 * S], 10, 8, {
            profile: 'ribbon', aspect: 0.30, normalHint: [0, 0, -1], capEnds: true
        });
        trunk.torsoPivot.add(makeMesh(`back_bow_tail_${side}`, tailGeo, matRibbon));
        tailGeo.dispose();
    }

    if (dressTier >= 3) {
        const keyZ = -(torsoSpec.evalOuterAtY(L.torsoH * 0.66, 0.010 * S).rz);
        const escGeo = makeLatheProfile([
            [0, -0.006 * S], [0.036 * S, -0.006 * S], [0.040 * S, 0.004 * S], [0.030 * S, 0.010 * S], [0, 0.010 * S]
        ], 14);
        const escMesh = makeMesh('windup_escutcheon', escGeo, matBrass, false);
        escMesh.rotation.x = -Math.PI * 0.5;
        escMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), keyZ);
        trunk.upperTorsoHost.add(escMesh);
        escGeo.dispose();

        const keyPivot = mountPivotAtLocal('windup_key_pivot', trunk.upperTorsoHost, [
            0, trunk.toUpperTorsoY(L.torsoH * 0.66), keyZ - 0.006 * S
        ], {
            role: 'windup_key', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 6, spinAxis: 'z' }
        });
        const shaftGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.012 * S, 0.075 * S], [0.020 * S, 0.085 * S], [0.014 * S, 0.098 * S], [0, 0.098 * S]
        ], 12);
        const shaftMesh = markNamedPart(makeMesh('windup_key_shaft', shaftGeo, matBrass));
        shaftMesh.rotation.x = -Math.PI * 0.5;
        keyPivot.add(shaftMesh);
        shaftGeo.dispose();

        const rKeyLoop = 0.056 * S;
        for (const sgn of [-1, 1]) {
            const ringPts = [];
            for (let k = 0; k <= 12; k++) {
                const a = (k / 12) * Math.PI * 2;
                ringPts.push([
                    sgn * (0.048 * S + Math.cos(a) * rKeyLoop * 0.65),
                    Math.sin(a) * rKeyLoop * 0.82,
                    -0.096 * S - Math.cos(a) * 0.008 * S
                ]);
            }
            const ringGeo = makeTaperedTube(ringPts, 0.012 * S, 16, 8, { closed: true });
            keyPivot.add(makeMesh(`windup_key_wing_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matBrass));
            ringGeo.dispose();
        }
    }

    const skirtPivot = makeBonePivot('skirt_pivot', trunk.hipsPivot, [0, 0.06 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 25], z: [-15, 15] }
    });
    const backSkirtGeo = makeSubdividedSheet(0.30 * S * buildWidth, L.skirtLen, 0.014 * S, {
        segX: 8, segY: 6, topWidthRatio: 0.78, bottomWidthRatio: 1.48,
        curveZ: -0.065 * S, slopeZ: -0.05 * S, wrapCurvX: 1.25, pleatAmp: 0.014 * S, pleatCount: 6, centered: false
    });
    backSkirtGeo.translate(0, 0, -(hipSlice.rz + 0.018 * S));
    const backSkirtRig = bindAutoSkinByAxis('doll_skirt_back', backSkirtGeo, matDress, {
        boneCount: 2, bonePrefix: 'skirt_back', axis: 'y', invert: true, pinRoot: true, parent: skirtPivot, shadow: true
    });
    if (backSkirtRig.mesh) backSkirtRig.mesh.receiveShadow = false;
    backSkirtGeo.dispose();

    const frontApronGeo = makeSubdividedSheet(0.24 * S * buildWidth, L.skirtLen * 0.92, 0.012 * S, {
        segX: 6, segY: 5, topWidthRatio: 0.80, bottomWidthRatio: 1.32,
        curveZ: 0.055 * S, slopeZ: 0.045 * S, wrapCurvX: -1.15, pleatAmp: 0.010 * S, pleatCount: 5, centered: false
    });
    frontApronGeo.translate(0, 0, hipSlice.rz + 0.020 * S);
    const frontApronRig = bindAutoSkinByAxis('doll_apron_skirt', frontApronGeo, matLace, {
        boneCount: 2, bonePrefix: 'apron_hem', axis: 'y', invert: true, pinRoot: true, parent: skirtPivot, shadow: true
    });
    if (frontApronRig.mesh) frontApronRig.mesh.receiveShadow = false;
    frontApronGeo.dispose();

    if (dressTier >= 2) {
        const bellRTop = Math.max(hipSlice.rx, hipSlice.rz) + 0.022 * S;
        const bellRBot = bellRTop + (dressTier >= 3 ? 0.135 : 0.095) * S;
        const bellGeo = makeLatheProfile([
            [0, -L.skirtLen * 0.82],
            [bellRBot, -L.skirtLen * 0.82],
            [bellRBot * 0.96, -L.skirtLen * 0.44],
            [bellRTop, 0.015 * S],
            [0, 0.015 * S]
        ], 18, [1.06, 1.0, 0.96]);
        const bellSkirt = markNamedPart(makeMesh('doll_bell_skirt', bellGeo, matDress));
        bellSkirt.position.set(0, 0.055 * S, 0);
        trunk.hipsPivot.add(bellSkirt);
        bellGeo.dispose();

        const pettiGeo = makeLatheProfile([
            [0, -L.skirtLen * 0.92],
            [bellRBot * 0.94, -L.skirtLen * 0.92],
            [bellRBot * 0.92, -L.skirtLen * 0.78],
            [0, -L.skirtLen * 0.78]
        ], 18, [1.04, 1.0, 0.94]);
        const pettiMesh = makeMesh('doll_petticoat_hem', pettiGeo, matLace);
        pettiMesh.position.set(0, 0.055 * S, 0);
        trunk.hipsPivot.add(pettiMesh);
        pettiGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.052 * S, 0.058 * S, 0.11 * S, 12), matPorcelain);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0.002 * S], [0.128 * S, 0.016 * S],
        [0.092 * S, 0.036 * S], [0.068 * S, 0.052 * S], [0, 0.052 * S]
    ], 18, [1.08, 1.0, 0.96]);
    const collarMesh = markNamedPart(makeMesh('lace_collar_frill', collarGeo, matLace));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matPorcelain));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const eyeL = buildStylizedEye('eye_l', {
        radius: L.rEye, irisColor: coreHex, pupilShape: 'round', highlightStyle: 'anime_dual',
        showLash: true, showEyelid: true, eyelidColor: pal.porcelain, skinMat: matPorcelain
    });
    snapToSurface(eyeL.group, headMesh, { parent: trunk.headPivot, azimuthDeg: 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

    const eyeR = buildStylizedEye('eye_r', {
        radius: L.rEye * 0.96, irisColor: hauntedMode ? coreHex : '#5E6B7A', pupilShape: 'round', highlightStyle: 'single',
        showLash: true, showEyelid: true, eyelidColor: pal.porcelain, skinMat: matPorcelain
    });
    snapToSurface(eyeR.group, headMesh, { parent: trunk.headPivot, azimuthDeg: -22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

    for (const sgn of [-1, 1]) {
        const blushGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.008 * S, 0.008 * S, 2, 2.4);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -15, normalOffset: 0.002 * S });
        blushGeo.dispose();
    }

    mountSurfaceDecal('porcelain_crack_decal', headMesh, matCrackDecal, [0.135 * S, 0.155 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [-0.056 * S, 0.036 * S],
        parent: trunk.headPivot
    });

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matPorcelain }, {
        headH: L.headH,
        noseStyle: 'vinyl_button',
        mouthStyle: roleProfile.mouthStyle === 'none' ? 'sculpted_cavity' : roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'twin_tails', matHair, {
        hasAhoge: false,
        underHelmet: headgearStyle === 'lace_bonnet',
        claspMat: matRibbon
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'ribbon_bow') {
        const crownPt = evalVinylHeadPoint(L.headH, -26, 70, 0.026 * S);
        const headBowGroup = new THREE.Group();
        headBowGroup.name = 'head_ribbon_bow';
        headBowGroup.position.set(crownPt[0], L.headH * 0.46 + crownPt[1], crownPt[2]);
        headBowGroup.rotation.set(0.18, -0.32, 0.28);
        trunk.headPivot.add(headBowGroup);

        const hKnotGeo = makeRoundedBox(0.052 * S, 0.042 * S, 0.038 * S, 0.012 * S, 2, 2.4);
        headBowGroup.add(markNamedPart(makeMesh('head_bow_knot', hKnotGeo, matRibbon)));
        hKnotGeo.dispose();

        const hLoopPts = [
            [0, -0.014 * S], [0.088 * S, -0.042 * S], [0.122 * S, -0.014 * S],
            [0.122 * S, 0.026 * S], [0.088 * S, 0.044 * S], [0, 0.014 * S]
        ];
        for (const sgn of [-1, 1]) {
            const hLoopGeo = makeBeveledExtrude(hLoopPts, 0.022 * S, 0.007 * S, { cornerRadius: 0.010 * S, bevelSegments: 2 });
            const hLoop = makeMesh(`head_bow_loop_${sgn > 0 ? 'l' : 'r'}`, hLoopGeo, matRibbon);
            hLoop.position.set(sgn * 0.012 * S, 0.004 * S, 0);
            hLoop.rotation.y = sgn > 0 ? 0.28 : Math.PI - 0.28;
            headBowGroup.add(hLoop);
            hLoopGeo.dispose();
        }
        const pinGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const pinMesh = makeMesh('head_bow_pin', pinGeo, matBrass, false);
        pinMesh.position.set(0, 0, 0.020 * S);
        headBowGroup.add(pinMesh);
        pinGeo.dispose();
    } else if (headgearStyle === 'lace_bonnet') {
        const bonnetGeo = makeHoodShell(L.headH, {
            style: 'mage_deep',
            expand: 1.15,
            crownExpand: 1.18,
            faceOpenHalfWDeg: 64,
            faceTopElevDeg: 38,
            faceBotElevDeg: -38,
            wallThick: 0.018 * S,
            tailLength: 0.03 * S,
            tailDroop: 0.02 * S,
            neckDrapeDrop: 0.02 * S,
            shoulderFlare: 0.015 * S,
            foldAmp: 0.012 * S,
            foldFreq: 9
        });
        const bonnetMesh = markNamedPart(makeMesh('victorian_lace_bonnet', bonnetGeo, matLace));
        bonnetMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bonnetMesh);
        bonnetGeo.dispose();

        for (const sgn of [-1, 1]) {
            const rosPt = evalVinylHeadPoint(L.headH, sgn * 84, -8, 0.036 * S);
            const rosGeo = makeLatheProfile([
                [0, -0.008 * S], [0.028 * S, -0.006 * S], [0.026 * S, 0.010 * S], [0, 0.012 * S]
            ], 10);
            const ros = makeMesh(`bonnet_rosette_${sgn > 0 ? 'l' : 'r'}`, rosGeo, matRibbon, false);
            ros.rotation.z = -sgn * Math.PI * 0.5;
            ros.position.set(rosPt[0], L.headH * 0.46 + rosPt[1], rosPt[2]);
            trunk.headPivot.add(ros);
            rosGeo.dispose();
        }
    } else {
        const combPt = evalVinylHeadPoint(L.headH, 36, 68, 0.020 * S);
        const combGeo = makeRoundedBox(0.085 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const combMesh = markNamedPart(makeMesh('brass_hair_comb', combGeo, matBrass, false));
        combMesh.position.set(combPt[0], L.headH * 0.46 + combPt[1], combPt[2]);
        combMesh.rotation.set(0.24, 0.42, -0.35);
        trunk.headPivot.add(combMesh);
        combGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matPorcelain, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.050 * S, rJoint: 0.042 * S, rEnd: 0.036 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bjdElbowGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.0, yEndFrac: 0.14, clearance: 0.008 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bjd_elbow_ring_${side}`, bjdElbowGeo, matBrass, false));
        bjdElbowGeo.dispose();

        const wristCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.94, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.018 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`lace_wrist_cuff_${side}`, wristCuffGeo, matLace));
        wristCuffGeo.dispose();

        if (dressTier >= 2) {
            const puffGeo = makeLatheProfile([
                [0, -0.14 * S], [0.056 * S, -0.14 * S], [0.092 * S, -0.07 * S],
                [0.088 * S, -0.02 * S], [0.056 * S, 0.02 * S], [0, 0.02 * S]
            ], 14);
            const puffMesh = markNamedPart(makeMesh(`puff_sleeve_${side}`, puffGeo, matDress));
            puffMesh.position.set(0, -0.01 * S, 0);
            arm.upperAttachFrame.add(puffMesh);
            puffGeo.dispose();

            const sleeveBandGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.56, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.012 * S
            });
            arm.upperAttachFrame.add(makeMesh(`sleeve_lace_band_${side}`, sleeveBandGeo, matLace, false));
            sleeveBandGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matPorcelain, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLace, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const garterGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.18, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`knee_garter_${side}`, garterGeo, matRibbon, false));
        garterGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matShoe, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasBuckle: true, hasToeCap: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: dressTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipSlice.rx + 0.03 * S, 0.08 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_doll_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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