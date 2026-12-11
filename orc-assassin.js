// Asset: orc_assassin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Orc Assassin with hybrid skinned rig, conformal stealth cowl/mohawk, asymmetric bandolier & spiked pauldron
// Back-3/4 scabbard & split coattail, localized venom vial emissive, 6-channel facial morphs & full blind-plug sockets

export const meta = {
    id: 'orc_assassin',
    name: 'Orc Assassin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'orc', 'assassin', 'stealth', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_clan', options: ['shadow_clan', 'venom_stalker', 'ash_raider'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.14, min: 1.0, max: 1.32, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_cowl', options: ['assassin_cowl', 'mohawk_bare', 'masked_cowl'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Clan', values: { colorway: 'shadow_clan', accentColor: '', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'assassin_cowl', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Scout', values: { colorway: 'shadow_clan', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'mohawk_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warlord Stalker', values: { colorway: 'ash_raider', accentColor: '', buildWidth: 1.3, pauldronsTier: 3, headgearStyle: 'masked_cowl', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Venom Night', values: { colorway: 'venom_stalker', accentColor: '#39FF14', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'masked_cowl', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Mohawk', values: { colorway: 'ash_raider', accentColor: '#FF5E3A', buildWidth: 1.2, pauldronsTier: 3, headgearStyle: 'mohawk_bare', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['serrated_orc_dagger', 'venom_throwing_knives', 'shadow_clan_quiver', 'orc_raider_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeDiamondBlade,
        makeSubdividedSheet, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell, mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_clan', 'venom_stalker', 'ash_raider'], 'shadow_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.0, 1.32, 1.14);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['assassin_cowl', 'mohawk_bare', 'masked_cowl'], 'assassin_cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        shadow_clan: {
            skin: '#5E8448', cloth: '#2D303A', leather: '#4B3426', iron: '#3E4652',
            brass: '#C89646', bone: '#EAE0C8', hair: '#262A34', venom: '#4CE05A', eye: '#FFB02E'
        },
        venom_stalker: {
            skin: '#4C7A52', cloth: '#232836', leather: '#3B2B2C', iron: '#343D48',
            brass: '#B88C44', bone: '#E2DCC6', hair: '#1F242E', venom: '#39FF14', eye: '#7CFF3B'
        },
        ash_raider: {
            skin: '#6F7D56', cloth: '#3B2D2F', leather: '#563928', iron: '#4A4E57',
            brass: '#D49A48', bone: '#EFE5CE', hair: '#3B2820', venom: '#FF5E3A', eye: '#FF6B35'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadow_clan;
    const venomHex = resolveHex(accentColor, pal.venom);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.222 * S,
        headRz: 0.206 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matCloth = makeMat('mat_orc_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_orc_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_orc_iron', 'metal_hardware', { color: pal.iron, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matBrass = makeMat('mat_orc_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.35 });
    const matBone = makeMat('mat_orc_bone', 'primary_surface', { color: pal.bone, roughness: 0.54, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_orc_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_orc_vial_glass', 'glass_clear', { color: '#C8F2E8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false });
    const matVenom = makeMat('mat_orc_venom', 'emissive_core', {
        color: venomHex, roughness: 0.12, metalness: 0.10,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.25,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matClanDecal = makeCanvasDecal('mat_orc_clan_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242730';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(w * (0.5 + sgn * 0.22), h * 0.72);
            ctx.quadraticCurveTo(w * (0.5 + sgn * 0.26), h * 0.42, w * (0.5 + sgn * 0.11), h * 0.22);
            ctx.quadraticCurveTo(w * (0.5 + sgn * 0.14), h * 0.48, w * (0.5 + sgn * 0.07), h * 0.68);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = venomHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_clan;
        const vHex = rHex(applied.accentColor, p.venom);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_orc_cloth) matByName.mat_orc_cloth.color.set(p.cloth);
        if (matByName.mat_orc_leather) matByName.mat_orc_leather.color.set(p.leather);
        if (matByName.mat_orc_iron) matByName.mat_orc_iron.color.set(p.iron);
        if (matByName.mat_orc_brass) matByName.mat_orc_brass.color.set(p.brass);
        if (matByName.mat_orc_bone) matByName.mat_orc_bone.color.set(p.bone);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_orc_venom) {
            matByName.mat_orc_venom.color.set(vHex);
            setDayEmissive(matByName.mat_orc_venom, vHex, 0.25);
            setNightEmissive(matByName.mat_orc_venom, vHex, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.82
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('orc_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_stealth_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('orc_chest_harness', cuirassGeo, matLeather));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.138 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.096 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.024 * S, 0.014 * S, 2, 2.5);
    const buckleMesh = makeMesh('orc_belt_medallion', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    mountSurfaceDecal('orc_clan_emblem', buckleMesh, matClanDecal, [0.054 * S, 0.054 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    buckleGeo.dispose();

    // Asymmetric diagonal leather bandolier + 3 throwing knives across chest
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.18, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.010 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const knifeFracs = [0.34, 0.52, 0.70];
    for (const [idx, frac] of knifeFracs.entries()) {
        const ky = (0.14 + frac * 0.25) * S;
        const kAng = -0.68 + frac * 1.15;
        const kPos = torsoSpec.evalOuterSurfaceAt(ky, kAng, 0.014 * S);
        const kGrp = new THREE.Group();
        kGrp.name = `bandolier_knife_${idx + 1}`;
        kGrp.position.set(kPos[0], kPos[1], kPos[2]);
        kGrp.rotation.set(0.12, kAng, -0.52);
        const bladeGeo = makeDiamondBlade(0.062 * S, 0.014 * S, 0.018 * S, 0.005 * S, 0.35);
        const bladeMesh = makeMesh(`throwing_knife_blade_${idx + 1}`, bladeGeo, matIron);
        bladeMesh.position.set(0, -0.018 * S, 0);
        kGrp.add(bladeMesh);
        bladeGeo.dispose();
        const hiltGeo = makeRoundedBox(0.013 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.2);
        const hiltMesh = makeMesh(`throwing_knife_hilt_${idx + 1}`, hiltGeo, matBrass);
        hiltMesh.position.set(0, 0.018 * S, 0);
        kGrp.add(hiltMesh);
        hiltGeo.dispose();
        trunk.torsoPivot.add(kGrp);
    }

    // Asymmetric hip utility pouch (left) & glowing venom vial (right)
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.088 * S, 1.38, 0.010 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.068 * S, 0.012 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('orc_hip_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.y = 0.25;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const claspGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const claspMesh = makeMesh('orc_hip_pouch_clasp', claspGeo, matBrass);
    claspMesh.position.set(0.026 * S, 0.004 * S, 0);
    pouchMesh.add(claspMesh);
    claspGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(0.088 * S, -1.32, 0.014 * S);
    const vialGrp = new THREE.Group();
    vialGrp.name = 'orc_venom_vial';
    vialGrp.position.set(vialPos[0], vialPos[1], vialPos[2]);
    vialGrp.rotation.set(0.08, -0.2, 0.14);
    const rVial = 0.020 * S;
    const vialCoreGeo = new THREE.CylinderGeometry(rVial * 0.72, rVial * 0.76, 0.052 * S, 10);
    vialGrp.add(makeMesh('orc_venom_core', vialCoreGeo, matVenom, false));
    vialCoreGeo.dispose();
    const vialGlassGeo = new THREE.CylinderGeometry(rVial, rVial, 0.066 * S, 12);
    vialGrp.add(makeMesh('orc_venom_glass', vialGlassGeo, matGlass, false));
    vialGlassGeo.dispose();
    const vialCapGeo = new THREE.CylinderGeometry(rVial * 0.78, rVial * 0.86, 0.018 * S, 10);
    const vialCap = makeMesh('orc_venom_cap', vialCapGeo, matBrass);
    vialCap.position.set(0, 0.040 * S, 0);
    vialGrp.add(vialCap);
    vialCapGeo.dispose();
    trunk.torsoPivot.add(vialGrp);

    // Back-3/4 focal anchor: horizontal rear dagger scabbard + mounting straps
    const backZ = -(L.torsoD * 0.5 + 0.028 * S);
    const scabGrp = new THREE.Group();
    scabGrp.name = 'orc_back_scabbard_group';
    scabGrp.position.set(0, trunk.toUpperTorsoY(0.16 * S), backZ);
    scabGrp.rotation.set(0, 0, -0.18);
    const scabGeo = makeRoundedBox(0.28 * S, 0.048 * S, 0.032 * S, 0.010 * S, 2, 2.3);
    scabGrp.add(markNamedPart(makeMesh('orc_back_scabbard', scabGeo, matLeather)));
    scabGeo.dispose();
    const chapeGeo = makeRoundedBox(0.042 * S, 0.042 * S, 0.036 * S, 0.008 * S, 2, 2.4);
    const chapeMesh = makeMesh('orc_scabbard_chape', chapeGeo, matBrass);
    chapeMesh.position.set(0.135 * S, 0, 0);
    scabGrp.add(chapeMesh);
    chapeGeo.dispose();
    const rearHiltGeo = makeRoundedBox(0.092 * S, 0.030 * S, 0.024 * S, 0.008 * S, 2, 2.2);
    const rearHilt = makeMesh('orc_scabbard_hilt', rearHiltGeo, matIron);
    rearHilt.position.set(-0.175 * S, 0, 0);
    scabGrp.add(rearHilt);
    rearHiltGeo.dispose();
    const guardGeo = makeRoundedBox(0.018 * S, 0.072 * S, 0.030 * S, 0.005 * S, 1, 2.3);
    const guardMesh = makeMesh('orc_scabbard_guard', guardGeo, matBrass);
    guardMesh.position.set(-0.138 * S, 0, 0);
    scabGrp.add(guardMesh);
    guardGeo.dispose();
    trunk.upperTorsoHost.add(scabGrp);

    // Skinned rear assassin coattail (back-3/4 silhouette detail)
    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.042 * S, -(hipSlice.rz + 0.018 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.30 * S, 0.014 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.85, bottomWidthRatio: 1.25,
        curveZ: -0.045 * S, wrapCurvX: 1.1, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('orc_coattail', coattailGeo, matCloth, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, parent: coattailPivot
    });
    coattailGeo.dispose();
    for (const [bIdx, bone] of coattailRig.bones.entries()) {
        registerJoint(bone, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12 - bIdx * 5, 38 + bIdx * 8], z: [-18, 18] }
        });
    }

    // Neck & Head
    const neckGeo = new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('orc_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.eye, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22
        });
        const browPt = evalVinylHeadPoint(L.headH, sgn * 19, 10, 0.008 * S);
        const browGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.2);
        const browMesh = makeMesh(`orc_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkin);
        browMesh.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        browMesh.rotation.set(0.08, sgn * 0.24, -sgn * 0.24);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    // Pointed Orcish Ears (with asymmetric brass cuff ring on right ear)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.010 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 12], z: [-14, 14] }
        });
        const earGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.055 * S, 0.018 * S, -0.022 * S], [sgn * 0.115 * S, 0.048 * S, -0.052 * S]],
            [0.026 * S, 0.020 * S, 0.006 * S], 8, 8, { profile: 'ribbon', aspect: 0.58, normalHint: [0, 0, 1] }
        );
        earPivot.add(makeMesh(`orc_ear_${side}`, earGeo, matSkin));
        earGeo.dispose();
        if (side === 'r') {
            const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12);
            const ringMesh = makeMesh('orc_ear_ring_r', ringGeo, matBrass);
            ringMesh.position.set(-0.068 * S, 0.020 * S, -0.028 * S);
            ringMesh.rotation.set(0.4, 0.2, 0.5);
            earPivot.add(ringMesh);
            ringGeo.dispose();
        }
    }

    const useMask = headgearStyle === 'masked_cowl';
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matBone }, {
        headH: L.headH,
        noseStyle: useMask ? 'none' : 'feral_snout',
        mouthStyle: useMask ? 'none' : 'tusked_jaw'
    });

    if (useMask) {
        const maskPt = evalVinylHeadPoint(L.headH, 0, -24, 0.010 * S);
        const maskGeo = makeCurvedPatch(0.24 * S, 0.135 * S, 0.016 * S, 4.2 / S, 1.4 / S, { segX: 12, segY: 8, oval: 0.45 });
        const maskMesh = markNamedPart(makeMesh('orc_stealth_mask', maskGeo, matCloth));
        maskMesh.position.set(maskPt[0], maskPt[1] + L.headH * 0.46, maskPt[2] - 0.012 * S);
        maskMesh.rotation.x = 0.12;
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();
        const studGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 8);
        const studMesh = makeMesh('orc_mask_stud', studGeo, matBrass);
        studMesh.rotation.x = Math.PI * 0.5;
        studMesh.position.set(0, 0.022 * S, 0.010 * S);
        maskMesh.add(studMesh);
        studGeo.dispose();
    }

    if (headgearStyle === 'mohawk_bare') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', expand: 1.09, browPeak: 0.036 * S, browOverhang: 0.028 * S,
            tailLength: 0.16 * S, foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('orc_assassin_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    }

    // Skinned Scarf (mounted after outer garments)
    buildHumanoidScarf(torsoSpec, trunk, matCloth, { scale: S, side: 'l', tasselMat: matBrass });

    // Arms, Bracers, Mitten Hands & Asymmetric/Tiered Spiked Pauldrons
    const armLimitScale = Math.max(1.15, roleProfile.limitsScale || 1.15);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.02, yEndFrac: 0.56, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.008 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_${side}`, sleeveGeo, matCloth));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const guardPlateGeo = makeRoundedBox(0.024 * S, 0.115 * S, 0.050 * S, 0.006 * S, 2, 2.4);
        const guardPlate = makeMesh(`bracer_guard_${side}`, guardPlateGeo, matIron);
        guardPlate.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.50, 0);
        arm.lowerAttachFrame.add(guardPlate);
        guardPlateGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const hasArticulatedPauldron = (pauldronsTier === 2 && side === 'l') || pauldronsTier >= 3;
        if (hasArticulatedPauldron) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 44] } : { z: [-44, 10] }
                }
            );
            const pOffset = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, [0, 0, -sgn * 0.36], [sgn * 0.044 * S, 0.022 * S, 0]);
            const pW = 0.13 * S * (0.88 + pauldronsTier * 0.09);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.x = -Math.PI * 0.5;
            pOffset.add(pMesh);
            pGeo.dispose();

            for (const [spIdx, zOff] of [-0.026 * S, 0.026 * S].entries()) {
                const spGeo = makeTaperedTube(
                    [[0, 0, 0], [sgn * 0.018 * S, 0.036 * S, zOff * 0.35], [sgn * 0.044 * S, 0.068 * S, zOff * 0.5]],
                    [0.012 * S, 0.008 * S, 0.002 * S], 6, 7
                );
                const spMesh = makeMesh(`pauldron_spike_${side}_${spIdx + 1}`, spGeo, matBone);
                spMesh.position.set(sgn * 0.010 * S, 0.010 * S, zOff);
                pOffset.add(spMesh);
                spGeo.dispose();
            }
        } else {
            const capGeo = makeCurvedPatch(0.095 * S, 0.10 * S, 0.016 * S, 3.0 / S, 1.8 / S, { oval: 0.78 });
            const capMesh = makeMesh(`shoulder_pad_${side}`, capGeo, matLeather);
            capMesh.position.set(sgn * 0.012 * S, 0.018 * S, 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.32);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        }
    }

    // Legs, Knee Pads, Asymmetric Right Thigh Sheath & Assassin Boots
    const legRefs = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        legRefs[side] = leg;
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-40 * armLimitScale), Math.round(40 * armLimitScale)], z: [-28, 28] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeCurvedPatch(0.088 * S, 0.086 * S, 0.018 * S, 3.2 / S, 2.2 / S, { oval: 0.75 });
        const kneeMesh = makeMesh(`knee_pad_${side}`, kneeGeo, matIron);
        kneeMesh.position.set(0, -L.upperLegLen + 0.016 * S, 0.056 * S);
        leg.upperAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        if (side === 'r') {
            const thighBandGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.56, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            leg.upperAttachFrame.add(makeMesh('thigh_strap_r', thighBandGeo, matLeather));
            thighBandGeo.dispose();
            const sheathGeo = makeRoundedBox(0.032 * S, 0.125 * S, 0.044 * S, 0.008 * S, 2, 2.3);
            const sheathMesh = markNamedPart(makeMesh('thigh_dagger_sheath_r', sheathGeo, matLeather));
            sheathMesh.position.set(-0.076 * S, -L.upperLegLen * 0.45, 0.006 * S);
            sheathMesh.rotation.z = -0.10;
            leg.upperAttachFrame.add(sheathMesh);
            sheathGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Mandatory Baseline + Assassin Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.54)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [0.06 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), -(L.torsoD * 0.54)], [0, Math.PI, 0.25], {
        accepts: ['ammo_quiver']
    });
    addSocket('thigh_holster_r', legRefs.r.upperBone, [-0.088 * S, -L.upperLegLen * 0.45, 0.01 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_orc_assassin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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