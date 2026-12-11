// Asset: obsidian_battlemage | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi obsidian battlemage with conformed lamellar armor, deep mage hood/circlet,
// skinned waist coattails, and an orbiting articulated floating spellbook with arcane crystal core.

export const meta = {
    id: 'obsidian_battlemage',
    name: 'Obsidian Battlemage with Floating Spellbook',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'floating_familiar_tome'],
    sceneTags: ['character', 'mage', 'battlemage', 'obsidian', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_amethyst', options: ['obsidian_amethyst', 'ashen_ember', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mage_hood', options: ['mage_hood', 'rune_circlet', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Amethyst', values: { colorway: 'obsidian_amethyst', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Caster', values: { colorway: 'obsidian_amethyst', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archmage Warlord', values: { colorway: 'ashen_ember', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'mage_hood', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Abyssal Eclipse', values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'rune_circlet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowned Spellblade', values: { colorway: 'ashen_ember', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'rune_circlet', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_rune_staff', 'arcane_crystal_grimoire', 'runic_teleport_circle', 'obsidian_mage_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch,
        makeSubdividedSheet, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        makeCanvasDecal, mountSurfaceDecal, makeVfxAlphaGradient, makeShockwaveRingGeo,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_amethyst', 'ashen_ember', 'abyssal_teal'], 'obsidian_amethyst');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mage_hood', 'rune_circlet', 'none'], 'mage_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_amethyst: {
            obsidian: '#252834', robe: '#3E2B54', leather: '#43322A', brass: '#D4A24C',
            skin: '#F3C7AA', hair: '#2A2534', parchment: '#EDE0C4', arcane: '#B84DFF', blush: '#FF8A80'
        },
        ashen_ember: {
            obsidian: '#2B2628', robe: '#5B2730', leather: '#4A3327', brass: '#E2AC4F',
            skin: '#F0C0A0', hair: '#362724', parchment: '#F0DEC0', arcane: '#FF6A2B', blush: '#FF8A80'
        },
        abyssal_teal: {
            obsidian: '#1F2A36', robe: '#1E4C5E', leather: '#2C3842', brass: '#C0CDD9',
            skin: '#ECC4AC', hair: '#23303C', parchment: '#E6E4D5', arcane: '#00E5FF', blush: '#F48C8C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_amethyst;
    const arcaneHex = resolveHex(accentColor, pal.arcane);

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
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        bookW: 0.16 * S,
        bookH: 0.21 * S,
        bookThick: 0.022 * S,
        bookHoverX: -(0.195 * buildWidth + 0.25) * S,
        bookHoverY: 0.39 * S,
        bookHoverZ: 0.16 * S
    });

    const matSkin = makeMat('mat_mage_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_mage_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0 });
    const matObsidian = makeMat('mat_mage_obsidian', 'primary_surface', {
        color: pal.obsidian, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.86, hdrClearcoat: 0.45,
        aoMode: 'cool', aoBottom: 0.70, microKind: 'stone'
    });
    const matRobe = makeMat('mat_mage_robe', 'cloth_accent', {
        color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRobeCoat = makeMat('mat_mage_coattail', 'cloth_accent', {
        color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matLeather = makeMat('mat_mage_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_mage_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30
    });
    const matHair = makeMat('mat_mage_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matParchment = makeMat('mat_mage_parchment', 'wood_natural', {
        color: pal.parchment, roughness: 0.88, metalness: 0.0
    });
    const matArcane = makeMat('mat_mage_arcane', 'emissive_core', {
        color: arcaneHex, roughness: 0.12, metalness: 0.14,
        emissive: arcaneHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: arcaneHex, dayEmissiveIntensity: 0.35,
        nightEmissive: arcaneHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matArcane, { pulseHz: 1.1, pulseAmpRange: [0.85, 1.25] });

    const runeRingTex = makeVfxAlphaGradient('rune_ring', {
        size: 128, steps: 4, colorRamp: ['#FFFFFF', arcaneHex, arcaneHex, '#252834']
    });
    const matRuneHalo = makeMat('mat_mage_rune_halo', 'emissive_core', {
        color: arcaneHex, map: runeRingTex, alphaTest: 0.35, transparent: false, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.05,
        emissive: arcaneHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: arcaneHex, dayEmissiveIntensity: 0.40,
        nightEmissive: arcaneHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matRuneHalo, { scrollUV: [0.18, 0], pulseHz: 0.9, pulseAmpRange: [0.88, 1.22] });

    const decalChestRune = makeCanvasDecal('decal_chest_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.42;
        ctx.fillStyle = '#1B1E28';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = arcaneHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rOut * 0.64;
            const py = cy + Math.sin(a) * rOut * 0.64;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = arcaneHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.35,
        dayEmissive: arcaneHex, dayEmissiveIntensity: 0.25,
        nightEmissive: arcaneHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    const decalSpellPage = makeCanvasDecal('decal_spellbook_pages', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.44;
        ctx.strokeStyle = '#5A4430';
        ctx.lineWidth = w * 0.025;
        ctx.strokeRect(w * 0.1, h * 0.08, w * 0.8, h * 0.84);
        ctx.strokeStyle = arcaneHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            ctx.moveTo(cx + Math.cos(a) * w * 0.24, cy + Math.sin(a) * w * 0.24);
            ctx.lineTo(cx + Math.cos(a + Math.PI * 0.5) * w * 0.24, cy + Math.sin(a + Math.PI * 0.5) * w * 0.24);
        }
        ctx.stroke();
        ctx.fillStyle = '#5A4430';
        for (let row = 0; row < 3; row++) {
            ctx.fillRect(w * 0.18, h * (0.72 + row * 0.055), w * (0.64 - (row % 2) * 0.14), h * 0.02);
        }
    }, {
        size: 256, roughness: 0.82, metalness: 0.0,
        dayEmissive: arcaneHex, dayEmissiveIntensity: 0.18,
        nightEmissive: arcaneHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_amethyst;
        const g = rHex(applied.accentColor, p.arcane);
        if (matByName.mat_mage_obsidian) matByName.mat_mage_obsidian.color.set(p.obsidian);
        if (matByName.mat_mage_robe) matByName.mat_mage_robe.color.set(p.robe);
        if (matByName.mat_mage_coattail) matByName.mat_mage_coattail.color.set(p.robe);
        if (matByName.mat_mage_leather) matByName.mat_mage_leather.color.set(p.leather);
        if (matByName.mat_mage_brass) matByName.mat_mage_brass.color.set(p.brass);
        if (matByName.mat_mage_hair) matByName.mat_mage_hair.color.set(p.hair);
        if (matByName.mat_mage_parchment) matByName.mat_mage_parchment.color.set(p.parchment);
        if (matByName.mat_mage_arcane) {
            matByName.mat_mage_arcane.color.set(g);
            setDayEmissive(matByName.mat_mage_arcane, g, 0.35);
            setNightEmissive(matByName.mat_mage_arcane, g, 1.55);
        }
        if (matByName.mat_mage_rune_halo) {
            matByName.mat_mage_rune_halo.color.set(g);
            setDayEmissive(matByName.mat_mage_rune_halo, g, 0.40);
            setNightEmissive(matByName.mat_mage_rune_halo, g, 1.45);
        }
        if (matByName.decal_chest_sigil) {
            setDayEmissive(matByName.decal_chest_sigil, g, 0.25);
            setNightEmissive(matByName.decal_chest_sigil, g, 1.2);
        }
        if (matByName.decal_spellbook_pages) {
            setDayEmissive(matByName.decal_spellbook_pages, g, 0.18);
            setNightEmissive(matByName.decal_spellbook_pages, g, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.93, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('battlemage_robe', robeGeo, matRobe)));
    robeGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('obsidian_cuirass', cuirassGeo, matObsidian));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const chestMedallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const medallionGeo = new THREE.CylinderGeometry(0.046 * S, 0.050 * S, 0.018 * S, 16);
    medallionGeo.rotateX(Math.PI * 0.5);
    const chestMedallion = makeMesh('chest_rune_medallion', medallionGeo, matBrass);
    chestMedallion.position.set(chestMedallionPos[0], trunk.toUpperTorsoY(chestMedallionPos[1]), chestMedallionPos[2]);
    trunk.upperTorsoHost.add(chestMedallion);
    mountSurfaceDecal('chest_sigil_decal', chestMedallion, decalChestRune, [0.078 * S, 0.078 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backCrestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.008 * S);
    const backCrestGeo = makeRoundedBox(0.11 * S, 0.16 * S, 0.036 * S, 0.012 * S, 2, 2.5, 1.15);
    const backCrest = markNamedPart(makeMesh('dorsal_obsidian_crest', backCrestGeo, matObsidian));
    backCrest.position.set(backCrestPos[0], trunk.toUpperTorsoY(backCrestPos[1]), backCrestPos[2] - 0.008 * S);
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    const backGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)), 0.16);
    const backGem = makeMesh('dorsal_arcane_core', backGemGeo, matArcane, false);
    backGem.scale.set(0.75, 1.35, 0.65);
    backGem.position.set(backCrestPos[0], trunk.toUpperTorsoY(backCrestPos[1]), backCrestPos[2] - 0.028 * S);
    trunk.upperTorsoHost.add(backGem);

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(makeMesh('arcane_waist_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.005 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.034 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matArcane, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.52, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.038 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('arcane_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.46, 0.024 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.086 * S, 0.054 * S, 0.014 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('mana_hip_pouch_l', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.y = 0.25;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const vialGeo = new THREE.CylinderGeometry(0.013 * S, 0.014 * S, 0.052 * S, 8);
    const manaVial = makeMesh('mana_vial_glow', vialGeo, matArcane, false);
    manaVial.position.set(pouchPos[0] + 0.014 * S, pouchPos[1] + 0.032 * S, pouchPos[2] + 0.024 * S);
    trunk.torsoPivot.add(manaVial);

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 36], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.48 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.85, bottomWidthRatio: 1.28,
        curveZ: -0.055 * S, wrapCurvX: 1.35, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('battlemage_coattail', coattailGeo, matRobeCoat, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();

    const collarPts = [
        [0.068 * S, 0],
        [0.082 * S, 0.012 * S],
        [0.094 * S, 0.054 * S],
        [0.084 * S, 0.062 * S],
        [0.068 * S, 0.048 * S],
        [0.064 * S, 0.004 * S]
    ];
    const collarGeo = makeLatheProfile(collarPts, 18);
    const neckCollar = makeMesh('obsidian_neck_collar', collarGeo, matObsidian);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: arcaneHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.022 * S, 10, 8), matBlush, false);
        blushMesh.scale.set(1.3, 0.65, 0.35);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle, accentColor: arcaneHex
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'none',
        underHelmet: headgearStyle === 'mage_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'mage_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.022 * S, browOverhang: 0.026 * S,
            tailLength: 0.14 * S, neckDrapeDrop: 0.05 * S
        });
        const hoodMesh = markNamedPart(makeMesh('battlemage_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 52, 0.044 * S);
        const hoodBrooch = makeMesh('hood_brow_sigil', makeRoundedBox(0.052 * S, 0.036 * S, 0.022 * S, 0.008 * S, 2, 2.5), matBrass);
        hoodBrooch.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(hoodBrooch);

        const hoodGem = makeMesh('hood_brow_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.14), matArcane, false);
        hoodGem.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2] + 0.012 * S);
        trunk.headPivot.add(hoodGem);
    } else if (headgearStyle === 'rune_circlet') {
        const bandPts = [];
        for (let i = 0; i <= 14; i++) {
            const az = -120 + (i / 14) * 240;
            const pt = evalVinylHeadPoint(L.headH, az, 36, 0.022 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, 0.012 * S, 20, 8, { profile: 'd_trim', aspect: 1.4, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('obsidian_rune_circlet', circletGeo, matBrass)));
        circletGeo.dispose();

        const crownFront = evalVinylHeadPoint(L.headH, 0, 44, 0.034 * S);
        const crownSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.095 * S, 6)), 0.14);
        const crownSpike = makeMesh('circlet_obsidian_crest', crownSpikeGeo, matObsidian);
        crownSpike.position.set(crownFront[0], L.headH * 0.46 + crownFront[1] + 0.028 * S, crownFront[2]);
        crownSpike.rotation.x = 0.18;
        trunk.headPivot.add(crownSpike);

        const crownGem = makeMesh('circlet_arcane_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), 0.16), matArcane, false);
        crownGem.position.set(crownFront[0], L.headH * 0.46 + crownFront[1] + 0.008 * S, crownFront[2] + 0.016 * S);
        trunk.headPivot.add(crownGem);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`obsidian_bracer_${side}`, bracerGeo, matObsidian)));
        bracerGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.78, yEndFrac: 0.94, clearance: 0.019 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_brass_trim_${side}`, cuffTrimGeo, matBrass));
        cuffTrimGeo.dispose();

        const wristGem = makeMesh(`wrist_rune_gem_${side}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.14), matArcane, false);
        wristGem.position.set(sgn * 0.058 * S, -L.lowerArmLen * 0.52, 0.012 * S);
        arm.lowerAttachFrame.add(wristGem);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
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
            const pW = 0.13 * S * (0.88 + pauldronsTier * 0.12);
            const pH = 0.14 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.70 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`obsidian_pauldron_${side}`, pGeo, matObsidian));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.84, 0.016 * S, 0.028 * S, 0.005 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_trim_${side}`, pRimGeo, matBrass);
            pRim.position.set(sgn * (pW * 0.40), 0.044 * S, 0);
            pRim.rotation.z = -sgn * 0.32;
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.11 * S, 5)), 0.14);
                const finMesh = makeMesh(`pauldron_obsidian_spire_${side}`, finGeo, matObsidian);
                finMesh.position.set(sgn * (pW * 0.56), 0.082 * S, -0.01 * S);
                finMesh.rotation.z = -sgn * 0.48;
                pPivot.add(finMesh);

                const pGem = makeMesh(`pauldron_arcane_gem_${side}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.15), matArcane, false);
                pGem.position.set(sgn * (pW * 0.42), 0.052 * S, 0.024 * S);
                pPivot.add(pGem);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.44, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`obsidian_greave_${side}`, greaveGeo, matObsidian));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matObsidian, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const spellbookPivot = mountPivotAtLocal('spellbook_pivot', trunk.upperTorsoHost, [
        L.bookHoverX, trunk.toUpperTorsoY(L.bookHoverY), L.bookHoverZ
    ], {
        role: 'familiar_tome', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] },
        idleMotion: { bobAmpMeters: 0.035 * S, bobHz: 0.85, swayAmpDeg: 6, swayHz: 0.55 }
    });
    const bookOffset = makeOffsetGroup(spellbookPivot, 'spellbook_offset', { rot: [-0.28, 0.44, 0.14] });

    const spineGeo = makeRoundedBox(0.034 * S, L.bookThick, L.bookH, 0.008 * S, 2, 2.5);
    const spineMesh = markNamedPart(makeMesh('spellbook_spine', spineGeo, matObsidian));
    spineMesh.userData.allowFloat = true;
    bookOffset.add(spineMesh);
    spineGeo.dispose();

    for (const rz of [-0.06 * S, 0, 0.06 * S]) {
        const ribGeo = makeRoundedBox(0.040 * S, L.bookThick * 1.15, 0.014 * S, 0.004 * S, 2, 2.4);
        const ribMesh = makeMesh(`spellbook_spine_rib_${rz > 0 ? 'f' : rz < 0 ? 'b' : 'm'}`, ribGeo, matBrass);
        ribMesh.position.set(0, -0.002 * S, rz);
        ribMesh.userData.allowFloat = true;
        bookOffset.add(ribMesh);
        ribGeo.dispose();
    }

    const openAngle = 0.46;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leafGroup = new THREE.Group();
        leafGroup.name = `spellbook_leaf_${side}`;
        leafGroup.position.set(sgn * 0.014 * S, 0.002 * S, 0);
        leafGroup.rotation.z = sgn * openAngle;
        bookOffset.add(leafGroup);

        const coverGeo = makeRoundedBox(L.bookW, 0.014 * S, L.bookH, 0.004 * S, 2, 2.4);
        const coverMesh = markNamedPart(makeMesh(`spellbook_cover_${side}`, coverGeo, matObsidian));
        coverMesh.position.set(sgn * L.bookW * 0.5, 0, 0);
        coverMesh.userData.allowFloat = true;
        leafGroup.add(coverMesh);
        coverGeo.dispose();

        const pageW = L.bookW * 0.88;
        const pageH = L.bookH * 0.90;
        const pageGeo = makeRoundedBox(pageW, 0.018 * S, pageH, 0.004 * S, 2, 2.2);
        const pageMesh = makeMesh(`spellbook_pages_${side}`, pageGeo, matParchment);
        pageMesh.position.set(sgn * (pageW * 0.5 + 0.004 * S), 0.014 * S, 0);
        pageMesh.userData.allowFloat = true;
        leafGroup.add(pageMesh);
        pageGeo.dispose();

        const pageDecal = mountSurfaceDecal(`spellbook_rune_page_${side}`, pageMesh, decalSpellPage, [pageW * 0.86, pageH * 0.86], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        if (pageDecal) pageDecal.userData.allowFloat = true;

        for (const cz of [-1, 1]) {
            const cornerGeo = makeRoundedBox(0.028 * S, 0.019 * S, 0.028 * S, 0.004 * S, 2, 2.4);
            const cornerMesh = makeMesh(`spellbook_clasp_${side}_${cz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
            cornerMesh.position.set(sgn * (L.bookW - 0.010 * S), 0.001 * S, cz * (L.bookH * 0.5 - 0.010 * S));
            cornerMesh.userData.allowFloat = true;
            leafGroup.add(cornerMesh);
            cornerGeo.dispose();
        }
    }

    const corePivot = mountPivotAtLocal('core_pivot', bookOffset, [0, 0.115 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 1.25 }
    });
    const rCrystal = 0.036 * S;
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)), 0.18);
    const coreGemMesh = markNamedPart(makeMesh('spellbook_arcane_crystal', coreGemGeo, matArcane, false));
    coreGemMesh.scale.set(0.76, 1.48, 0.76);
    coreGemMesh.userData.allowFloat = true;
    corePivot.add(coreGemMesh);

    const astrolabeGeo = new THREE.TorusGeometry(0.058 * S, 0.0045 * S, 8, 24);
    const astrolabeRing = makeMesh('spellbook_astrolabe_ring', astrolabeGeo, matBrass, false);
    astrolabeRing.rotation.set(Math.PI * 0.35, 0.3, 0);
    astrolabeRing.userData.allowFloat = true;
    corePivot.add(astrolabeRing);

    const runeHaloGeo = makeShockwaveRingGeo(0.085 * S, 0.135 * S, 0.006 * S, { radialSeg: 24, ringSeg: 2 });
    const runeHaloMesh = makeMesh('spellbook_rune_halo', runeHaloGeo, matRuneHalo, false);
    runeHaloMesh.position.set(0, -0.055 * S, 0);
    runeHaloMesh.userData.allowFloat = true;
    corePivot.add(runeHaloMesh);
    runeHaloGeo.dispose();

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.08 * S, 0.04 * S], [0, 0, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', bookOffset, [0, 0.19 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_floating_spellbook', type: 'sphere', parentNode: spellbookPivot,
        center: [0, 0.04 * S, 0], radius: 0.16 * S, layer: 'prop'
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}