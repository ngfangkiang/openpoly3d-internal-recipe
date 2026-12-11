// Asset: battle_mage | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Hybrid-skinned Vinyl Chibi Battle Mage with armored cuirass, arcane halo, and swappable headgear.

export const meta = {
    id: 'battle_mage',
    name: 'Battle Mage',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'mage', 'battlemage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_cobalt', options: ['arcane_cobalt', 'crimson_pyromancer', 'obsidian_runemaster'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mage_hood', options: ['mage_hood', 'rune_circlet', 'battle_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Battlemage', values: { colorway: 'arcane_cobalt', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Spellsword', values: { colorway: 'arcane_cobalt', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'rune_circlet', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archmage Warlord', values: { colorway: 'crimson_pyromancer', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'battle_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Void Runemaster', values: { colorway: 'obsidian_runemaster', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'mage_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pyromancer Vanguard', values: { colorway: 'crimson_pyromancer', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'rune_circlet', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arcane_battle_staff', 'runic_spell_grimoire', 'mana_crystal_flask', 'mage_tower_observatory'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeBeveledExtrude,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeStrutBetween,
        makeHoodShell, makeHelmetShell, makeHelmetVisor, makeTorsoConformedStrap,
        mountPivotAtLocal, makeBonePivot, bindAutoSkinByAxis,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_cobalt', 'crimson_pyromancer', 'obsidian_runemaster'], 'arcane_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mage_hood', 'rune_circlet', 'battle_helm'], 'mage_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        arcane_cobalt: {
            robe: '#2A4E8C', underRobe: '#1E2C4A', armor: '#9DAAB8', brass: '#D4A24C',
            leather: '#5A3A22', iron: '#3A414A', skin: '#F4C6A8', hair: '#2A2F3D', gem: '#00E5FF'
        },
        crimson_pyromancer: {
            robe: '#A82E3E', underRobe: '#3E1E26', armor: '#686E78', brass: '#E2AC48',
            leather: '#4E301D', iron: '#2F343D', skin: '#F2C1A0', hair: '#3B2820', gem: '#FF9E2C'
        },
        obsidian_runemaster: {
            robe: '#2E2B42', underRobe: '#1E1D2B', armor: '#484F5E', brass: '#C8A458',
            leather: '#3A2C26', iron: '#262A33', skin: '#ECC0A4', hair: '#232732', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.arcane_cobalt;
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
        rHalo: 0.22 * S
    });

    const matSkin = makeMat('mat_bm_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_bm_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_bm_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matRobeBack = makeMat('mat_bm_robe_double', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matUnderRobe = makeMat('mat_bm_under', 'primary_surface', { color: pal.underRobe, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_bm_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_bm_armor', 'metal_hardware', { color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_bm_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matDarkIron = makeMat('mat_bm_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85 });
    const matHair = makeMat('mat_bm_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_bm_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.3,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.3, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 0.8, pulseAmpRange: [0.85, 1.15] });

    const matSigilDecal = makeCanvasDecal('decal_bm_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1C2230';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI / 2;
            const px = cx + Math.cos(a) * w * 0.32;
            const py = cy + Math.sin(a) * w * 0.32;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.25, metalness: 0.35, nightEmissive: gemHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cobalt;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bm_robe) matByName.mat_bm_robe.color.set(p.robe);
        if (matByName.mat_bm_robe_double) matByName.mat_bm_robe_double.color.set(p.robe);
        if (matByName.mat_bm_under) matByName.mat_bm_under.color.set(p.underRobe);
        if (matByName.mat_bm_armor) matByName.mat_bm_armor.color.set(p.armor);
        if (matByName.mat_bm_brass) matByName.mat_bm_brass.color.set(p.brass);
        if (matByName.mat_bm_leather) matByName.mat_bm_leather.color.set(p.leather);
        if (matByName.mat_bm_iron) matByName.mat_bm_iron.color.set(p.iron);
        if (matByName.mat_bm_hair) matByName.mat_bm_hair.color.set(p.hair);
        if (matByName.mat_bm_gem) {
            matByName.mat_bm_gem.color.set(g);
            setDayEmissive(matByName.mat_bm_gem, g, 0.3);
            setNightEmissive(matByName.mat_bm_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUnderRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUnderRobe));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_battle_robe', robeGeo, matRobe)));
    robeGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.019 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('char_chest_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const chestTrimGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.49, {
        isTrimBand: true, thickness: 0.011 * S
    });
    const chestTrim = makeMesh('char_cuirass_trim', chestTrimGeo, matBrass);
    chestTrim.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestTrim);
    chestTrimGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matBrass);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const beltGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const beltGem = makeMesh('char_belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    // Standard energy core node on upper chest
    const chestAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const medallionGeo = makeLatheProfile([[0, -0.012 * S], [0.044 * S, -0.012 * S], [0.048 * S, 0], [0.042 * S, 0.012 * S], [0, 0.012 * S]], 16);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallion = makeMesh('char_chest_medallion', medallionGeo, matBrass);
    medallion.position.set(chestAnchor[0], trunk.toUpperTorsoY(chestAnchor[1]), chestAnchor[2]);
    trunk.upperTorsoHost.add(medallion);
    medallionGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [chestAnchor[0], trunk.toUpperTorsoY(chestAnchor[1]), chestAnchor[2] + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z' }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.14);
    const coreMesh = markNamedPart(makeMesh('char_arcane_core', coreGeo, matGem, false));
    coreMesh.scale.set(0.85, 1.25, 0.65);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    // Hero Asymmetry 1: Diagonal arcane bandolier strap + 2 glowing mana vials on left chest
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.55, 0.005 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.005 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.036 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('char_arcane_bandolier', strapGeo, matLeather));
    strapGeo.dispose();

    const rVial = 0.014 * S;
    for (let i = 0; i < 2; i++) {
        const vPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.60 - i * 0.15), 0.36 - i * 0.18, 0.022 * S);
        const vialGeo = makeLatheProfile([[0, -0.026 * S], [rVial, -0.022 * S], [rVial, 0.014 * S], [rVial * 0.55, 0.024 * S], [0, 0.024 * S]], 10);
        const vial = makeMesh(`mana_vial_${i + 1}`, vialGeo, matGem, false);
        vial.position.set(vPos[0], vPos[1], vPos[2]);
        vial.rotation.z = -0.35;
        trunk.torsoPivot.add(vial);
        vialGeo.dispose();
        const cap = makeMesh(`mana_vial_cap_${i + 1}`, new THREE.CylinderGeometry(rVial * 0.68, rVial * 0.68, 0.012 * S, 8), matBrass);
        cap.position.set(vPos[0] + 0.009 * S, vPos[1] + 0.024 * S, vPos[2]);
        cap.rotation.z = -0.35;
        trunk.torsoPivot.add(cap);
    }

    // Hero Asymmetry 2: Left hip spell-tome pouch & right hip brass scroll case
    const pouchGeo = makeRoundedBox(0.068 * S, 0.11 * S, 0.095 * S, 0.014 * S, 2, 2.3);
    const pouchBody = markNamedPart(makeMesh('hip_pouch_l_body', pouchGeo, matLeather));
    pouchBody.position.set(pelvisW * 0.5 + 0.028 * S, 0.02 * S, 0.015 * S);
    pouchBody.rotation.z = -0.14;
    trunk.hipsPivot.add(pouchBody);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.074 * S, 0.044 * S, 0.10 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_l_flap', pouchFlapGeo, matRobe);
    pouchFlap.position.set(pelvisW * 0.5 + 0.032 * S, 0.056 * S, 0.015 * S);
    pouchFlap.rotation.z = -0.14;
    trunk.hipsPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClasp = makeMesh('hip_pouch_l_clasp', makeRoundedBox(0.018 * S, 0.024 * S, 0.026 * S, 0.004 * S, 2, 2.5), matBrass);
    pouchClasp.position.set(pelvisW * 0.5 + 0.064 * S, 0.036 * S, 0.015 * S);
    trunk.hipsPivot.add(pouchClasp);

    const scrollGeo = makeLatheProfile([[0, -0.068 * S], [0.022 * S, -0.068 * S], [0.024 * S, -0.054 * S], [0.020 * S, -0.050 * S], [0.020 * S, 0.050 * S], [0.024 * S, 0.054 * S], [0.022 * S, 0.068 * S], [0, 0.068 * S]], 12);
    const scrollTube = makeMesh('hip_scroll_r', scrollGeo, matBrass);
    scrollTube.position.set(-(pelvisW * 0.5 + 0.022 * S), 0.035 * S, -0.04 * S);
    scrollTube.rotation.set(0.45, 0, 0.35);
    trunk.hipsPivot.add(scrollTube);
    scrollGeo.dispose();

    // Front battle-tabard & rear skinned robe coattail (robe_hem_1..2_bone)
    const tabardGeo = makeRoundedBox(0.115 * S, 0.25 * S, 0.018 * S, 0.006 * S, 2, 2.4, 0.85);
    const tabardMesh = markNamedPart(makeMesh('char_front_tabard', tabardGeo, matRobe));
    tabardMesh.position.set(0, -0.08 * S, pelvisD * 0.5 + 0.016 * S);
    tabardMesh.rotation.x = -0.10;
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    mountSurfaceDecal('decal_tabard_sigil', tabardMesh, matSigilDecal, [0.078 * S, 0.078 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.02 * S], parent: trunk.hipsPivot
    });

    const robePivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.018 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 32] }
    });
    const coattailGeo = makeSubdividedSheet(pelvisW * 0.96, 0.44 * S, 0.014 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.84, bottomWidthRatio: 1.24,
        curveZ: -0.055 * S, wrapCurvX: 1.25, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('char_robe_coattail', coattailGeo, matRobeBack, {
        boneCount: 2, bonePrefix: 'robe_hem_', axis: 'y', invert: true, pinRoot: true, parent: robePivot
    });
    coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();
    for (const b of coattailRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 38], z: [-18, 18] } });
    }

    // Back focal anchor: dorsal runic mount + spinning arcane halo
    const dorsalPlateGeo = makeRoundedBox(0.14 * S, 0.16 * S, 0.044 * S, 0.012 * S, 2, 2.4, 1.12);
    const dorsalPlate = markNamedPart(makeMesh('dorsal_rune_mount', dorsalPlateGeo, matArmor));
    dorsalPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.68), -(L.torsoD * 0.5 + 0.016 * S));
    trunk.upperTorsoHost.add(dorsalPlate);
    dorsalPlateGeo.dispose();

    const haloCenterZ = -(L.torsoD * 0.5 + 0.072 * S);
    const haloCenterY = trunk.toUpperTorsoY(L.torsoH * 0.84);
    makeStrutBetween('dorsal_halo_strut', [0, trunk.toUpperTorsoY(L.torsoH * 0.70), -(L.torsoD * 0.5 + 0.012 * S)], [0, haloCenterY, haloCenterZ], [0.016 * S, 0.013 * S], matBrass, {
        embed: 0.014 * S, radialSeg: 8, parent: trunk.upperTorsoHost
    });

    const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, haloCenterY, haloCenterZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z' }
    });
    const haloHubGeo = makeLatheProfile([[0, -0.016 * S], [0.032 * S, -0.014 * S], [0.036 * S, 0], [0.032 * S, 0.014 * S], [0, 0.016 * S]], 12);
    haloHubGeo.rotateX(Math.PI * 0.5);
    haloPivot.add(makeMesh('halo_hub', haloHubGeo, matBrass));
    haloHubGeo.dispose();

    const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.012 * S, 8, 28);
    haloPivot.add(markNamedPart(makeMesh('arcane_halo_ring', haloRingGeo, matBrass)));
    haloRingGeo.dispose();

    const rCrystal = 0.024 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const cx = Math.cos(ang) * L.rHalo;
        const cy = Math.sin(ang) * L.rHalo;
        makeStrutBetween(`halo_spoke_${i + 1}`, [0, 0, 0], [cx, cy, 0], 0.007 * S, matDarkIron, { embed: 0.008 * S, radialSeg: 6, parent: haloPivot });
        const nodeGeo = makeRoundedBox(0.034 * S, 0.034 * S, 0.022 * S, 0.006 * S, 2, 2.4);
        const nodeMesh = makeMesh(`halo_node_${i + 1}`, nodeGeo, matBrass);
        nodeMesh.position.set(cx, cy, 0);
        nodeMesh.rotation.z = ang + Math.PI * 0.25;
        haloPivot.add(nodeMesh);
        nodeGeo.dispose();
        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0));
        const shard = makeMesh(`halo_crystal_${i + 1}`, shardGeo, matGem, false);
        shard.position.set(Math.cos(ang) * (L.rHalo + 0.028 * S), Math.sin(ang) * (L.rHalo + 0.028 * S), 0);
        shard.rotation.z = ang - Math.PI * 0.5;
        shard.scale.set(0.65, 1.35, 0.65);
        haloPivot.add(shard);
        shardGeo.dispose();
    }

    // Neck bridge + sculpted high mantle collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.068 * S, 0], [0.098 * S, 0.006 * S], [0.104 * S, 0.036 * S],
        [0.090 * S, 0.044 * S], [0.066 * S, 0.034 * S], [0.064 * S, 0]
    ], 18);
    const collarMesh = makeMesh('char_mantle_collar', collarGeo, matBrass);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.028 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Eyes, Blush, Facial Morphs, Hair & Headgear
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.008 * S, 0.004 * S, 2, 2.5);
        const blushMesh = makeMesh(`blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle === 'mage_hood') {
        const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: false, underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.15, faceOpenHalfWDeg: 58, browPeak: 0.032 * S, tailLength: 0.25 * S, tailDroop: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('char_mage_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodBroochGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
        const hoodBrooch = makeMesh('hood_brow_gem', hoodBroochGeo, matGem, false);
        hoodBrooch.position.set(0, L.headH * 0.93, L.headRz * 1.12);
        hoodBrooch.scale.set(0.8, 1.2, 0.55);
        trunk.headPivot.add(hoodBrooch);
        hoodBroochGeo.dispose();
    } else if (headgearStyle === 'rune_circlet') {
        const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circletGeo = new THREE.TorusGeometry(L.headRx * 0.98, 0.011 * S, 8, 28);
        const circlet = markNamedPart(makeMesh('char_rune_circlet', circletGeo, matBrass));
        circlet.position.set(0, L.headH * 0.68, 0);
        circlet.rotation.x = Math.PI * 0.5 - 0.16;
        trunk.headPivot.add(circlet);
        circletGeo.dispose();

        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.15);
        const crownGem = makeMesh('circlet_front_gem', crownGemGeo, matGem, false);
        crownGem.position.set(0, L.headH * 0.72, L.headRz * 1.05);
        crownGem.scale.set(0.75, 1.35, 0.55);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();

        const wingPts = [[0, 0], [0.068 * S, 0.036 * S], [0.088 * S, 0.095 * S], [0.042 * S, 0.072 * S], [0.012 * S, 0.034 * S]];
        const wingGeo = makeBeveledExtrude(wingPts, 0.010 * S, 0.003 * S, { axis: 'z' });
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`circlet_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matBrass);
            fin.position.set(sgn * (L.headRx * 0.96), L.headH * 0.66, 0.01 * S);
            fin.rotation.set(0.1, sgn > 0 ? -0.45 : Math.PI + 0.45, 0.12);
            trunk.headPivot.add(fin);
        }
        wingGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: false, underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = { style: 'combat_helm', expand: 1.12, faceOpenHalfWDeg: 56, chinGuard: false, browPeak: 0.024 * S };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('char_battle_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('char_helm_visor', visorGeo, matGem, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const crestPts = [[-0.08 * S, 0], [0.09 * S, 0], [0.06 * S, 0.068 * S], [-0.04 * S, 0.082 * S], [-0.11 * S, 0.042 * S]];
        const crestGeo = makeBeveledExtrude(crestPts, 0.020 * S, 0.005 * S, { axis: 'x' });
        const crestMesh = makeMesh('helm_brass_crest', crestGeo, matBrass);
        crestMesh.position.set(0, L.headH * 0.93, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    }

    // Arms, Armored Bracers, Pauldrons & Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.56, yEndFrac: 0.84, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_band_${side}`, armBandGeo, matBrass));
        armBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.007 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`spell_bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const bracerGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
        const bracerGem = makeMesh(`bracer_rune_${side}`, bracerGemGeo, matGem, false);
        bracerGem.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.48, 0.012 * S);
        bracerGem.scale.set(0.55, 1.2, 0.7);
        arm.lowerAttachFrame.add(bracerGem);
        bracerGemGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.84, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_trim_${side}`, pRimGeo, matBrass);
            pRim.position.set(sgn * (pW * 0.36), 0.044 * S, 0);
            pRim.rotation.z = -sgn * 0.32;
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier === 3) {
                const lameGeo = makeCurvedPatch(pW * 0.92, pH * 0.65, 0.016 * S, 2.4 / Math.max(0.05, pW), 1.2 / Math.max(0.05, pH), { oval: 0.65 });
                const lame = makeMesh(`pauldron_lame_${side}`, lameGeo, matBrass);
                lame.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.68);
                lame.position.set(sgn * (pW * 0.58), -0.028 * S, 0);
                pPivot.add(lame);
                lameGeo.dispose();

                const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
                const stud = makeMesh(`pauldron_gem_${side}`, studGeo, matGem, false);
                stud.position.set(sgn * (pW * 0.44), 0.048 * S, 0.036 * S);
                pPivot.add(stud);
                studGeo.dispose();
            }
        }
    }

    // Legs, Armored Knee Guards & Stylized Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnderRobe, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-34, 34], y: [-18, 18], z: [-18, 18] } });
        registerJoint(leg.lowerBone, { ...leg.jointSpecs.lower, limitsDeg: { x: [0, 115] } });

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.072 * S, 0.068 * S, 0.015 * S, 2.2 / (0.072 * S), 1.2 / (0.068 * S), { oval: 0.78 }), 0.1);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matArmor);
        kneeGuard.position.set(0, -0.022 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDarkIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Mandatory Humanoid Sockets + Role-Specific Mage Extension Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.54)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.03 * S, 0.05 * S, 0.015 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), -0.02 * S], [0, 0, 0], {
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