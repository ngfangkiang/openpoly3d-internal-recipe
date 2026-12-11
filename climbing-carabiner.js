// Asset: climbing_carabiner | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (Loot/Interactive Tool) | Default rigClass: static_diorama

export const meta = {
    id: 'climbing_carabiner',
    name: 'Heavy Duty Carabiner',
    pack: 'camping_outdoor',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'climbing_gear'],
    sceneTags: ['carabiner', 'clip', 'climbing', 'outdoor', 'hardware', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 35, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateStyle: { type: 'select', group: 'structure', default: 'wire_gate', options: ['solid_gate', 'wire_gate', 'screw_lock'] },
        thickness: { type: 'number', group: 'proportion', default: 0.024, min: 0.018, max: 0.032, step: 0.002 },
        isOpen: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Explorer Clip', values: { rarity: 'rare', accentColor: '', gateStyle: 'wire_gate', thickness: 0.024, isOpen: false, scale: 1.0 } },
        compact_min: { label: 'Micro Carabiner', values: { rarity: 'common', accentColor: '', gateStyle: 'solid_gate', thickness: 0.018, isOpen: false, scale: 0.80 } },
        grand_max: { label: 'Rescue D-Ring', values: { rarity: 'epic', accentColor: '', gateStyle: 'screw_lock', thickness: 0.032, isOpen: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Rescue Clip', values: { rarity: 'epic', accentColor: '#00E5FF', gateStyle: 'wire_gate', thickness: 0.026, isOpen: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical Matte Black', values: { rarity: 'common', accentColor: '#3A414A', gateStyle: 'screw_lock', thickness: 0.024, isOpen: false, scale: 1.0 } }
    },
    relatedAssets: ['climbing_helmet', 'outdoor_backpack', 'tactical_harness', 'survival_rope_bundle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeTaperedTube, makeRoundedBox, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options with strict validation
    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateStyle = pick(options.gateStyle, ['solid_gate', 'wire_gate', 'screw_lock'], 'wire_gate');
    const thickness = clamp(options.thickness, 0.018, 0.032, 0.024);
    const isOpen = Boolean(options.isOpen);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, gateStyle, thickness, isOpen, scale: S });

    const PALETTES = {
        common: { body: '#7A828E', gate: '#B8C4D0', trim: '#3A414A' },
        rare: { body: '#C93B4B', gate: '#EEF5FB', trim: '#2E333B' },
        epic: { body: '#D4A24C', gate: '#FF8A80', trim: '#1E2229' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const bodyHex = resolveHex(accentColor, pal.body);

    const L = strictLayout({
        S,
        totalH: 0.32 * S,
        totalW: 0.20 * S,
        rTube: thickness * S,
        backBarX: -0.09 * S,
        gateSideX: 0.07 * S,
        spineOffsetZ: 0.0
    });

    // PBR Roughness Ladder Materials
    const matBody = makeMat('mat_carabiner_body', 'primary_surface', {
        color: bodyHex,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matGate = makeMat('mat_carabiner_gate', 'metal_hardware', {
        color: pal.gate,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_carabiner_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.35,
        metalness: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const b = rHex(applied.accentColor, p.body);
        if (matByName.mat_carabiner_body) matByName.mat_carabiner_body.color.set(b);
        if (matByName.mat_carabiner_gate) matByName.mat_carabiner_gate.color.set(p.gate);
        if (matByName.mat_carabiner_trim) matByName.mat_carabiner_trim.color.set(p.trim);
    });

    // Outer Main Spine / Body Profile (D-Shape/Modified-D)
    // Structured in a single sweep for visual consistency and zero overlapping artifacts
    const mainBodyPts = [
        [L.gateSideX - 0.015 * S, 0.25 * S, 0], // Top Nose Nose Hook start
        [L.gateSideX - 0.04 * S, 0.29 * S, 0],
        [0.0 * S, 0.31 * S, 0],               // Top arch
        [L.backBarX + 0.03 * S, 0.29 * S, 0], // Top-back transition
        [L.backBarX, 0.24 * S, 0],            // Back spine top
        [L.backBarX, 0.08 * S, 0],            // Back spine bottom
        [L.backBarX + 0.04 * S, 0.02 * S, 0], // Bottom-back transition
        [0.0 * S, 0.01 * S, 0],               // Bottom arch
        [L.gateSideX - 0.02 * S, 0.04 * S, 0]  // Bottom hinge pivot zone
    ];

    const bodyGeo = bakeConvexEdgeHighlight(makeTaperedTube(mainBodyPts, L.rTube, 12, 8, { closed: false }));
    const spineMesh = makeMesh('carabiner_spine', bodyGeo, matBody);
    animGroup.add(markNamedPart(spineMesh));
    bodyGeo.dispose();

    // Top Nose Hook (Latch Socket)
    const nosePts = [
        [L.gateSideX - 0.015 * S, 0.25 * S, 0],
        [L.gateSideX - 0.010 * S, 0.24 * S, 0],
        [L.gateSideX - 0.012 * S, 0.21 * S, 0]
    ];
    const noseGeo = makeTaperedTube(nosePts, L.rTube * 0.85, 8, 6, { closed: false });
    const noseMesh = makeMesh('carabiner_nose_hook', noseGeo, matBody);
    animGroup.add(noseMesh);
    noseGeo.dispose();

    // Hinge Joint Cover (Bottom Hinge Plate)
    const hingeBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.05 * S, L.rTube * 2.2, 0.008 * S, 1, 2.5));
    const hingeMesh = makeMesh('carabiner_hinge_plate', hingeBoxGeo, matTrim);
    hingeMesh.position.set(L.gateSideX - 0.02 * S, 0.04 * S, 0);
    animGroup.add(hingeMesh);
    hingeBoxGeo.dispose();

    // Hinge Pivot Pin
    const pinGeo = makeLatheProfile([
        [0, -L.rTube * 1.2], [L.rTube * 0.4, -L.rTube * 1.2],
        [L.rTube * 0.4, L.rTube * 1.2], [0, L.rTube * 1.2]
    ], 10);
    const pinMesh = makeMesh('carabiner_hinge_pin', pinGeo, matGate);
    pinMesh.position.set(L.gateSideX - 0.02 * S, 0.04 * S, 0);
    pinMesh.rotation.x = Math.PI / 2;
    animGroup.add(pinMesh);
    pinGeo.dispose();

    // Dynamic Gate Assembly
    const gateRot = isOpen ? -0.45 : 0.0; // Open rotation around hinge pin
    const gatePivot = new THREE.Group();
    gatePivot.name = 'gate_pivot';
    gatePivot.position.set(L.gateSideX - 0.02 * S, 0.04 * S, 0);
    gatePivot.rotation.z = gateRot;
    animGroup.add(gatePivot);

    if (gateStyle === 'wire_gate') {
        // Wire Gate - Two loop arms meeting at the top hook
        const wireRadius = L.rTube * 0.28;
        const leftWirePts = [
            [0, 0, -L.rTube * 0.5],
            [0.01 * S, 0.08 * S, -L.rTube * 0.4],
            [0.015 * S, 0.16 * S, 0],
            [0.01 * S, 0.19 * S, 0]
        ];
        const rightWirePts = [
            [0, 0, L.rTube * 0.5],
            [0.01 * S, 0.08 * S, L.rTube * 0.4],
            [0.015 * S, 0.16 * S, 0],
            [0.01 * S, 0.19 * S, 0]
        ];

        const leftWireGeo = makeTaperedTube(leftWirePts, wireRadius, 8, 5, { closed: false });
        const leftWireMesh = makeMesh('carabiner_wire_l', leftWireGeo, matGate);
        gatePivot.add(leftWireMesh);
        leftWireGeo.dispose();

        const rightWireGeo = makeTaperedTube(rightWirePts, wireRadius, 8, 5, { closed: false });
        const rightWireMesh = makeMesh('carabiner_wire_r', rightWireGeo, matGate);
        gatePivot.add(rightWireMesh);
        rightWireGeo.dispose();

        // Wire center capping block
        const capGeo = makeRoundedBox(0.018 * S, 0.024 * S, L.rTube * 0.8, 0.004 * S, 1, 2);
        const capMesh = makeMesh('carabiner_wire_cap', capGeo, matTrim);
        capMesh.position.set(0.01 * S, 0.19 * S, 0);
        gatePivot.add(capMesh);
        capGeo.dispose();

    } else if (gateStyle === 'solid_gate') {
        // Thick Solid Bar Gate
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTube * 1.1, 0.18 * S, L.rTube * 1.1, 0.005 * S, 1, 2));
        const barMesh = makeMesh('carabiner_solid_bar', barGeo, matGate);
        barMesh.position.set(0.01 * S, 0.09 * S, 0);
        gatePivot.add(markNamedPart(barMesh));
        barGeo.dispose();

    } else if (gateStyle === 'screw_lock') {
        // Solid Bar Gate + Threaded Locking Sleeve
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTube * 1.1, 0.18 * S, L.rTube * 1.1, 0.005 * S, 1, 2));
        const barMesh = makeMesh('carabiner_solid_bar', barGeo, matGate);
        barMesh.position.set(0.01 * S, 0.09 * S, 0);
        gatePivot.add(barMesh);
        barGeo.dispose();

        // Screw sleeve (knurled cylinder lock)
        const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rTube * 0.65, -0.045 * S], [L.rTube * 1.0, -0.040 * S],
            [L.rTube * 1.0, 0.040 * S], [L.rTube * 0.65, 0.045 * S]
        ], 14));
        const sleeveMesh = makeMesh('carabiner_screw_sleeve', sleeveGeo, matTrim);
        // Positioned in center of gate length
        sleeveMesh.position.set(0.01 * S, 0.09 * S, 0);
        gatePivot.add(markNamedPart(sleeveMesh));
        sleeveGeo.dispose();

        // Highlighting sleeve ribbed locks
        const threadGeo = new THREE.BoxGeometry(L.rTube * 2.1, 0.008 * S, L.rTube * 2.1);
        for (let j = 0; j < 3; j++) {
            const threadMesh = makeMesh(`carabiner_screw_thread_${j + 1}`, threadGeo, matGate);
            threadMesh.position.set(0.01 * S, (0.07 + j * 0.02) * S, 0);
            gatePivot.add(threadMesh);
        }
        threadGeo.dispose();
    }

    // Interactive Loop Anchor Sockets (Top & Bottom inner loops)
    addSocket('rope_anchor_top', animGroup, [0.0 * S, 0.25 * S, 0], [0, 0, 0], { provides: 'anchor_point' });
    addSocket('rope_anchor_bottom', animGroup, [0.0 * S, 0.07 * S, 0], [0, 0, 0], { provides: 'anchor_point' });

    // Colliders and Pickups
    addAutoCollider(animGroup, { name: 'col_carabiner_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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