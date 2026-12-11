// Asset: modular_wooden_cabin_floor | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m x 2.000m top-center (y = 0) modular timber cabin floor with staggered planks, subfloor joists, recessed hearth vent, optional folk rug & iron straps.

export const meta = {
    id: 'modular_wooden_cabin_floor',
    name: 'Modular Wooden Cabin Floor',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_floor'],
    sceneTags: ['cabin', 'wooden', 'floor', 'modular', 'timber', 'cozy', 'plank'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_pine', options: ['warm_pine', 'aged_cedar', 'nordic_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floorThickness: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.38, step: 0.04 },
        plankRows: { type: 'integer', group: 'proportion', default: 6, min: 5, max: 8, step: 1 },
        hasWovenRug: { type: 'boolean', group: 'structure', default: true },
        hasIronStraps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Warm Pine Cabin Floor',
            values: { colorway: 'warm_pine', accentColor: '', floorThickness: 0.28, plankRows: 6, hasWovenRug: true, hasIronStraps: true, nightMode: false }
        },
        compact_min: {
            label: 'Slim Bare Planks',
            values: { colorway: 'warm_pine', accentColor: '', floorThickness: 0.22, plankRows: 5, hasWovenRug: false, hasIronStraps: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Timber Loft Deck',
            values: { colorway: 'aged_cedar', accentColor: '', floorThickness: 0.38, plankRows: 8, hasWovenRug: true, hasIronStraps: true, nightMode: false }
        },
        night_or_state: {
            label: 'Hearthlight Cabin Floor',
            values: { colorway: 'aged_cedar', accentColor: '#FF9E2C', floorThickness: 0.30, plankRows: 6, hasWovenRug: true, hasIronStraps: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Nordic Birch Reinforced',
            values: { colorway: 'nordic_birch', accentColor: '#2F6FD6', floorThickness: 0.26, plankRows: 7, hasWovenRug: false, hasIronStraps: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_wooden_cabin_wall',
        'modular_wooden_cabin_doorway',
        'modular_wooden_cabin_roof',
        'modular_stone_fireplace_hearth'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_pine', 'aged_cedar', 'nordic_birch'], 'warm_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floorThickness = clamp(options.floorThickness, 0.22, 0.38, 0.28);
    const plankRows = clampInt(options.plankRows, 5, 8, 6);
    const hasWovenRug = options.hasWovenRug !== undefined ? Boolean(options.hasWovenRug) : true;
    const hasIronStraps = options.hasIronStraps !== undefined ? Boolean(options.hasIronStraps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, floorThickness, plankRows, hasWovenRug, hasIronStraps, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_pine: {
            plankA: '#A67446',
            plankB: '#936238',
            timberDark: '#5D3C22',
            iron: '#363D46',
            brass: '#D4A24C',
            rug: '#B8433E',
            rugTrim: '#E8D6B5',
            ember: '#FF9E2C'
        },
        aged_cedar: {
            plankA: '#7F5030',
            plankB: '#6E4326',
            timberDark: '#472B18',
            iron: '#2E343C',
            brass: '#C99642',
            rug: '#3B6E52',
            rugTrim: '#DFC9A6',
            ember: '#FF8C24'
        },
        nordic_birch: {
            plankA: '#C7A77F',
            plankB: '#B5946C',
            timberDark: '#73583B',
            iron: '#3E4650',
            brass: '#D6AE5A',
            rug: '#3A5F8A',
            rugTrim: '#F0E6D2',
            ember: '#FFAA3B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_pine;
    const accentHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        floorH: floorThickness,
        plankH: 0.056,
        subfloorH: 0.044,
        joistH: floorThickness - 0.096,
        joistW: 0.11,
        rimW: 0.095,
        plankRows,
        plankPitchZ: 2.0 / plankRows,
        plankGapX: 0.005,
        plankGapZ: 0.004,
        rPeg: 0.015,
        rBolt: 0.014,
        rugW: 1.16,
        rugD: 0.82,
        rugH: 0.016,
        ventW: 0.28,
        ventD: 0.22,
        ventH: 0.036,
        ventX: -0.62,
        ventZ: -0.58,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matPlankA = makeMat('mat_plank_a', 'wood_natural', {
        color: pal.plankA,
        roughness: 0.72,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [-L.floorH, 0]
    });
    const matPlankB = makeMat('mat_plank_b', 'wood_natural', {
        color: pal.plankB,
        roughness: 0.76,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [-L.floorH, 0]
    });
    const matTimberDark = makeMat('mat_timber_dark', 'wood_natural', {
        color: pal.timberDark,
        roughness: 0.82,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        aoYRange: [-L.floorH, 0]
    });
    const matIron = makeMat('mat_iron_hw', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matRug = makeMat('mat_rug_base', 'cloth_accent', {
        color: pal.rug,
        roughness: 0.90,
        metalness: 0.0,
        microTexture: true,
        microKind: 'woven_basket'
    });
    const matRugTrim = makeMat('mat_rug_trim', 'cloth_accent', {
        color: pal.rugTrim,
        roughness: 0.88,
        metalness: 0.0,
        microTexture: true,
        microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_ember_core', 'emissive_core', {
        color: accentHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const rugDecalMat = makeCanvasDecal('mat_rug_pattern_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.rugTrim;
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.strokeStyle = '#3C271A';
        ctx.lineWidth = 6;
        ctx.strokeRect(44, 44, w - 88, h - 88);

        ctx.fillStyle = pal.rugTrim;
        const cx = w * 0.5;
        const cy = h * 0.5;
        for (const dx of [-130, 0, 130]) {
            ctx.beginPath();
            ctx.moveTo(cx + dx, cy - 68);
            ctx.lineTo(cx + dx + 52, cy);
            ctx.lineTo(cx + dx, cy + 68);
            ctx.lineTo(cx + dx - 52, cy);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = pal.brass;
            ctx.beginPath();
            ctx.moveTo(cx + dx, cy - 30);
            ctx.lineTo(cx + dx + 22, cy);
            ctx.lineTo(cx + dx, cy + 30);
            ctx.lineTo(cx + dx - 22, cy);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = pal.rugTrim;
        }
    }, { width: 512, height: 384, roughness: 0.88, metalness: 0.0, alphaTest: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_pine;
        const glow = rHex(applied.accentColor, p.ember);
        if (matByName.mat_plank_a) matByName.mat_plank_a.color.set(p.plankA);
        if (matByName.mat_plank_b) matByName.mat_plank_b.color.set(p.plankB);
        if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.timberDark);
        if (matByName.mat_iron_hw) matByName.mat_iron_hw.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_rug_base) matByName.mat_rug_base.color.set(p.rug);
        if (matByName.mat_rug_trim) matByName.mat_rug_trim.color.set(p.rugTrim);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(glow);
            setDayEmissive(matByName.mat_ember_core, glow, 0.22);
            setNightEmissive(matByName.mat_ember_core, glow, 1.45);
        }
    });

    // 1. Primary: Staggered 2.000m x 2.000m Timber Plank Deck (top walkable surface at y = 0)
    const pegGeo = new THREE.CylinderGeometry(L.rPeg, L.rPeg * 1.06, 0.016, 8);
    for (let r = 0; r < L.plankRows; r++) {
        const isEdgeZ = r === 0 || r === L.plankRows - 1;
        const zMin = -L.tileD * 0.5 + r * L.plankPitchZ + (r === 0 ? 0 : L.plankGapZ * 0.5);
        const zMax = -L.tileD * 0.5 + (r + 1) * L.plankPitchZ - (r === L.plankRows - 1 ? 0 : L.plankGapZ * 0.5);
        const rowDepth = zMax - zMin;
        const rowCenterZ = (zMin + zMax) * 0.5;

        const baseSplit = ((r % 2 === 0 ? -0.34 : 0.30) + (rand() - 0.5) * 0.18);
        const splitX = clamp(baseSplit, -0.58, 0.58, 0.0);
        const leftW = (splitX - L.plankGapX * 0.5) - (-L.tileW * 0.5);
        const rightW = (L.tileW * 0.5) - (splitX + L.plankGapX * 0.5);

        const flatAxes = isEdgeZ ? ['x', 'z'] : ['x'];
        const reliefA = isEdgeZ ? 0.0 : -rand() * 0.0025;
        const reliefB = isEdgeZ ? 0.0 : -rand() * 0.0025;

        const leftGeo = makeRoundedBox(leftW, L.plankH, rowDepth, 0.007, { segments: 2, smoothness: L.smoothness, flatAxes });
        const leftMat = (r % 2 === 0) ? matPlankA : matPlankB;
        const leftPlank = markNamedPart(makeMesh(`floor_plank_r${r + 1}_l`, leftGeo, leftMat));
        leftPlank.position.set(-L.tileW * 0.5 + leftW * 0.5, -L.plankH * 0.5 + reliefA, rowCenterZ);
        animGroup.add(leftPlank);
        leftGeo.dispose();

        const rightGeo = makeRoundedBox(rightW, L.plankH, rowDepth, 0.007, { segments: 2, smoothness: L.smoothness, flatAxes });
        const rightMat = (r % 2 === 0) ? matPlankB : matPlankA;
        const rightPlank = markNamedPart(makeMesh(`floor_plank_r${r + 1}_r`, rightGeo, rightMat));
        rightPlank.position.set(L.tileW * 0.5 - rightW * 0.5, -L.plankH * 0.5 + reliefB, rowCenterZ);
        animGroup.add(rightPlank);
        rightGeo.dispose();

        // Wooden floor dowel pegs flanking butt-joint
        if (r < 4 || r === L.plankRows - 1) {
            const pegL = makeMesh(`plank_dowel_r${r + 1}_l`, pegGeo, matTimberDark);
            pegL.position.set(splitX - 0.055, -0.005 + reliefA, rowCenterZ - rowDepth * 0.18);
            const pegR = makeMesh(`plank_dowel_r${r + 1}_r`, pegGeo, matTimberDark);
            pegR.position.set(splitX + 0.055, -0.005 + reliefB, rowCenterZ + rowDepth * 0.18);
            animGroup.add(pegL, pegR);
        }
    }
    pegGeo.dispose();

    // 2. Secondary: Under-Deck Subfloor, Timber Joists, Rim Beams & Herringbone Cross-Bridging
    const subfloorGeo = makeRoundedBox(L.tileW - 0.012, L.subfloorH, L.tileD - 0.012, 0.006, { segments: 1, smoothness: 2.5 });
    const subfloor = markNamedPart(makeMesh('floor_subfloor_deck', subfloorGeo, matTimberDark));
    subfloor.position.set(0, -L.plankH - L.subfloorH * 0.5 + 0.004, 0);
    animGroup.add(subfloor);
    subfloorGeo.dispose();

    const joistY = -L.plankH - L.subfloorH - L.joistH * 0.5 + 0.008;
    const joistGeo = makeRoundedBox(L.tileW - 0.016, L.joistH, L.joistW, 0.010, { segments: 1, smoothness: 2.5 });
    for (const [ji, jz] of [[-0.64], [0.0], [0.64]].map((v, i) => [i + 1, v[0]])) {
        const joist = markNamedPart(makeMesh(`floor_joist_${ji}`, joistGeo, matTimberDark));
        joist.position.set(0, joistY, jz);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    const rimGeo = makeRoundedBox(L.tileW - 0.016, L.joistH * 0.92, L.rimW, 0.010, { segments: 1, smoothness: 2.5 });
    for (const [tag, rz] of [['front', 0.92], ['back', -0.92]]) {
        const rim = markNamedPart(makeMesh(`floor_rim_beam_${tag}`, rimGeo, matPlankB));
        rim.position.set(0, joistY + 0.004, rz);
        animGroup.add(rim);
    }
    rimGeo.dispose();

    const bridgeSpan = 0.64 - L.joistW;
    const bridgeGeo = makeRoundedBox(0.068, L.joistH * 0.72, bridgeSpan + 0.018, 0.008, { segments: 1, smoothness: 2.5 });
    const bridgeCoords = [[-0.52, -0.32], [0.52, -0.32], [-0.52, 0.32], [0.52, 0.32]];
    for (let i = 0; i < bridgeCoords.length; i++) {
        const br = makeMesh(`floor_cross_bridge_${i + 1}`, bridgeGeo, matTimberDark);
        br.position.set(bridgeCoords[i][0], joistY + 0.010, bridgeCoords[i][1]);
        animGroup.add(br);
    }
    bridgeGeo.dispose();

    const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.joistH * 0.80, 0.065, 0.008, { segments: 1, smoothness: 2.6 }));
    const hangerCoords = [[-0.68, 0.935], [0.68, 0.935], [-0.68, -0.935], [0.68, -0.935]];
    for (let i = 0; i < hangerCoords.length; i++) {
        const hanger = makeMesh(`joist_iron_hanger_${i + 1}`, hangerGeo, matIron);
        hanger.position.set(hangerCoords[i][0], joistY + 0.004, hangerCoords[i][1]);
        animGroup.add(hanger);
    }
    hangerGeo.dispose();

    // 3. Tertiary: Recessed Brass/Iron Hearth Floor Vent with Localized Night Ember Core
    const ventFrameGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.ventW, L.ventH, L.ventD, 0.028, 0.024, 0.005, { upAxis: '+y' })
    );
    const ventFrame = markNamedPart(makeMesh('hearth_floor_vent_frame', ventFrameGeo, matIron));
    ventFrame.position.set(L.ventX, -L.ventH * 0.5 + 0.004, L.ventZ);
    animGroup.add(ventFrame);
    ventFrameGeo.dispose();

    const emberCoreGeo = makeRoundedBox(L.ventW - 0.068, 0.010, L.ventD - 0.068, 0.003, 1, 2.5);
    const emberCore = markNamedPart(makeMesh('hearth_ember_core', emberCoreGeo, matEmber, false));
    emberCore.position.set(L.ventX, -0.015, L.ventZ);
    animGroup.add(emberCore);
    emberCoreGeo.dispose();

    const slatGeo = makeRoundedBox(L.ventW - 0.052, 0.008, 0.014, 0.002, 1, 2.5);
    for (let s = -1; s <= 1; s++) {
        const slat = makeMesh(`hearth_vent_slat_${s + 2}`, slatGeo, matBrass);
        slat.position.set(L.ventX, -0.002, L.ventZ + s * 0.044);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // 4. Optional Structure A: Hand-Woven Cabin Runner Rug + Canvas Folk Motif + Tassel Fringes
    if (hasWovenRug) {
        const rugGeo = makeRoundedBox(L.rugW, L.rugH, L.rugD, 0.007, { segments: 2, smoothness: 2.3 });
        const rugBase = markNamedPart(makeMesh('cabin_woven_rug', rugGeo, matRug));
        const rugYaw = (rand() - 0.5) * 0.05;
        rugBase.position.set(0.10, L.rugH * 0.5 - 0.003, 0.12);
        rugBase.rotation.y = rugYaw;
        animGroup.add(rugBase);
        rugGeo.dispose();

        mountSurfaceDecal('cabin_rug_motif_decal', rugBase, rugDecalMat, [L.rugW * 0.90, L.rugD * 0.88], {
            face: '+y',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const fringeGeo = makeRoundedBox(0.058, 0.009, 0.042, 0.003, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn < 0 ? 'l' : 'r';
            for (let fi = 0; fi < 4; fi++) {
                const fz = -L.rugD * 0.36 + fi * (L.rugD * 0.24);
                const fringe = makeMesh(`rug_fringe_${sideTag}_${fi + 1}`, fringeGeo, matRugTrim);
                fringe.position.set(sgn * (L.rugW * 0.5 + 0.022), -0.002, fz);
                rugBase.add(fringe);
            }
        }
        fringeGeo.dispose();
    }

    // 5. Optional Structure B: Forged Iron Corner Gusset Straps & Brass Carriage Bolts
    if (hasIronStraps) {
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.012, 0.064, 0.004, 1, 2.6));
        const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.12, 0.014, 8);
        const corners = [
            ['fl', -0.82, 0.84],
            ['fr', 0.82, 0.84],
            ['bl', -0.82, -0.84],
            ['br', 0.82, -0.84]
        ];
        for (let i = 0; i < corners.length; i++) {
            const [ctag, cx, cz] = corners[i];
            const strap = markNamedPart(makeMesh(`corner_iron_strap_${ctag}`, strapGeo, matIron));
            strap.position.set(cx, 0.002, cz);
            animGroup.add(strap);

            for (const [bi, bx] of [[1, -0.075], [2, 0.075]]) {
                const bolt = makeMesh(`strap_brass_bolt_${ctag}_${bi}`, boltGeo, matBrass);
                bolt.position.set(cx + bx, 0.007, cz);
                animGroup.add(bolt);
            }
        }
        strapGeo.dispose();
        boltGeo.dispose();
    }

    // 6. Standard Modular 2m Snap Sockets & Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_cabin_floor_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}