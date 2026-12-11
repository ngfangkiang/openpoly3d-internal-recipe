// Asset: viking_pillar | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Tapered Nordic stone-and-timber runic pillar with forged iron bands, crown variants, and asymmetric shield/lantern accents.
// Rig: static_diorama | Alignment: bottom-only | 4-view vinyl_chibi miniature diorama detail.

export const meta = {
    id: 'viking_pillar',
    name: 'Viking Runic Pillar',
    pack: 'viking_nordic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['architectural_pillar', 'runic_glow', 'night_brazier', 'equippable_sockets'],
    sceneTags: ['viking', 'nordic', 'pillar', 'rune', 'monolith', 'architecture', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fjord_granite', options: ['fjord_granite', 'valhalla_oak', 'frost_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.2, step: 0.3 },
        crownStyle: { type: 'select', group: 'structure', default: 'brazier_crown', options: ['brazier_crown', 'flat_capital', 'horn_crest'] },
        hasShieldAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Fjord Brazier Pillar',
            values: { colorway: 'fjord_granite', accentColor: '', pillarHeight: 4.2, crownStyle: 'brazier_crown', hasShieldAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Short Rune Column',
            values: { colorway: 'fjord_granite', accentColor: '', pillarHeight: 3.4, crownStyle: 'flat_capital', hasShieldAndLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Valhalla Great Pillar',
            values: { colorway: 'valhalla_oak', accentColor: '', pillarHeight: 5.2, crownStyle: 'brazier_crown', hasShieldAndLantern: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Frostlit Night Beacon',
            values: { colorway: 'frost_basalt', accentColor: '#00E5FF', pillarHeight: 4.5, crownStyle: 'brazier_crown', hasShieldAndLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Horned Chieftain Pillar',
            values: { colorway: 'valhalla_oak', accentColor: '#FF9E2C', pillarHeight: 4.2, crownStyle: 'horn_crest', hasShieldAndLantern: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['viking_longhouse', 'viking_stone_arch', 'viking_fire_brazier', 'viking_runic_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fjord_granite', 'valhalla_oak', 'frost_basalt'], 'fjord_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 3.4, 5.2, 4.2);
    const crownStyle = pick(options.crownStyle, ['brazier_crown', 'flat_capital', 'horn_crest'], 'brazier_crown');
    const hasShieldAndLantern = options.hasShieldAndLantern !== undefined ? Boolean(options.hasShieldAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, crownStyle, hasShieldAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fjord_granite: { stone: '#767E8A', timber: '#6E4726', brass: '#D4A24C', iron: '#383E48', shield: '#B5383E', moss: '#4E7D4A', glow: '#FF9E2C' },
        valhalla_oak: { stone: '#867B6E', timber: '#8A562C', brass: '#E0B152', iron: '#3A3D42', shield: '#2D5E9E', moss: '#5C8A47', glow: '#FFAE38' },
        frost_basalt: { stone: '#586270', timber: '#4B3A30', brass: '#C4A86B', iron: '#2F3640', shield: '#2E6C7A', moss: '#DCE8F2', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.fjord_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthHVal = 0.24 * S;
    const collarHVal = 0.34 * S;
    const capLowerHVal = 0.24 * S;
    const capUpperHVal = 0.22 * S;
    const shaftHVal = Math.max(2.1 * S, pillarHeight * S - (plinthHVal + collarHVal + capLowerHVal + capUpperHVal + 0.42 * S));
    const shaftTaperVal = 0.90;
    const shaftWVal = 0.94 * S;
    const shaftDVal = 0.94 * S;
    const shaftBotYVal = plinthHVal + collarHVal - 0.04 * S;
    const capBotYVal = shaftBotYVal + shaftHVal - 0.04 * S;
    const capTopYVal = capBotYVal + capLowerHVal + capUpperHVal - 0.03 * S;
    const topMountYVal = crownStyle === 'brazier_crown'
        ? capTopYVal + 0.56 * S
        : (crownStyle === 'horn_crest' ? capTopYVal + 0.72 * S : capTopYVal + 0.14 * S);

    const L = strictLayout({
        S,
        plinthW: 1.84 * S, plinthH: plinthHVal, plinthD: 1.84 * S,
        collarW: 1.38 * S, collarH: collarHVal, collarD: 1.38 * S,
        shaftW: shaftWVal, shaftH: shaftHVal, shaftD: shaftDVal,
        shaftTaper: shaftTaperVal,
        shaftBotY: shaftBotYVal,
        capLowerW: 1.24 * S, capLowerH: capLowerHVal, capLowerD: 1.24 * S,
        capUpperW: 1.48 * S, capUpperH: capUpperHVal, capUpperD: 1.48 * S,
        capBotY: capBotYVal,
        capTopY: capTopYVal,
        topMountY: topMountYVal,
        rShield: 0.44 * S,
        rBowl: 0.46 * S,
        rRivet: 0.026 * S,
        rLantern: 0.13 * S,
        shaftHalfWAtMid: (shaftWVal * 0.5) * (1 - (1 - shaftTaperVal) * 0.55)
    });

    const evalShaftHalf = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.shaftBotY) / L.shaftH));
        return (L.shaftW * 0.5) * (1 - (1 - L.shaftTaper) * u);
    };
    const shaftSlope = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);

    const matStone = makeMat('mat_viking_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_viking_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_viking_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.85, metalness: 0.02
    });
    const matIron = makeMat('mat_viking_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_viking_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matShield = makeMat('mat_viking_shield', 'cloth_accent', {
        color: pal.shield, roughness: 0.56, metalness: 0.04, microKind: 'wood'
    });
    const matGlow = makeMat('mat_viking_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fjord_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_viking_stone) matByName.mat_viking_stone.color.set(p.stone);
        if (matByName.mat_viking_timber) matByName.mat_viking_timber.color.set(p.timber);
        if (matByName.mat_viking_brass) matByName.mat_viking_brass.color.set(p.brass);
        if (matByName.mat_viking_iron) matByName.mat_viking_iron.color.set(p.iron);
        if (matByName.mat_viking_shield) matByName.mat_viking_shield.color.set(p.shield);
        if (matByName.mat_viking_moss) matByName.mat_viking_moss.color.set(p.moss);
        if (matByName.mat_viking_glow) {
            matByName.mat_viking_glow.color.set(g);
            setDayEmissive(matByName.mat_viking_glow, g, 0.28);
            setNightEmissive(matByName.mat_viking_glow, g, 1.55);
        }
        if (matByName.mat_viking_rune_decal) {
            setDayEmissive(matByName.mat_viking_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_viking_rune_decal, g, 1.35);
        }
    });

    // --- 1. Stepped Stone Plinth, Pedestal Collar & Corner Anchor Stones ---
    const plinth = markNamedPart(makeMesh('pillar_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4)), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const collar = markNamedPart(makeMesh('pillar_pedestal_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.06 * S, 2, 2.45, 0.92)), matStone));
    collar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.02 * S, 0);
    animGroup.add(collar);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.26 * S, 0.30 * S, 0.04 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const q = makeMesh(`base_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStone);
            q.position.set(sx * (L.collarW * 0.45), L.plinthH + 0.11 * S, sz * (L.collarD * 0.45));
            q.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.04);
            animGroup.add(q);
        }
    }
    quoinGeo.dispose();

    const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.15 });
    for (const [mi, mx, mz, ry] of [
        [1, -0.62 * S, 0.58 * S, 0.4],
        [2, 0.60 * S, -0.56 * S, -0.7],
        [3, -0.58 * S, -0.60 * S, 1.2]
    ]) {
        const m = makeMesh(`plinth_moss_${mi}`, mossGeo, matMoss);
        m.position.set(mx, L.plinthH + 0.04 * S, mz);
        m.rotation.y = ry;
        animGroup.add(m);
    }
    mossGeo.dispose();

    // --- 2. Tapered Main Stone Shaft, Timber Corner Ribs & Forged Iron Bands ---
    const shaft = markNamedPart(makeMesh('pillar_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.11 * S, 2, 2.35, L.shaftTaper)), matStone));
    shaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.shaftH + 0.04 * S, 0.16 * S, 0.03 * S, 2, 2.5, 0.94));
    const ribMidOffset = (L.shaftW * 0.45) * (1 - (1 - L.shaftTaper) * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`timber_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matTimber);
            rib.position.set(sx * ribMidOffset, L.shaftBotY + L.shaftH * 0.5, sz * ribMidOffset);
            rib.rotation.set(sz * shaftSlope * 0.72, 0, -sx * shaftSlope * 0.72);
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    const rivetGeo = makeSmoothBlob(L.rRivet, { wSeg: 6, hSeg: 6, amp: 0.04, scaleX: 1, scaleY: 1, scaleZ: 0.72 });
    const bandFracs = [0.14, 0.50, 0.86];
    for (let bi = 0; bi < bandFracs.length; bi++) {
        const by = L.shaftBotY + L.shaftH * bandFracs[bi];
        const bHalf = evalShaftHalf(by);
        const bw = bHalf * 2 + 0.07 * S;
        const band = markNamedPart(makeMesh(`iron_band_${bi + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.13 * S, bw, 0.025 * S, 2, 2.5)), matIron));
        band.position.set(0, by, 0);
        animGroup.add(band);

        const rFaceOff = bw * 0.5 + 0.004 * S;
        for (const offset of [-bw * 0.28, bw * 0.28]) {
            for (const [fTag, rx, rz, ry] of [
                ['f', offset, rFaceOff, 0],
                ['b', offset, -rFaceOff, Math.PI],
                ['l', rFaceOff, offset, Math.PI * 0.5],
                ['r', -rFaceOff, offset, -Math.PI * 0.5]
            ]) {
                const rv = makeMesh(`band_${bi + 1}_rivet_${fTag}_${offset > 0 ? 'a' : 'b'}`, rivetGeo, matBrass, false);
                rv.position.set(rx, by, rz);
                rv.rotation.y = ry;
                animGroup.add(rv);
            }
        }
    }
    rivetGeo.dispose();

    // --- 3. Front & Back Recessed Runic Plaques + Side Carved Timber Knot Panels ---
    const plaqueY = L.shaftBotY + L.shaftH * 0.32;
    const plaqueH = Math.min(L.shaftH * 0.30, 0.92 * S);
    const plaqueW = 0.52 * S;
    const plaqueD = 0.14 * S;
    const plaqueBotWallZ = evalShaftHalf(plaqueY - plaqueH * 0.5);
    const plaqueCenterZ = plaqueBotWallZ + 0.032 * S;

    const runePlaqueF = markNamedPart(makeMesh('rune_plaque_front', makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.055 * S, 0.055 * S, 0.015 * S, { face: '+z' }), matStone));
    runePlaqueF.position.set(0, plaqueY, plaqueCenterZ);
    runePlaqueF.rotation.x = -shaftSlope;
    animGroup.add(runePlaqueF);

    const runePlaqueB = markNamedPart(makeMesh('rune_plaque_back', makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.055 * S, 0.055 * S, 0.015 * S, { face: '-z' }), matStone));
    runePlaqueB.position.set(0, plaqueY, -plaqueCenterZ);
    runePlaqueB.rotation.x = shaftSlope;
    animGroup.add(runePlaqueB);

    const runeDecalMat = makeCanvasDecal('mat_viking_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#2A3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 18;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        // Vertical Norse bind-rune staff + elder futhark branches
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.72, h * 0.36);
        ctx2d.lineTo(w * 0.5, h * 0.48);
        ctx2d.moveTo(w * 0.5, h * 0.36);
        ctx2d.lineTo(w * 0.28, h * 0.24);
        ctx2d.moveTo(w * 0.28, h * 0.56);
        ctx2d.lineTo(w * 0.72, h * 0.72);
        ctx2d.moveTo(w * 0.72, h * 0.56);
        ctx2d.lineTo(w * 0.28, h * 0.72);
        ctx2d.stroke();
        // Corner knot diamonds
        ctx2d.fillStyle = pal.brass;
        for (const [cx, cy] of [[70, 70], [w - 70, 70], [70, h - 70], [w - 70, h - 70]]) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy - 18);
            ctx2d.lineTo(cx + 18, cy);
            ctx2d.lineTo(cx, cy + 18);
            ctx2d.lineTo(cx - 18, cy);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, {
        width: 512, height: 512, roughness: 0.32, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    mountSurfaceDecal('rune_decal_front', runePlaqueF, runeDecalMat, [plaqueW * 0.74, plaqueH * 0.78], {
        face: '+z', insideRecess: true, recessDepth: 0.055 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('rune_decal_back', runePlaqueB, runeDecalMat, [plaqueW * 0.74, plaqueH * 0.78], {
        face: '-z', insideRecess: true, recessDepth: 0.055 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const sideY = L.shaftBotY + L.shaftH * 0.68;
    const sideH = Math.min(L.shaftH * 0.26, 0.78 * S);
    const sideWallX = evalShaftHalf(sideY - sideH * 0.5) + 0.025 * S;
    const sidePanelL = makeMesh('timber_knot_panel_l', makeRecessedPanel(0.11 * S, sideH, 0.46 * S, 0.05 * S, 0.04 * S, 0.012 * S, { face: '+x' }), matTimber);
    sidePanelL.position.set(sideWallX, sideY, 0);
    sidePanelL.rotation.z = shaftSlope;
    const sidePanelR = makeMesh('timber_knot_panel_r', makeRecessedPanel(0.11 * S, sideH, 0.46 * S, 0.05 * S, 0.04 * S, 0.012 * S, { face: '-x' }), matTimber);
    sidePanelR.position.set(-sideWallX, sideY, 0);
    sidePanelR.rotation.z = -shaftSlope;
    animGroup.add(sidePanelL, sidePanelR);

    // --- 4. Stepped Norse Capital & Carved Timber Corbel Brackets ---
    const capitalLower = markNamedPart(makeMesh('pillar_capital_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.capLowerW, L.capLowerH, L.capLowerD, 0.05 * S, 2, 2.45, 1.08)), matTimber));
    capitalLower.position.set(0, L.capBotY + L.capLowerH * 0.5, 0);
    animGroup.add(capitalLower);

    const capitalUpper = markNamedPart(makeMesh('pillar_capital_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.capUpperW, L.capUpperH, L.capUpperD, 0.055 * S, 2, 2.4)), matStone));
    capitalUpper.position.set(0, L.capBotY + L.capLowerH + L.capUpperH * 0.5 - 0.03 * S, 0);
    animGroup.add(capitalUpper);

    const corbelPts = [
        [0, -0.34 * S], [0.06 * S, -0.34 * S], [0.16 * S, -0.18 * S],
        [0.28 * S, -0.04 * S], [0.28 * S, 0.04 * S], [0, 0.04 * S]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.16 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.018 * S }));
    const corbelBaseX = evalShaftHalf(L.capBotY) - 0.03 * S;
    for (const [cTag, cx, cz, ry] of [
        ['l', corbelBaseX, 0, 0],
        ['r', -corbelBaseX, 0, Math.PI],
        ['f', 0, corbelBaseX, -Math.PI * 0.5],
        ['b', 0, -corbelBaseX, Math.PI * 0.5]
    ]) {
        const cb = makeMesh(`capital_corbel_${cTag}`, corbelGeo, matTimber);
        cb.position.set(cx, L.capBotY + 0.02 * S, cz);
        cb.rotation.y = ry;
        animGroup.add(cb);
    }
    corbelGeo.dispose();

    // --- 5. Crown Variants (brazier_crown | horn_crest | flat_capital) ---
    if (crownStyle === 'brazier_crown') {
        const bowlBaseY = L.capTopY + 0.14 * S;
        const bowlProfile = [
            [0, 0], [0.18 * S, 0.01 * S], [0.34 * S, 0.08 * S], [L.rBowl, 0.24 * S],
            [L.rBowl + 0.04 * S, 0.28 * S], [L.rBowl - 0.03 * S, 0.30 * S],
            [L.rBowl - 0.07 * S, 0.20 * S], [0.22 * S, 0.10 * S], [0, 0.09 * S]
        ];
        const brazierBowl = markNamedPart(makeMesh('crown_brazier_bowl', makeLatheProfile(bowlProfile, 16), matIron));
        brazierBowl.position.set(0, bowlBaseY, 0);
        animGroup.add(brazierBowl);

        for (let ci = 0; ci < 4; ci++) {
            const ang = Math.PI * 0.25 + ci * Math.PI * 0.5;
            makeStrutBetween(
                `brazier_claw_${ci + 1}`,
                [Math.cos(ang) * 0.44 * S, L.capTopY - 0.02 * S, Math.sin(ang) * 0.44 * S],
                [Math.cos(ang) * (L.rBowl - 0.04 * S), bowlBaseY + 0.24 * S, Math.sin(ang) * (L.rBowl - 0.04 * S)],
                [0.042 * S, 0.030 * S], matIron, { parent: animGroup, embed: 0.03 * S }
            );
        }

        const emberMound = makeMesh('crown_brazier_embers', makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.05, scaleY: 0.56, scaleZ: 1.05 }), matGlow, false);
        emberMound.position.set(0, bowlBaseY + 0.24 * S, 0);
        animGroup.add(emberMound);

        for (const [fi, fx, fz, fh, fr] of [
            [1, 0, 0, 0.34 * S, 0.14 * S],
            [2, 0.12 * S, 0.08 * S, 0.24 * S, 0.09 * S],
            [3, -0.11 * S, -0.07 * S, 0.22 * S, 0.085 * S]
        ]) {
            const flameGeo = makeFaceted(makeSmoothBlob(fr, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 0.9, scaleY: fh / fr, scaleZ: 0.9, seed: fi * 17 }));
            const flame = makeMesh(`crown_brazier_flame_${fi}`, flameGeo, matGlow, false);
            flame.position.set(fx, bowlBaseY + 0.32 * S + fh * 0.25, fz);
            animGroup.add(flame);
        }
    } else if (crownStyle === 'horn_crest') {
        const finialBase = markNamedPart(makeMesh('crest_finial_base', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.28 * S, 0.56 * S, 0.05 * S, 2, 2.4, 0.86)), matStone));
        finialBase.position.set(0, L.capTopY + 0.12 * S, 0);
        animGroup.add(finialBase);

        const crestGem = makeMesh('crest_rune_stone', makeFaceted(makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.65, scaleZ: 0.72 })), matGlow, false);
        crestGem.position.set(0, L.capTopY + 0.44 * S, 0);
        animGroup.add(crestGem);

        for (const sgn of [-1, 1]) {
            const hornPts = [
                [sgn * 0.22 * S, L.capTopY + 0.14 * S, 0],
                [sgn * 0.52 * S, L.capTopY + 0.22 * S, 0.04 * S],
                [sgn * 0.70 * S, L.capTopY + 0.48 * S, 0.08 * S],
                [sgn * 0.62 * S, L.capTopY + 0.76 * S, 0.04 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.11 * S, 0.095 * S, 0.065 * S, 0.022 * S], 14, 10, { capEnds: true });
            const horn = markNamedPart(makeMesh(`crest_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matTimber));
            animGroup.add(horn);

            const ringGeo = makeLatheProfile([
                [0, -0.04 * S], [0.118 * S, -0.04 * S], [0.126 * S, 0], [0.118 * S, 0.04 * S], [0, 0.04 * S]
            ], 12);
            const ring = makeMesh(`crest_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
            ring.position.set(sgn * 0.36 * S, L.capTopY + 0.17 * S, 0.02 * S);
            ring.rotation.z = sgn * -1.25;
            animGroup.add(ring);
        }
    } else {
        const capstone = markNamedPart(makeMesh('capital_capstone', bakeConvexEdgeHighlight(makeRoundedBox(L.capUpperW - 0.16 * S, 0.14 * S, L.capUpperD - 0.16 * S, 0.04 * S, 2, 2.4)), matStone));
        capstone.position.set(0, L.capTopY + 0.05 * S, 0);
        animGroup.add(capstone);

        const topInlay = makeMesh('capital_top_inlay', makeRoundedBox(0.74 * S, 0.04 * S, 0.74 * S, 0.015 * S, 1, 2.5), matBrass);
        topInlay.position.set(0, L.capTopY + 0.12 * S, 0);
        animGroup.add(topInlay);

        const studGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1, scaleY: 0.75, scaleZ: 1 });
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const st = makeMesh(`cap_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matIron);
                st.position.set(sx * 0.52 * S, L.capTopY + 0.13 * S, sz * 0.52 * S);
                animGroup.add(st);
            }
        }
        studGeo.dispose();
    }

    // --- 6. Hero Asymmetric Accents: Mounted Viking Round Shield (+Z/+X) & Hanging Lantern (-X) ---
    if (hasShieldAndLantern) {
        // Viking round shield mounted proudly on the front-upper shaft
        const shieldY = L.shaftBotY + L.shaftH * 0.68;
        const shieldZ = evalShaftHalf(shieldY) + 0.09 * S;

        makeStrutBetween('shield_mount_bracket', [0, shieldY, shieldZ - 0.14 * S], [0, shieldY, shieldZ + 0.02 * S], 0.045 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const shieldProfile = [
            [0, -0.04 * S], [L.rShield - 0.03 * S, -0.04 * S], [L.rShield, -0.01 * S],
            [L.rShield, 0.035 * S], [L.rShield - 0.04 * S, 0.048 * S], [0, 0.052 * S]
        ];
        const shieldDisk = markNamedPart(makeMesh('viking_shield_disk', makeLatheProfile(shieldProfile, 20), matShield));
        shieldDisk.position.set(0, shieldY, shieldZ);
        shieldDisk.rotation.x = Math.PI * 0.5 - shaftSlope;
        animGroup.add(shieldDisk);

        const bossProfile = [
            [0, 0], [0.13 * S, 0], [0.125 * S, 0.03 * S], [0.095 * S, 0.08 * S], [0.045 * S, 0.115 * S], [0, 0.125 * S]
        ];
        const shieldBoss = makeMesh('viking_shield_boss', makeLatheProfile(bossProfile, 14), matBrass);
        shieldBoss.position.set(0, shieldY + Math.sin(shaftSlope) * 0.045 * S, shieldZ + Math.cos(shaftSlope) * 0.045 * S);
        shieldBoss.rotation.x = Math.PI * 0.5 - shaftSlope;
        animGroup.add(shieldBoss);

        const shieldRim = makeMesh('viking_shield_rim', makeLatheProfile([
            [L.rShield - 0.042 * S, -0.044 * S], [L.rShield + 0.018 * S, -0.044 * S],
            [L.rShield + 0.024 * S, 0.005 * S], [L.rShield + 0.018 * S, 0.054 * S],
            [L.rShield - 0.042 * S, 0.054 * S], [L.rShield - 0.042 * S, -0.044 * S]
        ], 20), matIron);
        shieldRim.position.copy(shieldDisk.position);
        shieldRim.rotation.copy(shieldDisk.rotation);
        animGroup.add(shieldRim);

        const shieldDecalMat = makeCanvasDecal('mat_viking_shield_heraldry', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
            ctx2d.clearRect(0, 0, w, h);
            for (let q = 0; q < 8; q++) {
                ctx2d.beginPath();
                ctx2d.moveTo(cx, cy);
                ctx2d.arc(cx, cy, rad, q * Math.PI * 0.25, (q + 1) * Math.PI * 0.25);
                ctx2d.closePath();
                ctx2d.fillStyle = q % 2 === 0 ? pal.shield : '#EFE4CE';
                ctx2d.fill();
            }
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 18;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
            ctx2d.stroke();
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.50, metalness: 0.08 });

        mountSurfaceDecal('viking_shield_decal', shieldDisk, shieldDecalMat, [L.rShield * 1.72, L.rShield * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Forged iron hanging lantern on the right (-X) face, strictly inside plinth footprint
        const armY = L.shaftBotY + L.shaftH * 0.78;
        const armWallX = -evalShaftHalf(armY);
        const lanternX = Math.max(-(L.plinthW * 0.5 - L.rLantern - 0.06 * S), armWallX - 0.34 * S);
        makeStrutBetween('lantern_bracket_arm', [armWallX + 0.04 * S, armY, 0], [lanternX - 0.03 * S, armY, 0], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_bracket_brace', [armWallX + 0.04 * S, armY - 0.28 * S, 0], [lanternX + 0.08 * S, armY, 0], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_chain', [lanternX, armY, 0], [lanternX, armY - 0.18 * S, 0], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCenterY = armY - 0.34 * S;
        const lanCap = markNamedPart(makeMesh('lantern_cap', makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.92, 0.09 * S], [0.03 * S, 0.15 * S], [0, 0.16 * S]
        ], 6), matIron));
        lanCap.position.set(lanternX, lanCenterY + 0.11 * S, 0);
        const lanBase = makeMesh('lantern_base', makeLatheProfile([
            [0, -0.05 * S], [L.rLantern * 0.85, -0.04 * S], [L.rLantern * 1.08, 0.02 * S], [0, 0.02 * S]
        ], 6), matIron);
        lanBase.position.set(lanternX, lanCenterY - 0.12 * S, 0);
        const lanGlass = makeMesh('lantern_glow_core', makeLatheProfile([
            [0, -0.10 * S], [L.rLantern * 0.72, -0.10 * S], [L.rLantern * 0.82, 0.10 * S], [0, 0.10 * S]
        ], 6), matGlow, false);
        lanGlass.position.set(lanternX, lanCenterY, 0);
        animGroup.add(lanCap, lanBase, lanGlass);

        for (let ki = 0; ki < 4; ki++) {
            const ka = ki * Math.PI * 0.5 + Math.PI * 0.25;
            makeStrutBetween(
                `lantern_cage_${ki + 1}`,
                [lanternX + Math.cos(ka) * L.rLantern * 0.92, lanCenterY - 0.11 * S, Math.sin(ka) * L.rLantern * 0.92],
                [lanternX + Math.cos(ka) * L.rLantern * 0.96, lanCenterY + 0.11 * S, Math.sin(ka) * L.rLantern * 0.96],
                0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S }
            );
        }
    }

    // --- 7. Hardware Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.topMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.shaftHalfWAtMid + 0.04 * S, L.shaftBotY + L.shaftH * 0.55, 0], [0, Math.PI * 0.5, 0], { accepts: ['shield', 'prop_small'] });

    addAutoCollider([plinth, collar], { name: 'col_pillar_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, capitalLower, capitalUpper], { name: 'col_pillar_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}