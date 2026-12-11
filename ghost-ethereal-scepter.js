// Asset: ghost_ethereal_scepter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'ghost_ethereal_scepter',
    name: 'Ghost Ethereal Scepter',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_channeling'],
    sceneTags: ['weapon', 'scepter', 'staff', 'ghost', 'ethereal', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.52, min: 1.18, max: 1.82, step: 0.08 },
        crownSpan: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_ethereal', options: ['full_ethereal', 'rings_only', 'tassel_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Phantom Sovereign',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 1.52, crownSpan: 0.38, attachmentStyle: 'full_ethereal', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wisp Wand Scepter',
            values: { rarity: 'rare', accentColor: '', shaftLength: 1.18, crownSpan: 0.28, attachmentStyle: 'tassel_only', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Arch-Wraith Staff',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 1.82, crownSpan: 0.48, attachmentStyle: 'full_ethereal', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Ectoplasm',
            values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.58, crownSpan: 0.40, attachmentStyle: 'full_ethereal', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crowned Lich Rod',
            values: { rarity: 'epic', accentColor: '#C084FC', shaftLength: 1.44, crownSpan: 0.44, attachmentStyle: 'rings_only', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['phantom_lantern_shield', 'spectral_mage_hood', 'wraith_soul_potion', 'ethereal_spirit_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.18, 1.82, 1.52);
    const crownSpan = clamp(options.crownSpan, 0.28, 0.48, 0.38);
    const attachmentStyle = pick(options.attachmentStyle, ['full_ethereal', 'rings_only', 'tassel_only'], 'full_ethereal');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, crownSpan, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'mage_chibi'
    });

    const PALETTES = {
        rare: { wood: '#353C4A', metal: '#B8C6D8', darkMetal: '#2A303C', bone: '#DCE6F2', grip: '#39465C', cloth: '#4C7FB8', glow: '#38E8FF' },
        epic: { wood: '#362D47', metal: '#A8B0D4', darkMetal: '#272336', bone: '#E4DFF2', grip: '#453054', cloth: '#8B5CF6', glow: '#B874FF' },
        legendary: { wood: '#2E3545', metal: '#D4B46A', darkMetal: '#252A36', bone: '#E8EEF5', grip: '#43324D', cloth: '#2FB8A8', glow: '#4AF5D8' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasOrbitRings = attachmentStyle !== 'tassel_only';
    const hasSpectralTassel = attachmentStyle !== 'rings_only';

    const gripLenVal = 0.28 * S;
    const totalH = shaftLength * S;
    const crownHVal = Math.max(0.32 * S, totalH * 0.28);
    const upperShaftLenVal = Math.max(0.34 * S, totalH * 0.36);
    const lowerShaftLenVal = Math.max(0.28 * S, totalH - crownHVal - upperShaftLenVal - gripLenVal * 0.6);
    const collarYVal = gripLenVal * 0.5 + upperShaftLenVal;
    const crownCenterYVal = collarYVal + crownHVal * 0.56;
    const tipYVal = collarYVal + crownHVal + 0.08 * S;
    const finialBaseYVal = -gripLenVal * 0.5 - lowerShaftLenVal;

    const L = strictLayout({
        S,
        rGrip: 0.024 * S,
        gripLen: gripLenVal,
        rShaftTop: 0.026 * S,
        rShaftMid: 0.022 * S,
        rShaftBot: 0.020 * S,
        upperShaftLen: upperShaftLenVal,
        lowerShaftLen: lowerShaftLenVal,
        collarY: collarYVal,
        rCollar: 0.068 * S,
        crownW: crownSpan * S,
        crownH: crownHVal,
        crownThickX: 0.054 * S,
        crownCenterY: crownCenterYVal,
        rCore: 0.056 * S,
        rRingOuter: crownSpan * 0.54 * S,
        rRingInner: crownSpan * 0.42 * S,
        finialBaseY: finialBaseYVal,
        finialTipY: finialBaseYVal - 0.14 * S,
        tipY: tipYVal,
        hasOrbitRings,
        hasSpectralTassel
    });

    const matWood = makeMat('mat_scepter_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.04, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_scepter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_scepter_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBone = makeMat('mat_scepter_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.44, metalness: 0.05, microKind: 'horn_bone'
    });
    const matGrip = makeMat('mat_scepter_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_scepter_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_scepter_core', 'emissive_core', {
        color: glowHex, roughness: 0.09, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_scepter_halo', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.06,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scepter_wood) matByName.mat_scepter_wood.color.set(p.wood);
        if (matByName.mat_scepter_metal) matByName.mat_scepter_metal.color.set(p.metal);
        if (matByName.mat_scepter_dark_metal) matByName.mat_scepter_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_scepter_bone) matByName.mat_scepter_bone.color.set(p.bone);
        if (matByName.mat_scepter_grip) matByName.mat_scepter_grip.color.set(p.grip);
        if (matByName.mat_scepter_cloth) matByName.mat_scepter_cloth.color.set(p.cloth);
        if (matByName.mat_scepter_core) {
            matByName.mat_scepter_core.color.set(g);
            setDayEmissive(matByName.mat_scepter_core, g, 0.42);
            setNightEmissive(matByName.mat_scepter_core, g, 1.55);
        }
        if (matByName.mat_scepter_halo) {
            matByName.mat_scepter_halo.color.set(g);
            setDayEmissive(matByName.mat_scepter_halo, g, 0.30);
            setNightEmissive(matByName.mat_scepter_halo, g, 1.15);
        }
    });

    // 1. Ergonomic wrapped grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'scepter_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted upper shaft & ornamental ferrule collars
    const upperShaftY0 = gripRes.topY - 0.025 * S;
    const upperShaftY1 = L.collarY + 0.025 * S;
    const upperShaftGeo = makeLatheProfile([
        [0, upperShaftY0],
        [L.rShaftMid * 1.15, upperShaftY0],
        [L.rShaftMid, upperShaftY0 + 0.04 * S],
        [L.rShaftMid * 0.92, (upperShaftY0 + upperShaftY1) * 0.5],
        [L.rShaftTop * 1.18, upperShaftY1 - 0.05 * S],
        [L.rShaftTop * 1.38, upperShaftY1],
        [0, upperShaftY1]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('scepter_upper_shaft', upperShaftGeo, matWood)));
    upperShaftGeo.dispose();

    const midBandY = (upperShaftY0 + upperShaftY1) * 0.52;
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036 * S], [L.rShaftMid * 1.32, -0.032 * S], [L.rShaftMid * 1.55, 0],
        [L.rShaftMid * 1.32, 0.032 * S], [0, 0.036 * S]
    ], 10), 0.14);
    const midBand = makeMesh('scepter_mid_ferrule', midBandGeo, matMetal);
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    // Asymmetric phantom spine fin along +Z of upper shaft
    const finH = (upperShaftY1 - upperShaftY0) * 0.56;
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -finH * 0.45], [0.042 * S, -finH * 0.18], [0.058 * S, finH * 0.18],
        [0.028 * S, finH * 0.48], [0, finH * 0.35]
    ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
    const shaftFin = markNamedPart(makeMesh('scepter_spine_fin', finGeo, matBone));
    shaftFin.position.set(0, midBandY + 0.04 * S, L.rShaftMid * 0.65);
    animGroup.add(shaftFin);
    finGeo.dispose();

    // 3. Lower shaft & counterweight lantern-spike pommel finial
    const lowerShaftY0 = L.finialBaseY;
    const lowerShaftY1 = gripRes.pommelBottomY + 0.028 * S;
    const lowerShaftGeo = makeLatheProfile([
        [0, lowerShaftY0],
        [L.rShaftBot * 1.28, lowerShaftY0],
        [L.rShaftBot * 0.94, (lowerShaftY0 + lowerShaftY1) * 0.5],
        [L.rShaftMid * 1.10, lowerShaftY1],
        [0, lowerShaftY1]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('scepter_lower_shaft', lowerShaftGeo, matWood)));
    lowerShaftGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.finialTipY],
        [0.014 * S, L.finialTipY + 0.035 * S],
        [0.042 * S, L.finialBaseY - 0.055 * S],
        [0.052 * S, L.finialBaseY - 0.022 * S],
        [0.032 * S, L.finialBaseY + 0.018 * S],
        [0, L.finialBaseY + 0.022 * S]
    ], 10), 0.14);
    animGroup.add(markNamedPart(makeMesh('scepter_pommel_finial', finialGeo, matMetal)));
    finialGeo.dispose();

    const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.14);
    for (const sz of [-1, 1]) {
        const pGem = makeMesh(`pommel_side_gem_${sz > 0 ? 'f' : 'b'}`, pommelGemGeo, matCore, false);
        pGem.position.set(0, L.finialBaseY - 0.036 * S, sz * 0.038 * S);
        animGroup.add(pGem);
    }
    pommelGemGeo.dispose();

    // 4. Sculpted gothic chalice collar & medallion escutcheon
    const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.055 * S],
        [L.rShaftTop * 1.45, -0.050 * S],
        [L.rCollar * 0.72, -0.015 * S],
        [L.rCollar * 1.12, 0.025 * S],
        [L.rCollar * 0.95, 0.058 * S],
        [0, 0.062 * S]
    ], 12), 0.14);
    const chaliceMesh = markNamedPart(makeMesh('scepter_chalice_collar', chaliceGeo, matDarkMetal));
    chaliceMesh.position.set(0, L.collarY, 0);
    animGroup.add(chaliceMesh);
    chaliceGeo.dispose();

    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 1.52, 0.088 * S, 0.104 * S, 0.014 * S, 2, 2.4), 0.14);
    const escutcheon = markNamedPart(makeMesh('scepter_collar_escutcheon', escutcheonGeo, matMetal));
    escutcheon.position.set(0, L.collarY + 0.022 * S, 0);
    animGroup.add(escutcheon);
    escutcheonGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_scepter_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.42, w * 0.22, Math.PI, 0);
        ctx2d.lineTo(w * 0.72, h * 0.72);
        ctx2d.lineTo(w * 0.60, h * 0.62);
        ctx2d.lineTo(w * 0.50, h * 0.75);
        ctx2d.lineTo(w * 0.40, h * 0.62);
        ctx2d.lineTo(w * 0.28, h * 0.72);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.42, h * 0.42, w * 0.045, 0, Math.PI * 2);
        ctx2d.arc(w * 0.58, h * 0.42, w * 0.045, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.22, clipCircle: true });

    mountSurfaceDecal('scepter_sigil_l', escutcheon, sigilMat, [0.068 * S, 0.068 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('scepter_sigil_r', escutcheon, sigilMat, [0.068 * S, 0.068 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Oversized asymmetric spectral crescent crown cage (in +/-Z, thickness along X)
    const hw = L.crownW * 0.5;
    const ch = L.crownH;
    const frontProngGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.015 * S, -0.01 * S],
        [hw * 0.78, 0.05 * ch],
        [hw * 1.06, 0.46 * ch],
        [hw * 0.84, 0.86 * ch],
        [hw * 0.22, 1.12 * ch],
        [hw * 0.48, 0.76 * ch],
        [hw * 0.68, 0.48 * ch],
        [hw * 0.44, 0.16 * ch],
        [0.012 * S, 0.08 * ch]
    ], L.crownThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.16);
    const frontProng = markNamedPart(makeMesh('scepter_crown_prong_f', frontProngGeo, matBone));
    frontProng.position.set(0, L.collarY + 0.03 * S, 0);
    animGroup.add(frontProng);
    frontProngGeo.dispose();

    const rearProngGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.015 * S, -0.01 * S],
        [-hw * 0.40, 0.14 * ch],
        [-hw * 0.62, 0.44 * ch],
        [-hw * 0.44, 0.72 * ch],
        [-hw * 0.16, 0.94 * ch],
        [-hw * 0.76, 0.78 * ch],
        [-hw * 0.96, 0.42 * ch],
        [-hw * 0.72, 0.06 * ch]
    ], L.crownThickX * 0.92, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.16);
    const rearProng = markNamedPart(makeMesh('scepter_crown_prong_b', rearProngGeo, matBone));
    rearProng.position.set(0, L.collarY + 0.03 * S, 0);
    animGroup.add(rearProng);
    rearProngGeo.dispose();

    // Metal outer trim ribs & lateral arched cage struts for full 360-degree depth
    for (const sx of [-1, 1]) {
        const ribGeo = makeTaperedTube([
            [sx * 0.022 * S, L.collarY + 0.03 * S, 0],
            [sx * (hw * 0.56), L.collarY + ch * 0.38, 0],
            [sx * (hw * 0.46), L.collarY + ch * 0.74, 0],
            [sx * 0.018 * S, L.collarY + ch * 0.96, 0]
        ], [0.018 * S, 0.015 * S, 0.012 * S, 0.010 * S], 14, 8, { profile: 'd_trim' });
        animGroup.add(makeMesh(`scepter_cage_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matMetal));
        ribGeo.dispose();
    }

    // Crown apex gothic finial cap bridging the lateral ribs
    const apexGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.025 * S], [0.036 * S, -0.010 * S], [0.044 * S, 0.018 * S],
        [0.024 * S, 0.055 * S], [0.008 * S, 0.095 * S], [0, 0.105 * S]
    ], 10), 0.15);
    const apexCap = markNamedPart(makeMesh('scepter_crown_apex', apexGeo, matMetal));
    apexCap.position.set(0, L.collarY + ch * 0.95, 0);
    animGroup.add(apexCap);
    apexGeo.dispose();

    // Chunky brass studs on collar and crown shoulders
    const studGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const colStud = makeMesh(`collar_stud_${sz > 0 ? 'f' : 'b'}`, studGeo, matMetal);
        colStud.position.set(0, L.collarY + 0.022 * S, sz * (L.rCollar * 0.95));
        animGroup.add(colStud);
        for (const sx of [-1, 1]) {
            const crownStud = makeMesh(`crown_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matMetal);
            crownStud.position.set(sx * (L.crownThickX * 0.48), L.collarY + ch * 0.46, sz * (hw * 0.80));
            animGroup.add(crownStud);
        }
    }
    studGeo.dispose();

    // 6. Levitating Ethereal Ghost Core under `core_pivot`
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.2 }
    }));

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)), 0.12);
    const coreVol = makeVolumetricShellPair('scepter_soul_core', coreCrystalGeo, matCore, matHalo, {
        coreScale: 0.78, gltfSafeOpaqueCore: true
    });
    coreVol.coreMesh.userData.allowFloat = true;
    coreVol.haloMesh.userData.allowFloat = true;
    corePivot.add(coreVol.group);
    coreCrystalGeo.dispose();

    const wispGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    for (const [idx, ang] of [0, Math.PI * 0.67, Math.PI * 1.33].entries()) {
        const wisp = makeMesh(`scepter_core_wisp_${idx + 1}`, wispGeo, matCore, false);
        wisp.position.set(Math.cos(ang) * L.rCore * 1.48, (idx - 1) * 0.026 * S, Math.sin(ang) * L.rCore * 1.48);
        wisp.userData.allowFloat = true;
        corePivot.add(wisp);
    }
    wispGeo.dispose();

    // 7. Counter-Rotating Arcane Orbital Rings (structure knob)
    if (L.hasOrbitRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.crownCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.34, 0, 0.22] });
        const ring1Geo = new THREE.TorusGeometry(L.rRingOuter, 0.0085 * S, 8, 24);
        const ring1Mesh = makeMesh('scepter_orbit_ring_outer', ring1Geo, matMetal);
        ring1Mesh.rotation.x = Math.PI * 0.5;
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        for (const [idx, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
            const rNode = makeMesh(`ring_1_rune_${idx + 1}`, nodeGeo, matCore, false);
            rNode.position.set(Math.cos(ang) * L.rRingOuter, 0, Math.sin(ang) * L.rRingOuter);
            rNode.userData.allowFloat = true;
            ring1Offset.add(rNode);
        }
        nodeGeo.dispose();

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.crownCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.38, 0, -0.26] });
        const ring2Geo = new THREE.TorusGeometry(L.rRingInner, 0.007 * S, 8, 20);
        const ring2Mesh = makeMesh('scepter_orbit_ring_inner', ring2Geo, matBone);
        ring2Mesh.rotation.x = Math.PI * 0.5;
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (const [idx, ang] of [Math.PI * 0.25, Math.PI * 1.25].entries()) {
            const bead = makeMesh(`ring_2_bead_${idx + 1}`, beadGeo, matMetal);
            bead.position.set(Math.cos(ang) * L.rRingInner, 0, Math.sin(ang) * L.rRingInner);
            bead.userData.allowFloat = true;
            ring2Offset.add(bead);
        }
        beadGeo.dispose();
    }

    // 8. Skinned Spectral Ribbon Tassel (structure knob)
    if (L.hasSpectralTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('scepter_pommel_ring', ringGeo, matMetal);
        pommelRing.position.set(0, L.finialTipY - 0.008 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.finialTipY - 0.014 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('scepter_spectral_tassel', [
            [0, 0, 0],
            [0.010 * S, -0.068 * S, -0.012 * S],
            [0.016 * S, -0.142 * S, -0.020 * S]
        ], [0.016 * S, 0.026 * S, 0.007 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 9. Standard Hardware Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.14 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_scepter_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}