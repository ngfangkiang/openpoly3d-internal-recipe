// Asset: chibi_pruning_shears | Pack: farm | OpenPoly3D V1.0 Recipe
// Description: Stylized mechanical pruning shears with a functional central spring, hinge pivot, and high-contrast vinyl grips.

export const meta = {
    id: 'chibi_pruning_shears',
    name: 'Chibi Pruning Shears',
    pack: 'farm',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'handheld_tool', 'usable_prop', 'kinetic_trigger'],
    sceneTags: ['tool', 'gardening', 'farm', 'shears', 'pruning', 'mechanical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_ranger', options: ['forest_ranger', 'cherry_blossom', 'royal_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        jawOpenAmount: { type: 'number', group: 'structure', default: 0.35, min: 0.0, max: 0.8, step: 0.1 },
        handleLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.52, step: 0.05 },
        hasSafetyLatch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Bypass Shears', values: { colorway: 'forest_ranger', accentColor: '', jawOpenAmount: 0.35, handleLength: 0.42, hasSafetyLatch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Bud Trimmer', values: { colorway: 'cherry_blossom', accentColor: '', jawOpenAmount: 0.0, handleLength: 0.32, hasSafetyLatch: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Orchard Lopper', values: { colorway: 'royal_gilded', accentColor: '', jawOpenAmount: 0.7, handleLength: 0.52, hasSafetyLatch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Trimmer', values: { colorway: 'forest_ranger', accentColor: '#00E5FF', jawOpenAmount: 0.4, handleLength: 0.42, hasSafetyLatch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Duty Anvil Shears', values: { colorway: 'royal_gilded', accentColor: '#FF9E2C', jawOpenAmount: 0.5, handleLength: 0.46, hasSafetyLatch: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gardening_wheelbarrow', 'watering_can_chibi', 'flower_pot_cluster', 'harvest_basket_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options
    const colorway = pick(options.colorway, ['forest_ranger', 'cherry_blossom', 'royal_gilded'], 'forest_ranger');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const jawOpenAmount = clamp(options.jawOpenAmount, 0.0, 0.8, 0.35);
    const handleLength = clamp(options.handleLength, 0.32, 0.52, 0.42);
    const hasSafetyLatch = options.hasSafetyLatch !== undefined ? Boolean(options.hasSafetyLatch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, jawOpenAmount, handleLength, hasSafetyLatch, nightMode, scale: S });

    // Design Palettes (Chibi / Pop Mart 60-30-10 proportions)
    const PALETTES = {
        forest_ranger: { grip: '#2E6F40', steel: '#B8C4D0', hardware: '#3A414A', accent: '#D4A24C', glow: '#FF9E2C' },
        cherry_blossom: { grip: '#FF8A80', steel: '#EEF5FB', hardware: '#525964', accent: '#FFF6E5', glow: '#FF3B6B' },
        royal_gilded: { grip: '#3A2838', steel: '#D4A24C', hardware: '#2C313A', accent: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_ranger;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Strict physical layout scaling
    const L = strictLayout({
        S,
        totalH: 0.58 * S,
        pivotY: 0.32 * S, // Center point of shear rotation
        gripL: handleLength * S,
        gripR: 0.032 * S,
        bladeL: 0.22 * S,
        bladeW: 0.052 * S,
        bladeThick: 0.024 * S,
        springR: 0.026 * S,
        boltSize: 0.022 * S
    });

    // Material setups with exact 5-tier roughness spreads
    const matGrip = makeMat('mat_shear_grip', 'primary_surface', { color: pal.grip, roughness: 0.45, metalness: 0.06, microKind: 'rubber' });
    const matSteel = makeMat('mat_shear_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matHardware = makeMat('mat_shear_hw', 'metal_hardware', { color: pal.hardware, roughness: 0.32, metalness: 0.50, hdrMetalness: 0.84 });
    const matAccent = makeMat('mat_shear_accent', 'secondary_trim', { color: pal.accent, roughness: 0.22, metalness: 0.55 });
    const matEmissive = makeMat('mat_shear_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    // Register real-time hot-reloading updates
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_ranger;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shear_grip) matByName.mat_shear_grip.color.set(p.grip);
        if (matByName.mat_shear_steel) matByName.mat_shear_steel.color.set(p.steel);
        if (matByName.mat_shear_hw) matByName.mat_shear_hw.color.set(p.hardware);
        if (matByName.mat_shear_accent) matByName.mat_shear_accent.color.set(p.accent);
        if (matByName.mat_shear_glow) {
            matByName.mat_shear_glow.color.set(g);
            setDayEmissive(matByName.mat_shear_glow, g, 0.2);
            setNightEmissive(matByName.mat_shear_glow, g, 1.5);
        }
    });

    // Assembly Root Offset Base Group (Lifts base pivot to rest flat on y = 0)
    const baseOffset = makeOffsetGroup(animGroup, 'shear_base_offset', { pos: [0, L.pivotY, 0] });

    // Center Joint Bolt (The physical pivot core)
    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boltSize * 2.2, L.boltSize * 0.8, L.boltSize * 2.2, 0.006 * S, 2, 2));
    const mainBolt = makeMesh('center_pivot_bolt', boltGeo, matHardware);
    baseOffset.add(mainBolt);
    boltGeo.dispose();

    // Small decorative core gem inside the pivot bolt
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.boltSize * 0.5, L.boltSize * 0.5, L.boltSize * 0.4, 8)));
    const boltGem = makeMesh('pivot_core_gem', gemGeo, matEmissive);
    boltGem.rotation.x = Math.PI / 2;
    boltGem.position.set(0, 0, L.boltSize * 0.42);
    baseOffset.add(boltGem);
    gemGeo.dispose();

    // -------------------------------------------------------------
    // LEFT SIDE: Handle (Lower) & Blade (Upper cutting beak)
    // -------------------------------------------------------------
    const leftAngle = jawOpenAmount * 24 * (Math.PI / 180);
    const leftPivot = markNamedPart(makeBonePivot('hinge_l_pivot', baseOffset, [0, 0, 0], {
        role: 'kinetic_trigger', kind: 'hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 45] }
    }));
    const leftOffset = makeOffsetGroup(leftPivot, 'hinge_l_offset', { rot: [0, 0, leftAngle] });

    // LEFT BLADE (Curves up and forward)
    const bladeLGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [-0.015 * S, L.bladeL * 0.3],
        [-0.038 * S, L.bladeL * 0.7],
        [-0.048 * S, L.bladeL],
        [-0.024 * S, L.bladeL],
        [0.015 * S, L.bladeL * 0.5],
        [0.012 * S, 0]
    ], L.bladeThick, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const leftBladeMesh = makeMesh('blade_left', bladeLGeo, matSteel);
    leftOffset.add(leftBladeMesh);
    bladeLGeo.dispose();

    // LEFT HANDLE (Lower tang + rubberized handle sleeve)
    const handleLGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, 0],
        [-0.024 * S, -L.gripL * 0.3],
        [-0.045 * S, -L.gripL * 0.85],
        [-0.024 * S, -L.gripL],
        [0.012 * S, -L.gripL * 0.5],
        [0.012 * S, 0]
    ], L.bladeThick * 1.1, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const leftHandleMesh = makeMesh('handle_steel_left', handleLGeo, matSteel);
    leftOffset.add(leftHandleMesh);
    handleLGeo.dispose();

    // Left Grip Sleeve (Vinyl/Rubber outer handle)
    const gripLGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripR * 2.1, L.gripL * 0.72, L.gripR * 2.3, 0.012 * S, 3, 2.5));
    const leftGripMesh = makeMesh('grip_sleeve_left', gripLGeo, matGrip);
    leftGripMesh.position.set(-0.026 * S, -L.gripL * 0.6, 0);
    leftGripMesh.rotation.z = 0.06;
    leftOffset.add(leftGripMesh);
    gripLGeo.dispose();

    // -------------------------------------------------------------
    // RIGHT SIDE: Handle (Upper) & Blade (Anvil bypass hook)
    // -------------------------------------------------------------
    const rightAngle = -jawOpenAmount * 24 * (Math.PI / 180);
    const rightPivot = markNamedPart(makeBonePivot('hinge_r_pivot', baseOffset, [0, 0, 0], {
        role: 'kinetic_trigger', kind: 'hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-45, 0] }
    }));
    const rightOffset = makeOffsetGroup(rightPivot, 'hinge_r_offset', { rot: [0, 0, rightAngle] });

    // RIGHT BLADE (Deep curved anvil bypass hook)
    const bladeRGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [0.018 * S, L.bladeL * 0.25],
        [0.042 * S, L.bladeL * 0.65],
        [0.032 * S, L.bladeL * 0.95],
        [0.014 * S, L.bladeL * 0.75],
        [-0.012 * S, L.bladeL * 0.3],
        [-0.010 * S, 0]
    ], L.bladeThick * 0.85, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const rightBladeMesh = makeMesh('blade_right', bladeRGeo, matSteel);
    rightBladeMesh.position.z = L.bladeThick * 0.35; // Slipped slightly forward for bypass shearing
    rightOffset.add(rightBladeMesh);
    bladeRGeo.dispose();

    // RIGHT HANDLE
    const handleRGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0],
        [0.024 * S, -L.gripL * 0.3],
        [0.045 * S, -L.gripL * 0.85],
        [0.024 * S, -L.gripL],
        [-0.012 * S, -L.gripL * 0.5],
        [-0.012 * S, 0]
    ], L.bladeThick * 1.1, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const rightHandleMesh = makeMesh('handle_steel_right', handleRGeo, matSteel);
    rightOffset.add(rightHandleMesh);
    handleRGeo.dispose();

    // Right Grip Sleeve
    const gripRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripR * 2.1, L.gripL * 0.72, L.gripR * 2.3, 0.012 * S, 3, 2.5));
    const rightGripMesh = makeMesh('grip_sleeve_right', gripRGeo, matGrip);
    rightGripMesh.position.set(0.026 * S, -L.gripL * 0.6, 0);
    rightGripMesh.rotation.z = -0.06;
    rightOffset.add(rightGripMesh);
    gripRGeo.dispose();

    // -------------------------------------------------------------
    // TERTIARY DETAIL: Volute Spring (Spans between left & right handles)
    // -------------------------------------------------------------
    // Helical compression spring simulated with high-contrast metallic segments
    const springGroup = makeOffsetGroup(baseOffset, 'volute_spring_group', { pos: [0, -L.gripL * 0.28, 0] });
    const numCoils = 4;
    for (let i = 0; i < numCoils; i++) {
        const hY = (i - (numCoils - 1) / 2) * (0.018 * S);
        const coilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.springR * 2.4, 0.010 * S, L.springR * 2.4, 0.003 * S, 2, 2));
        const coil = makeMesh(`spring_coil_${i}`, coilGeo, matAccent);
        coil.position.set(0, hY, 0);
        coil.rotation.z = 0.08 * (i % 2 === 0 ? 1 : -1);
        springGroup.add(coil);
        coilGeo.dispose();
    }

    // Central core pin keeping the spring aligned
    const corePinGeo = new THREE.CylinderGeometry(L.springR * 0.35, L.springR * 0.35, 0.09 * S, 8);
    const corePin = makeMesh('spring_core_pin', corePinGeo, matHardware);
    springGroup.add(corePin);
    corePinGeo.dispose();

    // -------------------------------------------------------------
    // SAFETY LATCH (Optional component)
    // -------------------------------------------------------------
    if (hasSafetyLatch) {
        const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.045 * S, 0.008 * S, 0.003 * S, 2, 2));
        const latch = makeMesh('safety_latch_lever', latchGeo, matHardware);
        latch.position.set(-0.018 * S, -L.gripL * 0.52, L.bladeThick * 0.6);
        latch.rotation.z = 0.45;
        leftOffset.add(latch);
        latchGeo.dispose();

        const latchCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.010 * S, 0.003 * S, 2, 2));
        const latchCatch = makeMesh('safety_latch_catch', latchCatchGeo, matHardware);
        latchCatch.position.set(0.018 * S, -L.gripL * 0.52, L.bladeThick * 0.6);
        rightOffset.add(latchCatch);
        latchCatchGeo.dispose();
    }

    // -------------------------------------------------------------
    // DECALS & BRANDING (Vinyl Brand Sticker)
    // -------------------------------------------------------------
    const decalMat = makeCanvasDecal('mat_brand_sticker', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(15, 15, w - 30, h - 30);
        
        ctx2d.fillStyle = pal.hardware;
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RYBY', w * 0.5, h * 0.5, w - 40); // Royal bypass branding
    }, { width: 256, height: 256, roughness: 0.35, metalness: 0.1 });

    mountSurfaceDecal('brand_sticker_left', leftGripMesh, decalMat, [L.gripR * 1.6, L.gripR * 1.6], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: leftOffset
    });

    // -------------------------------------------------------------
    // RIGGING & SYSTEM SOCKETS
    // -------------------------------------------------------------
    // Hardware socket connections
    addSocket('grip_hand_l', leftGripMesh, [0, 0, 0], [0, 0, 0], { provides: 'handheld_tool' });
    addSocket('blade_tip_fx', leftOffset, [0, L.bladeL, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    // Rig Colliders
    addAutoCollider(animGroup, { name: 'col_shears_left', type: 'capsule', axis: 'y', parentNode: leftGripMesh, layer: 'equipment' });
    addAutoCollider(animGroup, { name: 'col_shears_right', type: 'capsule', axis: 'y', parentNode: rightGripMesh, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-center',
        rigMetrics: {}
    });
}