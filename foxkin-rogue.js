// Asset: foxkin_rogue | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Foxkin Rogue with articulated fox ears, fluffy 4-bone skinned tail, layered leather jerkin, diagonal bandolier, and modular rogue headgear.

export const meta = {
    id: 'foxkin_rogue',
    name: 'Foxkin Rogue',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'rogue', 'foxkin', 'beastkin', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_fox', options: ['crimson_fox', 'shadow_kitsune', 'arctic_bandit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_hair', options: ['open_hair', 'assassin_hood', 'bandana_mask'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Foxkin', values: { colorway: 'crimson_fox', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'open_hair', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nimble Cutpurse', values: { colorway: 'crimson_fox', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bandana_mask', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Guild Master', values: { colorway: 'arctic_bandit', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'assassin_hood', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Shadow Kitsune', values: { colorway: 'shadow_kitsune', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'assassin_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Masked Trickster', values: { colorway: 'arctic_bandit', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'bandana_mask', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['foxkin_twin_daggers', 'rogue_smoke_bomb', 'shadow_guild_lantern', 'forest_thieves_outpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        makeBonePivot, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_fox', 'shadow_kitsune', 'arctic_bandit'], 'crimson_fox');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['open_hair', 'assassin_hood', 'bandana_mask'], 'open_hair');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_fox: {
            fur: '#D66A36', furCream: '#FFF3DF', earTip: '#342623', hair: '#2D2428',
            under: '#2C313A', leather: '#5A3A22', cloth: '#B83343', metal: '#D4A24C',
            sole: '#262930', blush: '#FF8A80', gem: '#3FB950'
        },
        shadow_kitsune: {
            fur: '#4E5768', furCream: '#E8EEF5', earTip: '#222630', hair: '#242936',
            under: '#222630', leather: '#333947', cloth: '#5B3A8C', metal: '#A8B5C4',
            sole: '#1D2028', blush: '#E07A9A', gem: '#00E5FF'
        },
        arctic_bandit: {
            fur: '#E6ECEF', furCream: '#FFF9F0', earTip: '#5C6878', hair: '#3B485A',
            under: '#2D3A4B', leather: '#6B482E', cloth: '#2B7A78', metal: '#E0B45A',
            sole: '#2B303A', blush: '#FFA09A', gem: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_fox;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        headCenterY: 0.42 * S * 0.46,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.236 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.194 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rLegTop: 0.066 * S,
        rArmTop: 0.056 * S,
        tailLen: 0.56 * S
    });

    const matFur = makeMat('mat_fox_fur', 'organic_skin', { color: pal.fur, roughness: 0.48, metalness: 0.02 });
    const matFurCream = makeMat('mat_fox_cream', 'organic_skin', { color: pal.furCream, roughness: 0.52, metalness: 0.02 });
    const matEarTip = makeMat('mat_fox_eartip', 'primary_surface', { color: pal.earTip, roughness: 0.54, metalness: 0.02 });
    const matHair = makeMat('mat_fox_hair', 'primary_surface', { color: pal.hair, roughness: 0.44, metalness: 0.04, aoBottom: 0.72 });
    const matUnder = makeMat('mat_rogue_under', 'primary_surface', { color: pal.under, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_rogue_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_rogue_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_rogue_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matSole = makeMat('mat_rogue_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0 });
    const matGem = makeMat('mat_rogue_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.24,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matGuildCrest = makeCanvasDecal('decal_fox_guild', (ctx, w, h) => {
        ctx.fillStyle = '#2B221D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0B45A';
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E0B45A';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.24, h * 0.42);
        ctx.lineTo(w * 0.32, h * 0.20);
        ctx.lineTo(w * 0.44, h * 0.36);
        ctx.lineTo(w * 0.56, h * 0.36);
        ctx.lineTo(w * 0.68, h * 0.20);
        ctx.lineTo(w * 0.76, h * 0.42);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2B221D';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IX', w * 0.5, h * 0.53, w * 0.38);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_fox;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_fox_cream) matByName.mat_fox_cream.color.set(p.furCream);
        if (matByName.mat_fox_eartip) matByName.mat_fox_eartip.color.set(p.earTip);
        if (matByName.mat_fox_hair) matByName.mat_fox_hair.color.set(p.hair);
        if (matByName.mat_rogue_under) matByName.mat_rogue_under.color.set(p.under);
        if (matByName.mat_rogue_leather) matByName.mat_rogue_leather.color.set(p.leather);
        if (matByName.mat_rogue_cloth) matByName.mat_rogue_cloth.color.set(p.cloth);
        if (matByName.mat_rogue_metal) matByName.mat_rogue_metal.color.set(p.metal);
        if (matByName.mat_rogue_sole) matByName.mat_rogue_sole.color.set(p.sole);
        if (matByName.mat_fox_blush) matByName.mat_fox_blush.color.set(p.blush);
        if (matByName.mat_rogue_gem) {
            matByName.mat_rogue_gem.color.set(g);
            setDayEmissive(matByName.mat_rogue_gem, g, 0.24);
            setNightEmissive(matByName.mat_rogue_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + L.rLegTop * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUnder);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('rogue_torso_under', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const jerkinGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S,
        thickness: 0.016 * S,
        openFrontDeg: 34,
        lapelFlare: 0.014 * S,
        hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_leather_jerkin', jerkinGeo, matLeather)));
    jerkinGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, {
        overOuterGarment: true,
        thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.002 * S);
    const buckleFrameGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.030 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.56, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -0.78, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest',
        inBackMountSpace: false,
        clearance: 0.024 * S,
        strapWidth: 0.044 * S,
        strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_bandolier_strap', bandolierGeo, matCloth)));
    bandolierGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.34, 0.014 * S);
    const broochGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.030 * S, 0.006 * S], [0.026 * S, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const broochMesh = makeMesh('guild_brooch_disc', broochGeo, matMetal);
    broochMesh.position.set(broochPos[0], broochPos[1], broochPos[2]);
    broochMesh.rotation.set(Math.PI * 0.5, 0, -0.25);
    trunk.torsoPivot.add(broochMesh);
    broochGeo.dispose();
    mountSurfaceDecal('guild_brooch_emblem', broochMesh, matGuildCrest, [0.046 * S, 0.046 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035, parent: trunk.torsoPivot
    });

    const vialOffsets = [
        { y: L.torsoH * 0.54, ang: 0.06, name: 'bandolier_vial_1' },
        { y: L.torsoH * 0.36, ang: -0.28, name: 'bandolier_vial_2' }
    ];
    for (const v of vialOffsets) {
        const vp = torsoSpec.evalOuterSurfaceAt(v.y, v.ang, 0.014 * S);
        const rVial = 0.013 * S;
        const vialGeo = makeLatheProfile([
            [0, -0.026 * S], [rVial, -0.024 * S], [rVial, 0.014 * S], [rVial * 0.62, 0.020 * S], [0, 0.020 * S]
        ], 12);
        const vialMesh = makeMesh(v.name, vialGeo, matGem, false);
        vialMesh.position.set(vp[0], vp[1], vp[2]);
        vialMesh.rotation.set(0.14, v.ang, 0.42);
        trunk.torsoPivot.add(vialMesh);
        vialGeo.dispose();

        const capGeo = new THREE.CylinderGeometry(rVial * 0.78, rVial * 0.78, 0.012 * S, 8);
        const capMesh = makeMesh(`${v.name}_cap`, capGeo, matMetal);
        capMesh.position.set(vp[0] - 0.010 * S, vp[1] + 0.022 * S, vp[2] + 0.003 * S);
        capMesh.rotation.set(0.14, v.ang, 0.42);
        trunk.torsoPivot.add(capMesh);
        capGeo.dispose();
    }

    const backPackPos = torsoSpec.evalOuterSurfaceAt(0.13 * S, Math.PI, 0.018 * S);
    const backRollGeo = makeLatheProfile([
        [0, -0.105 * S], [0.044 * S, -0.100 * S], [0.046 * S, 0.100 * S], [0, 0.105 * S]
    ], 14);
    const backRoll = markNamedPart(makeMesh('back_utility_roll', backRollGeo, matLeather));
    backRoll.rotation.z = Math.PI * 0.5;
    backRoll.position.set(0, backPackPos[1], backPackPos[2] - 0.020 * S);
    trunk.torsoPivot.add(backRoll);
    backRollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strapBandGeo = new THREE.TorusGeometry(0.047 * S, 0.006 * S, 6, 14);
        const strapBand = makeMesh(`back_roll_strap_${sgn > 0 ? 'l' : 'r'}`, strapBandGeo, matMetal);
        strapBand.rotation.y = Math.PI * 0.5;
        strapBand.position.set(sgn * 0.058 * S, backPackPos[1], backPackPos[2] - 0.020 * S);
        trunk.torsoPivot.add(strapBand);
        strapBandGeo.dispose();
    }

    const hipPouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.076 * S, 0.016 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_loot_pouch_l', hipPouchGeo, matLeather));
    hipPouch.position.set(pelvisW * 0.52 + 0.020 * S, 0.055 * S, 0.016 * S);
    hipPouch.rotation.z = -0.14;
    trunk.hipsPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.024 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pelvisW * 0.52 + 0.050 * S, 0.058 * S, 0.016 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.056 * S, 0], [0.084 * S, 0], [0.090 * S, 0.024 * S],
        [0.078 * S, 0.048 * S], [0.064 * S, 0.048 * S], [0.056 * S, 0.012 * S]
    ], 16);
    const neckCollar = makeMesh('rogue_high_collar', collarGeo, matCloth);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.028 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('foxkin_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye,
            irisColor: gemHex,
            pupilShape: 'slit',
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.fur,
            skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.042 * S, 0.020 * S, 0.012 * S, 0.008 * S, 2, 2.4);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 31,
            elevationDeg: -15,
            normalOffset: -0.003 * S
        });
        blushGeo.dispose();

        const tuftAnchor = evalVinylHeadPoint(L.headH, sgn * 72, -18, -0.010 * S);
        const tuftGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.044 * S, -0.012 * S, 0.012 * S],
            [sgn * 0.072 * S, -0.024 * S, 0.004 * S]
        ], [0.024 * S, 0.016 * S, 0.004 * S], 6, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        const tuftMesh = makeMesh(`cheek_fur_tuft_${tag}`, tuftGeo, matFurCream);
        tuftMesh.position.set(tuftAnchor[0], tuftAnchor[1] + L.headCenterY, tuftAnchor[2]);
        trunk.headPivot.add(tuftMesh);
        tuftGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matFurCream,
        nose: matEarTip,
        lip: matEarTip
    }, {
        headH: L.headH,
        noseStyle: 'upturned_cute',
        mouthStyle: 'cat_omega'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 52, 54, -0.018 * S);
        const earPivot = makeBonePivot(`ear_${tag}_pivot`, trunk.headPivot, [
            earAnchor[0], earAnchor[1] + L.headCenterY, earAnchor[2]
        ], {
            role: 'ear_emote',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-28, 22], z: sgn > 0 ? [-24, 30] : [-30, 24] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${tag}_offset`, {
            rot: [headgearStyle === 'assassin_hood' ? -0.14 : -0.06, sgn * 0.18, -sgn * (headgearStyle === 'assassin_hood' ? 0.34 : 0.22)]
        });

        const earOuterGeo = makeTaperedTube([
            [0, -0.015 * S, 0],
            [sgn * 0.018 * S, 0.075 * S, -0.006 * S],
            [sgn * 0.032 * S, 0.165 * S, -0.018 * S],
            [sgn * 0.042 * S, 0.215 * S, -0.026 * S]
        ], [0.056 * S, 0.046 * S, 0.026 * S, 0.005 * S], 8, 10, { profile: 'd_trim', aspect: 0.65, normalHint: [0, 0, 1] });
        earOffset.add(markNamedPart(makeMesh(`fox_ear_outer_${tag}`, earOuterGeo, matFur)));
        earOuterGeo.dispose();

        const earTipGeo = makeTaperedTube([
            [sgn * 0.028 * S, 0.145 * S, -0.015 * S],
            [sgn * 0.043 * S, 0.218 * S, -0.027 * S]
        ], [0.029 * S, 0.005 * S], 5, 8, { profile: 'd_trim', aspect: 0.65, normalHint: [0, 0, 1] });
        earOffset.add(makeMesh(`fox_ear_tip_${tag}`, earTipGeo, matEarTip));
        earTipGeo.dispose();

        const earInnerGeo = makeTaperedTube([
            [0, 0.005 * S, 0.014 * S],
            [sgn * 0.016 * S, 0.078 * S, 0.010 * S],
            [sgn * 0.026 * S, 0.140 * S, -0.002 * S]
        ], [0.034 * S, 0.026 * S, 0.006 * S], 6, 8, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 0, 1] });
        earOffset.add(makeMesh(`fox_ear_inner_${tag}`, earInnerGeo, matFurCream));
        earInnerGeo.dispose();

        if (tag === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14);
            const earCuff = makeMesh('fox_ear_ring_l', cuffGeo, matMetal);
            earCuff.position.set(0.038 * S, 0.088 * S, 0.006 * S);
            earCuff.rotation.set(0.25, 0.85, 0.35);
            earOffset.add(earCuff);
            cuffGeo.dispose();
        }
    }

    if (headgearStyle === 'assassin_hood') {
        const hoodHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hoodHair.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hoodHair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl',
            expand: 1.09,
            crownExpand: 1.12,
            faceOpenHalfWDeg: 56,
            browPeak: 0.030 * S,
            tailLength: 0.18 * S,
            neckDrapeDrop: 0.055 * S
        });
        const hoodMesh = markNamedPart(makeMesh('rogue_assassin_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true, partXRatio: 0.28 });
        hair.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hair.group);

        if (headgearStyle === 'bandana_mask') {
            const maskPts = [];
            for (let i = 0; i <= 8; i++) {
                const az = -84 + i * 21;
                const el = -24 - Math.cos((az * Math.PI) / 180) * 6;
                const pt = evalVinylHeadPoint(L.headH, az, el, 0.010 * S);
                maskPts.push([pt[0], pt[1] + L.headCenterY, pt[2]]);
            }
            const maskGeo = makeTaperedTube(maskPts, [
                0.022 * S, 0.032 * S, 0.042 * S, 0.048 * S, 0.050 * S,
                0.048 * S, 0.042 * S, 0.032 * S, 0.022 * S
            ], 14, 10, { profile: 'ribbon', aspect: 0.36, normalHint: [0, 0, 1] });
            trunk.headPivot.add(markNamedPart(makeMesh('rogue_bandana_mask', maskGeo, matCloth)));
            maskGeo.dispose();

            const knotPos = evalVinylHeadPoint(L.headH, 180, -24, 0.012 * S);
            const knotGeo = makeRoundedBox(0.038 * S, 0.032 * S, 0.030 * S, 0.010 * S, 2, 2.4);
            const knotMesh = makeMesh('bandana_knot', knotGeo, matCloth);
            knotMesh.position.set(knotPos[0], knotPos[1] + L.headCenterY, knotPos[2]);
            trunk.headPivot.add(knotMesh);
            knotGeo.dispose();

            for (const sgn of [-1, 1]) {
                const tailRibbonGeo = makeTaperedTube([
                    [knotPos[0], knotPos[1] + L.headCenterY, knotPos[2]],
                    [knotPos[0] + sgn * 0.042 * S, knotPos[1] + L.headCenterY - 0.055 * S, knotPos[2] - 0.048 * S],
                    [knotPos[0] + sgn * 0.072 * S, knotPos[1] + L.headCenterY - 0.125 * S, knotPos[2] - 0.078 * S]
                ], [0.018 * S, 0.022 * S, 0.008 * S], 8, 8, { profile: 'ribbon', aspect: 0.32, normalHint: [0, 0, 1] });
                trunk.headPivot.add(makeMesh(`bandana_tail_${sgn > 0 ? 'l' : 'r'}`, tailRibbonGeo, matCloth));
                tailRibbonGeo.dispose();
            }
        }
    }

    const legRefs = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUnder, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: L.rArmTop,
            rJoint: 0.046 * S,
            rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.14,
            yEndFrac: 0.88,
            clearance: 0.014 * S,
            flareTop: 0.010 * S,
            flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`rogue_bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        for (let ri = 0; ri < 2; ri++) {
            const studGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8);
            const stud = makeMesh(`bracer_stud_${side}_${ri}`, studGeo, matMetal);
            stud.rotation.z = Math.PI * 0.5;
            stud.position.set(sgn * 0.056 * S, -L.lowerArmLen * (0.34 + ri * 0.28), 0);
            arm.lowerAttachFrame.add(stud);
            studGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S),
                0
            ], {
                role: 'pauldron_hinge',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.118 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.128 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.128 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.76, 0.102 * S, 0.016 * S, 2.8 / Math.max(0.05, pW * 0.76), 1.4 / Math.max(0.05, 0.102 * S), { oval: 0.70 }), 0.14);
                const trimMesh = makeMesh(`pauldron_crest_${side}`, trimGeo, matMetal);
                trimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
                trimMesh.position.set(sgn * (pW * 0.30), 0.034 * S, 0);
                pPivot.add(trimMesh);
                trimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnder, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: L.rLegTop,
            rJoint: 0.054 * S,
            rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        legRefs[side] = leg;
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower',
            yStartFrac: 0.02,
            yEndFrac: 0.30,
            clearance: 0.014 * S,
            flareTop: 0.012 * S,
            flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`knee_guard_${side}`, kneeCuffGeo, matLeather));
        kneeCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matSole,
            hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const thighStrapGeo = makeConformedLimbCuff(legRefs.r, {
        segment: 'upper',
        yStartFrac: 0.30,
        yEndFrac: 0.56,
        clearance: 0.012 * S,
        flareTop: 0.004 * S,
        flareBot: 0.004 * S
    });
    legRefs.r.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', thighStrapGeo, matLeather));
    thighStrapGeo.dispose();

    const sheathGeo = makeRoundedBox(0.032 * S, 0.145 * S, 0.046 * S, 0.010 * S, 2, 2.4, 0.72);
    const sheathMesh = markNamedPart(makeMesh('thigh_dagger_sheath_r', sheathGeo, matLeather));
    sheathMesh.position.set(-0.076 * S, -L.upperLegLen * 0.44, 0.014 * S);
    sheathMesh.rotation.z = 0.08;
    legRefs.r.upperAttachFrame.add(sheathMesh);
    sheathGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.025 * S, -(pelvisD * 0.44)], {
        role: 'tail_root',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 35], y: [-45, 45], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.035 * S],
        [0, -0.02 * S, -0.14 * S],
        [0.03 * S, 0.03 * S, -0.32 * S],
        [0.06 * S, 0.12 * S, -0.46 * S],
        [0.08 * S, 0.21 * S, -L.tailLen]
    ];
    const tailRadii = [0.052 * S, 0.095 * S, 0.118 * S, 0.088 * S, 0.022 * S];
    const foxTail = makeSkinnedTube('fox_tail', tailPts, tailRadii, matFur, {
        boneCount: 4,
        bonePrefix: 'tail',
        parent: tailPivot,
        pinRoot: true,
        tubularSeg: 18,
        radialSeg: 12
    });
    for (const tb of foxTail.bones) {
        registerJoint(tb, {
            role: 'tail_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-24, 34], y: [-38, 38], z: [-22, 22] }
        });
    }
    const tailTipGeo = makeLatheProfile([
        [0, -0.08 * S], [0.096 * S, -0.04 * S], [0.072 * S, 0.05 * S], [0.028 * S, 0.13 * S], [0, 0.16 * S]
    ], 12);
    const tailTip = makeMesh('fox_tail_cream_tip', tailTipGeo, matFurCream);
    tailTip.position.set(foxTail.tipLocalPos[0], foxTail.tipLocalPos[1], foxTail.tipLocalPos[2]);
    tailTip.rotation.set(-0.92, 0.18, 0);
    foxTail.tipBone.add(tailTip);
    tailTipGeo.dispose();

    if (headgearStyle !== 'assassin_hood') {
        buildHumanoidScarf(torsoSpec, trunk, matCloth, {
            scale: S,
            side: 'l',
            tasselMat: matMetal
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
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.56, 0.06 * S, 0.016 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('thigh_holster_r', legRefs.r.upperBone, [-0.085 * S, -L.upperLegLen * 0.44, 0.014 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-0.08 * S, trunk.toUpperTorsoY(L.torsoH * 0.74), -L.torsoD * 0.54], [0, Math.PI, -0.35], {
        accepts: ['ammo_quiver']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(foxTail.mesh, { name: 'col_fox_tail', type: 'capsule', parentNode: tailPivot, layer: 'character' });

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