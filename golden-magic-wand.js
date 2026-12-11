// Asset: golden_magic_wand | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'golden_magic_wand',
    name: 'Golden Magic Wand',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'arcane_focus', 'energy_core'],
    sceneTags: ['weapon', 'wand', 'magic', 'mage', 'arcane', 'golden', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wandLength: { type: 'number', group: 'proportion', default: 0.46, min: 0.36, max: 0.58, step: 0.04 },
        crownStyle: { type: 'select', group: 'structure', default: 'sunburst', options: ['sunburst', 'crescent', 'astrolabe'] },
        hasRibbonTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Starlight Wand', values: { rarity: 'legendary', accentColor: '', wandLength: 0.46, crownStyle: 'sunburst', hasRibbonTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Pocket Wand', values: { rarity: 'rare', accentColor: '', wandLength: 0.36, crownStyle: 'crescent', hasRibbonTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archmage Astrolabe Wand', values: { rarity: 'legendary', accentColor: '', wandLength: 0.58, crownStyle: 'astrolabe', hasRibbonTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Night Wand', values: { rarity: 'epic', accentColor: '#00E5FF', wandLength: 0.50, crownStyle: 'astrolabe', hasRibbonTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Lunar Crescent Wand', values: { rarity: 'epic', accentColor: '#FF3B6B', wandLength: 0.44, crownStyle: 'crescent', hasRibbonTassel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['celestial_mage_hat', 'arcane_spellbook', 'starlight_mana_potion', 'golden_aegis_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wandLength = clamp(options.wandLength, 0.36, 0.58, 0.46);
    const crownStyle = pick(options.crownStyle, ['sunburst', 'crescent', 'astrolabe'], 'sunburst');
    const hasRibbonTassel = options.hasRibbonTassel !== undefined ? Boolean(options.hasRibbonTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, wandLength, crownStyle, hasRibbonTassel, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C6D2E0', trim: '#4A5568', wood: '#6B4E37', grip: '#2F5FA8', ribbon: '#2F6FD6', glow: '#00E5FF' },
        epic: { gold: '#D8A657', trim: '#4C366B', wood: '#54325C', grip: '#6E2B7A', ribbon: '#A371F7', glow: '#FF3B6B' },
        legendary: { gold: '#E2AF4A', trim: '#6E4C20', wood: '#7E4D29', grip: '#8F2438', ribbon: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.21 * S;
    const shaftLen = wandLength * S;
    const rCrown = 0.092 * S;
    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.021 * S,
        guardW: 0.148 * S,
        guardH: 0.056 * S,
        guardThickX: 0.048 * S,
        shaftLen,
        rShaftBot: 0.022 * S,
        rShaftMid: 0.016 * S,
        rShaftTop: 0.025 * S,
        rCrown,
        rRing1: rCrown * 0.96,
        rRing2: rCrown * 0.72,
        rStarOuter: rCrown * 0.56,
        rStarInner: rCrown * 0.25,
        hasRibbonTassel
    });

    const matGold = makeMat('mat_wand_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_wand_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_wand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matGrip = makeMat('mat_wand_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matRibbon = makeMat('mat_wand_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_wand_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_wand_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: 0.26, depthWrite: false, transparentLayer: 'outer',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wand_gold) matByName.mat_wand_gold.color.set(p.gold);
        if (matByName.mat_wand_trim) matByName.mat_wand_trim.color.set(p.trim);
        if (matByName.mat_wand_wood) matByName.mat_wand_wood.color.set(p.wood);
        if (matByName.mat_wand_grip) matByName.mat_wand_grip.color.set(p.grip);
        if (matByName.mat_wand_ribbon) matByName.mat_wand_ribbon.color.set(p.ribbon);
        if (matByName.mat_wand_core) {
            matByName.mat_wand_core.color.set(g);
            setDayEmissive(matByName.mat_wand_core, g, 0.45);
            setNightEmissive(matByName.mat_wand_core, g, 1.55);
        }
        if (matByName.mat_wand_halo) {
            matByName.mat_wand_halo.color.set(g);
            setDayEmissive(matByName.mat_wand_halo, g, 0.25);
            setNightEmissive(matByName.mat_wand_halo, g, 0.95);
        }
    });

    // 1. Ergonomic wrapped grip & pommel counterweight (grip center strictly at [0,0,0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'wand_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [0.012 * S, -0.015 * S], [0.028 * S, 0], [0.022 * S, 0.018 * S], [0, 0.024 * S]
    ], 12));
    const pommelFinial = markNamedPart(makeMesh('wand_pommel_finial', pommelFinialGeo, matGold));
    pommelFinial.position.set(0, gripRes.pommelBottomY + 0.008 * S, 0);
    animGroup.add(pommelFinial);
    pommelFinialGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const stud = makeMesh(`wand_pommel_stud_${i}`, studGeo, matTrim);
        stud.position.set(Math.cos(ang) * 0.026 * S, gripRes.pommelBottomY + 0.010 * S, Math.sin(ang) * 0.026 * S);
        animGroup.add(stud);
    }

    // 2. Sculpted winged collar guard & solar medallion crests
    const guardY = gripRes.topY + 0.018 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.022 * S], [-hw * 0.68, -0.016 * S], [0, -0.028 * S],
        [hw * 0.68, -0.016 * S], [hw, 0.022 * S], [hw * 0.86, 0.042 * S],
        [hw * 0.34, 0.024 * S], [0, 0.042 * S], [-hw * 0.34, 0.024 * S], [-hw * 0.86, 0.042 * S]
    ], L.guardThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('wand_winged_guard', guardGeo, matGold));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const wingletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.046 * S, 0.014 * S], [-0.022 * S, -0.014 * S], [0, -0.018 * S],
        [0.022 * S, -0.014 * S], [0.046 * S, 0.014 * S], [0.036 * S, 0.030 * S],
        [0, 0.022 * S], [-0.036 * S, 0.030 * S]
    ], 0.030 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const guardWinglet = markNamedPart(makeMesh('wand_guard_cross_wings', wingletGeo, matTrim));
    guardWinglet.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(guardWinglet);
    wingletGeo.dispose();

    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 1.12, 0.050 * S, 0.052 * S, 0.010 * S, 2, 2.5));
    const guardHub = markNamedPart(makeMesh('wand_guard_hub', hubGeo, matTrim));
    guardHub.position.set(0, guardY + 0.008 * S, 0);
    animGroup.add(guardHub);
    hubGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wand_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const r = i % 2 === 0 ? w * 0.31 : w * 0.12;
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.35, clipCircle: true });
    mountSurfaceDecal('wand_crest_l', guardHub, crestMat, [0.036 * S, 0.036 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('wand_crest_r', guardHub, crestMat, [0.036 * S, 0.036 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 3. Tapered enchanted shaft, spiral gold filigree & mid-shaft rune collar
    const shaftBotY = guardY + 0.020 * S;
    const shaftTopY = shaftBotY + L.shaftLen;
    const shaftProfile = [
        [0, 0],
        [L.rShaftBot * 1.15, 0],
        [L.rShaftBot, L.shaftLen * 0.08],
        [L.rShaftMid * 1.06, L.shaftLen * 0.36],
        [L.rShaftMid, L.shaftLen * 0.58],
        [L.rShaftTop * 0.92, L.shaftLen * 0.88],
        [L.rShaftTop * 1.28, L.shaftLen],
        [0, L.shaftLen]
    ];
    const shaftGeo = makeLatheProfile(shaftProfile, 16);
    const shaftMesh = markNamedPart(makeMesh('wand_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftBotY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const evalShaftR = (_y, t) => {
        if (t < 0.55) return L.rShaftBot + (L.rShaftMid - L.rShaftBot) * (t / 0.55);
        return L.rShaftMid + (L.rShaftTop - L.rShaftMid) * ((t - 0.55) / 0.45);
    };
    const filigreeGeo = bakeConvexEdgeHighlight(wrapRibbonOnSurface(
        evalShaftR, shaftBotY + 0.025 * S, shaftTopY - 0.035 * S,
        { turns: 2.25, samples: 44, thickness: 0.0055 * S, width: 0.011 * S, embed: 0.002 * S, profile: 'strap' }
    ), 0.14);
    const filigreeMesh = markNamedPart(makeMesh('wand_shaft_filigree', filigreeGeo, matGold));
    animGroup.add(filigreeMesh);
    filigreeGeo.dispose();

    const midY = shaftBotY + L.shaftLen * 0.52;
    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S], [L.rShaftMid * 1.18, -0.018 * S], [L.rShaftMid * 1.48, -0.008 * S],
        [L.rShaftMid * 1.56, 0], [L.rShaftMid * 1.48, 0.008 * S], [L.rShaftMid * 1.18, 0.018 * S], [0, 0.020 * S]
    ], 14));
    const midCollar = markNamedPart(makeMesh('wand_mid_collar', midCollarGeo, matGold));
    midCollar.position.set(0, midY, 0);
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    const gemPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0068 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const pip = makeMesh(`wand_collar_gem_${i}`, gemPipGeo, matCore, false);
        pip.position.set(Math.cos(ang) * L.rShaftMid * 1.54, midY, Math.sin(ang) * L.rShaftMid * 1.54);
        animGroup.add(pip);
    }

    // 4. Flared lotus chalice cup at shaft apex
    const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rShaftTop * 1.05, -0.018 * S], [L.rShaftTop * 1.38, -0.004 * S],
        [L.rShaftTop * 1.92, 0.016 * S], [L.rShaftTop * 2.15, 0.032 * S],
        [L.rShaftTop * 1.68, 0.036 * S], [L.rShaftTop * 1.15, 0.022 * S], [0, 0.018 * S]
    ], 16));
    const chalice = markNamedPart(makeMesh('wand_chalice_cup', chaliceGeo, matGold));
    chalice.position.set(0, shaftTopY, 0);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    // 5. Oversized Arcane Crown Head + Structural Prongs + Variant Architecture
    const coreY = shaftTopY + L.rCrown * 1.12;

    for (const sz of [-1, 1]) {
        const prongPts = [
            [0, shaftTopY + 0.012 * S, sz * L.rShaftTop * 1.25],
            [0, shaftTopY + L.rCrown * 0.45, sz * L.rCrown * 1.12],
            [0, coreY + L.rCrown * 0.15, sz * L.rCrown * 1.18],
            [0, coreY + L.rCrown * 0.72, sz * L.rCrown * 0.68]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            prongPts, [0.014 * S, 0.012 * S, 0.010 * S, 0.005 * S], 14, 8, { profile: 'd_trim', aspect: 1.15 }
        ), 0.14);
        animGroup.add(markNamedPart(makeMesh(`wand_crown_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matGold)));
        prongGeo.dispose();
    }

    let crownTopY = coreY + L.rCrown * 1.18;

    if (crownStyle === 'sunburst') {
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 + Math.PI / 6;
            const sy = Math.sin(ang);
            const sz = Math.cos(ang);
            const rayPts = [
                [0, coreY + sy * L.rCrown * 0.84, sz * L.rCrown * 0.84],
                [0, coreY + sy * L.rCrown * 1.24, sz * L.rCrown * 1.24]
            ];
            const rayGeo = bakeConvexEdgeHighlight(makeTaperedTube(rayPts, [0.012 * S, 0.003 * S], 6, 6), 0.15);
            animGroup.add(makeMesh(`wand_sun_ray_${i}`, rayGeo, matGold));
            rayGeo.dispose();
        }
        const apexFinialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.016 * S, 0], [0, -0.014 * S], [0.016 * S, 0], [0, 0.056 * S]
        ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.16);
        const apexFinial = markNamedPart(makeMesh('wand_sunburst_apex', apexFinialGeo, matGold));
        apexFinial.position.set(0, coreY + L.rCrown * 0.96, 0);
        animGroup.add(apexFinial);
        apexFinialGeo.dispose();
        crownTopY = coreY + L.rCrown * 1.56;
    } else if (crownStyle === 'crescent') {
        const cresPts = [];
        const steps = 16;
        for (let i = 0; i <= steps; i++) {
            const a = -Math.PI * 0.72 + (i / steps) * Math.PI * 1.44;
            cresPts.push([Math.cos(a) * L.rCrown * 1.28 - 0.012 * S, Math.sin(a) * L.rCrown * 1.28]);
        }
        for (let i = steps; i >= 0; i--) {
            const a = -Math.PI * 0.72 + (i / steps) * Math.PI * 1.44;
            cresPts.push([Math.cos(a) * L.rCrown * 0.92 + 0.018 * S, Math.sin(a) * L.rCrown * 0.92]);
        }
        const cresGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            cresPts, 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }
        ), 0.16);
        const crescentMesh = markNamedPart(makeMesh('wand_lunar_crescent', cresGeo, matGold));
        crescentMesh.position.set(0, coreY, 0);
        animGroup.add(crescentMesh);
        cresGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const a = -0.55 + i * 0.55;
            const charm = makeMesh(`wand_lunar_charm_${i}`, gemPipGeo, matCore, false);
            charm.position.set(0, coreY + Math.sin(a) * L.rCrown * 1.38, Math.cos(a) * L.rCrown * 1.38 - 0.012 * S);
            animGroup.add(charm);
        }
        crownTopY = coreY + L.rCrown * 1.34;
    } else {
        const cageSegs = 24;
        const cageXY = [];
        const cageYZ = [];
        for (let i = 0; i < cageSegs; i++) {
            const a = (i / cageSegs) * Math.PI * 2;
            cageXY.push([Math.cos(a) * L.rCrown * 1.18, coreY + Math.sin(a) * L.rCrown * 1.18, 0]);
            cageYZ.push([0, coreY + Math.sin(a) * L.rCrown * 1.18, Math.cos(a) * L.rCrown * 1.18]);
        }
        const cageGeoA = bakeConvexEdgeHighlight(makeTaperedTube(cageXY, 0.0075 * S, 24, 6, { closed: true }), 0.15);
        const cageGeoB = bakeConvexEdgeHighlight(makeTaperedTube(cageYZ, 0.0075 * S, 24, 6, { closed: true }), 0.15);
        animGroup.add(markNamedPart(makeMesh('wand_astrolabe_meridian_xy', cageGeoA, matTrim)));
        animGroup.add(markNamedPart(makeMesh('wand_astrolabe_meridian_yz', cageGeoB, matGold)));
        cageGeoA.dispose();
        cageGeoB.dispose();

        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const spike = makeMesh(`wand_astrolabe_node_${i}`, studGeo, matGold);
            spike.position.set(0, coreY + Math.sin(a) * L.rCrown * 1.24, Math.cos(a) * L.rCrown * 1.24);
            animGroup.add(spike);
        }
        crownTopY = coreY + L.rCrown * 1.36;
    }

    // 6. Counter-rotating arcane rings (zeroed pivots + offset tilt groups)
    const makeRingLoop = (rad, plane) => {
        const pts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            if (plane === 'xy') pts.push([Math.cos(a) * rad, Math.sin(a) * rad, 0]);
            else pts.push([Math.cos(a) * rad, 0, Math.sin(a) * rad]);
        }
        return pts;
    };

    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0.18, 0] });
    const ring1Geo = bakeConvexEdgeHighlight(makeTaperedTube(makeRingLoop(L.rRing1, 'xy'), 0.0068 * S, 24, 6, { closed: true }), 0.14);
    ring1Offset.add(makeMesh('wand_ring_outer', ring1Geo, matGold));
    ring1Geo.dispose();
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const orbPip = makeMesh(`wand_ring1_pip_${i}`, gemPipGeo, matCore, false);
        orbPip.position.set(Math.cos(a) * L.rRing1, Math.sin(a) * L.rRing1, 0);
        ring1Offset.add(orbPip);
    }

    const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.28, 0, 0.24] });
    const ring2Geo = bakeConvexEdgeHighlight(makeTaperedTube(makeRingLoop(L.rRing2, 'xz'), 0.0055 * S, 20, 6, { closed: true }), 0.14);
    ring2Offset.add(makeMesh('wand_ring_inner', ring2Geo, matTrim));
    ring2Geo.dispose();

    // 7. Volumetric faceted star energy core under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
    }));
    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? L.rStarOuter : L.rStarInner;
        const a = (i * Math.PI) / 5 + Math.PI * 0.5;
        starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
        starPts, 0.022 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }
    )), 0.18);
    const starShell = makeVolumetricShellPair('wand_star_core', starGeo, matCore, matHalo, {
        coreScale: 0.78, gltfSafeOpaqueCore: true
    });
    corePivot.add(markNamedPart(starShell.group));
    starGeo.dispose();

    // 8. Optional skinned silk ribbon tassel at pommel
    if (hasRibbonTassel) {
        const ringGeo = new THREE.TorusGeometry(0.017 * S, 0.0048 * S, 6, 12);
        const pommelRing = makeMesh('wand_pommel_ring', ringGeo, matGold);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotBead = makeMesh('wand_tassel_knot', studGeo, matGold);
        knotBead.scale.set(1.35, 1.35, 1.35);
        knotBead.position.set(0, gripRes.pommelBottomY - 0.022 * S, 0);
        animGroup.add(knotBead);

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.024 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('wand_ribbon_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.013 * S, -0.140 * S, -0.016 * S]
        ], [0.012 * S, 0.021 * S, 0.007 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    studGeo.dispose();
    gemPipGeo.dispose();

    // 9. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, crownTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wand_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}