// Asset: porcelain_doll_vintage | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vintage Victorian porcelain doll with bisque sheen, layered lace crinoline, ringlet curls, and brass wind-up key.
// Rig: biped_humanoid (11/15-joint tiered) + windup_key_pivot + dressTier lace ruffle pauldrons.

export const meta = {
    id: 'porcelain_doll_vintage',
    name: 'Vintage Porcelain Doll',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'doll', 'porcelain', 'vintage', 'victorian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rose_heirloom', options: ['rose_heirloom', 'midnight_velvet', 'ivory_antique'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        dressTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'lace_bonnet', options: ['lace_bonnet', 'ribbon_bow', 'crown_tiara'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rose Heirloom', values: { colorway: 'rose_heirloom', accentColor: '', buildWidth: 1.0, dressTier: 2, headgearStyle: 'lace_bonnet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Parlor Petite', values: { colorway: 'ivory_antique', accentColor: '', buildWidth: 0.88, dressTier: 1, headgearStyle: 'ribbon_bow', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Victorian', values: { colorway: 'rose_heirloom', accentColor: '#D4A24C', buildWidth: 1.12, dressTier: 3, headgearStyle: 'lace_bonnet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Keepsake', values: { colorway: 'midnight_velvet', accentColor: '#00E5FF', buildWidth: 1.0, dressTier: 2, headgearStyle: 'crown_tiara', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Salon Tiara', values: { colorway: 'ivory_antique', accentColor: '#FF3B6B', buildWidth: 0.96, dressTier: 3, headgearStyle: 'crown_tiara', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['victorian_lace_parasol', 'antique_windup_key', 'velvet_display_stand', 'haunted_music_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeVinylHead, evalVinylHeadPoint, bakeConvexEdgeHighlight, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rose_heirloom', 'midnight_velvet', 'ivory_antique'], 'rose_heirloom');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const dressTier = clampInt(options.dressTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['lace_bonnet', 'ribbon_bow', 'crown_tiara'], 'lace_bonnet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, dressTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        rose_heirloom: { dress: '#B65268', lace: '#FFF6E8', ribbon: '#6E2236', porcelain: '#F7ECE4', hair: '#4B3022', brass: '#D4A24C', blush: '#F08C8C', stocking: '#F4EBDD', sole: '#2D211E', gem: '#E85D75', iris: '#4A6FA5' },
        midnight_velvet: { dress: '#2E3452', lace: '#EAE4DC', ribbon: '#1C2034', porcelain: '#F2E8E4', hair: '#252834', brass: '#C9A85C', blush: '#E07F8C', stocking: '#DCD7D4', sole: '#1B1D24', gem: '#6AD8F5', iris: '#5B88C9' },
        ivory_antique: { dress: '#C4AE8E', lace: '#FFF8EE', ribbon: '#704B34', porcelain: '#FAF0E6', hair: '#8A633A', brass: '#D8A954', blush: '#EE9388', stocking: '#F7EFE2', sole: '#382820', gem: '#D9536F', iris: '#5E8A6E' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.rose_heirloom;
    const gemHex = resolveHex(accentColor, pal.gem);
    const irisHex = resolveHex(accentColor, pal.iris);

    const L = strictLayout({
        S, buildWidth, dressTier,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.43 * S, torsoW: 0.32 * S * buildWidth, torsoD: 0.23 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S, shoulderHalfW: 0.185 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        skirtTopY: 0.05 * S, skirtLen: (0.29 + (dressTier - 1) * 0.025) * S,
        skirtHemR: (0.24 + (dressTier - 1) * 0.032) * S * buildWidth
    });

    const matPorcelain = makeMat('mat_doll_porcelain', 'organic_skin', {
        color: pal.porcelain, roughness: 0.36, metalness: 0.04,
        hdrClearcoat: 0.48, hdrClearcoatRoughness: 0.20, aoBottom: 0.80
    });
    const matDress = makeMat('mat_doll_dress', 'cloth_accent', {
        color: pal.dress, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLace = makeMat('mat_doll_lace', 'primary_surface', {
        color: pal.lace, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRibbon = makeMat('mat_doll_ribbon', 'secondary_trim', {
        color: pal.ribbon, roughness: 0.48, metalness: 0.06
    });
    const matHair = makeMat('mat_doll_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matBrass = makeMat('mat_doll_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32
    });
    const matBlush = makeMat('mat_doll_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.38, metalness: 0.02
    });
    const matStocking = makeMat('mat_doll_stocking', 'cloth_accent', {
        color: pal.stocking, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matSole = makeMat('mat_doll_sole', 'secondary_trim', {
        color: pal.sole, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGem = makeMat('mat_doll_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.32 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18, nightEmissive: gemHex, nightEmissiveIntensity: 1.32, nightUseAccent: true
    });

    const matDecalCameo = makeCanvasDecal('decal_doll_cameo', (ctx, w, h) => {
        ctx.fillStyle = pal.ribbon;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = pal.lace;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.40, w * 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.70, w * 0.22, h * 0.18, 0, Math.PI, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.08 });

    const matDecalLace = makeCanvasDecal('decal_doll_apron_lace', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.dress;
        ctx.lineWidth = w * 0.025;
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = pal.dress;
        for (let i = 0; i < 5; i++) {
            const cx = w * (0.18 + i * 0.16);
            ctx.beginPath();
            ctx.arc(cx, h * 0.82, w * 0.045, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.64, h * 0.46);
        ctx.lineTo(w * 0.5, h * 0.68);
        ctx.lineTo(w * 0.36, h * 0.46);
        ctx.closePath();
        ctx.stroke();
    }, { size: 256, roughness: 0.82, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rose_heirloom;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_doll_porcelain) matByName.mat_doll_porcelain.color.set(p.porcelain);
        if (matByName.mat_doll_dress) matByName.mat_doll_dress.color.set(p.dress);
        if (matByName.mat_doll_lace) matByName.mat_doll_lace.color.set(p.lace);
        if (matByName.mat_doll_ribbon) matByName.mat_doll_ribbon.color.set(p.ribbon);
        if (matByName.mat_doll_hair) matByName.mat_doll_hair.color.set(p.hair);
        if (matByName.mat_doll_brass) matByName.mat_doll_brass.color.set(p.brass);
        if (matByName.mat_doll_blush) matByName.mat_doll_blush.color.set(p.blush);
        if (matByName.mat_doll_stocking) matByName.mat_doll_stocking.color.set(p.stocking);
        if (matByName.mat_doll_sole) matByName.mat_doll_sole.color.set(p.sole);
        if (matByName.mat_doll_gem) {
            matByName.mat_doll_gem.color.set(g);
            setDayEmissive(matByName.mat_doll_gem, g, 0.18);
            setNightEmissive(matByName.mat_doll_gem, g, 1.32);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.064 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.13 * S, Math.max(hipSlice.rz * 2, 0.19 * S), 0.04 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLace);
    pelvisWrap.position.set(0, 0.025 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const skirtBotY = L.skirtTopY - L.skirtLen;
    const skirtWaistR = Math.max(hipSlice.rx, hipSlice.rz) * 1.06;
    const skirtGeo = makeLatheProfile([
        [0, L.skirtTopY],
        [skirtWaistR, L.skirtTopY],
        [skirtWaistR * 1.24, L.skirtTopY - L.skirtLen * 0.22],
        [L.skirtHemR * 0.88, L.skirtTopY - L.skirtLen * 0.58],
        [L.skirtHemR, skirtBotY + 0.014 * S],
        [L.skirtHemR * 0.96, skirtBotY],
        [0, skirtBotY + 0.02 * S]
    ], 24, [1.0, 1.0, 0.94]);
    const skirtMesh = markNamedPart(makeMesh('doll_crinoline_skirt', skirtGeo, matDress));
    trunk.hipsPivot.add(skirtMesh);
    skirtGeo.dispose();

    const pettiTopY = skirtBotY + 0.036 * S;
    const pettiBotY = skirtBotY - 0.034 * S;
    const pettiGeo = makeLatheProfile([
        [0, pettiTopY],
        [L.skirtHemR * 0.92, pettiTopY],
        [L.skirtHemR * 1.03, pettiBotY + 0.012 * S],
        [L.skirtHemR * 0.99, pettiBotY],
        [0, pettiBotY + 0.016 * S]
    ], 24, [1.0, 1.0, 0.94]);
    trunk.hipsPivot.add(markNamedPart(makeMesh('doll_petticoat_lace', pettiGeo, matLace)));
    pettiGeo.dispose();

    if (dressTier >= 2) {
        const peplumBotY = L.skirtTopY - L.skirtLen * 0.48;
        const peplumGeo = makeLatheProfile([
            [0, L.skirtTopY + 0.008 * S],
            [skirtWaistR * 1.06, L.skirtTopY + 0.008 * S],
            [L.skirtHemR * 0.84, peplumBotY + 0.014 * S],
            [L.skirtHemR * 0.80, peplumBotY],
            [0, peplumBotY + 0.016 * S]
        ], 22, [1.02, 1.0, 0.96]);
        trunk.hipsPivot.add(markNamedPart(makeMesh('doll_overskirt_peplum', peplumGeo, matLace)));
        peplumGeo.dispose();

        const apronW = 0.16 * S * buildWidth;
        const apronH = L.skirtLen * 0.72;
        const apronGeo = makeCurvedPatch(apronW, apronH, 0.010 * S, 1.4 / Math.max(0.08, apronW), 0.35 / Math.max(0.08, apronH), { segX: 8, segY: 8, oval: 0.25 });
        const apronMesh = markNamedPart(makeMesh('doll_front_apron', apronGeo, matLace));
        apronMesh.position.set(0, L.skirtTopY - apronH * 0.48, L.skirtHemR * 0.76);
        apronMesh.rotation.x = -0.34;
        trunk.hipsPivot.add(apronMesh);
        mountSurfaceDecal('doll_apron_embroidery', apronMesh, matDecalLace, [apronW * 0.76, apronH * 0.72], {
            face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: apronMesh
        });
        apronGeo.dispose();
    }

    if (dressTier >= 3) {
        const flounceY = skirtBotY + 0.068 * S;
        const flounceGeo = makeLatheProfile([
            [0, flounceY + 0.032 * S],
            [L.skirtHemR * 0.94, flounceY + 0.032 * S],
            [L.skirtHemR * 1.06, flounceY - 0.016 * S],
            [L.skirtHemR * 1.01, flounceY - 0.028 * S],
            [0, flounceY - 0.01 * S]
        ], 24, [1.0, 1.0, 0.94]);
        trunk.hipsPivot.add(markNamedPart(makeMesh('doll_tier3_flounce', flounceGeo, matRibbon)));
        flounceGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('doll_torso_core', torsoSpec.makeTorsoGeo(), matPorcelain));
    trunk.torsoPivot.add(torsoMesh);

    const bodiceGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.92, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.022 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('doll_velvet_bodice', bodiceGeo, matDress)));
    bodiceGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('doll_waist_sash', sashGeo, matRibbon)));
    sashGeo.dispose();

    const frontPlacketY = L.torsoH * 0.56;
    const frontPos = torsoSpec.evalOuterSurfaceAt(frontPlacketY, 0, 0.004 * S);
    for (let i = 0; i < 3; i++) {
        const bY = L.torsoH * (0.28 + i * 0.15);
        const bPos = torsoSpec.evalOuterSurfaceAt(bY, 0, 0.004 * S);
        const btnGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const btn = makeMesh(`bodice_pearl_${i + 1}`, btnGeo, matLace, false);
        btn.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(btn);
        btnGeo.dispose();
    }

    const rBrooch = 0.032 * S;
    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0, 0.004 * S);
    const broochGeo = new THREE.CylinderGeometry(rBrooch, rBrooch * 1.08, 0.016 * S, 16);
    broochGeo.rotateX(Math.PI * 0.5);
    const broochMesh = markNamedPart(makeMesh('doll_cameo_brooch', broochGeo, matBrass));
    broochMesh.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    trunk.upperTorsoHost.add(broochMesh);
    mountSurfaceDecal('doll_cameo_portrait', broochMesh, matDecalCameo, [rBrooch * 1.72, rBrooch * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: broochMesh
    });
    broochGeo.dispose();

    const pendantGeo = new THREE.OctahedronGeometry(0.013 * S, 1);
    const pendantMesh = makeMesh('doll_brooch_gem', pendantGeo, matGem, false);
    pendantMesh.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1] - rBrooch * 1.15), broochPos[2] + 0.005 * S);
    pendantMesh.scale.set(0.8, 1.3, 0.65);
    trunk.upperTorsoHost.add(pendantMesh);
    pendantGeo.dispose();

    const hipBowPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.42, 0.006 * S);
    const locketKnotGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const locketKnot = makeMesh('asym_hip_ribbon_knot', locketKnotGeo, matRibbon);
    locketKnot.position.set(hipBowPos[0], hipBowPos[1], hipBowPos[2]);
    trunk.torsoPivot.add(locketKnot);
    locketKnotGeo.dispose();

    const locketDropGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.012 * S, 12);
    locketDropGeo.rotateZ(Math.PI * 0.5);
    const locketDrop = makeMesh('asym_hip_locket', locketDropGeo, matBrass, false);
    locketDrop.position.set(hipBowPos[0] + 0.018 * S, hipBowPos[1] - 0.055 * S, hipBowPos[2] + 0.012 * S);
    trunk.torsoPivot.add(locketDrop);
    locketDropGeo.dispose();

    const backBowPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI, 0.006 * S);
    const bustleKnotGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.034 * S, 0.012 * S, 2, 2.4);
    const bustleKnot = markNamedPart(makeMesh('doll_bustle_bow_knot', bustleKnotGeo, matRibbon));
    bustleKnot.position.set(backBowPos[0], backBowPos[1], backBowPos[2] - 0.008 * S);
    trunk.torsoPivot.add(bustleKnot);
    bustleKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const loopGeo = makeRoundedBox(0.095 * S, 0.064 * S, 0.032 * S, 0.016 * S, 2, 2.4, 0.85);
        const loopMesh = makeMesh(`doll_bustle_loop_${tag}`, loopGeo, matRibbon);
        loopMesh.position.set(sgn * 0.062 * S, backBowPos[1] + 0.006 * S, backBowPos[2] - 0.024 * S);
        loopMesh.rotation.set(0.12, -sgn * 0.34, sgn * 0.16);
        trunk.torsoPivot.add(loopMesh);
        loopGeo.dispose();

        const tailPts = [
            [sgn * 0.018 * S, backBowPos[1] - 0.01 * S, backBowPos[2] - 0.012 * S],
            [sgn * 0.052 * S, backBowPos[1] - 0.095 * S, backBowPos[2] - 0.056 * S],
            [sgn * 0.072 * S, backBowPos[1] - 0.185 * S, backBowPos[2] - 0.092 * S]
        ];
        const tailGeo = makeTaperedTube(tailPts, [0.014 * S, 0.022 * S, 0.028 * S], 8, 6, { profile: 'ribbon', aspect: 0.32, normalHint: [0, 0, -1] });
        trunk.torsoPivot.add(makeMesh(`doll_bustle_tail_${tag}`, tailGeo, matRibbon));
        tailGeo.dispose();
    }

    const backKeyY = L.torsoH * 0.62;
    const backKeyAnchor = torsoSpec.evalOuterSurfaceAt(backKeyY, Math.PI, -0.008 * S);
    const escutcheonGeo = new THREE.CylinderGeometry(0.032 * S, 0.036 * S, 0.018 * S, 14);
    escutcheonGeo.rotateX(Math.PI * 0.5);
    const escutcheon = makeMesh('doll_keyhole_plate', escutcheonGeo, matBrass);
    escutcheon.position.set(0, trunk.toUpperTorsoY(backKeyY), backKeyAnchor[2] - 0.004 * S);
    trunk.upperTorsoHost.add(escutcheon);
    escutcheonGeo.dispose();

    const windupPivot = mountPivotAtLocal('windup_key_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(backKeyY), backKeyAnchor[2] - 0.010 * S], {
        role: 'windup_key', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'z' }
    });
    const keyShaftGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.088 * S, 10);
    keyShaftGeo.rotateX(Math.PI * 0.5);
    const keyShaft = markNamedPart(makeMesh('windup_key_shaft', keyShaftGeo, matBrass));
    keyShaft.position.set(0, 0, -0.038 * S);
    windupPivot.add(keyShaft);
    keyShaftGeo.dispose();

    const rKeyLoop = 0.044 * S;
    for (const sgn of [-1, 1]) {
        const keyLoopGeo = new THREE.TorusGeometry(rKeyLoop, 0.011 * S, 8, 16);
        const keyLoop = makeMesh(`windup_key_wing_${sgn > 0 ? 'l' : 'r'}`, keyLoopGeo, matBrass);
        keyLoop.position.set(sgn * (rKeyLoop * 0.86), 0, -0.082 * S);
        windupPivot.add(keyLoop);
        keyLoopGeo.dispose();
    }
    const keyGemGeo = new THREE.OctahedronGeometry(0.016 * S, 1);
    const keyGem = makeMesh('windup_key_gem', keyGemGeo, matGem, false);
    keyGem.position.set(0, 0, -0.086 * S);
    windupPivot.add(keyGem);
    keyGemGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.052 * S, 0.058 * S, 0.11 * S, 12), matPorcelain);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.064 * S, 0],
        [0.125 * S, 0.008 * S],
        [0.118 * S, 0.024 * S],
        [0.068 * S, 0.034 * S],
        [0, 0.034 * S]
    ], 20, [1.06, 1.0, 0.96]);
    const collarMesh = markNamedPart(makeMesh('doll_lace_collar', collarGeo, matLace));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('doll_porcelain_head', makeVinylHead(L.headH, 20), matPorcelain));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.072 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: irisHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.porcelain, skinMat: matPorcelain
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 21, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
        blushGeo.scale(1.25, 0.72, 0.32);
        const blushMesh = makeMesh(`doll_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 29, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matPorcelain, lip: matRibbon }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const anchor = evalVinylHeadPoint(L.headH, sgn * 84, -8, 0.016 * S);
        const rCurl = 0.022 * S;
        const curlPts = [];
        for (let k = 0; k <= 10; k++) {
            const t = k / 10;
            const ang = t * Math.PI * 3.5 * sgn;
            curlPts.push([
                anchor[0] + sgn * 0.022 * S * t + Math.cos(ang) * rCurl * (0.65 + t * 0.35),
                L.headH * 0.46 + anchor[1] - t * 0.24 * S,
                anchor[2] - 0.028 * S * t + Math.sin(ang) * rCurl
            ]);
        }
        const curlGeo = makeTaperedTube(curlPts, [0.026 * S, 0.024 * S, 0.020 * S, 0.012 * S], 18, 8);
        trunk.headPivot.add(markNamedPart(makeMesh(`doll_ringlet_curl_${tag}`, curlGeo, matHair)));
        curlGeo.dispose();
    }

    if (headgearStyle === 'lace_bonnet') {
        const bonnetPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -92 + (184 * i) / 12;
            const el = 26 + 34 * Math.cos((az * Math.PI) / 180);
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.032 * S);
            bonnetPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const brimGeo = makeTaperedTube(bonnetPts, [0.024 * S, 0.044 * S, 0.052 * S, 0.044 * S, 0.024 * S], 18, 8, {
            profile: 'ribbon', aspect: 0.46, normalHint: [0, 0.4, 0.9]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('doll_bonnet_brim', brimGeo, matLace)));
        brimGeo.dispose();

        const bandPts = bonnetPts.map((p) => [p[0] * 0.96, p[1] + 0.008 * S, p[2] - 0.022 * S]);
        const bandGeo = makeTaperedTube(bandPts, 0.020 * S, 16, 8, { profile: 'strap', aspect: 0.52, normalHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh('doll_bonnet_ribbon', bandGeo, matRibbon));
        bandGeo.dispose();

        const roseAnchor = evalVinylHeadPoint(L.headH, 54, 42, 0.046 * S);
        const roseGeo = new THREE.DodecahedronGeometry(0.034 * S, 1);
        const roseMesh = markNamedPart(makeMesh('doll_bonnet_rosette_l', roseGeo, matDress));
        roseMesh.position.set(roseAnchor[0], L.headH * 0.46 + roseAnchor[1], roseAnchor[2]);
        trunk.headPivot.add(roseMesh);
        roseGeo.dispose();

        const roseGemGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        const roseGem = makeMesh('doll_bonnet_rosette_gem', roseGemGeo, matGem, false);
        roseGem.position.set(roseAnchor[0] + 0.012 * S, L.headH * 0.46 + roseAnchor[1] + 0.008 * S, roseAnchor[2] + 0.022 * S);
        trunk.headPivot.add(roseGem);
        roseGemGeo.dispose();
    } else if (headgearStyle === 'ribbon_bow') {
        const crownPt = evalVinylHeadPoint(L.headH, 16, 76, 0.024 * S);
        const bowY = L.headH * 0.46 + crownPt[1];
        const knotGeo = makeRoundedBox(0.048 * S, 0.040 * S, 0.036 * S, 0.012 * S, 2, 2.4);
        const knot = markNamedPart(makeMesh('doll_head_bow_knot', knotGeo, matRibbon));
        knot.position.set(crownPt[0], bowY, crownPt[2]);
        trunk.headPivot.add(knot);
        knotGeo.dispose();

        for (const sgn of [-1, 1]) {
            const loopGeo = makeRoundedBox(0.11 * S, 0.068 * S, 0.036 * S, 0.018 * S, 2, 2.4, 0.85);
            const loop = makeMesh(`doll_head_bow_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matRibbon);
            loop.position.set(crownPt[0] + sgn * 0.068 * S, bowY + 0.010 * S, crownPt[2] - 0.006 * S);
            loop.rotation.set(0.14, -sgn * 0.22, sgn * 0.24);
            trunk.headPivot.add(loop);
            loopGeo.dispose();
        }
        const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        const stud = makeMesh('doll_head_bow_pearl', studGeo, matGem, false);
        stud.position.set(crownPt[0], bowY + 0.004 * S, crownPt[2] + 0.018 * S);
        trunk.headPivot.add(stud);
        studGeo.dispose();
    } else {
        const tiaraY = L.headH * 0.88;
        const rTiara = L.headRx * 0.56;
        const bandGeo = new THREE.TorusGeometry(rTiara, 0.010 * S, 8, 20);
        bandGeo.rotateX(Math.PI * 0.5);
        const band = markNamedPart(makeMesh('doll_brass_tiara_band', bandGeo, matBrass));
        band.position.set(0, tiaraY, 0.012 * S);
        band.rotation.x = -0.14;
        trunk.headPivot.add(band);
        bandGeo.dispose();

        for (let i = -2; i <= 2; i++) {
            const ang = i * 0.38;
            const spireH = (0.068 - Math.abs(i) * 0.014) * S;
            const spireGeo = new THREE.ConeGeometry(0.014 * S, spireH, 6);
            const spire = makeMesh(`doll_tiara_spire_${i + 3}`, spireGeo, matBrass);
            spire.position.set(Math.sin(ang) * rTiara, tiaraY + spireH * 0.45, 0.012 * S + Math.cos(ang) * rTiara);
            trunk.headPivot.add(spire);
            spireGeo.dispose();
        }
        const tiaraGemGeo = new THREE.OctahedronGeometry(0.018 * S, 1);
        const tiaraGem = makeMesh('doll_tiara_gem', tiaraGemGeo, matGem, false);
        tiaraGem.position.set(0, tiaraY + 0.036 * S, 0.018 * S + rTiara);
        trunk.headPivot.add(tiaraGem);
        tiaraGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matPorcelain, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.052 * S, rJoint: 0.042 * S, rEnd: 0.036 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const puffGeo = makeRoundedBox(0.112 * S, 0.125 * S, 0.112 * S, 0.046 * S, 2, 2.5, 0.92);
        const puff = markNamedPart(makeMesh(`doll_puff_sleeve_${side}`, puffGeo, matDress));
        puff.position.set(0, -0.052 * S, 0);
        arm.upperAttachFrame.add(puff);
        puffGeo.dispose();

        const bjdRingGeo = new THREE.TorusGeometry(0.040 * S, 0.006 * S, 6, 12);
        bjdRingGeo.rotateX(Math.PI * 0.5);
        const bjdRing = makeMesh(`doll_elbow_bjd_seam_${side}`, bjdRingGeo, matBrass, false);
        bjdRing.position.set(0, 0, 0);
        arm.lowerAttachFrame.add(bjdRing);
        bjdRingGeo.dispose();

        const cuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.62, yEndFrac: 0.94, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.014 * S });
        arm.lowerAttachFrame.add(makeMesh(`doll_wrist_lace_${side}`, cuffGeo, matLace));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matPorcelain, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (dressTier >= 2) {
            const frillPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const fW = 0.115 * S * (0.90 + dressTier * 0.08);
            const frillGeo = bakeConvexEdgeHighlight(makeCurvedPatch(fW, 0.115 * S, 0.016 * S, 2.6 / Math.max(0.05, fW), 1.3 / Math.max(0.05, 0.115 * S), { oval: 0.78 }), 0.10);
            const frillMesh = makeMesh(`doll_shoulder_frill_${side}`, frillGeo, matLace);
            frillMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.38);
            frillMesh.position.set(sgn * (fW * 0.32), 0.018 * S, 0);
            frillPivot.add(frillMesh);
            frillGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matStocking, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.062 * S, rJoint: 0.050 * S, rEnd: 0.042 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const sockCuffGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.42, yEndFrac: 0.62, clearance: 0.010 * S, flareTop: 0.012 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`doll_sock_lace_${side}`, sockCuffGeo, matLace));
        sockCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matRibbon, sole: matSole, hardware: matBrass
        }, { leg, soleH: L.soleH, bootH: 0.085 * S, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: dressTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.46, 0.04 * S, 0.05 * S], [0, Math.PI * 0.35, 0], {
        accepts: ['pickup', 'prop_small']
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