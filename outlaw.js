// Asset: outlaw | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi
// Frontier gunslinger outlaw with layered duster vest, diagonal ammo bandolier, spurs, and selectable headgear.

export const meta = {
    id: 'outlaw',
    name: 'Frontier Outlaw',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'outlaw', 'gunslinger', 'wild_west', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dusty_drifter', options: ['dusty_drifter', 'midnight_bandit', 'crimson_renegade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'bandana_hat', options: ['bandana_hat', 'wide_brim', 'hooded'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Dusty Drifter',
            values: { colorway: 'dusty_drifter', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'bandana_hat', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Lean Desperado',
            values: { colorway: 'dusty_drifter', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'wide_brim', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Armored Boss',
            values: { colorway: 'crimson_renegade', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'wide_brim', nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Midnight Bandit',
            values: { colorway: 'midnight_bandit', accentColor: '#FF9E2C', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'bandana_hat', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hooded Renegade',
            values: { colorway: 'crimson_renegade', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'hooded', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['frontier_revolver', 'western_saddle_horse', 'outlaw_wanted_poster', 'wild_west_saloon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell,
        mountPivotAtLocal, makeBonePivot, registerJoint, registerStyleUpdater,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, bindAutoSkinByAxis,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dusty_drifter', 'midnight_bandit', 'crimson_renegade'], 'dusty_drifter');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['bandana_hat', 'wide_brim', 'hooded'], 'bandana_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        dusty_drifter: {
            duster: '#7A5236', darkLeather: '#4A2F1D', shirt: '#E5D5BE',
            bandana: '#C93B4B', metal: '#D4A24C', darkIron: '#3A414A',
            skin: '#F0BEA0', hair: '#3B2820', glow: '#FF9E2C'
        },
        midnight_bandit: {
            duster: '#343B48', darkLeather: '#232832', shirt: '#C9C4BA',
            bandana: '#2F6FD6', metal: '#B8C4D0', darkIron: '#2A303A',
            skin: '#EBC0A4', hair: '#262A34', glow: '#FF9E2C'
        },
        crimson_renegade: {
            duster: '#8A333E', darkLeather: '#442622', shirt: '#EFE2CE',
            bandana: '#3A414A', metal: '#E0AE52', darkIron: '#383C45',
            skin: '#F4C6A8', hair: '#33241E', glow: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.dusty_drifter;
    const glowHex = resolveHex(accentColor, pal.glow);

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
        shoulderHalfW: 0.196 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_outlaw_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_outlaw_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matShirt = makeMat('mat_outlaw_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matDuster = makeMat('mat_outlaw_duster', 'secondary_trim', { color: pal.duster, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matDarkLeather = makeMat('mat_outlaw_dark_leather', 'secondary_trim', { color: pal.darkLeather, roughness: 0.68, metalness: 0.05, microKind: 'leather' });
    const matBandana = makeMat('mat_outlaw_bandana', 'cloth_accent', { color: pal.bandana, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_outlaw_brass', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matDarkIron = makeMat('mat_outlaw_iron', 'metal_hardware', { color: pal.darkIron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matHair = makeMat('mat_outlaw_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGlow = makeMat('mat_outlaw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBuckleDecal = makeCanvasDecal('mat_outlaw_buckle_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#523618';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#FFE08A';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
            const rPt = i % 2 === 0 ? rad * 0.68 : rad * 0.28;
            const px = cx + Math.cos(ang) * rPt;
            const py = cy + Math.sin(ang) * rPt;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.50 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dusty_drifter;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_outlaw_duster) matByName.mat_outlaw_duster.color.set(p.duster);
        if (matByName.mat_outlaw_dark_leather) matByName.mat_outlaw_dark_leather.color.set(p.darkLeather);
        if (matByName.mat_outlaw_shirt) matByName.mat_outlaw_shirt.color.set(p.shirt);
        if (matByName.mat_outlaw_bandana) matByName.mat_outlaw_bandana.color.set(p.bandana);
        if (matByName.mat_outlaw_brass) matByName.mat_outlaw_brass.color.set(p.metal);
        if (matByName.mat_outlaw_iron) matByName.mat_outlaw_iron.color.set(p.darkIron);
        if (matByName.mat_outlaw_hair) matByName.mat_outlaw_hair.color.set(p.hair);
        if (matByName.mat_outlaw_glow) {
            matByName.mat_outlaw_glow.color.set(g);
            setDayEmissive(matByName.mat_outlaw_glow, g, 0.22);
            setNightEmissive(matByName.mat_outlaw_glow, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisDepth = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisDepth, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('outlaw_shirt', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        openFrontDeg: 46, clearance: 0.014 * S, thickness: 0.016 * S, lapelFlare: 0.018 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('outlaw_duster_vest', vestGeo, matDuster)));
    vestGeo.dispose();

    const gunbeltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('outlaw_gunbelt', gunbeltGeo, matDarkLeather)));
    gunbeltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.072 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const buckleMesh = markNamedPart(makeMesh('outlaw_belt_buckle', buckleGeo, matMetal));
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('buckle_emblem_decal', buckleMesh, matBuckleDecal, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backCinchPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.42, Math.PI, 0.004 * S);
    const backCinchGeo = makeRoundedBox(L.torsoW * 0.62, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const backCinch = makeMesh('duster_back_cinch', backCinchGeo, matDarkLeather);
    backCinch.position.set(0, backCinchPos[1], backCinchPos[2] + 0.004 * S);
    trunk.torsoPivot.add(backCinch);
    backCinchGeo.dispose();

    const backBuckleGeo = makeRoundedBox(0.042 * S, 0.040 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    const backBuckle = makeMesh('duster_back_buckle', backBuckleGeo, matMetal);
    backBuckle.position.set(0, backCinchPos[1], backCinchPos[2] - 0.004 * S);
    trunk.torsoPivot.add(backBuckle);
    backBuckleGeo.dispose();

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.42, 0.008 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.010 * S, strapWidth: 0.046 * S, strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('outlaw_bandolier', bandolierGeo, matDarkLeather)));
    bandolierGeo.dispose();

    const rCart = 0.0085 * S;
    const cartGeo = new THREE.CylinderGeometry(rCart, rCart, 0.034 * S, 8);
    for (let i = 0; i < 6; i++) {
        const t = 0.16 + i * 0.125;
        const yC = L.torsoH * 0.86 * (1 - t) + 0.14 * S * t;
        const angC = 0.38 * (1 - t) - 0.96 * t;
        const pt = torsoSpec.evalOuterSurfaceAt(yC, angC, 0.022 * S);
        const bullet = makeMesh(`bandolier_cartridge_${i}`, cartGeo, i === 2 ? matGlow : matMetal, false);
        bullet.position.set(pt[0], pt[1], pt[2]);
        bullet.rotation.set(0.10, angC, -0.58);
        trunk.torsoPivot.add(bullet);
    }
    cartGeo.dispose();

    const pouchGroup = makeGroup('hip_pouch_l_group');
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.46, 0.012 * S);
    pouchGroup.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    pouchGroup.rotation.set(0, Math.PI * 0.46, 0.08);
    const pouchBodyGeo = makeRoundedBox(0.088 * S, 0.095 * S, 0.056 * S, 0.014 * S, 2, 2.4);
    pouchGroup.add(makeMesh('hip_pouch_l', pouchBodyGeo, matDarkLeather));
    pouchBodyGeo.dispose();
    const pouchFlapGeo = makeRoundedBox(0.094 * S, 0.046 * S, 0.062 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap_l', pouchFlapGeo, matDuster);
    pouchFlap.position.set(0, 0.028 * S, 0.004 * S);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();
    const pouchClaspGeo = makeRoundedBox(0.020 * S, 0.024 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(0, 0.006 * S, 0.032 * S);
    pouchGroup.add(pouchClasp);
    pouchClaspGeo.dispose();
    trunk.torsoPivot.add(pouchGroup);

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisDepth * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(pelvisW * 0.92, 0.34 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.94, bottomWidthRatio: 1.24,
        curveZ: -0.048 * S, wrapCurvX: 1.35, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
    });
    bindAutoSkinByAxis('outlaw_coattail', coattailGeo, matDuster, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, parent: coattailPivot
    });
    coattailGeo.dispose();

    const rNeck = 0.058 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck * 0.96, rNeck * 1.06, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.088 * S, 0.014 * S], [0.084 * S, 0.044 * S],
        [0.068 * S, 0.042 * S], [0, 0.042 * S]
    ], 16, [1.06, 1.0, 1.02]);
    const collarMesh = makeMesh('shirt_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('outlaw_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: colorway === 'crimson_renegade' ? '#D9534F' : '#8C5A2B',
            pupilShape: roleProfile.pupilShape, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.005 * S, 2, 2.4);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        underHelmet: true, hasAhoge: false
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'hooded') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'nomad_drape', expand: 1.12, faceOpenHalfWDeg: 52, browOverhang: 0.035 * S
        });
        const hoodMesh = markNamedPart(makeMesh('outlaw_hood', hoodGeo, matDuster));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodClaspGeo = makeRoundedBox(0.034 * S, 0.034 * S, 0.020 * S, 0.007 * S, 2, 2.4);
        const hoodClasp = makeMesh('hood_clasp', hoodClaspGeo, matGlow, false);
        hoodClasp.position.set(0, L.headH * 0.08, L.headRz * 0.96);
        trunk.headPivot.add(hoodClasp);
        hoodClaspGeo.dispose();
    } else {
        const hatGroup = makeGroup('cowboy_hat_group');
        hatGroup.position.set(0, L.headH * 0.78, -0.006 * S);
        hatGroup.rotation.set(-0.07, 0.05, -0.09);

        const brimGeo = makeLatheProfile([
            [0, -0.012 * S], [0.16 * S, -0.012 * S], [0.27 * S, -0.004 * S],
            [0.34 * S, 0.028 * S], [0.35 * S, 0.044 * S], [0.33 * S, 0.050 * S],
            [0.26 * S, 0.016 * S], [0.16 * S, 0.008 * S], [0, 0.008 * S]
        ], 24, [1.02, 1.0, 1.14]);
        hatGroup.add(markNamedPart(makeMesh('outlaw_hat_brim', brimGeo, matDarkLeather)));
        brimGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0], [0.188 * S, 0], [0.182 * S, 0.045 * S], [0.160 * S, 0.125 * S],
            [0.135 * S, 0.162 * S], [0.068 * S, 0.146 * S], [0, 0.142 * S]
        ], 20, [0.98, 1.0, 1.12]);
        hatGroup.add(markNamedPart(makeMesh('outlaw_hat_crown', crownGeo, matDuster)));
        crownGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.006 * S], [0.194 * S, 0.006 * S], [0.196 * S, 0.042 * S],
            [0.188 * S, 0.044 * S], [0, 0.044 * S]
        ], 20, [0.99, 1.0, 1.13]);
        hatGroup.add(makeMesh('outlaw_hat_band', bandGeo, matBandana));
        bandGeo.dispose();

        const conchoGeo = makeRoundedBox(0.042 * S, 0.036 * S, 0.016 * S, 0.008 * S, 2, 2.4);
        const concho = makeMesh('hat_concho_buckle', conchoGeo, matMetal, false);
        concho.position.set(0.078 * S, 0.026 * S, 0.205 * S);
        concho.rotation.set(0, 0.36, 0);
        hatGroup.add(concho);
        conchoGeo.dispose();

        const conchoGemGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.012 * S, 0.005 * S, 2, 2.4);
        const conchoGem = makeMesh('hat_concho_gem', conchoGemGeo, matGlow, false);
        conchoGem.position.set(0.082 * S, 0.026 * S, 0.214 * S);
        conchoGem.rotation.set(0, 0.36, 0);
        hatGroup.add(conchoGem);
        conchoGemGeo.dispose();

        trunk.headPivot.add(hatGroup);

        if (headgearStyle === 'bandana_hat') {
            const maskW = L.headRx * 1.62;
            const maskH = L.headH * 0.36;
            const maskGeo = makeCurvedPatch(maskW, maskH, 0.014 * S, 3.6 / Math.max(0.1, maskW), 1.4 / Math.max(0.1, maskH), { oval: 0.58 });
            const maskMesh = markNamedPart(makeMesh('outlaw_face_bandana', maskGeo, matBandana));
            maskMesh.position.set(0, L.headH * 0.26, L.headRz * 0.99);
            maskMesh.rotation.set(0.12, 0, 0);
            trunk.headPivot.add(maskMesh);
            maskGeo.dispose();

            const knotGeo = makeRoundedBox(0.048 * S, 0.040 * S, 0.036 * S, 0.012 * S, 2, 2.4);
            const knotMesh = makeMesh('bandana_rear_knot', knotGeo, matBandana);
            knotMesh.position.set(0, L.headH * 0.24, -(L.headRz * 0.94));
            trunk.headPivot.add(knotMesh);
            knotGeo.dispose();

            const tailPts = [[0, L.headH * 0.23, -(L.headRz * 0.96)], [0.035 * S, L.headH * 0.14, -(L.headRz * 1.12)], [0.065 * S, L.headH * 0.02, -(L.headRz * 1.18)]];
            const tailGeo = makeTaperedTube(tailPts, [0.018 * S, 0.022 * S, 0.010 * S], 8, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 0, 1] });
            trunk.headPivot.add(makeMesh('bandana_knot_tail', tailGeo, matBandana));
            tailGeo.dispose();
        }
    }

    let armL = null;
    let armR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShirt, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        if (side === 'l') armL = arm;
        else armR = arm;

        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_cuff_${side}`, cuffGeo, matDarkLeather));
        cuffGeo.dispose();

        const studGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const stud = makeMesh(`cuff_stud_${side}`, studGeo, matMetal, false);
        stud.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.42, 0.012 * S);
        arm.lowerAttachFrame.add(stud);
        studGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matDarkLeather, {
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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, pauldronsTier === 3 ? matDarkIron : matDarkLeather);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRivGeo = makeRoundedBox(0.022 * S, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.4);
            const pRiv = makeMesh(`pauldron_rivet_${side}`, pRivGeo, matMetal, false);
            pRiv.position.set(sgn * (pW * 0.46), 0.032 * S, 0.022 * S);
            pPivot.add(pRiv);
            pRivGeo.dispose();
        }
    }

    if (pauldronsTier >= 3) {
        const rollGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, L.torsoW * 0.78, 12);
        rollGeo.rotateZ(Math.PI * 0.5);
        const bedroll = markNamedPart(makeMesh('outlaw_back_bedroll', rollGeo, matBandana));
        bedroll.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.22), -(L.torsoD * 0.58 + 0.036 * S));
        trunk.upperTorsoHost.add(bedroll);
        rollGeo.dispose();

        for (const sgn of [-1, 1]) {
            const strapGeo = makeRoundedBox(0.022 * S, 0.098 * S, 0.098 * S, 0.008 * S, 2, 2.4);
            const strap = makeMesh(`bedroll_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matDarkLeather, false);
            strap.position.set(sgn * L.torsoW * 0.24, trunk.toUpperTorsoY(L.torsoH * 0.22), -(L.torsoD * 0.58 + 0.036 * S));
            trunk.upperTorsoHost.add(strap);
            strapGeo.dispose();
        }
    }

    let legR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDarkLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        if (side === 'r') legR = leg;

        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootHost = footPivot ?? leg.lowerAttachFrame;
        buildStylizedBoot(side, bootHost, {
            leather: matDuster, sole: matDarkIron, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });

        const spurY = footPivot ? -L.soleH * 0.25 : -(L.lowerLegLen - L.soleH * 0.45);
        const spurArmGeo = makeRoundedBox(0.020 * S, 0.018 * S, 0.054 * S, 0.005 * S, 2, 2.4);
        const spurArm = makeMesh(`boot_spur_bracket_${side}`, spurArmGeo, matMetal, false);
        spurArm.position.set(0, spurY, -0.072 * S);
        bootHost.add(spurArm);
        spurArmGeo.dispose();

        const rSpur = 0.022 * S;
        const rowelGeo = new THREE.CylinderGeometry(rSpur, rSpur, 0.008 * S, 8);
        rowelGeo.rotateZ(Math.PI * 0.5);
        const rowel = makeMesh(`boot_spur_rowel_${side}`, rowelGeo, matMetal, false);
        rowel.position.set(0, spurY, -0.102 * S);
        bootHost.add(rowel);
        rowelGeo.dispose();
    }

    const holsterGeo = makeRoundedBox(0.058 * S, 0.145 * S, 0.078 * S, 0.014 * S, 2, 2.4, 0.78);
    const holster = markNamedPart(makeMesh('thigh_holster_r', holsterGeo, matDarkLeather));
    holster.position.set(-0.076 * S, -L.upperLegLen * 0.36, 0.014 * S);
    holster.rotation.set(0.06, 0, -0.08);
    legR.upperAttachFrame.add(holster);
    holsterGeo.dispose();

    const thighStrapGeo = makeConformedLimbCuff(legR, {
        segment: 'upper', yStartFrac: 0.28, yEndFrac: 0.44, clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
    });
    legR.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', thighStrapGeo, matDarkLeather));
    thighStrapGeo.dispose();

    const holsterRivGeo = makeRoundedBox(0.016 * S, 0.020 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const holsterRiv = makeMesh('holster_rivet_r', holsterRivGeo, matMetal, false);
    holsterRiv.position.set(-0.104 * S, -L.upperLegLen * 0.32, 0.026 * S);
    legR.upperAttachFrame.add(holsterRiv);
    holsterRivGeo.dispose();

    buildHumanoidScarf(torsoSpec, trunk, matBandana, {
        scale: S, side: 'l', tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', legR.upperAttachFrame, [-0.084 * S, -L.upperLegLen * 0.34, 0.024 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.082 * S, 0.04 * S, 0.025 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_outlaw_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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