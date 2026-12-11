// Asset: dark_elf_necromancer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: #1 humanoid_character | Rig: biped_humanoid (hybrid_skinned)
// Style: vinyl_chibi dark elf necromancer with bone corset, pointed ears, skinned coattail & arcane halo

export const meta = {
    id: 'dark_elf_necromancer',
    name: 'Dark Elf Necromancer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'magic_caster'],
    sceneTags: ['character', 'dark_elf', 'necromancer', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_amethyst', options: ['abyssal_amethyst', 'ashen_jade', 'crimson_lich'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'deep_hood', options: ['deep_hood', 'bone_circlet', 'horned_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Necromancer',
            values: { colorway: 'abyssal_amethyst', accentColor: '', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'deep_hood', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Acolyte Apprentice',
            values: { colorway: 'ashen_jade', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bone_circlet', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Dread Archlich',
            values: { colorway: 'crimson_lich', accentColor: '', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'horned_crown', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Soulfire Ritual',
            values: { colorway: 'abyssal_amethyst', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'deep_hood', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Moonlit Highborn',
            values: { colorway: 'ashen_jade', accentColor: '#3BF4A8', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'horned_crown', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['necromancer_soul_staff', 'obsidian_grimoire_tome', 'spectral_wisp_familiar', 'gothic_crypt_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_amethyst', 'ashen_jade', 'crimson_lich'], 'abyssal_amethyst');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 0.96);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['deep_hood', 'bone_circlet', 'horned_crown'], 'deep_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        abyssal_amethyst: {
            robe: '#2C2640', accentCloth: '#63398F', leather: '#1F1D28', bone: '#D8CEBE',
            metal: '#8B94A6', skin: '#7A7290', blush: '#9D6E9E', hair: '#DCE2EE', gem: '#A64DFF'
        },
        ashen_jade: {
            robe: '#233034', accentCloth: '#225E5A', leather: '#1B2226', bone: '#DDD7C8',
            metal: '#A88958', skin: '#86829A', blush: '#94789C', hair: '#E4EAF2', gem: '#2EE6A6'
        },
        crimson_lich: {
            robe: '#281D26', accentCloth: '#8F263B', leather: '#1C171C', bone: '#D4C5B0',
            metal: '#C99D4E', skin: '#6F6882', blush: '#A36378', hair: '#EAE4E0', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.abyssal_amethyst;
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
        shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        pelvisH: 0.14 * S,
        rHalo: 0.155 * S,
        coattailW: 0.31 * S * buildWidth,
        coattailH: 0.43 * S
    });

    const matSkin = makeMat('mat_necro_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_necro_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0, transparent: true, opacity: 0.55 });
    const matRobe = makeMat('mat_necro_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matAccentCloth = makeMat('mat_necro_sash', 'cloth_accent', { color: pal.accentCloth, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_necro_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_necro_bone', 'stone_mineral', { color: pal.bone, roughness: 0.62, metalness: 0.03, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_necro_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_necro_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_necro_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_necro_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.fillStyle = '#181424';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rOut * 0.72;
            const py = cy + Math.sin(a) * rOut * 0.72;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_amethyst;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_necro_robe) matByName.mat_necro_robe.color.set(p.robe);
        if (matByName.mat_necro_sash) matByName.mat_necro_sash.color.set(p.accentCloth);
        if (matByName.mat_necro_leather) matByName.mat_necro_leather.color.set(p.leather);
        if (matByName.mat_necro_bone) matByName.mat_necro_bone.color.set(p.bone);
        if (matByName.mat_necro_metal) matByName.mat_necro_metal.color.set(p.metal);
        if (matByName.mat_necro_skin) matByName.mat_necro_skin.color.set(p.skin);
        if (matByName.mat_necro_hair) matByName.mat_necro_hair.color.set(p.hair);
        if (matByName.mat_necro_gem) {
            matByName.mat_necro_gem.color.set(g);
            setDayEmissive(matByName.mat_necro_gem, g, 0.30);
            setNightEmissive(matByName.mat_necro_gem, g, 1.45);
        }
        if (matByName.mat_necro_sigil) {
            setDayEmissive(matByName.mat_necro_sigil, g, 0.28);
            setNightEmissive(matByName.mat_necro_sigil, g, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, L.pelvisH, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const corsetGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S, openFrontDeg: 22
    });
    const corsetMesh = markNamedPart(makeMesh('char_corset', corsetGeo, matLeather));
    corsetMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(corsetMesh);
    corsetGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ribY = L.torsoH * (0.50 + i * 0.13);
        const ribR = (0.0095 - i * 0.001) * S;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pts = [];
            for (let k = 0; k <= 5; k++) {
                const ang = sgn * (0.28 + (k / 5) * 1.35);
                const p = torsoSpec.evalOuterSurfaceAt(ribY + (k === 5 ? 0.012 * S : 0), ang, 0.004 * S);
                pts.push([p[0], trunk.toUpperTorsoY(p[1]), p[2]]);
            }
            const ribGeo = makeTaperedTube(pts, [ribR * 0.72, ribR, ribR * 0.85, ribR * 0.65], 10, 6);
            trunk.upperTorsoHost.add(makeMesh(`chest_rib_${side}_${i}`, ribGeo, matBone));
            ribGeo.dispose();
        }
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matAccentCloth)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.056 * S, 0.024 * S, 0.012 * S, 2, 2.5);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matBone);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.2);
    const buckleGem = makeMesh('char_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.76, 0, 0.006 * S);
    const medGeo = makeLatheProfile([
        [0, -0.010 * S], [0.036 * S, -0.010 * S], [0.042 * S, 0], [0.038 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const medMesh = markNamedPart(makeMesh('chest_medallion', medGeo, matMetal));
    medMesh.rotation.x = Math.PI * 0.5;
    medMesh.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('chest_sigil_decal', medMesh, matSigilDecal, [0.064 * S, 0.064 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.35, 0.014 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.034 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let v = 0; v < 2; v++) {
        const vy = L.torsoH * (0.64 - v * 0.16);
        const vang = 0.22 - v * 0.42;
        const vp = torsoSpec.evalOuterSurfaceAt(vy, vang, 0.022 * S);
        const vialGeo = makeLatheProfile([
            [0, -0.022 * S], [0.011 * S, -0.018 * S], [0.013 * S, 0.004 * S],
            [0.007 * S, 0.016 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]
        ], 10);
        const vialMesh = makeMesh(`soul_vial_${v}`, vialGeo, matGem, false);
        vialMesh.position.set(vp[0], vp[1], vp[2]);
        vialMesh.rotation.z = -0.35;
        trunk.torsoPivot.add(vialMesh);
        vialGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.48, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.092 * S, 0.082 * S, 0.018 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0] + 0.012 * S, 0.04 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.030 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] + 0.044 * S, 0.048 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const talismanPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -1.45, 0.014 * S);
    const talismanGeo = makeRoundedBox(0.022 * S, 0.14 * S, 0.044 * S, 0.008 * S, 2, 2.3);
    const talismanMesh = makeMesh('hip_talisman_r', talismanGeo, matBone);
    talismanMesh.position.set(talismanPos[0] - 0.006 * S, -0.02 * S, talismanPos[2]);
    talismanMesh.rotation.z = -0.14;
    trunk.hipsPivot.add(talismanMesh);
    talismanGeo.dispose();

    const frontTabardGeo = makeSubdividedSheet(0.125 * S, 0.34 * S, 0.014 * S, {
        segX: 4, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.15, curveZ: 0.032 * S, centered: false
    });
    const frontTabard = markNamedPart(makeMesh('front_tabard', frontTabardGeo, matAccentCloth));
    frontTabard.position.set(0, 0.06 * S, pelvisD * 0.5 + 0.020 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.055 * S, -(pelvisD * 0.5 + 0.018 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 38], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(L.coattailW, L.coattailH, 0.018 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.86, bottomWidthRatio: 1.36,
        wrapCurvX: 1.25, curveZ: -0.055 * S, pleatAmp: 0.012 * S, pleatCount: 4, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('robe_hem_skirt', coattailGeo, matRobe, {
        boneCount: 3, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot, ignoreGroundAlign: true
    });
    robeHemRig.mesh.receiveShadow = false;
    markNamedPart(robeHemRig.mesh);
    for (const b of robeHemRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-14, 36], y: [-16, 16], z: [-16, 16] } });
    }
    coattailGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.062 * S, 0], [0.072 * S, 0.008 * S], [0.095 * S, 0.048 * S],
        [0.088 * S, 0.056 * S], [0.064 * S, 0.018 * S], [0.062 * S, 0]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('neck_collar', collarGeo, matAccentCloth));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.046 * L.headH, 0.022 * L.headH, 0.012 * L.headH, 0.008 * L.headH, 2, 2.5);
        const blushMesh = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'stoic_line'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, -4, -0.012 * S);
        const earMid = [earRoot[0] + sgn * 0.075 * S, earRoot[1] + 0.018 * S, earRoot[2] - 0.032 * S];
        const earTip = [earRoot[0] + sgn * 0.145 * S, earRoot[1] + 0.048 * S, earRoot[2] - 0.068 * S];
        const earGeo = makeTaperedTube([earRoot, earMid, earTip], [0.022 * S, 0.014 * S, 0.003 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.65, widthHint: [0, 1, 0]
        });
        const earMesh = markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin));
        earMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 6, 12);
            const earCuff = makeMesh('ear_cuff_l', cuffGeo, matMetal);
            earCuff.position.set(earMid[0], earMid[1] + L.headH * 0.46, earMid[2]);
            earCuff.rotation.set(0.3, 0.6, 0.2);
            trunk.headPivot.add(earCuff);
            cuffGeo.dispose();
        }
    }

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: false, underHelmet: headgearStyle === 'deep_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'deep_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.028 * S, browOverhang: 0.022 * S,
            tailLength: 0.16 * S, tailDroop: 0.06 * S, foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('necro_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 38, 0.042 * S);
        const hoodClaspGeo = makeRoundedBox(0.034 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.3);
        const hoodClasp = makeMesh('hood_brow_clasp', hoodClaspGeo, matMetal);
        hoodClasp.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        trunk.headPivot.add(hoodClasp);
        hoodClaspGeo.dispose();

        const hoodGemGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.2);
        const hoodGem = makeMesh('hood_brow_gem', hoodGemGeo, matGem, false);
        hoodGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2] + 0.008 * S);
        trunk.headPivot.add(hoodGem);
        hoodGemGeo.dispose();
    } else {
        const bandPts = [];
        for (let i = -4; i <= 4; i++) {
            const az = i * 22;
            const el = 32 - Math.abs(i) * 2.2;
            bandPts.push(evalVinylHeadPoint(L.headH, az, el, 0.018 * S));
        }
        const circletGeo = makeTaperedTube(bandPts, [0.008 * S, 0.013 * S, 0.016 * S, 0.013 * S, 0.008 * S], 16, 8);
        const circletMesh = markNamedPart(makeMesh('bone_circlet_band', circletGeo, matBone));
        circletMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(circletMesh);
        circletGeo.dispose();

        const crownCenter = evalVinylHeadPoint(L.headH, 0, 35, 0.028 * S);
        const crestGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.018 * S, 0.008 * S, 2, 2.2);
        const crestMesh = makeMesh('circlet_crest', crestGeo, matMetal);
        crestMesh.position.set(crownCenter[0], crownCenter[1] + L.headH * 0.46, crownCenter[2]);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const crestGemGeo = makeRoundedBox(0.020 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.2);
        const crestGem = makeMesh('circlet_gem', crestGemGeo, matGem, false);
        crestGem.position.set(crownCenter[0], crownCenter[1] + L.headH * 0.46, crownCenter[2] + 0.008 * S);
        trunk.headPivot.add(crestGem);
        crestGemGeo.dispose();

        if (headgearStyle === 'horned_crown') {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const h0 = evalVinylHeadPoint(L.headH, sgn * 36, 36, 0.008 * S);
                const h1 = [h0[0] + sgn * 0.065 * S, h0[1] + 0.085 * S, h0[2] - 0.015 * S];
                const h2 = [h0[0] + sgn * 0.095 * S, h0[1] + 0.175 * S, h0[2] - 0.055 * S];
                const h3 = [h0[0] + sgn * 0.052 * S, h0[1] + 0.235 * S, h0[2] - 0.072 * S];
                const hornGeo = makeTaperedTube([h0, h1, h2, h3], [0.024 * S, 0.018 * S, 0.011 * S, 0.003 * S], 14, 8);
                const hornMesh = markNamedPart(makeMesh(`crown_horn_${side}`, hornGeo, matBone));
                hornMesh.position.set(0, L.headH * 0.46, 0);
                trunk.headPivot.add(hornMesh);
                hornGeo.dispose();
            }
        }
    }

    const dorsalZ = -(L.torsoD * 0.5 + 0.018 * S);
    const spineMountGeo = makeRoundedBox(0.092 * S, 0.165 * S, 0.042 * S, 0.014 * S, 2, 2.3);
    const spineMount = markNamedPart(makeMesh('dorsal_spine_mount', spineMountGeo, matMetal));
    spineMount.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), dorsalZ);
    trunk.upperTorsoHost.add(spineMount);
    spineMountGeo.dispose();

    const spineGemGeo = makeRoundedBox(0.036 * S, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.2);
    const spineGem = makeMesh('dorsal_spine_gem', spineGemGeo, matGem, false);
    spineGem.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), dorsalZ - 0.018 * S);
    trunk.upperTorsoHost.add(spineGem);
    spineGemGeo.dispose();

    if (pauldronsTier >= 2) {
        const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.88), dorsalZ - 0.068 * S], {
            role: 'arcane_halo', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 10, spinAxis: 'z' }
        });
        const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.011 * S, 8, 24);
        const haloRing = markNamedPart(makeMesh('arcane_halo_ring', haloRingGeo, matMetal));
        haloRing.userData.allowFloat = true;
        haloPivot.add(haloRing);
        haloRingGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', haloPivot, [0, 0, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 22, spinAxis: 'y' }
        });
        const coreGeo = makeLatheProfile([
            [0, -0.038 * S], [0.022 * S, 0], [0, 0.038 * S]
        ], 6);
        const coreMesh = markNamedPart(makeMesh('soul_phylactery_core', coreGeo, matGem, false));
        coreMesh.userData.allowFloat = true;
        corePivot.add(coreMesh);
        coreGeo.dispose();

        const nodeCount = pauldronsTier === 3 ? 6 : 4;
        for (let i = 0; i < nodeCount; i++) {
            const a = (i / nodeCount) * Math.PI * 2;
            const shardGeo = makeRoundedBox(0.018 * S, 0.038 * S, 0.014 * S, 0.004 * S, 2, 2.2);
            const shardMesh = makeMesh(`halo_rune_${i}`, shardGeo, i % 2 === 0 ? matGem : matBone, false);
            shardMesh.position.set(Math.cos(a) * (L.rHalo + 0.018 * S), Math.sin(a) * (L.rHalo + 0.018 * S), 0);
            shardMesh.rotation.z = a - Math.PI * 0.5;
            shardMesh.userData.allowFloat = true;
            haloPivot.add(shardMesh);
            shardGeo.dispose();
        }
    }

    const limScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.25, yEndFrac: 0.96,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.022 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matAccentCloth));
        cuffGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.88,
            clearance: 0.022 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_band_${side}`, bandGeo, matBone));
        bandGeo.dispose();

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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.76, 0.020 * S, 0.095 * S, 0.008 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_bone_rim_${side}`, pRimGeo, matBone);
            pRim.position.set(sgn * (pW * 0.36), 0.036 * S, 0);
            pRim.rotation.z = -sgn * 0.32;
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier === 3) {
                const spikeGeo = makeTaperedTube([
                    [sgn * (pW * 0.32), 0.032 * S, 0],
                    [sgn * (pW * 0.64), 0.105 * S, -0.012 * S],
                    [sgn * (pW * 0.78), 0.175 * S, -0.032 * S]
                ], [0.020 * S, 0.013 * S, 0.003 * S], 10, 6);
                pPivot.add(makeMesh(`pauldron_spike_${side}`, spikeGeo, matBone));
                spikeGeo.dispose();

                const pGemGeo = makeRoundedBox(0.020 * S, 0.026 * S, 0.020 * S, 0.005 * S, 2, 2.2);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.42), 0.044 * S, 0.036 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-Math.round(32 * limScale), Math.round(32 * limScale)], y: [-18, 18], z: [-22, 22] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.68,
            clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_greave_${side}`, greaveGeo, matBone));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matMetal, hardware: matBone
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.05 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.88, trunk.toUpperTorsoY(L.torsoH * 0.98), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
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