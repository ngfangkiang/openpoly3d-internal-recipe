// Asset: thief | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Shadow Guild Thief with hybrid soft-rigged limbs, scarf, asymmetric bandolier, and interchangeable rogue headgear.

export const meta = {
    id: 'thief',
    name: 'Shadow Guild Thief',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'thief', 'rogue', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_guild', options: ['midnight_guild', 'crimson_cutpurse', 'sand_burglar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.98, min: 0.86, max: 1.14, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_hood', options: ['assassin_hood', 'bandana_mask', 'unhooded'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Midnight Guild',
            values: { colorway: 'midnight_guild', accentColor: '', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'assassin_hood', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Alley Pickpocket',
            values: { colorway: 'midnight_guild', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'unhooded', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Master Cutpurse',
            values: { colorway: 'crimson_cutpurse', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'assassin_hood', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Phantom',
            values: { colorway: 'midnight_guild', accentColor: '#00E5FF', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'bandana_mask', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dune Burglar',
            values: { colorway: 'sand_burglar', accentColor: '#FF9E2C', buildWidth: 0.92, pauldronsTier: 2, headgearStyle: 'bandana_mask', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['shadow_curved_dagger', 'thief_lockpick_kit', 'guild_loot_sack', 'alleyway_gas_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_guild', 'crimson_cutpurse', 'sand_burglar'], 'midnight_guild');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.14, 0.98);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['assassin_hood', 'bandana_mask', 'unhooded'], 'assassin_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        midnight_guild: {
            tunic: '#2A3142',
            leather: '#433026',
            scarf: '#8E2A3B',
            brass: '#D4A24C',
            steel: '#9AA8B8',
            skin: '#F4C6A8',
            hair: '#262A34',
            sole: '#242730',
            rope: '#B89B6A',
            gem: '#38D9A9'
        },
        crimson_cutpurse: {
            tunic: '#38252E',
            leather: '#4D3324',
            scarf: '#C93B4B',
            brass: '#E2B14C',
            steel: '#B4C0CC',
            skin: '#F2C1A0',
            hair: '#3B2820',
            sole: '#262228',
            rope: '#C4A572',
            gem: '#FF9E2C'
        },
        sand_burglar: {
            tunic: '#4B574B',
            leather: '#6A4628',
            scarf: '#C88438',
            brass: '#D4A24C',
            steel: '#A6B2BE',
            skin: '#E8B898',
            hair: '#2B303C',
            sole: '#2E2A26',
            rope: '#D2B582',
            gem: '#FF6B4A'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.midnight_guild;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_thief_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_thief_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTunic = makeMat('mat_thief_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_thief_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_thief_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matRope = makeMat('mat_thief_rope', 'wood_natural', { color: pal.rope, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matSole = makeMat('mat_thief_sole', 'secondary_trim', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matBrass = makeMat('mat_thief_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matSteel = makeMat('mat_thief_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_thief_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matLens = makeMat('mat_thief_lens', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.68, depthWrite: false });
    const matGem = makeMat('mat_thief_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.12,
        metalness: 0.12,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matGuildDecal = makeCanvasDecal('mat_thief_guild_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B211C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.40, w * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.44, h * 0.46);
        ctx.lineTo(w * 0.56, h * 0.46);
        ctx.lineTo(w * 0.60, h * 0.74);
        ctx.lineTo(w * 0.40, h * 0.74);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.28, -Math.PI * 0.78, -Math.PI * 0.22);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_guild;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_thief_tunic) matByName.mat_thief_tunic.color.set(p.tunic);
        if (matByName.mat_thief_scarf) matByName.mat_thief_scarf.color.set(p.scarf);
        if (matByName.mat_thief_leather) matByName.mat_thief_leather.color.set(p.leather);
        if (matByName.mat_thief_brass) matByName.mat_thief_brass.color.set(p.brass);
        if (matByName.mat_thief_steel) matByName.mat_thief_steel.color.set(p.steel);
        if (matByName.mat_thief_hair) matByName.mat_thief_hair.color.set(p.hair);
        if (matByName.mat_thief_sole) matByName.mat_thief_sole.color.set(p.sole);
        if (matByName.mat_thief_rope) matByName.mat_thief_rope.color.set(p.rope);
        if (matByName.mat_thief_gem) {
            matByName.mat_thief_gem.color.set(g);
            setDayEmissive(matByName.mat_thief_gem, g, 0.22);
            setNightEmissive(matByName.mat_thief_gem, g, 1.35);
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
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTunic);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('thief_torso', torsoSpec.makeTorsoGeo(), matTunic));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, {
        clearance: 0.013 * S,
        thickness: 0.015 * S,
        openFrontDeg: 34,
        lapelFlare: 0.016 * S,
        hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('thief_rogue_vest', vestGeo, matLeather)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true,
        thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('thief_utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Hero Asymmetry #1: Diagonal chest bandolier with 3 throwing knives
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.42, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.52, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest',
        clearance: 0.014 * S,
        strapWidth: 0.042 * S,
        strapThick: 0.014 * S,
        inBackMountSpace: false
    });
    const bandolierMesh = markNamedPart(makeMesh('thief_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.08, 0.020 * S);
    const bandolierClaspGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const bandolierClasp = makeMesh('bandolier_clasp', bandolierClaspGeo, matBrass);
    bandolierClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
    bandolierClasp.rotation.set(0, 0.12, -0.58);
    trunk.torsoPivot.add(bandolierClasp);
    bandolierClaspGeo.dispose();

    const knifeFracs = [
        { y: L.torsoH * 0.72, ang: 0.22 },
        { y: L.torsoH * 0.56, ang: -0.02 },
        { y: L.torsoH * 0.40, ang: -0.24 }
    ];
    for (let i = 0; i < knifeFracs.length; i++) {
        const kf = knifeFracs[i];
        const kPos = torsoSpec.evalOuterSurfaceAt(kf.y, kf.ang, 0.024 * S);
        const hiltGeo = makeLatheProfile([
            [0, -0.036 * S],
            [0.008 * S, -0.034 * S],
            [0.010 * S, 0.016 * S],
            [0.014 * S, 0.022 * S],
            [0.012 * S, 0.034 * S],
            [0, 0.038 * S]
        ], 10);
        const hiltMesh = makeMesh(`bandolier_knife_${i + 1}`, hiltGeo, i === 1 ? matBrass : matSteel);
        hiltMesh.position.set(kPos[0], kPos[1], kPos[2]);
        hiltMesh.rotation.set(0.18, kf.ang, -0.62);
        trunk.torsoPivot.add(hiltMesh);
        hiltGeo.dispose();
    }

    // Hero Asymmetry #2: Left hip coin purse & right-rear lockpick roll
    const pouchLPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.016 * S);
    const pouchLGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.082 * S, 0.022 * S, 2, 2.3);
    const pouchL = markNamedPart(makeMesh('hip_coin_pouch_l', pouchLGeo, matLeather));
    pouchL.position.set(pouchLPos[0] + 0.016 * S, pouchLPos[1], pouchLPos[2]);
    pouchL.rotation.set(0, 0, -0.14);
    trunk.torsoPivot.add(pouchL);
    pouchLGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.074 * S, 0.044 * S, 0.088 * S, 0.014 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_coin_pouch_flap', pouchFlapGeo, matScarf);
    pouchFlap.position.set(pouchLPos[0] + 0.020 * S, pouchLPos[1] + 0.028 * S, pouchLPos[2]);
    pouchFlap.rotation.set(0, 0, -0.16);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchStudGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 8);
    const pouchStud = makeMesh('hip_coin_pouch_clasp', pouchStudGeo, matBrass);
    pouchStud.rotation.z = Math.PI * 0.5;
    pouchStud.position.set(pouchLPos[0] + 0.056 * S, pouchLPos[1] + 0.012 * S, pouchLPos[2]);
    trunk.torsoPivot.add(pouchStud);
    pouchStudGeo.dispose();

    // Dedicated Back-3/4 Focal Anchor: Rear utility satchel + coiled grappling rope + guild seal
    const backPackPos = torsoSpec.evalOuterSurfaceAt(0.11 * S, Math.PI, 0.024 * S);
    const backSatchelGeo = makeRoundedBox(0.175 * S, 0.115 * S, 0.088 * S, 0.024 * S, 2, 2.35);
    const backSatchel = markNamedPart(makeMesh('back_utility_satchel', backSatchelGeo, matLeather));
    backSatchel.position.set(backPackPos[0], backPackPos[1], backPackPos[2] - 0.022 * S);
    trunk.torsoPivot.add(backSatchel);
    backSatchelGeo.dispose();

    const backFlapGeo = makeRoundedBox(0.184 * S, 0.052 * S, 0.096 * S, 0.016 * S, 2, 2.4);
    const backFlap = makeMesh('back_satchel_flap', backFlapGeo, matTunic);
    backFlap.position.set(backPackPos[0], backPackPos[1] + 0.036 * S, backPackPos[2] - 0.026 * S);
    trunk.torsoPivot.add(backFlap);
    backFlapGeo.dispose();

    for (const sx of [-0.052 * S, 0.052 * S]) {
        const sClaspGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const sClasp = makeMesh(`back_satchel_clasp_${sx > 0 ? 'l' : 'r'}`, sClaspGeo, matBrass);
        sClasp.position.set(sx, backPackPos[1] + 0.012 * S, backPackPos[2] - 0.072 * S);
        trunk.torsoPivot.add(sClasp);
        sClaspGeo.dispose();
    }

    mountSurfaceDecal('back_satchel_guild_seal', backSatchel, matGuildDecal, [0.068 * S, 0.068 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.012 * S],
        conformToSurface: 'auto',
        parent: trunk.torsoPivot
    });

    const ropePts = [];
    const rCoil = 0.056 * S;
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ropePts.push([
            Math.cos(a) * rCoil,
            Math.sin(a) * rCoil * 0.86,
            Math.sin(a * 2) * 0.006 * S
        ]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.013 * S, 20, 8, { closed: true });
    const ropeCoil = markNamedPart(makeMesh('back_grappling_rope', ropeGeo, matRope));
    ropeCoil.position.set(-0.095 * S, backPackPos[1] + 0.02 * S, backPackPos[2] - 0.064 * S);
    ropeCoil.rotation.set(0.12, -0.35, 0.25);
    trunk.torsoPivot.add(ropeCoil);
    ropeGeo.dispose();

    const hookGeo = makeLatheProfile([
        [0, -0.030 * S],
        [0.010 * S, -0.026 * S],
        [0.009 * S, 0.022 * S],
        [0.020 * S, 0.036 * S],
        [0.008 * S, 0.044 * S],
        [0, 0.048 * S]
    ], 8);
    const grappleHook = makeMesh('back_grapple_hook', hookGeo, matSteel);
    grappleHook.position.set(-0.095 * S, backPackPos[1] + 0.065 * S, backPackPos[2] - 0.070 * S);
    grappleHook.rotation.set(0.15, -0.35, 0.45);
    trunk.torsoPivot.add(grappleHook);
    hookGeo.dispose();

    // Neck & Collar (sculpted lathe collar around neck_column, never makeConformedGarmentShell)
    const rNeck = 0.056 * S;
    const neckGeo = new THREE.CylinderGeometry(rNeck, 0.062 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.056 * S, -0.024 * S],
        [0.080 * S, -0.020 * S],
        [0.088 * S, 0.006 * S],
        [0.082 * S, 0.026 * S],
        [0.064 * S, 0.022 * S],
        [0.056 * S, -0.024 * S]
    ], 16);
    const collarMesh = makeMesh('thief_neck_collar', collarGeo, matLeather);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Eyes, Blush & Facial Morphs
    const headMesh = markNamedPart(makeMesh('thief_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: gemHex,
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.006 * S, 2, 2.2);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 30,
            elevationDeg: -14,
            normalOffset: 0.001 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: headgearStyle === 'bandana_mask' ? 'none' : roleProfile.noseStyle,
        mouthStyle: headgearStyle === 'bandana_mask' ? 'none' : roleProfile.mouthStyle
    });

    // Headgear & Hair Variations
    if (headgearStyle === 'assassin_hood') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
            underHelmet: true,
            showCap: false
        });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl',
            faceOpenHalfWDeg: 52,
            faceTopElevDeg: 32,
            faceBotElevDeg: -48,
            browPeak: 0.026 * S,
            browOverhang: 0.028 * S,
            tailLength: 0.22 * S,
            tailDroop: 0.08 * S,
            shoulderFlare: 0.025 * S
        });
        const hoodMesh = markNamedPart(makeMesh('thief_assassin_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const pinPt = evalVinylHeadPoint(L.headH, 42, 28, 0.032 * S);
        const hoodPinGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.006 * S, 2, 2.4);
        const hoodPin = makeMesh('hood_guild_pin', hoodPinGeo, matBrass);
        hoodPin.position.set(pinPt[0], L.headH * 0.46 + pinPt[1], pinPt[2]);
        hoodPin.rotation.set(0, 0.65, 0.45);
        trunk.headPivot.add(hoodPin);
        hoodPinGeo.dispose();
    } else if (headgearStyle === 'bandana_mask') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const maskCenter = evalVinylHeadPoint(L.headH, 0, -24, 0.012 * S);
        const maskGeo = makeCurvedPatch(0.24 * S, 0.145 * S, 0.018 * S, 2.6 / (0.24 * S), 1.4 / (0.145 * S), { oval: 0.55 });
        const maskMesh = markNamedPart(makeMesh('thief_bandana_mask', maskGeo, matScarf));
        maskMesh.position.set(0, L.headH * 0.46 + maskCenter[1], maskCenter[2]);
        maskMesh.rotation.set(0.18, 0, 0);
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, 180, -18, 0.020 * S);
        const knotGeo = makeRoundedBox(0.044 * S, 0.038 * S, 0.036 * S, 0.012 * S, 2, 2.3);
        const knotMesh = makeMesh('bandana_rear_knot', knotGeo, matScarf);
        knotMesh.position.set(knotPt[0], L.headH * 0.46 + knotPt[1], knotPt[2]);
        trunk.headPivot.add(knotMesh);
        knotGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tailPts = [
                [knotPt[0], L.headH * 0.46 + knotPt[1], knotPt[2]],
                [knotPt[0] + sgn * 0.035 * S, L.headH * 0.46 + knotPt[1] - 0.045 * S, knotPt[2] - 0.045 * S],
                [knotPt[0] + sgn * 0.062 * S, L.headH * 0.46 + knotPt[1] - 0.095 * S, knotPt[2] - 0.068 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.016 * S, 0.013 * S, 0.008 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
            trunk.headPivot.add(makeMesh(`bandana_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matScarf));
            tailGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        // Forehead thief goggles (asymmetric tilt)
        const gogglePivot = new THREE.Group();
        gogglePivot.name = 'thief_forehead_goggles';
        const browPt = evalVinylHeadPoint(L.headH, 0, 26, 0.022 * S);
        gogglePivot.position.set(0, L.headH * 0.46 + browPt[1], browPt[2]);
        gogglePivot.rotation.set(-0.42, 0, 0.08);
        trunk.headPivot.add(gogglePivot);

        const gStrapGeo = makeRoundedBox(0.30 * S, 0.028 * S, 0.024 * S, 0.008 * S, 2, 2.2);
        const gStrap = makeMesh('goggle_brow_bridge', gStrapGeo, matLeather);
        gStrap.position.set(0, 0, -0.020 * S);
        gogglePivot.add(gStrap);
        gStrapGeo.dispose();

        for (const sgn of [-1, 1]) {
            const rimGeo = makeLatheProfile([
                [0.028 * S, -0.014 * S],
                [0.040 * S, -0.014 * S],
                [0.042 * S, 0.014 * S],
                [0.030 * S, 0.014 * S],
                [0.028 * S, -0.014 * S]
            ], 14);
            const rimMesh = makeMesh(`goggle_rim_${sgn > 0 ? 'l' : 'r'}`, rimGeo, matBrass);
            rimMesh.rotation.x = Math.PI * 0.5;
            rimMesh.position.set(sgn * 0.056 * S, 0, 0.006 * S);
            gogglePivot.add(rimMesh);
            rimGeo.dispose();

            const lensGeo = new THREE.CylinderGeometry(0.030 * S, 0.030 * S, 0.008 * S, 12);
            const lensMesh = makeMesh(`goggle_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matLens, false);
            lensMesh.rotation.x = Math.PI * 0.5;
            lensMesh.position.set(sgn * 0.056 * S, 0, 0.010 * S);
            gogglePivot.add(lensMesh);
            lensGeo.dispose();
        }
    }

    // Agile Rogue Scarf (skinned chain: scarf_pivot -> scarf_1..3_bone)
    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S,
        side: 'r',
        tasselMat: matBrass
    });

    // Arms, Bracers, Mitten Hands & Tiered Pauldrons
    const agileLimbScale = 1.25;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.056 * S,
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
            clearance: 0.013 * S,
            flareTop: 0.009 * S,
            flareBot: 0.005 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const bStrapGeo = makeRoundedBox(0.026 * S, 0.048 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const bStrap = makeMesh(`bracer_clasp_${side}`, bStrapGeo, matBrass);
        bStrap.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.48, 0);
        arm.lowerAttachFrame.add(bStrap);
        bStrapGeo.dispose();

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

        if (pauldronsTier === 1 && side === 'l') {
            const pW = 0.11 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.115 * S, 0.018 * S, 2.8 / Math.max(0.05, pW), 1.4 / (0.115 * S), { oval: 0.72 }), 0.10);
            const pMesh = markNamedPart(makeMesh('asymmetric_shoulder_guard_l', pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -0.40);
            pMesh.position.set(L.shoulderHalfW + 0.018 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.046 * S), 0);
            trunk.upperTorsoHost.add(pMesh);
            pGeo.dispose();

            const studGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.012 * S, 8);
            const studMesh = makeMesh('shoulder_guard_rivet_l', studGeo, matBrass);
            studMesh.position.set(L.shoulderHalfW + 0.040 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.058 * S), 0.012 * S);
            trunk.upperTorsoHost.add(studMesh);
            studGeo.dispose();
        } else if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S),
                0
            ], {
                role: 'pauldron_hinge',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.118 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.128 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / (0.128 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, pauldronsTier >= 3 ? matSteel : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subW = pW * 0.76;
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(subW, 0.095 * S, 0.016 * S, 2.8 / Math.max(0.05, subW), 1.4 / (0.095 * S), { oval: 0.68 }), 0.14);
                const subMesh = makeMesh(`pauldron_trim_${side}`, subGeo, matBrass);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
                subMesh.position.set(sgn * (pW * 0.46), 0.036 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    // Legs, Knee Pads, Right Thigh Dagger Holster & Boots
    let legRRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTunic, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.066 * S,
            rJoint: 0.054 * S,
            rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        if (side === 'r') legRRef = leg;

        const upperSpec = { ...leg.jointSpecs.upper };
        if (upperSpec.limitsDeg && upperSpec.limitsDeg.x) {
            upperSpec.limitsDeg = {
                ...upperSpec.limitsDeg,
                x: [Math.round(upperSpec.limitsDeg.x[0] * agileLimbScale), Math.round(upperSpec.limitsDeg.x[1] * agileLimbScale)]
            };
        }
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeRoundedBox(0.064 * S, 0.068 * S, 0.030 * S, 0.014 * S, 2, 2.3);
        const kneePad = makeMesh(`knee_pad_${side}`, kneeGeo, matLeather);
        kneePad.position.set(0, -0.020 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matSole,
            hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S });
    }

    if (legRRef) {
        const thighStrapGeo = makeConformedLimbCuff(legRRef, {
            segment: 'upper',
            yStartFrac: 0.34,
            yEndFrac: 0.60,
            clearance: 0.012 * S,
            flareTop: 0.004 * S,
            flareBot: 0.004 * S
        });
        legRRef.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', thighStrapGeo, matLeather));
        thighStrapGeo.dispose();

        const sheathGeo = makeRoundedBox(0.032 * S, 0.145 * S, 0.044 * S, 0.010 * S, 2, 2.4, 0.72);
        const sheathMesh = markNamedPart(makeMesh('thigh_dagger_sheath_r', sheathGeo, matLeather));
        sheathMesh.position.set(-0.072 * S, -L.upperLegLen * 0.48, 0.008 * S);
        sheathMesh.rotation.set(0.08, 0, -0.10);
        legRRef.upperAttachFrame.add(sheathMesh);
        sheathGeo.dispose();

        const sheathTipGeo = makeRoundedBox(0.026 * S, 0.034 * S, 0.036 * S, 0.008 * S, 2, 2.4, 0.65);
        const sheathTip = makeMesh('thigh_sheath_tip_r', sheathTipGeo, matBrass);
        sheathTip.position.set(-0.078 * S, -L.upperLegLen * 0.69, 0.014 * S);
        sheathTip.rotation.set(0.08, 0, -0.10);
        legRRef.upperAttachFrame.add(sheathTip);
        sheathTipGeo.dispose();

        addSocket('thigh_holster_r', legRRef.upperBone, [-0.072 * S, -L.upperLegLen * 0.40, 0.010 * S], [0, 0, 0], {
            accepts: ['weapon_melee']
        });
    }

    // Standard & Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.14 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_thief_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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