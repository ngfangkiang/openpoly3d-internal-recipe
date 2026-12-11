// Asset: end_grain_cutting_board | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama

export const meta = {
    id: 'end_grain_cutting_board',
    name: 'End Grain Cutting Board',
    pack: 'food_pack',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['surface_placement', 'pickup'],
    sceneTags: ['kitchen', 'cooking', 'prop', 'wood', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        woodStyle: { type: 'select', group: 'style', default: 'checker_maple_walnut', options: ['checker_maple_walnut', 'stripe_cherry_oak', 'rustic_mosaic'] },
        boardShape: { type: 'select', group: 'structure', default: 'rectangular', options: ['rectangular', 'rounded_oval'] },
        thickness: { type: 'number', group: 'proportion', default: 0.05, min: 0.03, max: 0.08, step: 0.01 },
        widthSpan: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.52, step: 0.05 },
        depthSpan: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.38, step: 0.04 },
        hasJuiceGroove: { type: 'boolean', group: 'structure', default: true },
        hasSideHandles: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chunky Checker Artisan Board', values: { woodStyle: 'checker_maple_walnut', boardShape: 'rectangular', thickness: 0.05, widthSpan: 0.42, depthSpan: 0.30, hasJuiceGroove: true, hasSideHandles: true, scale: 1.0 } },
        compact_min: { label: 'Compact Herb Board', values: { woodStyle: 'stripe_cherry_oak', boardShape: 'rectangular', thickness: 0.03, widthSpan: 0.32, depthSpan: 0.22, hasJuiceGroove: false, hasSideHandles: false, scale: 0.80 } },
        grand_max: { label: 'Grand Culinary Mosaic Block', values: { woodStyle: 'rustic_mosaic', boardShape: 'rectangular', thickness: 0.08, widthSpan: 0.52, depthSpan: 0.38, hasJuiceGroove: true, hasSideHandles: true, scale: 1.20 } },
        night_or_state: { label: 'Midnight Snack Station', values: { woodStyle: 'checker_maple_walnut', boardShape: 'rounded_oval', thickness: 0.05, widthSpan: 0.42, depthSpan: 0.30, hasJuiceGroove: true, hasSideHandles: false, scale: 1.0 } },
        alt_silhouette: { label: 'Oval Feast Board', values: { woodStyle: 'stripe_cherry_oak', boardShape: 'rounded_oval', thickness: 0.04, widthSpan: 0.48, depthSpan: 0.34, hasJuiceGroove: true, hasSideHandles: true, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_artisan_desk', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodStyle = pick(options.woodStyle, ['checker_maple_walnut', 'stripe_cherry_oak', 'rustic_mosaic'], 'checker_maple_walnut');
    const boardShape = pick(options.boardShape, ['rectangular', 'rounded_oval'], 'rectangular');
    const thickness = clamp(options.thickness, 0.03, 0.08, 0.05);
    const widthSpan = clamp(options.widthSpan, 0.32, 0.52, 0.42);
    const depthSpan = clamp(options.depthSpan, 0.22, 0.38, 0.30);
    const hasJuiceGroove = options.hasJuiceGroove !== undefined ? Boolean(options.hasJuiceGroove) : true;
    const hasSideHandles = options.hasSideHandles !== undefined ? Boolean(options.hasSideHandles) : true;
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ woodStyle, boardShape, thickness, widthSpan, depthSpan, hasJuiceGroove, hasSideHandles, scale: S });

    const WOOD_PALETTES = {
        checker_maple_walnut: { darkWood: '#5A3E29', lightWood: '#E5C49F', foot: '#222222', accent: '#D4A24C' },
        stripe_cherry_oak: { darkWood: '#7C3F2B', lightWood: '#D5A476', foot: '#1C1C1C', accent: '#B8C4D0' },
        rustic_mosaic: { darkWood: '#412C1E', lightWood: '#CBA075', foot: '#2B2B2B', accent: '#D4A24C' }
    };
    const pal = WOOD_PALETTES[woodStyle] || WOOD_PALETTES.checker_maple_walnut;

    const L = strictLayout({
        S,
        boardW: widthSpan * S,
        boardD: depthSpan * S,
        boardH: thickness * S,
        footH: 0.012 * S,
        footR: 0.018 * S
    });

    // Materials
    const matDarkWood = makeMat('mat_board_dark', 'wood_natural', { color: pal.darkWood, roughness: 0.75, metalness: 0.02 });
    const matLightWood = makeMat('mat_board_light', 'wood_natural', { color: pal.lightWood, roughness: 0.70, metalness: 0.02 });
    const matFoot = makeMat('mat_board_feet', 'secondary_trim', { color: pal.foot, roughness: 0.90, metalness: 0.01 });
    const matHandle = makeMat('mat_board_handle', 'metal_hardware', { color: pal.accent, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });

    registerStyleUpdater((applied, { matByName }) => {
        const p = WOOD_PALETTES[applied.woodStyle] || WOOD_PALETTES.checker_maple_walnut;
        if (matByName.mat_board_dark) matByName.mat_board_dark.color.set(p.darkWood);
        if (matByName.mat_board_light) matByName.mat_board_light.color.set(p.lightWood);
        if (matByName.mat_board_feet) matByName.mat_board_feet.color.set(p.foot);
        if (matByName.mat_board_handle) matByName.mat_board_handle.color.set(p.accent);
    });

    const boardBaseGroup = makeOffsetGroup(animGroup, 'board_base_group', { pos: [0, L.footH + L.boardH * 0.5, 0] });

    // Mosaic Block Generation
    const gridX = 10;
    const gridZ = 8;
    const blockW = L.boardW / gridX;
    const blockD = L.boardD / gridZ;
    const blockH = L.boardH;

    for (let x = 0; x < gridX; x++) {
        for (let z = 0; z < gridZ; z++) {
            let isLight = (x + z) % 2 === 0;
            if (woodStyle === 'stripe_cherry_oak') {
                isLight = z % 2 === 0;
            } else if (woodStyle === 'rustic_mosaic') {
                isLight = (x * 3 + z * 7) % 5 < 3;
            }

            const activeMat = isLight ? matLightWood : matDarkWood;
            const px = -L.boardW * 0.5 + blockW * (x + 0.5);
            const pz = -L.boardD * 0.5 + blockD * (z + 0.5);

            let geo;
            if (boardShape === 'rounded_oval') {
                const distToCenter = Math.sqrt((px * px) / ((L.boardW * 0.5) * (L.boardW * 0.5)) + (pz * pz) / ((L.boardD * 0.5) * (L.boardD * 0.5)));
                if (distToCenter > 1.02) continue; // Boundary masking
                geo = makeRoundedBox(blockW * 0.98, blockH, blockD * 0.98, 0.003 * S, 1, 2.1);
            } else {
                geo = makeRoundedBox(blockW * 0.98, blockH, blockD * 0.98, 0.002 * S, 1, 2.1);
            }

            const segment = makeMesh(`block_${x}_${z}`, bakeConvexEdgeHighlight(geo), activeMat);
            segment.position.set(px, 0, pz);
            boardBaseGroup.add(segment);
        }
    }

    // Juice Groove (Decorative trim / Recessed structure on top)
    if (hasJuiceGroove && boardShape === 'rectangular') {
        const grooveW = L.boardW * 0.88;
        const grooveD = L.boardD * 0.84;
        const grooveThick = 0.008 * S;

        for (const sx of [-1, 1]) {
            const sideGrooveX = makeMesh(`groove_x_${sx > 0 ? 'r' : 'l'}`, makeRoundedBox(grooveThick, 0.004 * S, grooveD, 0.001 * S, 1, 2.0), matDarkWood);
            sideGrooveX.position.set(sx * grooveW * 0.5, L.boardH * 0.5 - 0.001 * S, 0);
            boardBaseGroup.add(sideGrooveX);

            const sideGrooveZ = makeMesh(`groove_z_${sx > 0 ? 'f' : 'b'}`, makeRoundedBox(grooveW, 0.004 * S, grooveThick, 0.001 * S, 1, 2.0), matDarkWood);
            sideGrooveZ.position.set(0, L.boardH * 0.5 - 0.001 * S, sx * grooveD * 0.5);
            boardBaseGroup.add(sideGrooveZ);
        }
    }

    // Side Handles (Artisan recess handles or metallic hardware)
    if (hasSideHandles) {
        for (const sx of [-1, 1]) {
            const hSide = sx > 0 ? 'r' : 'l';
            const handleHolder = makeMesh(`handle_plate_${hSide}`, makeRoundedBox(0.012 * S, L.boardH * 0.5, 0.08 * S, 0.004 * S, 1, 2.5), matHandle);
            handleHolder.position.set(sx * (L.boardW * 0.5 + 0.006 * S), 0, 0);

            const gripBar = makeMesh(`handle_grip_${hSide}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.12 * S, 0.004 * S, 1, 2.5), matHandle);
            gripBar.position.set(sx * (L.boardW * 0.5 + 0.018 * S), 0, 0);

            boardBaseGroup.add(handleHolder, gripBar);
        }
    }

    // Rubber Feet (Underneath)
    const footGeo = makeLatheProfile([[0.008 * S, 0], [L.footR, L.footH * 0.4], [L.footR * 0.7, L.footH], [0, L.footH]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`board_foot_${tag}`, footGeo, matFoot);
            foot.position.set(sx * (L.boardW * 0.42), 0, sz * (L.boardD * 0.40));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Sockets for items/props placement
    addSocket('top_surface', boardBaseGroup, [0, L.boardH * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_board_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}