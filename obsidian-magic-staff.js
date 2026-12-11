// Asset: obsidian_magic_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center
// Sculpted obsidian-and-gilt arcane staff with counter-rotating astrolabe rings, levitating plasma core, and skinned tassel.

export const meta = {
    id: 'obsidian_magic_staff',
    name: 'Obsidian Magic Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_cast'],
    sceneTags: ['weapon', 'staff', 'magic', 'arcane', 'obsidian', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.75, min: 1.45, max: 2.05, step: 0.10 },
        crownScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Archmage Obsidian Staff',
            values: { rarity: 'legendary', accentColor: '', staffLength: 1.75, crownScale: 1.0, hasOrbitRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Scepter',
            values: { rarity: 'rare', accentColor: '', staffLength: 1.45, crownScale: 0.80, hasOrbitRings: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Sovereign Grandstaff',
            values: { rarity: 'legendary', accentColor: '', staffLength: 2.05, crownScale: 1.25, hasOrbitRings: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Void Conduit Night',
            values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.85, crownScale: 1.05, hasOrbitRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Obelisk Staff',
            values: { rarity: 'epic', accentColor: '#FF3B6B', staffLength: 1.65, crownScale: 1.20, hasOrbitRings: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['obsidian_spellbook_tome', 'arcane_mage_hat', 'obsidian_mana_potion', 'arcane_rune_circle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair, makeVfxAlphaGradient,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.45, 2.05, 1.75);
    const crownScale = clamp(options.crownScale, 0.80, 1.25, 1.0);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownScale, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { obsidian: '#252A36', gold: '#9AA8BA', iron: '#343A46', leather: '#473124', cloth: '#2F6FD6', glow: '#38C8FF', halo: '#00E5FF' },
        epic: { obsidian: '#1E1A2C', gold: '#B58DE0', iron: '#2C263B', leather: '#3C283A', cloth: '#6E35B8', glow: '#B85CFF', halo: '#8A3FFC' },
        legendary: { obsidian: '#1B1D26', gold: '#D4A24C', iron: '#343844', leather: '#523422', cloth: '#B8334A', glow: '#FF3B6B', halo: '#FF7A3D' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);
    const haloHex = resolveHex(accentColor, pal.halo);

    const totalLen = staffLength * S;
    const crownH = totalLen * 0.29 * crownScale;
    const lowerBottomY = -totalLen * 0.41;
    const upperCollarY = totalLen * 0.27;
    const crownBaseY = upperCollarY + 0.055 * S;
    const coreCenterY = crownBaseY + crownH * 0.48;
    const crownTopY = crownBaseY + crownH;

    const L = strictLayout({
        S,
        totalLen,
        gripLen: 0.27 * S,
        rGrip: 0.025 * S,
        rShaft: 0.023 * S,
        lowerBottomY,
        offhandY: -0.23 * S,
        upperCollarY,
        crownBaseY,
        crownH,
        crownW: 0.29 * S * crownScale,
        crownThickX: 0.095 * S * crownScale,
        coreCenterY,
        crownTopY,
        rCore: 0.064 * S * crownScale,
        rRing1: 0.132 * S * crownScale,
        rRing2: 0.168 * S * crownScale,
        rBead: 0.014 * S * crownScale
    });

    const matObsidian = makeMat('mat_staff_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.24, metalness: 0.18, hdrMetalness: 0.36,
        hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.16, microKind: 'stone', aoMode: 'cool'
    });
    const matGold = makeMat('mat_staff_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_staff_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matLeather = makeMat('mat_staff_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_staff_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_staff_core', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.78, 1.32] });

    const haloTex = makeVfxAlphaGradient('fresnel_ring', { size: 128, colorRamp: [glowHex, haloHex] });
    const matHalo = makeMat('mat_staff_halo', 'glass_clear', {
        color: haloHex, map: haloTex, roughness: 0.12, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.52 : 0.28, depthWrite: false,
        emissive: haloHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: haloHex, dayEmissiveIntensity: 0.30,
        nightEmissive: haloHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        const h = rHex(applied.accentColor, p.halo);
        if (matByName.mat_staff_obsidian) matByName.mat_staff_obsidian.color.set(p.obsidian);
        if (matByName.mat_staff_gold) matByName.mat_staff_gold.color.set(p.gold);
        if (matByName.mat_staff_iron) matByName.mat_staff_iron.color.set(p.iron);
        if (matByName.mat_staff_leather) matByName.mat_staff_leather.color.set(p.leather);
        if (matByName.mat_staff_cloth) matByName.mat_staff_cloth.color.set(p.cloth);
        if (matByName.mat_staff_core) {
            matByName.mat_staff_core.color.set(g);
            setDayEmissive(matByName.mat_staff_core, g, 0.48);
            setNightEmissive(matByName.mat_staff_core, g, 1.65);
        }
        if (matByName.mat_staff_halo) {
            matByName.mat_staff_halo.color.set(h);
            matByName.mat_staff_halo.opacity = applied.nightMode ? 0.52 : 0.28;
            setDayEmissive(matByName.mat_staff_halo, h, 0.30);
            setNightEmissive(matByName.mat_staff_halo, h, 1.15);
        }
    });

    // 1. Primary sculpted grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matGold, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Lower shaft, offhand wrap & faceted obsidian ferrule spike
    const lowerTopY = gripRes.pommelBottomY + 0.045 * S;
    const ferruleTopY = L.lowerBottomY + 0.14 * S;
    const lowerShaftGeo = makeLatheProfile([
        [0, ferruleTopY - 0.02 * S],
        [L.rShaft * 0.92, ferruleTopY],
        [L.rShaft * 1.12, ferruleTopY + 0.06 * S],
        [L.rShaft * 0.96, L.offhandY - 0.07 * S],
        [L.rShaft * 1.18, L.offhandY],
        [L.rShaft * 0.96, L.offhandY + 0.07 * S],
        [L.rShaft * 1.05, lowerTopY],
        [0, lowerTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('staff_lower_shaft', lowerShaftGeo, matObsidian)));
    lowerShaftGeo.dispose();

    const offhandWrapGeo = makeLatheProfile([
        [0, L.offhandY - 0.065 * S],
        [L.rShaft * 1.26, L.offhandY - 0.058 * S],
        [L.rShaft * 1.20, L.offhandY - 0.02 * S],
        [L.rShaft * 1.24, L.offhandY + 0.02 * S],
        [L.rShaft * 1.26, L.offhandY + 0.058 * S],
        [0, L.offhandY + 0.065 * S]
    ], 14);
    animGroup.add(makeMesh('staff_offhand_grip', offhandWrapGeo, matLeather));
    offhandWrapGeo.dispose();

    const offhandRingGeo = new THREE.TorusGeometry(L.rShaft * 1.28, 0.008 * S, 8, 16);
    for (const sy of [-1, 1]) {
        const ring = makeMesh(`staff_offhand_ring_${sy > 0 ? 'top' : 'bot'}`, offhandRingGeo, matGold);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, L.offhandY + sy * 0.064 * S, 0);
        animGroup.add(ring);
    }
    offhandRingGeo.dispose();

    const ferruleCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, ferruleTopY - 0.045 * S],
        [L.rShaft * 1.45, ferruleTopY - 0.032 * S],
        [L.rShaft * 1.62, ferruleTopY],
        [L.rShaft * 1.35, ferruleTopY + 0.036 * S],
        [0, ferruleTopY + 0.042 * S]
    ], 10));
    animGroup.add(markNamedPart(makeMesh('staff_ferrule_collar', ferruleCollarGeo, matGold)));
    ferruleCollarGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.lowerBottomY],
        [L.rShaft * 0.62, L.lowerBottomY + 0.042 * S],
        [L.rShaft * 1.32, ferruleTopY - 0.035 * S],
        [0, ferruleTopY - 0.015 * S]
    ], 6)));
    animGroup.add(markNamedPart(makeMesh('staff_butt_spike', buttSpikeGeo, matObsidian)));
    buttSpikeGeo.dispose();

    const buttGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    const buttGem = makeMesh('staff_butt_gem', buttGemGeo, matCore, false);
    buttGem.position.set(0, ferruleTopY, L.rShaft * 1.48);
    animGroup.add(buttGem);
    buttGemGeo.dispose();

    // 3. Upper obsidian shaft with tapered gothic ribs & arcane collar housing
    const upperBotY = gripRes.topY - 0.018 * S;
    const upperShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, upperBotY],
        [L.rShaft * 1.04, upperBotY + 0.01 * S],
        [L.rShaft * 0.98, upperBotY + (L.upperCollarY - upperBotY) * 0.35],
        [L.rShaft * 1.24, upperBotY + (L.upperCollarY - upperBotY) * 0.72],
        [L.rShaft * 1.56, L.upperCollarY],
        [0, L.upperCollarY + 0.02 * S]
    ], 10));
    animGroup.add(markNamedPart(makeMesh('staff_upper_shaft', upperShaftGeo, matObsidian)));
    upperShaftGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const ribPts = [
            [Math.cos(ang) * L.rShaft * 1.02, upperBotY + 0.05 * S, Math.sin(ang) * L.rShaft * 1.02],
            [Math.cos(ang) * L.rShaft * 1.18, upperBotY + (L.upperCollarY - upperBotY) * 0.55, Math.sin(ang) * L.rShaft * 1.18],
            [Math.cos(ang) * L.rShaft * 1.62, L.upperCollarY - 0.01 * S, Math.sin(ang) * L.rShaft * 1.62]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.008 * S, 0.011 * S, 0.013 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`staff_shaft_rib_${i}`, ribGeo, matIron));
        ribGeo.dispose();
    }

    const collarHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.crownThickX * 0.94, 0.115 * S * crownScale, L.crownThickX * 1.08, 0.016 * S, 2, 2.45
    ), 0.14);
    const collarHousing = markNamedPart(makeMesh('staff_collar_housing', collarHousingGeo, matIron));
    collarHousing.position.set(0, L.upperCollarY + 0.015 * S, 0);
    animGroup.add(collarHousing);
    collarHousingGeo.dispose();

    const sealDecalMat = makeCanvasDecal('mat_staff_arcane_seal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.obsidian;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * w * 0.30;
            const py = cy + Math.sin(a) * h * 0.30;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.28,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.9 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.9, nightUseAccent: true
    });
    const sealSize = L.crownThickX * 0.68;
    mountSurfaceDecal('staff_seal_front', collarHousing, sealDecalMat, [sealSize, sealSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('staff_seal_back', collarHousing, sealDecalMat, [sealSize, sealSize], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Oversized sculpted obsidian & gilt crown cradle (Big-Medium-Small + negative space)
    const hw = L.crownW * 0.5;
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.42, -0.028 * S * crownScale],
        [hw * 0.42, -0.028 * S * crownScale],
        [hw * 0.88, 0.024 * S * crownScale],
        [hw * 0.72, 0.072 * S * crownScale],
        [hw * 0.30, 0.042 * S * crownScale],
        [0, 0.068 * S * crownScale],
        [-hw * 0.30, 0.042 * S * crownScale],
        [-hw * 0.72, 0.072 * S * crownScale],
        [-hw * 0.88, 0.024 * S * crownScale]
    ], L.crownThickX * 0.84, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const cradleMesh = markNamedPart(makeMesh('staff_crown_cradle', cradleGeo, matGold));
    cradleMesh.position.set(0, L.crownBaseY + 0.018 * S, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    // Primary sweeping obsidian crescent prongs (+Z / -Z) framing the floating core
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const prongPts = [
            [0, L.crownBaseY + 0.025 * S, sz * (hw * 0.46)],
            [0, L.crownBaseY + L.crownH * 0.28, sz * (hw * 1.02)],
            [0, L.crownBaseY + L.crownH * 0.62, sz * (hw * 0.94)],
            [0, L.crownBaseY + L.crownH * 0.88, sz * (hw * 0.56)],
            [0, L.crownTopY + 0.015 * S, sz * (hw * 0.24)]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
            prongPts,
            [0.036 * S * crownScale, 0.044 * S * crownScale, 0.034 * S * crownScale, 0.020 * S * crownScale, 0.008 * S * crownScale],
            14, 6, { profile: 'blade_lock', aspect: 0.62, normalHint: [1, 0, 0] }
        )), 0.16);
        animGroup.add(markNamedPart(makeMesh(`staff_obsidian_prong_${tag}`, prongGeo, matObsidian)));
        prongGeo.dispose();

        // Sculpted gold inner clasp bracket embracing each primary prong
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.crownThickX * 0.72, 0.042 * S * crownScale, 0.052 * S * crownScale, 0.010 * S, 2, 2.5
        ));
        const clasp = makeMesh(`staff_prong_clasp_${tag}`, claspGeo, matGold);
        clasp.position.set(0, L.crownBaseY + L.crownH * 0.24, sz * (hw * 0.88));
        clasp.rotation.x = sz * -0.32;
        animGroup.add(clasp);
        claspGeo.dispose();

        // Embedded glowing rune crystal stud on each primary prong shoulder
        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S * crownScale, 0)));
        const stud = makeMesh(`staff_prong_gem_${tag}`, studGeo, matCore, false);
        stud.position.set(0, L.crownBaseY + L.crownH * 0.56, sz * (hw * 1.01));
        animGroup.add(stud);
        studGeo.dispose();
    }

    // Secondary lateral obsidian horns (+X / -X) for 360-degree sculptural silhouette
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hornPts = [
            [sx * (L.crownThickX * 0.34), L.crownBaseY + 0.02 * S, 0],
            [sx * (hw * 0.68), L.crownBaseY + L.crownH * 0.30, 0],
            [sx * (hw * 0.58), L.crownBaseY + L.crownH * 0.60, 0],
            [sx * (hw * 0.30), L.crownBaseY + L.crownH * 0.78, 0]
        ];
        const hornGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
            hornPts,
            [0.026 * S * crownScale, 0.028 * S * crownScale, 0.018 * S * crownScale, 0.007 * S * crownScale],
            10, 6, { profile: 'round' }
        )), 0.14);
        animGroup.add(markNamedPart(makeMesh(`staff_lateral_horn_${tag}`, hornGeo, matObsidian)));
        hornGeo.dispose();
    }

    // Asymmetric hero finial shard tilted on upper +Z/+X collar shoulder
    const asymShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.02 * S * crownScale],
        [0.020 * S * crownScale, 0.02 * S * crownScale],
        [0.014 * S * crownScale, 0.095 * S * crownScale],
        [0, 0.135 * S * crownScale]
    ], 5)), 0.15);
    const asymShard = markNamedPart(makeMesh('staff_asymmetric_spire', asymShardGeo, matObsidian));
    asymShard.position.set(L.crownThickX * 0.36, L.upperCollarY + 0.05 * S, hw * 0.42);
    asymShard.rotation.set(0.32, 0.15, -0.26);
    animGroup.add(asymShard);
    asymShardGeo.dispose();

    // Rivets along collar housing
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`staff_collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGold);
            riv.position.set(sx * (L.crownThickX * 0.46), L.upperCollarY + 0.042 * S, sz * (L.crownThickX * 0.44));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 5. Levitating arcane obsidian-plasma core under core_pivot (role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.42],
        [L.rCore * 0.88, -L.rCore * 0.25],
        [L.rCore * 0.96, L.rCore * 0.18],
        [0, L.rCore * 1.48]
    ], 6)), 0.16);
    const corePair = makeVolumetricShellPair('staff_arcane_core', coreGeo, matCore, matHalo, {
        coreScale: 0.72, gltfSafeOpaqueCore: true
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);

    // 6. Optional counter-rotating astrolabe orbit rings (structure toggle)
    if (hasOrbitRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.46, 0, 0.28] });
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.0085 * S * crownScale, 8, 28);
        const ring1Mesh = makeMesh('staff_astrolabe_ring_1', ring1Geo, matGold);
        ring1Mesh.rotation.x = Math.PI * 0.5;
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const shardBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBead, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const bead = makeMesh(`staff_ring1_shard_${i}`, shardBeadGeo, i % 2 === 0 ? matCore : matObsidian, false);
            bead.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            bead.userData.allowFloat = true;
            ring1Offset.add(bead);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.52, 0, -0.34] });
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.007 * S * crownScale, 8, 32);
        const ring2Mesh = makeMesh('staff_astrolabe_ring_2', ring2Geo, matObsidian);
        ring2Mesh.rotation.x = Math.PI * 0.5;
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI * 2) / 3 + 0.4;
            const node = makeMesh(`staff_ring2_shard_${i}`, shardBeadGeo, matGold, false);
            node.position.set(Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2);
            node.userData.allowFloat = true;
            ring2Offset.add(node);
        }
        shardBeadGeo.dispose();
    }

    // 7. Skinned arcane cloth tassel hanging from upper collar ring (<= 0.15 m)
    if (roleProfile.enableTasselOrPlume !== false) {
        const tasselRingPos = [-L.crownThickX * 0.48, L.upperCollarY - 0.036 * S, -0.012 * S];
        const tRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
        const tasselRing = makeMesh('staff_tassel_ring', tRingGeo, matGold);
        tasselRing.position.set(tasselRingPos[0], tasselRingPos[1], tasselRingPos[2]);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        tRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [
            tasselRingPos[0] - 0.008 * S, tasselRingPos[1] - 0.012 * S, tasselRingPos[2]
        ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const tassel = makeSkinnedTube('staff_arcane_tassel', [
            [0, 0, 0],
            [-0.012 * S, -0.072 * S, -0.010 * S],
            [-0.018 * S, -0.145 * S, -0.014 * S]
        ], [0.014 * S, 0.022 * S, 0.008 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-32, 32], z: [-32, 32] }
            });
        }
    }

    // 8. Standard weapon sockets & analytical capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.crownTopY + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}