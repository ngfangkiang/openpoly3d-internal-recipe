// Asset: catfolk_shaman | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi feline tribal shaman with articulated cat ears, skinned tail, spirit totem rack & 6-channel facial morphs.

export const meta = {
    id: 'catfolk_shaman',
    name: 'Catfolk Shaman',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'spirit_caster'],
    sceneTags: ['character', 'catfolk', 'shaman', 'beastkin', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spirit_savanna', options: ['spirit_savanna', 'jade_mystic', 'lunar_eclipse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'feathered_crown', options: ['feathered_crown', 'bone_mask_crest', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spirit Savanna', values: { colorway: 'spirit_savanna', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'feathered_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Mystic', values: { colorway: 'spirit_savanna', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Totemist', values: { colorway: 'jade_mystic', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'bone_mask_crest', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Lunar Eclipse', values: { colorway: 'lunar_eclipse', accentColor: '#00E5FF', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'bone_mask_crest', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Seer', values: { colorway: 'jade_mystic', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'feathered_crown', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['shaman_spirit_staff', 'tribal_totem_brazier', 'spirit_owl_familiar', 'savanna_ritual_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeCurvedPatch, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeFeatherGeo,
        makeBonePivot, mountPivotAtLocal, attachCenteredSpinMesh,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spirit_savanna', 'jade_mystic', 'lunar_eclipse'], 'spirit_savanna');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['feathered_crown', 'bone_mask_crest', 'none'], 'feathered_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        spirit_savanna: {
            fur: '#D89A5B', cream: '#F6E2C4', robe: '#9E3B33', leather: '#5A3A22',
            wood: '#6E4726', bone: '#ECE1CA', metal: '#D4A24C', hair: '#3B2820',
            feather: '#E07A3B', gem: '#00E5FF', blush: '#FF8A80'
        },
        jade_mystic: {
            fur: '#B87B56', cream: '#F3E5D0', robe: '#2E7D5B', leather: '#4A3525',
            wood: '#5E4028', bone: '#E8DFCE', metal: '#E0B04B', hair: '#2B303C',
            feather: '#48A878', gem: '#3FB950', blush: '#F48A7E'
        },
        lunar_eclipse: {
            fur: '#586070', cream: '#CBD3DF', robe: '#3B2E5A', leather: '#232732',
            wood: '#3E3648', bone: '#E2E6F0', metal: '#B8C4D0', hair: '#202430',
            feather: '#7E57C2', gem: '#FF3B6B', blush: '#D48A9E'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.spirit_savanna;
    const gemHex = resolveHex(accentColor, pal.gem);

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
        tailLen: 0.56 * S
    });

    const matFur = makeMat('mat_cat_fur', 'organic_skin', { color: pal.fur, roughness: 0.46, metalness: 0.02 });
    const matCream = makeMat('mat_cat_cream', 'organic_skin', { color: pal.cream, roughness: 0.48, metalness: 0.02 });
    const matRobe = makeMat('mat_shaman_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_shaman_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_totem_wood', 'wood_natural', { color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matBone = makeMat('mat_carved_bone', 'stone_mineral', { color: pal.bone, roughness: 0.62, metalness: 0.03, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_shaman_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_cat_hair', 'primary_surface', { color: pal.hair, roughness: 0.44, metalness: 0.04, aoBottom: 0.72 });
    const matFeather = makeMat('mat_shaman_feather', 'cloth_accent', { color: pal.feather, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold' });
    const matBlush = makeMat('mat_cat_blush', 'organic_skin', { color: pal.blush, roughness: 0.52, metalness: 0.01 });
    const matGem = makeMat('mat_spirit_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDisc = makeCanvasDecal('mat_totem_rune_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2820';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy - w * 0.26);
        ctx.lineTo(cx + w * 0.20, cy + w * 0.14);
        ctx.lineTo(cx - w * 0.20, cy + w * 0.14);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx.fillStyle = gemHex;
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.12,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.15,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spirit_savanna;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cat_fur) matByName.mat_cat_fur.color.set(p.fur);
        if (matByName.mat_cat_cream) matByName.mat_cat_cream.color.set(p.cream);
        if (matByName.mat_shaman_robe) matByName.mat_shaman_robe.color.set(p.robe);
        if (matByName.mat_shaman_leather) matByName.mat_shaman_leather.color.set(p.leather);
        if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
        if (matByName.mat_carved_bone) matByName.mat_carved_bone.color.set(p.bone);
        if (matByName.mat_shaman_metal) matByName.mat_shaman_metal.color.set(p.metal);
        if (matByName.mat_cat_hair) matByName.mat_cat_hair.color.set(p.hair);
        if (matByName.mat_shaman_feather) matByName.mat_shaman_feather.color.set(p.feather);
        if (matByName.mat_cat_blush) matByName.mat_cat_blush.color.set(p.blush);
        if (matByName.mat_spirit_gem) {
            matByName.mat_spirit_gem.color.set(g);
            setDayEmissive(matByName.mat_spirit_gem, g, 0.28);
            setNightEmissive(matByName.mat_spirit_gem, g, 1.45);
        }
        if (matByName.mat_totem_rune_decal) {
            setDayEmissive(matByName.mat_totem_rune_decal, g, 0.15);
            setNightEmissive(matByName.mat_totem_rune_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Torso, Pelvis & Layered Shaman Garments
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matFur));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_robe', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.062 * S, 0.020 * S, 0.010 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_totem_buckle', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
    const buckleGem = makeMesh('belt_spirit_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    buckleGem.scale.set(0.9, 1.15, 0.55);
    trunk.torsoPivot.add(buckleGem);

    // Ceremonial Front Tabard & Rear Coattail
    const frontTabardGeo = makeSubdividedSheet(0.135 * S, 0.25 * S, 0.012 * S, {
        segX: 4, segY: 5, topWidthRatio: 0.85, bottomWidthRatio: 1.12, curveZ: 0.022 * S, wrapCurvX: 1.1, centered: false
    });
    const frontTabard = makeMesh('shaman_front_tabard', frontTabardGeo, matRobe);
    frontTabard.position.set(0, 0.05 * S, hipSlice.rz + 0.024 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.138 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const tabardTrim = makeMesh('tabard_hem_trim', tabardTrimGeo, matMetal);
    tabardTrim.position.set(0, -0.185 * S, hipSlice.rz + 0.044 * S);
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    // Asymmetric Hero Accent 1: Diagonal Spirit Bandolier & Potion Vials
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.012 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shaman_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const vialGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.017 * S, 0.012 * S], [0.016 * S, 0.038 * S],
        [0.008 * S, 0.048 * S], [0.009 * S, 0.058 * S], [0, 0.060 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const tV = 0.34 + i * 0.24;
        const vY = L.torsoH * (0.72 - tV * 0.46);
        const vAng = 0.42 - tV * 0.85;
        const vPos = torsoSpec.evalOuterSurfaceAt(vY, vAng, 0.018 * S);
        const vial = makeMesh(`bandolier_vial_${i + 1}`, vialGeo, i === 0 ? matGem : matBone);
        vial.position.set(vPos[0], vPos[1] - 0.025 * S, vPos[2]);
        vial.rotation.set(0.12, 0, -0.35 + i * 0.14);
        trunk.torsoPivot.add(vial);
    }
    vialGeo.dispose();

    // Asymmetric Hero Accent 2: Left Hip Medicine Pouch & Bone Fetish
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.46, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.052 * S, 0.018 * S, 2, 2.3, 0.90);
    const hipPouch = markNamedPart(makeMesh('hip_medicine_pouch', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0] + 0.015 * S, -0.01 * S, pouchPos[2] + 0.02 * S);
    hipPouch.rotation.set(0.08, 0.15, -0.14);
    trunk.hipsPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBone);
    pouchClasp.position.set(pouchPos[0] + 0.044 * S, -0.005 * S, pouchPos[2] + 0.026 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Sculpted Bone & Bead Shaman Necklace around Neck Column
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    const rCollar = 0.082 * S;
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const drop = Math.cos(a) > 0 ? Math.cos(a) * 0.026 * S : 0;
        collarPts.push([Math.sin(a) * rCollar, trunk.toUpperTorsoY(L.torsoH - 0.022 * S) - drop, Math.cos(a) * (rCollar * 0.96)]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.012 * S, 18, 8, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('shaman_collar_cord', collarGeo, matLeather));
    collarGeo.dispose();

    const fangGeo = makeLatheProfile([[0, 0], [0.009 * S, 0.004 * S], [0.007 * S, 0.026 * S], [0, 0.044 * S]], 8);
    for (let i = -2; i <= 2; i++) {
        const a = i * 0.34;
        const beadY = trunk.toUpperTorsoY(L.torsoH - 0.044 * S) - Math.cos(a) * 0.012 * S;
        const fang = makeMesh(`collar_fang_${i + 3}`, fangGeo, i === 0 ? matGem : matBone);
        fang.position.set(Math.sin(a) * (rCollar + 0.004 * S), beadY, Math.cos(a) * (rCollar + 0.006 * S));
        fang.rotation.set(Math.PI + 0.25, a, 0);
        trunk.upperTorsoHost.add(fang);
    }
    fangGeo.dispose();

    // Back-View Focal Anchor: Carved Wooden Spirit Totem Halo & Rotating Core Crystal
    const backAnchorY = trunk.toUpperTorsoY(L.torsoH * 0.72);
    const backAnchorZ = -(L.torsoD * 0.5 + 0.028 * S);
    const totemRackGroup = makeGroup('back_totem_rack');
    totemRackGroup.position.set(0, backAnchorY, backAnchorZ);
    trunk.upperTorsoHost.add(totemRackGroup);

    const totemSpineGeo = makeRoundedBox(0.056 * S, 0.24 * S, 0.042 * S, 0.012 * S, 2, 2.3);
    const totemSpine = markNamedPart(makeMesh('back_totem_spine', totemSpineGeo, matWood));
    totemSpine.position.set(0, -0.02 * S, 0.008 * S);
    totemRackGroup.add(totemSpine);
    totemSpineGeo.dispose();

    const haloPts = [];
    const rHalo = 0.145 * S;
    for (let i = 0; i <= 14; i++) {
        const a = -Math.PI * 0.78 + (i / 14) * Math.PI * 1.56;
        haloPts.push([Math.sin(a) * rHalo, 0.14 * S + Math.cos(a) * rHalo, -0.032 * S]);
    }
    const haloGeo = makeTaperedTube(haloPts, [0.011 * S, 0.016 * S, 0.018 * S, 0.016 * S, 0.011 * S], 18, 8);
    totemRackGroup.add(markNamedPart(makeMesh('back_totem_arch', haloGeo, matWood)));
    haloGeo.dispose();

    const runeMedallionGeo = new THREE.CylinderGeometry(0.056 * S, 0.056 * S, 0.018 * S, 16);
    runeMedallionGeo.rotateX(Math.PI * 0.5);
    const runeMedallion = makeMesh('back_rune_medallion', runeMedallionGeo, matMetal);
    runeMedallion.position.set(0, -0.04 * S, -0.022 * S);
    totemRackGroup.add(runeMedallion);
    mountSurfaceDecal('back_rune_decal', runeMedallion, matRuneDisc, [0.095 * S, 0.095 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, backAnchorY + 0.14 * S, backAnchorZ - 0.032 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)), 0.14);
    const coreMesh = markNamedPart(makeMesh('spirit_core_crystal', coreGeo, matGem, false));
    coreMesh.scale.set(0.75, 1.35, 0.75);
    attachCenteredSpinMesh(corePivot, coreMesh, 'y');

    // Back Totem Hanging Feathers
    const backFeatherGeo = makeFeatherGeo(0.14 * S, 0.038 * S, 0.008 * S, { droop: 0.015 * S, style: 'avian_organic' });
    for (const sgn of [-1, 1]) {
        const bf = makeMesh(`totem_feather_${sgn > 0 ? 'l' : 'r'}`, backFeatherGeo, matFeather);
        bf.position.set(sgn * 0.125 * S, 0.04 * S, -0.034 * S);
        bf.rotation.set(Math.PI * 0.52, 0, sgn * 0.24);
        totemRackGroup.add(bf);
    }
    backFeatherGeo.dispose();

    // Head, Feline Face, Articulated Cat Ears, Whiskers, Hair & Headdress
    const headMesh = markNamedPart(makeMesh('cat_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Cream Feline Muzzle & Forehead Blaze
    const muzzleGeo = makeRoundedBox(0.125 * S, 0.072 * S, 0.068 * S, 0.028 * S, 2, 2.5);
    const muzzleMesh = makeMesh('cat_muzzle_pad', muzzleGeo, matCream);
    const muzPt = evalVinylHeadPoint(L.headH, 0, -22, -0.010 * S);
    muzzleMesh.position.set(muzPt[0], L.headH * 0.46 + muzPt[1], muzPt[2]);
    trunk.headPivot.add(muzzleMesh);
    muzzleGeo.dispose();

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
        blushGeo.scale(1.3, 0.65, 0.35);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S });

        // Whiskers (2 sculpted pairs per cheek)
        for (let wIdx = 0; wIdx < 2; wIdx++) {
            const wBase = evalVinylHeadPoint(L.headH, sgn * 34, -18 - wIdx * 7, -0.004 * S);
            const wPts = [
                [wBase[0], L.headH * 0.46 + wBase[1], wBase[2]],
                [wBase[0] + sgn * 0.048 * S, L.headH * 0.46 + wBase[1] - 0.006 * S * wIdx, wBase[2] + 0.008 * S],
                [wBase[0] + sgn * 0.088 * S, L.headH * 0.46 + wBase[1] - 0.016 * S - 0.008 * S * wIdx, wBase[2] - 0.008 * S]
            ];
            const wGeo = makeTaperedTube(wPts, [0.0045 * S, 0.0032 * S, 0.0016 * S], 6, 6);
            trunk.headPivot.add(makeMesh(`whisker_${tag}_${wIdx + 1}`, wGeo, matCream, false));
            wGeo.dispose();
        }
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matBlush, lip: matHair }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'cat_omega'
    });

    // Articulated Cat Ears (ear_l_pivot / ear_r_pivot)
    const outerEarGeo = makeTaperedTube(
        [[0, -0.015 * S, 0], [0, 0.055 * S, 0.004 * S], [0, 0.135 * S, -0.006 * S]],
        [0.054 * S, 0.042 * S, 0.008 * S], 8, 8, { profile: 'blade_lock', aspect: 0.56, widthHint: [1, 0, 0] }
    );
    const innerEarGeo = makeTaperedTube(
        [[0, 0.005 * S, 0.016 * S], [0, 0.052 * S, 0.018 * S], [0, 0.105 * S, 0.006 * S]],
        [0.032 * S, 0.024 * S, 0.005 * S], 6, 6, { profile: 'blade_lock', aspect: 0.42, widthHint: [1, 0, 0] }
    );
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earBase = evalVinylHeadPoint(L.headH, sgn * 50, 52, -0.016 * S);
        const earPivot = mountPivotAtLocal(`ear_${tag}_pivot`, trunk.headPivot, [earBase[0], L.headH * 0.46 + earBase[1], earBase[2]], {
            role: 'ear_emote', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: sgn > 0 ? [-28, 18] : [-18, 28] }
        });
        const earGroup = makeGroup(`ear_${tag}_sculpt`);
        earGroup.rotation.set(0.14, sgn * 0.24, -sgn * 0.44);
        earPivot.add(earGroup);
        earGroup.add(markNamedPart(makeMesh(`cat_ear_outer_${tag}`, outerEarGeo, matFur)));
        earGroup.add(makeMesh(`cat_ear_inner_${tag}`, innerEarGeo, matCream));

        // Asymmetric brass ear-cuffs on left ear
        if (sgn > 0) {
            const cuffGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
            for (let cIdx = 0; cIdx < 2; cIdx++) {
                const earCuff = makeMesh(`ear_ring_l_${cIdx + 1}`, cuffGeo, matMetal);
                earCuff.position.set(0.028 * S - cIdx * 0.006 * S, 0.042 * S + cIdx * 0.024 * S, 0.004 * S);
                earCuff.rotation.set(0, Math.PI * 0.4, 0.2);
                earGroup.add(earCuff);
            }
            cuffGeo.dispose();
        }
    }
    outerEarGeo.dispose();
    innerEarGeo.dispose();

    // Braided Shaman Topknot Hair
    const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { hasTail: true, claspMat: matMetal, showCap: true });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Structure Knob: Headgear Style ('feathered_crown' | 'bone_mask_crest' | 'none')
    if (headgearStyle === 'feathered_crown') {
        const crownPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 34, 0.010 * S);
            crownPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const crownBandGeo = makeTaperedTube(crownPts, 0.014 * S, 20, 8, { closed: true, profile: 'strap', aspect: 0.55 });
        trunk.headPivot.add(markNamedPart(makeMesh('shaman_brow_band', crownBandGeo, matLeather)));
        crownBandGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 36, 0.016 * S);
        const browDiscGeo = makeRoundedBox(0.052 * S, 0.052 * S, 0.018 * S, 0.012 * S, 2, 2.5);
        const browDisc = makeMesh('crown_brow_emblem', browDiscGeo, matMetal);
        browDisc.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        browDisc.rotation.set(-0.28, 0, Math.PI * 0.25);
        trunk.headPivot.add(browDisc);
        browDiscGeo.dispose();

        const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        const browGem = makeMesh('crown_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browPt[0], L.headH * 0.46 + browPt[1] + 0.004 * S, browPt[2] + 0.012 * S);
        trunk.headPivot.add(browGem);

        const plumeGeo = makeFeatherGeo(0.18 * S, 0.044 * S, 0.008 * S, { droop: 0.022 * S, style: 'plume_phoenix', side: 'r' });
        for (let f = 0; f < 3; f++) {
            const fPt = evalVinylHeadPoint(L.headH, -36 - f * 10, 38 + f * 4, 0.008 * S);
            const plume = makeMesh(`crown_plume_${f + 1}`, plumeGeo, f === 1 ? matBone : matFeather);
            plume.position.set(fPt[0], L.headH * 0.46 + fPt[1], fPt[2]);
            plume.rotation.set(-1.15 - f * 0.14, -0.45 - f * 0.15, 0.32 + f * 0.18);
            trunk.headPivot.add(plume);
        }
        plumeGeo.dispose();
    } else if (headgearStyle === 'bone_mask_crest') {
        const maskPt = evalVinylHeadPoint(L.headH, 0, 44, 0.016 * S);
        const maskGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.18 * S, 0.11 * S, 0.022 * S, 3.6 / (0.18 * S), 1.6 / (0.11 * S), { oval: 0.65 }), 0.10);
        const maskMesh = markNamedPart(makeMesh('shaman_bone_crest', maskGeo, matBone));
        maskMesh.position.set(maskPt[0], L.headH * 0.46 + maskPt[1], maskPt[2]);
        maskMesh.rotation.set(-0.42, 0, 0);
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();

        const crestGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        const crestGem = makeMesh('bone_crest_gem', crestGemGeo, matGem, false);
        crestGem.position.set(maskPt[0], L.headH * 0.46 + maskPt[1] + 0.008 * S, maskPt[2] + 0.020 * S);
        trunk.headPivot.add(crestGem);

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 28, 48, 0.012 * S);
            const hornPts = [
                [hBase[0], L.headH * 0.46 + hBase[1], hBase[2]],
                [hBase[0] + sgn * 0.062 * S, L.headH * 0.46 + hBase[1] + 0.068 * S, hBase[2] + 0.018 * S],
                [hBase[0] + sgn * 0.088 * S, L.headH * 0.46 + hBase[1] + 0.145 * S, hBase[2] - 0.022 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.022 * S, 0.015 * S, 0.005 * S], 10, 8);
            trunk.headPivot.add(makeMesh(`crest_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone));
            hornGeo.dispose();
        }
    }

    // Skinned Feline Tail (tail_pivot -> tail_1..3_bone)
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -(hipSlice.rz + 0.01 * S)], {
        role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 35], y: [-45, 45], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.03 * S],
        [0, -0.04 * S, -0.14 * S],
        [0.03 * S, -0.02 * S, -0.32 * S],
        [0.07 * S, 0.10 * S, -0.44 * S],
        [0.05 * S, 0.22 * S, -0.48 * S]
    ];
    const tailRig = makeSkinnedTube('cat_tail', tailPts, [0.036 * S, 0.034 * S, 0.030 * S, 0.028 * S, 0.022 * S], matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 16, radialSeg: 10
    });
    for (const tb of tailRig.bones) {
        registerJoint(tb, { role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] } });
    }
    const tailBandGeo = new THREE.TorusGeometry(0.030 * S, 0.007 * S, 6, 12);
    const tailBand = makeMesh('tail_brass_band', tailBandGeo, matMetal);
    tailBand.position.set(0, 0.01 * S, -0.02 * S);
    tailRig.bones[1].add(tailBand);
    tailBandGeo.dispose();

    const tailTipGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    tailTipGeo.scale(0.95, 1.25, 0.95);
    const tailTip = makeMesh('tail_cream_tuft', tailTipGeo, matCream);
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    // Arms, Bracers, Mitten Hands & Tiered Totem Pauldrons
    const armLimitScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFur, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperWrapGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.25, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`arm_wrap_${side}`, upperWrapGeo, matRobe));
        upperWrapGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const bangleGeo = new THREE.TorusGeometry(0.052 * S, 0.008 * S, 6, 14);
        bangleGeo.rotateX(Math.PI * 0.5);
        const bangle = makeMesh(`wrist_bangle_${side}`, bangleGeo, matMetal);
        bangle.position.set(0, -L.lowerArmLen * 0.76, 0);
        arm.lowerAttachFrame.add(bangle);
        bangleGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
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
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.10);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
            const pRivet = makeMesh(`pauldron_stud_${side}`, rivetGeo, matMetal);
            pRivet.position.set(sgn * (pW * 0.38), 0.044 * S, 0.028 * S);
            pPivot.add(pRivet);
            rivetGeo.dispose();

            if (pauldronsTier >= 3) {
                const prongGeo = makeTaperedTube(
                    [[sgn * 0.045 * S, 0.032 * S, -0.012 * S], [sgn * 0.088 * S, 0.085 * S, -0.020 * S], [sgn * 0.102 * S, 0.145 * S, -0.026 * S]],
                    [0.018 * S, 0.013 * S, 0.005 * S], 8, 6
                );
                pPivot.add(makeMesh(`pauldron_totem_horn_${side}`, prongGeo, matWood));
                prongGeo.dispose();
            }
        }
    }

    // Legs, Shin Wraps & Tribal Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFur, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const legUpperSpec = { ...leg.jointSpecs.upper };
        if (legUpperSpec.limitsDeg && legUpperSpec.limitsDeg.x) {
            legUpperSpec.limitsDeg = {
                ...legUpperSpec.limitsDeg,
                x: [Math.round(legUpperSpec.limitsDeg.x[0] * armLimitScale), Math.round(legUpperSpec.limitsDeg.x[1] * armLimitScale)]
            };
        }
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.65, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, shinWrapGeo, matRobe));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matWood, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasBuckle: true });
    }

    // Mandatory Sockets + Role Semantic Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.04 * S, 0.02 * S, pouchPos[2] + 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.95, trunk.toUpperTorsoY(L.shoulderLocalY + 0.11 * S), -0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    // Analytical Physics Colliders
    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(trunk.headPivot, { name: 'col_char_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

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