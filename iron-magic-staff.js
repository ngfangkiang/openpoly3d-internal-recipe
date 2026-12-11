// Asset: iron_magic_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi forged-iron arcane staff with faceted volumetric crystal core, counter-rotating astrolabe rings & skinned banner tassel.
export const meta = {
    id: 'iron_magic_staff',
    name: 'Iron Magic Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_focus'],
    sceneTags: ['weapon', 'staff', 'magic', 'iron', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.75, min: 1.45, max: 2.05, step: 0.10 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        hasGyroRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Iron Grandstaff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.75, crownWidth: 0.34, hasGyroRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Iron Rod', values: { rarity: 'rare', accentColor: '', staffLength: 1.45, crownWidth: 0.26, hasGyroRings: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Archmage Astrolabe Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 2.05, crownWidth: 0.44, hasGyroRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Void-Runed Nightstaff', values: { rarity: 'epic', accentColor: '#FF3B6B', staffLength: 1.85, crownWidth: 0.36, hasGyroRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Battle Scepter', values: { rarity: 'epic', accentColor: '#FF9E2C', staffLength: 1.65, crownWidth: 0.42, hasGyroRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arcane_spellbook_tome', 'wizard_pointed_hat', 'mana_crystal_potion', 'iron_mage_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeVolumetricShellPair, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerMaterialEffect,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.45, 2.05, 1.75);
    const crownWidth = clamp(options.crownWidth, 0.26, 0.44, 0.34);
    const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownWidth, hasGyroRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { iron: '#434C58', steel: '#9AA8B8', brass: '#8E99A8', grip: '#4A3222', cloth: '#2F6FD6', glow: '#00E5FF' },
        epic: { iron: '#363C4A', steel: '#8B96AC', brass: '#A98A56', grip: '#3A2838', cloth: '#6C3FA8', glow: '#B36BFF' },
        legendary: { iron: '#3A414A', steel: '#B4C0CE', brass: '#D4A24C', grip: '#5A3A22', cloth: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = staffLength * S;
    const buttY = -totalLen * 0.41;
    const crownBaseY = totalLen * 0.27;
    const crownH = totalLen * 0.32;
    const crownW = crownWidth * S;
    const offhandY = Math.max(buttY + 0.26 * S, -0.34 * S);

    const L = strictLayout({
        S, totalLen, buttY, crownBaseY, crownH, crownW, offhandY,
        rShaft: 0.022 * S,
        rGrip: 0.025 * S,
        gripHalfLen: 0.135 * S,
        coreY: crownBaseY + crownH * 0.50,
        rCore: crownW * 0.18,
        rRingInner: crownW * 0.26,
        rRingOuter: crownW * 0.33,
        tipY: crownBaseY + crownH + 0.04 * S
    });

    const matIron = makeMat('mat_staff_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_staff_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_staff_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_staff_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_staff_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_staff_halo', 'glass_clear', {
        color: glowHex, roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: nightMode ? 0.34 : 0.22, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 1.4, pulseAmpRange: [0.82, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_iron) matByName.mat_staff_iron.color.set(p.iron);
        if (matByName.mat_staff_steel) matByName.mat_staff_steel.color.set(p.steel);
        if (matByName.mat_staff_brass) matByName.mat_staff_brass.color.set(p.brass);
        if (matByName.mat_staff_grip) matByName.mat_staff_grip.color.set(p.grip);
        if (matByName.mat_staff_cloth) matByName.mat_staff_cloth.color.set(p.cloth);
        if (matByName.mat_staff_gem) {
            matByName.mat_staff_gem.color.set(g);
            setDayEmissive(matByName.mat_staff_gem, g, 0.42);
            setNightEmissive(matByName.mat_staff_gem, g, 1.55);
        }
        if (matByName.mat_staff_halo) {
            matByName.mat_staff_halo.color.set(g);
            matByName.mat_staff_halo.opacity = applied.nightMode ? 0.34 : 0.22;
            setDayEmissive(matByName.mat_staff_halo, g, 0.30);
            setNightEmissive(matByName.mat_staff_halo, g, 1.15);
        }
    });

    // 1. Primary Forged Iron Shaft (watertight lathe with stepped swells for strong silhouette)
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.buttY + 0.04 * S],
        [L.rShaft * 1.15, L.buttY + 0.06 * S],
        [L.rShaft * 0.92, L.offhandY - 0.09 * S],
        [L.rShaft * 1.04, L.offhandY],
        [L.rShaft * 0.90, -L.gripHalfLen - 0.03 * S],
        [L.rGrip * 0.96, -L.gripHalfLen],
        [L.rGrip * 1.02, 0],
        [L.rGrip * 0.96, L.gripHalfLen],
        [L.rShaft * 0.94, L.gripHalfLen + 0.04 * S],
        [L.rShaft * 1.08, L.crownBaseY - 0.14 * S],
        [L.rShaft * 1.45, L.crownBaseY - 0.05 * S],
        [L.rShaft * 1.75, L.crownBaseY],
        [0, L.crownBaseY + 0.015 * S]
    ], 12, null, 38), 0.12);
    animGroup.add(markNamedPart(makeMesh('staff_iron_shaft', shaftGeo, matIron)));
    shaftGeo.dispose();

    // 2. Primary Ergonomic Spiral Leather Grip (centered strictly at [0, 0, 0]) + Bolster Collars
    const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 0.98, -L.gripHalfLen, L.gripHalfLen, {
        turns: 7, samples: 84, thickness: 0.0065 * S, width: 0.024 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('staff_primary_grip', gripWrapGeo, matGrip)));
    gripWrapGeo.dispose();

    for (const [idx, sy] of [-1, 1].entries()) {
        const yCollar = sy * (L.gripHalfLen + 0.016 * S);
        const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yCollar - 0.024 * S],
            [L.rShaft * 1.05, yCollar - 0.024 * S],
            [L.rGrip * 1.44, yCollar - 0.010 * S],
            [L.rGrip * 1.48, yCollar + 0.010 * S],
            [L.rShaft * 1.05, yCollar + 0.024 * S],
            [0, yCollar + 0.024 * S]
        ], 12, null, 36), 0.14);
        animGroup.add(makeMesh(`staff_grip_bolster_${idx === 0 ? 'bot' : 'top'}`, colGeo, matBrass));
        colGeo.dispose();
    }

    // Offhand Leather Wrap & Iron Clamp Rings
    const offWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.02, L.offhandY - 0.08 * S, L.offhandY + 0.08 * S, {
        turns: 4.5, samples: 56, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('staff_offhand_grip', offWrapGeo, matGrip)));
    offWrapGeo.dispose();

    for (const [idx, sy] of [-1, 1].entries()) {
        const ry = L.offhandY + sy * 0.088 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, ry - 0.014 * S], [L.rShaft * 1.36, ry - 0.012 * S],
            [L.rShaft * 1.42, ry], [L.rShaft * 1.36, ry + 0.012 * S], [0, ry + 0.014 * S]
        ], 10, null, 36), 0.12);
        animGroup.add(makeMesh(`staff_offhand_ring_${idx === 0 ? 'bot' : 'top'}`, bandGeo, matSteel));
        bandGeo.dispose();
    }

    // 3. Lower Forged Counterweight Finial & Butt Fins
    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.buttY - 0.085 * S],
        [L.rShaft * 0.65, L.buttY - 0.035 * S],
        [L.rShaft * 1.75, L.buttY + 0.025 * S],
        [L.rShaft * 1.55, L.buttY + 0.075 * S],
        [L.rShaft * 1.15, L.buttY + 0.11 * S],
        [0, L.buttY + 0.115 * S]
    ], 10, null, 32), 0.14);
    animGroup.add(markNamedPart(makeMesh('staff_butt_finial', buttCapGeo, matIron)));
    buttCapGeo.dispose();

    const buttFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.010 * S, -0.045 * S], [0.056 * S, -0.010 * S],
        [0.048 * S, 0.042 * S], [0.010 * S, 0.068 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`staff_butt_fin_${i + 1}`, buttFinGeo, matSteel);
        fin.position.set(0, L.buttY + 0.045 * S, 0);
        fin.rotation.y = i * Math.PI * 0.5;
        animGroup.add(fin);
    }
    buttFinGeo.dispose();

    const buttGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
    const buttGem = makeMesh('staff_butt_gem', buttGemGeo, matGem, false);
    buttGem.position.set(0, L.buttY - 0.082 * S, 0);
    animGroup.add(buttGem);
    buttGemGeo.dispose();

    // 4. Upper Lantern Neck Bolster, Recessed Rune Shoulder & Canvas Sigils
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.crownBaseY - 0.10 * S],
        [L.rShaft * 1.65, L.crownBaseY - 0.08 * S],
        [L.rShaft * 2.25, L.crownBaseY - 0.04 * S],
        [L.rShaft * 2.10, L.crownBaseY + 0.005 * S],
        [0, L.crownBaseY + 0.01 * S]
    ], 12, null, 34), 0.14);
    animGroup.add(markNamedPart(makeMesh('staff_neck_bolster', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const shoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.108 * S, 0.118 * S, 0.020 * S, 2, 2.55), 0.12);
    const shoulderMesh = markNamedPart(makeMesh('staff_crown_shoulder', shoulderGeo, matIron));
    shoulderMesh.position.set(0, L.crownBaseY + 0.028 * S, 0);
    animGroup.add(shoulderMesh);
    shoulderGeo.dispose();

    const sealMat = makeCanvasDecal('mat_staff_rune_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.26, metalness: 0.32, clipCircle: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.0 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.0, nightUseAccent: true
    });
    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`staff_rune_seal_${face === '+x' ? 'l' : 'r'}`, shoulderMesh, sealMat, [0.068 * S, 0.068 * S], {
            face, shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 5. Four Sculpted Forged-Iron Cradle Prongs (mounted at 45 deg diagonals for open front_34 & clear decals)
    const prOutU = L.crownW * 0.50;
    const prTipU = L.crownW * 0.21;
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.022 * S, -0.015 * S],
        [prOutU * 0.68, L.crownH * 0.14],
        [prOutU, L.crownH * 0.46],
        [prOutU * 0.84, L.crownH * 0.78],
        [prTipU, L.crownH * 0.98],
        [prTipU - 0.018 * S, L.crownH * 0.90],
        [prOutU * 0.66, L.crownH * 0.70],
        [prOutU - 0.034 * S, L.crownH * 0.46],
        [prOutU * 0.48, L.crownH * 0.19],
        [0.016 * S, 0.042 * S]
    ], 0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);

    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const prongTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, 0.034 * S, 0.008 * S, 2, 2.5), 0.12);

    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const prong = makeMesh(`staff_iron_prong_${i + 1}`, prongGeo, matIron);
        prong.position.set(0, L.crownBaseY + 0.02 * S, 0);
        prong.rotation.y = ang;
        animGroup.add(prong);

        const rKnuckle = prOutU * 0.92;
        const riv = makeMesh(`staff_prong_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.sin(ang) * rKnuckle, L.crownBaseY + L.crownH * 0.48, Math.cos(ang) * rKnuckle);
        animGroup.add(riv);

        const rTipPos = prTipU + 0.004 * S;
        const tipCap = makeMesh(`staff_prong_tip_${i + 1}`, prongTipGeo, matSteel);
        tipCap.position.set(Math.sin(ang) * rTipPos, L.crownBaseY + L.crownH * 0.96, Math.cos(ang) * rTipPos);
        tipCap.rotation.y = ang;
        animGroup.add(tipCap);
    }
    prongGeo.dispose();
    rivetGeo.dispose();
    prongTipGeo.dispose();

    // Asymmetric Hero Accent: Forged Iron Crescent Fin on upper-right prong
    const crescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.0, -0.055 * S], [0.058 * S, -0.028 * S], [0.078 * S, 0.032 * S],
        [0.036 * S, 0.088 * S], [0.044 * S, 0.032 * S], [0.024 * S, -0.010 * S], [-0.012 * S, -0.032 * S]
    ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const crescentFin = markNamedPart(makeMesh('staff_asymmetric_crescent', crescentGeo, matSteel));
    const finAng = Math.PI * 0.25;
    crescentFin.position.set(Math.sin(finAng) * (prOutU * 0.86), L.crownBaseY + L.crownH * 0.72, Math.cos(finAng) * (prOutU * 0.86));
    crescentFin.rotation.y = finAng;
    animGroup.add(crescentFin);
    crescentGeo.dispose();

    // 6. Floating Arcane Crystal Core (`core_pivot`, role: 'energy_core') + Volumetric Halo + Shards
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.2 }
    }));

    const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    crystalGeo.scale(0.82, 1.62, 0.82);
    bakeConvexEdgeHighlight(crystalGeo, 0.18);
    const coreShell = makeVolumetricShellPair('staff_arcane_crystal', crystalGeo, matGem, matHalo, {
        coreScale: 0.86, gltfSafeOpaqueCore: true
    });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShell.group);
    crystalGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    shardGeo.scale(0.7, 1.5, 0.7);
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const shard = makeMesh(`staff_core_shard_${i + 1}`, shardGeo, matGem, false);
        shard.position.set(Math.cos(a) * (L.rCore * 1.28), (i - 1) * 0.032 * S, Math.sin(a) * (L.rCore * 1.28));
        shard.rotation.set(0.25, a, 0.18);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // 7. Counter-Rotating Gyroscopic Astrolabe Rings (`hasGyroRings` structure knob)
    if (hasGyroRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const outerRingGeo = new THREE.TorusGeometry(L.rRingOuter, 0.009 * S, 8, 28);
        const outerRing = makeMesh('staff_astrolabe_outer', outerRingGeo, matBrass);
        outerRing.rotation.x = Math.PI * 0.24;
        outerRing.userData.allowFloat = true;
        ring1Pivot.add(outerRing);
        outerRingGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.4));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const stud = makeMesh(`staff_outer_stud_${i + 1}`, studGeo, matSteel);
            const px = Math.cos(a) * L.rRingOuter;
            const py = Math.sin(a) * L.rRingOuter;
            stud.position.set(px, py * Math.cos(Math.PI * 0.24), py * Math.sin(Math.PI * 0.24));
            stud.userData.allowFloat = true;
            ring1Pivot.add(stud);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: -18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const innerRingGeo = new THREE.TorusGeometry(L.rRingInner, 0.0075 * S, 8, 24);
        const innerRing = makeMesh('staff_astrolabe_inner', innerRingGeo, matIron);
        innerRing.rotation.y = Math.PI * 0.30;
        innerRing.userData.allowFloat = true;
        ring2Pivot.add(innerRing);
        innerRingGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5 + Math.PI * 0.25;
            const stud = makeMesh(`staff_inner_stud_${i + 1}`, studGeo, matBrass);
            const px = Math.cos(a) * L.rRingInner;
            const py = Math.sin(a) * L.rRingInner;
            stud.position.set(px * Math.cos(Math.PI * 0.30), py, -px * Math.sin(Math.PI * 0.30));
            stud.userData.allowFloat = true;
            ring2Pivot.add(stud);
        }
        studGeo.dispose();
    }

    // 8. Forged Collar Ring & Skinned Arcane Banner Tassel (<= 0.15 m hang)
    const hookZ = L.rShaft * 2.15;
    const hookY = L.crownBaseY - 0.055 * S;
    const collarRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const collarRing = makeMesh('staff_tassel_ring', collarRingGeo, matBrass);
    collarRing.position.set(0, hookY, hookZ);
    collarRing.rotation.y = Math.PI * 0.5;
    animGroup.add(collarRing);
    collarRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, hookY - 0.012 * S, hookZ], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('staff_arcane_tassel', [
        [0, 0, 0],
        [0.006 * S, -0.072 * S, 0.014 * S],
        [0.012 * S, -0.148 * S, 0.022 * S]
    ], [0.015 * S, 0.026 * S, 0.010 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 9. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}