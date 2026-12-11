// Asset: crystal_scepter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center
export const meta = {
    id: 'crystal_scepter',
    name: 'Arcane Crystal Scepter',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'arcane_focus', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'scepter', 'staff', 'crystal', 'mage', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.78, max: 1.45, step: 0.09 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        hasOrbitalRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Sovereign', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.05, crownWidth: 0.34, hasOrbitalRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Rod', values: { rarity: 'rare', accentColor: '', shaftLength: 0.78, crownWidth: 0.24, hasOrbitalRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archmage Grandstaff', values: { rarity: 'legendary', accentColor: '', shaftLength: 1.45, crownWidth: 0.44, hasOrbitalRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Conduit', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.14, crownWidth: 0.36, hasOrbitalRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Relic', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 0.96, crownWidth: 0.42, hasOrbitalRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arcane_vinyl_mage', 'crystal_spell_tome', 'astral_mana_potion', 'celestial_halo_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.78, 1.45, 1.05);
    const crownWidth = clamp(options.crownWidth, 0.24, 0.44, 0.34);
    const hasOrbitalRings = options.hasOrbitalRings !== undefined ? Boolean(options.hasOrbitalRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, crownWidth, hasOrbitalRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#5B4636', metal: '#B8C4D0', dark: '#363D4A', grip: '#4A3428', tassel: '#2F6FD6', glow: '#38BDF8' },
        epic: { wood: '#3E2D4C', metal: '#C5B8D8', dark: '#272336', grip: '#3A2838', tassel: '#8B5CF6', glow: '#C084FC' },
        legendary: { wood: '#6E4726', metal: '#D4A24C', dark: '#2C313A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const upperShaftLen = shaftLength * 0.56 * S;
    const lowerShaftLen = shaftLength * 0.22 * S;
    const gripLen = 0.28 * S;
    const crownW = crownWidth * S;
    const crownH = crownW * 1.18;
    const neckY = gripLen * 0.5 + upperShaftLen - 0.012 * S;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.024 * S,
        upperShaftLen,
        lowerShaftLen,
        rShaft: 0.023 * S,
        neckY,
        crownW,
        crownH,
        crownThickX: 0.056 * S,
        coreY: neckY + crownH * 0.56,
        rCore: crownW * 0.22,
        coreH: crownH * 0.34,
        rRing1: crownW * 0.44,
        rRing2: crownW * 0.34,
        tipY: neckY + crownH * 1.10
    });

    const matWood = makeMat('mat_scepter_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_scepter_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_scepter_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_scepter_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_scepter_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_scepter_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.09, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_scepter_halo', 'glass_clear', {
        color: glowHex, roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    registerMaterialEffect(matCrystal, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scepter_wood) matByName.mat_scepter_wood.color.set(p.wood);
        if (matByName.mat_scepter_metal) matByName.mat_scepter_metal.color.set(p.metal);
        if (matByName.mat_scepter_dark) matByName.mat_scepter_dark.color.set(p.dark);
        if (matByName.mat_scepter_grip) matByName.mat_scepter_grip.color.set(p.grip);
        if (matByName.mat_scepter_tassel) matByName.mat_scepter_tassel.color.set(p.tassel);
        if (matByName.mat_scepter_crystal) {
            matByName.mat_scepter_crystal.color.set(g);
            setDayEmissive(matByName.mat_scepter_crystal, g, 0.38);
            setNightEmissive(matByName.mat_scepter_crystal, g, 1.55);
        }
        if (matByName.mat_scepter_halo) {
            matByName.mat_scepter_halo.color.set(g);
            setDayEmissive(matByName.mat_scepter_halo, g, 0.20);
            setNightEmissive(matByName.mat_scepter_halo, g, 0.95);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matCrystal }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const upperBaseY = gripRes.topY - 0.016 * S;
    const uH = L.neckY - upperBaseY + 0.016 * S;
    const upperShaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.48, 0.012 * S],
        [L.rShaft * 1.32, 0.042 * S],
        [L.rShaft * 0.96, uH * 0.22],
        [L.rShaft * 1.10, uH * 0.44],
        [L.rShaft * 1.42, uH * 0.50],
        [L.rShaft * 1.12, uH * 0.56],
        [L.rShaft * 0.92, uH * 0.78],
        [L.rShaft * 1.38, uH * 0.92],
        [L.rShaft * 1.75, uH],
        [0, uH]
    ], 14);
    const upperShaft = markNamedPart(makeMesh('scepter_upper_shaft', upperShaftGeo, matWood));
    upperShaft.position.set(0, upperBaseY, 0);
    animGroup.add(upperShaft);
    upperShaftGeo.dispose();

    const midKnopY = upperBaseY + uH * 0.50;
    const knopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036 * S],
        [L.rShaft * 1.32, -0.028 * S],
        [L.rShaft * 1.72, 0],
        [L.rShaft * 1.32, 0.028 * S],
        [0, 0.036 * S]
    ], 12), 0.12);
    const midKnop = markNamedPart(makeMesh('scepter_mid_knop', knopGeo, matMetal));
    midKnop.position.set(0, midKnopY, 0);
    animGroup.add(midKnop);
    knopGeo.dispose();

    const lowerTopY = gripRes.pommelBottomY + 0.018 * S;
    const lowerShaftGeo = makeLatheProfile([
        [0, -L.lowerShaftLen],
        [L.rShaft * 1.38, -L.lowerShaftLen + 0.022 * S],
        [L.rShaft * 0.88, -L.lowerShaftLen * 0.45],
        [L.rShaft * 1.18, 0],
        [0, 0]
    ], 12);
    const lowerShaft = markNamedPart(makeMesh('scepter_lower_shaft', lowerShaftGeo, matWood));
    lowerShaft.position.set(0, lowerTopY, 0);
    animGroup.add(lowerShaft);
    lowerShaftGeo.dispose();

    const buttY = lowerTopY - L.lowerShaftLen;
    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.072 * S],
        [L.rShaft * 0.75, -0.056 * S],
        [L.rShaft * 1.82, -0.018 * S],
        [L.rShaft * 1.56, 0.016 * S],
        [0, 0.024 * S]
    ], 12), 0.14);
    const pommelCap = markNamedPart(makeMesh('scepter_pommel_cap', pommelCapGeo, matMetal));
    pommelCap.position.set(0, buttY, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const buttGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.14);
    const buttGem = makeMesh('scepter_pommel_crystal', buttGemGeo, matCrystal, false);
    buttGem.position.set(0, buttY - 0.070 * S, 0);
    buttGem.scale.set(0.85, 1.35, 0.85);
    animGroup.add(buttGem);
    buttGemGeo.dispose();

    const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S],
        [L.rShaft * 1.95, -0.014 * S],
        [L.rShaft * 2.45, 0.024 * S],
        [L.rShaft * 2.10, 0.068 * S],
        [L.rShaft * 2.75, 0.095 * S],
        [L.rShaft * 1.55, 0.105 * S],
        [0, 0.088 * S]
    ], 14), 0.14);
    const chalice = markNamedPart(makeMesh('scepter_crown_chalice', chaliceGeo, matMetal));
    chalice.position.set(0, L.neckY, 0);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 1.24, 0.092 * S, 0.096 * S, 0.014 * S, 2, 2.45), 0.12);
    const plinth = markNamedPart(makeMesh('scepter_medallion_plinth', plinthGeo, matDark));
    plinth.position.set(0, L.neckY + 0.044 * S, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_scepter_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 14;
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
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? w * 0.26 : w * 0.10;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.5 + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.32, emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.22, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    mountSurfaceDecal('scepter_sigil_l', plinth, sigilMat, [0.072 * S, 0.072 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('scepter_sigil_r', plinth, sigilMat, [0.072 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const hw = L.crownW * 0.5;
    const ch = L.crownH;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const wingPts = [
            [sz * 0.022 * S, 0.015 * S],
            [sz * hw * 0.56, 0.042 * S],
            [sz * hw * 0.94, ch * 0.28],
            [sz * hw * 1.00, ch * 0.56],
            [sz * hw * 0.72, ch * 0.88],
            [sz * hw * 0.32, ch * 1.00],
            [sz * hw * 0.50, ch * 0.80],
            [sz * hw * 0.72, ch * 0.54],
            [sz * hw * 0.64, ch * 0.30],
            [sz * 0.030 * S, 0.088 * S]
        ];
        if (sz < 0) wingPts.reverse();
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.crownThickX, 0.010 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.15);
        const wing = markNamedPart(makeMesh(`scepter_crown_wing_${tag}`, wingGeo, matMetal));
        wing.position.set(0, L.neckY + 0.028 * S, 0);
        animGroup.add(wing);
        wingGeo.dispose();

        const prongGeo = makeTaperedTube([
            [0, L.neckY + 0.075 * S, sz * 0.032 * S],
            [0, L.neckY + ch * 0.30, sz * hw * 0.44],
            [0, L.neckY + ch * 0.44, sz * hw * 0.36]
        ], [0.016 * S, 0.013 * S, 0.006 * S], 10, 8, { profile: 'd_trim', normalHint: [1, 0, 0] });
        animGroup.add(makeMesh(`scepter_inner_prong_${tag}`, prongGeo, matDark));
        prongGeo.dispose();

        const tipCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), 0.14);
        const tipCap = makeMesh(`scepter_wing_gem_${tag}`, tipCapGeo, matCrystal, false);
        tipCap.position.set(0, L.neckY + ch * 0.54, sz * hw * 0.86);
        animGroup.add(tipCap);
        tipCapGeo.dispose();
    }

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const buttressGeo = makeTaperedTube([
            [sx * 0.026 * S, L.neckY + 0.055 * S, 0],
            [sx * 0.052 * S, L.neckY + ch * 0.24, 0],
            [sx * 0.034 * S, L.neckY + ch * 0.38, 0]
        ], [0.015 * S, 0.012 * S, 0.006 * S], 8, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
        animGroup.add(makeMesh(`scepter_cheek_buttress_${tag}`, buttressGeo, matMetal));
        buttressGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`scepter_crown_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matDark);
            riv.position.set(sx * (L.crownThickX * 0.52), L.neckY + ch * 0.30, sz * hw * 0.78);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const charmBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.4));
    const charmBracket = makeMesh('scepter_asym_collar_mount', charmBracketGeo, matMetal);
    charmBracket.position.set(L.rShaft * 1.55, midKnopY + 0.006 * S, 0.012 * S);
    animGroup.add(charmBracket);
    charmBracketGeo.dispose();

    const charmShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.042 * S], [0.015 * S, -0.010 * S], [0.017 * S, 0.014 * S], [0, 0.046 * S]
    ], 6)), 0.16);
    const charmShard = makeMesh('scepter_asym_shard', charmShardGeo, matCrystal, false);
    charmShard.position.set(L.rShaft * 2.15, midKnopY + 0.004 * S, 0.016 * S);
    charmShard.rotation.set(0.18, 0.25, -0.34);
    animGroup.add(charmShard);
    charmShardGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.4 }
    }));

    const mainCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.coreH * 1.15],
        [L.rCore * 1.04, -L.coreH * 0.36],
        [L.rCore * 1.16, 0.02 * L.coreH],
        [L.rCore * 0.94, L.coreH * 0.42],
        [0, L.coreH * 1.18]
    ], 6)), 0.18);
    const coreVol = makeVolumetricShellPair('scepter_crystal_core', mainCrystalGeo, matCrystal, matHalo, {
        coreScale: 0.82, gltfSafeOpaqueCore: true
    });
    coreVol.coreMesh.userData.allowFloat = true;
    coreVol.haloMesh.userData.allowFloat = true;
    corePivot.add(coreVol.group);
    mainCrystalGeo.dispose();

    const satShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.coreH * 0.38], [L.rCore * 0.34, 0], [0, L.coreH * 0.42]
    ], 5)), 0.15);
    for (const [idx, ang] of [0.6, 3.74].entries()) {
        const sat = makeMesh(`scepter_satellite_shard_${idx + 1}`, satShardGeo, matCrystal, false);
        const rOrb = L.rCore * 1.42;
        sat.position.set(Math.cos(ang) * rOrb, (idx === 0 ? 0.032 : -0.026) * S, Math.sin(ang) * rOrb);
        sat.rotation.set(idx === 0 ? 0.28 : -0.24, ang, idx === 0 ? -0.32 : 0.28);
        sat.userData.allowFloat = true;
        corePivot.add(sat);
    }
    satShardGeo.dispose();

    if (hasOrbitalRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.36, 0, 0.24] });
        const r1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing1, 0.010 * S, 8, 28), 0.12);
        const r1Mesh = makeMesh('scepter_orbital_ring_outer', r1Geo, matMetal);
        r1Mesh.rotation.x = Math.PI * 0.5;
        r1Mesh.userData.allowFloat = true;
        ring1Off.add(r1Mesh);
        r1Geo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.14);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const stud = makeMesh(`scepter_ring1_node_${i + 1}`, studGeo, matCrystal, false);
            stud.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            stud.userData.allowFloat = true;
            ring1Off.add(stud);
        }
        studGeo.dispose();

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.30, 0, -0.28] });
        const r2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, 0.008 * S, 8, 24), 0.12);
        const r2Mesh = makeMesh('scepter_orbital_ring_inner', r2Geo, matDark);
        r2Mesh.rotation.x = Math.PI * 0.5;
        r2Mesh.userData.allowFloat = true;
        ring2Off.add(r2Mesh);
        r2Geo.dispose();

        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.14);
        for (const sgn of [-1, 1]) {
            const orb = makeMesh(`scepter_ring2_orb_${sgn > 0 ? 'a' : 'b'}`, orbGeo, matCrystal, false);
            orb.position.set(sgn * L.rRing2, 0, 0);
            orb.userData.allowFloat = true;
            ring2Off.add(orb);
        }
        orbGeo.dispose();
    }

    const tasselRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const tasselRing = makeMesh('scepter_tassel_ring', tasselRingGeo, matMetal);
    tasselRing.position.set(0, buttY - 0.095 * S, 0);
    animGroup.add(tasselRing);
    tasselRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, buttY - 0.102 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('scepter_pommel_tassel', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
    ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.11 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_scepter_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_scepter_crown', type: 'sphere', parentNode: animGroup,
        center: [0, L.coreY, 0], radius: L.crownW * 0.56, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}