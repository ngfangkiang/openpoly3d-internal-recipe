// Asset: warlock | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Arcane Warlock with Hybrid Soft-Rigging, Modular Headgear, Occult Pauldrons & Dorsal Astrolabe
export const meta = {
    id: 'warlock',
    name: 'Arcane Warlock',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'warlock', 'mage', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_violet', options: ['abyssal_violet', 'crimson_pact', 'emerald_fel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'deep_hood', options: ['deep_hood', 'horned_cowl', 'bare_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Warlock', values: { colorway: 'abyssal_violet', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'deep_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Occultist', values: { colorway: 'abyssal_violet', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_crown', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Archlock', values: { colorway: 'crimson_pact', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'horned_cowl', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Fel Ritualist', values: { colorway: 'emerald_fel', accentColor: '#39FF88', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'horned_cowl', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowned Heretic', values: { colorway: 'crimson_pact', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'bare_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['warlock_soul_staff', 'grimoire_spellbook', 'arcane_summoning_circle', 'gothic_mage_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeHoodShell, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot, makeStrutBetween,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, evalVinylHeadPoint, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_violet', 'crimson_pact', 'emerald_fel'], 'abyssal_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.16, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['deep_hood', 'horned_cowl', 'bare_crown'], 'deep_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        abyssal_violet: { robe: '#34234E', inner: '#262033', trim: '#4B3340', metal: '#C8A24A', skin: '#ECC6B0', hair: '#2A2438', horn: '#3E3648', gem: '#B84DFF' },
        crimson_pact: { robe: '#5B1F2E', inner: '#2A1D24', trim: '#4A2B26', metal: '#D4A24C', skin: '#F0C6AC', hair: '#26242C', horn: '#4A3B36', gem: '#FF3B6B' },
        emerald_fel: { robe: '#223A36', inner: '#1F2629', trim: '#39322C', metal: '#B8A662', skin: '#E6C2A8', hair: '#232B2E', horn: '#3A423C', gem: '#39FF88' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.abyssal_violet;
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
        pelvisD: 0.22 * S,
        haloRadius: 0.135 * S
    });

    const matSkin = makeMat('mat_warlock_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRobe = makeMat('mat_warlock_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matInner = makeMat('mat_warlock_inner', 'primary_surface', { color: pal.inner, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_warlock_leather', 'secondary_trim', { color: pal.trim, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_warlock_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_warlock_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matHorn = makeMat('mat_warlock_horn', 'secondary_trim', { color: pal.horn, roughness: 0.56, metalness: 0.05, microKind: 'horn_bone' });
    const matBlush = makeMat('mat_warlock_blush', 'organic_skin', { color: '#E88A82', roughness: 0.52, metalness: 0.0 });
    const matGem = makeMat('mat_warlock_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28, nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_warlock_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        const rIn = w * 0.30;
        ctx.fillStyle = '#1C1628';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI * 2) / 6 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rIn;
            const py = cy + Math.sin(a) * rIn;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - rIn * 0.95);
        ctx.lineTo(cx, cy + rIn * 0.95);
        ctx.moveTo(cx - rIn * 0.8, cy);
        ctx.lineTo(cx + rIn * 0.8, cy);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.085, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22, nightEmissive: gemHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_violet;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_warlock_robe) matByName.mat_warlock_robe.color.set(p.robe);
        if (matByName.mat_warlock_inner) matByName.mat_warlock_inner.color.set(p.inner);
        if (matByName.mat_warlock_leather) matByName.mat_warlock_leather.color.set(p.trim);
        if (matByName.mat_warlock_metal) matByName.mat_warlock_metal.color.set(p.metal);
        if (matByName.mat_warlock_skin) matByName.mat_warlock_skin.color.set(p.skin);
        if (matByName.mat_warlock_hair) matByName.mat_warlock_hair.color.set(p.hair);
        if (matByName.mat_warlock_horn) matByName.mat_warlock_horn.color.set(p.horn);
        if (matByName.mat_warlock_gem) {
            matByName.mat_warlock_gem.color.set(g);
            setDayEmissive(matByName.mat_warlock_gem, g, 0.28);
            setNightEmissive(matByName.mat_warlock_gem, g, 1.35);
        }
        if (matByName.mat_warlock_sigil) {
            setDayEmissive(matByName.mat_warlock_sigil, g, 0.22);
            setNightEmissive(matByName.mat_warlock_sigil, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matInner);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('warlock_torso', torsoSpec.makeTorsoGeo(), matInner));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 24, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('warlock_robe_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const gorgetGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.68, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.016 * S
    });
    const gorgetMesh = markNamedPart(makeMesh('warlock_chest_gorget', gorgetGeo, matMetal));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('warlock_waist_sash', sashGeo, matLeather));
    sashGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.4), 0.14);
    const buckleMesh = makeMesh('warlock_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const beltGem = makeMesh('warlock_belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    // Hero Asymmetry 1: Diagonal leather bandolier + occult soul vial across chest
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.92, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.12, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('warlock_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const chestClaspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.28, 0.014 * S);
    const vialCapGeo = makeLatheProfile([[0, -0.024 * S], [0.014 * S, -0.022 * S], [0.016 * S, 0.014 * S], [0.010 * S, 0.026 * S], [0, 0.028 * S]], 10);
    const chestVial = makeMesh('bandolier_soul_vial', vialCapGeo, matGem, false);
    chestVial.position.set(chestClaspPos[0], chestClaspPos[1], chestClaspPos[2]);
    chestVial.rotation.set(0.12, 0.25, -0.52);
    trunk.torsoPivot.add(chestVial);
    vialCapGeo.dispose();

    const vialCollarGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.012 * S, 10);
    const vialCollar = makeMesh('bandolier_vial_cap', vialCollarGeo, matMetal);
    vialCollar.position.set(chestClaspPos[0] + 0.008 * S, chestClaspPos[1] + 0.016 * S, chestClaspPos[2] + 0.003 * S);
    vialCollar.rotation.set(0.12, 0.25, -0.52);
    trunk.torsoPivot.add(vialCollar);
    vialCollarGeo.dispose();

    // Hero Asymmetry 2: Left-hip chained mini grimoire
    const grimAnchor = torsoSpec.evalOuterSurfaceAt(0.065 * S, 1.48, 0.018 * S);
    const grimGroup = makeMesh('warlock_hip_grimoire', makeRoundedBox(0.036 * S, 0.115 * S, 0.088 * S, 0.007 * S, 2, 2.4), matLeather);
    grimGroup.position.set(grimAnchor[0], grimAnchor[1], grimAnchor[2]);
    grimGroup.rotation.set(0.08, 0.18, 0.14);
    trunk.torsoPivot.add(markNamedPart(grimGroup));

    const grimPages = makeMesh('grimoire_pages', makeRoundedBox(0.026 * S, 0.102 * S, 0.078 * S, 0.004 * S, 1, 2.2), matSkin, false);
    grimPages.position.set(0.004 * S, 0, 0.005 * S);
    grimGroup.add(grimPages);

    const grimClasp = makeMesh('grimoire_clasp', makeRoundedBox(0.042 * S, 0.024 * S, 0.022 * S, 0.004 * S, 1, 2.2), matMetal);
    grimClasp.position.set(0, 0, 0.038 * S);
    grimGroup.add(grimClasp);

    const grimGem = makeMesh('grimoire_seal_gem', makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)), matGem, false);
    grimGem.position.set(0.018 * S, 0.006 * S, 0);
    grimGroup.add(grimGem);

    // Sculpted standing neck collar around neck_column (never makeConformedGarmentShell for narrow neck)
    const collarGeo = makeLatheProfile([
        [0.060 * S, 0], [0.095 * S, 0.004 * S], [0.108 * S, 0.036 * S], [0.098 * S, 0.056 * S],
        [0.084 * S, 0.054 * S], [0.088 * S, 0.028 * S], [0.060 * S, 0.012 * S]
    ], 16, [1.08, 1.0, 0.94]);
    const collarMesh = makeMesh('warlock_standing_collar', collarGeo, matRobe);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Skinned rear robe coattail (robe_hem_pivot -> robe_hem_1..2_bone)
    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'robe_hem_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 42], y: [-18, 18], z: [-18, 18] }
    });
    const tailGeo = makeSubdividedSheet(0.28 * S * buildWidth, 0.40 * S, 0.014 * S, {
        segX: 8, segY: 6, topWidthRatio: 0.78, bottomWidthRatio: 1.24, curveZ: -0.045 * S, wrapCurvX: 1.35, pleatAmp: 0.009 * S, pleatCount: 3, centered: false
    });
    const robeTail = bindAutoSkinByAxis('warlock_robe_coattail', tailGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    robeTail.bones.forEach((b) => registerJoint(b, {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 36], y: [-15, 15], z: [-15, 15] }
    }));
    tailGeo.dispose();

    // Back-View Focal Anchor: Dorsal Reliquary + Spinning Arcane Halo Ring (halo_pivot)
    const backAnchorZ = -(L.torsoD * 0.5 + 0.028 * S);
    const reliquaryY = trunk.toUpperTorsoY(L.torsoH * 0.68);
    const reliquaryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.125 * S, 0.048 * S, 0.016 * S, 2, 2.4), 0.12);
    const reliquaryBase = markNamedPart(makeMesh('dorsal_reliquary_base', reliquaryGeo, matMetal));
    reliquaryBase.position.set(0, reliquaryY, backAnchorZ);
    trunk.upperTorsoHost.add(reliquaryBase);
    reliquaryGeo.dispose();

    mountSurfaceDecal('dorsal_sigil_decal', reliquaryBase, matSigilDecal, [0.088 * S, 0.088 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const haloCenterY = trunk.toUpperTorsoY(L.torsoH * 0.86);
    const haloCenterZ = backAnchorZ - 0.056 * S;
    makeStrutBetween('dorsal_halo_strut', [0, reliquaryY + 0.03 * S, backAnchorZ - 0.012 * S], [0, haloCenterY, haloCenterZ + 0.008 * S], [0.014 * S, 0.011 * S], matMetal, {
        embed: 0.018 * S, radialSeg: 8, parent: trunk.upperTorsoHost
    });

    const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, haloCenterY, haloCenterZ], {
        role: 'arcane_halo', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z' }
    });
    const haloRingGeo = new THREE.TorusGeometry(L.haloRadius, 0.011 * S, 8, 24);
    const haloRing = markNamedPart(makeMesh('warlock_arcane_halo', haloRingGeo, matMetal));
    haloPivot.add(haloRing);
    haloRingGeo.dispose();

    const haloHubGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.022 * S, 10);
    const haloHub = makeMesh('halo_center_hub', haloHubGeo, matMetal);
    haloHub.rotation.x = Math.PI * 0.5;
    haloPivot.add(haloHub);
    haloHubGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
        const gx = Math.cos(ang) * L.haloRadius;
        const gy = Math.sin(ang) * L.haloRadius;
        const spoke = makeStrutBetween(`halo_spoke_${i + 1}`, [0, 0, 0], [gx, gy, 0], 0.007 * S, matMetal, { embed: 0.008 * S, radialSeg: 6, parent: haloPivot });
        spoke.castShadow = true;
        const hGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        const hGem = makeMesh(`halo_rune_gem_${i + 1}`, hGemGeo, matGem, false);
        hGem.position.set(gx, gy, -0.006 * S);
        haloPivot.add(hGem);
        hGemGeo.dispose();
    }

    // Neck, Vinyl Head, Stylized Eyes, Blush, Morphs & Modular Headgear
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('warlock_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.022 * L.headH, 8, 6);
        blushGeo.scale(1.4, 0.65, 0.35);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const isHooded = headgearStyle === 'deep_hood' || headgearStyle === 'horned_cowl';
    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: !isHooded, underHelmet: isHooded
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (isHooded) {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.07, crownExpand: 1.12, sideExpand: 1.08, backExpand: 1.10,
            faceOpenHalfWDeg: 52, browPeak: 0.026 * S, browOverhang: 0.028 * S,
            tailLength: 0.18 * S, tailDroop: 0.085 * S, shoulderFlare: 0.028 * S
        });
        const hoodMesh = markNamedPart(makeMesh('warlock_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 38, 0.044 * S);
        const hoodBrooch = makeMesh('hood_brow_clasp', makeRoundedBox(0.044 * S, 0.036 * S, 0.022 * S, 0.008 * S, 2, 2.4), matMetal);
        hoodBrooch.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(hoodBrooch);

        const browGem = makeMesh('hood_brow_gem', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matGem, false);
        browGem.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2] + 0.011 * S);
        trunk.headPivot.add(browGem);

        if (headgearStyle === 'horned_cowl') {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const hBase = evalVinylHeadPoint(L.headH, sgn * 48, 42, 0.014 * S);
                const hornPts = [
                    [hBase[0], L.headH * 0.46 + hBase[1], hBase[2]],
                    [hBase[0] + sgn * 0.068 * S, L.headH * 0.46 + hBase[1] + 0.055 * S, hBase[2] + 0.018 * S],
                    [hBase[0] + sgn * 0.105 * S, L.headH * 0.46 + hBase[1] + 0.125 * S, hBase[2] - 0.022 * S],
                    [hBase[0] + sgn * 0.088 * S, L.headH * 0.46 + hBase[1] + 0.185 * S, hBase[2] - 0.055 * S]
                ];
                const hornGeo = makeTaperedTube(hornPts, [0.030 * S, 0.024 * S, 0.016 * S, 0.004 * S], 12, 8);
                trunk.headPivot.add(markNamedPart(makeMesh(`warlock_horn_${side}`, hornGeo, matHorn)));
                hornGeo.dispose();

                const ringPos = evalVinylHeadPoint(L.headH, sgn * 48, 42, 0.032 * S);
                const hRingGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 6, 12);
                const hRing = makeMesh(`horn_collar_${side}`, hRingGeo, matMetal);
                hRing.position.set(ringPos[0], L.headH * 0.46 + ringPos[1], ringPos[2]);
                hRing.rotation.set(0.35, sgn * 0.72, sgn * 0.55);
                trunk.headPivot.add(hRing);
                hRingGeo.dispose();
            }
        }
    } else {
        const crownPt = evalVinylHeadPoint(L.headH, 0, 34, 0.024 * S);
        const crownBandGeo = new THREE.TorusGeometry(L.headRx * 0.96, 0.012 * S, 8, 24);
        const crownBand = markNamedPart(makeMesh('warlock_crown_band', crownBandGeo, matMetal));
        crownBand.position.set(0, L.headH * 0.46 + crownPt[1] * 0.88, -0.006 * S);
        crownBand.rotation.x = Math.PI * 0.5 - 0.14;
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const crestPts = [
            [0, L.headH * 0.46 + crownPt[1] - 0.01 * S, crownPt[2] - 0.006 * S],
            [0, L.headH * 0.46 + crownPt[1] + 0.065 * S, crownPt[2] + 0.006 * S],
            [0, L.headH * 0.46 + crownPt[1] + 0.115 * S, crownPt[2] - 0.004 * S]
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.024 * S, 0.016 * S, 0.004 * S], 8, 6);
        trunk.headPivot.add(makeMesh('warlock_crown_crest', crestGeo, matMetal));
        crestGeo.dispose();

        const crownGem = makeMesh('warlock_crown_gem', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matGem, false);
        crownGem.position.set(0, L.headH * 0.46 + crownPt[1] + 0.032 * S, crownPt[2] + 0.014 * S);
        trunk.headPivot.add(crownGem);
    }

    // Skinned Arms, Flared Occult Sleeves, Mitten Hands & Modular Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upSleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.016 * S });
        arm.upperAttachFrame.add(makeMesh(`upper_sleeve_${side}`, upSleeveGeo, matInner));
        upSleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.90, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.022 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const wristBandGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.68, yEndFrac: 0.86, clearance: 0.024 * S, flareTop: 0.004 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_band_${side}`, wristBandGeo, matMetal));
        wristBandGeo.dispose();

        const wristGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        const wristGem = makeMesh(`wrist_gem_${side}`, wristGemGeo, matGem, false);
        wristGem.position.set(sgn * 0.058 * S, -L.lowerArmLen * 0.76, 0.012 * S);
        arm.lowerAttachFrame.add(wristGem);
        wristGemGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pHornPts = [
                [sgn * (pW * 0.44), 0.030 * S, 0],
                [sgn * (pW * 0.68), 0.072 * S, -0.014 * S],
                [sgn * (pW * 0.82), 0.122 * S, -0.030 * S]
            ];
            const pHornGeo = makeTaperedTube(pHornPts, [0.018 * S, 0.012 * S, 0.003 * S], 8, 6);
            pPivot.add(makeMesh(`pauldron_horn_${side}`, pHornGeo, matHorn));
            pHornGeo.dispose();

            if (pauldronsTier >= 3) {
                const tier2Geo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.82, 0.105 * S, 0.020 * S, 2.5 / Math.max(0.05, pW * 0.82), 1.3 / Math.max(0.05, 0.105 * S), { oval: 0.78 }), 0.14);
                const tier2Mesh = makeMesh(`pauldron_crest_${side}`, tier2Geo, matRobe);
                tier2Mesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.28);
                tier2Mesh.position.set(sgn * (pW * 0.24), 0.052 * S, 0);
                pPivot.add(tier2Mesh);
                tier2Geo.dispose();

                const pGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0));
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.38), 0.044 * S, 0.026 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    // Skinned Legs, Shin Wraps & Stylized Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matInner, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-34, 34], y: [-20, 20], z: side === 'l' ? [-10, 28] : [-28, 10] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.42, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_wrap_${side}`, shinWrapGeo, matRobe));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // Mandatory + Role-Specific Sockets & Analytical Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.02 * S, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW + 0.03 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_warlock_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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