// Asset: tengu_wind_monk | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Tengu Wind-Monk with cedar shrine backpack, articulated feathered wings & yamabushi gear.
export const meta = {
    id: 'tengu_wind_monk',
    name: 'Tengu Wind-Monk with Winged Backpack',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'winged_flight'],
    sceneTags: ['character', 'tengu', 'monk', 'feudal_japan', 'winged', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_yamabushi', options: ['crimson_yamabushi', 'storm_crow', 'jade_hermit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tokin_cap', options: ['tokin_cap', 'tengu_mask_brow', 'bare_topknot'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Yamabushi', values: { colorway: 'crimson_yamabushi', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'tokin_cap', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Novice', values: { colorway: 'crimson_yamabushi', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_topknot', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Wind-Master', values: { colorway: 'storm_crow', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'tengu_mask_brow', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Storm Spirit Night', values: { colorway: 'storm_crow', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 3, headgearStyle: 'tokin_cap', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Mountain Hermit', values: { colorway: 'jade_hermit', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'tengu_mask_brow', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tengu_feather_fan', 'yamabushi_shakujo_staff', 'shrine_torii_lantern', 'mountain_tengu_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeFlaredRoof, makeRecessedPanel, makeStrutBetween, bakeConvexEdgeHighlight,
        makeVinylHead, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeBackMountWingChain, buildAvianWingPlumage,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_yamabushi', 'storm_crow', 'jade_hermit'], 'crimson_yamabushi');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['tokin_cap', 'tengu_mask_brow', 'bare_topknot'], 'tokin_cap');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_yamabushi: {
            robe: '#C93B4B', underRobe: '#EDE4D3', lacquer: '#2A2D36', wood: '#8C5A32',
            metal: '#D4A24C', skin: '#F4C6A8', hair: '#262A34', featherTip: '#C93B4B',
            pom: '#FFF6E5', maskRed: '#C83232', gem: '#FF9E2C'
        },
        storm_crow: {
            robe: '#2D3A4F', underRobe: '#D8E0E8', lacquer: '#1E222B', wood: '#5E4534',
            metal: '#B8C4D0', skin: '#F0C2A4', hair: '#202530', featherTip: '#2F6FD6',
            pom: '#E8F0F8', maskRed: '#B8343E', gem: '#00E5FF'
        },
        jade_hermit: {
            robe: '#3B8C5A', underRobe: '#F2EAD8', lacquer: '#3E2E22', wood: '#9C6B3F',
            metal: '#E0B050', skin: '#F4C6A8', hair: '#3B2820', featherTip: '#56A846',
            pom: '#FFF6E5', maskRed: '#C94436', gem: '#3FB950'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_yamabushi;
    const gemHex = resolveHex(accentColor, pal.gem);

    const wingScale = S * (0.86 + pauldronsTier * 0.10);
    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        packW: 0.24 * S, packH: 0.28 * S, packD: 0.13 * S,
        packHubY: 0.275 * S, packHubZ: -(0.12 * S + 0.072 * S),
        wingScale,
        wingScapulaHalfW: 0.115 * S,
        wingHumerusLen: 0.28 * wingScale,
        wingRadiusLen: 0.32 * wingScale,
        wingManusLen: 0.34 * wingScale,
        wingFold: pauldronsTier === 1 ? 0.40 : (pauldronsTier === 2 ? 0.16 : 0.04)
    });

    const matSkin = makeMat('mat_tengu_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_tengu_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matRobe = makeMat('mat_tengu_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matUnderRobe = makeMat('mat_tengu_under_robe', 'primary_surface', { color: pal.underRobe, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLacquer = makeMat('mat_tengu_lacquer', 'secondary_trim', { color: pal.lacquer, roughness: 0.36, metalness: 0.12, clearcoat: 0.25, microKind: 'leather' });
    const matWood = makeMat('mat_tengu_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matMetal = makeMat('mat_tengu_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_tengu_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matFeatherTip = makeMat('mat_tengu_feather_tip', 'cloth_accent', { color: pal.featherTip, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold' });
    const matPom = makeMat('mat_tengu_pom', 'cloth_accent', { color: pal.pom, roughness: 0.90, metalness: 0.0 });
    const matMask = makeMat('mat_tengu_mask', 'secondary_trim', { color: pal.maskRed, roughness: 0.34, metalness: 0.08, clearcoat: 0.30 });
    const matGem = makeMat('mat_tengu_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matTomoeDecal = makeCanvasDecal('mat_tengu_tomoe_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E222B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            const hx = cx + Math.cos(a) * r * 0.34;
            const hy = cy + Math.sin(a) * r * 0.34;
            ctx.beginPath();
            ctx.arc(hx, hy, r * 0.16, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = gemHex;
            ctx.lineWidth = w * 0.055;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.44, a + 0.15, a + 1.35);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.15,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_yamabushi;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_tengu_robe) matByName.mat_tengu_robe.color.set(p.robe);
        if (matByName.mat_tengu_under_robe) matByName.mat_tengu_under_robe.color.set(p.underRobe);
        if (matByName.mat_tengu_lacquer) matByName.mat_tengu_lacquer.color.set(p.lacquer);
        if (matByName.mat_tengu_wood) matByName.mat_tengu_wood.color.set(p.wood);
        if (matByName.mat_tengu_metal) matByName.mat_tengu_metal.color.set(p.metal);
        if (matByName.mat_tengu_hair) matByName.mat_tengu_hair.color.set(p.hair);
        if (matByName.mat_tengu_feather_tip) matByName.mat_tengu_feather_tip.color.set(p.featherTip);
        if (matByName.mat_tengu_mask) matByName.mat_tengu_mask.color.set(p.maskRed);
        if (matByName.mat_tengu_gem) {
            matByName.mat_tengu_gem.color.set(g);
            setDayEmissive(matByName.mat_tengu_gem, g, 0.22);
            setNightEmissive(matByName.mat_tengu_gem, g, 1.35);
        }
        if (matByName.mat_tengu_tomoe_decal) {
            setDayEmissive(matByName.mat_tengu_tomoe_decal, g, 0.18);
            setNightEmissive(matByName.mat_tengu_tomoe_decal, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLacquer);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('monk_torso', torsoSpec.makeTorsoGeo(), matUnderRobe));
    trunk.torsoPivot.add(torsoMesh);

    const haoriGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 42, lapelFlare: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('monk_haori', haoriGeo, matRobe)));
    haoriGeo.dispose();

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.148 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('monk_obi', obiGeo, matLacquer)));
    obiGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const obiClasp = makeMesh('obi_clasp', makeRoundedBox(0.062 * S, 0.052 * S, 0.020 * S, 0.008 * S, 2, 2.5), matMetal);
    obiClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
    const obiGem = makeMesh('obi_wind_gem', makeRoundedBox(0.028 * S, 0.028 * S, 0.014 * S, 0.008 * S, 2, 2.4), matGem, false);
    obiGem.position.set(claspPos[0], claspPos[1], claspPos[2] + 0.009 * S);
    trunk.torsoPivot.add(obiClasp, obiGem);

    const rPom = 0.024 * S;
    for (const sgn of [-1, 1]) {
        for (const [idx, yFrac] of [0.78, 0.56].entries()) {
            const pPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * yFrac, sgn * 0.42, 0.006 * S);
            const pom = makeMesh(`yuigesa_pom_${sgn > 0 ? 'l' : 'r'}_${idx + 1}`, new THREE.SphereGeometry(rPom, 10, 8), matPom);
            pom.position.set(pPos[0], pPos[1], pPos[2]);
            trunk.torsoPivot.add(pom);
        }
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -0.58, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, 1.38, 0.008 * S);
    const juzuStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.024 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('juzu_bandolier', juzuStrapGeo, matWood)));
    juzuStrapGeo.dispose();

    const rBead = 0.015 * S;
    for (let i = 0; i < 6; i++) {
        const t = 0.14 + i * 0.145;
        const bY = L.torsoH * (0.86 - t * 0.66);
        const bAng = -0.52 + t * 1.48;
        const bPos = torsoSpec.evalOuterSurfaceAt(bY, bAng, 0.014 * S);
        const bead = makeMesh(`prayer_bead_${i + 1}`, new THREE.SphereGeometry(rBead, 8, 6), i % 2 === 0 ? matWood : matMetal);
        bead.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(bead);
    }

    const gourdPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.48, 0.024 * S);
    const gourdGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0.005 * S], [0.036 * S, 0.032 * S], [0.018 * S, 0.064 * S],
        [0.026 * S, 0.088 * S], [0.012 * S, 0.112 * S], [0.015 * S, 0.122 * S], [0, 0.124 * S]
    ], 12);
    const windGourd = markNamedPart(makeMesh('wind_gourd_r', gourdGeo, matWood));
    windGourd.position.set(gourdPos[0], gourdPos[1] - 0.075 * S, gourdPos[2]);
    windGourd.rotation.set(0.14, 0, -0.22);
    const gourdCap = makeMesh('wind_gourd_cap', new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 8), matMetal);
    gourdCap.position.set(0, 0.128 * S, 0);
    windGourd.add(gourdCap);
    trunk.torsoPivot.add(windGourd);
    gourdGeo.dispose();

    const ofudaPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 1.48, 0.016 * S);
    const ofudaCharm = makeMesh('ofuda_talisman_l', makeRoundedBox(0.012 * S, 0.095 * S, 0.044 * S, 0.004 * S, 2, 2.4), matUnderRobe);
    ofudaCharm.position.set(ofudaPos[0], ofudaPos[1] - 0.038 * S, ofudaPos[2]);
    ofudaCharm.rotation.set(0, 0, 0.16);
    trunk.torsoPivot.add(ofudaCharm);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = -Math.PI * 0.85 + (i / 10) * Math.PI * 1.70;
        collarPts.push([Math.sin(a) * 0.074 * S, trunk.toUpperTorsoY(L.torsoH - 0.012 * S) - Math.cos(a) * 0.016 * S, Math.cos(a) * 0.070 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
    trunk.upperTorsoHost.add(makeMesh('kimono_collar', collarGeo, matUnderRobe));
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('monk_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.036 * L.headH, 8, 6), matBlush, false);
        blush.scale.set(1.3, 0.65, 0.35);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matMetal });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'tokin_cap') {
        const tokinAnchor = evalVinylHeadPoint(L.headH, 0, 60, 0.008 * S);
        const tokinPivot = makeOffsetGroup(trunk.headPivot, 'tokin_cap_offset', {
            rot: [0.44, 0, -0.06],
            pos: [tokinAnchor[0], L.headH * 0.46 + tokinAnchor[1], tokinAnchor[2]]
        });
        const tokinGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.060 * S, 0.012 * S], [0.052 * S, 0.052 * S], [0.044 * S, 0.058 * S], [0, 0.060 * S]
        ], 6);
        const tokinBody = markNamedPart(makeMesh('tokin_cap', tokinGeo, matLacquer));
        const tokinRim = makeMesh('tokin_rim', new THREE.TorusGeometry(0.056 * S, 0.007 * S, 6, 12), matRobe);
        tokinRim.rotation.x = Math.PI * 0.5;
        tokinRim.position.y = 0.008 * S;
        const tokinCrest = makeMesh('tokin_crest', makeRoundedBox(0.024 * S, 0.024 * S, 0.012 * S, 0.005 * S, 2, 2.5), matMetal);
        tokinCrest.position.set(0, 0.032 * S, 0.050 * S);
        tokinPivot.add(tokinBody, tokinRim, tokinCrest);
        tokinGeo.dispose();
    } else if (headgearStyle === 'tengu_mask_brow') {
        const maskAnchor = evalVinylHeadPoint(L.headH, 0, 50, 0.018 * S);
        const maskGrp = makeOffsetGroup(trunk.headPivot, 'tengu_mask_offset', {
            rot: [-0.62, 0.06, -0.04],
            pos: [maskAnchor[0], L.headH * 0.46 + maskAnchor[1], maskAnchor[2]]
        });
        const maskPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S, 0.16 * S, 0.020 * S, 3.6, 2.4, { oval: 0.82 }), 0.10);
        const maskPlate = markNamedPart(makeMesh('tengu_brow_mask', maskPlateGeo, matMask));
        const noseGeo = makeTaperedTube([[0, -0.008 * S, 0.004 * S], [0, -0.004 * S, 0.055 * S], [0, 0.004 * S, 0.105 * S]], [0.022 * S, 0.018 * S, 0.013 * S], 10, 8);
        const maskNose = makeMesh('tengu_mask_nose', noseGeo, matMask);
        maskGrp.add(maskPlate, maskNose);
        for (const sgn of [-1, 1]) {
            const mEye = makeMesh(`tengu_mask_eye_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matMetal);
            mEye.scale.set(1.2, 0.85, 0.5);
            mEye.position.set(sgn * 0.042 * S, 0.022 * S, 0.014 * S);
            const mBrow = makeMesh(`tengu_mask_brow_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.042 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4), matPom);
            mBrow.position.set(sgn * 0.042 * S, 0.046 * S, 0.016 * S);
            mBrow.rotation.z = -sgn * 0.28;
            maskGrp.add(mEye, mBrow);
        }
        maskPlateGeo.dispose();
        noseGeo.dispose();
    } else {
        const pinAnchor = evalVinylHeadPoint(L.headH, 180, 56, 0.018 * S);
        const pinMesh = makeMesh('topknot_kanzashi_pin', new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.15 * S, 8), matMetal);
        pinMesh.position.set(pinAnchor[0], L.headH * 0.46 + pinAnchor[1], pinAnchor[2]);
        pinMesh.rotation.z = Math.PI * 0.5 + 0.18;
        const pinBead = makeMesh('topknot_kanzashi_bead', new THREE.SphereGeometry(0.014 * S, 8, 6), matGem, false);
        pinBead.position.set(0, 0.072 * S, 0);
        pinMesh.add(pinBead);
        trunk.headPivot.add(pinMesh);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUnderRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.upperAttachFrame.add(makeMesh(`monk_sleeve_${side}`, makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.12, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.024 * S
        }), matRobe));
        arm.lowerAttachFrame.add(makeMesh(`monk_bracer_${side}`, makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.86, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        }), matLacquer));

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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.65 }), 0.12);
            const pMesh = makeMesh(`sode_pauldron_${side}`, pGeo, matLacquer);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            const pTrim = makeMesh(`sode_trim_${side}`, makeRoundedBox(pW * 0.88, 0.014 * S, 0.024 * S, 0.004 * S, 2, 2.4), matMetal);
            pTrim.position.set(sgn * (pW * 0.36), 0.032 * S, 0);
            pTrim.rotation.z = -sgn * 0.44;
            pPivot.add(pMesh, pTrim);
            pGeo.dispose();

            if (pauldronsTier === 3) {
                const lowerPlate = makeMesh(`sode_lappet_${side}`, makeRoundedBox(pW * 0.78, 0.048 * S, 0.018 * S, 0.005 * S, 2, 2.4), matRobe);
                lowerPlate.position.set(sgn * (pW * 0.56), -0.028 * S, 0);
                lowerPlate.rotation.z = -sgn * 0.26;
                pPivot.add(lowerPlate);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnderRobe, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        leg.lowerAttachFrame.add(makeMesh(`kyahan_wrap_${side}`, makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        }), matLacquer));
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLacquer, sole: matWood, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S
        });
    }

    const wingHubBone = markNamedPart(makeBonePivot('wing_hub_pivot', trunk.upperTorsoHost, [
        0, trunk.toUpperTorsoY(L.packHubY), L.packHubZ
    ], {
        role: 'wing_pack_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-10, 10], y: [-10, 10] }
    }));

    const packChest = markNamedPart(makeMesh('shrine_backpack_chest', makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.3), matWood));
    wingHubBone.add(packChest);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`pack_mount_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.068 * S, 0.06 * S, L.packD * 0.35], [sgn * 0.068 * S, 0.06 * S, L.packD * 0.85], 0.018 * S, matLacquer, {
            embed: 0.015 * S, parent: wingHubBone
        });
        makeStrutBetween(`pack_lower_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.068 * S, -0.07 * S, L.packD * 0.35], [sgn * 0.068 * S, -0.07 * S, L.packD * 0.85], 0.016 * S, matLacquer, {
            embed: 0.015 * S, parent: wingHubBone
        });
        const cornerCap = makeMesh(`pack_corner_brass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, L.packH * 0.92, 0.028 * S, 0.006 * S, 2, 2.4), matMetal);
        cornerCap.position.set(sgn * (L.packW * 0.48), 0, -L.packD * 0.46);
        wingHubBone.add(cornerCap);
    }

    const packRoofGeo = makeFlaredRoof(L.packW + 0.06 * S, 0.062 * S, L.packD + 0.05 * S, 0.018 * S, 0.012 * S, { ridgeAxis: 'x' });
    const packRoof = markNamedPart(makeMesh('shrine_backpack_roof', packRoofGeo, matLacquer));
    packRoof.position.set(0, L.packH * 0.5 + 0.002 * S, 0);
    const roofRidge = makeMesh('shrine_roof_ridge', makeRoundedBox(L.packW + 0.04 * S, 0.020 * S, 0.026 * S, 0.006 * S, 2, 2.4), matMetal);
    roofRidge.position.set(0, L.packH * 0.5 + 0.064 * S, 0);
    wingHubBone.add(packRoof, roofRidge);
    packRoofGeo.dispose();

    const packRecessGeo = makeRecessedPanel(0.16 * S, 0.17 * S, 0.028 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
    const packRecess = makeMesh('shrine_pack_recess', packRecessGeo, matLacquer);
    packRecess.position.set(0, 0, -(L.packD * 0.5 + 0.008 * S));
    wingHubBone.add(packRecess);
    packRecessGeo.dispose();

    const tomoeMedallion = makeMesh('shrine_tomoe_medallion', new THREE.CylinderGeometry(0.056 * S, 0.056 * S, 0.016 * S, 16), matMetal);
    tomoeMedallion.rotation.x = Math.PI * 0.5;
    tomoeMedallion.position.set(0, 0, -(L.packD * 0.5 + 0.016 * S));
    wingHubBone.add(tomoeMedallion);
    mountSurfaceDecal('shrine_tomoe_crest', tomoeMedallion, matTomoeDecal, [0.098 * S, 0.098 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: wingHubBone
    });

    const bellGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.004 * S], [0.020 * S, 0.026 * S], [0.012 * S, 0.044 * S], [0, 0.048 * S]
    ], 12);
    const packBell = makeMesh('shrine_pack_bell', bellGeo, matMetal);
    packBell.position.set(0, -(L.packH * 0.5 + 0.040 * S), -0.01 * S);
    wingHubBone.add(packBell);
    bellGeo.dispose();

    if (pauldronsTier === 3) {
        for (const sgn of [-1, 1]) {
            const drum = makeMesh(`storm_drum_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.024 * S, 12), matMetal);
            drum.rotation.x = Math.PI * 0.5;
            drum.position.set(sgn * 0.135 * S, L.packH * 0.52, -0.02 * S);
            const drumCore = makeMesh(`storm_drum_core_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.028 * S, 10), matGem, false);
            drum.add(drumCore);
            wingHubBone.add(drum);
        }
    }

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, wingHubBone, {
            space: 'humanoid_back', wingType: 'avian', scale: L.wingScale,
            scapulaHalfW: L.wingScapulaHalfW, scapulaY: 0.045 * S, scapulaZ: -0.022 * S,
            humerusLength: L.wingHumerusLen, radiusLength: L.wingRadiusLen, manusLength: L.wingManusLen,
            foldAmount: L.wingFold
        });
        const shCap = makeMesh(`wing_mount_cap_${side}`, makeRoundedBox(0.056 * S, 0.056 * S, 0.052 * S, 0.014 * S, 2, 2.4), matMetal);
        chain.shoulderHost.add(shCap);

        buildAvianWingPlumage(chain, {
            primary: matHair,
            covert: matLacquer,
            tip: matFeatherTip,
            frame: matMetal
        }, {
            scale: L.wingScale,
            style: 'avian_organic',
            scapularCount: 3,
            secondaryCount: pauldronsTier === 1 ? 4 : 5,
            primaryCount: pauldronsTier === 3 ? 6 : 5
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_wing_pack', type: 'box', parentNode: wingHubBone,
        center: [0, 0, 0], halfExtents: [L.packW * 0.55, L.packH * 0.55, L.packD * 0.60], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            wingSpan: Number(((L.wingScapulaHalfW + L.wingHumerusLen + L.wingRadiusLen + L.wingManusLen) * 2).toFixed(4))
        }
    });
}