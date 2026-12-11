// Asset: void_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Hero Anatomy: Obsidian-Ebony Shaft -> Wrapped Grip -> Sculpted Crescent Crown -> Volumetric Void Core -> Counter-Rotating Rune Rings & Skinned Tassel

export const meta = {
    id: 'void_staff',
    name: 'Void Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_focus'],
    sceneTags: ['weapon', 'staff', 'void', 'mage', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.48, max: 1.96, step: 0.08 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.04 },
        hasOrbitalRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Void Scepter', values: { rarity: 'legendary', accentColor: '', staffLength: 1.72, crownWidth: 0.42, hasOrbitalRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Acolyte Rod', values: { rarity: 'rare', accentColor: '', staffLength: 1.48, crownWidth: 0.32, hasOrbitalRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Abyssal Sovereign', values: { rarity: 'legendary', accentColor: '', staffLength: 1.96, crownWidth: 0.54, hasOrbitalRings: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Eclipse Rift Staff', values: { rarity: 'epic', accentColor: '#FF3B6B', staffLength: 1.76, crownWidth: 0.44, hasOrbitalRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crescent Spire', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.64, crownWidth: 0.48, hasOrbitalRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['void_mage_robe_hero', 'astral_spellbook_tome', 'obsidian_runic_dagger', 'arcane_crystal_potion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        makeVolumetricShellPair, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addCollider,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.48, 1.96, 1.72);
    const crownWidth = clamp(options.crownWidth, 0.32, 0.54, 0.42);
    const hasOrbitalRings = options.hasOrbitalRings !== undefined ? Boolean(options.hasOrbitalRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownWidth, hasOrbitalRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#353146', metal: '#4B5266', trim: '#A9B6C8', grip: '#3F2E3E', tassel: '#2F6FD6', glow: '#38B6FF' },
        epic: { wood: '#2B223A', metal: '#3B364C', trim: '#9B7EDB', grip: '#4A2C46', tassel: '#6C35A8', glow: '#B25CFF' },
        legendary: { wood: '#272033', metal: '#383C4A', trim: '#D4A24C', grip: '#4D303A', tassel: '#7D2C68', glow: '#A855F7' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totalLen: staffLength * S,
        rShaftBase: 0.022 * S,
        rShaftMid: 0.027 * S,
        rShaftTop: 0.036 * S,
        rGrip: 0.029 * S,
        yFerruleTip: -0.44 * staffLength * S,
        yPommel: -0.36 * staffLength * S,
        yGripBot: -0.17 * staffLength * S,
        yGripTop: 0.09 * staffLength * S,
        yNeckPlaque: 0.21 * staffLength * S,
        yChalice: 0.30 * staffLength * S,
        crownW: crownWidth * S,
        crownH: 0.28 * staffLength * S,
        coreY: 0.44 * staffLength * S,
        crownTopY: 0.58 * staffLength * S,
        rCore: Math.min(crownWidth * 0.16, 0.078) * S,
        rRing1: crownWidth * 0.34 * S,
        rRing2: crownWidth * 0.43 * S,
        prongThickX: 0.054 * S
    });

    const matWood = makeMat('mat_void_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoMode: 'cool'
    });
    const matMetal = makeMat('mat_void_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_void_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_void_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_void_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_void_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_void_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.35, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_void_wood) matByName.mat_void_wood.color.set(p.wood);
        if (matByName.mat_void_metal) matByName.mat_void_metal.color.set(p.metal);
        if (matByName.mat_void_trim) matByName.mat_void_trim.color.set(p.trim);
        if (matByName.mat_void_grip) matByName.mat_void_grip.color.set(p.grip);
        if (matByName.mat_void_tassel) matByName.mat_void_tassel.color.set(p.tassel);
        if (matByName.mat_void_core) {
            matByName.mat_void_core.color.set(g);
            setDayEmissive(matByName.mat_void_core, g, 0.42);
            setNightEmissive(matByName.mat_void_core, g, 1.55);
        }
        if (matByName.mat_void_halo) {
            matByName.mat_void_halo.color.set(g);
            setDayEmissive(matByName.mat_void_halo, g, 0.28);
            setNightEmissive(matByName.mat_void_halo, g, 0.95);
        }
    });

    // 1. Primary Tapered Staff Shaft
    const shaftGeo = makeLatheProfile([
        [0, L.yPommel - 0.02 * S],
        [L.rShaftBase * 0.95, L.yPommel],
        [L.rShaftBase, L.yGripBot - 0.04 * S],
        [L.rGrip * 0.92, L.yGripBot],
        [L.rGrip * 0.96, 0],
        [L.rGrip * 0.92, L.yGripTop],
        [L.rShaftMid, L.yNeckPlaque - 0.06 * S],
        [L.rShaftTop * 0.94, L.yNeckPlaque + 0.05 * S],
        [L.rShaftTop * 1.18, L.yChalice + 0.02 * S],
        [0, L.yChalice + 0.03 * S]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('staff_shaft_main', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Bottom Ferrule Spike & Counterweight Pommel
    const ferruleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.yFerruleTip],
        [L.rShaftBase * 0.72, L.yFerruleTip + 0.055 * S],
        [L.rShaftBase * 1.38, L.yPommel - 0.02 * S],
        [L.rShaftBase * 1.15, L.yPommel + 0.02 * S],
        [0, L.yPommel + 0.025 * S]
    ], 8)), 0.14);
    const ferruleMesh = markNamedPart(makeMesh('staff_ferrule_spike', ferruleGeo, matMetal));
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.yPommel - 0.035 * S],
        [L.rShaftBase * 1.65, L.yPommel - 0.02 * S],
        [L.rShaftBase * 1.85, L.yPommel + 0.008 * S],
        [L.rShaftBase * 1.32, L.yPommel + 0.042 * S],
        [0, L.yPommel + 0.045 * S]
    ], 12), 0.12);
    const pommelMesh = markNamedPart(makeMesh('staff_pommel_collar', pommelGeo, matTrim));
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    // Skinned Pommel Tassel (<= 0.15 m)
    const ringAnchorGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('staff_pommel_ring', ringAnchorGeo, matTrim);
    pommelRing.position.set(0, L.yFerruleTip + 0.028 * S, L.rShaftBase * 0.75);
    pommelRing.rotation.y = Math.PI * 0.5;
    animGroup.add(pommelRing);
    ringAnchorGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.yFerruleTip + 0.014 * S, L.rShaftBase * 0.90], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-42, 42], z: [-42, 42] }
    }));
    const tasselRig = makeSkinnedTube('staff_pommel_tassel', [
        [0, 0, 0],
        [0.008 * S, -0.068 * S, 0.012 * S],
        [0.014 * S, -0.142 * S, 0.018 * S]
    ], [0.015 * S, 0.024 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tasselRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 3. Ergonomic Spiral-Wrapped Grip & Bolster Rings
    const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 0.96, L.yGripBot + 0.015 * S, L.yGripTop - 0.015 * S, {
        turns: 7, samples: 84, thickness: 0.007 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrapMesh = markNamedPart(makeMesh('staff_grip_wrap', gripWrapGeo, matGrip));
    animGroup.add(gripWrapMesh);
    gripWrapGeo.dispose();

    for (const [tag, by] of [['bot', L.yGripBot], ['top', L.yGripTop]]) {
        const bolGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.022 * S],
            [L.rGrip * 1.28, -0.016 * S],
            [L.rGrip * 1.46, 0],
            [L.rGrip * 1.28, 0.016 * S],
            [0, 0.022 * S]
        ], 12), 0.12);
        const bolMesh = makeMesh(`staff_grip_bolster_${tag}`, bolGeo, matTrim);
        bolMesh.position.set(0, by, 0);
        animGroup.add(bolMesh);
        bolGeo.dispose();
    }

    // 4. Sculpted Arcane Neck Housing + 256px Void Sigil Decals (Front & Back)
    const neckHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.125 * S, 0.092 * S, 0.015 * S, 2, 2.45), 0.12);
    const neckHousing = markNamedPart(makeMesh('staff_neck_housing', neckHousingGeo, matMetal));
    neckHousing.position.set(0, L.yNeckPlaque, 0);
    animGroup.add(neckHousing);
    neckHousingGeo.dispose();

    for (const [tag, sy] of [['lo', -0.068 * S], ['hi', 0.068 * S]]) {
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.024 * S, 0.108 * S, 0.008 * S, 2, 2.5), 0.12);
        const band = makeMesh(`staff_neck_band_${tag}`, bandGeo, matTrim);
        band.position.set(0, L.yNeckPlaque + sy, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    const sigilMat = makeCanvasDecal('mat_void_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C1628';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.5);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.16, w * 0.84, h * 0.5);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.84, w * 0.16, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.08, h * 0.22, 0, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.24, metalness: 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('staff_neck_sigil_f', neckHousing, sigilMat, [0.062 * S, 0.082 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('staff_neck_sigil_b', neckHousing, sigilMat, [0.062 * S, 0.082 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 5. Oversized Void Crown: Sculpted Chalice + Asymmetric Crescent Prongs + Lateral Ribs
    const hw = L.crownW * 0.5;
    const chaliceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.56, 0.048 * S], [-hw * 0.42, -0.025 * S], [-hw * 0.24, -0.056 * S],
        [hw * 0.24, -0.056 * S], [hw * 0.42, -0.025 * S], [hw * 0.56, 0.048 * S],
        [hw * 0.36, 0.072 * S], [0, 0.032 * S], [-hw * 0.36, 0.072 * S]
    ], L.prongThickX * 1.48, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const chaliceMesh = markNamedPart(makeMesh('staff_chalice_base', chaliceGeo, matTrim));
    chaliceMesh.position.set(0, L.yChalice, 0);
    animGroup.add(chaliceMesh);
    chaliceGeo.dispose();

    // Lateral chalice fins (+X / -X) for full 360-degree silhouette volume
    for (const sx of [-1, 1]) {
        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.095 * S, 0.058 * S, 0.014 * S, 2, 2.5, 0.72), 0.12);
        const finMesh = makeMesh(`staff_chalice_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matMetal);
        finMesh.position.set(sx * (L.prongThickX * 0.85), L.yChalice + 0.024 * S, 0);
        finMesh.rotation.z = -sx * 0.38;
        animGroup.add(finMesh);
        finGeo.dispose();
    }

    // Tall primary +Z crescent prong (macro asymmetry: sweeps higher over the apex)
    const ch = L.crownH;
    const prongFGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [hw * 0.22, -0.018 * S],
        [hw * 0.76, ch * 0.18],
        [hw * 1.06, ch * 0.48],
        [hw * 0.94, ch * 0.82],
        [hw * 0.34, ch * 1.06],
        [hw * 0.12, ch * 0.94],
        [hw * 0.62, ch * 0.74],
        [hw * 0.74, ch * 0.48],
        [hw * 0.50, ch * 0.22],
        [hw * 0.06, 0.025 * S]
    ], L.prongThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const prongF = markNamedPart(makeMesh('staff_prong_main_f', prongFGeo, matMetal));
    prongF.position.set(0, L.yChalice, 0);
    animGroup.add(prongF);
    prongFGeo.dispose();

    // Shorter, broader -Z counter-crescent prong (asymmetric silhouette balance)
    const prongBGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.06, 0.025 * S],
        [-hw * 0.50, ch * 0.20],
        [-hw * 0.74, ch * 0.45],
        [-hw * 0.66, ch * 0.70],
        [-hw * 0.38, ch * 0.82],
        [-hw * 0.62, ch * 0.90],
        [-hw * 0.98, ch * 0.70],
        [-hw * 1.04, ch * 0.42],
        [-hw * 0.76, ch * 0.16],
        [-hw * 0.22, -0.018 * S]
    ], L.prongThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const prongB = markNamedPart(makeMesh('staff_prong_main_b', prongBGeo, matMetal));
    prongB.position.set(0, L.yChalice, 0);
    animGroup.add(prongB);
    prongBGeo.dispose();

    // Brass prong spine clasps & embedded crystal studs
    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.14);
    for (const [tag, sz, hFrac] of [['f', 1, 0.48], ['b', -1, 0.44]]) {
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.prongThickX * 1.24, 0.052 * S, 0.068 * S, 0.012 * S, 2, 2.5), 0.12);
        const clasp = makeMesh(`staff_prong_clasp_${tag}`, claspGeo, matTrim);
        clasp.position.set(0, L.yChalice + ch * hFrac, sz * hw * 0.89);
        animGroup.add(clasp);
        claspGeo.dispose();

        const stud = makeMesh(`staff_prong_gem_${tag}`, studGeo, matCore, false);
        stud.position.set(0, L.yChalice + ch * hFrac, sz * (hw * 0.89 + 0.030 * S));
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Curved lateral rib arcs (+/-X) cradling the lower void core
    for (const sx of [-1, 1]) {
        const arcGeo = makeTaperedTube([
            [sx * 0.032 * S, L.yChalice + 0.015 * S, 0],
            [sx * hw * 0.56, L.yChalice + ch * 0.26, 0],
            [sx * hw * 0.62, L.yChalice + ch * 0.54, 0],
            [sx * hw * 0.36, L.yChalice + ch * 0.72, 0]
        ], [0.020 * S, 0.018 * S, 0.014 * S, 0.008 * S], 14, 8, { profile: 'd_trim' });
        const arcMesh = makeMesh(`staff_lateral_rib_${sx > 0 ? 'l' : 'r'}`, arcGeo, matTrim);
        animGroup.add(arcMesh);
        arcGeo.dispose();
    }

    // Chunky domed chalice rivets
    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`staff_chalice_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.prongThickX * 0.74), L.yChalice + 0.004 * S, sz * hw * 0.34);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 6. Levitating Void Singularity Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)), 0.16);
    const volPair = makeVolumetricShellPair('void_singularity', coreGeo, matCore, matHalo, {
        coreScale: 0.72, gltfSafeOpaqueCore: true
    });
    volPair.coreMesh.userData.allowFloat = true;
    volPair.haloMesh.userData.allowFloat = true;
    corePivot.add(volPair.group);

    // 3 orbiting faceted void shards inside core_pivot
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)), 0.15);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + 0.4;
        const rOrb = L.rCore * 1.48;
        const shard = makeMesh(`void_core_shard_${i + 1}`, shardGeo, matMetal, false);
        shard.position.set(Math.cos(ang) * rOrb, (i - 1) * 0.024 * S, Math.sin(ang) * rOrb);
        shard.scale.set(0.65, 1.45, 0.65);
        shard.rotation.set(0.35 * i, ang, 0.28);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // 7. Counter-Rotating Orbital Rune Rings (hasOrbitalRings structure knob)
    if (hasOrbitalRings) {
        const buildOrbitalRing = (pivotName, offsetName, radius, tubeR, tiltRot, spinRpm, ringMat) => {
            const rPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.coreY, 0], {
                role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
                idleMotion: { spinRpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
            }));
            const rOffset = makeOffsetGroup(rPivot, offsetName, { rot: tiltRot });
            const pts = [];
            const segs = 20;
            for (let i = 0; i < segs; i++) {
                const a = (i / segs) * Math.PI * 2;
                pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
            }
            const ringGeo = makeTaperedTube(pts, tubeR, segs, 6, { closed: true, profile: 'd_trim' });
            const ringMesh = makeMesh(`${pivotName}_halo`, ringGeo, ringMat, false);
            ringMesh.userData.allowFloat = true;
            rOffset.add(ringMesh);
            ringGeo.dispose();

            const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(tubeR * 1.9, 0)), 0.14);
            for (let k = 0; k < 4; k++) {
                const a = (k / 4) * Math.PI * 2;
                const node = makeMesh(`${pivotName}_rune_${k + 1}`, nodeGeo, k % 2 === 0 ? matCore : matMetal, false);
                node.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius);
                node.userData.allowFloat = true;
                rOffset.add(node);
            }
            nodeGeo.dispose();
        };

        buildOrbitalRing('ring_1_pivot', 'ring_1_offset', L.rRing1, 0.0085 * S, [0.46, 0, 0.30], 22, matTrim);
        buildOrbitalRing('ring_2_pivot', 'ring_2_offset', L.rRing2, 0.0075 * S, [-0.52, 0, -0.34], -15, matMetal);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.yGripBot * 0.68, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_void_staff_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_void_staff_crown', type: 'sphere', parentNode: animGroup,
        center: [0, L.coreY, 0], radius: L.crownW * 0.56, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}