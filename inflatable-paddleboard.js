// Asset: inflatable_paddleboard | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'inflatable_paddleboard',
    name: 'Inflatable Paddleboard',
    pack: 'camping_outdoor',
    archetype: 'interactive_prop',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'usable_vehicle_mount'],
    sceneTags: ['paddleboard', 'inflatable', 'sup', 'water_sports', 'beach', 'summer', 'camping', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        boardColor: { type: 'color', group: 'style', default: '#00E5FF' },
        boardLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        boardStyle: { type: 'select', group: 'style', default: 'sport', options: ['sport', 'touring', 'cargo'] },
        hasLeash: { type: 'boolean', group: 'structure', default: true },
        hasPaddle: { type: 'boolean', group: 'structure', default: true },
        inflatedPSI: { type: 'number', group: 'state', default: 15.0, min: 10.0, max: 20.0, step: 1.0 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Splash SUP', values: { boardColor: '#00E5FF', boardLength: 1.0, boardStyle: 'sport', hasLeash: true, hasPaddle: true, inflatedPSI: 15.0, scale: 1.0 } },
        compact_min: { label: 'Compact Kids SUP', values: { boardColor: '#FF3B6B', boardLength: 0.8, boardStyle: 'sport', hasLeash: false, hasPaddle: true, inflatedPSI: 12.0, scale: 0.80 } },
        grand_max: { label: 'Grand Touring SUP', values: { boardColor: '#FF9E2C', boardLength: 1.25, boardStyle: 'touring', hasLeash: true, hasPaddle: true, inflatedPSI: 18.0, scale: 1.22 } },
        night_or_state: { label: 'Glow Cargo Tracker', values: { boardColor: '#00FF66', boardLength: 1.1, boardStyle: 'cargo', hasLeash: true, hasPaddle: true, inflatedPSI: 15.0, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Wave Rider', values: { boardColor: '#EEF5FB', boardLength: 1.0, boardStyle: 'sport', hasLeash: true, hasPaddle: false, inflatedPSI: 15.0, scale: 1.0 } }
    },
    relatedAssets: ['wooden_camping_kayak', 'heavy_duty_lifevest', 'waterproof_drybag_loot', 'beach_folding_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const boardColor = typeof options.boardColor === 'string' ? options.boardColor.trim() : '#00E5FF';
    const boardLength = clamp(options.boardLength, 0.8, 1.25, 1.0);
    const boardStyle = pick(options.boardStyle, ['sport', 'touring', 'cargo'], 'sport');
    const hasLeash = options.hasLeash !== undefined ? Boolean(options.hasLeash) : true;
    const hasPaddle = options.hasPaddle !== undefined ? Boolean(options.hasPaddle) : true;
    const inflatedPSI = clamp(options.inflatedPSI, 10.0, 20.0, 15.0);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ boardColor, boardLength, boardStyle, hasLeash, hasPaddle, inflatedPSI, scale: S });

    const primaryHex = resolveHex(boardColor, '#00E5FF');
    const secondaryColor = '#FFF6E5'; // Cream trim for contrast
    const gripColor = '#2E333B';      // Dark grey EVA grip pad
    const metalColor = '#B8C4D0';     // D-rings & paddle shaft
    const paddleBladeColor = '#C93B4B'; // Accent red blade

    const L = strictLayout({
        S,
        boardW: 0.32 * S,
        boardT: 0.055 * S,
        boardL: 0.96 * boardLength * S,
        gripL: 0.62 * boardLength * S,
        gripW: 0.24 * S,
        paddleL: 0.84 * S
    });

    const matBoard = makeMat('mat_board_deck', 'primary_surface', { color: primaryHex, roughness: 0.44, metalness: 0.05, microKind: 'rubber' });
    const matTrim = makeMat('mat_board_trim', 'cloth_accent', { color: secondaryColor, roughness: 0.50, metalness: 0.02, microKind: 'rubber' });
    const matGrip = makeMat('mat_board_grip', 'cloth_accent', { color: gripColor, roughness: 0.86, metalness: 0.0, microKind: 'knurled_grip' });
    const matMetal = makeMat('mat_paddle_shaft', 'metal_hardware', { color: metalColor, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.85 });
    const matPaddleAccent = makeMat('mat_paddle_blade', 'cloth_accent', { color: paddleBladeColor, roughness: 0.42, metalness: 0.05, microKind: 'rubber' });
    const matBungee = makeMat('mat_board_bungee', 'cloth_accent', { color: '#C93B4B', roughness: 0.75, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const boardHex = rHex(applied.boardColor, '#00E5FF');
        if (matByName.mat_board_deck) matByName.mat_board_deck.color.set(boardHex);
    });

    // 1. Board Main Body Hull (Slightly curved nose, rounded edges)
    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardT, L.boardL, 0.022 * S, 1.5, 3));
    const boardGroup = new THREE.Group();
    boardGroup.name = 'board_assembly_offset';
    boardGroup.position.set(0, L.boardT * 0.5, 0); // Flat on ground floor

    const hullMesh = makeMesh('sup_hull', hullGeo, matBoard);
    boardGroup.add(markNamedPart(hullMesh));
    hullGeo.dispose();

    // 2. EVA Footpad / Grip Texture
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripW, 0.005 * S, L.gripL, 0.010 * S, 1, 2));
    const gripMesh = makeMesh('sup_eva_footpad', gripGeo, matGrip);
    gripMesh.position.set(0, L.boardT * 0.5 + 0.002 * S, -0.05 * S);
    boardGroup.add(gripMesh);
    gripGeo.dispose();

    // 3. Side Rail Trim (Nose and Tail wrap protection)
    const railPts = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const z = -L.boardL * 0.5 + t * L.boardL;
        const widthFac = Math.sin(t * Math.PI);
        const x = L.boardW * 0.5 + 0.003 * S;
        railPts.push([x * widthFac, 0, z]);
    }
    const leftRailGeo = makeTaperedTube(railPts, 0.012 * S, 8, 4, { profile: 'strap' });
    const leftRailMesh = makeMesh('sup_rail_trim_l', leftRailGeo, matTrim);
    boardGroup.add(leftRailMesh);
    leftRailGeo.dispose();

    // Right Rail Trim
    const rightRailPts = railPts.map(([x, y, z]) => [-x, y, z]);
    const rightRailGeo = makeTaperedTube(rightRailPts, 0.012 * S, 8, 4, { profile: 'strap' });
    const rightRailMesh = makeMesh('sup_rail_trim_r', rightRailGeo, matTrim);
    boardGroup.add(rightRailMesh);
    rightRailGeo.dispose();

    // 4. Inflatable Valve (Fitted on the tail of the board)
    const valveBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.006 * S], [0.012 * S, 0.008 * S], [0, 0.008 * S]
    ], 12));
    const valveMesh = makeMesh('sup_inflation_valve', valveBaseGeo, matMetal);
    valveMesh.position.set(0, L.boardT * 0.5, -L.boardL * 0.42);
    boardGroup.add(valveMesh);
    valveBaseGeo.dispose();

    // 5. Carry Handle (Center of the board)
    const handleGeo = makeTaperedTube([
        [-0.016 * S, 0, 0],
        [-0.014 * S, 0.010 * S, 0],
        [0, 0.012 * S, 0],
        [0.014 * S, 0.010 * S, 0],
        [0.016 * S, 0, 0]
    ], 0.006 * S, 8, 4, { profile: 'strap' });
    const handleMesh = makeMesh('sup_carry_handle', handleGeo, matTrim);
    handleMesh.position.set(0, L.boardT * 0.5 + 0.002 * S, 0);
    boardGroup.add(handleMesh);
    handleGeo.dispose();

    // 6. Bungee Cargo Nets (Custom style features)
    if (boardStyle === 'cargo' || boardStyle === 'touring') {
        const bungeePts = [
            [-0.08 * S, L.boardT * 0.5 + 0.004 * S, L.boardL * 0.25],
            [0.08 * S, L.boardT * 0.5 + 0.004 * S, L.boardL * 0.25],
            [0.06 * S, L.boardT * 0.5 + 0.004 * S, L.boardL * 0.35],
            [-0.06 * S, L.boardT * 0.5 + 0.004 * S, L.boardL * 0.35],
            [-0.08 * S, L.boardT * 0.5 + 0.004 * S, L.boardL * 0.25]
        ];
        const bungeeGeo = makeTaperedTube(bungeePts, 0.004 * S, 8, 3, { profile: 'round' });
        const bungeeMesh = makeMesh('sup_bungee_cord', bungeeGeo, matBungee);
        boardGroup.add(bungeeMesh);
        bungeeGeo.dispose();

        // Extra D-Rings to secure the bungee
        const ringGeo = new THREE.TorusGeometry(0.008 * S, 0.003 * S, 6, 12);
        for (const [idx, rx, rz] of [
            [1, -0.085, 0.25],
            [2, 0.085, 0.25],
            [3, 0.065, 0.35],
            [4, -0.065, 0.35]
        ]) {
            const ring = makeMesh(`sup_dring_${idx}`, ringGeo, matMetal);
            ring.position.set(rx * S, L.boardT * 0.5 + 0.001 * S, rz * L.boardL);
            ring.rotation.x = Math.PI * 0.5;
            boardGroup.add(ring);
        }
        ringGeo.dispose();
    }

    // 7. Water Fin (Underbelly central tracking stabilizer)
    const finGeo = makeRoundedBox(0.006 * S, 0.068 * S, 0.12 * S, 0.005 * S, 1, 2);
    const finMesh = makeMesh('sup_tracking_fin', finGeo, matPaddleAccent);
    finMesh.position.set(0, -L.boardT * 0.5 - 0.030 * S, -L.boardL * 0.38);
    finMesh.rotation.x = -0.15; // Sweep back angle
    boardGroup.add(finMesh);
    finGeo.dispose();

    // 8. Security Safety Leash Assembly
    if (hasLeash) {
        const leashCuffGeo = makeLatheProfile([
            [0.012 * S, 0], [0.018 * S, 0], [0.018 * S, 0.015 * S], [0.012 * S, 0.015 * S]
        ], 10);
        const leashCuff = makeMesh('sup_leash_cuff', leashCuffGeo, matGrip);
        leashCuff.position.set(0.04 * S, L.boardT * 0.5 + 0.008 * S, -L.boardL * 0.44);
        boardGroup.add(leashCuff);
        leashCuffGeo.dispose();

        const leashCordPts = [
            [0, L.boardT * 0.5 + 0.001 * S, -L.boardL * 0.44],
            [0.02 * S, L.boardT * 0.5 + 0.020 * S, -L.boardL * 0.44],
            [0.04 * S, L.boardT * 0.5 + 0.010 * S, -L.boardL * 0.44]
        ];
        const leashCordGeo = makeTaperedTube(leashCordPts, 0.003 * S, 8, 4, { profile: 'round' });
        const leashCord = makeMesh('sup_leash_cord', leashCordGeo, matBungee);
        boardGroup.add(leashCord);
        leashCordGeo.dispose();
    }

    // 9. Floating SUP Paddle
    if (hasPaddle) {
        const paddleGroup = new THREE.Group();
        paddleGroup.name = 'paddle_assembly';

        // Shaft (Tapered shaft profile)
        const shaftGeo = makeTaperedTube([
            [0, 0, 0],
            [0, L.paddleL * 0.90, 0]
        ], 0.008 * S, 8, 3, { profile: 'round' });
        const shaftMesh = makeMesh('sup_paddle_shaft', shaftGeo, matMetal);
        paddleGroup.add(shaftMesh);
        shaftGeo.dispose();

        // T-Bar Grip
        const handleTGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2));
        const handleTMesh = makeMesh('sup_paddle_handle', handleTGeo, matGrip);
        handleTMesh.position.set(0, L.paddleL * 0.90 + 0.006 * S, 0);
        paddleGroup.add(handleTMesh);
        handleTGeo.dispose();

        // Paddle Blade
        const bladeGeo = makeRoundedBox(0.11 * S, 0.18 * S, 0.008 * S, 0.004 * S, 1, 25);
        const bladeMesh = makeMesh('sup_paddle_blade', bladeGeo, matPaddleAccent);
        bladeMesh.position.set(0, -0.08 * S, 0);
        paddleGroup.add(bladeMesh);
        bladeGeo.dispose();

        // Positioning Paddle neatly beside or on the board
        paddleGroup.position.set(L.boardW * 0.65, L.boardT * 0.5 + 0.015 * S, -L.boardL * 0.1);
        paddleGroup.rotation.set(Math.PI * 0.5, 0, 0.08); // Placed resting flat on top
        boardGroup.add(paddleGroup);
    }

    animGroup.add(boardGroup);

    addSocket('mount_surface_origin', animGroup, [0, L.boardT, 0], [0, 0, 0], { provides: 'vehicle_riding_base' });
    addAutoCollider(animGroup, { name: 'col_paddleboard_deck', type: 'box', parentNode: animGroup, layer: 'platform' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}