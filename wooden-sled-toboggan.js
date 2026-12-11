// Asset: wooden_sled_toboggan | Pack: holiday | OpenPoly3D V1.0 Recipe
// Description: A vintage, warm-toned wooden sled (toboggan) with high-contrast iron runners, a woven cord, and holiday trim.
// Archetype: interactive_prop | RigClass: static_diorama

export const meta = {
    id: 'wooden_sled_toboggan',
    name: 'Wooden Sled Toboggan',
    pack: 'holiday',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['furniture', 'surface_placement'],
    sceneTags: ['sled', 'toboggan', 'winter', 'holiday', 'prop', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'festive_wood', options: ['festive_wood', 'alpine_pine', 'weathered_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sledLength: { type: 'number', group: 'proportion', default: 1.10, min: 0.85, max: 1.35, step: 0.10 },
        hasBackrest: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Festive Artisan Sled', values: { colorway: 'festive_wood', accentColor: '', sledLength: 1.10, hasBackrest: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Snow Toboggan', values: { colorway: 'alpine_pine', accentColor: '', sledLength: 0.85, hasBackrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Alpine Sled', values: { colorway: 'weathered_frost', accentColor: '', sledLength: 1.35, hasBackrest: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Holiday Glow', values: { colorway: 'festive_wood', accentColor: '#FF3B6B', sledLength: 1.10, hasBackrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ranger Winter Sled', values: { colorway: 'alpine_pine', accentColor: '#00E5FF', sledLength: 1.20, hasBackrest: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['holiday_gift_box', 'snowy_pine_tree', 'lantern_post_interactive', 'winter_cabin_diorama'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Parameter Normalization
    const colorway = pick(options.colorway, ['festive_wood', 'alpine_pine', 'weathered_frost'], 'festive_wood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sledLength = clamp(options.sledLength, 0.85, 1.35, 1.10);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, sledLength, hasBackrest, nightMode, scale: S });

    // 2. Color Way & Materials Setup
    const PALETTES = {
        festive_wood: { primary: '#9C6B3F', metal: '#3A414A', trim: '#C93B4B', rope: '#FFF6E5', glow: '#FF3B6B' },
        alpine_pine: { primary: '#2E6F40', metal: '#4A5260', trim: '#D4A24C', rope: '#FFF6E5', glow: '#FF9E2C' },
        weathered_frost: { primary: '#7A828E', metal: '#B8C4D0', trim: '#2F6FD6', rope: '#EEF5FB', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.festive_wood;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        sledW: 0.45 * S,
        sledH: 0.28 * S,
        sledL: sledLength * S,
        slatThick: 0.02 * S,
        slatW: 0.08 * S,
        slatCount: 4,
        runnerThick: 0.016 * S,
        runnerH: 0.16 * S,
        backH: 0.24 * S
    });

    const matWood = makeMat('mat_sled_wood', 'wood_natural', { color: pal.primary, roughness: 0.76, metalness: 0.03 });
    const matIron = makeMat('mat_sled_iron', 'metal_hardware', { color: pal.metal, roughness: 0.32, metalness: 0.58, hdrMetalness: 0.85 });
    const matTrim = makeMat('mat_sled_trim', 'cloth_accent', { color: pal.trim, roughness: 0.80, metalness: 0.02 });
    const matRope = makeMat('mat_sled_rope', 'cloth_accent', { color: pal.rope, roughness: 0.85, metalness: 0.01 });
    const matGlow = makeMat('mat_sled_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.0 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0, nightEmissive: glowHex, nightEmissiveIntensity: 2.0, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.festive_wood;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sled_wood) matByName.mat_sled_wood.color.set(p.primary);
        if (matByName.mat_sled_iron) matByName.mat_sled_iron.color.set(p.metal);
        if (matByName.mat_sled_trim) matByName.mat_sled_trim.color.set(p.trim);
        if (matByName.mat_sled_rope) matByName.mat_sled_rope.color.set(p.rope);
        if (matByName.mat_sled_glow) {
            matByName.mat_sled_glow.color.set(g);
            setDayEmissive(matByName.mat_sled_glow, g, 0.0);
            setNightEmissive(matByName.mat_sled_glow, g, 2.0);
        }
    });

    // 3. Wooden Slats (The Main Deck)
    const deckGroup = makeOffsetGroup(animGroup, 'sled_deck_group', { pos: [0, L.runnerH, 0] });
    const slatGeo = makeRoundedBox(L.slatW, L.slatThick, L.sledL * 0.9, 0.005 * S, 2, 2.2);

    const spanW = L.sledW - L.slatW;
    const stepX = spanW / (L.slatCount - 1);
    for (let i = 0; i < L.slatCount; i++) {
        const sx = -spanW * 0.5 + i * stepX;
        // Subtle random organic tilt (Z-axis) to capture Chibi Cozy Artisan details
        const tiltZ = (Math.random() - 0.5) * 0.015;
        const slat = makeMesh(`sled_slat_${i}`, slatGeo, matWood);
        slat.position.set(sx, 0, -L.sledL * 0.05);
        slat.rotation.z = tiltZ;
        deckGroup.add(slat);
    }

    // 4. Curved Iron/Steeled Runners
    // Using a smooth Lathe Profile curved curve for front toboggan sweep
    const runnerCurvePoints = [
        [0.012 * S, -L.sledL * 0.5],
        [0.012 * S, L.sledL * 0.4],
        [0.05 * S, L.sledL * 0.48],
        [0.12 * S, L.sledL * 0.52],
        [0.22 * S, L.sledL * 0.54],
        [0.24 * S, L.sledL * 0.53],
        [0.12 * S, L.sledL * 0.50],
        [0.04 * S, L.sledL * 0.44],
        [0.0 * S, L.sledL * 0.38],
        [0.0 * S, -L.sledL * 0.5]
    ];
    const runnerGeo = makeLatheProfile(runnerCurvePoints, 12);
    runnerGeo.rotateX(Math.PI * 0.5); // align longitudinally

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * (L.sledW * 0.46);

        // Steel runner mesh
        const runner = markNamedPart(makeMesh(`sled_runner_${tag}`, runnerGeo, matIron));
        runner.position.set(rx, L.runnerH * 0.5, 0);
        animGroup.add(runner);

        // Wooden structural runners backing the metal
        const woodBacker = makeMesh(`sled_runner_wood_${tag}`, makeRoundedBox(0.024 * S, L.runnerH * 0.8, L.sledL * 0.85, 0.008 * S, 2, 2.2), matWood);
        woodBacker.position.set(rx, L.runnerH * 0.5, -L.sledL * 0.04);
        animGroup.add(woodBacker);

        // Structural struts between metal and wooden deck
        makeStrutBetween(`sled_runner_strut_f_${tag}`, [rx, 0.01 * S, L.sledL * 0.25], [rx, L.runnerH, L.sledL * 0.25], 0.018 * S, matIron, { parent: animGroup });
        makeStrutBetween(`sled_runner_strut_m_${tag}`, [rx, 0.01 * S, 0], [rx, L.runnerH, 0], 0.018 * S, matIron, { parent: animGroup });
        makeStrutBetween(`sled_runner_strut_b_${tag}`, [rx, 0.01 * S, -L.sledL * 0.25], [rx, L.runnerH, -L.sledL * 0.25], 0.018 * S, matIron, { parent: animGroup });
    }
    runnerGeo.dispose();

    // 5. Crossbeams (Front, Middle, Rear)
    const beamGeo = makeRoundedBox(L.sledW * 1.05, 0.03 * S, 0.045 * S, 0.006 * S, 2, 2.2);
    const zPositions = [L.sledL * 0.3, 0, -L.sledL * 0.3];
    for (let j = 0; j < zPositions.length; j++) {
        const beam = makeMesh(`sled_crossbeam_${j}`, beamGeo, matWood);
        beam.position.set(0, L.runnerH - 0.015 * S, zPositions[j]);
        animGroup.add(beam);

        // Mini iron rivets/brackets linking deck to beams
        for (const sgn of [-1, 1]) {
            const rx = sgn * (L.sledW * 0.38);
            const rivet = makeMesh(`sled_rivet_${j}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.015 * S, 0.012 * S, 0.002 * S, 1, 2.0), matIron);
            rivet.position.set(rx, L.runnerH + L.slatThick, zPositions[j]);
            animGroup.add(rivet);
        }
    }

    // 6. Optional Structural Cozy Backrest
    if (hasBackrest) {
        const backGroup = makeOffsetGroup(animGroup, 'sled_backrest_group', { pos: [0, L.runnerH, -L.sledL * 0.38] });
        const postGeo = makeRoundedBox(0.02 * S, L.backH, 0.02 * S, 0.004 * S, 2, 2.0);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.sledW * 0.4);
            const backPost = makeMesh(`sled_back_post_${tag}`, postGeo, matWood);
            backPost.position.set(bx, L.backH * 0.45, 0);
            backPost.rotation.x = -Math.PI * 0.08; // angled backward cozy sweep
            backGroup.add(backPost);
        }

        const backSlatsGeo = makeRoundedBox(L.sledW * 0.85, 0.016 * S, 0.06 * S, 0.004 * S, 2, 2.0);
        const slatYPositions = [L.backH * 0.45, L.backH * 0.8];
        for (let k = 0; k < slatYPositions.length; k++) {
            const backSlat = makeMesh(`sled_back_slat_${k}`, backSlatsGeo, matWood);
            backSlat.position.set(0, slatYPositions[k], -slatYPositions[k] * 0.08);
            backSlat.rotation.x = -Math.PI * 0.08;
            backGroup.add(backSlat);
        }
    }

    // 7. Steering Bar & Pulling Cord
    const steerBar = makeMesh('sled_steering_bar', makeRoundedBox(L.sledW * 1.15, 0.035 * S, 0.04 * S, 0.008 * S, 2, 2.4), matWood);
    steerBar.position.set(0, L.runnerH + 0.08 * S, L.sledL * 0.44);
    animGroup.add(steerBar);

    // Dynamic High-Contrast Brass Rivets on Steering Steering Bar Ends
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rivet = makeMesh(`sled_steer_rivet_${tag}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.003 * S, 1, 2.0), matIron);
        rivet.position.set(sgn * (L.sledW * 0.52), L.runnerH + 0.1 * S, L.sledL * 0.44);
        animGroup.add(rivet);
    }

    // Rope loops / Pull cords connecting to the steering bars
    makeStrutBetween('sled_rope_left', [L.sledW * 0.38, L.runnerH, L.sledL * 0.42], [0, L.runnerH + 0.22 * S, L.sledL * 0.85], 0.008 * S, matRope, { parent: animGroup });
    makeStrutBetween('sled_rope_right', [-L.sledW * 0.38, L.runnerH, L.sledL * 0.42], [0, L.runnerH + 0.22 * S, L.sledL * 0.85], 0.008 * S, matRope, { parent: animGroup });

    // Cozy Holiday Ribbons / Decorative Bow wrapping the front beam
    const bowCore = makeMesh('sled_decor_bow_center', makeRoundedBox(0.045 * S, 0.045 * S, 0.035 * S, 0.006 * S, 1, 2.0), matTrim);
    bowCore.position.set(0, L.runnerH + 0.12 * S, L.sledL * 0.44);
    animGroup.add(bowCore);

    const ribbonGeo = makeLatheProfile([[0.02 * S, 0], [0.06 * S, 0.03 * S], [0.05 * S, 0.08 * S], [0, 0.08 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const loop = makeMesh(`sled_decor_loop_${tag}`, ribbonGeo, matTrim);
        loop.position.set(sgn * (0.045 * S), L.runnerH + 0.12 * S, L.sledL * 0.45);
        loop.rotation.set(0, sgn * Math.PI * 0.25, Math.PI * 0.5);
        animGroup.add(loop);
    }
    ribbonGeo.dispose();

    // Subtle cozy lantern / Night glow feature hanging from the steering bar
    const lampBase = makeMesh('sled_lantern_cap', makeRoundedBox(0.05 * S, 0.016 * S, 0.05 * S, 0.003 * S, 2, 2.0), matIron);
    lampBase.position.set(0, L.runnerH - 0.04 * S, L.sledL * 0.46);
    const lampGlass = makeMesh('sled_lantern_glass', makeLatheProfile([[0.018 * S, 0], [0.022 * S, 0.04 * S], [0.018 * S, 0.05 * S], [0, 0.05 * S]], 10), matGlow, false);
    lampGlass.position.set(0, L.runnerH - 0.09 * S, L.sledL * 0.46);
    animGroup.add(lampBase, lampGlass);

    // 8. Sockets & Colliders
    addSocket('cargo_stack_front', animGroup, [0, L.runnerH + L.slatThick, L.sledL * 0.1], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_stack_rear', animGroup, [0, L.runnerH + L.slatThick, -L.sledL * 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_sled_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}