// Asset: oversized_skeleton_key | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi gothic skeleton key pickup with trefoil bow, hollowed ward bit, arcane core, and optional skull crest + skinned wax-seal tag.
// Rig: handheld_showcase (core_pivot energy core + optional tassel_pivot skinned chain + pickup_center socket).

export const meta = {
    id: 'oversized_skeleton_key',
    name: 'Oversized Skeleton Key',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'quest_key', 'unlock_mechanism'],
    sceneTags: ['key', 'skeleton_key', 'loot', 'pickup', 'dungeon', 'gothic', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'antique_brass', options: ['antique_brass', 'gothic_iron', 'royal_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasSkullCrest: { type: 'boolean', group: 'structure', default: true },
        hasRunicBit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Vault Key', values: { finish: 'antique_brass', accentColor: '', shaftLength: 1.0, hasSkullCrest: true, hasRunicBit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Plain Crypt Key', values: { finish: 'gothic_iron', accentColor: '', shaftLength: 0.80, hasSkullCrest: false, hasRunicBit: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Sovereign Grand Key', values: { finish: 'royal_gold', accentColor: '', shaftLength: 1.25, hasSkullCrest: true, hasRunicBit: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Spectral Night Key', values: { finish: 'gothic_iron', accentColor: '#00E5FF', shaftLength: 1.05, hasSkullCrest: true, hasRunicBit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ruby Ward Masterkey', values: { finish: 'royal_gold', accentColor: '#FF3B6B', shaftLength: 0.90, hasSkullCrest: false, hasRunicBit: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'iron_padlock_relic', 'dungeon_gate_lock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeBonePivot, makeSkinnedTube,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['antique_brass', 'gothic_iron', 'royal_gold'], 'antique_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.80, 1.25, 1.0);
    const hasSkullCrest = options.hasSkullCrest !== undefined ? Boolean(options.hasSkullCrest) : true;
    const hasRunicBit = options.hasRunicBit !== undefined ? Boolean(options.hasRunicBit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, hasSkullCrest, hasRunicBit, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: finish === 'royal_gold' ? 'legendary' : finish === 'antique_brass' ? 'epic' : 'rare'
    });

    const PALETTES = {
        antique_brass: { metal: '#C99642', trim: '#7A5428', grip: '#5A3624', bone: '#EFE5D1', wax: '#9E2A3B', gem: '#00E5FF' },
        gothic_iron: { metal: '#4D5663', trim: '#98A4B3', grip: '#3D2B24', bone: '#E4DFD3', wax: '#7A2E6A', gem: '#A371F7' },
        royal_gold: { metal: '#E0B24C', trim: '#B8762E', grip: '#6E2634', bone: '#F7EFE0', wax: '#B8293D', gem: '#FF3B6B' }
    };
    const pal = PALETTES[finish] || PALETTES.antique_brass;
    const gemHex = resolveHex(accentColor, pal.gem);

    const tipH = 0.055 * S;
    const shaftH = 0.275 * S * shaftLength;
    const shaftTopY = tipH + shaftH;
    const bridgeH = 0.054 * S;
    const rBow = 0.092 * S;
    const bowCenterY = shaftTopY + bridgeH + rBow * 0.86;
    const bitBotY = tipH + 0.014 * S;
    const bitH = 0.104 * S;
    const bitTopY = bitBotY + bitH;
    const gripBotY = bitTopY + 0.024 * S;
    const gripTopY = shaftTopY - 0.024 * S;

    const L = strictLayout({
        S,
        tipH,
        shaftH,
        shaftTopY,
        bridgeW: 0.118 * S,
        bridgeH,
        bridgeD: 0.036 * S,
        rTipBase: 0.024 * S,
        rShaftBot: 0.019 * S,
        rShaftMid: 0.023 * S,
        rShaftTop: 0.021 * S,
        bitBotY,
        bitH,
        bitTopY,
        bitW: 0.112 * S,
        bitThick: 0.018 * S,
        gripBotY,
        gripTopY,
        rBow,
        rBowTube: 0.0145 * S,
        bowCenterY,
        rBezel: 0.044 * S,
        rGem: 0.031 * S,
        rSkull: 0.033 * S,
        totalH: bowCenterY + rBow * 1.38,
        hasSkullCrest,
        hasRunicBit
    });

    const matMetal = makeMat('mat_key_metal', 'primary_surface', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_key_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matGrip = makeMat('mat_key_grip', 'cloth_accent', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matBone = makeMat('mat_key_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matWax = makeMat('mat_key_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matGem = makeMat('mat_key_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_key_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx.fillStyle = '#2B231D';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#F7DF94';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.52);
        ctx.lineTo(cx, cy + rad * 0.52);
        ctx.moveTo(cx - rad * 0.36, cy);
        ctx.lineTo(cx + rad * 0.36, cy);
        ctx.stroke();
        ctx.fillStyle = '#F7DF94';
        ctx.beginPath();
        ctx.arc(cx, cy - rad * 0.32, rad * 0.15, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.25 });

    const matSealDecal = makeCanvasDecal('mat_key_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#7E1E2E';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5DCA0';
        ctx.font = `bold ${Math.round(w * 0.32)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IX', cx, cy + h * 0.02, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.56, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.antique_brass;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_key_metal) matByName.mat_key_metal.color.set(p.metal);
        if (matByName.mat_key_trim) matByName.mat_key_trim.color.set(p.trim);
        if (matByName.mat_key_grip) matByName.mat_key_grip.color.set(p.grip);
        if (matByName.mat_key_bone) matByName.mat_key_bone.color.set(p.bone);
        if (matByName.mat_key_wax) matByName.mat_key_wax.color.set(p.wax);
        if (matByName.mat_key_gem) {
            matByName.mat_key_gem.color.set(g);
            setDayEmissive(matByName.mat_key_gem, g, 0.35);
            setNightEmissive(matByName.mat_key_gem, g, 1.45);
        }
    });

    // 1. Primary Turned Tip Finial & Main Shaft
    const tipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTipBase, 0],
        [L.rTipBase * 1.18, L.tipH * 0.22],
        [L.rTipBase * 1.42, L.tipH * 0.52],
        [L.rTipBase * 0.92, L.tipH * 0.85],
        [L.rShaftBot * 1.05, L.tipH],
        [0, L.tipH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_tip_finial', tipGeo, matTrim)));
    tipGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.tipH - 0.012 * S],
        [L.rShaftBot, L.tipH - 0.012 * S],
        [L.rShaftBot * 1.06, L.bitTopY],
        [L.rShaftMid, (L.gripBotY + L.gripTopY) * 0.5],
        [L.rShaftTop, L.shaftTopY + 0.014 * S],
        [0, L.shaftTopY + 0.014 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('key_main_shaft', shaftGeo, matMetal)));
    shaftGeo.dispose();

    // 2. Sculpted Collars & Spiral Leather Grip
    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bitTopY + 0.002 * S],
        [L.rShaftMid * 1.38, L.bitTopY + 0.006 * S],
        [L.rShaftMid * 1.50, L.bitTopY + 0.014 * S],
        [L.rShaftMid * 1.32, L.bitTopY + 0.024 * S],
        [0, L.bitTopY + 0.026 * S]
    ], 16));
    animGroup.add(makeMesh('key_lower_collar', lowerCollarGeo, matTrim));
    lowerCollarGeo.dispose();

    const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.shaftTopY - 0.024 * S],
        [L.rShaftTop * 1.45, L.shaftTopY - 0.018 * S],
        [L.rShaftTop * 1.68, L.shaftTopY - 0.006 * S],
        [L.rShaftTop * 1.52, L.shaftTopY + 0.008 * S],
        [0, L.shaftTopY + 0.010 * S]
    ], 16));
    animGroup.add(makeMesh('key_upper_collar', upperCollarGeo, matTrim));
    upperCollarGeo.dispose();

    if (L.gripTopY > L.gripBotY + 0.025 * S) {
        const gripGeo = wrapRibbonOnSurface(() => L.rShaftMid, L.gripBotY, L.gripTopY, {
            turns: 4.5, samples: 44, thickness: 0.0045 * S, width: 0.014 * S, embed: 0.002 * S, profile: 'strap'
        });
        animGroup.add(markNamedPart(makeMesh('key_grip_wrap', gripGeo, matGrip)));
        gripGeo.dispose();
    }

    // 3. Key Bit Blade with Gothic Ward Cutout & Stepped Teeth
    const bitX0 = L.rShaftBot * 0.35;
    const bitX1 = L.rShaftBot + L.bitW;
    const bitOutline = [
        [bitX0, L.bitBotY],
        [bitX1, L.bitBotY],
        [bitX1, L.bitBotY + L.bitH * 0.28],
        [bitX1 - 0.020 * S, L.bitBotY + L.bitH * 0.32],
        [bitX1 - 0.020 * S, L.bitBotY + L.bitH * 0.68],
        [bitX1, L.bitBotY + L.bitH * 0.72],
        [bitX1, L.bitTopY],
        [bitX0, L.bitTopY]
    ];
    const wardHole = [
        [bitX0 + 0.028 * S, L.bitBotY + L.bitH * 0.24],
        [bitX1 - 0.036 * S, L.bitBotY + L.bitH * 0.24],
        [bitX1 - 0.036 * S, L.bitBotY + L.bitH * 0.76],
        [bitX0 + 0.028 * S, L.bitBotY + L.bitH * 0.76]
    ];
    const bitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bitOutline, L.bitThick, 0.003 * S, {
        axis: 'z', cornerRadius: 0.003 * S, cornerSegments: 2, bevelSegments: 2, holes: [wardHole]
    }));
    animGroup.add(markNamedPart(makeMesh('key_bit_plate', bitGeo, matMetal)));
    bitGeo.dispose();

    const bitSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.bitH * 1.06, L.bitThick * 1.35, 0.004 * S, 2, 2.3));
    const bitSpine = makeMesh('key_bit_spine', bitSpineGeo, matTrim);
    bitSpine.position.set(L.rShaftBot + 0.004 * S, (L.bitBotY + L.bitTopY) * 0.5, 0);
    animGroup.add(bitSpine);
    bitSpineGeo.dispose();

    const toothSpecs = [
        ['key_bit_tooth_1', bitX1 - 0.010 * S, L.bitBotY - 0.010 * S, 0.026 * S, 0.026 * S],
        ['key_bit_tooth_2', bitX1 - 0.044 * S, L.bitBotY - 0.008 * S, 0.022 * S, 0.022 * S],
        ['key_bit_tooth_3', bitX1 + 0.004 * S, L.bitTopY - 0.014 * S, 0.024 * S, 0.026 * S]
    ];
    for (const [tName, tx, ty, tw, th] of toothSpecs) {
        const tGeo = bakeConvexEdgeHighlight(makeRoundedBox(tw, th, L.bitThick * 1.12, 0.003 * S, 2, 2.2));
        const tMesh = makeMesh(tName, tGeo, matTrim);
        tMesh.position.set(tx, ty, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // 4. Bow Bridge & Front/Back Foundry Crest Decals
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.008 * S, 2, 2.4));
    const bridgeMesh = markNamedPart(makeMesh('key_bow_bridge', bridgeGeo, matTrim));
    bridgeMesh.position.set(0, L.shaftTopY + L.bridgeH * 0.50, 0);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    mountSurfaceDecal('key_crest_decal_front', bridgeMesh, matCrestDecal, [0.042 * S, 0.042 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('key_crest_decal_back', bridgeMesh, matCrestDecal, [0.042 * S, 0.042 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Trefoil Gothic Bow Scrolls, Crossbar, Inner Stem & Top Eyelet
    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
        const scrollPts = [
            [sgn * L.bridgeW * 0.36, L.shaftTopY + L.bridgeH * 0.72, 0],
            [sgn * L.rBow * 0.96, L.bowCenterY - L.rBow * 0.56, 0],
            [sgn * L.rBow * 1.24, L.bowCenterY - L.rBow * 0.06, 0],
            [sgn * L.rBow * 1.04, L.bowCenterY + L.rBow * 0.48, 0],
            [sgn * L.rBow * 0.48, L.bowCenterY + L.rBow * 0.66, 0]
        ];
        const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(scrollPts, [L.rBowTube * 1.05, L.rBowTube, L.rBowTube * 1.15, L.rBowTube, L.rBowTube * 0.95], 18, 8, {
            profile: 'round', capEnds: true
        }));
        animGroup.add(markNamedPart(makeMesh(`key_bow_scroll_${sideTag}`, scrollGeo, matMetal)));
        scrollGeo.dispose();
    }

    const crownPts = [
        [-L.rBow * 0.64, L.bowCenterY + L.rBow * 0.44, 0],
        [-L.rBow * 0.58, L.bowCenterY + L.rBow * 0.92, 0],
        [0, L.bowCenterY + L.rBow * 1.14, 0],
        [L.rBow * 0.58, L.bowCenterY + L.rBow * 0.92, 0],
        [L.rBow * 0.64, L.bowCenterY + L.rBow * 0.44, 0]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeTaperedTube(crownPts, [L.rBowTube * 0.95, L.rBowTube * 1.05, L.rBowTube * 1.18, L.rBowTube * 1.05, L.rBowTube * 0.95], 18, 8, {
        profile: 'round', capEnds: true
    }));
    animGroup.add(markNamedPart(makeMesh('key_bow_crown_arch', crownGeo, matMetal)));
    crownGeo.dispose();

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBow * 2.18, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.3));
    const barMesh = makeMesh('key_bow_inner_bar', barGeo, matTrim);
    barMesh.position.set(0, L.bowCenterY, 0);
    animGroup.add(barMesh);
    barGeo.dispose();

    const stemH = L.bowCenterY + L.rBow * 1.08 - (L.shaftTopY + L.bridgeH * 0.65);
    const stemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, stemH, 0.022 * S, 0.005 * S, 2, 2.3));
    const stemMesh = makeMesh('key_bow_inner_stem', stemGeo, matTrim);
    stemMesh.position.set(0, L.shaftTopY + L.bridgeH * 0.65 + stemH * 0.5, 0);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const eyeletPts = [];
    const eyeletY = L.bowCenterY + L.rBow * 1.25;
    const rEyelet = 0.022 * S;
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        eyeletPts.push([Math.cos(a) * rEyelet, eyeletY + Math.sin(a) * rEyelet, 0]);
    }
    const eyeletGeo = bakeConvexEdgeHighlight(makeTaperedTube(eyeletPts, 0.007 * S, 16, 6, { closed: true }));
    animGroup.add(makeMesh('key_bow_top_ring', eyeletGeo, matTrim));
    eyeletGeo.dispose();

    // 6. Central Octagonal Bezel & Articulated Energy Core Gem
    const bezelPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        bezelPts.push([Math.cos(a) * L.rBezel, Math.sin(a) * L.rBezel]);
    }
    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelPts, 0.028 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.003 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const bezelMesh = markNamedPart(makeMesh('key_bow_center_boss', bezelGeo, matTrim));
    bezelMesh.position.set(0, L.bowCenterY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bowCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.85 }
    });
    const rawGemGeo = new THREE.OctahedronGeometry(L.rGem, 0);
    rawGemGeo.scale(0.92, 1.14, 0.72);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGemGeo));
    corePivot.add(markNamedPart(makeMesh('key_core_gem', gemGeo, matGem, false)));
    gemGeo.dispose();

    // 7. Chunky Hardware Rivets (1.5x vinyl scale)
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [ri, rx, ry, rz] of [
        [1, -L.bridgeW * 0.42, L.shaftTopY + L.bridgeH * 0.50, L.bridgeD * 0.48],
        [2, L.bridgeW * 0.42, L.shaftTopY + L.bridgeH * 0.50, L.bridgeD * 0.48],
        [3, -L.bridgeW * 0.42, L.shaftTopY + L.bridgeH * 0.50, -L.bridgeD * 0.48],
        [4, L.bridgeW * 0.42, L.shaftTopY + L.bridgeH * 0.50, -L.bridgeD * 0.48]
    ]) {
        const riv = makeMesh(`key_bridge_rivet_${ri}`, rivetGeo, matMetal);
        riv.position.set(rx, ry, rz);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 8. Conditional Structure A: Ornate Skull Crest + Skinned Wax-Seal Key Tag
    if (hasSkullCrest) {
        const skullY = L.bowCenterY + L.rBow * 0.84;
        const craniumGeo = makeSmoothBlob(L.rSkull, { wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.02, scaleY: 0.96, scaleZ: 0.94, seed: 17 });
        const craniumMesh = markNamedPart(makeMesh('key_skull_cranium', craniumGeo, matBone));
        craniumMesh.position.set(0, skullY + L.rSkull * 0.25, 0);
        animGroup.add(craniumMesh);
        craniumGeo.dispose();

        const jawGeo = makeRoundedBox(L.rSkull * 1.18, L.rSkull * 0.68, L.rSkull * 1.02, 0.006 * S, 2, 2.3);
        const jawMesh = makeMesh('key_skull_jaw', jawGeo, matBone);
        jawMesh.position.set(0, skullY - L.rSkull * 0.44, 0.004 * S);
        animGroup.add(jawMesh);
        jawGeo.dispose();

        const skullEyeGeo = new THREE.SphereGeometry(L.rSkull * 0.26, 8, 6);
        for (const [eTag, ex] of [['l', -1], ['r', 1]]) {
            const eMesh = makeMesh(`key_skull_eye_${eTag}`, skullEyeGeo, matGem, false);
            eMesh.position.set(ex * L.rSkull * 0.36, skullY + L.rSkull * 0.14, L.rSkull * 0.78);
            animGroup.add(eMesh);
        }
        skullEyeGeo.dispose();

        const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, skullY + L.rSkull * 0.96],
            [L.rSkull * 0.76, skullY + L.rSkull * 0.96],
            [L.rSkull * 0.86, skullY + L.rSkull * 1.24],
            [0, skullY + L.rSkull * 1.24]
        ], 12));
        animGroup.add(makeMesh('key_skull_crown_band', crownBandGeo, matMetal));
        crownBandGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.007 * S, 0], [0.002 * S, 0.022 * S], [0, 0.024 * S]
        ], 8));
        for (const [si, sx, sz] of [[1, 0, L.rSkull * 0.62], [2, -L.rSkull * 0.56, 0], [3, L.rSkull * 0.56, 0]]) {
            const sp = makeMesh(`key_skull_crown_spike_${si}`, spikeGeo, matMetal);
            sp.position.set(sx, skullY + L.rSkull * 1.18, sz);
            animGroup.add(sp);
        }
        spikeGeo.dispose();

        // Hanging Skinned Tassel & Wax-Seal Tag on -X Bow Scroll (Asymmetric Balance)
        const tasselAnchorX = -L.rBow * 1.14;
        const tasselAnchorY = L.bowCenterY - L.rBow * 0.34;
        const ringPts = [];
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            ringPts.push([tasselAnchorX + Math.cos(a) * 0.015 * S, tasselAnchorY + Math.sin(a) * 0.015 * S, 0]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.004 * S, 12, 6, { closed: true });
        animGroup.add(makeMesh('key_tassel_ring', ringGeo, matTrim));
        ringGeo.dispose();

        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [tasselAnchorX, tasselAnchorY - 0.010 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-20, 20], z: [-25, 25] }
        });
        const tasselRig = makeSkinnedTube('key_tassel_cord', [
            [0, 0, 0],
            [-0.006 * S, -0.036 * S, 0.004 * S],
            [-0.010 * S, -0.072 * S, 0.006 * S],
            [-0.008 * S, -0.105 * S, 0.003 * S]
        ], [0.0065 * S, 0.0055 * S, 0.0055 * S, 0.006 * S], matGrip, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 12, radialSeg: 6, profile: 'strap'
        });

        const tagGeo = makeRoundedBox(0.044 * S, 0.052 * S, 0.012 * S, 0.004 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('key_hanging_tag', tagGeo, matWax));
        tagMesh.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1] - 0.020 * S, tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('key_tag_decal_front', tagMesh, matSealDecal, [0.036 * S, 0.036 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        mountSurfaceDecal('key_tag_decal_back', tagMesh, matSealDecal, [0.036 * S, 0.036 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 9. Conditional Structure B: Counter-Spur, Bow Filigree & Runic Bit Gems
    if (hasRunicBit) {
        const spurPts = [
            [-L.rShaftBot * 0.45, L.bitBotY + L.bitH * 0.25, 0],
            [-L.rShaftBot - 0.036 * S, L.bitBotY + L.bitH * 0.34, 0],
            [-L.rShaftBot - 0.046 * S, L.bitBotY + L.bitH * 0.62, 0],
            [-L.rShaftBot - 0.022 * S, L.bitBotY + L.bitH * 0.78, 0],
            [-L.rShaftBot * 0.45, L.bitBotY + L.bitH * 0.72, 0]
        ];
        const spurGeo = bakeConvexEdgeHighlight(makeTaperedTube(spurPts, [0.008 * S, 0.009 * S, 0.008 * S, 0.007 * S, 0.007 * S], 14, 6, { capEnds: true }));
        animGroup.add(markNamedPart(makeMesh('key_bit_counter_spur', spurGeo, matTrim)));
        spurGeo.dispose();

        for (const [fTag, sgn] of [['l', -1], ['r', 1]]) {
            const filPts = [
                [sgn * L.rBezel * 0.85, L.bowCenterY + 0.006 * S, 0],
                [sgn * L.rBow * 0.74, L.bowCenterY + L.rBow * 0.28, 0],
                [sgn * L.rBow * 0.98, L.bowCenterY + L.rBow * 0.06, 0],
                [sgn * L.rBow * 0.78, L.bowCenterY - L.rBow * 0.34, 0]
            ];
            const filGeo = bakeConvexEdgeHighlight(makeTaperedTube(filPts, 0.0065 * S, 14, 6, { capEnds: true }));
            animGroup.add(makeMesh(`key_bow_filigree_${fTag}`, filGeo, matTrim));
            filGeo.dispose();
        }

        const pipRaw = new THREE.OctahedronGeometry(0.011 * S, 0);
        pipRaw.scale(0.85, 1.10, 0.95);
        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(pipRaw));
        for (const [pi, px, py] of [
            [1, bitX1 - 0.012 * S, L.bitBotY + L.bitH * 0.14],
            [2, bitX1 - 0.012 * S, L.bitBotY + L.bitH * 0.86]
        ]) {
            const pip = makeMesh(`key_bit_rune_gem_${pi}`, pipGeo, matGem, false);
            pip.position.set(px, py, 0);
            animGroup.add(pip);
        }
        pipGeo.dispose();
    }

    // 10. Hardware Interface Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_skeleton_key_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}