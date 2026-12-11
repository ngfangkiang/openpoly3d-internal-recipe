// Asset: necromancer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: #1 humanoid_character | Rig: biped_humanoid (vinyl_chibi)
// Features: Deep hood / bone crown, bone-rib cuirass, dorsal soul reliquary (core_pivot), skinned robe coattail, diagonal phylactery bandolier

export const meta = {
    id: 'necromancer',
    name: 'Soulbinder Necromancer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'necromancer', 'mage', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_obsidian', options: ['crypt_obsidian', 'blood_ritual', 'spectral_lichen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'deep_hood', options: ['deep_hood', 'bone_crown', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crypt Soulbinder',
            values: { colorway: 'crypt_obsidian', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'deep_hood', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Acolyte Initiate',
            values: { colorway: 'crypt_obsidian', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Lich Overlord',
            values: { colorway: 'blood_ritual', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'bone_crown', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Spectral Lich',
            values: { colorway: 'spectral_lichen', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 3, headgearStyle: 'deep_hood', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Ritualist',
            values: { colorway: 'blood_ritual', accentColor: '#FF3B6B', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'bone_crown', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['necromancer_soul_staff', 'arcane_spellbook_tome', 'skeletal_hound_pet', 'gothic_crypt_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_obsidian', 'blood_ritual', 'spectral_lichen'], 'crypt_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['deep_hood', 'bone_crown', 'none'], 'deep_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crypt_obsidian: {
            robe: '#2B2640', trim: '#1E1B2B', bone: '#DED6C4', metal: '#8B95A6',
            skin: '#E6DDD8', lip: '#9E7882', blush: '#B8899C', hair: '#2D3040', soul: '#2CE896'
        },
        blood_ritual: {
            robe: '#5E2332', trim: '#281B22', bone: '#E4D8C5', metal: '#C49A4A',
            skin: '#E8D9D2', lip: '#A45A68', blush: '#C97B86', hair: '#38262C', soul: '#FF3B6B'
        },
        spectral_lichen: {
            robe: '#233B42', trim: '#1B252C', bone: '#D6E0D8', metal: '#98ADB8',
            skin: '#DAE6E2', lip: '#729294', blush: '#84AEB0', hair: '#2C3842', soul: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crypt_obsidian;
    const soulHex = resolveHex(accentColor, pal.soul);

    const torsoW = 0.34 * S * buildWidth;
    const torsoD = 0.24 * S;
    const hipSpreadX = 0.095 * S * buildWidth;
    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW,
        torsoD,
        pelvisW: Math.max(torsoW * 0.92, hipSpreadX * 2 + 0.068 * S * 1.3),
        pelvisD: Math.max(torsoD * 0.88, 0.20 * S),
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matRobe = makeMat('mat_necro_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_necro_leather', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_necro_bone', 'stone_mineral', { color: pal.bone, roughness: 0.64, metalness: 0.02, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_necro_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matSkin = makeMat('mat_necro_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matLip = makeMat('mat_necro_lip', 'organic_skin', { color: pal.lip, roughness: 0.40, metalness: 0.02 });
    const matBlush = makeMat('mat_necro_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.01 });
    const matHair = makeMat('mat_necro_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSoul = makeMat('mat_necro_soul', 'emissive_core', {
        color: soulHex, roughness: 0.12, metalness: 0.10,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.35,
        nightEmissive: soulHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_necro_vial_glass', 'glass_clear', {
        color: '#C8F0FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    registerMaterialEffect(matSoul, { pulseHz: 0.75, pulseAmpRange: [0.78, 1.35] });

    const decalTome = makeCanvasDecal('decal_necro_tome', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80);
        ctx.strokeStyle = soulHex;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.46, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 3; i++) {
            const a = -Math.PI * 0.5 + i * (Math.PI * 2 / 3);
            const px = w * 0.50 + Math.cos(a) * w * 0.20;
            const py = h * 0.46 + Math.sin(a) * w * 0.20;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.font = `bold ${Math.round(h * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('MORTIS', w * 0.50, h * 0.83, w * 0.68);
    }, { size: 256, roughness: 0.36, metalness: 0.12, dayEmissive: soulHex, dayEmissiveIntensity: 0.15, nightEmissive: soulHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });

    const decalReliquary = makeCanvasDecal('decal_necro_reliquary', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = soulHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.50, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.bone;
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.50, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(w * 0.50 + Math.cos(a) * w * 0.24, h * 0.50 + Math.sin(a) * w * 0.24);
            ctx.lineTo(w * 0.50 + Math.cos(a) * w * 0.38, h * 0.50 + Math.sin(a) * w * 0.38);
            ctx.stroke();
        }
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.14, dayEmissive: soulHex, dayEmissiveIntensity: 0.18, nightEmissive: soulHex, nightEmissiveIntensity: 1.05, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_obsidian;
        const g = rHex(applied.accentColor, p.soul);
        if (matByName.mat_necro_robe) matByName.mat_necro_robe.color.set(p.robe);
        if (matByName.mat_necro_leather) matByName.mat_necro_leather.color.set(p.trim);
        if (matByName.mat_necro_bone) matByName.mat_necro_bone.color.set(p.bone);
        if (matByName.mat_necro_metal) matByName.mat_necro_metal.color.set(p.metal);
        if (matByName.mat_necro_skin) matByName.mat_necro_skin.color.set(p.skin);
        if (matByName.mat_necro_hair) matByName.mat_necro_hair.color.set(p.hair);
        if (matByName.mat_necro_soul) {
            matByName.mat_necro_soul.color.set(g);
            setDayEmissive(matByName.mat_necro_soul, g, 0.35);
            setNightEmissive(matByName.mat_necro_soul, g, 1.45);
        }
        if (matByName.decal_necro_tome) {
            setDayEmissive(matByName.decal_necro_tome, g, 0.15);
            setNightEmissive(matByName.decal_necro_tome, g, 0.95);
        }
        if (matByName.decal_necro_reliquary) {
            setDayEmissive(matByName.decal_necro_reliquary, g, 0.18);
            setNightEmissive(matByName.decal_necro_reliquary, g, 1.05);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Pelvis & Layered Necromancer Robe ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const pelvisGeo = makeRoundedBox(L.pelvisW, 0.145 * S, L.pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('necromancer_robe', robeGeo, matRobe)));
    robeGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('bone_rib_cuirass', cuirassGeo, matBone));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    for (let rIdx = 0; rIdx < 3; rIdx++) {
        const ribY = L.torsoH * (0.58 + rIdx * 0.11);
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.012 * S, ribY + 0.012 * S, {
            isTrimBand: true, thickness: 0.010 * S, registerLayer: false
        });
        const ribMesh = makeMesh(`bone_rib_band_${rIdx + 1}`, ribGeo, matMetal);
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ritual_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    // Skull belt buckle + glowing eye gem
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const skullBuckle = makeMesh('belt_skull_buckle', makeRoundedBox(0.062 * S, 0.058 * S, 0.026 * S, 0.012 * S, 2, 2.3, 0.88), matBone);
    skullBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(skullBuckle);
    const buckleGem = makeMesh('belt_buckle_gem', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matSoul, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1] + 0.004 * S, bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);

    // Sculpted neck collar around neck_column (never makeConformedGarmentShell for narrow collars)
    const collarGeo = makeLatheProfile([
        [0.062 * S, 0],
        [0.105 * S, 0.012 * S],
        [0.118 * S, 0.055 * S],
        [0.102 * S, 0.068 * S],
        [0.066 * S, 0.048 * S],
        [0.062 * S, 0]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('robe_collar_mantle', collarGeo, matRobe));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), -0.006 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Chest brooch clasp
    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, 0, 0.005 * S);
    const chestBrooch = makeMesh('robe_chest_brooch', makeRoundedBox(0.058 * S, 0.046 * S, 0.020 * S, 0.008 * S, 2, 2.5), matMetal);
    chestBrooch.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    trunk.upperTorsoHost.add(chestBrooch);
    const chestGem = makeMesh('robe_chest_gem', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matSoul, false);
    chestGem.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2] + 0.011 * S);
    trunk.upperTorsoHost.add(chestGem);

    // Hero Asymmetry #1: Diagonal ritual bandolier + glowing soul phylactery vial
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, -0.58, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 0.92, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.034 * S, strapThick: 0.009 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ritual_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.44, 0.42, 0.020 * S);
    const rVial = 0.022 * S;
    const vialGlass = makeMesh('phylactery_vial_glass', makeLatheProfile([
        [0, -0.034 * S], [rVial * 0.82, -0.030 * S], [rVial, -0.008 * S],
        [rVial * 0.95, 0.018 * S], [rVial * 0.48, 0.034 * S], [0, 0.034 * S]
    ], 14), matGlass, false);
    vialGlass.position.set(vialPos[0], vialPos[1], vialPos[2]);
    vialGlass.rotation.z = -0.32;
    trunk.torsoPivot.add(vialGlass);
    const vialCore = makeMesh('phylactery_vial_core', makeFaceted(new THREE.OctahedronGeometry(rVial * 0.56, 0)), matSoul, false);
    vialCore.position.set(vialPos[0], vialPos[1] - 0.004 * S, vialPos[2]);
    trunk.torsoPivot.add(vialCore);
    const vialCap = makeMesh('phylactery_vial_cap', makeLatheProfile([
        [0, 0], [rVial * 0.58, 0], [rVial * 0.62, 0.016 * S], [0, 0.018 * S]
    ], 12), matMetal);
    vialCap.position.set(vialPos[0] + 0.010 * S, vialPos[1] + 0.030 * S, vialPos[2]);
    vialCap.rotation.z = -0.32;
    trunk.torsoPivot.add(vialCap);

    // Hero Asymmetry #2: Left-hip chained spellbook pouch + rune decal
    const hipTomePos = torsoSpec.evalOuterSurfaceAt(0.06 * S, Math.PI * 0.46, 0.022 * S);
    const hipTome = markNamedPart(makeMesh('hip_grimoire_pouch', makeRoundedBox(0.044 * S, 0.135 * S, 0.105 * S, 0.009 * S, 2, 2.5), matLeather));
    hipTome.position.set(hipTomePos[0] + 0.014 * S, 0.01 * S, 0.025 * S);
    hipTome.rotation.set(0.08, 0.14, -0.10);
    trunk.hipsPivot.add(hipTome);
    const tomeClasp = makeMesh('hip_grimoire_clasp', makeRoundedBox(0.050 * S, 0.024 * S, 0.026 * S, 0.004 * S, 2, 2.4), matMetal);
    tomeClasp.position.set(0, 0.006 * S, 0.046 * S);
    hipTome.add(tomeClasp);
    mountSurfaceDecal('decal_hip_tome', hipTome, decalTome, [0.082 * S, 0.105 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // ---- Back-View Focal Anchor: Dorsal Bone Reliquary & Floating Soul Core (core_pivot) ----
    const backAnchorZ = -(L.torsoD * 0.5 + 0.028 * S);
    const backPlate = markNamedPart(makeMesh('back_reliquary_plate', makeRoundedBox(0.145 * S, 0.175 * S, 0.036 * S, 0.012 * S, 2, 2.4, 0.90), matMetal));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), backAnchorZ);
    trunk.upperTorsoHost.add(backPlate);
    mountSurfaceDecal('decal_back_sigil', backPlate, decalReliquary, [0.105 * S, 0.105 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (const sgn of [-1, 1]) {
        const archPts = [
            [sgn * 0.052 * S, trunk.toUpperTorsoY(L.torsoH * 0.50), backAnchorZ - 0.006 * S],
            [sgn * 0.098 * S, trunk.toUpperTorsoY(L.torsoH * 0.66), backAnchorZ - 0.032 * S],
            [sgn * 0.068 * S, trunk.toUpperTorsoY(L.torsoH * 0.84), backAnchorZ - 0.024 * S],
            [sgn * 0.024 * S, trunk.toUpperTorsoY(L.torsoH * 0.92), backAnchorZ - 0.012 * S]
        ];
        const archMesh = makeMesh(`back_bone_arch_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(archPts, [0.016 * S, 0.020 * S, 0.015 * S, 0.010 * S], 12, 8), matBone);
        trunk.upperTorsoHost.add(archMesh);
    }

    for (let vIdx = 0; vIdx < 3; vIdx++) {
        const vStud = makeMesh(`back_vertebra_${vIdx + 1}`, makeRoundedBox(0.038 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.4), matBone);
        vStud.position.set(0, trunk.toUpperTorsoY(L.torsoH * (0.28 + vIdx * 0.11)), -(L.torsoD * 0.5 + 0.018 * S));
        trunk.upperTorsoHost.add(vStud);
    }

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.68), backAnchorZ - 0.044 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.007 * S, bobHz: 0.8 }
    });
    const soulCoreMesh = markNamedPart(makeMesh('soul_reliquary_core', makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), matSoul, false));
    soulCoreMesh.scale.set(0.85, 1.35, 0.85);
    corePivot.add(soulCoreMesh);
    const coreRing = makeMesh('soul_core_cage', new THREE.TorusGeometry(0.044 * S, 0.006 * S, 8, 18), matMetal);
    coreRing.rotation.x = Math.PI * 0.28;
    corePivot.add(coreRing);

    // ---- Skinned Waist Robe Coattail (robe_hem_1..2_bone) ----
    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 34], y: [-18, 18], z: [-16, 16] }
    });
    const coattailGeo = makeSubdividedSheet(L.pelvisW * 0.96, 0.42 * S, 0.012 * S, {
        segX: 8, segY: 8, centered: false,
        topWidthRatio: 0.82, bottomWidthRatio: 1.18,
        wrapCurvX: 1.15, curveZ: -0.055 * S, pleatAmp: 0.008 * S, pleatCount: 4
    });
    const robeHemRig = bindAutoSkinByAxis('robe_hem_coattail', coattailGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    coattailGeo.dispose();
    if (robeHemRig && robeHemRig.bones) {
        for (const b of robeHemRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-10, 32], y: [-16, 16], z: [-14, 14] } });
        }
    }

    // ---- Neck, Vinyl Head, Eyes, Facial Features, Hair & Headgear ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${sideTag}`, {
            radius: rEye, irisColor: soulHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.010 * S, 0.008 * S, 2, 2.6);
        const blushMesh = makeMesh(`cheek_blush_${sideTag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();

        const browGeo = makeRoundedBox(0.056 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const browMesh = makeMesh(`brow_${sideTag}`, browGeo, matHair);
        snapToSurface(browMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 21, elevationDeg: 14, normalOffset: 0.002 * S, rollDeg: -sgn * 10 });
        browGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, lip: matLip }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'none',
        underHelmet: headgearStyle === 'deep_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'deep_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.026 * S,
            browOverhang: 0.036 * S, tailLength: 0.24 * S, tailDroop: 0.09 * S, shoulderFlare: 0.045 * S
        });
        const hoodMesh = markNamedPart(makeMesh('necromancer_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodGemPt = evalVinylHeadPoint(L.headH, 0, 56, 0.044 * S);
        const hoodClasp = makeMesh('hood_brow_clasp', makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), matSoul, false);
        hoodClasp.position.set(hoodGemPt[0], L.headH * 0.46 + hoodGemPt[1], hoodGemPt[2] + 0.028 * S);
        trunk.headPivot.add(hoodClasp);
    } else if (headgearStyle === 'bone_crown') {
        const crownBandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 46, 0.024 * S);
            crownBandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const crownBand = markNamedPart(makeMesh('bone_crown_band', makeTaperedTube(crownBandPts, 0.016 * S, 24, 8, { closed: true }), matMetal));
        trunk.headPivot.add(crownBand);

        const spikeAzimuths = [-64, -32, 0, 32, 64];
        for (const [idx, az] of spikeAzimuths.entries()) {
            const isCenter = az === 0;
            const hSpike = (isCenter ? 0.135 : Math.abs(az) < 40 ? 0.105 : 0.082) * S;
            const p0 = evalVinylHeadPoint(L.headH, az, 46, 0.024 * S);
            const p1 = evalVinylHeadPoint(L.headH, az, 60, 0.038 * S);
            const p2 = [p1[0] * 1.12, p1[1] + hSpike, p1[2] * 1.06];
            const spikeMesh = makeMesh(`crown_bone_spike_${idx + 1}`, makeTaperedTube([
                [p0[0], L.headH * 0.46 + p0[1], p0[2]],
                [p1[0], L.headH * 0.46 + p1[1], p1[2]],
                [p2[0], L.headH * 0.46 + p2[1], p2[2]]
            ], [0.018 * S, 0.013 * S, 0.003 * S], 10, 7), matBone);
            trunk.headPivot.add(spikeMesh);
        }
        const crownGemPt = evalVinylHeadPoint(L.headH, 0, 52, 0.036 * S);
        const crownGem = makeMesh('crown_soul_gem', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matSoul, false);
        crownGem.position.set(crownGemPt[0], L.headH * 0.46 + crownGemPt[1], crownGemPt[2]);
        trunk.headPivot.add(crownGem);
    }

    // ---- Skinned Arms, Flared Mage Sleeves, Mitten Hands & Bone Pauldrons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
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
            yStartFrac: 0.16, yEndFrac: 0.92, clearance: 0.016 * S, flareTop: 0.008 * S, flareBot: 0.026 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matRobe));
        cuffGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.72, yEndFrac: 0.90, clearance: 0.026 * S, flareTop: 0.006 * S, flareBot: 0.012 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`cuff_trim_${side}`, trimGeo, matMetal));
        trimGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const hornPts = [
                [sgn * (pW * 0.28), 0.036 * S, 0],
                [sgn * (pW * 0.62), 0.072 * S, -0.016 * S],
                [sgn * (pW * 0.84), 0.118 * S, -0.030 * S]
            ];
            pPivot.add(makeMesh(`pauldron_horn_${side}`, makeTaperedTube(hornPts, [0.022 * S, 0.014 * S, 0.004 * S], 10, 7), matBone));

            if (pauldronsTier >= 3) {
                const tier3Gem = makeMesh(`pauldron_gem_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matSoul, false);
                tier3Gem.position.set(sgn * (pW * 0.48), 0.044 * S, 0.026 * S);
                pPivot.add(tier3Gem);
                const lowerHornPts = [
                    [sgn * (pW * 0.46), 0.022 * S, 0.012 * S],
                    [sgn * (pW * 0.82), 0.042 * S, 0.018 * S],
                    [sgn * (pW * 1.02), 0.076 * S, 0.010 * S]
                ];
                pPivot.add(makeMesh(`pauldron_spur_${side}`, makeTaperedTube(lowerHornPts, [0.015 * S, 0.010 * S, 0.003 * S], 8, 6), matMetal));
            }
        }
    }

    // ---- Skinned Legs, Knee Guards & Stylized Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-28, 28], y: [-20, 20], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGuard = makeMesh(`knee_guard_${side}`, makeRoundedBox(0.072 * S, 0.068 * S, 0.032 * S, 0.014 * S, 2, 2.4, 0.88), matBone);
        kneeGuard.position.set(0, -0.025 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneeGuard);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- Mandatory & Role-Specific Sockets ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.pelvisW * 0.54, 0.04 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), -0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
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