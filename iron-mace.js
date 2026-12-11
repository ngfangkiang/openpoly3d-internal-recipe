// Asset: iron_mace | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Dwarf-forged chunky flanged iron war mace with riveted langets, forge-ember core cage & skinned pommel tassel.

export const meta = {
    id: 'iron_mace',
    name: 'Iron Mace',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'blunt_impact', 'energy_core'],
    sceneTags: ['weapon', 'mace', 'iron', 'blunt', 'dwarf', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        flangeCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Flanged Mace', values: { rarity: 'epic', accentColor: '', shaftLength: 0.62, flangeCount: 6, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Footman Cudgel', values: { rarity: 'rare', accentColor: '', shaftLength: 0.48, flangeCount: 4, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Sovereign Mace', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.78, flangeCount: 8, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Forge-Ember Nightmace', values: { rarity: 'epic', accentColor: '#FF6B00', shaftLength: 0.64, flangeCount: 6, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Eight-Flange Crusher', values: { rarity: 'legendary', accentColor: '#00E5FF', shaftLength: 0.56, flangeCount: 8, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_heater_shield', 'steel_warhammer', 'dwarf_veteran_knight', 'dungeon_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.48, 0.78, 0.62);
    const rawFlanges = clampInt(options.flangeCount, 4, 8, 6);
    const flangeCount = rawFlanges % 2 === 0 ? rawFlanges : 6;
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, flangeCount, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { iron: '#7C8794', core: '#363C46', brass: '#A68854', wood: '#6E4A2C', grip: '#4B3220', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { iron: '#646E7B', core: '#2E333C', brass: '#C89646', wood: '#5E3C22', grip: '#4A2E1C', tassel: '#B83442', glow: '#FF6B00' },
        legendary: { iron: '#8D9AA8', core: '#2A2F38', brass: '#DDA848', wood: '#52321C', grip: '#3F2418', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.25 * S;
    const shaftLen = shaftLength * S;
    const headH = 0.25 * S;
    const cageH = 0.115 * S;
    const spikeH = 0.11 * S;

    const L = strictLayout({
        S,
        flangeCount,
        gripLen,
        rGrip: 0.025 * S,
        shaftLen,
        rShaftBot: 0.024 * S,
        rShaftMid: 0.028 * S,
        rShaftTop: 0.038 * S,
        headH,
        rHeadCore: 0.072 * S,
        rHeadOuter: 0.156 * S,
        flangeThick: 0.024 * S,
        cageH,
        rCoreGem: 0.036 * S,
        spikeH,
        rStud: 0.011 * S
    });

    const matIron = makeMat('mat_mace_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_mace_core', 'metal_hardware', {
        color: pal.core, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_mace_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_mace_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_mace_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_mace_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_mace_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mace_iron) matByName.mat_mace_iron.color.set(p.iron);
        if (matByName.mat_mace_core) matByName.mat_mace_core.color.set(p.core);
        if (matByName.mat_mace_brass) matByName.mat_mace_brass.color.set(p.brass);
        if (matByName.mat_mace_wood) matByName.mat_mace_wood.color.set(p.wood);
        if (matByName.mat_mace_grip) matByName.mat_mace_grip.color.set(p.grip);
        if (matByName.mat_mace_tassel) matByName.mat_mace_tassel.color.set(p.tassel);
        if (matByName.mat_mace_ember) {
            matByName.mat_mace_ember.color.set(g);
            setDayEmissive(matByName.mat_mace_ember, g, 0.32);
            setNightEmissive(matByName.mat_mace_ember, g, 1.50);
        }
    });

    // 1. Ergonomic wrapped leather grip & heavy pommel centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const collarY = gripRes.topY;
    const shaftStartY = collarY + 0.022 * S;
    const shaftEndY = shaftStartY + L.shaftLen;

    // 2. Flared forged handguard collar + 4 domed brass rivets
    const guardCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S],
        [L.rGrip * 1.15, -0.022 * S],
        [L.rGrip * 1.75, -0.008 * S],
        [L.rGrip * 2.15, 0.010 * S],
        [L.rGrip * 1.92, 0.026 * S],
        [L.rShaftBot * 1.25, 0.042 * S],
        [0, 0.042 * S]
    ], 16), 0.14);
    const guardCollar = markNamedPart(makeMesh('mace_handguard_collar', guardCollarGeo, matBrass));
    guardCollar.position.set(0, collarY, 0);
    animGroup.add(guardCollar);
    guardCollarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const riv = makeMesh(`mace_guard_rivet_${i}`, rivetGeo, matIron);
        riv.position.set(Math.cos(ang) * L.rGrip * 1.98, collarY + 0.011 * S, Math.sin(ang) * L.rGrip * 1.98);
        animGroup.add(riv);
    }

    // 3. Sculpted tapered wood-and-iron shaft with mid-collar, bolted langets & upper neck bolster
    const shaftGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rShaftBot, -0.018 * S],
        [L.rShaftBot * 1.04, L.shaftLen * 0.28],
        [L.rShaftMid, L.shaftLen * 0.56],
        [L.rShaftTop * 0.92, L.shaftLen * 0.84],
        [L.rShaftTop, L.shaftLen + 0.022 * S],
        [0, L.shaftLen + 0.022 * S]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('mace_haft_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const midRingY = shaftStartY + L.shaftLen * 0.44;
    const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S],
        [L.rShaftMid * 1.18, -0.024 * S],
        [L.rShaftMid * 1.46, -0.010 * S],
        [L.rShaftMid * 1.46, 0.010 * S],
        [L.rShaftMid * 1.18, 0.024 * S],
        [0, 0.024 * S]
    ], 14), 0.12);
    const midRing = markNamedPart(makeMesh('mace_mid_collar', midRingGeo, matCore));
    midRing.position.set(0, midRingY, 0);
    animGroup.add(midRing);
    midRingGeo.dispose();

    const langetLen = L.shaftLen * 0.46;
    const langetY = shaftEndY - langetLen * 0.5 + 0.01 * S;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, langetLen, 0.022 * S, 0.004 * S, 2, 2.5), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const rOff = L.rShaftMid * 1.06;
        const langet = makeMesh(`mace_langet_${i}`, langetGeo, matCore);
        langet.position.set(Math.cos(ang) * rOff, langetY, Math.sin(ang) * rOff);
        langet.rotation.y = -ang;
        animGroup.add(langet);

        for (const frac of [-0.28, 0.24]) {
            const lRiv = makeMesh(`mace_langet_rivet_${i}_${frac > 0 ? 'u' : 'd'}`, rivetGeo, matBrass);
            lRiv.position.set(Math.cos(ang) * (rOff + 0.008 * S), langetY + langetLen * frac, Math.sin(ang) * (rOff + 0.008 * S));
            animGroup.add(lRiv);
        }
    }
    langetGeo.dispose();

    // Forged blacksmith crest medallion on +X upper neck bolster
    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036 * S],
        [L.rShaftTop * 1.08, -0.036 * S],
        [L.rShaftTop * 1.48, -0.012 * S],
        [L.rHeadCore * 0.92, 0.020 * S],
        [L.rHeadCore * 1.04, 0.038 * S],
        [0, 0.038 * S]
    ], 16), 0.14);
    const bolster = markNamedPart(makeMesh('mace_neck_bolster', bolsterGeo, matBrass));
    bolster.position.set(0, shaftEndY, 0);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.056 * S, 0.006 * S, 2, 2.5), 0.12);
    const plaque = markNamedPart(makeMesh('mace_guild_plaque', plaqueGeo, matCore));
    plaque.position.set(L.rShaftTop * 1.24, shaftEndY - 0.048 * S, 0);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_mace_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.74, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.26, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('mace_crest_decal', plaque, crestMat, [0.046 * S, 0.046 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Heavy flanged iron mace head (barrel core, crown caps, radial beveled flanges, studs & ember runes)
    const headBotY = shaftEndY + 0.022 * S;
    const headMidY = headBotY + L.headH * 0.5;
    const headTopY = headBotY + L.headH;

    const headCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rHeadCore * 0.78, 0],
        [L.rHeadCore * 0.96, L.headH * 0.22],
        [L.rHeadCore * 1.06, L.headH * 0.50],
        [L.rHeadCore * 0.96, L.headH * 0.78],
        [L.rHeadCore * 0.76, L.headH],
        [0, L.headH]
    ], 16), 0.12);
    const headCore = markNamedPart(makeMesh('mace_head_core', headCoreGeo, matCore));
    headCore.position.set(0, headBotY, 0);
    animGroup.add(headCore);
    headCoreGeo.dispose();

    const capBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rHeadCore * 0.98, -0.018 * S],
        [L.rHeadCore * 1.18, 0.004 * S],
        [L.rHeadCore * 1.10, 0.024 * S],
        [0, 0.024 * S]
    ], 16), 0.14);
    const capBot = markNamedPart(makeMesh('mace_head_cap_bot', capBotGeo, matBrass));
    capBot.position.set(0, headBotY + 0.006 * S, 0);
    animGroup.add(capBot);
    capBotGeo.dispose();

    const capTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S],
        [L.rHeadCore * 1.12, -0.022 * S],
        [L.rHeadCore * 1.22, 0.002 * S],
        [L.rHeadCore * 0.94, 0.026 * S],
        [0, 0.026 * S]
    ], 16), 0.14);
    const capTop = markNamedPart(makeMesh('mace_head_cap_top', capTopGeo, matBrass));
    capTop.position.set(0, headTopY - 0.004 * S, 0);
    animGroup.add(capTop);
    capTopGeo.dispose();

    const halfH = L.headH * 0.52;
    const flangePts = [
        [0.015 * S, -halfH * 0.92],
        [L.rHeadCore * 1.12, -halfH * 0.96],
        [L.rHeadOuter * 0.88, -halfH * 0.58],
        [L.rHeadOuter * 0.78, -halfH * 0.24],
        [L.rHeadOuter, 0.04 * halfH],
        [L.rHeadOuter * 0.90, halfH * 0.56],
        [L.rHeadCore * 1.16, halfH * 0.96],
        [0.015 * S, halfH * 0.92]
    ];
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, L.flangeThick, 0.007 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);
    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    const runeGeo = makeRoundedBox(0.012 * S, L.headH * 0.42, 0.012 * S, 0.003 * S, 2, 2.4);

    for (let i = 0; i < L.flangeCount; i++) {
        const ang = (i / L.flangeCount) * Math.PI * 2;
        const flange = makeMesh(`mace_flange_${i}`, flangeGeo, matIron);
        flange.position.set(0, headMidY, 0);
        flange.rotation.y = ang;
        animGroup.add(flange);

        const midAng = ang + Math.PI / L.flangeCount;
        const rRune = L.rHeadCore * 1.03;
        const rune = makeMesh(`mace_ember_rune_${i}`, runeGeo, matEmber, false);
        rune.position.set(Math.sin(midAng) * rRune, headMidY, Math.cos(midAng) * rRune);
        rune.rotation.y = midAng;
        animGroup.add(rune);

        const stud = makeMesh(`mace_head_stud_${i}`, studGeo, matBrass);
        stud.position.set(Math.sin(midAng) * (L.rHeadCore * 1.14), headBotY + 0.010 * S, Math.cos(midAng) * (L.rHeadCore * 1.14));
        animGroup.add(stud);
    }
    flangeGeo.dispose();
    studGeo.dispose();
    runeGeo.dispose();
    rivetGeo.dispose();

    // 5. Open iron crown cage + spinning forge-ember core_pivot + faceted top finial spike
    const cageBotY = headTopY + 0.010 * S;
    const cageTopY = cageBotY + L.cageH;
    const coreY = cageBotY + L.cageH * 0.48;

    const ribPts = [
        [L.rHeadCore * 0.56, 0],
        [L.rHeadCore * 0.82, 0],
        [L.rHeadCore * 0.92, L.cageH * 0.46],
        [L.rHeadCore * 0.62, L.cageH],
        [L.rHeadCore * 0.36, L.cageH],
        [L.rHeadCore * 0.66, L.cageH * 0.48]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.018 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.14);
    for (let i = 0; i < 4; i++) {
        const rib = makeMesh(`mace_cage_rib_${i}`, ribGeo, matIron);
        rib.position.set(0, cageBotY - 0.008 * S, 0);
        rib.rotation.y = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)), 0.16);
    corePivot.add(makeMesh('mace_core_gem', gemGeo, matEmber, false));
    gemGeo.dispose();

    const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rHeadCore * 0.68, -0.012 * S],
        [L.rHeadCore * 0.78, 0.006 * S],
        [L.rHeadCore * 0.48, 0.024 * S],
        [0, 0.024 * S]
    ], 12), 0.14);
    const finialBase = markNamedPart(makeMesh('mace_finial_cap', finialBaseGeo, matBrass));
    finialBase.position.set(0, cageTopY - 0.008 * S, 0);
    animGroup.add(finialBase);
    finialBaseGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rHeadCore * 0.44, L.spikeH, 6)), 0.16);
    const finialSpike = markNamedPart(makeMesh('mace_finial_spike', spikeGeo, matIron));
    finialSpike.position.set(0, cageTopY + L.spikeH * 0.5 + 0.006 * S, 0);
    animGroup.add(finialSpike);
    spikeGeo.dispose();

    const tipY = cageTopY + L.spikeH + 0.012 * S;

    // 6. Optional skinned pommel tassel (<= 0.16 m)
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('mace_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('mace_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.016 * S]
        ], [0.016 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_mace_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}