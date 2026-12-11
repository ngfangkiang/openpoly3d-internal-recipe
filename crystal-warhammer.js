// Asset: crystal_warhammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi crystal warhammer with faceted prism head, recessed rune cheeks,
// rotating core_pivot crystal lantern, optional top crystal crown, and skinned pommel tassel.

export const meta = {
    id: 'crystal_warhammer',
    name: 'Crystal Warhammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'warhammer', 'hammer', 'crystal', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.12, step: 0.08 },
        headWidth: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        hasCrystalCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Prism Sovereign Maul', values: { rarity: 'legendary', accentColor: '', haftLength: 0.92, headWidth: 0.44, hasCrystalCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quartz Breaker', values: { rarity: 'rare', accentColor: '', haftLength: 0.72, headWidth: 0.34, hasCrystalCrown: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Geode Greatmaul', values: { rarity: 'legendary', accentColor: '', haftLength: 1.12, headWidth: 0.56, hasCrystalCrown: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aether Runehammer', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 0.96, headWidth: 0.46, hasCrystalCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Forge Bastion Hammer', values: { rarity: 'epic', accentColor: '#FF9E2C', haftLength: 0.84, headWidth: 0.52, hasCrystalCrown: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['crystal_paladin_shield', 'runic_crystal_staff', 'dwarven_forge_anvil', 'arcane_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.72, 1.12, 0.92);
    const headWidth = clamp(options.headWidth, 0.34, 0.56, 0.44);
    const hasCrystalCrown = options.hasCrystalCrown !== undefined ? Boolean(options.hasCrystalCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, headWidth, hasCrystalCrown, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#B8C6D4', trim: '#8C99A8', core: '#2E3440', haft: '#7A5434', grip: '#4A3222', tassel: '#2F6FD6', crystal: '#57B8FF', glow: '#2F81F7' },
        epic: { steel: '#B2BDD2', trim: '#C2955A', core: '#262936', haft: '#5E3E2E', grip: '#3C2838', tassel: '#8F5CE6', crystal: '#B57CFF', glow: '#A371F7' },
        legendary: { steel: '#D2DCE6', trim: '#D4A24C', core: '#2C313A', haft: '#8A5B36', grip: '#5A3A22', tassel: '#C93B4B', crystal: '#64E3FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);
    const crystalHex = accentColor ? resolveHex(accentColor, pal.crystal) : pal.crystal;

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.026 * S,
        haftLen: haftLength * S,
        rHaft: 0.023 * S,
        headSpanZ: headWidth * S,
        headCoreX: 0.165 * S,
        headCoreH: 0.185 * S,
        headCoreZ: headWidth * 0.46 * S,
        rCrystalFront: 0.092 * S,
        rCrystalRear: 0.068 * S,
        rRivet: 0.011 * S,
        rCoreGem: 0.036 * S,
        hasCrystalCrown
    });

    const matSteel = makeMat('mat_wpn_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matHaft = makeMat('mat_wpn_haft', 'wood_natural', {
        color: pal.haft, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_wpn_crystal', 'primary_surface', {
        color: crystalHex, roughness: 0.11, metalness: 0.14, clearcoat: 0.78, clearcoatRoughness: 0.08,
        emissive: crystalHex, emissiveIntensity: nightMode ? 0.28 : 0.08,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.08, nightEmissive: crystalHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });
    const matGlow = makeMat('mat_wpn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        const c = applied.accentColor ? rHex(applied.accentColor, p.crystal) : p.crystal;
        if (matByName.mat_wpn_steel) matByName.mat_wpn_steel.color.set(p.steel);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_haft) matByName.mat_wpn_haft.color.set(p.haft);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_crystal) {
            matByName.mat_wpn_crystal.color.set(c);
            setDayEmissive(matByName.mat_wpn_crystal, c, 0.08);
            setNightEmissive(matByName.mat_wpn_crystal, c, 0.28);
        }
        if (matByName.mat_wpn_glow) {
            matByName.mat_wpn_glow.color.set(g);
            setDayEmissive(matByName.mat_wpn_glow, g, 0.36);
            setNightEmissive(matByName.mat_wpn_glow, g, 1.55);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const gripTopY = gripRes.topY;
    const headY = gripTopY + L.haftLen * 0.62;
    const shaftBottomY = gripTopY - 0.015 * S;
    const shaftTopY = headY + L.headCoreH * 0.35;

    const haftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, shaftBottomY],
        [L.rHaft * 1.12, shaftBottomY],
        [L.rHaft * 1.24, gripTopY + 0.025 * S],
        [L.rHaft * 0.96, gripTopY + 0.08 * S],
        [L.rHaft * 1.04, gripTopY + L.haftLen * 0.28],
        [L.rHaft * 1.22, headY - L.headCoreH * 0.58],
        [L.rHaft * 1.38, headY - L.headCoreH * 0.36],
        [L.rHaft * 1.30, shaftTopY],
        [0, shaftTopY]
    ], 12), 0.10);
    animGroup.add(markNamedPart(makeMesh('weapon_haft_shaft', haftGeo, matHaft)));
    haftGeo.dispose();

    const guardY = gripTopY + 0.018 * S;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.072 * S, 0.014 * S], [-0.044 * S, -0.020 * S], [0, -0.026 * S],
        [0.044 * S, -0.020 * S], [0.072 * S, 0.014 * S], [0.052 * S, 0.036 * S],
        [0, 0.028 * S], [-0.052 * S, 0.036 * S]
    ], 0.068 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const gripGuard = markNamedPart(makeMesh('weapon_grip_guard', guardGeo, matTrim));
    gripGuard.position.set(0, guardY, 0);
    animGroup.add(gripGuard);
    guardGeo.dispose();

    const midCollarY = gripTopY + (headY - gripTopY) * 0.46;
    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.042 * S],
        [L.rHaft * 1.32, -0.042 * S],
        [L.rHaft * 1.54, -0.024 * S],
        [L.rHaft * 1.38, 0],
        [L.rHaft * 1.54, 0.024 * S],
        [L.rHaft * 1.32, 0.042 * S],
        [0, 0.042 * S]
    ], 12), 0.12);
    const midCollar = makeMesh('weapon_haft_collar_mid', midCollarGeo, matTrim);
    midCollar.position.set(0, midCollarY, 0);
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    const bolsterY = headY - L.headCoreH * 0.56;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headCoreX * 0.72, 0.095 * S, L.headCoreZ * 0.76, 0.014 * S, { segments: 2, smoothness: 2.45, taper: 1.28 }), 0.12);
    const bolster = markNamedPart(makeMesh('weapon_neck_bolster', bolsterGeo, matCore));
    bolster.position.set(0, bolsterY, 0);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.028 * S, -0.105 * S], [0.028 * S, -0.105 * S],
        [0.046 * S, 0.015 * S], [0.036 * S, 0.055 * S],
        [-0.036 * S, 0.055 * S], [-0.046 * S, 0.015 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const strap = makeMesh(`weapon_neck_strap_${tag}`, strapGeo, matTrim);
        strap.position.set(sx * (L.headCoreX * 0.38), bolsterY - 0.018 * S, 0);
        animGroup.add(strap);
        for (const ry of [-0.072 * S, -0.012 * S]) {
            const riv = makeMesh(`weapon_neck_rivet_${tag}_${ry < -0.04 * S ? 'b' : 't'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.headCoreX * 0.38 + 0.010 * S), bolsterY - 0.018 * S + ry, 0);
            animGroup.add(riv);
        }
    }
    strapGeo.dispose();

    const headCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headCoreX, L.headCoreH, L.headCoreZ, 0.018 * S, 2, 2.45), 0.12);
    const headCore = markNamedPart(makeMesh('weapon_head_core', headCoreGeo, matCore));
    headCore.position.set(0, headY, 0);
    animGroup.add(headCore);
    headCoreGeo.dispose();

    const chZ = L.headCoreZ * 0.44;
    const chH = L.headCoreH * 0.44;
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-chZ, -chH * 0.72], [-chZ * 0.55, -chH], [chZ * 0.55, -chH], [chZ, -chH * 0.72],
        [chZ, chH * 0.72], [chZ * 0.55, chH], [-chZ * 0.55, chH], [-chZ, chH * 0.72]
    ], 0.022 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);

    const crestMat = makeCanvasDecal('mat_wpn_rune_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.moveTo(w * 0.34, h * 0.5);
        ctx2d.lineTo(w * 0.66, h * 0.5);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.26, metalness: 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const face = sx > 0 ? '+x' : '-x';
        const cheek = markNamedPart(makeMesh(`weapon_cheek_${tag}`, cheekGeo, matSteel));
        cheek.position.set(sx * (L.headCoreX * 0.50 + 0.008 * S), headY, 0);
        animGroup.add(cheek);

        const recessGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            0.018 * S, L.headCoreH * 0.54, L.headCoreZ * 0.52, 0.014 * S, 0.009 * S, 0.004 * S, { upAxis: face }
        ), 0.12);
        const recess = makeMesh(`weapon_recess_${tag}`, recessGeo, matTrim);
        recess.position.set(sx * (L.headCoreX * 0.50 + 0.022 * S), headY, 0);
        animGroup.add(recess);
        recessGeo.dispose();

        mountSurfaceDecal(`weapon_crest_decal_${tag}`, recess, crestMat, [L.headCoreZ * 0.34, L.headCoreH * 0.36], {
            face, insideRecess: true, recessDepth: 0.009 * S, surfaceOffset: 0.004 * S, parent: animGroup
        });

        for (const sz of [-1, 1]) {
            const riv = makeMesh(`weapon_cheek_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.headCoreX * 0.50 + 0.019 * S), headY + chH * 0.62, sz * (chZ * 0.68));
            animGroup.add(riv);
        }
    }
    cheekGeo.dispose();
    rivetGeo.dispose();

    const bzX = L.headCoreX * 0.56;
    const bzY = L.headCoreH * 0.56;
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bzX * 0.68, -bzY], [bzX * 0.68, -bzY], [bzX, -bzY * 0.52],
        [bzX, bzY * 0.52], [bzX * 0.68, bzY], [-bzX * 0.68, bzY],
        [-bzX, bzY * 0.52], [-bzX, -bzY * 0.52]
    ], 0.044 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);

    const seamGeo = makeRoundedBox(L.headCoreX * 0.88, L.headCoreH * 0.88, 0.016 * S, 0.006 * S, 2, 2.3);
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const bezelZ = sz * (L.headCoreZ * 0.50 + 0.012 * S);
        const bezel = markNamedPart(makeMesh(`weapon_bezel_${tag}`, bezelGeo, matTrim));
        bezel.position.set(0, headY, bezelZ);
        animGroup.add(bezel);

        const seam = makeMesh(`weapon_seam_${tag}`, seamGeo, matGlow, false);
        seam.position.set(0, headY, sz * (L.headCoreZ * 0.50 + 0.030 * S));
        animGroup.add(seam);
    }
    bezelGeo.dispose();
    seamGeo.dispose();

    const frontCrystalLen = L.headSpanZ * 0.34;
    const frontCrystalRaw = makeLatheProfile([
        [0, 0],
        [L.rCrystalFront * 0.86, 0],
        [L.rCrystalFront * 1.06, frontCrystalLen * 0.28],
        [L.rCrystalFront * 0.94, frontCrystalLen * 0.72],
        [L.rCrystalFront * 0.68, frontCrystalLen * 0.94],
        [0, frontCrystalLen]
    ], 6);
    const frontCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(frontCrystalRaw), 0.16);
    const frontCrystal = markNamedPart(makeMesh('weapon_crystal_front', frontCrystalGeo, matCrystal));
    frontCrystal.position.set(0, headY, L.headCoreZ * 0.50 + 0.016 * S);
    frontCrystal.rotation.set(Math.PI * 0.5, 0, Math.PI / 6);
    animGroup.add(frontCrystal);
    frontCrystalGeo.dispose();

    const prongRaw = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.028 * S, 0.036 * S],
        [0.015 * S, 0.088 * S],
        [0, 0.112 * S]
    ], 5);
    const prongGeo = bakeConvexEdgeHighlight(makeFaceted(prongRaw), 0.15);
    const frontProngAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (const [idx, ang] of frontProngAngles.entries()) {
        const cx = Math.cos(ang);
        const cy = Math.sin(ang);
        const prong = makeMesh(`weapon_front_prong_${idx + 1}`, prongGeo, matCrystal);
        prong.position.set(cx * L.headCoreX * 0.36, headY + cy * L.headCoreH * 0.36, L.headCoreZ * 0.50 + 0.024 * S);
        prong.rotation.set(Math.PI * 0.5 - cy * 0.34, 0, -cx * 0.34 + (rand() - 0.5) * 0.06);
        animGroup.add(prong);
    }

    const rearCrystalLen = L.headSpanZ * 0.36;
    const rearCrystalRaw = makeLatheProfile([
        [0, 0],
        [L.rCrystalRear * 0.95, 0],
        [L.rCrystalRear * 1.04, rearCrystalLen * 0.24],
        [L.rCrystalRear * 0.58, rearCrystalLen * 0.68],
        [0, rearCrystalLen]
    ], 6);
    const rearCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(rearCrystalRaw), 0.16);
    const rearCrystal = markNamedPart(makeMesh('weapon_crystal_rear', rearCrystalGeo, matCrystal));
    rearCrystal.position.set(0, headY, -(L.headCoreZ * 0.50 + 0.016 * S));
    rearCrystal.rotation.set(-Math.PI * 0.5, 0, Math.PI / 6);
    animGroup.add(rearCrystal);
    rearCrystalGeo.dispose();

    for (const [idx, sy] of [-1, 1].entries()) {
        const spur = makeMesh(`weapon_rear_spur_${idx + 1}`, prongGeo, matCrystal);
        spur.position.set(0, headY + sy * L.headCoreH * 0.34, -(L.headCoreZ * 0.50 + 0.020 * S));
        spur.rotation.set(-Math.PI * 0.5 + sy * 0.38, 0, (rand() - 0.5) * 0.05);
        animGroup.add(spur);
    }
    prongGeo.dispose();

    const headTopY = headY + L.headCoreH * 0.50;
    const crownBaseY = headTopY + 0.008 * S;
    const coreY = crownBaseY + 0.054 * S;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [sx * 0.062 * S, headTopY - 0.012 * S, 0],
            [sx * 0.072 * S, crownBaseY + 0.036 * S, 0],
            [sx * 0.054 * S, crownBaseY + 0.088 * S, 0],
            [sx * 0.018 * S, crownBaseY + 0.108 * S, 0]
        ], [0.014 * S, 0.013 * S, 0.011 * S, 0.009 * S], 12, 8), 0.14);
        animGroup.add(makeMesh(`weapon_crown_arch_${tag}`, archGeo, matTrim));
        archGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)), 0.16);
    const coreGem = makeMesh('weapon_core_gem', coreGemGeo, matGlow, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    let tipFxY = crownBaseY + 0.125 * S;
    if (L.hasCrystalCrown) {
        const crownBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headCoreX * 0.74, 0.030 * S, L.headCoreZ * 0.72, 0.008 * S, 2, 2.4), 0.14);
        const crownBezel = markNamedPart(makeMesh('weapon_crown_bezel', crownBezelGeo, matTrim));
        crownBezel.position.set(0, crownBaseY, 0);
        animGroup.add(crownBezel);
        crownBezelGeo.dispose();

        const spireRaw = makeLatheProfile([
            [0, 0],
            [0.026 * S, 0],
            [0.030 * S, 0.042 * S],
            [0.018 * S, 0.115 * S],
            [0, 0.155 * S]
        ], 6);
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(spireRaw), 0.16);
        const spireSpecs = [
            { name: 'weapon_crown_spire_c', pos: [0, crownBaseY + 0.072 * S, 0], rot: [0, 0.25, 0], sc: [0.95, 1.05, 0.95] },
            { name: 'weapon_crown_spire_f', pos: [0.012 * S, crownBaseY + 0.006 * S, 0.056 * S], rot: [0.34, 0.4, -0.08], sc: [0.85, 0.88, 0.85] },
            { name: 'weapon_crown_spire_b', pos: [-0.012 * S, crownBaseY + 0.006 * S, -0.056 * S], rot: [-0.34, -0.3, 0.08], sc: [0.82, 0.82, 0.82] }
        ];
        for (const sp of spireSpecs) {
            const m = makeMesh(sp.name, spireGeo, matCrystal);
            m.position.set(...sp.pos);
            m.rotation.set(...sp.rot);
            m.scale.set(...sp.sc);
            animGroup.add(m);
        }
        spireGeo.dispose();

        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.14);
        for (const sz of [-1, 1]) {
            const mote = makeMesh(`weapon_core_mote_${sz > 0 ? 'f' : 'b'}`, moteGeo, matGlow, false);
            mote.position.set(0, 0.010 * S, sz * 0.054 * S);
            mote.userData.allowFloat = true;
            corePivot.add(mote);
        }
        moteGeo.dispose();
        tipFxY = crownBaseY + 0.235 * S;
    } else {
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.048 * S, 0],
            [0.054 * S, 0.018 * S],
            [0.032 * S, 0.042 * S],
            [0, 0.056 * S]
        ], 8), 0.14);
        const crownCap = markNamedPart(makeMesh('weapon_crown_cap', capGeo, matSteel));
        crownCap.position.set(0, crownBaseY + 0.095 * S, 0);
        animGroup.add(crownCap);
        capGeo.dispose();
        tipFxY = crownBaseY + 0.155 * S;
    }

    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matTrim);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.016 * S]
    ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipFxY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_weapon_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_hammer_head',
        type: 'box',
        parentNode: animGroup,
        center: [0, headY, 0],
        halfExtents: [L.headCoreX * 0.62, L.headCoreH * 0.58, L.headSpanZ * 0.56],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}