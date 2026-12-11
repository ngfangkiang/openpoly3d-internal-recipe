// Asset: runed_tower_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z front)

export const meta = {
    id: 'runed_tower_shield',
    name: 'Runed Tower Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'energy_core', 'runic_ward'],
    sceneTags: ['weapon', 'shield', 'tower_shield', 'paladin', 'runed', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.08, min: 0.88, max: 1.28, step: 0.06 },
        runeCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Runed Bulwark', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.08, runeCount: 4, hasCrownCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Vanguard Kite Tower', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.90, runeCount: 2, hasCrownCrest: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Citadel Siege Pavise', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.26, runeCount: 6, hasCrownCrest: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Night Ward', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 1.12, runeCount: 6, hasCrownCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironclad Bastion', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 1.00, runeCount: 4, hasCrownCrest: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'paladin_knight_hero', 'runic_warhammer', 'aegis_banner_standard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.88, 1.28, 1.08);
    const runeCount = clampInt(options.runeCount, 2, 6, 4);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, runeCount, hasCrownCrest, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { plate: '#4B5A6E', trim: '#B8C4D0', core: '#2E3440', leather: '#5A3A22', cloth: '#2F6FD6', glow: '#00E5FF' },
        epic: { plate: '#3A3252', trim: '#9C82C4', core: '#242230', leather: '#472E28', cloth: '#7A3BB8', glow: '#A371F7' },
        legendary: { plate: '#344760', trim: '#D4A24C', core: '#2B313B', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hTotal = shieldHeight * S;
    const wTotal = Math.min(0.64 * S, Math.max(0.50 * S, hTotal * 0.56));
    const L = strictLayout({
        S,
        hTotal,
        wTotal,
        halfH: hTotal * 0.5,
        halfW: wTotal * 0.5,
        coreDepth: 0.044 * S,
        backZ: 0.070 * S,
        centerZ: 0.092 * S,
        fieldZ: 0.112 * S,
        ribZ: 0.130 * S,
        bossY: 0.03 * S,
        bossZ: 0.138 * S,
        rBoss: 0.115 * S,
        rCore: 0.050 * S,
        rGrip: 0.021 * S,
        gripHalf: 0.102 * S,
        rRivet: 0.013 * S,
        plaqueW: wTotal * 0.42,
        plaqueH: hTotal * 0.18,
        plaqueY: hTotal * 0.255,
        runeCount,
        hasCrownCrest
    });

    const matPlate = makeMat('mat_shield_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shield_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_shield_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRune = makeMat('mat_shield_rune', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_plate) matByName.mat_shield_plate.color.set(p.plate);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
        if (matByName.mat_shield_rune) {
            matByName.mat_shield_rune.color.set(g);
            setDayEmissive(matByName.mat_shield_rune, g, 0.38);
            setNightEmissive(matByName.mat_shield_rune, g, 1.50);
        }
    });

    const hw = L.halfW;
    const hh = L.halfH;

    // 1. Primary Tower Shield Core Body (Dark Iron Backing)
    const bodyPts = [
        [-hw * 0.86, hh * 0.94],
        [-hw * 0.44, hh],
        [hw * 0.44, hh],
        [hw * 0.86, hh * 0.94],
        [hw, hh * 0.62],
        [hw * 0.94, -hh * 0.34],
        [hw * 0.68, -hh * 0.82],
        [0, -hh],
        [-hw * 0.68, -hh * 0.82],
        [-hw * 0.94, -hh * 0.34],
        [-hw, hh * 0.62]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.coreDepth, 0.010 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.14);
    const bodyMesh = markNamedPart(makeMesh('shield_core_body', bodyGeo, matCore));
    bodyMesh.position.set(0, 0, L.centerZ);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // 2. Stepped Front Armor Field (Primary Plate)
    const fieldPts = bodyPts.map(([x, y]) => [x * 0.84, y * 0.86]);
    const fieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fieldPts, 0.024 * S, 0.007 * S, {
        axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.14);
    const fieldMesh = markNamedPart(makeMesh('shield_front_field', fieldGeo, matPlate));
    fieldMesh.position.set(0, 0, L.fieldZ);
    animGroup.add(fieldMesh);
    fieldGeo.dispose();

    // 3. Structural Cross Ribs (Stopped cleanly around upper plaque & central boss)
    const botRibTop = L.bossY - L.rBoss * 0.85;
    const botRibBot = -hh * 0.82;
    const botRibH = Math.max(0.08 * S, botRibTop - botRibBot);
    const botRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, botRibH, 0.024 * S, 0.009 * S, 2, 2.4));
    const botRib = markNamedPart(makeMesh('shield_rib_lower', botRibGeo, matTrim));
    botRib.position.set(0, (botRibTop + botRibBot) * 0.5, L.ribZ);
    animGroup.add(botRib);
    botRibGeo.dispose();

    const sideRibLen = hw * 0.84 - L.rBoss * 0.88;
    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideRibLen, 0.062 * S, 0.024 * S, 0.009 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`shield_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
        rib.position.set(sx * (L.rBoss * 0.88 + sideRibLen * 0.5), L.bossY, L.ribZ);
        animGroup.add(rib);
    }
    sideRibGeo.dispose();

    // 4. Upper Heraldic Plaque + 512px Runic Crest Decal (Unobstructed +Z Face)
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.022 * S, 0.008 * S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('shield_heraldic_plaque', plaqueGeo, matCore));
    plaqueMesh.position.set(0, L.plaqueY, L.ribZ + 0.004 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(36, 36, w - 72, h - 72);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.moveTo(w * 0.34, h * 0.34);
        ctx2d.lineTo(w * 0.66, h * 0.66);
        ctx2d.moveTo(w * 0.66, h * 0.34);
        ctx2d.lineTo(w * 0.34, h * 0.66);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        for (const [cx, cy] of [[56, 56], [w - 56, 56], [56, h - 56], [w - 56, h - 56]]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('shield_heraldic_decal', plaqueMesh, heraldryMat, [L.plaqueW * 0.86, L.plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Heavy Corner Bastion Gussets & Bottom Pavise Shoe
    const gussetW = 0.115 * S;
    const gussetH = 0.125 * S;
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(gussetW, gussetH, 0.036 * S, 0.012 * S, 2, 2.4));
    const cornerCoords = [
        ['tl', hw * 0.78, hh * 0.76, -0.22],
        ['tr', -hw * 0.78, hh * 0.76, 0.22],
        ['bl', hw * 0.64, -hh * 0.64, 0.34],
        ['br', -hw * 0.64, -hh * 0.64, -0.34]
    ];
    for (const [tag, cx, cy, rz] of cornerCoords) {
        const gusset = markNamedPart(makeMesh(`shield_corner_gusset_${tag}`, gussetGeo, matTrim));
        gusset.position.set(cx, cy, L.fieldZ + 0.006 * S);
        gusset.rotation.z = rz;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    const shoePts = [
        [-0.085 * S, 0.055 * S],
        [0.085 * S, 0.055 * S],
        [0.068 * S, -0.045 * S],
        [0, -0.105 * S],
        [-0.068 * S, -0.045 * S]
    ];
    const shoeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shoePts, 0.058 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.15);
    const shoeMesh = markNamedPart(makeMesh('shield_pavise_shoe', shoeGeo, matTrim));
    shoeMesh.position.set(0, -hh + 0.015 * S, L.centerZ + 0.008 * S);
    animGroup.add(shoeMesh);
    shoeGeo.dispose();

    // 6. Central Sculpted Boss & Energy Core (core_pivot)
    const bossOctPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        bossOctPts.push([Math.cos(a) * L.rBoss, Math.sin(a) * L.rBoss]);
    }
    const bossBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bossOctPts, 0.030 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.15);
    const bossBezel = markNamedPart(makeMesh('shield_boss_bezel', bossBezelGeo, matTrim));
    bossBezel.position.set(0, L.bossY, L.bossZ);
    animGroup.add(bossBezel);
    bossBezelGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rBoss * 0.72, 0], [L.rBoss * 0.76, 0.014 * S],
        [L.rBoss * 0.56, 0.026 * S], [0, 0.022 * S]
    ], 16);
    const bossCollar = markNamedPart(makeMesh('shield_boss_collar', collarGeo, matCore));
    bossCollar.rotation.x = Math.PI * 0.5;
    bossCollar.position.set(0, L.bossY, L.bossZ + 0.012 * S);
    animGroup.add(bossCollar);
    collarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, L.bossZ + 0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const gemMesh = makeMesh('shield_core_gem', gemGeo, matRune, false);
    gemMesh.scale.set(0.84, 1.24, 0.66);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // 7. Parametric Runic Pillar Tablets & Emissive Inlays (runeCount: 2 | 4 | 6)
    const pairs = Math.max(1, Math.round(L.runeCount / 2));
    const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.108 * S, 0.022 * S, 0.008 * S, 2, 2.4));
    const runeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.012 * S, 0.004 * S, 2, 2.3));
    const runeCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.012 * S, 0.003 * S, 2, 2.3));
    const ySlots = pairs === 1
        ? [-hh * 0.34]
        : pairs === 2
            ? [hh * 0.36, -hh * 0.36]
            : [hh * 0.44, -hh * 0.24, -hh * 0.54];
    for (let i = 0; i < pairs; i++) {
        const ry = ySlots[i];
        const rx = (ry < -hh * 0.42 ? hw * 0.44 : hw * 0.58);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const tab = makeMesh(`shield_rune_tablet_${sideTag}_${i}`, tabletGeo, matCore);
            tab.position.set(sx * rx, ry, L.ribZ - 0.002 * S);
            animGroup.add(tab);

            const bar = makeMesh(`shield_rune_glyph_${sideTag}_${i}`, runeBarGeo, matRune, false);
            bar.position.set(sx * rx, ry, L.ribZ + 0.009 * S);
            animGroup.add(bar);

            const cross = makeMesh(`shield_rune_cross_${sideTag}_${i}`, runeCrossGeo, matRune, false);
            cross.position.set(sx * rx, ry + (i % 2 === 0 ? 0.014 * S : -0.014 * S), L.ribZ + 0.009 * S);
            cross.rotation.z = sx * 0.42;
            animGroup.add(cross);
        }
    }
    tabletGeo.dispose();
    runeBarGeo.dispose();
    runeCrossGeo.dispose();

    // 8. Chunky Perimeter Domed Rivets (1.6x-2.0x vinyl_chibi hardware)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [hw * 0.80, hh * 0.78], [-hw * 0.80, hh * 0.78],
        [hw * 0.86, hh * 0.34], [-hw * 0.86, hh * 0.34],
        [hw * 0.84, -hh * 0.18], [-hw * 0.84, -hh * 0.18],
        [hw * 0.64, -hh * 0.64], [-hw * 0.64, -hh * 0.64],
        [0, hh * 0.86], [0, -hh * 0.86]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const [rx, ry] = rivetCoords[i];
        const riv = makeMesh(`shield_rivet_${i}`, rivetGeo, matTrim);
        riv.position.set(rx, ry, L.fieldZ + 0.022 * S);
        riv.scale.set(1, 1, 0.65);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 9. Optional Crown Crest & Skinned Purity Banner Tassel (Structure Knob)
    if (L.hasCrownCrest) {
        const crownPts = [
            [-hw * 0.56, 0],
            [-hw * 0.46, 0.088 * S],
            [-hw * 0.22, 0.056 * S],
            [0, 0.135 * S],
            [hw * 0.22, 0.056 * S],
            [hw * 0.46, 0.088 * S],
            [hw * 0.56, 0],
            [hw * 0.42, -0.025 * S],
            [-hw * 0.42, -0.025 * S]
        ];
        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.042 * S, 0.009 * S, {
            axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
        }), 0.15);
        const crownMesh = markNamedPart(makeMesh('shield_crown_crest', crownGeo, matTrim));
        crownMesh.position.set(0, hh - 0.012 * S, L.centerZ + 0.008 * S);
        animGroup.add(crownMesh);
        crownGeo.dispose();

        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
        const crownGem = makeMesh('shield_crown_gem', crownGemGeo, matRune, false);
        crownGem.position.set(0, hh + 0.048 * S, L.centerZ + 0.032 * S);
        crownGem.scale.set(0.85, 1.15, 0.65);
        animGroup.add(crownGem);
        crownGemGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const tasselRing = makeMesh('shield_tassel_ring', ringGeo, matTrim);
        tasselRing.position.set(0, L.bossY - L.rBoss - 0.012 * S, L.bossZ + 0.004 * S);
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.bossY - L.rBoss - 0.016 * S, L.bossZ + 0.008 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] }
        }));
        const tassel = makeSkinnedTube('shield_banner_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.072 * S, 0.014 * S],
            [0.012 * S, -0.148 * S, 0.018 * S]
        ], [0.020 * S, 0.032 * S, 0.014 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.20, normalHint: [0, 0, 1]
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-30, 30] } });
        }
    }

    // 10. Rear (-Z) Ergonomic Assembly: Iron Braces, Arm Pad, Grip Handle at [0,0,0], & Forearm Straps
    const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(wTotal * 0.74, 0.048 * S, 0.018 * S, 0.006 * S, 2, 2.4));
    for (const [tag, by] of [['top', hh * 0.42], ['bot', -hh * 0.42]]) {
        const brace = markNamedPart(makeMesh(`shield_rear_brace_${tag}`, braceGeo, matCore));
        brace.position.set(0, by, L.backZ - 0.005 * S);
        animGroup.add(brace);
    }
    braceGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.026 * S, 0.012 * S, 2, 2.4));
    const padMesh = markNamedPart(makeMesh('shield_rear_arm_pad', padGeo, matLeather));
    padMesh.position.set(0, 0.19 * S, L.backZ - 0.010 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    // Vertical grip bar strictly centered at [0, 0, 0] for socket_grip alignment
    const gripGeo = makeLatheProfile([
        [0, -L.gripHalf],
        [L.rGrip * 1.38, -L.gripHalf],
        [L.rGrip * 1.42, -L.gripHalf + 0.016 * S],
        [L.rGrip * 0.94, -L.gripHalf + 0.028 * S],
        [L.rGrip * 1.08, 0],
        [L.rGrip * 0.94, L.gripHalf - 0.028 * S],
        [L.rGrip * 1.42, L.gripHalf - 0.016 * S],
        [L.rGrip * 1.38, L.gripHalf],
        [0, L.gripHalf]
    ], 14);
    const gripMesh = markNamedPart(makeMesh('shield_grip_handle', gripGeo, matCore));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.04, -L.gripHalf + 0.026 * S, L.gripHalf - 0.026 * S, {
        turns: 4.5, width: 0.020 * S, thickness: 0.004 * S, embed: 0.001 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('shield_grip_wrap', wrapGeo, matLeather));
    wrapGeo.dispose();

    for (const sy of [-1, 1]) {
        makeStrutBetween(
            `shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`,
            [0, sy * (L.gripHalf - 0.012 * S), 0],
            [0, sy * (L.gripHalf + 0.018 * S), L.backZ + 0.014 * S],
            [0.016 * S, 0.018 * S],
            matTrim,
            { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
        );
    }

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.014 * S, 0.005 * S, 2, 2.3));
    for (const [idx, sy] of [[1, 0.14 * S], [2, 0.25 * S]]) {
        const strapGeo = makeTaperedTube([
            [-0.105 * S, sy, L.backZ + 0.010 * S],
            [-0.088 * S, sy, 0.010 * S],
            [0, sy, -0.018 * S],
            [0.088 * S, sy, 0.010 * S],
            [0.105 * S, sy, L.backZ + 0.010 * S]
        ], 0.022 * S, 16, 8, { profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh(`shield_arm_strap_${idx}`, strapGeo, matLeather)));
        strapGeo.dispose();

        const buckle = makeMesh(`shield_strap_buckle_${idx}`, buckleGeo, matTrim);
        buckle.position.set(0.068 * S, sy, -0.002 * S);
        buckle.rotation.y = 0.55;
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, L.bossZ + 0.068 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}