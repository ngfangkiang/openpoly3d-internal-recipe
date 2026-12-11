// Asset: tatami_mat_floor | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tatami_mat_floor',
    name: 'Traditional Tatami Mat Floor',
    pack: 'feudal_japan',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_floor', 'walkable_surface'],
    sceneTags: ['feudal_japan', 'interior', 'floor', 'tatami', 'modular', 'cozy', 'dojo'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_straw', options: ['classic_straw', 'golden_autumn', 'mossy_temple'] },
        borderStyle: { type: 'select', group: 'style', default: 'deep_indigo', options: ['deep_indigo', 'imperial_gold', 'noble_black', 'dojo_green'] },
        matArrangement: { type: 'select', group: 'structure', default: 'parallel_four', options: ['parallel_four', 'swirl_four'] },
        matThickness: { type: 'number', group: 'proportion', default: 0.06, min: 0.04, max: 0.10, step: 0.01 },
        showUnderFloorBoard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Classic Dojo Floor', values: { colorway: 'classic_straw', borderStyle: 'deep_indigo', matArrangement: 'parallel_four', matThickness: 0.06, showUnderFloorBoard: true, nightMode: false } },
        compact_min: { label: 'Simple Thin Tatami', values: { colorway: 'classic_straw', borderStyle: 'noble_black', matArrangement: 'parallel_four', matThickness: 0.04, showUnderFloorBoard: false, nightMode: false } },
        grand_max: { label: 'Imperial Gold Swirl', values: { colorway: 'golden_autumn', borderStyle: 'imperial_gold', matArrangement: 'swirl_four', matThickness: 0.08, showUnderFloorBoard: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Evening', values: { colorway: 'classic_straw', borderStyle: 'dojo_green', matArrangement: 'swirl_four', matThickness: 0.06, showUnderFloorBoard: true, nightMode: true } },
        alt_silhouette: { label: 'Ancient Temple Matting', values: { colorway: 'mossy_temple', borderStyle: 'noble_black', matArrangement: 'parallel_four', matThickness: 0.07, showUnderFloorBoard: true, nightMode: false } }
    },
    relatedAssets: ['shoji_sliding_door', 'paper_floor_lantern', 'bonsai_display_plinth', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Resolve and set inputs
    const colorway = pick(options.colorway, ['classic_straw', 'golden_autumn', 'mossy_temple'], 'classic_straw');
    const borderStyle = pick(options.borderStyle, ['deep_indigo', 'imperial_gold', 'noble_black', 'dojo_green'], 'deep_indigo');
    const matArrangement = pick(options.matArrangement, ['parallel_four', 'swirl_four'], 'parallel_four');
    const matThickness = clamp(options.matThickness, 0.04, 0.10, 0.06);
    const showUnderFloorBoard = options.showUnderFloorBoard !== undefined ? Boolean(options.showUnderFloorBoard) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, borderStyle, matArrangement, matThickness, showUnderFloorBoard, nightMode });

    // 2. Palette Definitions
    const PALETTES = {
        classic_straw: { top: '#D9C8A0', base: '#8F8260', wood: '#3D2F22' },
        golden_autumn: { top: '#E3C184', base: '#997D4B', wood: '#2C1D11' },
        mossy_temple: { top: '#A8AF8E', base: '#6B7053', wood: '#241D17' }
    };
    
    const BORDER_PALETTES = {
        deep_indigo: { primary: '#1B2A47', pattern: '#3C527D' },
        imperial_gold: { primary: '#695125', pattern: '#D4AF37' },
        noble_black: { primary: '#1C1C1C', pattern: '#404040' },
        dojo_green: { primary: '#284E3A', pattern: '#528265' }
    };

    const pal = PALETTES[colorway] || PALETTES.classic_straw;
    const bPal = BORDER_PALETTES[borderStyle] || BORDER_PALETTES.deep_indigo;

    const L = strictLayout({
        width: 2.0,
        height: matThickness,
        underBoardThickness: 0.03
    });

    // 3. Materials
    const matMatTop = makeMat('mat_tatami_top', 'organic_skin', {
        color: pal.top,
        roughness: 0.88,
        metalness: 0.01,
        microTexture: true,
        microKind: 'woven_basket',
        normalScale: 0.45
    });

    const matBorder = makeMat('mat_tatami_border', 'cloth_accent', {
        color: bPal.primary,
        roughness: 0.72,
        metalness: 0.05,
        microTexture: true,
        microKind: 'cloth'
    });

    const matBorderEmbroidery = makeMat('mat_tatami_border_trim', 'secondary_trim', {
        color: bPal.pattern,
        roughness: 0.32,
        metalness: borderStyle === 'imperial_gold' ? 0.68 : 0.08,
        hdrMetalness: borderStyle === 'imperial_gold' ? 0.90 : 0.12
    });

    const matUnderWood = makeMat('mat_floor_wood_back', 'wood_natural', {
        color: pal.wood,
        roughness: 0.76,
        metalness: 0.02
    });

    // Style updater for instant skinning swapping
    registerStyleUpdater((applied, { matByName }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_straw;
        const b = BORDER_PALETTES[applied.borderStyle] || BORDER_PALETTES.deep_indigo;

        if (matByName.mat_tatami_top) matByName.mat_tatami_top.color.set(p.top);
        if (matByName.mat_tatami_border) matByName.mat_tatami_border.color.set(b.primary);
        if (matByName.mat_tatami_border_trim) {
            matByName.mat_tatami_border_trim.color.set(b.pattern);
            if (applied.borderStyle === 'imperial_gold') {
                matByName.mat_tatami_border_trim.roughness = 0.32;
                matByName.mat_tatami_border_trim.metalness = 0.68;
            } else {
                matByName.mat_tatami_border_trim.roughness = 0.62;
                matByName.mat_tatami_border_trim.metalness = 0.08;
            }
        }
        if (matByName.mat_floor_wood_back) matByName.mat_floor_wood_back.color.set(p.wood);
    });

    // 4. Base Under-Board
    if (showUnderFloorBoard) {
        const woodBoardGeo = makeRoundedBox(L.width - 0.004, L.underBoardThickness, L.width - 0.004, 0.005, { segments: 1, smoothness: 2.2, flatAxes: ['x', 'z'] });
        const woodBack = markNamedPart(makeMesh('tatami_under_floorboard', woodBoardGeo, matUnderWood));
        woodBack.position.set(0, -L.underBoardThickness * 0.5, 0);
        animGroup.add(woodBack);
        woodBoardGeo.dispose();
    }

    // 5. Individual Tatami Mat builder helper
    function createSingleTatamiMat(name, w, d, h) {
        const group = new THREE.Group();
        group.name = name;

        // Straw cap cushion
        const borderInset = 0.045; // Width of the brocade border band
        const mainW = w - (borderInset * 2.0);
        
        // Weven straw center cap
        const centerGeo = bakeConvexEdgeHighlight(makeRoundedBox(mainW, h, d - 0.004, 0.006, { segments: 1, smoothness: 2.5 }));
        const centerMat = makeMesh(`${name}_center_igusa`, centerGeo, matMatTop);
        centerMat.position.set(0, h * 0.5, 0);
        group.add(centerMat);
        centerGeo.dispose();

        // Brocade side borders (Helps simulate traditional black/blue side cloth trim)
        const borderGeo = bakeConvexEdgeHighlight(makeRoundedBox(borderInset, h + 0.002, d - 0.002, 0.004, { segments: 1, smoothness: 2.0, flatAxes: ['y'] }));
        const embroideryGeo = makeRoundedBox(0.006, h + 0.004, d + 0.002, 0.002, 1, 2.0);

        for (const sgn of [-1, 1]) {
            const sideStr = sgn > 0 ? 'l' : 'r';
            const borderStrip = makeMesh(`${name}_border_${sideStr}`, borderGeo, matBorder);
            borderStrip.position.set(sgn * (w * 0.5 - borderInset * 0.5), (h + 0.002) * 0.5, 0);
            group.add(borderStrip);

            // Fine embroidery accent lines running along side borders
            const embroideryLine = makeMesh(`${name}_embroidery_${sideStr}`, embroideryGeo, matBorderEmbroidery);
            embroideryLine.position.set(sgn * (w * 0.5 - borderInset * 0.5 + 0.008 * sgn), (h + 0.004) * 0.5, 0);
            group.add(embroideryLine);
        }
        borderGeo.dispose();
        embroideryGeo.dispose();

        return group;
    }

    // 6. Mat layout placements
    if (matArrangement === 'parallel_four') {
        // Four identical 2.0m x 0.5m mats laid out parallel-wise
        const matW = 0.5;
        const matL = L.width;
        const singleMatGeoGroup = createSingleTatamiMat('tatami_mat', matW - 0.006, matL, L.height);

        for (let i = 0; i < 4; i++) {
            const matInstance = singleMatGeoGroup.clone();
            matInstance.name = `tatami_unit_${i + 1}`;
            // Position side by side across X
            const posX = -1.0 + (matW * 0.5) + (i * matW);
            matInstance.position.set(posX, 0, 0);
            animGroup.add(matInstance);
        }
    } else {
        // Traditional Swirl Pattern (four standard 1.0m x 0.5m mats swirling, plus central square structures or standard layout)
        // To build a perfect traditional 4-mat layout swirling in a 2m x 2m grid:
        // Mat 1 (North): Horizontal 1.5m mat, Mat 2 (East): Vertical 1.5m mat, etc.
        // For simplicity and perfect 2.0m tile snap, we layout four mats of size 1.5m x 0.5m, leaving a central 1.0m x 1.0m or similar.
        // Let's create four mats of size 2.0m x 0.5m and arrange them in an outer overlapping ring/swirl around the edges!
        const matW = 0.5;
        const matL = L.width;
        const singleMatGeoGroup = createSingleTatamiMat('tatami_mat', matW - 0.006, matL, L.height);

        // Mat 1: Top horizontal (Z = -0.75)
        const m1 = singleMatGeoGroup.clone();
        m1.name = 'tatami_swirl_1';
        m1.rotation.y = Math.PI * 0.5;
        m1.position.set(0, 0, -1.0 + matW * 0.5);
        animGroup.add(m1);

        // Mat 2: Bottom horizontal (Z = 0.75)
        const m2 = singleMatGeoGroup.clone();
        m2.name = 'tatami_swirl_2';
        m2.rotation.y = Math.PI * 0.5;
        m2.position.set(0, 0, 1.0 - matW * 0.5);
        animGroup.add(m2);

        // Mat 3: Left vertical inside the boundary (X = -0.75, Z between -0.5 and 0.5 -> 1.0m x 0.5m mat)
        const leftMatGeo = createSingleTatamiMat('tatami_left_shorter', matW - 0.006, 1.0, L.height);
        const m3 = leftMatGeo.clone();
        m3.name = 'tatami_swirl_3';
        m3.position.set(-1.0 + matW * 0.5, 0, 0);
        animGroup.add(m3);

        // Mat 4: Right vertical inside the boundary (X = 0.75, Z between -0.5 and 0.5 -> 1.0m x 0.5m mat)
        const m4 = leftMatGeo.clone();
        m4.name = 'tatami_swirl_4';
        m4.position.set(1.0 - matW * 0.5, 0, 0);
        animGroup.add(m4);
    }

    // 7. Sockets and Colliders
    addSocket('snap_north', animGroup, [0, 0, -1.0], [0, 0, 0], { accepts: ['feudal_floor', 'modular_wall'] });
    addSocket('snap_south', animGroup, [0, 0, 1.0], [0, Math.PI, 0], { accepts: ['feudal_floor', 'modular_wall'] });
    addSocket('snap_east', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['feudal_floor', 'modular_wall'] });
    addSocket('snap_west', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['feudal_floor', 'modular_wall'] });

    addAutoCollider(animGroup, { name: 'col_tatami_floor', type: 'box', parentNode: animGroup, layer: 'architecture' });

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