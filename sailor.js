// Asset: sailor | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi nautical sailor with neckerchief scarf, sailor collar, sea-bag & lantern tiers.

export const meta = {
    id: 'sailor',
    name: 'Nautical Sailor',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'sailor', 'nautical', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_navy', options: ['classic_navy', 'harbor_storm', 'sunset_merchant'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.20, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'dixie_cap', options: ['dixie_cap', 'captain_peaked', 'bare_head'] },
        gearTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Deckhand',
            values: { colorway: 'classic_navy', accentColor: '', buildWidth: 1.04, headgearStyle: 'dixie_cap', gearTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Off-Duty Cabin Boy',
            values: { colorway: 'classic_navy', accentColor: '', buildWidth: 0.90, headgearStyle: 'bare_head', gearTier: 1, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Storm Watch Captain',
            values: { colorway: 'harbor_storm', accentColor: '', buildWidth: 1.20, headgearStyle: 'captain_peaked', gearTier: 3, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Watch Lantern',
            values: { colorway: 'harbor_storm', accentColor: '#FF9E2C', buildWidth: 1.04, headgearStyle: 'captain_peaked', gearTier: 3, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Merchant Quartermaster',
            values: { colorway: 'sunset_merchant', accentColor: '#00E5FF', buildWidth: 0.96, headgearStyle: 'dixie_cap', gearTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['brass_spyglass', 'sailor_duffel_pack', 'wooden_ship_wheel', 'harbor_lighthouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye,
        buildHumanoidFacialFeatures, buildStylizedHairstyle, makeSkinnedLimb,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_navy', 'harbor_storm', 'sunset_merchant'], 'classic_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.04);
    const headgearStyle = pick(options.headgearStyle, ['dixie_cap', 'captain_peaked', 'bare_head'], 'dixie_cap');
    const gearTier = clampInt(options.gearTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, gearTier, nightMode, scale: S });

    const PALETTES = {
        classic_navy: {
            primary: '#F2EFE6', navy: '#233B6E', accent: '#C93B4B', leather: '#5A3A22',
            metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', rope: '#C9AE82',
            sole: '#262A34', blush: '#FF8A80', glow: '#FF9E2C', iris: '#2F6FD6'
        },
        harbor_storm: {
            primary: '#E0A82E', navy: '#1E2E46', accent: '#D94E3B', leather: '#3D2B1F',
            metal: '#B8C4D0', skin: '#F2C1A0', hair: '#262A34', rope: '#BFA57A',
            sole: '#1D2129', blush: '#FF8A80', glow: '#FF9E2C', iris: '#3B8C5A'
        },
        sunset_merchant: {
            primary: '#E8D8BE', navy: '#255B6A', accent: '#C84B31', leather: '#6B4423',
            metal: '#E0B44E', skin: '#E8B898', hair: '#4A2E1B', rope: '#D4BC94',
            sole: '#2B2420', blush: '#F0887A', glow: '#00E5FF', iris: '#255B6A'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_navy;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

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
        rEye: 0.065 * 0.42 * S,
        rCompass: 0.022 * S,
        rLantern: 0.036 * S
    });

    const matSkin = makeMat('mat_sailor_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matPrimary = makeMat('mat_sailor_jumper', 'primary_surface', { color: pal.primary, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matNavy = makeMat('mat_sailor_navy', 'secondary_trim', { color: pal.navy, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matAccent = makeMat('mat_sailor_neckerchief', 'cloth_accent', { color: accentHex, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_sailor_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_sailor_brass', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_sailor_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matRope = makeMat('mat_sailor_rope', 'wood_natural', { color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matSole = makeMat('mat_sailor_sole', 'stone_mineral', { color: pal.sole, roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matBlush = makeMat('mat_sailor_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0 });
    const matGlass = makeMat('mat_sailor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42,
        side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_sailor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matAnchorDecal = makeCanvasDecal('mat_sailor_anchor_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            bgColor: pal.navy, primaryColor: pal.metal, accentColor: pal.primary, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.28 });

    const matCompassDecal = makeCanvasDecal('mat_sailor_compass_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: '#FFF6E5', primaryColor: pal.navy, accentColor: accentHex, transparentBg: false
        });
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', w * 0.5, h * 0.18, w * 0.28);
    }, {
        size: 256, clipCircle: true, roughness: 0.16, metalness: 0.12,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_navy;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sailor_jumper) matByName.mat_sailor_jumper.color.set(p.primary);
        if (matByName.mat_sailor_navy) matByName.mat_sailor_navy.color.set(p.navy);
        if (matByName.mat_sailor_neckerchief) matByName.mat_sailor_neckerchief.color.set(aHex);
        if (matByName.mat_sailor_leather) matByName.mat_sailor_leather.color.set(p.leather);
        if (matByName.mat_sailor_brass) matByName.mat_sailor_brass.color.set(p.metal);
        if (matByName.mat_sailor_rope) matByName.mat_sailor_rope.color.set(p.rope);
        if (matByName.mat_sailor_glow) {
            matByName.mat_sailor_glow.color.set(gHex);
            setDayEmissive(matByName.mat_sailor_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_sailor_glow, gHex, 1.55);
        }
        if (matByName.mat_sailor_compass_decal) {
            setNightEmissive(matByName.mat_sailor_compass_decal, gHex, 0.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matNavy));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matNavy));
    trunk.torsoPivot.add(torsoMesh);

    const jumperGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.96, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.022 * S
    });
    const jumperMesh = markNamedPart(makeMesh('sailor_jumper', jumperGeo, matPrimary));
    trunk.torsoPivot.add(jumperMesh);
    jumperGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('sailor_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.058 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('sailor_belt_buckle', buckleGeo, matMetal, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, -0.34, 0.005 * S);
    const badgePlateGeo = makeLatheProfile([
        [0, -0.004 * S], [0.028 * S, -0.004 * S], [0.030 * S, 0.002 * S], [0.026 * S, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const badgePlate = makeMesh('chest_anchor_plate', badgePlateGeo, matMetal, false);
    badgePlate.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgePlate.rotation.set(Math.PI * 0.5, -0.30, 0);
    trunk.upperTorsoHost.add(badgePlate);
    badgePlateGeo.dispose();
    mountSurfaceDecal('chest_anchor_decal', badgePlate, matAnchorDecal, [0.048 * S, 0.048 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const collarBackW = L.torsoW * 0.88;
    const collarBackH = 0.155 * S;
    const backUpperSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.82, 0.006 * S);
    const collarBackGeo = makeRoundedBox(collarBackW, collarBackH, 0.020 * S, 0.007 * S, 2, 2.4, 0.96);
    const collarBack = markNamedPart(makeMesh('sailor_collar_back', collarBackGeo, matNavy));
    collarBack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.81), -(backUpperSlice.rz + 0.004 * S));
    collarBack.rotation.set(0.16, 0, 0);
    trunk.upperTorsoHost.add(collarBack);
    collarBackGeo.dispose();

    const stripeW = collarBackW * 0.88;
    const stripeBotGeo = makeRoundedBox(stripeW, 0.011 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    const stripeBot = makeMesh('collar_stripe_bot', stripeBotGeo, matPrimary, false);
    stripeBot.position.set(0, -collarBackH * 0.34, -0.012 * S);
    collarBack.add(stripeBot);
    stripeBotGeo.dispose();

    const stripeMidGeo = makeRoundedBox(stripeW * 0.94, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    const stripeMid = makeMesh('collar_stripe_mid', stripeMidGeo, matPrimary, false);
    stripeMid.position.set(0, -collarBackH * 0.16, -0.012 * S);
    collarBack.add(stripeMid);
    stripeMidGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lapelGeo = makeRoundedBox(0.068 * S, 0.135 * S, 0.022 * S, 0.007 * S, 2, 2.3);
        const lapel = makeMesh(`sailor_lapel_${side}`, lapelGeo, matNavy);
        const lapelPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, sgn * 0.42, 0.002 * S);
        lapel.position.set(lapelPt[0], trunk.toUpperTorsoY(lapelPt[1]), lapelPt[2]);
        lapel.rotation.set(-0.22, sgn * 0.36, -sgn * 0.34);
        trunk.upperTorsoHost.add(lapel);
        lapelGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.25, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.048 * S, 0.012 * S, 2, 2.4);
    const beltPouch = markNamedPart(makeMesh('belt_pouch_r', pouchGeo, matLeather));
    beltPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    beltPouch.rotation.set(0, -1.25, 0.06);
    trunk.torsoPivot.add(beltPouch);
    pouchGeo.dispose();

    const claspGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    const pouchClasp = makeMesh('belt_pouch_clasp', claspGeo, matMetal, false);
    pouchClasp.position.set(0, 0.006 * S, 0.026 * S);
    beltPouch.add(pouchClasp);
    claspGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: pal.iris, highlightStyle: 'anime_dual', showLash: true, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });
        const blushGeo = makeLatheProfile([
            [0, -0.003 * S], [0.020 * S, -0.002 * S], [0.022 * S, 0.002 * S], [0, 0.004 * S]
        ], 10, [1.35, 1.0, 0.85]);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.001 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        hasAhoge: headgearStyle === 'bare_head',
        underHelmet: headgearStyle !== 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'dixie_cap') {
        const capGroup = makeGroup('sailor_dixie_cap');
        capGroup.position.set(0.012 * S, L.headH * 0.85, -0.012 * S);
        capGroup.rotation.set(-0.08, 0.04, -0.11);
        trunk.headPivot.add(capGroup);

        const capBodyGeo = makeLatheProfile([
            [0, -0.012 * S], [0.155 * S, -0.012 * S], [0.190 * S, 0.018 * S],
            [0.205 * S, 0.068 * S], [0.188 * S, 0.115 * S], [0.155 * S, 0.098 * S],
            [0.135 * S, 0.112 * S], [0.075 * S, 0.122 * S], [0, 0.124 * S]
        ], 24);
        capGroup.add(markNamedPart(makeMesh('dixie_cap_crown', capBodyGeo, matPrimary)));
        capBodyGeo.dispose();

        const capBandGeo = makeLatheProfile([
            [0.156 * S, 0.004 * S], [0.168 * S, 0.006 * S], [0.184 * S, 0.028 * S], [0.166 * S, 0.030 * S]
        ], 22);
        capGroup.add(makeMesh('dixie_cap_band', capBandGeo, matNavy, false));
        capBandGeo.dispose();

        const capPinGeo = makeRoundedBox(0.026 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, 2.2);
        const capPin = makeMesh('dixie_cap_pin', capPinGeo, matMetal, false);
        capPin.position.set(0, 0.056 * S, 0.198 * S);
        capGroup.add(capPin);
        capPinGeo.dispose();
    } else if (headgearStyle === 'captain_peaked') {
        const capGroup = makeGroup('captain_peaked_cap');
        capGroup.position.set(0, L.headH * 0.84, -0.006 * S);
        capGroup.rotation.set(-0.06, 0, -0.05);
        trunk.headPivot.add(capGroup);

        const capBandGeo = makeLatheProfile([
            [0, -0.014 * S], [0.185 * S, -0.014 * S], [0.192 * S, 0.042 * S], [0, 0.042 * S]
        ], 24);
        capGroup.add(markNamedPart(makeMesh('captain_cap_band', capBandGeo, matNavy)));
        capBandGeo.dispose();

        const capCrownGeo = makeLatheProfile([
            [0, 0.036 * S], [0.186 * S, 0.036 * S], [0.236 * S, 0.098 * S],
            [0.218 * S, 0.132 * S], [0.120 * S, 0.142 * S], [0, 0.144 * S]
        ], 24);
        capGroup.add(markNamedPart(makeMesh('captain_cap_crown', capCrownGeo, matPrimary)));
        capCrownGeo.dispose();

        const visorGeo = makeCurvedPatch(0.24 * S, 0.13 * S, 0.014 * S, 2.6 / (0.24 * S), 0.8 / (0.13 * S), { oval: 0.82 });
        const visorMesh = makeMesh('captain_cap_visor', visorGeo, matSole);
        visorMesh.position.set(0, 0.006 * S, 0.195 * S);
        visorMesh.rotation.set(Math.PI * 0.5 + 0.16, 0, 0);
        capGroup.add(visorMesh);
        visorGeo.dispose();

        const cordGeo = makeTaperedTube([
            [-0.175 * S, 0.022 * S, 0.055 * S],
            [-0.105 * S, 0.016 * S, 0.168 * S],
            [0, 0.014 * S, 0.200 * S],
            [0.105 * S, 0.016 * S, 0.168 * S],
            [0.175 * S, 0.022 * S, 0.055 * S]
        ], 0.008 * S, 16, 8);
        capGroup.add(makeMesh('captain_cap_cord', cordGeo, matMetal, false));
        cordGeo.dispose();

        const crestGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.016 * S, 0.008 * S, 2, 2.4);
        const crestMesh = makeMesh('captain_cap_crest', crestGeo, matMetal, false);
        crestMesh.position.set(0, 0.072 * S, 0.210 * S);
        crestMesh.rotation.set(-0.20, 0, 0);
        capGroup.add(crestMesh);
        crestGeo.dispose();
    } else {
        const knotGeo = makeRoundedBox(0.058 * S, 0.046 * S, 0.036 * S, 0.014 * S, 2, 2.3);
        const knotMesh = makeMesh('bandana_knot', knotGeo, matAccent);
        knotMesh.position.set(0, L.headH * 0.56, -(L.headRz + 0.010 * S));
        trunk.headPivot.add(knotMesh);
        knotGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tailGeo = makeTaperedTube([
                [sgn * 0.012 * S, L.headH * 0.55, -(L.headRz + 0.012 * S)],
                [sgn * 0.046 * S, L.headH * 0.44, -(L.headRz + 0.032 * S)],
                [sgn * 0.068 * S, L.headH * 0.30, -(L.headRz + 0.026 * S)]
            ], [0.014 * S, 0.018 * S, 0.007 * S], 10, 8, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 0, -1] });
            trunk.headPivot.add(makeMesh(`bandana_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matAccent));
            tailGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matPrimary, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.52, yEndFrac: 0.96,
            clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matNavy));
        cuffGeo.dispose();

        const btnGeo = makeLatheProfile([
            [0, -0.004 * S], [0.009 * S, -0.004 * S], [0.009 * S, 0.004 * S], [0, 0.005 * S]
        ], 10);
        const cuffBtn = makeMesh(`cuff_btn_${side}`, btnGeo, matMetal, false);
        cuffBtn.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.72, 0.012 * S);
        cuffBtn.rotation.set(0, 0, -sgn * Math.PI * 0.5);
        arm.lowerAttachFrame.add(cuffBtn);
        btnGeo.dispose();

        if (side === 'l') {
            const compGeo = makeLatheProfile([
                [0, -0.006 * S], [L.rCompass, -0.006 * S], [L.rCompass * 1.06, 0.006 * S],
                [L.rCompass * 0.94, 0.012 * S], [0, 0.012 * S]
            ], 16);
            const compassCase = markNamedPart(makeMesh('wrist_compass_l', compGeo, matMetal, false));
            compassCase.position.set(0.050 * S, -L.lowerArmLen * 0.80, 0.020 * S);
            compassCase.rotation.set(0.18, 0, -Math.PI * 0.42);
            arm.lowerAttachFrame.add(compassCase);
            compGeo.dispose();
            mountSurfaceDecal('wrist_compass_dial', compassCase, matCompassDecal, [L.rCompass * 1.65, L.rCompass * 1.65], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (gearTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const epW = 0.115 * S;
            const epGeo = bakeConvexEdgeHighlight(makeCurvedPatch(epW, 0.088 * S, 0.018 * S, 2.2 / epW, 1.0 / (0.088 * S), { oval: 0.65 }), 0.12);
            const epMesh = markNamedPart(makeMesh(`epaulette_${side}`, epGeo, matNavy));
            epMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.34);
            epMesh.position.set(sgn * (epW * 0.30), 0.016 * S, 0);
            pPivot.add(epMesh);
            epGeo.dispose();

            const fringeGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.084 * S, 0.008 * S, 2, 2.3);
            const fringe = makeMesh(`epaulette_fringe_${side}`, fringeGeo, matMetal, false);
            fringe.position.set(sgn * (epW * 0.72), 0.002 * S, 0);
            pPivot.add(fringe);
            fringeGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matNavy, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const pantCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.56,
            clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.016 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`trouser_cuff_${side}`, pantCuffGeo, matNavy));
        pantCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matAccent, {
        scale: S, side: 'r', hasFrontDrape: true, hasTail: true,
        frontDrapeLen: 0.17 * S, tailLen: 0.24 * S, tasselMat: matMetal
    });

    if (gearTier >= 2) {
        const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.85, 0.004 * S);
        const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.25, 0.004 * S);
        const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
            mode: 'cross_chest', clearance: 0.015 * S, strapWidth: 0.032 * S, strapThick: 0.009 * S,
            inBackMountSpace: false
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('sea_bandolier_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        const backRollZ = -(torsoSpec.evalOuterAtY(L.torsoH * 0.40, 0.008 * S).rz + 0.060 * S);
        const seaBagGroup = makeGroup('sailor_seabag_roll');
        seaBagGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.36), backRollZ);
        trunk.upperTorsoHost.add(seaBagGroup);

        const bagGeo = makeLatheProfile([
            [0, -0.145 * S], [0.048 * S, -0.142 * S], [0.068 * S, -0.110 * S],
            [0.070 * S, 0.110 * S], [0.048 * S, 0.142 * S], [0, 0.145 * S]
        ], 18);
        const bagMesh = markNamedPart(makeMesh('seabag_body', bagGeo, matRope));
        bagMesh.rotation.set(0, 0, Math.PI * 0.5);
        seaBagGroup.add(bagMesh);
        bagGeo.dispose();

        for (const xOff of [-0.075 * S, 0.075 * S]) {
            const cinchGeo = makeLatheProfile([
                [0.068 * S, -0.012 * S], [0.076 * S, -0.012 * S], [0.076 * S, 0.012 * S], [0.068 * S, 0.012 * S]
            ], 16);
            const cinch = makeMesh(`seabag_strap_${xOff > 0 ? 'l' : 'r'}`, cinchGeo, matLeather, false);
            cinch.position.set(xOff, 0, 0);
            cinch.rotation.set(0, 0, Math.PI * 0.5);
            seaBagGroup.add(cinch);
            cinchGeo.dispose();
        }

        const coilGeo = makeTaperedTube([
            [-0.045 * S, 0.075 * S, -0.020 * S],
            [0.005 * S, 0.095 * S, -0.048 * S],
            [0.055 * S, 0.068 * S, -0.025 * S],
            [0.042 * S, 0.015 * S, -0.055 * S],
            [-0.032 * S, 0.018 * S, -0.052 * S],
            [-0.045 * S, 0.075 * S, -0.020 * S]
        ], 0.012 * S, 18, 8, { closed: true });
        seaBagGroup.add(makeMesh('coiled_hemp_rope', coilGeo, matRope));
        coilGeo.dispose();

        const spyPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.35, 0.018 * S);
        const spyGeo = makeLatheProfile([
            [0, -0.075 * S], [0.016 * S, -0.075 * S], [0.018 * S, -0.020 * S],
            [0.022 * S, -0.018 * S], [0.024 * S, 0.068 * S], [0.028 * S, 0.074 * S], [0, 0.075 * S]
        ], 14);
        const spyglass = markNamedPart(makeMesh('hip_brass_spyglass', spyGeo, matMetal));
        spyglass.position.set(spyPos[0], spyPos[1] - 0.012 * S, spyPos[2]);
        spyglass.rotation.set(0.32, 0.12, -0.18);
        trunk.torsoPivot.add(spyglass);
        spyGeo.dispose();
    }

    if (gearTier >= 3) {
        const lanPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.90, 0.038 * S);
        const lanternGroup = makeGroup('hip_storm_lantern');
        lanternGroup.position.set(lanPos[0], lanPos[1] - 0.045 * S, lanPos[2]);
        lanternGroup.rotation.set(0.08, 0, -0.10);
        trunk.torsoPivot.add(lanternGroup);

        const lanBaseGeo = makeLatheProfile([
            [0, -0.052 * S], [L.rLantern * 0.95, -0.052 * S], [L.rLantern * 1.08, -0.036 * S],
            [L.rLantern * 0.96, -0.026 * S], [0, -0.026 * S]
        ], 14);
        lanternGroup.add(markNamedPart(makeMesh('lantern_base', lanBaseGeo, matMetal)));
        lanBaseGeo.dispose();

        const lanCapGeo = makeLatheProfile([
            [0, 0.030 * S], [L.rLantern * 1.06, 0.030 * S], [L.rLantern * 0.85, 0.048 * S],
            [L.rLantern * 0.42, 0.062 * S], [0, 0.066 * S]
        ], 14);
        lanternGroup.add(makeMesh('lantern_cap', lanCapGeo, matMetal));
        lanCapGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0, -0.026 * S], [L.rLantern * 0.80, -0.026 * S], [L.rLantern * 0.88, 0.002 * S],
            [L.rLantern * 0.80, 0.030 * S], [0, 0.030 * S]
        ], 14);
        lanternGroup.add(makeMesh('lantern_glass', lanGlassGeo, matGlass, false));
        lanGlassGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, -0.018 * S], [L.rLantern * 0.34, -0.008 * S], [L.rLantern * 0.24, 0.012 * S], [0, 0.024 * S]
        ], 10);
        lanternGroup.add(makeMesh('lantern_flame', flameGeo, matGlow, false));
        flameGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: gearTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.torsoH * 0.98), -0.01 * S], [0, 0, 0], {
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}