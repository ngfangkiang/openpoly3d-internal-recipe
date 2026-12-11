// Asset: broom_and_dustpan | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'broom_and_dustpan',
    name: 'Artisan Broom & Dustpan',
    pack: 'interior',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cleaning_tool', 'household_prop', 'destructible_debris'],
    sceneTags: ['broom', 'dustpan', 'interior', 'cleaning', 'tool', 'rustic', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 35, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cozy_forest', options: ['cozy_forest', 'rustic_amber', 'royal_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        broomHeight: { type: 'number', group: 'proportion', default: 0.85, min: 0.70, max: 1.05, step: 0.05 },
        bristleVolume: { type: 'number', group: 'proportion', default: 0.85, min: 0.65, max: 1.15, step: 0.05 },
        hasBrassBrackets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Cleaning Set', values: { colorway: 'cozy_forest', accentColor: '', broomHeight: 0.85, bristleVolume: 0.85, hasBrassBrackets: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Chibi Hearth Sweep', values: { colorway: 'rustic_amber', accentColor: '', broomHeight: 0.70, bristleVolume: 0.65, hasBrassBrackets: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Master Sweep', values: { colorway: 'royal_navy', accentColor: '', broomHeight: 1.05, bristleVolume: 1.10, hasBrassBrackets: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Phantasmal Hearth Glow', values: { colorway: 'cozy_forest', accentColor: '#00E5FF', broomHeight: 0.85, bristleVolume: 0.90, hasBrassBrackets: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Modern Sweep', values: { colorway: 'rustic_amber', accentColor: '#FF3B6B', broomHeight: 0.80, bristleVolume: 0.75, hasBrassBrackets: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cozy_forest', 'rustic_amber', 'royal_navy'], 'cozy_forest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const broomHeight = clamp(options.broomHeight, 0.70, 1.05, 0.85);
    const bristleVolume = clamp(options.bristleVolume, 0.65, 1.15, 0.85);
    const hasBrassBrackets = options.hasBrassBrackets !== undefined ? Boolean(options.hasBrassBrackets) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, broomHeight, bristleVolume, hasBrassBrackets, nightMode, scale: S });

    const PALETTES = {
        cozy_forest: { wood: '#A47551', frame: '#2E6F40', bristles: '#3B8C5A', metal: '#D4A24C', glow: '#FF9E2C' },
        rustic_amber: { wood: '#6E4726', frame: '#C93B4B', bristles: '#8B5A32', metal: '#B8C4D0', glow: '#FF3B6B' },
        royal_navy: { wood: '#D2B48C', frame: '#1E3F66', bristles: '#2E5B82', metal: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cozy_forest;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totalH: broomHeight * S,
        bristleVol: bristleVolume * S,
        rHandle: 0.015 * S,
        broomHeadW: 0.22 * S,
        broomHeadH: 0.05 * S,
        broomHeadD: 0.07 * S,
        bristleH: 0.11 * S,
        dustpanW: 0.26 * S,
        dustpanH: 0.08 * S,
        dustpanD: 0.24 * S
    });

    // 10-Slot Semantic Materials Setup
    const matWood = makeMat('mat_broom_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matFrame = makeMat('mat_broom_frame', 'primary_surface', { color: pal.frame, roughness: 0.44, metalness: 0.05, microKind: 'rubber' });
    const matBristles = makeMat('mat_broom_bristles', 'cloth_accent', { color: pal.bristles, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_broom_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_broom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cozy_forest;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_broom_wood) matByName.mat_broom_wood.color.set(p.wood);
        if (matByName.mat_broom_frame) matByName.mat_broom_frame.color.set(p.frame);
        if (matByName.mat_broom_bristles) matByName.mat_broom_bristles.color.set(p.bristles);
        if (matByName.mat_broom_metal) matByName.mat_broom_metal.color.set(p.metal);
        if (matByName.mat_broom_glow) {
            matByName.mat_broom_glow.color.set(g);
            setDayEmissive(matByName.mat_broom_glow, g, 0.20);
            setNightEmissive(matByName.mat_broom_glow, g, 1.60);
        }
    });

    // ==========================================
    // Part 1: The Dustpan (Base Container)
    // ==========================================
    // Create a physical hollow dustpan tray using makeRecessedPanel to ensure clean geometry and collision
    const panBaseGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.dustpanW, L.dustpanH, L.dustpanD, 0.02 * S, L.dustpanH * 0.84, 0.008 * S, { upAxis: '+y' })
    );
    const panBaseMesh = markNamedPart(makeMesh('dustpan_tray', panBaseGeo, matFrame));
    panBaseMesh.position.set(0, L.dustpanH * 0.5, 0.02 * S);
    animGroup.add(panBaseMesh);

    // Dustpan front thin wear strip (molded rubber/metal scraper lip)
    const lipGeo = makeRoundedBox(L.dustpanW + 0.004 * S, 0.008 * S, 0.03 * S, 0.003 * S, 1, 2.5);
    const lipMesh = makeMesh('dustpan_lip', lipGeo, matWood);
    lipMesh.position.set(0, 0.004 * S, L.dustpanD * 0.5 + 0.015 * S);
    animGroup.add(lipMesh);

    // Upright hollow tube sleeve at the back of the dustpan to host/nest the broom handle
    const sleeveGeo = makeLatheProfile([
        [L.rHandle * 1.05, 0], [L.rHandle * 1.35, 0], 
        [L.rHandle * 1.25, 0.12 * S], [L.rHandle * 1.02, 0.12 * S]
    ], 12);
    const sleeveMesh = makeMesh('dustpan_sleeve', sleeveGeo, matFrame);
    sleeveMesh.position.set(0, L.dustpanH - 0.01 * S, -L.dustpanD * 0.4);
    animGroup.add(sleeveMesh);

    // Elegant curved metal dustpan handle
    const pA = [0, L.dustpanH, -L.dustpanD * 0.42];
    const pB = [0, L.dustpanH + 0.14 * S, -L.dustpanD * 0.52];
    const panHandleMesh = makeStrutBetween('dustpan_handle_strut', pA, pB, [0.011 * S, 0.009 * S], matMetal);
    animGroup.add(panHandleMesh);

    // Back grip on the handle
    const gripCapGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.014 * S, 0.03 * S], [0, 0.03 * S]], 10);
    const gripCap = makeMesh('dustpan_grip_cap', gripCapGeo, matWood);
    gripCap.position.set(pB[0], pB[1], pB[2]);
    gripCap.rotation.x = -0.4;
    animGroup.add(gripCap);

    // ==========================================
    // Part 2: The Broom (Nested Tool)
    // ==========================================
    // Co-locate the broom sitting beautifully inside the dustpan tray (resting right in the slot)
    const broomX = 0.0;
    const broomY = 0.02 * S;
    const broomZ = -L.dustpanD * 0.2; // Anchored snug inside the pan layout

    const broomGroup = K.makeGroup('broom_nested_assembly');
    broomGroup.position.set(broomX, broomY, broomZ);
    animGroup.add(broomGroup);

    // Long rustic wood broom handle
    const handleGeo = makeLatheProfile([
        [0, 0], [L.rHandle, 0], [L.rHandle, L.totalH - 0.08 * S], [0, L.totalH - 0.08 * S]
    ], 10);
    const handleMesh = markNamedPart(makeMesh('broom_wood_handle', handleGeo, matWood));
    handleMesh.position.set(0, L.bristleH + L.broomHeadH, 0);
    broomGroup.add(handleMesh);

    // Elegant metal hanging loop at the top of the handle
    const hangingLoopGeo = bakeConvexEdgeHighlight(
        makeLatheProfile([[L.rHandle * 0.8, 0], [L.rHandle * 1.15, 0.01 * S], [L.rHandle * 0.7, 0.03 * S], [0, 0.03 * S]], 10)
    );
    const hangingLoop = makeMesh('broom_hanging_loop', hangingLoopGeo, matMetal);
    hangingLoop.position.set(0, L.totalH - 0.08 * S + L.bristleH + L.broomHeadH, 0);
    broomGroup.add(hangingLoop);

    // Elegant little loop ring
    const smallRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const smallRing = makeMesh('broom_metal_ring', smallRingGeo, matMetal);
    smallRing.position.set(0, L.totalH - 0.04 * S + L.bristleH + L.broomHeadH, 0);
    broomGroup.add(smallRing);

    // Glow accents at night
    if (nightMode) {
        const glowDotGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        const glowDot = makeMesh('broom_runic_accent', glowDotGeo, matGlow, false);
        glowDot.position.set(0, L.totalH * 0.5 + L.bristleH, L.rHandle + 0.001 * S);
        broomGroup.add(glowDot);
        glowDotGeo.dispose();
    }

    // Broom wooden block head piece (sculpted beveled block)
    const headBlockGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.broomHeadW, L.broomHeadH, L.broomHeadD, 0.012 * S, 2, 2.5)
    );
    const headBlockMesh = markNamedPart(makeMesh('broom_wood_head', headBlockGeo, matWood));
    headBlockMesh.position.set(0, L.bristleH + L.broomHeadH * 0.5, 0);
    broomGroup.add(headBlockMesh);

    // Structural metal bracket sleeve mounting handle to wood brush block
    if (hasBrassBrackets) {
        const bracketGeo = bakeConvexEdgeHighlight(
            makeLatheProfile([
                [L.rHandle * 1.05, 0], [L.rHandle * 1.45, 0], 
                [L.rHandle * 1.85, 0.04 * S], [L.rHandle * 1.15, 0.04 * S]
            ], 12)
        );
        const bracketMesh = makeMesh('broom_hardware_bracket', bracketGeo, matMetal);
        bracketMesh.position.set(0, L.bristleH + L.broomHeadH - 0.004 * S, 0);
        broomGroup.add(bracketMesh);
    }

    // Coarse cozy sweeping bristles structure
    // We compose the bristles out of tapered extruded layers to simulate stylized thick volumetric fibers
    const bristleBaseW = L.broomHeadW * 0.96;
    const bristleFlareW = L.broomHeadW * 1.12 * L.bristleVol;
    const bristleThickD = L.broomHeadD * 0.88;

    const bristleGeo = makeLatheProfile([
        [0, 0], 
        [bristleFlareW * 0.5, 0], 
        [bristleBaseW * 0.5, L.bristleH], 
        [0, L.bristleH]
    ], 16, null, 42); // Low crease to keep segments distinct & organic
    const bristleMesh = markNamedPart(makeMesh('broom_bristles', bristleGeo, matBristles));
    bristleMesh.position.set(0, 0, 0);
    broomGroup.add(bristleMesh);

    // Decorative trim band securing bristles into the head
    const bandGeo = makeRoundedBox(bristleBaseW + 0.004 * S, 0.016 * S, bristleThickD + 0.004 * S, 0.004 * S, 1, 2.6);
    const bandMesh = makeMesh('broom_bristle_band', bandGeo, matFrame);
    bandMesh.position.set(0, L.bristleH - 0.008 * S, 0);
    broomGroup.add(bandMesh);

    // Sockets for accessories/character hand grips
    addSocket('grip_handheld', broomGroup, [0, L.totalH * 0.6 + L.bristleH, 0], [0, 0, 0], { provides: 'handheld_grip' });
    addSocket('top_stack', animGroup, [0, L.totalH + L.bristleH + 0.1 * S, 0], [0, 0, 0], { accepts: ['prop_small'] });

    // Colliders
    addAutoCollider(animGroup, { name: 'col_broom_set', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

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