// Asset: crystal_lance | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Hero Crystal Lance: wrapped grip + counterweight shaft, vamplate guard, orbiting arcane core, faceted crystal spire

export const meta = {
    id: 'crystal_lance',
    name: 'Crystal Lance',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'lance', 'spear', 'crystal', 'paladin', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lanceLength: { type: 'number', group: 'proportion', default: 0.96, min: 0.76, max: 1.16, step: 0.08 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_arcane', options: ['minimal', 'tassel', 'full_arcane'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Prism Royal Lance', values: { rarity: 'legendary', accentColor: '', lanceLength: 0.96, guardWidth: 0.34, attachmentStyle: 'full_arcane', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Crystal Pike', values: { rarity: 'rare', accentColor: '', lanceLength: 0.76, guardWidth: 0.24, attachmentStyle: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Grand Lance', values: { rarity: 'legendary', accentColor: '', lanceLength: 1.16, guardWidth: 0.44, attachmentStyle: 'full_arcane', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Nightlance', values: { rarity: 'epic', accentColor: '#00E5FF', lanceLength: 1.04, guardWidth: 0.36, attachmentStyle: 'full_arcane', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Tourney Lance', values: { rarity: 'epic', accentColor: '#FF3B6B', lanceLength: 0.88, guardWidth: 0.40, attachmentStyle: 'tassel', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['crystal_aegis_shield', 'prism_paladin_knight', 'arcane_crystal_wings', 'crystal_relic_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lanceLength = clamp(options.lanceLength, 0.76, 1.16, 0.96);
    const guardWidth = clamp(options.guardWidth, 0.24, 0.44, 0.34);
    const attachmentStyle = pick(options.attachmentStyle, ['minimal', 'tassel', 'full_arcane'], 'full_arcane');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, lanceLength, guardWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#7FD4FF', metal: '#C4D0DC', trim: '#8E99A8', core: '#2E3440', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { crystal: '#C39BFF', metal: '#BCC6DA', trim: '#6A588E', core: '#242834', grip: '#3C2A3E', tassel: '#8E44AD', glow: '#A371F7' },
        legendary: { crystal: '#8FE8FF', metal: '#DCE4EC', trim: '#D4A24C', core: '#2C313A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTassel = attachmentStyle === 'tassel' || attachmentStyle === 'full_arcane';
    const hasArcaneRing = attachmentStyle === 'full_arcane';

    const L = strictLayout({
        S,
        gripLen: 0.30 * S,
        rGrip: 0.025 * S,
        lowerShaftLen: 0.30 * S,
        rShaft: 0.023 * S,
        guardW: guardWidth * S,
        guardThickX: 0.072 * S,
        rVamplate: Math.max(0.088 * S, guardWidth * 0.30 * S),
        vamplateH: 0.145 * S,
        cradleH: 0.175 * S,
        rCore: 0.044 * S,
        rRing: 0.118 * S,
        bladeLen: lanceLength * S,
        bladeWBase: 0.148 * S,
        bladeWShoulder: 0.176 * S,
        bladeThickX: 0.062 * S,
        tasselLen: Math.min(0.135 * S, 0.152)
    });

    const matCrystal = makeMat('mat_lance_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.08
    });
    const matMetal = makeMat('mat_lance_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_lance_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_lance_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_lance_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_lance_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_lance_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lance_crystal) matByName.mat_lance_crystal.color.set(p.crystal);
        if (matByName.mat_lance_metal) matByName.mat_lance_metal.color.set(p.metal);
        if (matByName.mat_lance_trim) matByName.mat_lance_trim.color.set(p.trim);
        if (matByName.mat_lance_tassel) matByName.mat_lance_tassel.color.set(p.tassel);
        if (matByName.mat_lance_gem) {
            matByName.mat_lance_gem.color.set(g);
            setDayEmissive(matByName.mat_lance_gem, g, 0.35);
            setNightEmissive(matByName.mat_lance_gem, g, 1.50);
        }
    });

    // 1. Wrapped Ergonomic Grip (origin strictly at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Lower Counterweight Shaft & Faceted Butt Spike
    const shaftTopY = gripRes.pommelBottomY + 0.022 * S;
    const shaftBotY = shaftTopY - L.lowerShaftLen;
    const lowerShaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 0.85, 0],
        [L.rShaft * 1.18, 0.04 * S],
        [L.rShaft * 0.92, L.lowerShaftLen * 0.48],
        [L.rShaft * 1.12, L.lowerShaftLen * 0.88],
        [L.rShaft * 0.95, L.lowerShaftLen],
        [0, L.lowerShaftLen]
    ], 12);
    const lowerShaft = markNamedPart(makeMesh('lance_lower_shaft', lowerShaftGeo, matCore));
    lowerShaft.position.set(0, shaftBotY, 0);
    animGroup.add(lowerShaft);
    lowerShaftGeo.dispose();

    const buttCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.55, 0],
        [L.rShaft * 1.85, 0.025 * S],
        [L.rShaft * 1.48, 0.055 * S],
        [0, 0.055 * S]
    ], 12);
    const buttCollar = markNamedPart(makeMesh('lance_butt_collar', buttCollarGeo, matTrim));
    buttCollar.position.set(0, shaftBotY - 0.015 * S, 0);
    animGroup.add(buttCollar);
    buttCollarGeo.dispose();

    const midBandGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 1.32, 0], [L.rShaft * 1.42, 0.018 * S], [L.rShaft * 1.32, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const midBand = makeMesh('lance_shaft_band', midBandGeo, matTrim);
    midBand.position.set(0, shaftBotY + L.lowerShaftLen * 0.45, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const buttSpikeH = 0.095 * S;
    const buttSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rShaft * 0.35, buttSpikeH * 0.25],
        [L.rShaft * 1.48, buttSpikeH * 0.78],
        [L.rShaft * 1.15, buttSpikeH],
        [0, buttSpikeH]
    ], 6)), 0.14);
    const buttSpike = markNamedPart(makeMesh('lance_butt_crystal', buttSpikeGeo, matCrystal));
    buttSpike.position.set(0, shaftBotY - buttSpikeH + 0.008 * S, 0);
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();
    const buttBottomY = shaftBotY - buttSpikeH + 0.008 * S;

    // 3. Conical Vamplate Handguard & Sculpted Swept Crossguard
    const vamplateBaseY = gripRes.topY - 0.018 * S;
    const vamplateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rVamplate, 0],
        [L.rVamplate * 0.96, L.vamplateH * 0.14],
        [L.rVamplate * 0.78, L.vamplateH * 0.48],
        [L.rVamplate * 0.56, L.vamplateH * 0.85],
        [L.rVamplate * 0.48, L.vamplateH],
        [0, L.vamplateH]
    ], 14), 0.12);
    const vamplate = markNamedPart(makeMesh('lance_vamplate_bell', vamplateGeo, matMetal));
    vamplate.position.set(0, vamplateBaseY, 0);
    animGroup.add(vamplate);
    vamplateGeo.dispose();

    const vamplateRimGeo = new THREE.TorusGeometry(L.rVamplate * 0.96, 0.014 * S, 8, 16);
    vamplateRimGeo.rotateX(Math.PI * 0.5);
    const vamplateRim = makeMesh('lance_vamplate_rim', vamplateRimGeo, matTrim);
    vamplateRim.position.set(0, vamplateBaseY + 0.012 * S, 0);
    animGroup.add(vamplateRim);
    vamplateRimGeo.dispose();

    const guardY = vamplateBaseY + L.vamplateH * 0.72;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.042 * S], [-hw * 0.68, -0.022 * S], [0, -0.038 * S],
        [hw * 0.68, -0.022 * S], [hw, 0.042 * S], [hw * 0.88, 0.072 * S],
        [hw * 0.34, 0.042 * S], [0, 0.064 * S], [-hw * 0.34, 0.042 * S], [-hw * 0.88, 0.072 * S]
    ], L.guardThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('lance_crossguard', guardGeo, matTrim));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const ricassoY = guardY + 0.036 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.94, 0.092 * S, L.bladeWBase * 1.04, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('lance_ricasso_block', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.74, 0.044 * S, 0.044 * S, 0.012 * S, 2, 2.5));
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.044 * S, sz * (hw - 0.010 * S));
        animGroup.add(cap);
        capGeo.dispose();
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.014 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Royal Prism Crest Decals on unobstructed +X and -X ricasso faces
    const crestMat = makeCanvasDecal('mat_lance_crest', (ctx2d, w, h) => {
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
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.30 });
    mountSurfaceDecal('lance_ricasso_crest_l', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('lance_ricasso_crest_r', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4. Open Crystal Core Cradle, Upper Collar & Energy Core Pivot
    const coreY = ricassoY + 0.042 * S + L.cradleH * 0.48;
    const upperCollarY = ricassoY + 0.042 * S + L.cradleH;

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const rIn = 0.036 * S;
        const rMid = 0.072 * S;
        const prongGeo = makeTaperedTube([
            [cx * rIn, ricassoY + 0.020 * S, cz * rIn],
            [cx * rMid, coreY - 0.015 * S, cz * rMid],
            [cx * (rMid * 0.95), coreY + 0.025 * S, cz * (rMid * 0.95)],
            [cx * rIn, upperCollarY + 0.022 * S, cz * rIn]
        ], [0.014 * S, 0.012 * S, 0.011 * S, 0.013 * S], 10, 8, { profile: 'd_trim' });
        animGroup.add(makeMesh(`core_cradle_prong_${i}`, prongGeo, matMetal));
        prongGeo.dispose();
    }

    const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.058 * S, 0],
        [0.072 * S, 0.026 * S],
        [0.064 * S, 0.062 * S],
        [0.048 * S, 0.082 * S],
        [0, 0.082 * S]
    ], 12), 0.12);
    const upperCollar = markNamedPart(makeMesh('lance_upper_collar', upperCollarGeo, matTrim));
    upperCollar.position.set(0, upperCollarY, 0);
    animGroup.add(upperCollar);
    upperCollarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    gemGeo.scale(0.86, 1.38, 0.86);
    corePivot.add(makeMesh('lance_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    if (hasArcaneRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, 0.011 * S, 8, 24), 0.14);
        ringGeo.rotateX(Math.PI * 0.5);
        ringPivot.add(makeMesh('lance_arcane_ring', ringGeo, matTrim, false));
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)), 0.14);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const node = makeMesh(`lance_ring_node_${i}`, nodeGeo, matGem, false);
            node.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
            ringPivot.add(node);
        }
        nodeGeo.dispose();
    }

    // 5. Hero Faceted Crystal Lance Blade + Asymmetric Crystal Spurs & Spine Flanges
    const bladeBaseY = upperCollarY + 0.062 * S;
    const bladeRes = buildHeroBlade({ blade: matCrystal, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // Twin metallic spine reinforcement flanges gripping the crystal blade base on +-X
    const flangeH = L.bladeLen * 0.34;
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0.022 * S, 0], [0.014 * S, flangeH * 0.72], [0, flangeH], [-0.014 * S, flangeH * 0.72]
    ], 0.016 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const flange = makeMesh(`lance_rib_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
        flange.position.set(sx * (L.bladeThickX * 0.44), bladeBaseY - 0.010 * S, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Swept flanking crystal spurs rising from upper collar along +-Z
    const spurH = L.bladeLen * 0.30;
    const spurGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.032 * S, spurH * 0.28], [0.018 * S, spurH * 0.76], [0, spurH]
    ], 6)), 0.16);
    for (const sz of [-1, 1]) {
        const spur = markNamedPart(makeMesh(`lance_crystal_spur_${sz > 0 ? 'f' : 'b'}`, spurGeo, matCrystal));
        spur.position.set(0, bladeBaseY + 0.015 * S, sz * (L.bladeWBase * 0.46));
        spur.rotation.x = sz * 0.22;
        animGroup.add(spur);
    }
    spurGeo.dispose();

    // Hero asymmetric crystal cluster on +X/+Z shoulder
    const asymH = L.bladeLen * 0.20;
    const asymGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.026 * S, asymH * 0.32], [0.013 * S, asymH * 0.80], [0, asymH]
    ], 6)), 0.16);
    const asymShard = markNamedPart(makeMesh('lance_crystal_asym_shard', asymGeo, matCrystal));
    asymShard.position.set(0.034 * S, bladeBaseY + 0.035 * S, 0.056 * S);
    asymShard.rotation.set(0.32, 0.24, -0.34);
    animGroup.add(asymShard);
    asymGeo.dispose();

    if (hasArcaneRing) {
        const wingH = L.bladeLen * 0.24;
        const wingGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.024 * S, wingH * 0.30], [0.012 * S, wingH * 0.78], [0, wingH]
        ], 6)), 0.16);
        for (const sz of [-1, 1]) {
            const wingShard = makeMesh(`lance_guard_crystal_${sz > 0 ? 'f' : 'b'}`, wingGeo, matCrystal);
            wingShard.position.set(0, guardY + 0.048 * S, sz * (hw * 0.82));
            wingShard.rotation.x = sz * 0.46;
            animGroup.add(wingShard);
        }
        wingGeo.dispose();
    }

    // 6. Optional Skinned Pommel Tassel (<= 0.16 m)
    if (hasTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('lance_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, buttBottomY - 0.008 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, buttBottomY - 0.014 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('lance_tassel', [
            [0, 0, 0],
            [0.008 * S, -L.tasselLen * 0.48, -0.010 * S],
            [0.014 * S, -L.tasselLen, -0.016 * S]
        ], [0.015 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 7. Standard Blind-Plug Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.105 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}