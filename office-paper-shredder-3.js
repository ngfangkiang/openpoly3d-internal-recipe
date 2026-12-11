// Asset: office_paper_shredder | Pack: office_tech | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'office_paper_shredder',
    name: 'Office Paper Shredder',
    pack: 'office_tech',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['office_shredder', 'power_switch', 'scrap_basket'],
    sceneTags: ['shredder', 'office', 'tech', 'machinery', 'prop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'executive_slate', options: ['executive_slate', 'retro_cream', 'cyberpunk_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basketFullness: { type: 'number', group: 'proportion', default: 0.20, min: 0.0, max: 1.0, step: 0.10 },
        shredderState: { type: 'select', group: 'state', default: 'idle', options: ['idle', 'shredding', 'jammed', 'off'] },
        hasPaperFeed: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Executive Slate Shredder', values: { colorway: 'executive_slate', accentColor: '', basketFullness: 0.20, shredderState: 'idle', hasPaperFeed: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Empty Bin', values: { colorway: 'retro_cream', accentColor: '', basketFullness: 0.0, shredderState: 'off', hasPaperFeed: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Stuffed Industrial Feed', values: { colorway: 'cyberpunk_mint', accentColor: '', basketFullness: 0.90, shredderState: 'shredding', hasPaperFeed: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Active Night Shred', values: { colorway: 'executive_slate', accentColor: '#00E5FF', basketFullness: 0.50, shredderState: 'shredding', hasPaperFeed: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jammed Alert Station', values: { colorway: 'retro_cream', accentColor: '#FF3B6B', basketFullness: 0.70, shredderState: 'jammed', hasPaperFeed: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'golden_steam_turbine_gear', 'stylized_treasure_chest', 'golden_ui_trophy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['executive_slate', 'retro_cream', 'cyberpunk_mint'], 'executive_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basketFullness = clamp(options.basketFullness, 0.0, 1.0, 0.20);
    const shredderState = pick(options.shredderState, ['idle', 'shredding', 'jammed', 'off'], 'idle');
    const hasPaperFeed = options.hasPaperFeed !== undefined ? Boolean(options.hasPaperFeed) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basketFullness, shredderState, hasPaperFeed, nightMode, scale: S });

    // Custom Color Palettes supporting the Pop Mart/Vinyl Art direction
    const PALETTES = {
        executive_slate: { housing: '#3A414A', trim: '#B8C4D0', glass: '#4A5260', paper: '#EEF5FB', glow: '#00E5FF' },
        retro_cream: { housing: '#FFF6E5', trim: '#D4A24C', glass: '#8FD3F4', paper: '#FFFEEA', glow: '#FF9E2C' },
        cyberpunk_mint: { housing: '#2E6F40', trim: '#EEF5FB', glass: '#FF3B6B', paper: '#E2C285', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.executive_slate;

    // Map Shredder State to status beacon colors
    let stateGlowColor = pal.glow;
    if (shredderState === 'shredding') stateGlowColor = '#3FB950'; // Safe operating Green
    if (shredderState === 'jammed') stateGlowColor = '#C93B4B'; // Jam alert Red
    if (shredderState === 'off') stateGlowColor = '#22262E'; // Dim/Off state
    const glowHex = resolveHex(accentColor, stateGlowColor);

    const L = strictLayout({
        S,
        shredderW: 0.44 * S,
        shredderH: 0.62 * S,
        shredderD: 0.36 * S,
        headH: 0.16 * S,
        basketH: 0.46 * S,
        rimThick: 0.02 * S
    });

    // Materials definition complying with standard roughness spread requirements
    const matHousing = makeMat('mat_shred_housing', 'primary_surface', { color: pal.housing, roughness: 0.42, metalness: 0.05, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_shred_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_shred_glass', 'glass_clear', { color: pal.glass, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.65 });
    const matPaper = makeMat('mat_shred_paper', 'cloth_accent', { color: pal.paper, roughness: 0.88, metalness: 0.01 });
    const matGlow = makeMat('mat_shred_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode && shredderState !== 'off' ? 1.6 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.executive_slate;
        let dynamicGlow = p.glow;
        if (applied.shredderState === 'shredding') dynamicGlow = '#3FB950';
        if (applied.shredderState === 'jammed') dynamicGlow = '#C93B4B';
        if (applied.shredderState === 'off') dynamicGlow = '#22262E';
        const g = rHex(applied.accentColor, dynamicGlow);

        if (matByName.mat_shred_housing) matByName.mat_shred_housing.color.set(p.housing);
        if (matByName.mat_shred_trim) matByName.mat_shred_trim.color.set(p.trim);
        if (matByName.mat_shred_glass) matByName.mat_shred_glass.color.set(p.glass);
        if (matByName.mat_shred_paper) matByName.mat_shred_paper.color.set(p.paper);
        if (matByName.mat_shred_glow) {
            matByName.mat_shred_glow.color.set(g);
            setDayEmissive(matByName.mat_shred_glow, g, 0.35);
            setNightEmissive(matByName.mat_shred_glow, g, 1.6);
        }
    });

    // 1. Lower Scrap Basket (Transparent/Glass design to visualize contents)
    const basketMesh = markNamedPart(makeMesh('shred_basket', makeRecessedPanel(L.shredderW - 0.02 * S, L.basketH, L.shredderD - 0.02 * S, 0.018 * S, 0.012 * S, 0.008 * S, { upAxis: '+y' }), matGlass));
    basketMesh.position.set(0, L.basketH * 0.5, 0);
    animGroup.add(basketMesh);

    // 2. Interior Shredded Paper Pile (Visualized inside the basket)
    if (basketFullness > 0.0) {
        const fillHeight = L.basketH * 0.95 * basketFullness;
        const shredPileGeo = makeRoundedBox(L.shredderW * 0.84, fillHeight, L.shredderD * 0.84, 0.024 * S, 2, 2.3);
        const shredPile = makeMesh('shred_paper_pile', shredPileGeo, matPaper);
        shredPile.position.set(0, fillHeight * 0.5 + 0.01 * S, 0);
        animGroup.add(shredPile);
    }

    // 3. Main Mechanical/Engine Shredder Head (Placed securely on top of the basket)
    const headMesh = markNamedPart(makeMesh('shred_head_unit', bakeConvexEdgeHighlight(makeRoundedBox(L.shredderW, L.headH, L.shredderD, 0.022 * S, 2, 2.5)), matHousing));
    headMesh.position.set(0, L.basketH + L.headH * 0.5, 0);
    animGroup.add(headMesh);

    // Structural Trim/Bezels for high fidelity
    const headTrim = makeMesh('shred_head_rim', makeRoundedBox(L.shredderW + 0.012 * S, 0.024 * S, L.shredderD + 0.012 * S, 0.008 * S, 1, 2.6), matTrim);
    headTrim.position.set(0, L.basketH, 0);
    animGroup.add(headTrim);

    // 4. Paper Entry Slot details on the top cover
    const slotBezel = makeMesh('shred_entry_bezel', makeRecessedPanel(0.28 * S, 0.018 * S, 0.06 * S, 0.010 * S, 0.006 * S, 0.003 * S, { upAxis: '+y' }), matTrim);
    slotBezel.position.set(0, L.basketH + L.headH, 0.02 * S);
    animGroup.add(slotBezel);

    // Feed rollers inside slot
    const rollerGeo = makeLatheProfile([[0.008 * S, 0], [0.008 * S, 0.22 * S], [0, 0.22 * S]], 10);
    rollerGeo.rotateZ(Math.PI * 0.5);
    const roller1 = makeMesh('shred_roller_fwd', rollerGeo, matTrim);
    roller1.position.set(-0.11 * S, L.basketH + L.headH - 0.005 * S, 0.01 * S);
    const roller2 = makeMesh('shred_roller_aft', rollerGeo, matTrim);
    roller2.position.set(-0.11 * S, L.basketH + L.headH - 0.005 * S, 0.03 * S);
    animGroup.add(roller1, roller2);
    rollerGeo.dispose();

    // 5. Functional Paper Feed (Animated active paper feeding)
    if (hasPaperFeed && shredderState !== 'off') {
        const paperSheetGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.006 * S, 0.002 * S, 1, 2.15);
        const paperSheet = makeMesh('shred_feeding_paper', paperSheetGeo, matPaper);
        // Slightly tilt and feed into slot
        paperSheet.rotation.x = -0.15;
        paperSheet.position.set(0, L.basketH + L.headH + 0.06 * S, 0.025 * S);
        animGroup.add(paperSheet);
    }

    // 6. Rotary Mechanism / Power Dial (Hinged Pivot implementation)
    const dialPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0.14 * S, L.basketH + L.headH + 0.006 * S, -0.10 * S], {
        role: 'rotary_switch', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const dialKnob = makeMesh('shred_power_dial', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.016 * S], [0, 0.016 * S]], 12), matTrim);
    dialPivot.add(dialKnob);

    const dialIndicator = makeMesh('shred_dial_indicator', makeRoundedBox(0.006 * S, 0.018 * S, 0.02 * S, 0.002 * S, 1, 2.6), matHousing);
    dialIndicator.position.set(0, 0.008 * S, 0.018 * S);
    dialPivot.add(dialIndicator);

    // 7. Decals and Status Screens
    const matUiScreen = makeCanvasDecal('mat_shred_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.fillText('SYS ACTIVE', 25, 45, w - 50);

        ctx2d.font = '22px sans-serif';
        ctx2d.fillStyle = glowHex;
        ctx2d.fillText(`STATE: ${shredderState.toUpperCase()}`, 25, 80, w - 50);
        ctx2d.fillText(`CAP: ${Math.round(basketFullness * 100)}%`, 25, 110, w - 50);
    }, { width: 256, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.4 });

    mountSurfaceDecal('shred_ui_screen', headMesh, matUiScreen, [0.15 * S, 0.12 * S], { face: '+z', offsetUV: [-0.08 * S, 0.02 * S], surfaceOffset: 0.006 * S, parent: animGroup });

    // Warning / Danger stripes on the chassis
    const matHazardStripes = makeCanvasDecal('mat_shred_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F4C6A8'; // Warm alert gold
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#3A414A';
        for (let i = 0; i < w * 2; i += 60) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 30, 0);
            ctx2d.lineTo(i - 30, h);
            ctx2d.lineTo(i - 60, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 64 });
    mountSurfaceDecal('shred_hazard_trim', headMesh, matHazardStripes, [0.38 * S, 0.025 * S], { face: '+z', offsetUV: [0.0 * S, -0.05 * S], surfaceOffset: 0.006 * S, parent: animGroup });

    // 8. Status Light / Beacon
    const lightBeacon = makeMesh('shred_status_led', new THREE.SphereGeometry(0.014 * S, 8, 8), matGlow, false);
    lightBeacon.position.set(-0.14 * S, L.basketH + L.headH + 0.004 * S, -0.10 * S);
    animGroup.add(lightBeacon);

    // Decorative support wheels/feet on base
    const footGeo = makeRoundedBox(0.04 * S, 0.024 * S, 0.04 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`shred_caster_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(sx * (L.shredderW * 0.42), 0.012 * S, sz * (L.shredderD * 0.42));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Setup standardized Sockets and Colliders
    addSocket('paper_feed_slot', animGroup, [0, L.basketH + L.headH, 0.02 * S], [0, 0, 0], { accepts: ['paper_roll', 'document_sheet'] });
    addSocket('interior_basket_socket', animGroup, [0, 0.02 * S, 0], [0, 0, 0], { accepts: ['shredder_lubricant', 'office_scrap'] });
    addAutoCollider(animGroup, { name: 'col_shredder_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}