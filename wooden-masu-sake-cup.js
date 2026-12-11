// Asset: wooden_masu_sake_cup | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Traditional Japanese hinoki wood masu sake cup with interlocking corner joints, yaki-in stamp, optional saucer/salt garnish & mokkiri glass.
export const meta = {
    id: 'wooden_masu_sake_cup',
    name: 'Wooden Masu Sake Cup',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink', 'japanese_tableware'],
    sceneTags: ['masu', 'sake', 'cup', 'hinoki', 'wood', 'japanese', 'drink', 'food', 'culinary', 'izakaya', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'hinoki_natural', options: ['hinoki_natural', 'aged_cedar', 'lacquer_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.45, max: 0.94, step: 0.05 },
        hasSaltAndSaucer: { type: 'boolean', group: 'structure', default: true },
        hasOverflowGlass: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hinoki Izakaya Masu',
            values: { woodFinish: 'hinoki_natural', accentColor: '', fillRatio: 0.78, hasSaltAndSaucer: true, hasOverflowGlass: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Tasting Cup',
            values: { woodFinish: 'hinoki_natural', accentColor: '', fillRatio: 0.48, hasSaltAndSaucer: false, hasOverflowGlass: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Mokkiri Feast Set',
            values: { woodFinish: 'aged_cedar', accentColor: '', fillRatio: 0.92, hasSaltAndSaucer: true, hasOverflowGlass: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Lantern-Lit Crimson Masu',
            values: { woodFinish: 'lacquer_crimson', accentColor: '#FF9E2C', fillRatio: 0.85, hasSaltAndSaucer: true, hasOverflowGlass: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Cedar Mokkiri Pour',
            values: { woodFinish: 'aged_cedar', accentColor: '#FFE082', fillRatio: 0.88, hasSaltAndSaucer: false, hasOverflowGlass: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ceramic_tokkuri_sake_flask', 'lacquered_sushi_geta_platter', 'japanese_ramen_bowl', 'paper_izakaya_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['hinoki_natural', 'aged_cedar', 'lacquer_crimson'], 'hinoki_natural');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.94, 0.78);
    const hasSaltAndSaucer = options.hasSaltAndSaucer !== undefined ? Boolean(options.hasSaltAndSaucer) : true;
    const hasOverflowGlass = Boolean(options.hasOverflowGlass);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ woodFinish, accentColor, fillRatio, hasSaltAndSaucer, hasOverflowGlass, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        hinoki_natural: {
            wood: '#E3C391', endGrain: '#C49A62', lacquer: '#2B1815',
            gold: '#D8A94A', sake: '#F5E7C4', sakeGlow: '#FFD580', stamp: '#6E361E'
        },
        aged_cedar: {
            wood: '#B37B48', endGrain: '#87562B', lacquer: '#1E1A18',
            gold: '#D4A24C', sake: '#F2DFA8', sakeGlow: '#FFBE55', stamp: '#4A2210'
        },
        lacquer_crimson: {
            wood: '#9E2424', endGrain: '#6B1414', lacquer: '#1B1414',
            gold: '#E5B84B', sake: '#FFF2CC', sakeGlow: '#FF9E2C', stamp: '#E5B84B'
        }
    };
    const pal = PALETTES[woodFinish] || PALETTES.hinoki_natural;
    const glowHex = resolveHex(accentColor, pal.sakeGlow);

    const saucerSeatH = 0.022 * S;
    const footH = 0.010 * S;
    const boxW = 0.256 * S;
    const boxH = 0.172 * S;
    const wallT = 0.025 * S;
    const cavityD = boxH - 0.026 * S;
    const baseY = hasSaltAndSaucer ? saucerSeatH - 0.004 * S : 0;

    const L = strictLayout({
        S,
        boxW,
        boxH,
        wallT,
        cavityD,
        bevel: 0.0045 * S,
        innerW: boxW - wallT * 2,
        footH,
        baseY,
        boxBotY: baseY + footH - 0.003 * S,
        cavityFloorY: baseY + footH - 0.003 * S + (boxH - cavityD),
        rimTopY: baseY + footH - 0.003 * S + boxH,
        rSaucer: 0.228 * S,
        saucerSeatH,
        saucerLipH: 0.038 * S,
        rGlassBot: (boxW - wallT * 2) * 0.31,
        rGlassTop: (boxW - wallT * 2) * 0.39,
        glassH: cavityD + 0.068 * S,
        rSalt: 0.024 * S,
        rPeg: 0.009 * S
    });

    const isLacquerWood = woodFinish === 'lacquer_crimson';
    const matWoodMain = makeMat('mat_masu_wood', 'wood_natural', {
        color: pal.wood,
        roughness: isLacquerWood ? 0.28 : 0.72,
        metalness: isLacquerWood ? 0.06 : 0.02,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matWoodEndGrain = makeMat('mat_masu_endgrain', 'wood_natural', {
        color: pal.endGrain,
        roughness: isLacquerWood ? 0.34 : 0.80,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matLacquer = makeMat('mat_masu_lacquer', 'secondary_trim', {
        color: pal.lacquer,
        roughness: 0.16,
        metalness: 0.08,
        clearcoat: 0.72,
        hdrClearcoat: 0.90,
        surfaceFinish: 'glossy'
    });
    const matGold = makeMat('mat_masu_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matSake = makeMat('mat_masu_sake', 'emissive_core', {
        color: pal.sake,
        roughness: 0.10,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.05 : 0.12,
        dayEmissive: pal.sakeGlow,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });
    const matSakura = makeMat('mat_masu_sakura', 'organic_skin', {
        color: '#FAD0DA',
        roughness: 0.44,
        metalness: 0.02
    });
    const matSalt = makeMat('mat_masu_salt', 'stone_mineral', {
        color: '#F7FAFC',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matFoliage = makeMat('mat_masu_foliage', 'cloth_accent', {
        color: '#3D7A47',
        roughness: 0.64,
        metalness: 0.02
    });
    const matGlass = makeMat('mat_masu_glass', 'glass_clear', {
        color: '#E6F7FF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matFrontStamp = makeCanvasDecal('mat_masu_yakiin_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = w * 0.10;
        const inner = w - pad * 2;
        ctx.strokeStyle = pal.stamp;
        ctx.lineWidth = w * 0.045;
        ctx.strokeRect(pad, pad, inner, inner);
        ctx.lineWidth = w * 0.018;
        ctx.strokeRect(pad + w * 0.05, pad + w * 0.05, inner - w * 0.10, inner - w * 0.10);

        ctx.fillStyle = pal.stamp;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.66);
        ctx.lineTo(w * 0.50, h * 0.30);
        ctx.lineTo(w * 0.76, h * 0.66);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.wood;
        ctx.beginPath();
        ctx.moveTo(w * 0.42, h * 0.42);
        ctx.lineTo(w * 0.50, h * 0.31);
        ctx.lineTo(w * 0.58, h * 0.42);
        ctx.lineTo(w * 0.53, h * 0.46);
        ctx.lineTo(w * 0.50, h * 0.42);
        ctx.lineTo(w * 0.47, h * 0.46);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.stamp;
        ctx.font = `bold ${Math.round(w * 0.14)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MASU', w * 0.50, h * 0.78, inner * 0.82);
    }, { size: 256, roughness: 0.78, metalness: 0.02, alphaTest: 0.25 });

    const matBackSeal = makeCanvasDecal('mat_masu_hanko_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.strokeStyle = '#B83227';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#B83227';
        ctx.font = `bold ${Math.round(w * 0.26)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('福', cx, cy + h * 0.02, w * 0.64);
    }, { size: 256, roughness: 0.74, metalness: 0.02, alphaTest: 0.25, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.hinoki_natural;
        const g = rHex(applied.accentColor, p.sakeGlow);
        const lacq = applied.woodFinish === 'lacquer_crimson';
        if (matByName.mat_masu_wood) {
            matByName.mat_masu_wood.color.set(p.wood);
            setBasePbr(matByName.mat_masu_wood, { roughness: lacq ? 0.28 : 0.72, metalness: lacq ? 0.06 : 0.02 });
        }
        if (matByName.mat_masu_endgrain) {
            matByName.mat_masu_endgrain.color.set(p.endGrain);
            setBasePbr(matByName.mat_masu_endgrain, { roughness: lacq ? 0.34 : 0.80, metalness: 0.02 });
        }
        if (matByName.mat_masu_lacquer) matByName.mat_masu_lacquer.color.set(p.lacquer);
        if (matByName.mat_masu_gold) matByName.mat_masu_gold.color.set(p.gold);
        if (matByName.mat_masu_sake) {
            matByName.mat_masu_sake.color.set(p.sake);
            setDayEmissive(matByName.mat_masu_sake, p.sakeGlow, 0.12);
            setNightEmissive(matByName.mat_masu_sake, g, 1.05);
        }
    });

    // 1. Primary Masu Hollow Box & Recessed Foot Plinth
    const footGeo = makeRoundedBox(L.boxW * 0.88, L.footH, L.boxW * 0.88, 0.003 * S, 2, 2.3);
    const footMesh = markNamedPart(makeMesh('masu_foot_plinth', footGeo, matWoodEndGrain));
    footMesh.position.set(0, L.baseY + L.footH * 0.5, 0);
    animGroup.add(footMesh);
    footGeo.dispose();

    const boxGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.boxW, L.boxH, L.boxW, L.wallT, L.cavityD, L.bevel, { upAxis: '+y' })
    );
    const boxMesh = markNamedPart(makeMesh('masu_box_body', boxGeo, matWoodMain));
    boxMesh.position.set(0, L.boxBotY + L.boxH * 0.5, 0);
    animGroup.add(boxMesh);
    boxGeo.dispose();

    // 2. Signature Interlocking Finger-Joint (Arare-Gumi) Corner Tenons (4 corners x 3 alternating teeth)
    const toothCount = 3;
    const toothSpan = (L.boxH - 0.024 * S) / toothCount;
    const toothH = toothSpan * 0.72;
    const halfBox = L.boxW * 0.5;
    const cornerCoords = [
        [1, 1], [-1, 1], [-1, -1], [1, -1]
    ];
    for (let ci = 0; ci < cornerCoords.length; ci++) {
        const [sx, sz] = cornerCoords[ci];
        for (let ti = 0; ti < toothCount; ti++) {
            const onZFace = (ti + ci) % 2 === 0;
            const ty = L.boxBotY + 0.012 * S + (ti + 0.5) * toothSpan;
            const tw = onZFace ? L.wallT * 1.04 : 0.009 * S;
            const td = onZFace ? 0.009 * S : L.wallT * 1.04;
            const tenonGeo = makeRoundedBox(tw, toothH, td, 0.002 * S, 1, 2.2);
            const tenon = makeMesh(`masu_joint_c${ci + 1}_t${ti + 1}`, tenonGeo, matWoodEndGrain);
            const tx = onZFace ? sx * (halfBox - L.wallT * 0.48) : sx * (halfBox + 0.002 * S);
            const tz = onZFace ? sz * (halfBox + 0.002 * S) : sz * (halfBox - L.wallT * 0.48);
            tenon.position.set(tx, ty, tz);
            animGroup.add(tenon);
            tenonGeo.dispose();
        }
    }

    // 3. Bottom Corner Brass Miter Pegs
    const pegGeo = new THREE.CylinderGeometry(L.rPeg * 0.85, L.rPeg, 0.007 * S, 8);
    for (let pi = 0; pi < 4; pi++) {
        const [sx, sz] = cornerCoords[pi];
        const peg = makeMesh(`masu_corner_peg_${pi + 1}`, pegGeo, matGold);
        peg.position.set(sx * (halfBox - L.wallT * 0.72), L.boxBotY + 0.002 * S, sz * (halfBox - L.wallT * 0.72));
        animGroup.add(peg);
    }
    pegGeo.dispose();

    // 4. Front Yaki-In Woodburn Crest & Back Craft Hanko Seal Decals
    mountSurfaceDecal('masu_front_yakiin', boxMesh, matFrontStamp, [L.boxW * 0.46, L.boxH * 0.62], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0]
    });
    mountSurfaceDecal('masu_back_hanko', boxMesh, matBackSeal, [L.boxW * 0.24, L.boxW * 0.24], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.055 * S, -0.025 * S]
    });

    // 5. Opaque Glossy Sake Volume, Meniscus, Surface Sheen Bubbles & Floating Sakura Petal
    const sakeFillH = Math.max(0.03 * S, L.cavityD * fillRatio);
    const sakeW = L.innerW - 0.008 * S;
    const sakeTopY = L.cavityFloorY + sakeFillH;

    const sakeGeo = makeRoundedBox(sakeW, sakeFillH, sakeW, 0.004 * S, 2, 2.4);
    const sakeMesh = markNamedPart(makeMesh('masu_sake_liquid', sakeGeo, matSake, false));
    sakeMesh.position.set(0, L.cavityFloorY + sakeFillH * 0.5, 0);
    animGroup.add(sakeMesh);
    sakeGeo.dispose();

    const meniscusGeo = makeRoundedBox(sakeW * 0.94, 0.006 * S, sakeW * 0.94, 0.003 * S, 2, 2.6);
    const meniscusMesh = makeMesh('masu_sake_meniscus', meniscusGeo, matSake, false);
    meniscusMesh.position.set(0, sakeTopY + 0.001 * S, 0);
    animGroup.add(meniscusMesh);
    meniscusGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const bubbleSpots = [
        [0.055, 0.052, 0.85],
        [-0.062, 0.044, 0.68],
        [0.048, -0.058, 0.72]
    ];
    for (let bi = 0; bi < bubbleSpots.length; bi++) {
        const [bx, bz, bs] = bubbleSpots[bi];
        const bub = makeMesh(`masu_sake_bubble_${bi + 1}`, bubbleGeo, matSake, false);
        bub.position.set(bx * S, sakeTopY + 0.003 * S, bz * S);
        bub.scale.set(bs, bs * 0.42, bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const petalPts = [
        [0, -0.022 * S], [0.015 * S, -0.010 * S], [0.018 * S, 0.012 * S],
        [0.006 * S, 0.024 * S], [0, 0.017 * S], [-0.006 * S, 0.024 * S],
        [-0.018 * S, 0.012 * S], [-0.015 * S, -0.010 * S]
    ];
    const petalGeo = makeBeveledExtrude(petalPts, 0.0028 * S, 0.0008 * S, { axis: 'y', cornerRadius: 0.003 * S });
    const petalMesh = markNamedPart(makeMesh('masu_sakura_petal', petalGeo, matSakura, false));
    const petalX = hasOverflowGlass ? 0.072 * S : -0.024 * S;
    const petalZ = hasOverflowGlass ? 0.072 * S : 0.026 * S;
    petalMesh.position.set(petalX, sakeTopY + 0.004 * S, petalZ);
    petalMesh.rotation.set((rand() - 0.5) * 0.06, 0.65 + (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.06);
    animGroup.add(petalMesh);
    petalGeo.dispose();

    // 6. Optional Structure: Lacquered Saucer, Coarse Sea Salt Corner Mound & Cedar Garnish Sprig
    if (hasSaltAndSaucer) {
        const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rSaucer * 0.78, 0],
            [L.rSaucer * 0.88, 0.010 * S],
            [L.rSaucer, L.saucerLipH],
            [L.rSaucer * 0.94, L.saucerLipH],
            [L.rSaucer * 0.86, L.saucerSeatH],
            [0, L.saucerSeatH]
        ], 20));
        const saucerMesh = markNamedPart(makeMesh('masu_lacquer_saucer', saucerGeo, matLacquer));
        animGroup.add(saucerMesh);
        saucerGeo.dispose();

        const rimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rSaucer * 0.935, L.saucerLipH - 0.004 * S],
            [L.rSaucer * 1.006, L.saucerLipH - 0.004 * S],
            [L.rSaucer * 1.006, L.saucerLipH + 0.003 * S],
            [L.rSaucer * 0.935, L.saucerLipH + 0.003 * S]
        ], 20));
        animGroup.add(makeMesh('masu_saucer_gold_rim', rimRingGeo, matGold));
        rimRingGeo.dispose();

        // Corner sea salt pinch on front-right rim (+X, +Z)
        const saltGroup = makeGroup('masu_salt_pinch');
        const saltX = halfBox - L.wallT * 0.52;
        const saltZ = halfBox - L.wallT * 0.52;
        saltGroup.position.set(saltX, L.rimTopY - 0.003 * S, saltZ);
        animGroup.add(saltGroup);

        const saltGeo = makeSmoothBlob(L.rSalt, {
            wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleX: 1.05, scaleY: 0.68, scaleZ: 1.05, seed: 17
        });
        const saltMound = markNamedPart(makeMesh('masu_salt_mound', saltGeo, matSalt));
        saltMound.position.set(0, L.rSalt * 0.42, 0);
        saltGroup.add(saltMound);
        saltGeo.dispose();

        const crystalOffsets = [
            [0.011, 0.010, -0.006, 0.0065],
            [-0.010, 0.012, 0.008, 0.0058],
            [0.002, 0.020, 0.002, 0.0052]
        ];
        for (let ki = 0; ki < crystalOffsets.length; ki++) {
            const [cx, cy, cz, cr] = crystalOffsets[ki];
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(cr * S, 0)));
            const crystal = makeMesh(`masu_salt_crystal_${ki + 1}`, cGeo, matSalt);
            crystal.position.set(cx * S, cy * S, cz * S);
            crystal.rotation.set(rand() * 2, rand() * 2, rand() * 2);
            saltGroup.add(crystal);
            cGeo.dispose();
        }

        // Cedar / bamboo garnish sprig resting on the saucer shelf beside the masu (-X side)
        const sprigGroup = makeGroup('masu_garnish_sprig');
        sprigGroup.position.set(-(halfBox + 0.030 * S), L.saucerSeatH + 0.002 * S, 0.010 * S);
        sprigGroup.rotation.set(0, 0.18, 0);
        animGroup.add(sprigGroup);

        const stemGeo = makeTaperedTube([
            [0, 0.003 * S, -0.055 * S],
            [-0.006 * S, 0.007 * S, 0],
            [0.004 * S, 0.011 * S, 0.058 * S]
        ], [0.0038 * S, 0.0028 * S, 0.0018 * S], 8, 6);
        sprigGroup.add(makeMesh('masu_garnish_stem', stemGeo, matWoodEndGrain));
        stemGeo.dispose();

        const leafPts = [
            [0, 0], [0.011 * S, 0.016 * S], [0.008 * S, 0.040 * S],
            [0, 0.052 * S], [-0.008 * S, 0.040 * S], [-0.011 * S, 0.016 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.0028 * S, 0.0007 * S, { axis: 'y', cornerRadius: 0.002 * S });
        const leafConfigs = [
            [0, 0.006, -0.015, 0.14, 0.55, -0.10],
            [-0.004, 0.009, 0.012, 0.12, -0.45, 0.08],
            [0.002, 0.011, 0.036, 0.16, 0.15, -0.05]
        ];
        for (let li = 0; li < leafConfigs.length; li++) {
            const [lx, ly, lz, rx, ry, rz] = leafConfigs[li];
            const leaf = makeMesh(`masu_garnish_leaf_${li + 1}`, leafGeo, matFoliage);
            leaf.position.set(lx * S, ly * S, lz * S);
            leaf.rotation.set(rx + (rand() - 0.5) * 0.06, ry, rz);
            sprigGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    // 7. Optional Structure: Classic Mokkiri Overflowing Inner Glass Cup
    if (hasOverflowGlass) {
        const gBotY = L.cavityFloorY + 0.002 * S;
        const gTopY = gBotY + L.glassH;

        const glassGeo = makeLatheProfile([
            [0, gBotY],
            [L.rGlassBot, gBotY],
            [L.rGlassBot * 1.04, gBotY + L.glassH * 0.18],
            [L.rGlassTop, gTopY],
            [L.rGlassTop * 0.90, gTopY],
            [L.rGlassBot * 0.88, gBotY + 0.014 * S],
            [0, gBotY + 0.014 * S]
        ], 18);
        animGroup.add(markNamedPart(makeMesh('masu_mokkiri_glass', glassGeo, matGlass, false)));
        glassGeo.dispose();

        const innerSakeBotY = gBotY + 0.016 * S;
        const innerSakeTopY = gTopY - 0.004 * S;
        const innerSakeGeo = makeLatheProfile([
            [0, innerSakeBotY],
            [L.rGlassBot * 0.86, innerSakeBotY],
            [L.rGlassTop * 0.88, innerSakeTopY],
            [L.rGlassTop * 0.55, innerSakeTopY + 0.007 * S],
            [0, innerSakeTopY + 0.009 * S]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('masu_mokkiri_sake', innerSakeGeo, matSake, false)));
        innerSakeGeo.dispose();

        const gRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rGlassTop * 0.91, gTopY - 0.005 * S],
            [L.rGlassTop * 1.02, gTopY - 0.005 * S],
            [L.rGlassTop * 1.02, gTopY + 0.003 * S],
            [L.rGlassTop * 0.91, gTopY + 0.003 * S]
        ], 18));
        animGroup.add(makeMesh('masu_mokkiri_gold_rim', gRimGeo, matGold));
        gRimGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.boxBotY + L.boxH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_masu_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}