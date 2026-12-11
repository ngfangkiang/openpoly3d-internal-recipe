// Asset: box_of_coiled_springs | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'box_of_coiled_springs',
    name: 'Box of Coiled Springs',
    pack: 'warehouse_logistics',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['openable_container', 'surface_placement'],
    sceneTags: ['box', 'springs', 'industrial', 'warehouse', 'logistics', 'metal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_pine', options: ['industrial_pine', 'weathered_crate', 'hazard_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        springCount: { type: 'number', group: 'structure', default: 4.0, min: 2.0, max: 6.0, step: 1.0 },
        wireThickness: { type: 'number', group: 'proportion', default: 0.012, min: 0.008, max: 0.018, step: 0.002 },
        openAmount: { type: 'number', group: 'state', default: 0.6, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Pine Spring Box', values: { colorway: 'industrial_pine', accentColor: '', springCount: 4.0, wireThickness: 0.012, openAmount: 0.6, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Small Spring Box', values: { colorway: 'weathered_crate', accentColor: '', springCount: 2.0, wireThickness: 0.008, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Steel Springs', values: { colorway: 'hazard_steel', accentColor: '', springCount: 6.0, wireThickness: 0.018, openAmount: 1.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Hazard Crate', values: { colorway: 'hazard_steel', accentColor: '#FF3B6B', springCount: 4.0, wireThickness: 0.014, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Logistics Crate', values: { colorway: 'industrial_pine', accentColor: '#00E5FF', springCount: 5.0, wireThickness: 0.010, openAmount: 0.9, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'stylized_treasure_chest', 'golden_ui_trophy', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_pine', 'weathered_crate', 'hazard_steel'], 'industrial_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const springCount = clamp(options.springCount, 2.0, 6.0, 4.0);
    const wireThickness = clamp(options.wireThickness, 0.008, 0.018, 0.012);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, springCount, wireThickness, openAmount, nightMode, scale: S });

    const PALETTES = {
        industrial_pine: { box: '#9C6B3F', metal: '#B8C4D0', interior: '#5A3A22', glow: '#FF9E2C' },
        weathered_crate: { box: '#6E4726', metal: '#3A414A', interior: '#3A2211', glow: '#FF3B6B' },
        hazard_steel: { box: '#D4A24C', metal: '#323842', interior: '#1E222A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boxW: 0.64 * S,
        boxH: 0.38 * S,
        boxD: 0.46 * S,
        wallThick: 0.024 * S,
        hingeY: 0.36 * S,
        hingeZ: -0.22 * S,
        maxOpenRad: (Math.PI * 0.72)
    });

    const matBox = makeMat('mat_crate_box', 'wood_natural', { color: pal.box, roughness: 0.76, metalness: 0.04, microKind: 'wood' });
    const matInterior = makeMat('mat_crate_interior', 'wood_natural', { color: pal.interior, roughness: 0.84, metalness: 0.02 });
    const matSprings = makeMat('mat_crate_springs', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92 });
    const matCornerBraces = makeMat('mat_crate_iron', 'metal_hardware', { color: pal.metal, roughness: 0.32, metalness: 0.54 });
    const matGlow = makeMat('mat_crate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crate_box) matByName.mat_crate_box.color.set(p.box);
        if (matByName.mat_crate_interior) matByName.mat_crate_interior.color.set(p.interior);
        if (matByName.mat_crate_springs) matByName.mat_crate_springs.color.set(p.metal);
        if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.metal);
        if (matByName.mat_crate_glow) {
            matByName.mat_crate_glow.color.set(g);
            setDayEmissive(matByName.mat_crate_glow, g, 0.15);
            setNightEmissive(matByName.mat_crate_glow, g, 1.40);
        }
    });

    // 1. Kotak Utama (Crate Body)
    const baseCrate = markNamedPart(makeMesh('crate_body', makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallThick, L.boxH * 0.88, 0.008 * S, { upAxis: '+y' }), matBox));
    baseCrate.position.set(0, L.boxH * 0.5, 0);
    animGroup.add(baseCrate);

    // Kemasan dalaman kotak (Slightly embedded floor inside the tub)
    const innerFloor = makeMesh('crate_inner_floor', makeRoundedBox(L.boxW - L.wallThick * 2.1, 0.02 * S, L.boxD - L.wallThick * 2.1, 0.004 * S, 1, 2.5), matInterior);
    innerFloor.position.set(0, L.boxH * 0.12, 0);
    animGroup.add(innerFloor);

    // Pelindung Sudut Besi Industri (Industrial Iron Corner Plates)
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cornerPlate = makeMesh(`crate_corner_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.04 * S, L.boxH * 1.02, 0.04 * S, 0.006 * S, 1, 2.2), matCornerBraces);
            cornerPlate.position.set(sx * (L.boxW * 0.5 - 0.01 * S), L.boxH * 0.5, sz * (L.boxD * 0.5 - 0.01 * S));
            animGroup.add(cornerPlate);
        }
    }

    // 2. Mekanisme Engsel Penutup (Hinged Lid Pivot)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_hinge_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 110] }, defaultOpenRatio: openAmount
    }));

    // Putaran sudut berdasarkan openAmount
    const rotX = -openAmount * L.maxOpenRad;
    const lidOff = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [rotX, 0, 0] });

    // Papan Penutup Kotak (Hinged Lid Board)
    const lidPanel = markNamedPart(makeMesh('crate_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.01 * S, 0.032 * S, L.boxD + 0.01 * S, 0.008 * S, 2, 2.5)), matBox));
    // Offset relatif terhadap kedudukan pivot engsel belakang
    lidPanel.position.set(0, 0.016 * S, -L.hingeZ);
    lidOff.add(lidPanel);

    // Slat Kayu Pengukuh Penutup (Lid Reinforcement Slats)
    for (const sz of [-0.14, 0.14]) {
        const slat = makeMesh(`crate_lid_slat_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.boxW * 0.88, 0.016 * S, 0.06 * S, 0.004 * S, 1, 2.4), matBox);
        slat.position.set(0, 0.04 * S, -L.hingeZ + sz * S);
        lidOff.add(slat);
    }

    // 3. Spring Bergelung Parametrik (Coiled Springs)
    // Menghasilkan helix spring keluli yang kemas menggunakan makeTaperedTube secara berturut
    const numSprings = Math.floor(springCount);
    const startX = -L.boxW * 0.36;
    const endX = L.boxW * 0.36;
    const stepX = numSprings > 1 ? (endX - startX) / (numSprings - 1) : 0;

    for (let i = 0; i < numSprings; i++) {
        const sx = numSprings > 1 ? startX + i * stepX : 0;
        
        // Cipta laluan menegak helicoid menggunakan siri koordinat 3D berpintal
        const springPoints = [];
        const numTurns = 5; 
        const segmentsPerTurn = 10;
        const totalPoints = numTurns * segmentsPerTurn + 1;
        const springH = L.boxH * 0.72; 
        const springRadius = 0.045 * S;

        for (let j = 0; j < totalPoints; j++) {
            const frac = j / (totalPoints - 1);
            const theta = frac * numTurns * Math.PI * 2;
            const px = sx + Math.cos(theta) * springRadius;
            const py = L.boxH * 0.13 + frac * springH;
            const pz = Math.sin(theta) * springRadius;
            springPoints.push([px, py, pz]);
        }

        const springGeo = makeTaperedTube(springPoints, wireThickness * S, 6, 6, { profile: 'round', closed: false });
        const springMesh = makeMesh(`coiled_spring_${i}`, springGeo, matSprings);
        animGroup.add(springMesh);

        // Core berpancar neon di dalam setiap spring (Visual Indicator)
        if (nightMode || i === Math.floor(numSprings / 2)) {
            const glowCore = makeMesh(`spring_glow_core_${i}`, makeTaperedTube([
                [sx, L.boxH * 0.14, 0],
                [sx, L.boxH * 0.14 + springH * 0.9, 0]
            ], 0.008 * S, 4, 4), matGlow);
            animGroup.add(glowCore);
        }
    }

    // Sockets & Colliders
    addSocket('cargo_socket_inside', animGroup, [0, L.boxH * 0.25, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_crate_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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