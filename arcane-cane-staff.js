// Asset: arcane_cane_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Hero Cane Staff: carved hardwood shaft, spiral leather grip, sculpted brass crook, volumetric core & skinned charm tassel

export const meta = {
    id: 'arcane_cane_staff',
    name: 'Arcane Crook Cane Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'walking_cane'],
    sceneTags: ['weapon', 'staff', 'cane', 'crook', 'mage', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.70, min: 1.40, max: 1.90, step: 0.10 },
        crookScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        crookOrnament: { type: 'select', group: 'structure', default: 'rings_and_tassel', options: ['rings_and_tassel', 'rings_only', 'tassel_only', 'minimal'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sovereign Arcane Cane', values: { rarity: 'legendary', accentColor: '', staffLength: 1.70, crookScale: 1.0, crookOrnament: 'rings_and_tassel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Traveler Walking Cane', values: { rarity: 'rare', accentColor: '', staffLength: 1.40, crookScale: 0.82, crookOrnament: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archmage Grand Crook', values: { rarity: 'legendary', accentColor: '', staffLength: 1.90, crookScale: 1.22, crookOrnament: 'rings_and_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Night Staff', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.70, crookScale: 1.05, crookOrnament: 'rings_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Lantern Crook', values: { rarity: 'epic', accentColor: '#FF9E2C', staffLength: 1.55, crookScale: 1.15, crookOrnament: 'tassel_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_mage', 'arcane_spellbook_tome', 'alchemist_mana_flask', 'stylized_wizard_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.40, 1.90, 1.70);
    const crookScale = clamp(options.crookScale, 0.80, 1.25, 1.0);
    const crookOrnament = pick(options.crookOrnament, ['rings_and_tassel', 'rings_only', 'tassel_only', 'minimal'], 'rings_and_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crookScale, crookOrnament, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#8A5A36', brass: '#B8C4D0', iron: '#3A414A', grip: '#4A3222', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { wood: '#5B3E4A', brass: '#C7A05A', iron: '#2B303A', grip: '#3A2838', cloth: '#8A4FD6', glow: '#A371F7' },
        legendary: { wood: '#7D4E2B', brass: '#D4A24C', iron: '#353B45', grip: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasArcaneRings = crookOrnament === 'rings_and_tassel' || crookOrnament === 'rings_only';
    const hasCharmTassel = crookOrnament === 'rings_and_tassel' || crookOrnament === 'tassel_only';

    const totalLen = staffLength * S;
    const lowerSpan = totalLen * 0.50;
    const upperSpan = totalLen * 0.50;
    const cs = crookScale * S;

    const L = strictLayout({
        S,
        cs,
        totalLen,
        lowerSpan,
        upperSpan,
        gripLen: 0.26 * S,
        rGrip: 0.024 * S,
        rShaft: 0.022 * S,
        rShaftTip: 0.017 * S,
        rFerrule: 0.027 * S,
        ferruleH: 0.13 * S,
        offhandY: -0.34 * S,
        collarY: 0.175 * S,
        collarThickX: 0.064 * S,
        crookBaseY: 0.19 * S,
        crookNeckY: upperSpan * 0.56,
        crookPeakY: upperSpan * 0.98,
        crookReachZ: 0.215 * cs,
        coreY: upperSpan * 0.78,
        coreZ: 0.118 * cs,
        rCore: 0.056 * cs,
        rRing1: 0.092 * cs,
        rRing2: 0.118 * cs,
        tasselY: upperSpan * 0.52,
        tasselZ: -0.068 * cs
    });

    const matWood = makeMat('mat_staff_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_staff_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_staff_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_staff_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_staff_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_staff_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: nightMode ? 0.36 : 0.20, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_wood) matByName.mat_staff_wood.color.set(p.wood);
        if (matByName.mat_staff_brass) matByName.mat_staff_brass.color.set(p.brass);
        if (matByName.mat_staff_iron) matByName.mat_staff_iron.color.set(p.iron);
        if (matByName.mat_staff_grip) matByName.mat_staff_grip.color.set(p.grip);
        if (matByName.mat_staff_cloth) matByName.mat_staff_cloth.color.set(p.cloth);
        if (matByName.mat_staff_core) {
            matByName.mat_staff_core.color.set(g);
            setDayEmissive(matByName.mat_staff_core, g, 0.38);
            setNightEmissive(matByName.mat_staff_core, g, 1.55);
        }
        if (matByName.mat_staff_halo) {
            matByName.mat_staff_halo.color.set(g);
            matByName.mat_staff_halo.opacity = applied.nightMode ? 0.36 : 0.20;
            setDayEmissive(matByName.mat_staff_halo, g, 0.18);
            setNightEmissive(matByName.mat_staff_halo, g, 0.85);
        }
    });

    const segRadial = lodSeg(14, 10);

    // 1. Primary Ergonomic Grip at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'staff_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Lower Carved Hardwood Shaft + Offhand Grip + Chunky Ground Ferrule
    const lowerTopY = gripRes.pommelBottomY + 0.016 * S;
    const ferruleTopY = -L.lowerSpan + L.ferruleH;
    const lowerMidY = (lowerTopY + ferruleTopY) * 0.5;

    const lowerShaftGeo = makeLatheProfile([
        [0, ferruleTopY - 0.015 * S],
        [L.rShaftTip, ferruleTopY - 0.015 * S],
        [L.rShaftTip * 1.06, ferruleTopY + 0.05 * S],
        [L.rShaft * 0.94, lowerMidY - 0.04 * S],
        [L.rShaft * 1.10, lowerMidY],
        [L.rShaft * 0.96, lowerMidY + 0.04 * S],
        [L.rShaft * 1.02, L.offhandY - 0.09 * S],
        [L.rShaft * 0.98, L.offhandY + 0.09 * S],
        [L.rShaft * 1.04, lowerTopY],
        [0, lowerTopY]
    ], segRadial);
    animGroup.add(markNamedPart(makeMesh('staff_lower_shaft', lowerShaftGeo, matWood)));
    lowerShaftGeo.dispose();

    // Offhand leather wrap & keeper collars
    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.02, L.offhandY - 0.085 * S, L.offhandY + 0.085 * S, {
        turns: 4.5, samples: 40, thickness: 0.0055 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('staff_offhand_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();

    const keeperGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rShaft * 1.24, -0.012 * S], [L.rShaft * 1.32, 0],
        [L.rShaft * 1.24, 0.012 * S], [0, 0.012 * S]
    ], segRadial);
    for (const [idx, ky] of [L.offhandY - 0.092 * S, L.offhandY + 0.092 * S].entries()) {
        const keeper = makeMesh(`staff_offhand_keeper_${idx}`, keeperGeo, matBrass);
        keeper.position.set(0, ky, 0);
        animGroup.add(keeper);
    }
    keeperGeo.dispose();

    // Mid-lower reinforcement band + 4 domed rivets
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S], [L.rShaft * 1.18, -0.026 * S], [L.rShaft * 1.34, -0.012 * S],
        [L.rShaft * 1.34, 0.012 * S], [L.rShaft * 1.18, 0.026 * S], [0, 0.026 * S]
    ], segRadial), 0.12);
    const midBand = markNamedPart(makeMesh('staff_mid_band', midBandGeo, matIron));
    midBand.position.set(0, lowerMidY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const riv = makeMesh(`staff_mid_rivet_${i}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * L.rShaft * 1.34, lowerMidY, Math.sin(ang) * L.rShaft * 1.34);
        animGroup.add(riv);
    }

    // Ground ferrule & iron foot shoe
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.lowerSpan + 0.018 * S],
        [L.rFerrule * 0.72, -L.lowerSpan + 0.018 * S],
        [L.rFerrule * 0.92, -L.lowerSpan + 0.048 * S],
        [L.rFerrule * 1.12, ferruleTopY - 0.022 * S],
        [L.rFerrule * 1.24, ferruleTopY],
        [L.rShaftTip * 1.10, ferruleTopY + 0.016 * S],
        [0, ferruleTopY + 0.016 * S]
    ], segRadial), 0.14);
    animGroup.add(markNamedPart(makeMesh('staff_ground_ferrule', ferruleGeo, matBrass)));
    ferruleGeo.dispose();

    const shoeGeo = makeLatheProfile([
        [0, -L.lowerSpan],
        [L.rFerrule * 0.54, -L.lowerSpan],
        [L.rFerrule * 0.84, -L.lowerSpan + 0.012 * S],
        [L.rFerrule * 0.78, -L.lowerSpan + 0.026 * S],
        [0, -L.lowerSpan + 0.026 * S]
    ], segRadial);
    animGroup.add(markNamedPart(makeMesh('staff_ferrule_shoe', shoeGeo, matIron)));
    shoeGeo.dispose();

    // 3. Sculpted Upper Collar, Swept Scroll Guard & Circular Heraldic Medallions
    const guardHw = 0.095 * cs;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-guardHw, 0.024 * S], [-guardHw * 0.60, -0.024 * S], [0, -0.036 * S],
        [guardHw * 0.60, -0.024 * S], [guardHw, 0.024 * S], [guardHw * 0.82, 0.052 * S],
        [guardHw * 0.34, 0.030 * S], [0, 0.048 * S], [-guardHw * 0.34, 0.030 * S], [-guardHw * 0.82, 0.052 * S]
    ], L.collarThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('staff_upper_guard', guardGeo, matBrass));
    guardMesh.position.set(0, L.collarY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.collarThickX * 0.58],
        [0.036 * S, -L.collarThickX * 0.58],
        [0.042 * S, -L.collarThickX * 0.46],
        [0.042 * S, L.collarThickX * 0.46],
        [0.036 * S, L.collarThickX * 0.58],
        [0, L.collarThickX * 0.58]
    ], segRadial), 0.12);
    bossGeo.rotateZ(-Math.PI * 0.5);
    const collarBoss = markNamedPart(makeMesh('staff_collar_boss', bossGeo, matIron));
    collarBoss.position.set(0, L.collarY + 0.008 * S, 0);
    animGroup.add(collarBoss);
    bossGeo.dispose();

    const sigilDecalMat = makeCanvasDecal('mat_staff_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? w * 0.25 : w * 0.10;
            const px = w * 0.5 + Math.cos(a) * rad;
            const py = h * 0.5 + Math.sin(a) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });
    mountSurfaceDecal('staff_sigil_l', collarBoss, sigilDecalMat, [0.064 * S, 0.064 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('staff_sigil_r', collarBoss, sigilDecalMat, [0.064 * S, 0.064 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const griv = makeMesh(`staff_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
            griv.position.set(sx * (L.collarThickX * 0.50), L.collarY + 0.016 * S, sz * (guardHw * 0.64));
            animGroup.add(griv);
        }
    }

    // 4. Sweeping Carved Cane Crook (Hero Silhouette in Y-Z Plane)
    const crookPts = [
        [0, L.crookBaseY - 0.02 * S, 0],
        [0, L.crookBaseY + (L.crookNeckY - L.crookBaseY) * 0.45, -0.010 * cs],
        [0, L.crookNeckY, -0.022 * cs],
        [0, L.crookNeckY + (L.crookPeakY - L.crookNeckY) * 0.42, -0.012 * cs],
        [0, L.crookPeakY - 0.035 * cs, 0.045 * cs],
        [0, L.crookPeakY, 0.128 * cs],
        [0, L.crookPeakY - 0.042 * cs, L.crookReachZ],
        [0, L.coreY + 0.012 * cs, L.crookReachZ + 0.018 * cs],
        [0, L.coreY - 0.072 * cs, L.crookReachZ - 0.036 * cs],
        [0, L.coreY - 0.092 * cs, L.coreZ + 0.028 * cs]
    ];
    const crookRadii = [
        L.rShaft * 1.06, L.rShaft * 1.04, L.rShaft * 1.18, L.rShaft * 1.24,
        L.rShaft * 1.30, L.rShaft * 1.36, L.rShaft * 1.26, L.rShaft * 1.10,
        L.rShaft * 0.94, L.rShaft * 0.80
    ];
    const crookGeo = makeTaperedTube(crookPts, crookRadii, lodSeg(30, 18), segRadial, {
        profile: 'round', capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('staff_crook_body', crookGeo, matWood)));
    crookGeo.dispose();

    // Sculpted Dorsal Brass Spine along the Outer Crook Crest
    const spinePts = [
        [0, L.crookNeckY + 0.02 * cs, -0.046 * cs],
        [0, L.crookNeckY + (L.crookPeakY - L.crookNeckY) * 0.48, -0.036 * cs],
        [0, L.crookPeakY - 0.008 * cs, 0.036 * cs],
        [0, L.crookPeakY + 0.028 * cs, 0.132 * cs],
        [0, L.crookPeakY - 0.028 * cs, L.crookReachZ + 0.026 * cs],
        [0, L.coreY + 0.016 * cs, L.crookReachZ + 0.040 * cs],
        [0, L.coreY - 0.068 * cs, L.crookReachZ - 0.014 * cs]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, [
        0.010 * cs, 0.014 * cs, 0.018 * cs, 0.020 * cs, 0.018 * cs, 0.014 * cs, 0.009 * cs
    ], lodSeg(22, 14), 8, { profile: 'd_trim', aspect: 1.35, normalHint: [1, 0, 0] }), 0.16);
    animGroup.add(markNamedPart(makeMesh('staff_crook_spine', spineGeo, matBrass)));
    spineGeo.dispose();

    // Rear Counter-Scroll Spur (-Z balance for back-3/4 silhouette)
    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * cs, -0.048 * cs], [-0.072 * cs, -0.026 * cs], [-0.098 * cs, 0.018 * cs],
        [-0.064 * cs, 0.064 * cs], [-0.022 * cs, 0.044 * cs], [0.014 * cs, 0.074 * cs]
    ], 0.046 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const rearSpur = markNamedPart(makeMesh('staff_rear_spur', spurGeo, matBrass));
    rearSpur.position.set(0, L.crookNeckY + 0.02 * cs, -0.022 * cs);
    animGroup.add(rearSpur);
    spurGeo.dispose();

    // Crook Finial Cap at Hook Tip
    const tipPt = crookPts[crookPts.length - 1];
    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * cs, 0.048 * cs, 0.052 * cs, 0.014 * cs, 2, 2.5), 0.14);
    const finial = markNamedPart(makeMesh('staff_crook_finial', finialGeo, matBrass));
    finial.position.set(0, tipPt[1] - 0.006 * cs, tipPt[2] - 0.008 * cs);
    finial.rotation.x = 0.45;
    animGroup.add(finial);
    finialGeo.dispose();

    // 3 Sculpted Brass Clasp Bands Wrapping the Crook
    const claspDefs = [
        { pos: [0, L.crookNeckY - 0.03 * cs, -0.020 * cs], rotX: -0.06, rad: L.rShaft * 1.30 },
        { pos: [0, L.crookPeakY - 0.010 * cs, 0.088 * cs], rotX: 1.15, rad: L.rShaft * 1.44 },
        { pos: [0, L.coreY + 0.012 * cs, L.crookReachZ + 0.018 * cs], rotX: -0.18, rad: L.rShaft * 1.24 }
    ];
    for (const [idx, cd] of claspDefs.entries()) {
        const claspGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.016 * S], [cd.rad, -0.016 * S], [cd.rad * 1.12, 0], [cd.rad, 0.016 * S], [0, 0.016 * S]
        ], segRadial), 0.12);
        const clasp = makeMesh(`staff_crook_clasp_${idx}`, claspGeo, matIron);
        clasp.position.set(cd.pos[0], cd.pos[1], cd.pos[2]);
        clasp.rotation.x = cd.rotX;
        animGroup.add(clasp);
        claspGeo.dispose();
    }

    // Inner Crook Cradle Prongs Framing the Floating Core
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * cs, 0], [0.014 * cs, 0], [0.007 * cs, 0.052 * cs], [0, 0.064 * cs], [-0.007 * cs, 0.052 * cs]
    ], 0.018 * cs, 0.004 * cs, { axis: 'x', cornerRadius: 0.004 * cs, bevelSegments: 2 }), 0.15);
    const prongTop = makeMesh('staff_cradle_prong_top', prongGeo, matBrass);
    prongTop.position.set(0, L.crookPeakY - 0.018 * cs, 0.122 * cs);
    prongTop.rotation.x = Math.PI;
    animGroup.add(prongTop);

    const prongRear = makeMesh('staff_cradle_prong_rear', prongGeo, matBrass);
    prongRear.position.set(0, L.coreY, -0.008 * cs);
    prongRear.rotation.x = Math.PI * 0.5;
    animGroup.add(prongRear);
    prongGeo.dispose();

    // 5. Floating Arcane Core Crystal (core_pivot + Volumetric Shell Pair)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    crystalGeo.scale(0.82, 1.38, 0.82);
    const corePair = makeVolumetricShellPair('staff_core_crystal', crystalGeo, matCore, matHalo, {
        coreScale: 0.78, gltfSafeOpaqueCore: true
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    crystalGeo.dispose();

    // 6. Optional Counter-Rotating Arcane Rings (Structure Knob)
    if (hasArcaneRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, L.coreZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.46, 0, 0.34] });
        const r1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing1, 0.0085 * cs, 8, lodSeg(24, 16)), 0.14);
        const r1Mesh = makeMesh('staff_arcane_ring_1', r1Geo, matBrass, false);
        r1Mesh.userData.allowFloat = true;
        ring1Offset.add(r1Mesh);
        r1Geo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * cs, 0)), 0.14);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const stud = makeMesh(`staff_ring1_stud_${i}`, studGeo, matCore, false);
            stud.position.set(Math.cos(a) * L.rRing1, Math.sin(a) * L.rRing1, 0);
            stud.userData.allowFloat = true;
            ring1Offset.add(stud);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, L.coreZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.42, 0, -0.52] });
        const r2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, 0.007 * cs, 8, lodSeg(24, 16)), 0.14);
        const r2Mesh = makeMesh('staff_arcane_ring_2', r2Geo, matIron, false);
        r2Mesh.userData.allowFloat = true;
        ring2Offset.add(r2Mesh);
        r2Geo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const stud = makeMesh(`staff_ring2_stud_${i}`, studGeo, matBrass, false);
            stud.position.set(Math.cos(a) * L.rRing2, Math.sin(a) * L.rRing2, 0);
            stud.userData.allowFloat = true;
            ring2Offset.add(stud);
        }
        studGeo.dispose();
    }

    // 7. Optional Skinned Charm Tassel Hanging from Rear Spur (Structure Knob)
    if (hasCharmTassel) {
        const loopGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const charmLoop = makeMesh('staff_tassel_ring', loopGeo, matBrass);
        charmLoop.position.set(0, L.tasselY + 0.010 * S, L.tasselZ);
        animGroup.add(charmLoop);
        loopGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        const charmBead = makeMesh('staff_tassel_bead', beadGeo, matCore);
        charmBead.position.set(0, L.tasselY - 0.004 * S, L.tasselZ);
        animGroup.add(charmBead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.tasselY - 0.008 * S, L.tasselZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('staff_charm_tassel', [
            [0, 0, 0],
            [0.005 * S, -0.072 * S, -0.012 * S],
            [0.010 * S, -0.148 * S, -0.018 * S]
        ], [0.014 * S, 0.024 * S, 0.007 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    rivetGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.coreY, L.coreZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_staff_crook',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.coreY, L.coreZ],
        radius: 0.16 * cs,
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}