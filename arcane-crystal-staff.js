// Asset: arcane_crystal_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'arcane_crystal_staff',
    name: 'Arcane Crystal Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'staff', 'arcane', 'crystal', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.75, min: 1.48, max: 2.02, step: 0.09 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.04 },
        hasHaloRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Archmage Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.75, crownWidth: 0.42, hasHaloRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Wand-Staff', values: { rarity: 'rare', accentColor: '', staffLength: 1.48, crownWidth: 0.32, hasHaloRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Celestial Scepter', values: { rarity: 'legendary', accentColor: '', staffLength: 2.02, crownWidth: 0.54, hasHaloRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Void Conduit', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.84, crownWidth: 0.46, hasHaloRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Spire Staff', values: { rarity: 'epic', accentColor: '#FF3B6B', staffLength: 1.66, crownWidth: 0.50, hasHaloRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['astral_mage_chibi', 'arcane_grimoire_tome', 'crystal_mana_potion', 'runic_teleport_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeFaceted,
        makeSkinnedTube, makeVolumetricShellPair, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.48, 2.02, 1.75);
    const crownWidth = clamp(options.crownWidth, 0.32, 0.54, 0.42);
    const hasHaloRings = options.hasHaloRings !== undefined ? Boolean(options.hasHaloRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownWidth, hasHaloRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#6E4726', grip: '#4A3222', brass: '#B8C4D0', dark: '#3A414A', cloth: '#2F6FD6', glow: '#00E5FF' },
        epic: { wood: '#4D334C', grip: '#3A2838', brass: '#C79B58', dark: '#2A2736', cloth: '#8E44AD', glow: '#C77DFF' },
        legendary: { wood: '#7C4F2B', grip: '#5A3A22', brass: '#D4A24C', dark: '#313742', cloth: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = staffLength * S;
    const crownH = totalLen * 0.31;
    const lowerLen = totalLen * 0.44;
    const upperShaftLen = totalLen * 0.25;
    const calyxY = upperShaftLen;
    const crownCenterY = calyxY + crownH * 0.52;
    const tipY = calyxY + crownH;

    const L = strictLayout({
        S, totalLen, lowerLen, upperShaftLen, calyxY, crownH, crownCenterY, tipY,
        crownW: crownWidth * S,
        gripLen: 0.32 * S, rGrip: 0.026 * S, rShaft: 0.024 * S,
        calyxW: 0.098 * S, calyxH: 0.105 * S, calyxD: 0.112 * S,
        rCrystal: Math.min(0.082 * S, crownWidth * S * 0.21),
        crystalH: crownH * 0.54,
        rRing1: crownWidth * S * 0.46,
        rRing2: crownWidth * S * 0.34,
        offhandY: -0.26 * S,
        hasHaloRings
    });

    const matWood = makeMat('mat_staff_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_staff_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_staff_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matCloth = makeMat('mat_staff_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_staff_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matAura = makeMat('mat_staff_aura', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: nightMode ? 0.30 : 0.20,
        depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });
    registerMaterialEffect(matCrystal, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.35] });

    const matSigil = makeCanvasDecal('mat_staff_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.dark;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const r = i % 2 === 0 ? w * 0.34 : w * 0.15;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.32, emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.2, dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_wood) matByName.mat_staff_wood.color.set(p.wood);
        if (matByName.mat_staff_grip) matByName.mat_staff_grip.color.set(p.grip);
        if (matByName.mat_staff_brass) matByName.mat_staff_brass.color.set(p.brass);
        if (matByName.mat_staff_dark) matByName.mat_staff_dark.color.set(p.dark);
        if (matByName.mat_staff_cloth) matByName.mat_staff_cloth.color.set(p.cloth);
        if (matByName.mat_staff_crystal) {
            matByName.mat_staff_crystal.color.set(g);
            setDayEmissive(matByName.mat_staff_crystal, g, 0.42);
            setNightEmissive(matByName.mat_staff_crystal, g, 1.55);
        }
        if (matByName.mat_staff_aura) {
            matByName.mat_staff_aura.color.set(g);
            matByName.mat_staff_aura.opacity = applied.nightMode ? 0.30 : 0.20;
            setDayEmissive(matByName.mat_staff_aura, g, 0.25);
            setNightEmissive(matByName.mat_staff_aura, g, 0.95);
        }
        if (matByName.mat_staff_sigil) {
            setDayEmissive(matByName.mat_staff_sigil, g, 0.20);
            setNightEmissive(matByName.mat_staff_sigil, g, 0.85);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCrystal }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const lowerStartY = gripRes.pommelBottomY + 0.02 * S;
    const lowerEndY = -L.lowerLen + 0.14 * S;
    const lowerShaftGeo = makeLatheProfile([
        [0, lowerEndY - 0.015 * S],
        [L.rShaft * 0.74, lowerEndY],
        [L.rShaft * 0.86, (lowerEndY + lowerStartY) * 0.5],
        [L.rShaft * 1.05, lowerStartY - 0.02 * S],
        [0, lowerStartY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('staff_lower_shaft', lowerShaftGeo, matWood)));
    lowerShaftGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.lowerLen],
        [L.rShaft * 0.42, -L.lowerLen + 0.045 * S],
        [L.rShaft * 1.38, lowerEndY - 0.04 * S],
        [L.rShaft * 1.18, lowerEndY + 0.015 * S],
        [L.rShaft * 0.92, lowerEndY + 0.032 * S],
        [0, lowerEndY + 0.032 * S]
    ], 10), 0.12);
    animGroup.add(markNamedPart(makeMesh('staff_butt_ferrule', ferruleGeo, matDark)));
    ferruleGeo.dispose();

    const buttBandGeo = makeLatheProfile([
        [0, lowerEndY - 0.048 * S],
        [L.rShaft * 1.56, lowerEndY - 0.036 * S],
        [L.rShaft * 1.56, lowerEndY - 0.016 * S],
        [0, lowerEndY - 0.004 * S]
    ], 12);
    animGroup.add(makeMesh('staff_butt_collar', buttBandGeo, matBrass));
    buttBandGeo.dispose();

    const buttGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.14);
    const buttGem = makeMesh('staff_butt_gem', buttGemGeo, matCrystal, false);
    buttGem.position.set(0, -L.lowerLen + 0.014 * S, 0);
    animGroup.add(buttGem);
    buttGemGeo.dispose();

    for (const [idx, bandFrac] of [0.35, 0.72].entries()) {
        const by = lowerEndY + (lowerStartY - lowerEndY) * bandFrac;
        const bandGeo = makeLatheProfile([
            [0, by - 0.016 * S],
            [L.rShaft * 1.24, by - 0.012 * S],
            [L.rShaft * 1.30, by],
            [L.rShaft * 1.24, by + 0.012 * S],
            [0, by + 0.016 * S]
        ], 12);
        animGroup.add(makeMesh(`staff_lower_band_${idx + 1}`, bandGeo, matBrass));
        bandGeo.dispose();
    }

    const upperStartY = gripRes.topY - 0.015 * S;
    const upperShaftGeo = makeLatheProfile([
        [0, upperStartY],
        [L.rShaft * 1.08, upperStartY + 0.015 * S],
        [L.rShaft * 1.02, upperStartY + (L.calyxY - upperStartY) * 0.45],
        [L.rShaft * 1.28, L.calyxY - 0.04 * S],
        [L.rShaft * 1.48, L.calyxY + 0.01 * S],
        [0, L.calyxY + 0.02 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('staff_upper_shaft', upperShaftGeo, matWood)));
    upperShaftGeo.dispose();

    const spiralGeo = wrapRibbonOnSurface(
        (_y, t) => L.rShaft * (1.06 + 0.28 * t * t),
        upperStartY + 0.03 * S,
        L.calyxY - 0.045 * S,
        { turns: 2.5, samples: 40, thickness: 0.008 * S, width: 0.016 * S, embed: 0.004 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('staff_filigree_wrap', spiralGeo, matBrass)));
    spiralGeo.dispose();

    const calyxNeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.calyxY - 0.075 * S],
        [L.rShaft * 1.72, L.calyxY - 0.055 * S],
        [L.rShaft * 2.15, L.calyxY - 0.015 * S],
        [L.rShaft * 1.95, L.calyxY + 0.035 * S],
        [0, L.calyxY + 0.055 * S]
    ], 12), 0.14);
    animGroup.add(markNamedPart(makeMesh('staff_calyx_collar', calyxNeckGeo, matBrass)));
    calyxNeckGeo.dispose();

    const calyxBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.calyxW, L.calyxH, L.calyxD, 0.016 * S, 2, 2.5), 0.12);
    const calyxBlock = markNamedPart(makeMesh('staff_calyx_housing', calyxBlockGeo, matDark));
    calyxBlock.position.set(0, L.calyxY + 0.032 * S, 0);
    animGroup.add(calyxBlock);
    calyxBlockGeo.dispose();

    mountSurfaceDecal('staff_calyx_sigil_l', calyxBlock, matSigil, [0.068 * S, 0.068 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('staff_calyx_sigil_r', calyxBlock, matSigil, [0.068 * S, 0.068 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const petalPts = [
        [0, -0.02 * S], [0.044 * S, 0.01 * S], [0.056 * S, 0.068 * S],
        [0.018 * S, 0.115 * S], [-0.018 * S, 0.092 * S], [-0.022 * S, 0.02 * S]
    ];
    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.022 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const petal = makeMesh(`staff_calyx_petal_${i + 1}`, petalGeo, matBrass);
        petal.position.set(Math.sin(ang) * 0.036 * S, L.calyxY + 0.018 * S, Math.cos(ang) * 0.036 * S);
        petal.rotation.set(0, ang, 0);
        animGroup.add(petal);
    }
    petalGeo.dispose();

    const hw = L.crownW * 0.5;
    const prongPts = [
        [0.02 * S, 0.0],
        [hw * 0.44, 0.025 * S],
        [hw * 0.94, L.crownH * 0.26],
        [hw * 1.0, L.crownH * 0.56],
        [hw * 0.72, L.crownH * 0.86],
        [hw * 0.36, L.crownH * 0.96],
        [hw * 0.48, L.crownH * 0.76],
        [hw * 0.68, L.crownH * 0.52],
        [hw * 0.58, L.crownH * 0.24],
        [0.02 * S, 0.055 * S]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.044 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const prongFront = markNamedPart(makeMesh('staff_crown_prong_f', prongGeo, matBrass));
    prongFront.position.set(0, L.calyxY + 0.03 * S, 0);
    animGroup.add(prongFront);

    const prongBack = markNamedPart(makeMesh('staff_crown_prong_b', prongGeo, matBrass));
    prongBack.position.set(0, L.calyxY + 0.03 * S, 0);
    prongBack.rotation.y = Math.PI;
    animGroup.add(prongBack);
    prongGeo.dispose();

    const sideProngPts = [
        [0.016 * S, 0.0],
        [hw * 0.36, 0.04 * S],
        [hw * 0.64, L.crownH * 0.32],
        [hw * 0.50, L.crownH * 0.60],
        [hw * 0.32, L.crownH * 0.44],
        [hw * 0.36, L.crownH * 0.22],
        [0.016 * S, 0.05 * S]
    ];
    const sideProngGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideProngPts, 0.032 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    for (const [idx, rotY] of [Math.PI * 0.5, -Math.PI * 0.5].entries()) {
        const sp = makeMesh(`staff_crown_claw_${idx === 0 ? 'l' : 'r'}`, sideProngGeo, matDark);
        sp.position.set(0, L.calyxY + 0.04 * S, 0);
        sp.rotation.y = rotY;
        animGroup.add(sp);
    }
    sideProngGeo.dispose();

    const crestHornPts = [
        [hw * 0.32, L.crownH * 0.80],
        [hw * 0.66, L.crownH * 0.96],
        [hw * 0.22, L.crownH * 1.08],
        [0.02 * S, L.crownH * 0.98],
        [hw * 0.28, L.crownH * 0.90]
    ];
    const crestHornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestHornPts, 0.028 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
    const crestHorn = markNamedPart(makeMesh('staff_crown_crest_spire', crestHornGeo, matBrass));
    crestHorn.position.set(0, L.calyxY + 0.03 * S, 0);
    animGroup.add(crestHorn);
    crestHornGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const stud = makeMesh(`staff_crown_stud_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matCrystal, false);
        stud.position.set(0, L.calyxY + 0.03 * S + L.crownH * 0.54, sz * (hw * 0.96));
        animGroup.add(stud);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`staff_calyx_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.calyxW * 0.46), L.calyxY + 0.068 * S, sz * (L.calyxD * 0.46));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 1.1 }
    }));
    const crystalRawGeo = makeLatheProfile([
        [0, -L.crystalH * 0.52],
        [L.rCrystal * 0.70, -L.crystalH * 0.16],
        [L.rCrystal, L.crystalH * 0.06],
        [L.rCrystal * 0.58, L.crystalH * 0.34],
        [0, L.crystalH * 0.52]
    ], 6);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalRawGeo), 0.16);
    const coreVol = makeVolumetricShellPair('staff_arcane_crystal', crystalGeo, matCrystal, matAura, {
        coreScale: 0.84, gltfSafeOpaqueCore: true
    });
    coreVol.coreMesh.userData.allowFloat = true;
    coreVol.haloMesh.userData.allowFloat = true;
    corePivot.add(coreVol.group);
    crystalGeo.dispose();

    const shardRawGeo = makeLatheProfile([
        [0, -0.036 * S], [0.016 * S, 0], [0, 0.044 * S]
    ], 5);
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRawGeo), 0.14);
    for (const [idx, cfg] of [
        { pos: [L.rCrystal * 1.48, 0.045 * S, 0.025 * S], rot: [0.18, 0, -0.24] },
        { pos: [-L.rCrystal * 1.42, -0.052 * S, -0.022 * S], rot: [-0.16, 0, 0.28] }
    ].entries()) {
        const sh = makeMesh(`staff_crystal_shard_${idx + 1}`, shardGeo, matCrystal, false);
        sh.position.set(...cfg.pos);
        sh.rotation.set(...cfg.rot);
        sh.userData.allowFloat = true;
        corePivot.add(sh);
    }
    shardGeo.dispose();

    if (L.hasHaloRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.crownCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.42, 0, 0.26] });
        const torus1Geo = new THREE.TorusGeometry(L.rRing1, 0.010 * S, 8, 28);
        const ring1Mesh = makeMesh('staff_halo_ring_outer', torus1Geo, matBrass);
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(ring1Mesh);
        torus1Geo.dispose();

        const orbGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
        for (const [idx, ang] of [0, Math.PI].entries()) {
            const orb = markNamedPart(makeMesh(`orb_${idx + 1}`, orbGeo, matCrystal, false));
            orb.position.set(Math.cos(ang) * L.rRing1, Math.sin(ang) * L.rRing1, 0);
            orb.userData.allowFloat = true;
            ring1Off.add(orb);
        }
        orbGeo.dispose();

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.crownCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.38, 0, -0.32] });
        const torus2Geo = new THREE.TorusGeometry(L.rRing2, 0.008 * S, 8, 24);
        const ring2Mesh = makeMesh('staff_halo_ring_inner', torus2Geo, matBrass);
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(ring2Mesh);
        torus2Geo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.14);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3;
            const node = makeMesh(`staff_ring_node_${i + 1}`, nodeGeo, matCrystal, false);
            node.position.set(Math.cos(ang) * L.rRing2, Math.sin(ang) * L.rRing2, 0);
            node.userData.allowFloat = true;
            ring2Off.add(node);
        }
        nodeGeo.dispose();
    }

    const loopGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const tasselLoop = makeMesh('staff_tassel_loop', loopGeo, matBrass);
    tasselLoop.position.set(0, L.calyxY - 0.028 * S, L.calyxD * 0.50);
    tasselLoop.rotation.y = Math.PI * 0.5;
    animGroup.add(tasselLoop);
    loopGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.calyxY - 0.044 * S, L.calyxD * 0.54], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('staff_arcane_tassel', [
        [0, 0, 0],
        [0.010 * S, -0.072 * S, 0.018 * S],
        [0.018 * S, -0.148 * S, 0.026 * S]
    ], [0.015 * S, 0.024 * S, 0.008 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.12);
    const charm = makeMesh('staff_tassel_charm', charmGeo, matBrass);
    charm.position.set(0, L.calyxY - 0.048 * S, L.calyxD * 0.54);
    animGroup.add(charm);
    charmGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_staff_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({ name: 'col_staff_crown', type: 'sphere', parentNode: animGroup, center: [0, L.crownCenterY, 0], radius: L.crownW * 0.46, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}