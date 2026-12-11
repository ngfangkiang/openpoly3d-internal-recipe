// Asset: pinch_pleat_drapes | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: A premium procedural pinch-pleated drapery set complete with heavy fabric folds, 
// a structural brass curtain rod with ornate end finials, sliding rings, and adjustable draw state.

export const meta = {
    id: 'pinch_pleat_drapes',
    name: 'Pinch Pleat Drapes',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.60, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['surface_placement', 'openable_drawer'],
    sceneTags: ['curtain', 'drapery', 'window_treatment', 'furniture', 'interior', 'fabric', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 38, azimuthDeg: 35, elevationDeg: 15, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_velvet', options: ['royal_velvet', 'emerald_sateen', 'cream_linen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.20, max: 2.20, step: 0.20 },
        heightSpan: { type: 'number', group: 'proportion', default: 2.00, min: 1.60, max: 2.40, step: 0.20 },
        pleatCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 11, step: 2 },
        hasTiebacks: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.3, min: 0.0, max: 0.9, step: 0.1 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Crimson Velvet', values: { colorway: 'royal_velvet', accentColor: '', widthSpan: 1.60, heightSpan: 2.00, pleatCount: 7, hasTiebacks: true, openAmount: 0.3, scale: 1.0 } },
        compact_min: { label: 'Cozy Cottage Linen', values: { colorway: 'cream_linen', accentColor: '', widthSpan: 1.20, heightSpan: 1.60, pleatCount: 5, hasTiebacks: false, openAmount: 0.5, scale: 0.90 } },
        grand_max: { label: 'Grand Emerald Palace', values: { colorway: 'emerald_sateen', accentColor: '', widthSpan: 2.20, heightSpan: 2.40, pleatCount: 9, hasTiebacks: true, openAmount: 0.2, scale: 1.10 } },
        night_or_state: { label: 'Night Sealed Theater', values: { colorway: 'royal_velvet', accentColor: '#FF9E2C', widthSpan: 1.80, heightSpan: 2.10, pleatCount: 7, hasTiebacks: false, openAmount: 0.0, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Open Sateen', values: { colorway: 'emerald_sateen', accentColor: '#00E5FF', widthSpan: 2.00, heightSpan: 2.00, pleatCount: 7, hasTiebacks: true, openAmount: 0.8, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'stylized_treasure_chest', 'golden_medieval_tavern', 'golden_ui_trophy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeSubdividedSheet,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Resolve and set applied parameters
    const colorway = pick(options.colorway, ['royal_velvet', 'emerald_sateen', 'cream_linen'], 'royal_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 2.20, 1.60);
    const heightSpan = clamp(options.heightSpan, 1.60, 2.40, 2.00);
    const pleatCount = clamp(options.pleatCount, 5, 11, 7);
    const hasTiebacks = options.hasTiebacks !== undefined ? Boolean(options.hasTiebacks) : true;
    const openAmount = clamp(options.openAmount, 0.0, 0.9, 0.3);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, heightSpan, pleatCount, hasTiebacks, openAmount, scale: S });

    // 2. Define Warm Master Palette for Chibi aesthetic (60-30-10 rule)
    const PALETTES = {
        royal_velvet: { fabric: '#C93B4B', trim: '#D4A24C', rod: '#A87A30', accent: '#EEF5FB' },
        emerald_sateen: { fabric: '#2E6F40', trim: '#B8C4D0', rod: '#3A414A', accent: '#FF9E2C' },
        cream_linen: { fabric: '#FFF6E5', trim: '#9C6B3F', rod: '#6E4726', accent: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_velvet;
    const highlightGlow = resolveHex(accentColor, pal.accent);

    // 3. Layout computations (hoisted and scaled)
    const L = strictLayout({
        S,
        totalW: widthSpan * S,
        totalH: heightSpan * S,
        rodRadius: 0.016 * S,
        rodOffsetWall: 0.10 * S, // Clearance from wall
        finialRadius: 0.038 * S,
        fabricThick: 0.012 * S,
        pleatDepth: 0.06 * S,
        tiebackH: (heightSpan * 0.40) * S // Height position of tiebacks from bottom
    });

    // 4. Material declarations
    const matFabric = makeMat('mat_curtain_fabric', 'cloth_accent', { 
        color: pal.fabric, 
        roughness: 0.88, 
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_curtain_rod', 'metal_hardware', { 
        color: pal.rod, 
        roughness: 0.26, 
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_curtain_trim', 'metal_hardware', { 
        color: pal.trim, 
        roughness: 0.22, 
        metalness: 0.55 
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_velvet;
        if (matByName.mat_curtain_fabric) matByName.mat_curtain_fabric.color.set(p.fabric);
        if (matByName.mat_curtain_rod) matByName.mat_curtain_rod.color.set(p.rod);
        if (matByName.mat_curtain_trim) matByName.mat_curtain_trim.color.set(p.trim);
    });

    // 5. Construct Rod and Mounting Hardware (Ornate Finials)
    const rodY = L.totalH - L.rodRadius;
    const rodGeo = makeLatheProfile([[L.rodRadius, 0], [L.rodRadius, L.totalW + 0.08 * S]], 12);
    const mainRod = markNamedPart(makeMesh('curtain_rod', rodGeo, matHardware));
    mainRod.rotation.z = -Math.PI / 2;
    mainRod.position.set(-L.totalW * 0.5 - 0.04 * S, rodY, -L.rodOffsetWall);
    animGroup.add(mainRod);

    // Decorative End Finials
    const finialGeo = makeLatheProfile([
        [0, 0], 
        [L.rodRadius, 0.01 * S], 
        [L.finialRadius * 0.7, 0.02 * S], 
        [L.finialRadius, 0.05 * S], 
        [L.finialRadius * 0.4, 0.07 * S], 
        [L.finialRadius * 0.5, 0.09 * S], 
        [0, 0.10 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const finial = makeMesh(`curtain_finial_${tag}`, finialGeo, matTrim);
        finial.rotation.z = sgn * (Math.PI / 2);
        finial.position.set(sgn * (L.totalW * 0.5 + 0.05 * S), rodY, -L.rodOffsetWall);
        animGroup.add(finial);

        // Wall Brackets
        const bracket = makeMesh(`curtain_bracket_${tag}`, makeRoundedBox(0.024 * S, 0.12 * S, L.rodOffsetWall, 0.006 * S, 1, 2.2), matHardware);
        bracket.position.set(sgn * (L.totalW * 0.44 * S), rodY - 0.04 * S, -L.rodOffsetWall * 0.5);
        animGroup.add(bracket);
    }
    rodGeo.dispose();
    finialGeo.dispose();

    // 6. Draw-Mechanisms: Setup Sliding Panel Groups (Left and Right Drapes)
    // Left Drapery Panel Pivot (Prismatic Hinge Slide)
    const panelLimitMax = L.totalW * 0.45; // Max draw width per side
    const activeLeftDraw = openAmount * panelLimitMax;

    const leftPivot = markNamedPart(mountPivotAtLocal('curtain_panel_left_pivot', animGroup, [-L.totalW * 0.5, rodY - L.rodRadius, -L.rodOffsetWall], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, panelLimitMax] }, defaultOpenRatio: openAmount
    }));
    const leftOffset = makeOffsetGroup(leftPivot, 'curtain_panel_left_offset', { pos: [activeLeftDraw, 0, 0] });

    // Right Drapery Panel Pivot
    const activeRightDraw = -openAmount * panelLimitMax;
    const rightPivot = markNamedPart(mountPivotAtLocal('curtain_panel_right_pivot', animGroup, [L.totalW * 0.5, rodY - L.rodRadius, -L.rodOffsetWall], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-panelLimitMax, 0] }, defaultOpenRatio: openAmount
    }));
    const rightOffset = makeOffsetGroup(rightPivot, 'curtain_panel_right_offset', { pos: [activeRightDraw, 0, 0] });

    // 7. Sculpt Procedural Fabric Mesh with Pinch Pleats
    const fabricH = L.totalH - 0.06 * S;
    const panelRelaxedW = L.totalW * 0.48; // Fabric panel target flat span

    // Procedural sheet generator representing pinch pleated folded segments
    const constructPleatedPanel = (isLeft) => {
        // We compress the curtain width dynamically as it opens (accordion fold simulation)
        const currentScaleX = 1.0 - (openAmount * 0.68); // Compresses up to 68%
        const panelWidth = panelRelaxedW * currentScaleX;
        
        // Define wave path for folds using sinusoids + sharp peaks for the pinch pleats
        const stepsX = pleatCount * 4;
        const stepsY = 16;
        
        const waveFunc = (u, v) => {
            const x = u * panelWidth * (isLeft ? 1 : -1);
            const y = -v * fabricH;
            
            // Generate periodic wave modeling the deep hanging pinch pleats
            const waveCycle = u * Math.PI * pleatCount;
            // Introduce sharp "pinch" at the top (v near 0), decaying beautifully to soft waves at the bottom (v near 1)
            const pinchFactor = Math.pow(1.0 - v, 2.5); // Decay fold sharpness downward
            const waveZ = Math.sin(waveCycle) * L.pleatDepth * (0.4 + 0.6 * pinchFactor);
            
            // Apply subtle chibi flare/taper outward towards floor
            const flareX = Math.sin(u * Math.PI * 0.5) * (0.015 * S) * v;
            
            return [x + (isLeft ? flareX : -flareX), y, waveZ];
        };

        const drapeGeo = makeSubdividedSheet(stepsX, stepsY, waveFunc, { centered: false });
        const drapeMesh = makeMesh(`curtain_fabric_mesh_${isLeft ? 'l' : 'r'}`, drapeGeo, matFabric);
        // Turn off shadows on DoubleSided sheets to prevent WebGL/WebGPU artifacting
        drapeMesh.receiveShadow = false;
        
        return drapeMesh;
    };

    // Instantiate and mount left/right fabric panels
    const leftDrape = constructPleatedPanel(true);
    leftOffset.add(leftDrape);

    const rightDrape = constructPleatedPanel(false);
    rightOffset.add(rightDrape);

    // 8. Sliding Curtain Rings (Detailed Chibi Hardware)
    const ringGeo = makeLatheProfile([[L.rodRadius * 1.05, 0], [L.rodRadius * 1.30, 0.003 * S], [L.rodRadius * 1.05, 0.006 * S]], 8);
    const ringSpacingLeft = (panelRelaxedW * (1.0 - openAmount * 0.68)) / (pleatCount - 1);

    for (let i = 0; i < pleatCount; i++) {
        const ringX = i * ringSpacingLeft;
        
        // Left Rings
        const ringL = makeMesh(`curtain_ring_l_${i}`, ringGeo, matTrim);
        ringL.position.set(ringX, L.rodRadius + 0.01 * S, 0);
        leftOffset.add(ringL);

        // Right Rings
        const ringR = makeMesh(`curtain_ring_r_${i}`, ringGeo, matTrim);
        ringR.position.set(-ringX, L.rodRadius + 0.01 * S, 0);
        rightOffset.add(ringR);
    }
    ringGeo.dispose();

    // 9. Ornate Tiebacks (Activated conditionally via structure boolean)
    if (hasTiebacks) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hookX = sgn * (L.totalW * 0.48);
            
            const wallHook = makeMesh(`curtain_tieback_hook_${tag}`, makeRoundedBox(0.018 * S, 0.018 * S, 0.08 * S, 0.004 * S, 1, 2.2), matTrim);
            wallHook.position.set(hookX, L.tiebackH, -L.rodOffsetWall * 0.8);
            
            const bandGeo = makeLatheProfile([[0.008 * S, 0], [0.038 * S, 0.015 * S], [0.008 * S, 0.03 * S]], 10);
            const holdingBand = makeMesh(`curtain_tieback_band_${tag}`, bandGeo, matTrim);
            holdingBand.position.set(sgn * (L.totalW * 0.44), L.tiebackH, -L.rodOffsetWall * 0.5);
            holdingBand.rotation.y = sgn * (Math.PI / 4);
            
            animGroup.add(wallHook, holdingBand);
        }
    }

    // 10. Sockets & Colliders
    addSocket('hanging_ornament_center', animGroup, [0, rodY - 0.02 * S, -L.rodOffsetWall], [0, 0, 0], { accepts: ['prop_small', 'vfx'] });
    addAutoCollider(animGroup, { name: 'col_curtain_wall_box', type: 'box', parentNode: animGroup, layer: 'prop' });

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