// Asset: racked_pool_balls | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Description: Stylized Pop Mart/Amiibo-grade racked billiard balls with wooden triangle, chalk, and glossy resin finishes.

export const meta = {
    id: 'racked_pool_balls',
    name: 'Racked Pool Balls',
    pack: 'boardgame_pack',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '-Z', upAxis: '+Y' },
    affordances: ['interactive_prop', 'boardgame_piece'],
    sceneTags: ['billiards', 'pool', 'game', 'toy', 'sports', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 38, azimuthDeg: 42, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        theme: { type: 'select', group: 'style', default: 'classic_felt', options: ['classic_felt', 'retro_pub', 'neon_arcade'] },
        woodTone: { type: 'select', group: 'style', default: 'warm_cherry', options: ['warm_cherry', 'dark_ebony', 'driftwood_gray'] },
        triangleThickness: { type: 'number', group: 'proportion', default: 0.042, min: 0.034, max: 0.054, step: 0.005 },
        ballGlossiness: { type: 'number', group: 'proportion', default: 0.12, min: 0.06, max: 0.22, step: 0.04 },
        hasChalk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Snooker Club', values: { theme: 'classic_felt', woodTone: 'warm_cherry', triangleThickness: 0.042, ballGlossiness: 0.12, hasChalk: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimalist Rack Only', values: { theme: 'retro_pub', woodTone: 'dark_ebony', triangleThickness: 0.034, ballGlossiness: 0.16, hasChalk: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Arcade Deluxe Bundle', values: { theme: 'neon_arcade', woodTone: 'dark_ebony', triangleThickness: 0.054, ballGlossiness: 0.06, hasChalk: true, nightMode: true, scale: 1.15 } },
        night_or_state: { label: 'Glowing Cyber Billiards', values: { theme: 'neon_arcade', woodTone: 'dark_ebony', triangleThickness: 0.042, ballGlossiness: 0.08, hasChalk: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Retro Pub Set', values: { theme: 'retro_pub', woodTone: 'driftwood_gray', triangleThickness: 0.048, ballGlossiness: 0.14, hasChalk: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_ui_trophy', 'chess_board_set', 'dartboard_cabinet', 'vintage_arcade_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const theme = pick(options.theme, ['classic_felt', 'retro_pub', 'neon_arcade'], 'classic_felt');
    const woodTone = pick(options.woodTone, ['warm_cherry', 'dark_ebony', 'driftwood_gray'], 'warm_cherry');
    const triangleThickness = clamp(options.triangleThickness, 0.034, 0.054, 0.042);
    const ballGlossiness = clamp(options.ballGlossiness, 0.06, 0.22, 0.12);
    const hasChalk = options.hasChalk !== undefined ? Boolean(options.hasChalk) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ theme, woodTone, triangleThickness, ballGlossiness, hasChalk, nightMode, scale: S });

    const WOOD_PALETTES = {
        warm_cherry: { primary: '#9C4B23', grain: '#6C3214' },
        dark_ebony: { primary: '#2B2825', grain: '#181614' },
        driftwood_gray: { primary: '#7D7C7A', grain: '#595856' }
    };

    const THEME_PALETTES = {
        classic_felt: { ground: '#1A5C38', frame: '#704222', accent: '#D4A24C', emissive: '#00FFAA' },
        retro_pub: { ground: '#851E28', frame: '#4F2D18', accent: '#C48A2C', emissive: '#FF8A00' },
        neon_arcade: { ground: '#111524', frame: '#1E2333', accent: '#00FFCC', emissive: '#E600FA' }
    };

    const selectedWood = WOOD_PALETTES[woodTone] || WOOD_PALETTES.warm_cherry;
    const selectedTheme = THEME_PALETTES[theme] || THEME_PALETTES.classic_felt;

    const roleProfile = inferSpatialPropRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, theme });
    
    // Strict bounding layouts
    const L = strictLayout({
        S,
        feltW: 0.62 * S,
        feltH: 0.016 * S,
        feltD: 0.62 * S,
        triOuterW: 0.44 * S,
        triOuterD: 0.41 * S,
        triH: triangleThickness * S,
        ballRadius: 0.032 * S,
        chalkW: 0.045 * S,
        chalkH: 0.045 * S
    });

    // PBR Roughness & Metalness ladder
    const matFelt = makeMat('mat_felt', 'primary_surface', { color: selectedTheme.ground, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matTriangle = makeMat('mat_triangle', 'wood_natural', { color: selectedWood.primary, roughness: 0.52, metalness: 0.05, microKind: 'cork' });
    const matBrass = makeMat('mat_brass', 'metal_hardware', { color: selectedTheme.accent, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.88 });
    const matChalkHolder = makeMat('mat_chalk_holder', 'secondary_trim', { color: '#1B243B', roughness: 0.72, metalness: 0.12 });
    const matChalkDust = makeMat('mat_chalk_dust', 'primary_surface', { color: '#1080E6', roughness: 0.95, metalness: 0.0 });

    const matGlow = makeMat('mat_neon_glow', 'emissive_core', {
        color: selectedTheme.emissive, roughness: 0.15, metalness: 0.08,
        emissive: selectedTheme.emissive, emissiveIntensity: nightMode ? 1.8 : 0.25,
        dayEmissive: selectedTheme.emissive, dayEmissiveIntensity: 0.25,
        nightEmissive: selectedTheme.emissive, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    // Style updater
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const wt = WOOD_PALETTES[applied.woodTone] || WOOD_PALETTES.warm_cherry;
        const th = THEME_PALETTES[applied.theme] || THEME_PALETTES.classic_felt;
        
        if (matByName.mat_felt) matByName.mat_felt.color.set(th.ground);
        if (matByName.mat_triangle) matByName.mat_triangle.color.set(wt.primary);
        if (matByName.mat_brass) matByName.mat_brass.color.set(th.accent);
        
        if (matByName.mat_neon_glow) {
            matByName.mat_neon_glow.color.set(th.emissive);
            setDayEmissive(matByName.mat_neon_glow, th.emissive, 0.25);
            setNightEmissive(matByName.mat_neon_glow, th.emissive, 1.80);
        }
    });

    // Base Felt Diorama Plinth
    const feltBase = markNamedPart(makeMesh('felt_diorama_base', makeRoundedBox(L.feltW, L.feltH, L.feltD, 0.03 * S, 3, 2.5), matFelt));
    feltBase.position.set(0, L.feltH * 0.5, 0);
    animGroup.add(feltBase);

    // Triangle Frame Pivot
    const framePivot = markNamedPart(mountPivotAtLocal('triangle_frame_pivot', animGroup, [0, L.feltH - 0.002 * S, 0.02 * S], {
        role: 'prop_body', order: 'XYZ', axes: ['y']
    }));

    // Build the wooden triangle frame using three bar segments
    const barThick = 0.016 * S;
    const sideLength = L.triOuterW;
    const halfSide = sideLength * 0.5;
    const barH = L.triH;

    // Front Point is pointing forward (-Z in classic layout)
    const apexZ = -L.triOuterD * 0.44;
    const baseZ = L.triOuterD * 0.56;

    // Left Bar
    const leftBarGeo = makeRoundedBox(barThick, barH, sideLength, 0.005 * S, 2, roleProfile.smoothness);
    const leftBar = makeMesh('triangle_bar_left', leftBarGeo, matTriangle);
    leftBar.position.set(-halfSide * 0.5, barH * 0.5, (apexZ + baseZ) * 0.5);
    leftBar.rotation.y = Math.PI / 6; // 30 degrees
    framePivot.add(leftBar);

    // Right Bar
    const rightBarGeo = makeRoundedBox(barThick, barH, sideLength, 0.005 * S, 2, roleProfile.smoothness);
    const rightBar = makeMesh('triangle_bar_right', rightBarGeo, matTriangle);
    rightBar.position.set(halfSide * 0.5, barH * 0.5, (apexZ + baseZ) * 0.5);
    rightBar.rotation.y = -Math.PI / 6; // -30 degrees
    framePivot.add(rightBar);

    // Base Bar (horizontal at the back)
    const baseBarGeo = makeRoundedBox(sideLength - barThick, barH, barThick, 0.005 * S, 2, roleProfile.smoothness);
    const baseBar = makeMesh('triangle_bar_base', baseBarGeo, matTriangle);
    baseBar.position.set(0, barH * 0.5, baseZ);
    framePivot.add(baseBar);

    leftBarGeo.dispose();
    rightBarGeo.dispose();
    baseBarGeo.dispose();

    // Brass corner braces for that pop-mart structural chunky detail
    const braceGeo = makeRoundedBox(0.024 * S, barH * 1.05, 0.024 * S, 0.004 * S, 2, 2.2);
    
    const cornerApex = makeMesh('brass_brace_apex', braceGeo, matBrass);
    cornerApex.position.set(0, barH * 0.5, apexZ + 0.002 * S);
    
    const cornerLeft = makeMesh('brass_brace_left', braceGeo, matBrass);
    cornerLeft.position.set(-halfSide, barH * 0.5, baseZ - 0.01 * S);
    cornerLeft.rotation.y = -Math.PI / 4;

    const cornerRight = makeMesh('brass_brace_right', braceGeo, matBrass);
    cornerRight.position.set(halfSide, barH * 0.5, baseZ - 0.01 * S);
    cornerRight.rotation.y = Math.PI / 4;

    framePivot.add(cornerApex, cornerLeft, cornerRight);
    braceGeo.dispose();

    // Billiard Ball Materials
    const BALL_COLORS = [
        '#EAEAEA', // 1: Yellow (Substituted for highlight contrast in solid rows)
        '#E5CC10', // 1: Yellow
        '#1244A6', // 2: Blue
        '#B81423', // 3: Red
        '#68188C', // 4: Purple
        '#E66412', // 5: Orange
        '#14782A', // 6: Green
        '#82141F', // 7: Maroon
        '#111111', // 8: Black (Center Ball)
        '#D8AB0C', // 9: Yellow stripe base
        '#1C52C2', // 10: Blue stripe
        '#CC222C', // 11: Red stripe
        '#7A259C', // 12: Purple stripe
        '#EB7722', // 13: Orange stripe
        '#1C8533', // 14: Green stripe
        '#9C252F'  // 15: Burgundy stripe
    ];

    const ballGeo = new THREE.SphereGeometry(L.ballRadius, 14, 12);

    // Row positions calculated for a perfect racked 15-ball configuration
    // Apex of ball stack fits beautifully inside the triangle
    const startZ = apexZ + L.ballRadius * 2.3;
    const zSpacing = L.ballRadius * 1.732; // sin(60 deg) layout
    const xSpacing = L.ballRadius * 2.05;

    let ballIndex = 1;

    for (let row = 0; row < 5; row++) {
        const rowZ = startZ + row * zSpacing;
        const ballsInRow = row + 1;
        const startX = -((ballsInRow - 1) * xSpacing) * 0.5;

        for (let col = 0; col < ballsInRow; col++) {
            const rowX = startX + col * xSpacing;
            
            // Assign specific colors for distinct pool look
            let colorHex = BALL_COLORS[ballIndex % BALL_COLORS.length];
            if (row === 2 && col === 1) {
                colorHex = '#111111'; // Strict standard: 8-ball is always dead-center in Row 3
            } else if (row === 0) {
                colorHex = '#E5CC10'; // Apex 1-ball
            }

            const matBall = makeMat(`mat_ball_${row}_${col}`, 'organic_skin', {
                color: colorHex,
                roughness: ballGlossiness,
                metalness: 0.12,
                hdrClearcoat: 0.90
            });

            const ballMesh = makeMesh(`pool_ball_${row}_${col}`, ballGeo, matBall);
            ballMesh.position.set(rowX, L.ballRadius, rowZ);
            
            // Slight procedural visual tilt to give hand-placed chibi realism
            ballMesh.rotation.set(
                (Math.sin(row + col) * 0.1),
                ((row * col) * 0.12),
                (Math.cos(col) * 0.08)
            );

            framePivot.add(ballMesh);
            ballIndex++;
        }
    }
    ballGeo.dispose();

    // Decorative Chalk Piece (Chibi pop-mart styled cube)
    if (hasChalk) {
        const chalkPivot = markNamedPart(mountPivotAtLocal('chalk_cube_pivot', animGroup, [L.feltW * 0.35, L.feltH, L.feltD * 0.33], {
            role: 'interactive_prop', order: 'XYZ', axes: ['y']
        }));

        const chalkOuterGeo = makeRoundedBox(L.chalkW, L.chalkH, L.chalkW, 0.004 * S, 2, roleProfile.smoothness);
        const chalkOuter = makeMesh('chalk_holder_body', chalkOuterGeo, matChalkHolder);
        chalkOuter.position.set(0, L.chalkH * 0.5, 0);
        chalkOuter.rotation.y = 0.22; // Charming off-axis layout angle
        chalkPivot.add(chalkOuter);
        chalkOuterGeo.dispose();

        // Domed chalk dust top
        const dustGeo = new THREE.CylinderGeometry(L.chalkW * 0.44, L.chalkW * 0.44, 0.008 * S, 12, 1);
        const dust = makeMesh('chalk_dust_tip', dustGeo, matChalkDust);
        dust.position.set(0, L.chalkH - 0.002 * S, 0);
        dust.rotation.y = 0.22;
        chalkPivot.add(dust);
        dustGeo.dispose();
    }

    // Floating VFX Neon Ring below Felt base to pop visually if in Arcade/Neon Theme or Night Mode
    if (theme === 'neon_arcade' || nightMode) {
        const neonRingGeo = new THREE.TorusGeometry(L.feltW * 0.48, 0.008 * S, 6, 24);
        const neonRing = makeMesh('felt_undercut_neon', neonRingGeo, matGlow);
        neonRing.rotation.x = Math.PI / 2;
        neonRing.position.set(0, -0.002 * S, 0);
        animGroup.add(neonRing);
        neonRingGeo.dispose();
    }

    // Anchor socket for status indicators or chalk smoke effects
    addSocket('vfx_status_socket', animGroup, [0, L.triH + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_racked_balls', type: 'box', parentNode: animGroup, layer: 'prop' });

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