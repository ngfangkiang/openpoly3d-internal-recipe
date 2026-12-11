// Asset: elf_rogue | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi elven rogue with pointed ears, assassin hood/cowl options, diagonal bandolier, skinned scarf & stealth gear.

export const meta = {
    id: 'elf_rogue',
    name: 'Elf Rogue',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'elf', 'rogue', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_leaf', options: ['shadow_leaf', 'nightshade_velvet', 'moonlight_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.98, min: 0.86, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hood_up', options: ['hood_up', 'bare_hair', 'masked_cowl'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Shadow Leaf Rogue',
            values: { colorway: 'shadow_leaf', accentColor: '', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'hood_up', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Agile Scout',
            values: { colorway: 'shadow_leaf', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'bare_hair', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Guild Master',
            values: { colorway: 'moonlight_silver', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'hood_up', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Nightshade Assassin',
            values: { colorway: 'nightshade_velvet', accentColor: '#00E5FF', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'masked_cowl', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Moonlight Duelist',
            values: { colorway: 'moonlight_silver', accentColor: '#FF3B6B', buildWidth: 0.92, pauldronsTier: 2, headgearStyle: 'bare_hair', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['elven_twin_daggers', 'elven_leaf_quiver', 'shadow_guild_lantern', 'elven_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal, inferHumanoidRoleProfile,
        buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_leaf', 'nightshade_velvet', 'moonlight_silver'], 'shadow_leaf');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.16, 0.98);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['hood_up', 'bare_hair', 'masked_cowl'], 'hood_up');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        shadow_leaf: {
            tunic: '#2E6B4E', scarf: '#1E3F32', leather: '#4F3421', metal: '#D4A24C',
            skin: '#F5D2BC', hair: '#D9C89E', sole: '#2B2420', gem: '#3FB950'
        },
        nightshade_velvet: {
            tunic: '#382B4D', scarf: '#582948', leather: '#282530', metal: '#9AA6B8',
            skin: '#F0CCB8', hair: '#262A34', sole: '#1E1D24', gem: '#00E5FF'
        },
        moonlight_silver: {
            tunic: '#44576E', scarf: '#2B394B', leather: '#473B33', metal: '#CBD6E2',
            skin: '#F7DAC8', hair: '#DDE5EE', sole: '#27292E', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadow_leaf;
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
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matTunic = makeMat('mat_char_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_char_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_char_sole', 'primary_surface', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matGuildCrest = makeCanvasDecal('mat_guild_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#232830';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.quadraticCurveTo(cx + rad * 0.38, cy - rad * 0.05, cx, cy + rad * 0.58);
        ctx.quadraticCurveTo(cx - rad * 0.38, cy - rad * 0.05, cx, cy - rad * 0.62);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.45);
        ctx.lineTo(cx, cy + rad * 0.45);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_leaf;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_tunic) matByName.mat_char_tunic.color.set(p.tunic);
        if (matByName.mat_char_scarf) matByName.mat_char_scarf.color.set(p.scarf);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_sole) matByName.mat_char_sole.color.set(p.sole);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.25);
            setNightEmissive(matByName.mat_char_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S, openFrontDeg: 26, lapelFlare: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const jerkinGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.91, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const jerkinMesh = markNamedPart(makeMesh('char_jerkin', jerkinGeo, matLeather));
    jerkinMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(jerkinMesh);
    jerkinGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.062 * S, 0.054 * S, 0.020 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('char_belt_buckle', buckleFrameGeo, matMetal, false);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.030 * S, 0.014 * S, 0.007 * S, 2, 2.6);
    const buckleGem = makeMesh('char_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Hero Asymmetry #1: Diagonal chest bandolier with guild medallion & twin throwing knives
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.91, 0.02 * S],
        [-L.torsoW * 0.36, 0.12 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.24, 0.014 * S);
    const broochGeo = new THREE.CylinderGeometry(0.030 * S, 0.032 * S, 0.014 * S, 16);
    broochGeo.rotateX(Math.PI * 0.5);
    const broochMesh = makeMesh('bandolier_brooch', broochGeo, matMetal, false);
    broochMesh.position.set(broochPos[0], broochPos[1], broochPos[2]);
    broochMesh.rotation.y = 0.24;
    trunk.torsoPivot.add(broochMesh);
    mountSurfaceDecal('guild_crest_decal', broochMesh, matGuildCrest, [0.052 * S, 0.052 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    for (const [kIdx, uFrac] of [0.46, 0.34].entries()) {
        const angK = -0.10 - kIdx * 0.20;
        const kPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * uFrac, angK, 0.016 * S);
        const hiltGeo = makeRoundedBox(0.016 * S, 0.048 * S, 0.012 * S, 0.004 * S, 2, 2.4);
        const hilt = makeMesh(`throwing_knife_hilt_${kIdx + 1}`, hiltGeo, matMetal, false);
        hilt.position.set(kPos[0], kPos[1], kPos[2]);
        hilt.rotation.set(0.08, angK, -0.58);
        trunk.torsoPivot.add(hilt);
        hiltGeo.dispose();

        const guardGeo = makeRoundedBox(0.028 * S, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.4);
        const guard = makeMesh(`throwing_knife_guard_${kIdx + 1}`, guardGeo, matGem, false);
        guard.position.set(kPos[0] + 0.010 * S, kPos[1] - 0.014 * S, kPos[2] + 0.003 * S);
        guard.rotation.set(0.08, angK, -0.58);
        trunk.torsoPivot.add(guard);
        guardGeo.dispose();
    }

    // Hero Asymmetry #2: Left hip utility pouch + glowing poison vial
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.44, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.086 * S, 0.072 * S, 0.014 * S, 2, 2.3, 0.92);
    const pouchMesh = markNamedPart(makeMesh('belt_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    pouchMesh.rotation.z = 0.14;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.070 * S, 0.036 * S, 0.078 * S, 0.010 * S, 2, 2.3);
    const flapMesh = makeMesh('belt_pouch_flap_l', flapGeo, matScarf, false);
    flapMesh.position.set(pouchPos[0] + 0.006 * S, pouchPos[1] + 0.018 * S, pouchPos[2]);
    flapMesh.rotation.z = 0.14;
    trunk.torsoPivot.add(flapMesh);
    flapGeo.dispose();

    const claspGeo = makeRoundedBox(0.016 * S, 0.020 * S, 0.016 * S, 0.004 * S, 2, 2.5);
    const claspMesh = makeMesh('belt_pouch_clasp_l', claspGeo, matMetal, false);
    claspMesh.position.set(pouchPos[0] + 0.036 * S, pouchPos[1] + 0.006 * S, pouchPos[2]);
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.28, 0.014 * S);
    const vialGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0.004 * S], [0.020 * S, 0.022 * S], [0.016 * S, 0.044 * S],
        [0.010 * S, 0.056 * S], [0.012 * S, 0.064 * S], [0, 0.064 * S]
    ], 14);
    const vialMesh = makeMesh('poison_vial_l', vialGeo, matGem, false);
    vialMesh.position.set(vialPos[0], vialPos[1] - 0.038 * S, vialPos[2]);
    vialMesh.rotation.set(0.12, 0, 0.18);
    trunk.torsoPivot.add(vialMesh);
    vialGeo.dispose();

    const corkGeo = new THREE.CylinderGeometry(0.009 * S, 0.008 * S, 0.016 * S, 8);
    const corkMesh = makeMesh('poison_vial_cork_l', corkGeo, matLeather, false);
    corkMesh.position.set(vialPos[0] - 0.008 * S, vialPos[1] + 0.028 * S, vialPos[2] + 0.008 * S);
    corkMesh.rotation.set(0.12, 0, 0.18);
    trunk.torsoPivot.add(corkMesh);

    // Back-3/4 focal waist kit: lockpick roll & twin rear stealth pouches
    const backCenter = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI, 0.016 * S);
    const rollGeo = makeLatheProfile([
        [0, -0.075 * S], [0.026 * S, -0.075 * S], [0.030 * S, -0.04 * S],
        [0.030 * S, 0.04 * S], [0.026 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);
    rollGeo.rotateZ(Math.PI * 0.5);
    const lockpickRoll = markNamedPart(makeMesh('back_lockpick_roll', rollGeo, matScarf));
    lockpickRoll.position.set(backCenter[0], backCenter[1] - 0.015 * S, backCenter[2] - 0.012 * S);
    trunk.torsoPivot.add(lockpickRoll);
    rollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ringGeo = new THREE.TorusGeometry(0.031 * S, 0.006 * S, 8, 16);
        ringGeo.rotateY(Math.PI * 0.5);
        const strapRing = makeMesh(`back_roll_strap_${tag}`, ringGeo, matMetal, false);
        strapRing.position.set(sgn * 0.044 * S, backCenter[1] - 0.015 * S, backCenter[2] - 0.012 * S);
        trunk.torsoPivot.add(strapRing);

        const bpPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI - sgn * 0.36, 0.012 * S);
        const bpGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.046 * S, 0.010 * S, 2, 2.3);
        const bpMesh = makeMesh(`back_pouch_${tag}`, bpGeo, matLeather);
        bpMesh.position.set(bpPos[0], bpPos[1] - 0.028 * S, bpPos[2] - 0.006 * S);
        bpMesh.rotation.y = -sgn * 0.36;
        trunk.torsoPivot.add(bpMesh);
        bpGeo.dispose();
    }

    // Neck bridge & sculpted high rogue collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.062 * S, 0], [0.078 * S, 0.006 * S], [0.084 * S, 0.036 * S],
        [0.076 * S, 0.056 * S], [0.064 * S, 0.052 * S], [0.062 * S, 0]
    ], 16);
    const collarMesh = makeMesh('neck_collar', collarGeo, matLeather);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, pointed elf ears, eyes, blush, facial features, hair & hood/cowl
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, -3, -0.014 * S);
        const earPts = [
            [earRoot[0], earRoot[1] + L.headH * 0.46, earRoot[2]],
            [earRoot[0] + sgn * 0.058 * S, earRoot[1] + L.headH * 0.46 + 0.018 * S, earRoot[2] - 0.022 * S],
            [earRoot[0] + sgn * 0.118 * S, earRoot[1] + L.headH * 0.46 + 0.046 * S, earRoot[2] - 0.052 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.026 * S, 0.022 * S, 0.004 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.65, widthHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh(`elf_ear_${tag}`, earGeo, matSkin)));
        earGeo.dispose();

        if (sgn > 0) {
            const cuffGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14);
            const cuffMesh = makeMesh('elf_ear_cuff_l', cuffGeo, matMetal, false);
            cuffMesh.position.set(
                earRoot[0] + 0.062 * S,
                earRoot[1] + L.headH * 0.46 + 0.020 * S,
                earRoot[2] - 0.024 * S
            );
            cuffMesh.rotation.set(0.25, 0.45, -0.32);
            trunk.headPivot.add(cuffMesh);
        }
    }

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
        const blushMesh = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();
    }

    const isMasked = headgearStyle === 'masked_cowl';
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: isMasked ? 'none' : roleProfile.noseStyle,
        mouthStyle: isMasked ? 'none' : roleProfile.mouthStyle
    });

    if (headgearStyle === 'bare_hair') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circPts = [];
        for (let i = 0; i <= 14; i++) {
            const az = -115 + (230 * i) / 14;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.016 * S);
            circPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circGeo = makeTaperedTube(circPts, 0.008 * S, 18, 8, { profile: 'strap', aspect: 1.8 });
        trunk.headPivot.add(markNamedPart(makeMesh('elf_circlet', circGeo, matMetal, false)));
        circGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 26, 0.022 * S);
        const browGemGeo = makeRoundedBox(0.020 * S, 0.026 * S, 0.012 * S, 0.006 * S, 2, 2.5);
        const browGem = makeMesh('elf_circlet_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else {
        const underHair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { underHelmet: true, hasAhoge: false });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: isMasked ? 'ranger_pointed' : 'assassin_cowl',
            expand: 1.09,
            faceOpenHalfWDeg: 52,
            browPeak: 0.032 * S,
            browOverhang: 0.028 * S,
            tailLength: isMasked ? 0.16 * S : 0.11 * S
        });
        const hoodMesh = markNamedPart(makeMesh('rogue_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        if (isMasked) {
            const maskPt = evalVinylHeadPoint(L.headH, 0, -16, 0.010 * S);
            const maskGeo = makeCurvedPatch(0.19 * S, 0.115 * S, 0.014 * S, 4.6 / Math.max(0.05, 0.19 * S), 1.8 / Math.max(0.05, 0.115 * S), { oval: 0.55 });
            const maskMesh = markNamedPart(makeMesh('rogue_face_mask', maskGeo, matScarf));
            maskMesh.position.set(maskPt[0], maskPt[1] + L.headH * 0.46, maskPt[2]);
            maskMesh.rotation.x = 0.12;
            trunk.headPivot.add(maskMesh);
            maskGeo.dispose();
        }
    }

    // Skinned arms, bracers, mitten hands & tiered pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const bStudGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.4);
        const bStud = makeMesh(`bracer_clasp_${side}`, bStudGeo, matMetal, false);
        bStud.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.45, 0.012 * S);
        arm.lowerAttachFrame.add(bStud);
        bStudGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2 && (pauldronsTier >= 3 || side === 'l')) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.115 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.74 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, pauldronsTier >= 3 ? matMetal : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = makeRoundedBox(pW * 0.55, 0.016 * S, 0.026 * S, 0.005 * S, 2, 2.5);
                const trimMesh = makeMesh(`pauldron_crest_${side}`, trimGeo, matGem, false);
                trimMesh.position.set(sgn * (pW * 0.38), 0.036 * S, 0);
                trimMesh.rotation.z = -sgn * 0.40;
                pPivot.add(trimMesh);
                trimGeo.dispose();
            }
        }
    }

    // Skinned legs (agile relaxed limits), right thigh dagger holster & stealth boots
    let rightLeg = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        if (side === 'r') {
            rightLeg = leg;
            const strapGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.38, yEndFrac: 0.58, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_strap_r', strapGeo, matScarf));
            strapGeo.dispose();

            const sheathGeo = makeRoundedBox(0.024 * S, 0.14 * S, 0.038 * S, 0.008 * S, 2, 2.4, 0.72);
            const sheath = markNamedPart(makeMesh('thigh_sheath_r', sheathGeo, matLeather));
            sheath.position.set(-0.074 * S, -L.upperLegLen * 0.50, 0.006 * S);
            sheath.rotation.z = -0.10;
            leg.upperAttachFrame.add(sheath);
            sheathGeo.dispose();

            const chapeGeo = makeRoundedBox(0.020 * S, 0.032 * S, 0.030 * S, 0.006 * S, 2, 2.5, 0.65);
            const chape = makeMesh('thigh_sheath_chape_r', chapeGeo, matMetal, false);
            chape.position.set(-0.080 * S, -L.upperLegLen * 0.72, 0.006 * S);
            chape.rotation.z = -0.10;
            leg.upperAttachFrame.add(chape);
            chapeGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(
            side,
            footPivot ?? leg.lowerAttachFrame,
            { leather: matLeather, sole: matSole, hardware: matMetal },
            { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true }
        );
    }

    // Skinned flowing rogue scarf (authored after tunic/belt/collar shells)
    buildHumanoidScarf(torsoSpec, trunk, matScarf, { scale: S, side: 'l', tasselMat: matMetal });

    // Universal & role-specific blind-plug sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-L.torsoW * 0.24, trunk.toUpperTorsoY(L.torsoH * 0.62), -L.torsoD * 0.56], [0.18, Math.PI, -0.35], {
        accepts: ['ammo_quiver']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (rightLeg) {
        addSocket('thigh_holster_r', rightLeg.upperBone, [-0.078 * S, -L.upperLegLen * 0.36, 0.01 * S], [0, 0, 0], {
            accepts: ['weapon_melee']
        });
    }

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