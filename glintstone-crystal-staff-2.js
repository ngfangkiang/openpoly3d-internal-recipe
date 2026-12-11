// Asset: glintstone_crystal_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center
// Sculpted vinyl_chibi glintstone catalyst with volumetric core_pivot, orbital rings, and skinned tassel.

export const meta = {
    id: 'glintstone_crystal_staff',
    name: 'Glintstone Crystal Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_catalyst'],
    sceneTags: ['weapon', 'staff', 'arcane', 'mage', 'crystal', 'glintstone', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.45, max: 1.95, step: 0.05 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.02 },
        crownStyle: { type: 'select', group: 'structure', default: 'astral_rings', options: ['astral_rings', 'twin_crescent', 'spire_cage'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Academy Glintstone Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.72, crownWidth: 0.36, crownStyle: 'astral_rings', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Spire Rod', values: { rarity: 'rare', accentColor: '', staffLength: 1.48, crownWidth: 0.28, crownStyle: 'spire_cage', nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Archmage Astral Scepter', values: { rarity: 'legendary', accentColor: '', staffLength: 1.92, crownWidth: 0.44, crownStyle: 'astral_rings', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lunar Glintstone Night', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.76, crownWidth: 0.38, crownStyle: 'astral_rings', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Crescent Catalyst', values: { rarity: 'epic', accentColor: '#FF3B6B', staffLength: 1.64, crownWidth: 0.42, crownStyle: 'twin_crescent', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['astral_mage_hat', 'arcane_spellbook_tome', 'glintstone_mana_flask', 'vinyl_academy_mage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeVolumetricShellPair,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.45, 1.95, 1.72);
    const crownWidth = clamp(options.crownWidth, 0.28, 0.46, 0.36);
    const crownStyle = pick(options.crownStyle, ['astral_rings', 'twin_crescent', 'spire_cage'], 'astral_rings');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownWidth, crownStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#5A4638', metal: '#A8B6C6', coreMetal: '#323946', grip: '#3A465C', cloth: '#2F6FD6', crystal: '#35C8FF' },
        epic: { wood: '#43354C', metal: '#C6B4D8', coreMetal: '#262436', grip: '#35263E', cloth: '#7C4DFF', crystal: '#80E5FF' },
        legendary: { wood: '#4E3828', metal: '#D4A24C', coreMetal: '#2B3242', grip: '#273A5C', cloth: '#1F5FC4', crystal: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const totalH = staffLength * S;
    const crownH = totalH * 0.30;
    const gripLen = 0.28 * S;
    const upperShaftLen = totalH * 0.34;
    const lowerShaftLen = totalH - crownH - gripLen - upperShaftLen;

    const L = strictLayout({
        S,
        totalH,
        gripLen,
        rGrip: 0.026 * S,
        rShaft: 0.022 * S,
        upperShaftLen,
        lowerShaftLen,
        crownH,
        crownW: crownWidth * S,
        crownThickX: 0.064 * S,
        crownBaseY: gripLen * 0.5 + upperShaftLen,
        buttTopY: -gripLen * 0.5,
        buttBotY: -gripLen * 0.5 - lowerShaftLen,
        rCore: clamp(crownWidth * 0.24, 0.068, 0.11, 0.086) * S,
        rRing1: crownWidth * 0.44 * S,
        rRing2: crownWidth * 0.36 * S
    });

    const matWood = makeMat('mat_staff_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_staff_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCoreMetal = makeMat('mat_staff_core_metal', 'metal_hardware', {
        color: pal.coreMetal, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_staff_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_staff_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.10, metalness: 0.14,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.42,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_staff_halo', 'glass_clear', {
        color: crystalHex, roughness: 0.08, metalness: 0.06,
        transparent: true, opacity: nightMode ? 0.32 : 0.20, depthWrite: false,
        emissive: crystalHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.25,
        nightEmissive: crystalHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerMaterialEffect(matCrystal, { pulseHz: 1.4, pulseAmpRange: [0.35, 1.55] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_staff_wood) matByName.mat_staff_wood.color.set(p.wood);
        if (matByName.mat_staff_metal) matByName.mat_staff_metal.color.set(p.metal);
        if (matByName.mat_staff_core_metal) matByName.mat_staff_core_metal.color.set(p.coreMetal);
        if (matByName.mat_staff_grip) matByName.mat_staff_grip.color.set(p.grip);
        if (matByName.mat_staff_cloth) matByName.mat_staff_cloth.color.set(p.cloth);
        if (matByName.mat_staff_crystal) {
            matByName.mat_staff_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_staff_crystal, cHex, 0.42);
            setNightEmissive(matByName.mat_staff_crystal, cHex, 1.55);
        }
        if (matByName.mat_staff_halo) {
            matByName.mat_staff_halo.color.set(cHex);
            matByName.mat_staff_halo.opacity = applied.nightMode ? 0.32 : 0.20;
            setDayEmissive(matByName.mat_staff_halo, cHex, 0.25);
            setNightEmissive(matByName.mat_staff_halo, cHex, 0.95);
        }
    });

    // 1. Ergonomic Primary Grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matCrystal }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'staff_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted Lower Shaft + Offhand Grip Sleeve + Weighted Butt Finial
    const lowSpan = L.lowerShaftLen;
    const lowerShaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 0.72, 0.015 * S],
        [L.rShaft * 0.88, lowSpan * 0.16],
        [L.rShaft * 0.82, lowSpan * 0.34],
        [L.rShaft * 1.04, lowSpan * 0.46],
        [L.rShaft * 0.94, lowSpan * 0.72],
        [L.rShaft * 1.12, lowSpan * 0.92],
        [L.rShaft * 1.05, lowSpan],
        [0, lowSpan]
    ], 14);
    const lowerShaft = markNamedPart(makeMesh('staff_lower_shaft', lowerShaftGeo, matWood));
    lowerShaft.position.set(0, L.buttBotY, 0);
    animGroup.add(lowerShaft);
    lowerShaftGeo.dispose();

    const offhandY = -L.gripLen * 0.5 - lowSpan * 0.30;
    const offhandSleeveGeo = makeLatheProfile([
        [0, -0.095 * S],
        [L.rShaft * 1.14, -0.092 * S],
        [L.rShaft * 1.22, -0.060 * S],
        [L.rShaft * 1.16, 0],
        [L.rShaft * 1.22, 0.060 * S],
        [L.rShaft * 1.14, 0.092 * S],
        [0, 0.095 * S]
    ], 14);
    const offhandSleeve = markNamedPart(makeMesh('staff_offhand_grip', offhandSleeveGeo, matGrip));
    offhandSleeve.position.set(0, offhandY, 0);
    animGroup.add(offhandSleeve);
    offhandSleeveGeo.dispose();

    const buttFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.095 * S],
        [0.014 * S, -0.080 * S],
        [0.036 * S, -0.035 * S],
        [0.044 * S, 0.008 * S],
        [0.032 * S, 0.045 * S],
        [0.026 * S, 0.085 * S],
        [0, 0.090 * S]
    ], 12), 0.14);
    const buttFerrule = markNamedPart(makeMesh('staff_butt_ferrule', buttFerruleGeo, matMetal));
    buttFerrule.position.set(0, L.buttBotY + 0.015 * S, 0);
    animGroup.add(buttFerrule);
    buttFerruleGeo.dispose();

    const buttGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.16);
    buttGemGeo.scale(0.85, 1.45, 0.85);
    const buttGem = makeMesh('staff_butt_crystal', buttGemGeo, matCrystal, false);
    buttGem.position.set(0, L.buttBotY - 0.088 * S, 0);
    animGroup.add(buttGem);
    buttGemGeo.dispose();

    // 3. Sculpted Upper Shaft + Stepped Arcane Sconce Collar & Medallion Decal
    const upSpan = L.upperShaftLen;
    const upperShaftGeo = makeLatheProfile([
        [0, -0.015 * S],
        [L.rShaft * 1.10, 0],
        [L.rShaft * 0.96, upSpan * 0.25],
        [L.rShaft * 1.06, upSpan * 0.52],
        [L.rShaft * 1.24, upSpan * 0.80],
        [L.rShaft * 1.55, upSpan * 0.95],
        [L.rShaft * 1.45, upSpan + 0.015 * S],
        [0, upSpan + 0.015 * S]
    ], 14);
    const upperShaft = markNamedPart(makeMesh('staff_upper_shaft', upperShaftGeo, matWood));
    upperShaft.position.set(0, L.gripLen * 0.5, 0);
    animGroup.add(upperShaft);
    upperShaftGeo.dispose();

    const midBandY = L.gripLen * 0.5 + upSpan * 0.52;
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036 * S],
        [L.rShaft * 1.38, -0.032 * S],
        [L.rShaft * 1.62, 0],
        [L.rShaft * 1.38, 0.032 * S],
        [0, 0.036 * S]
    ], 12), 0.12);
    const midBand = makeMesh('staff_mid_collar', midBandGeo, matMetal);
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const collarY = L.crownBaseY;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.068 * S],
        [0.036 * S, -0.062 * S],
        [0.058 * S, -0.025 * S],
        [0.072 * S, 0.018 * S],
        [0.056 * S, 0.056 * S],
        [0.044 * S, 0.078 * S],
        [0, 0.082 * S]
    ], 14), 0.15);
    const collarMesh = markNamedPart(makeMesh('staff_crown_collar', collarGeo, matMetal));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.076 * S, 0.086 * S, 0.014 * S, 2, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('staff_collar_plaque', plaqueGeo, matCoreMetal));
    plaqueMesh.position.set(0, collarY + 0.006 * S, 0);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const runeDecalMat = makeCanvasDecal('mat_staff_rune_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.coreMetal;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = crystalHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.74, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.26, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = crystalHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.28, nightEmissive: crystalHex, nightEmissiveIntensity: 0.8, nightUseAccent: true });

    mountSurfaceDecal('staff_seal_front', plaqueMesh, runeDecalMat, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('staff_seal_back', plaqueMesh, runeDecalMat, [0.056 * S, 0.056 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric Academy Ribbon Tassel suspended beneath crown collar (<= 0.16 m)
    const tasselRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const tasselRing = makeMesh('staff_tassel_ring', tasselRingGeo, matMetal);
    tasselRing.position.set(0.044 * S, collarY - 0.052 * S, -0.012 * S);
    tasselRing.rotation.y = Math.PI * 0.35;
    animGroup.add(tasselRing);
    tasselRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0.048 * S, collarY - 0.062 * S, -0.012 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tasselRig = makeSkinnedTube('staff_academy_tassel', [
        [0, 0, 0],
        [0.014 * S, -0.072 * S, -0.012 * S],
        [0.022 * S, -0.148 * S, -0.020 * S]
    ], [0.015 * S, 0.024 * S, 0.010 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tasselRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 4. Hero Arcane Crown Cradle (Chunky Big-Medium-Small Silhouette)
    const coreCenterY = collarY + L.crownH * 0.56;
    const hw = L.crownW * 0.5;
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const prongPts = [
            [sz * 0.028 * S, 0.02 * S],
            [sz * hw * 0.58, 0.045 * S],
            [sz * hw * 0.96, L.crownH * 0.36],
            [sz * hw * 1.02, L.crownH * 0.62],
            [sz * hw * 0.72, L.crownH * 0.86],
            [sz * hw * 0.56, L.crownH * 0.80],
            [sz * hw * 0.76, L.crownH * 0.56],
            [sz * hw * 0.68, L.crownH * 0.34],
            [sz * hw * 0.38, 0.095 * S],
            [sz * 0.018 * S, 0.068 * S]
        ];
        if (sz < 0) prongPts.reverse();
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, L.crownThickX * 0.78, 0.010 * S, {
            axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
        }), 0.15);
        const prongMesh = markNamedPart(makeMesh(`staff_crown_prong_${tag}`, prongGeo, matMetal));
        prongMesh.position.set(0, collarY, 0);
        animGroup.add(prongMesh);
        prongGeo.dispose();

        const innerArchGeo = makeTaperedTube([
            [0, collarY + 0.045 * S, sz * 0.032 * S],
            [0, collarY + L.crownH * 0.28, sz * hw * 0.62],
            [0, collarY + L.crownH * 0.58, sz * hw * 0.68],
            [0, collarY + L.crownH * 0.78, sz * hw * 0.42]
        ], [0.018 * S, 0.016 * S, 0.014 * S, 0.010 * S], 12, 8, { profile: 'd_trim' });
        animGroup.add(makeMesh(`staff_inner_arch_${tag}`, innerArchGeo, matCoreMetal));
        innerArchGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`crown_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matCoreMetal);
            riv.position.set(sx * (L.crownThickX * 0.40), collarY + L.crownH * 0.34, sz * hw * 0.82);
            animGroup.add(riv);
        }
    }

    // Side structural clasps on ±X for rich 360-degree silhouette
    for (const sx of [-1, 1]) {
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.092 * S, 0.044 * S, 0.010 * S, 2, 2.4));
        const clasp = makeMesh(`collar_side_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matMetal);
        clasp.position.set(sx * 0.056 * S, collarY + 0.012 * S, 0);
        animGroup.add(clasp);
        claspGeo.dispose();

        const stud = makeMesh(`collar_side_stud_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matCrystal, false);
        stud.position.set(sx * 0.074 * S, collarY + 0.012 * S, 0);
        animGroup.add(stud);
    }

    // 5. Central Volumetric Glintstone Crystal Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.4 }
    }));

    const mainCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    mainCrystalGeo.scale(0.82, 1.65, 0.82);
    const coreShells = makeVolumetricShellPair('glintstone_core', mainCrystalGeo, matCrystal, matHalo, {
        coreScale: 0.84, gltfSafeOpaqueCore: true
    });
    coreShells.coreMesh.userData.allowFloat = true;
    coreShells.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShells.group);
    mainCrystalGeo.dispose();

    const shardConfigs = [
        { pos: [0.048 * S, -0.025 * S, 0.028 * S], rot: [0.22, 0.4, -0.34], sc: [0.42, 0.88, 0.42] },
        { pos: [-0.046 * S, 0.022 * S, -0.026 * S], rot: [-0.24, -0.5, 0.36], sc: [0.38, 0.78, 0.38] },
        { pos: [0.015 * S, 0.068 * S, -0.036 * S], rot: [-0.32, 0.25, -0.14], sc: [0.32, 0.66, 0.32] }
    ];
    for (const [idx, cfg] of shardConfigs.entries()) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.72, 0)), 0.16);
        shardGeo.scale(cfg.sc[0], cfg.sc[1], cfg.sc[2]);
        const shard = makeMesh(`glintstone_shard_${idx + 1}`, shardGeo, matCrystal, false);
        shard.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        shard.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
        shardGeo.dispose();
    }

    // 6. Structure Knob Variations (crownStyle)
    let crownTopY = collarY + L.crownH * 0.94;

    if (crownStyle === 'astral_rings') {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.42, 0, 0.28] });
        const ring1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing1, 0.011 * S, 8, 28), 0.12);
        const ring1Mesh = makeMesh('astral_ring_outer', ring1Geo, matMetal);
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(ring1Mesh);
        ring1Geo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.15);
            const orb = makeMesh(`astral_node_outer_${i + 1}`, orbGeo, matCrystal, false);
            orb.position.set(Math.cos(ang) * L.rRing1, Math.sin(ang) * L.rRing1, 0);
            orb.userData.allowFloat = true;
            ring1Off.add(orb);
            orbGeo.dispose();
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.36, 0.55, -0.24] });
        const ring2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, 0.009 * S, 8, 24), 0.12);
        const ring2Mesh = makeMesh('astral_ring_inner', ring2Geo, matCoreMetal);
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(ring2Mesh);
        ring2Geo.dispose();

        crownTopY = Math.max(crownTopY, coreCenterY + L.rRing1 + 0.04 * S);
    } else if (crownStyle === 'twin_crescent') {
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const wingPts = [
                [sz * hw * 0.56, L.crownH * 0.52],
                [sz * hw * 1.18, L.crownH * 0.68],
                [sz * hw * 1.08, L.crownH * 1.04],
                [sz * hw * 0.62, L.crownH * 1.12],
                [sz * hw * 0.86, L.crownH * 0.88],
                [sz * hw * 0.72, L.crownH * 0.66]
            ];
            if (sz < 0) wingPts.reverse();
            const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.crownThickX * 0.56, 0.009 * S, {
                axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
            }), 0.16);
            const wingMesh = makeMesh(`crescent_horn_${tag}`, wingGeo, matMetal);
            wingMesh.position.set(0, collarY, 0);
            animGroup.add(wingMesh);
            wingGeo.dispose();

            const gemTip = makeMesh(`crescent_gem_${tag}`, rivetGeo, matCrystal, false);
            gemTip.scale.set(1.3, 1.3, 1.3);
            gemTip.position.set(0, collarY + L.crownH * 0.82, sz * hw * 1.06);
            animGroup.add(gemTip);
        }
        crownTopY = collarY + L.crownH * 1.14;
    } else {
        const apexY = collarY + L.crownH * 1.08;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const ribGeo = makeTaperedTube([
                [ca * 0.044 * S, collarY + 0.035 * S, sa * 0.044 * S],
                [ca * hw * 0.72, collarY + L.crownH * 0.45, sa * hw * 0.72],
                [ca * hw * 0.54, collarY + L.crownH * 0.82, sa * hw * 0.54],
                [0, apexY, 0]
            ], [0.015 * S, 0.014 * S, 0.012 * S, 0.009 * S], 14, 8, { profile: 'd_trim' });
            animGroup.add(makeMesh(`spire_cage_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();
        }
        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.025 * S],
            [0.030 * S, 0],
            [0.018 * S, 0.055 * S],
            [0.006 * S, 0.115 * S],
            [0, 0.125 * S]
        ], 10), 0.15);
        const finial = makeMesh('spire_apex_finial', finialGeo, matMetal);
        finial.position.set(0, apexY - 0.012 * S, 0);
        animGroup.add(finial);
        finialGeo.dispose();

        crownTopY = apexY + 0.12 * S;
    }

    rivetGeo.dispose();

    // 7. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, crownTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}