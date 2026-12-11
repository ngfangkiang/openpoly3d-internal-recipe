// Asset: broom_push_bristle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'broom_push_bristle',
    name: 'Push Broom Bristle',
    pack: 'crafting_resource',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['clearing_tool', 'crafting_outdoor_station'],
    sceneTags: ['broom', 'cleaning', 'outdoor', 'tool', 'crafting', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'wood_amber', options: ['wood_amber', 'industrial_hazard', 'mint_fresh'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        broomWidth: { type: 'number', group: 'proportion', default: 0.45, min: 0.35, max: 0.60, step: 0.05 },
        bristleLength: { type: 'number', group: 'proportion', default: 0.12, min: 0.08, max: 0.16, step: 0.02 },
        hasMetalBrace: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Wood Broom', values: { colorway: 'wood_amber', accentColor: '', broomWidth: 0.45, bristleLength: 0.12, hasMetalBrace: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Handy Hearth Broom', values: { colorway: 'mint_fresh', accentColor: '', broomWidth: 0.35, bristleLength: 0.08, hasMetalBrace: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Duty Workshop Sweep', values: { colorway: 'industrial_hazard', accentColor: '', broomWidth: 0.60, bristleLength: 0.15, hasMetalBrace: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Cyber Cleaner', values: { colorway: 'industrial_hazard', accentColor: '#00E5FF', broomWidth: 0.50, bristleLength: 0.12, hasMetalBrace: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Eco Forest Broom', values: { colorway: 'wood_amber', accentColor: '#FF9E2C', broomWidth: 0.40, bristleLength: 0.14, hasMetalBrace: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_artisan_desk', 'stylized_treasure_chest', 'wooden_workshop_crate', 'rustic_axe_chop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['wood_amber', 'industrial_hazard', 'mint_fresh'], 'wood_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const broomWidth = clamp(options.broomWidth, 0.35, 0.60, 0.45);
    const bristleLength = clamp(options.bristleLength, 0.08, 0.16, 0.12);
    const hasMetalBrace = options.hasMetalBrace !== undefined ? Boolean(options.hasMetalBrace) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, broomWidth, bristleLength, hasMetalBrace, nightMode, scale: S });

    const PALETTES = {
        wood_amber: { primary: '#8E5A36', trim: '#D4A24C', bristles: '#E5A93B', hardware: '#3A414A', glow: '#FF9E2C' },
        industrial_hazard: { primary: '#33373E', trim: '#FFBB00', bristles: '#1F2124', hardware: '#B8C4D0', glow: '#00E5FF' },
        mint_fresh: { primary: '#FFF6E5', trim: '#56A846', bristles: '#8CE0B0', hardware: '#D4A24C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.wood_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headW: broomWidth * S,
        headH: 0.07 * S,
        headD: 0.09 * S,
        bristleH: bristleLength * S,
        handleL: 1.15 * S,
        handleR: 0.016 * S,
        jointW: 0.052 * S,
        braceThick: 0.007 * S
    });

    // Materials definition
    const matWood = makeMat('mat_broom_wood', 'wood_natural', { color: pal.primary, roughness: 0.76, metalness: 0.03 });
    const matTrim = makeMat('mat_broom_trim', 'primary_surface', { color: pal.trim, roughness: 0.42, metalness: 0.05, microKind: 'leather' });
    const matBristles = makeMat('mat_broom_bristles', 'cloth_accent', { color: pal.bristles, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matHardware = makeMat('mat_broom_metal', 'metal_hardware', { color: pal.hardware, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_broom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wood_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_broom_wood) matByName.mat_broom_wood.color.set(p.primary);
        if (matByName.mat_broom_trim) matByName.mat_broom_trim.color.set(p.trim);
        if (matByName.mat_broom_bristles) matByName.mat_broom_bristles.color.set(p.bristles);
        if (matByName.mat_broom_metal) matByName.mat_broom_metal.color.set(p.hardware);
        if (matByName.mat_broom_glow) {
            matByName.mat_broom_glow.color.set(g);
            setDayEmissive(matByName.mat_broom_glow, g, 0.15);
            setNightEmissive(matByName.mat_broom_glow, g, 1.65);
        }
    });

    // Root Group
    const toolPivot = makeOffsetGroup(animGroup, 'broom_root_offset');

    // 1. Head Block (Penyangga penyapu kayu beveled)
    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.012 * S, 2, 2.5));
    const headMesh = markNamedPart(makeMesh('broom_head', headGeo, matWood));
    headMesh.position.set(0, L.bristleH + L.headH * 0.5, 0);
    toolPivot.add(headMesh);

    // 2. Bristles (Berus penyapu bawah berpola tebal)
    // Dicipta dengan membina segmen hadapan, tengah & belakang yang dijarakkan bagi mengelakkan pertindihan
    const bristleGeo = makeRoundedBox(L.headW * 0.97, L.bristleH, L.headD * 0.90, 0.005 * S, 2, 2.2);
    const bristleMesh = markNamedPart(makeMesh('broom_bristles', bristleGeo, matBristles));
    bristleMesh.position.set(0, L.bristleH * 0.5, 0);
    toolPivot.add(bristleMesh);

    // 3. Handle (Pemegang panjang bersudut condong chibi 12 darjah ke belakang)
    const handleAngle = -12 * (Math.PI / 180);
    const handlePivot = mountPivotAtLocal('handle_pivot', toolPivot, [0, L.bristleH + L.headH - 0.005 * S, 0]);
    const handleOff = makeOffsetGroup(handlePivot, 'handle_offset', { rot: [handleAngle, 0, 0] });

    // Batang pemegang bulat kayu halus
    const rodGeo = makeLatheProfile([[L.handleR, 0], [L.handleR, L.handleL * 0.95], [L.handleR * 0.75, L.handleL], [0, L.handleL]], 10);
    const handleRod = markNamedPart(makeMesh('broom_handle_rod', rodGeo, matWood));
    handleRod.position.set(0, 0, 0);
    handleOff.add(handleRod);
    rodGeo.dispose();

    // Pemegang tangan getah hiasan bahagian atas (Grip)
    const gripGeo = makeLatheProfile([[L.handleR * 1.15, 0], [L.handleR * 1.15, 0.18 * S], [L.handleR * 0.85, 0.20 * S], [0, 0.20 * S]], 10);
    const handleGrip = makeMesh('broom_handle_grip', gripGeo, matTrim);
    handleGrip.position.set(0, L.handleL * 0.80, 0);
    handleOff.add(handleGrip);
    gripGeo.dispose();

    // 4. Heavy Duty Metal Brace & Bracket (Penyambung logam)
    const socketGeo = makeLatheProfile([[L.jointW * 0.5, 0], [L.jointW * 0.5, 0.05 * S], [L.handleR * 1.25, 0.08 * S], [0, 0.08 * S]], 10);
    const bracketSocket = makeMesh('broom_bracket_socket', socketGeo, matHardware);
    bracketSocket.position.set(0, 0, 0);
    handleOff.add(bracketSocket);
    socketGeo.dispose();

    if (hasMetalBrace) {
        // Bar penyambung berkembar kukuh dari pemegang ke kepala penyapu kiri & kanan
        const braceLX = L.headW * 0.32;
        const braceLY = L.bristleH + L.headH * 0.75;
        const bracePtB_L = [-braceLX, braceLY, 0];
        const bracePtB_R = [braceLX, braceLY, 0];
        const bracePtA = [0, L.bristleH + L.headH + 0.12 * S, 0];

        makeStrutBetween('broom_brace_left', bracePtA, bracePtB_L, L.braceThick, matHardware, { parent: toolPivot, embed: 0.008 * S });
        makeStrutBetween('broom_brace_right', bracePtA, bracePtB_R, L.braceThick, matHardware, { parent: toolPivot, embed: 0.008 * S });
    }

    // 5. Runes Glow Signifier (Tanda neon glow pada teras hadapan penyapu bagi nightMode)
    const gemGeo = makeLatheProfile([[0.015 * S, 0], [0.022 * S, 0.015 * S], [0.012 * S, 0.03 * S], [0, 0.03 * S]], 8);
    const powerGem = makeMesh('broom_rune_gem', gemGeo, matGlow, false);
    powerGem.rotation.x = Math.PI * 0.5;
    powerGem.position.set(0, L.bristleH + L.headH * 0.5, L.headD * 0.505);
    toolPivot.add(powerGem);
    gemGeo.dispose();

    // 6. Sockets & Colliders
    addSocket('handle_top_socket', handleOff, [0, L.handleL, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_signifier'] });
    addAutoCollider(toolPivot, { name: 'col_broom_head', type: 'box', parentNode: toolPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}