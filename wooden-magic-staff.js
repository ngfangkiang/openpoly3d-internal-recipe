// Asset: wooden_magic_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #4 handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center
// Chunky vinyl_chibi gnarled arcane staff with crescent crown, volumetric crystal core, and orbiting rune rings

export const meta = {
    id: 'wooden_magic_staff',
    name: 'Wooden Magic Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_focus'],
    sceneTags: ['weapon', 'staff', 'magic', 'mage', 'wood', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.48, max: 1.92, step: 0.04 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.03 },
        crownStyle: { type: 'select', group: 'structure', default: 'archmage_full', options: ['druid_branch', 'arcane_rings', 'archmage_full'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Elder Archmage Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.72, crownWidth: 0.36, crownStyle: 'archmage_full', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Druid Rod', values: { rarity: 'rare', accentColor: '', staffLength: 1.48, crownWidth: 0.28, crownStyle: 'druid_branch', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Sovereign Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.92, crownWidth: 0.46, crownStyle: 'archmage_full', nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Astral Night Staff', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.76, crownWidth: 0.39, crownStyle: 'arcane_rings', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wildwood Grove Staff', values: { rarity: 'epic', accentColor: '#FF9E2C', staffLength: 1.64, crownWidth: 0.42, crownStyle: 'druid_branch', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_mage', 'arcane_spellbook_tome', 'crystal_mana_potion', 'magic_rune_circle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeRoundedBox,
        makeSmoothBlob, makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.48, 1.92, 1.72);
    const crownWidth = clamp(options.crownWidth, 0.28, 0.46, 0.36);
    const crownStyle = pick(options.crownStyle, ['druid_branch', 'arcane_rings', 'archmage_full'], 'archmage_full');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownWidth, crownStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#9C6B3F', darkWood: '#6B4423', brass: '#B8C4D0', iron: '#3E4652', grip: '#4F3420', leaf: '#56A846', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { wood: '#7D4E35', darkWood: '#4E2E1E', brass: '#C8A464', iron: '#323646', grip: '#3F2838', leaf: '#3B8C5A', tassel: '#8E44AD', glow: '#FF3B6B' },
        legendary: { wood: '#8E5B34', darkWood: '#5A361C', brass: '#D4A24C', iron: '#3A414A', grip: '#5A3A22', leaf: '#469448', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasOrbitRings = crownStyle === 'arcane_rings' || crownStyle === 'archmage_full';
    const hasLeaves = crownStyle === 'druid_branch' || crownStyle === 'archmage_full';
    const hasTassel = crownStyle === 'archmage_full';

    const totalLen = staffLength * S;
    const L = strictLayout({
        S,
        totalLen,
        gripLen: 0.26 * S,
        rGrip: 0.026 * S,
        rShaft: 0.025 * S,
        lowerLen: totalLen * 0.43,
        upperShaftTopY: totalLen * 0.28,
        crownH: totalLen * 0.29,
        crownW: crownWidth * S,
        rCollar: 0.048 * S,
        rCrystal: 0.064 * S,
        rRing1: crownWidth * 0.42 * S,
        rRing2: crownWidth * 0.34 * S,
        offhandY: -0.24 * S
    });

    const matWood = makeMat('mat_staff_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'bark', weathering: roleProfile.weatheringPreset });
    const matDarkWood = makeMat('mat_staff_wood_dark', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.03, microKind: 'bark', weathering: roleProfile.weatheringPreset });
    const matBrass = makeMat('mat_staff_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_staff_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matLeaf = makeMat('mat_staff_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.60, metalness: 0.02 });
    const matTassel = makeMat('mat_staff_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matCrystal = makeMat('mat_staff_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_staff_halo', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.32 : 0.16, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    registerMaterialEffect(matCrystal, { pulseHz: 1.4, pulseAmpRange: [0.7, 1.35] });
    registerMaterialEffect(matHalo, { pulseHz: 1.4, pulseAmpRange: [0.6, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_wood) matByName.mat_staff_wood.color.set(p.wood);
        if (matByName.mat_staff_wood_dark) matByName.mat_staff_wood_dark.color.set(p.darkWood);
        if (matByName.mat_staff_brass) matByName.mat_staff_brass.color.set(p.brass);
        if (matByName.mat_staff_iron) matByName.mat_staff_iron.color.set(p.iron);
        if (matByName.mat_staff_grip) matByName.mat_staff_grip.color.set(p.grip);
        if (matByName.mat_staff_leaf) matByName.mat_staff_leaf.color.set(p.leaf);
        if (matByName.mat_staff_tassel) matByName.mat_staff_tassel.color.set(p.tassel);
        if (matByName.mat_staff_crystal) {
            matByName.mat_staff_crystal.color.set(g);
            setDayEmissive(matByName.mat_staff_crystal, g, 0.45);
            setNightEmissive(matByName.mat_staff_crystal, g, 1.55);
        }
        if (matByName.mat_staff_halo) {
            matByName.mat_staff_halo.color.set(g);
            matByName.mat_staff_halo.opacity = applied.nightMode ? 0.32 : 0.16;
            setDayEmissive(matByName.mat_staff_halo, g, 0.35);
            setNightEmissive(matByName.mat_staff_halo, g, 1.25);
        }
    });

    // 1. Primary ergonomic wrapped grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCrystal }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'staff_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Gnarled wooden lower shaft + offhand leather wrap + brass butt ferrule
    const lowerPts = [
        [0, -L.gripLen * 0.42, 0],
        [0.006 * S, L.offhandY, 0.005 * S],
        [-0.008 * S, -L.lowerLen * 0.68, -0.006 * S],
        [0, -L.lowerLen + 0.06 * S, 0]
    ];
    const lowerShaftGeo = makeTaperedTube(lowerPts, [L.rShaft * 1.04, L.rShaft * 0.96, L.rShaft * 0.90, L.rShaft * 0.84], 18, 12);
    const lowerShaft = markNamedPart(makeMesh('staff_shaft_lower', lowerShaftGeo, matWood));
    animGroup.add(lowerShaft);
    lowerShaftGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.02, L.offhandY - 0.075 * S, L.offhandY + 0.075 * S, {
        turns: 4.5, samples: 40, thickness: 0.006 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    const offhandWrap = markNamedPart(makeMesh('staff_offhand_wrap', offhandWrapGeo, matGrip));
    offhandWrap.position.set(0.005 * S, 0, 0.004 * S);
    animGroup.add(offhandWrap);
    offhandWrapGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rShaft * 1.18, -0.012 * S], [L.rShaft * 1.28, 0],
        [L.rShaft * 1.18, 0.012 * S], [0, 0.012 * S]
    ], 14);
    for (const [idx, dy] of [-0.082 * S, 0.082 * S].entries()) {
        const band = makeMesh(`staff_offhand_band_${idx}`, bandGeo, matBrass);
        band.position.set(0.005 * S, L.offhandY + dy, 0.004 * S);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const buttY = -L.lowerLen;
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaft * 0.65, 0.018 * S], [L.rShaft * 1.32, 0.052 * S],
        [L.rShaft * 1.16, 0.085 * S], [L.rShaft * 1.24, 0.112 * S], [0, 0.112 * S]
    ], 14), 0.12);
    const buttFerrule = markNamedPart(makeMesh('staff_butt_ferrule', ferruleGeo, matBrass));
    buttFerrule.position.set(0, buttY, 0);
    animGroup.add(buttFerrule);
    ferruleGeo.dispose();

    const buttCapGeo = makeLatheProfile([
        [0, -0.052 * S], [L.rShaft * 0.42, -0.024 * S], [L.rShaft * 0.88, 0.018 * S], [0, 0.022 * S]
    ], 10);
    const buttCap = makeMesh('staff_butt_cap', buttCapGeo, matIron);
    buttCap.position.set(0, buttY + 0.008 * S, 0);
    animGroup.add(buttCap);
    buttCapGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rButt = makeMesh(`staff_butt_rivet_${i}`, rivetGeo, matIron);
        rButt.position.set(Math.cos(ang) * L.rShaft * 1.22, buttY + 0.068 * S, Math.sin(ang) * L.rShaft * 1.22);
        animGroup.add(rButt);
    }

    // 3. Gnarled upper shaft + burl + sculpted brass neck collar & rune medallions
    const collarY = L.upperShaftTopY;
    const upperPts = [
        [0, L.gripLen * 0.42, 0],
        [-0.012 * S, collarY * 0.45, 0.008 * S],
        [0.010 * S, collarY * 0.78, -0.006 * S],
        [0, collarY + 0.02 * S, 0]
    ];
    const upperShaftGeo = makeTaperedTube(upperPts, [L.rShaft * 1.04, L.rShaft * 1.08, L.rShaft * 1.22, L.rShaft * 1.48], 18, 12);
    const upperShaft = markNamedPart(makeMesh('staff_shaft_upper', upperShaftGeo, matWood));
    animGroup.add(upperShaft);
    upperShaftGeo.dispose();

    const burlGeo = makeSmoothBlob(0.036 * S, { wSeg: 12, hSeg: 10, amp: 0.16, freq: 2.8, scaleX: 1.15, scaleY: 1.45, scaleZ: 1.1, seed: 42 });
    const burlMesh = makeMesh('staff_wood_burl', burlGeo, matDarkWood);
    burlMesh.position.set(-0.012 * S, collarY * 0.56, 0.006 * S);
    animGroup.add(burlMesh);
    burlGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.062 * S], [L.rShaft * 1.42, -0.062 * S], [L.rCollar * 1.12, -0.034 * S],
        [L.rCollar * 0.94, 0.004 * S], [L.rCollar * 1.26, 0.044 * S], [L.rCollar * 1.06, 0.068 * S], [0, 0.068 * S]
    ], 16), 0.14);
    const neckCollar = markNamedPart(makeMesh('staff_neck_collar', neckCollarGeo, matBrass));
    neckCollar.position.set(0, collarY, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_staff_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const r = i % 2 === 0 ? w * 0.30 : w * 0.14;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    for (const sz of [1, -1]) {
        const plaque = makeMesh(`staff_collar_plaque_${sz > 0 ? 'f' : 'b'}`, plaqueGeo, matIron);
        plaque.position.set(0, collarY + 0.004 * S, sz * (L.rCollar * 0.96));
        animGroup.add(plaque);
        mountSurfaceDecal(`staff_collar_sigil_${sz > 0 ? 'f' : 'b'}`, plaque, sigilMat, [0.056 * S, 0.056 * S], {
            face: sz > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    plaqueGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const rCol = makeMesh(`staff_collar_rivet_${i}`, rivetGeo, matIron);
        rCol.position.set(Math.cos(ang) * L.rCollar * 1.10, collarY - 0.034 * S, Math.sin(ang) * L.rCollar * 1.10);
        animGroup.add(rCol);
    }
    rivetGeo.dispose();

    // 4. Oversized gnarled wooden crescent crown cradle + sculpted brass brace
    const hw = L.crownW * 0.5;
    const crownBaseY = collarY + 0.032 * S;
    const coreCenterY = crownBaseY + L.crownH * 0.50;
    const crownTopY = crownBaseY + L.crownH;

    const branchLPts = [
        [-0.012 * S, crownBaseY - 0.018 * S, 0],
        [-hw * 0.62, crownBaseY + L.crownH * 0.18, 0.018 * S],
        [-hw * 0.98, crownBaseY + L.crownH * 0.48, 0.006 * S],
        [-hw * 0.68, crownBaseY + L.crownH * 0.84, -0.014 * S],
        [hw * 0.16, crownTopY, 0.008 * S],
        [hw * 0.34, crownTopY - 0.052 * S, 0.018 * S]
    ];
    const branchLGeo = makeTaperedTube(branchLPts, [0.034 * S, 0.031 * S, 0.028 * S, 0.024 * S, 0.018 * S, 0.009 * S], 26, 12);
    const branchL = markNamedPart(makeMesh('staff_crown_branch_l', branchLGeo, matWood));
    animGroup.add(branchL);
    branchLGeo.dispose();

    const branchRPts = [
        [0.014 * S, crownBaseY - 0.018 * S, 0],
        [hw * 0.56, crownBaseY + L.crownH * 0.14, -0.016 * S],
        [hw * 0.86, crownBaseY + L.crownH * 0.40, 0.012 * S],
        [hw * 0.66, crownBaseY + L.crownH * 0.66, 0.020 * S],
        [hw * 0.44, crownBaseY + L.crownH * 0.72, 0.006 * S]
    ];
    const branchRGeo = makeTaperedTube(branchRPts, [0.031 * S, 0.027 * S, 0.023 * S, 0.017 * S, 0.009 * S], 22, 12);
    const branchR = markNamedPart(makeMesh('staff_crown_branch_r', branchRGeo, matDarkWood));
    animGroup.add(branchR);
    branchRGeo.dispose();

    const twigLPts = [
        [-hw * 0.90, crownBaseY + L.crownH * 0.44, 0.006 * S],
        [-hw * 1.12, crownBaseY + L.crownH * 0.62, -0.018 * S],
        [-hw * 1.02, crownBaseY + L.crownH * 0.78, -0.024 * S]
    ];
    const twigLGeo = makeTaperedTube(twigLPts, [0.015 * S, 0.010 * S, 0.005 * S], 10, 8);
    animGroup.add(makeMesh('staff_crown_twig_l', twigLGeo, matDarkWood));
    twigLGeo.dispose();

    const twigRPts = [
        [hw * 0.78, crownBaseY + L.crownH * 0.36, 0.010 * S],
        [hw * 1.04, crownBaseY + L.crownH * 0.48, -0.016 * S],
        [hw * 0.96, crownBaseY + L.crownH * 0.64, -0.022 * S]
    ];
    const twigRGeo = makeTaperedTube(twigRPts, [0.014 * S, 0.009 * S, 0.005 * S], 10, 8);
    animGroup.add(makeMesh('staff_crown_twig_r', twigRGeo, matWood));
    twigRGeo.dispose();

    const braceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.66, 0.068 * S], [-hw * 0.46, 0.018 * S], [0, -0.012 * S],
        [hw * 0.46, 0.018 * S], [hw * 0.62, 0.064 * S], [hw * 0.48, 0.088 * S],
        [0, 0.032 * S], [-hw * 0.52, 0.092 * S]
    ], 0.036 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const crownBrace = markNamedPart(makeMesh('staff_crown_brace', braceGeo, matBrass));
    crownBrace.position.set(0, crownBaseY + 0.016 * S, 0);
    animGroup.add(crownBrace);
    braceGeo.dispose();

    const bindGeo = new THREE.TorusGeometry(0.031 * S, 0.007 * S, 8, 14);
    const bindL = makeMesh('staff_crown_bind_l', bindGeo, matBrass);
    bindL.position.set(-hw * 0.52, crownBaseY + L.crownH * 0.16, 0.014 * S);
    bindL.rotation.set(0.3, 0.2, 0.95);
    animGroup.add(bindL);
    const bindR = makeMesh('staff_crown_bind_r', bindGeo, matBrass);
    bindR.position.set(hw * 0.48, crownBaseY + L.crownH * 0.13, -0.012 * S);
    bindR.rotation.set(-0.25, -0.2, -0.95);
    animGroup.add(bindR);
    bindGeo.dispose();

    // 5. Floating faceted arcane crystal core + volumetric halo under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCrystal * 1.48], [L.rCrystal * 0.86, -L.rCrystal * 0.22],
        [L.rCrystal * 0.96, L.rCrystal * 0.18], [0, L.rCrystal * 1.56]
    ], 6)), 0.18);
    const corePair = makeVolumetricShellPair('staff_core_crystal', crystalGeo, matCrystal, matHalo, { coreScale: 0.84, gltfSafeOpaqueCore: true });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    crystalGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)), 0.16);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const shard = makeMesh(`staff_core_shard_${idx}`, shardGeo, matCrystal, false);
        shard.position.set(sgn * (L.rCrystal * 1.24), sgn * (L.rCrystal * 0.56), -sgn * (L.rCrystal * 0.35));
        shard.scale.set(0.72, 1.45, 0.72);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // 6. Optional counter-rotating brass astrolabe rings (arcane_rings / archmage_full)
    if (hasOrbitRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.42, 0, 0.28] });
        const r1Geo = new THREE.TorusGeometry(L.rRing1, 0.0085 * S, 8, 28);
        const r1Mesh = makeMesh('staff_orbit_ring_1', r1Geo, matBrass, false);
        r1Mesh.userData.allowFloat = true;
        ring1Off.add(r1Mesh);
        r1Geo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.14);
        for (const sgn of [-1, 1]) {
            const stud = makeMesh(`staff_ring1_gem_${sgn > 0 ? 'p' : 'n'}`, studGeo, matCrystal, false);
            stud.position.set(sgn * L.rRing1, 0, 0);
            stud.userData.allowFloat = true;
            ring1Off.add(stud);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -26, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.48, 0.5, -0.34] });
        const r2Geo = new THREE.TorusGeometry(L.rRing2, 0.0068 * S, 8, 24);
        const r2Mesh = makeMesh('staff_orbit_ring_2', r2Geo, matIron, false);
        r2Mesh.userData.allowFloat = true;
        ring2Off.add(r2Mesh);
        r2Geo.dispose();

        for (const sgn of [-1, 1]) {
            const stud2 = makeMesh(`staff_ring2_gem_${sgn > 0 ? 'p' : 'n'}`, studGeo, matBrass, false);
            stud2.position.set(0, sgn * L.rRing2, 0);
            stud2.userData.allowFloat = true;
            ring2Off.add(stud2);
        }
        studGeo.dispose();
    }

    // 7. Optional sculpted vinyl forest leaves & dewdrop buds (druid_branch / archmage_full)
    if (hasLeaves) {
        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.022 * S, 0.024 * S], [0.018 * S, 0.060 * S],
            [0, 0.088 * S], [-0.018 * S, 0.060 * S], [-0.022 * S, 0.024 * S]
        ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
        const leafSpecs = [
            { pos: [-hw * 0.94, crownBaseY + L.crownH * 0.44, 0.018 * S], rot: [0.35, -0.45, 0.85], sc: 1.05 },
            { pos: [-hw * 0.72, crownBaseY + L.crownH * 0.80, -0.018 * S], rot: [-0.30, 0.50, 0.40], sc: 0.92 },
            { pos: [hw * 0.80, crownBaseY + L.crownH * 0.36, 0.020 * S], rot: [0.25, 0.40, -0.92], sc: 1.0 },
            { pos: [hw * 0.62, crownBaseY + L.crownH * 0.64, -0.014 * S], rot: [-0.28, -0.35, -0.52], sc: 0.84 }
        ];
        for (const [idx, ls] of leafSpecs.entries()) {
            const leaf = makeMesh(`staff_crown_leaf_${idx}`, leafGeo, matLeaf);
            leaf.position.set(ls.pos[0], ls.pos[1], ls.pos[2]);
            leaf.rotation.set(ls.rot[0], ls.rot[1], ls.rot[2]);
            leaf.scale.setScalar(ls.sc);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const budGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        const budL = makeMesh('staff_crown_bud_l', budGeo, matCrystal, false);
        budL.position.set(-hw * 1.02, crownBaseY + L.crownH * 0.78, -0.024 * S);
        animGroup.add(budL);
        const budR = makeMesh('staff_crown_bud_r', budGeo, matCrystal, false);
        budR.position.set(hw * 0.96, crownBaseY + L.crownH * 0.64, -0.022 * S);
        animGroup.add(budR);
        budGeo.dispose();
    }

    // 8. Optional skinned arcane collar tassel + carved rune charm (archmage_full)
    if (hasTassel) {
        const eyeletGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const eyelet = makeMesh('staff_tassel_ring', eyeletGeo, matBrass);
        eyelet.position.set(-L.rCollar * 1.18, collarY - 0.012 * S, 0);
        eyelet.rotation.y = Math.PI * 0.5;
        animGroup.add(eyelet);
        eyeletGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [-L.rCollar * 1.24, collarY - 0.022 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('staff_tassel_ribbon', [
            [0, 0, 0], [-0.014 * S, -0.068 * S, 0.010 * S], [-0.022 * S, -0.135 * S, 0.016 * S]
        ], [0.015 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const charmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.012 * S, 0.005 * S, 2, 2.4), 0.12);
        const charm = makeMesh('staff_collar_charm', charmGeo, matBrass);
        charm.position.set(L.rCollar * 1.16, collarY - 0.032 * S, 0);
        charm.rotation.z = 0.18;
        animGroup.add(charm);
        charmGeo.dispose();
    }

    // 9. Sockets & analytical collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, crownTopY + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}