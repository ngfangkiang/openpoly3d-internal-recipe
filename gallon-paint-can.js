// Asset: gallon_paint_can | Pack: creator_studio | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'gallon_paint_can',
    name: 'Gallon Paint Can',
    pack: 'creator_studio',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['interactive_prop', 'crafting_resource'],
    sceneTags: ['paint_can', 'liquid', 'prop', 'studio', 'crafting', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        paintColor: { type: 'color', group: 'style', default: '#FF3B6B' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.65, min: 0.10, max: 0.90, step: 0.10 },
        taper: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.08, step: 0.04 },
        hasPourSpout: { type: 'boolean', group: 'structure', default: false },
        handleAngle: { type: 'number', group: 'structure', default: 35, min: -90, max: 90, step: 15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vibrant Magenta Paint Can', values: { paintColor: '#FF3B6B', fillRatio: 0.65, taper: 1.0, hasPourSpout: false, handleAngle: 35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Amber Can', values: { paintColor: '#FF9E2C', fillRatio: 0.30, taper: 0.92, hasPourSpout: false, handleAngle: -45, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Industrial Blue Drum Can', values: { paintColor: '#2F6FD6', fillRatio: 0.85, taper: 1.04, hasPourSpout: true, handleAngle: 0, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Fluorescent Neon Cyan', values: { paintColor: '#00E5FF', fillRatio: 0.50, taper: 1.0, hasPourSpout: false, handleAngle: 60, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flared Acid Green Can', values: { paintColor: '#56A846', fillRatio: 0.70, taper: 1.08, hasPourSpout: true, handleAngle: 15, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_easel', 'creators_worktable', 'golden_elixir_flask', 'crafting_anvil_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeRecessedPanel, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        makeCanvasDecal, mountSurfaceDecal, addSocket, addAutoCollider, animGroup, 
        setAppliedOptions, finalizeAsset, makeOffsetGroup, mountPivotAtLocal
    } = K;

    // Parse options
    const paintColor = typeof options.paintColor === 'string' && options.paintColor.startsWith('#') ? options.paintColor : '#FF3B6B';
    const fillRatio = clamp(options.fillRatio, 0.10, 0.90, 0.65);
    const taper = clamp(options.taper, 0.88, 1.08, 1.0);
    const hasPourSpout = options.hasPourSpout !== undefined ? Boolean(options.hasPourSpout) : false;
    const handleAngle = clamp(options.handleAngle, -90, 90, 35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ paintColor, fillRatio, taper, hasPourSpout, handleAngle, nightMode, scale: S });

    // Design layout dimensions
    const L = strictLayout({
        S,
        rCan: 0.13 * S,
        canH: 0.28 * S,
        rRim: 0.136 * S,
        eyeletY: 0.18 * S,
        eyeletOffset: 0.134 * S
    });

    const activeColor = resolveHex(paintColor, '#FF3B6B');

    // Declare material definitions
    const matTin = makeMat('mat_can_tin', 'metal_hardware', {
        color: '#A8B4C0',
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });

    const matLiquid = makeMat('mat_can_paint', 'emissive_core', {
        color: activeColor,
        roughness: 0.12,
        metalness: 0.15,
        emissive: activeColor,
        emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: activeColor,
        dayEmissiveIntensity: 0.25,
        nightEmissive: activeColor,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matLabel = makeMat('mat_can_label', 'primary_surface', {
        color: '#EEF5FB',
        roughness: 0.45,
        metalness: 0.05
    });

    // Style hot-reloading updater
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const nextColor = rHex(applied.paintColor, '#FF3B6B');
        if (matByName.mat_can_paint) {
            matByName.mat_can_paint.color.set(nextColor);
            setDayEmissive(matByName.mat_can_paint, nextColor, 0.25);
            setNightEmissive(matByName.mat_can_paint, nextColor, 1.60);
        }
    });

    // Outer cylindrical housing with a slightly recessed bottom rim & top mouth lip
    const baseProfile = [
        [0, 0],
        [L.rCan * 0.90, 0],
        [L.rCan * 0.95, 0.008 * S],
        [L.rCan * taper, 0.008 * S],
        [L.rCan * taper, L.canH - 0.015 * S],
        [L.rRim, L.canH - 0.010 * S],
        [L.rRim, L.canH],
        [L.rCan * 0.90, L.canH],
        [L.rCan * 0.90, L.canH - 0.018 * S], // Recessed lip groove
        [L.rCan * taper * 0.88, L.canH - 0.018 * S],
        [L.rCan * taper * 0.88, 0.012 * S], // Inner cavity wall
        [0, 0.012 * S]
    ];
    
    const canBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, 18));
    const canBodyMesh = makeMesh('can_main_body', canBodyGeo, matTin);
    animGroup.add(canBodyMesh);
    canBodyGeo.dispose();

    // Structural Label wrap around the body middle
    const labelH = L.canH * 0.65;
    const labelY = L.canH * 0.16;
    const labelR = L.rCan * taper + 0.001 * S;
    const labelGeo = makeLatheProfile([
        [labelR - 0.002 * S, labelY],
        [labelR, labelY + 0.002 * S],
        [labelR, labelY + labelH - 0.002 * S],
        [labelR - 0.002 * S, labelY + labelH]
    ], 18);
    const labelMesh = makeMesh('can_brand_label', labelGeo, matLabel);
    animGroup.add(labelMesh);
    labelGeo.dispose();

    // Creative wet paint drips hanging from the top rim
    const dripSegments = 8;
    for (let i = 0; i < dripSegments; i++) {
        const theta = (i / dripSegments) * Math.PI * 2;
        const dripLen = (0.018 + (Math.sin(i * 2.3) + 1.0) * 0.016) * S;
        const dripR = L.rRim + 0.0025 * S;
        
        const dripPath = [
            [dripR - 0.002 * S, L.canH],
            [dripR, L.canH - 0.002 * S],
            [dripR, L.canH - dripLen],
            [dripR - 0.004 * S, L.canH - dripLen - 0.004 * S],
            [dripR - 0.008 * S, L.canH - dripLen],
            [dripR - 0.008 * S, L.canH]
        ];
        const dripGeo = makeBeveledExtrude(dripPath, 0.012 * S, 0.002 * S, { axis: 'z' });
        const dripMesh = makeMesh(`paint_drip_${i + 1}`, dripGeo, matLiquid, false);
        dripMesh.position.set(0, 0, 0);
        dripMesh.rotation.y = theta;
        animGroup.add(dripMesh);
        dripGeo.dispose();
    }

    // Interactive/Removable Openable Lid Assembly
    const lidPivotGroup = mountPivotAtLocal('lid_pivot', animGroup, [0, L.canH, 0], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        axes: ['x'],
        limitsDeg: { x: [0, 90] }
    });

    const lidOffsetGroup = makeOffsetGroup(lidPivotGroup, 'lid_offset');

    // Hollow / recess Lid profile
    const lidProfile = [
        [0, 0],
        [L.rCan * taper * 0.86, 0],
        [L.rCan * taper * 0.86, 0.006 * S],
        [L.rRim * 0.98, 0.006 * S],
        [L.rRim * 0.98, -0.008 * S],
        [0, -0.008 * S]
    ];
    const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidProfile, 18));
    const lidMesh = makeMesh('can_top_lid', lidGeo, matTin);
    lidOffsetGroup.add(lidMesh);
    lidGeo.dispose();

    // Pour spout structure knob addition
    if (hasPourSpout) {
        const spoutGeo = makeRoundedBox(0.048 * S, 0.015 * S, 0.038 * S, 0.005 * S, 1, 2.0);
        const spoutMesh = makeMesh('can_pour_spout', spoutGeo, matTin);
        spoutMesh.position.set(0, L.canH, L.rRim - 0.004 * S);
        spoutMesh.rotation.x = 0.25; // angled forward
        animGroup.add(spoutMesh);
        spoutGeo.dispose();
    }

    // Inside Paint Liquid Plane (height controlled dynamically by fillRatio inside inner cavity wall)
    const liqTopY = 0.016 * S + (L.canH - 0.042 * S) * fillRatio;
    const paintLiqProfile = [
        [0, liqTopY],
        [L.rCan * taper * 0.86, liqTopY],
        [L.rCan * taper * 0.86, 0.014 * S],
        [0, 0.014 * S]
    ];
    const paintLiqGeo = makeLatheProfile(paintLiqProfile, 16);
    const paintLiqMesh = markNamedPart(makeMesh('paint_fill_liquid', paintLiqGeo, matLiquid, false));
    animGroup.add(paintLiqMesh);
    paintLiqGeo.dispose();

    // Side metal eyelets for holding the wire handle
    const eyeletGeo = makeRoundedBox(0.014 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.0);
    const eyeletL = makeMesh('handle_eyelet_l', eyeletGeo, matTin);
    eyeletL.position.set(-L.eyeletOffset, L.eyeletY, 0);
    animGroup.add(eyeletL);

    const eyeletR = makeMesh('handle_eyelet_r', eyeletGeo, matTin);
    eyeletR.position.set(L.eyeletOffset, L.eyeletY, 0);
    animGroup.add(eyeletR);
    eyeletGeo.dispose();

    // Wire Handle Pivot conforming to handleAngle parameter
    const handlePivot = makeOffsetGroup(animGroup, 'handle_pivot', [handleAngle * (Math.PI / 180), 0, 0], [0, L.eyeletY, 0]);

    // Construct loop-like wire arch using makeTaperedTube
    const handlePoints = [];
    const segments = 16;
    const archRadius = L.eyeletOffset + 0.003 * S;
    const archTopHeight = L.canH * 0.52; // reaches high above the can rim

    for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI;
        const x = Math.cos(theta) * archRadius;
        const y = Math.sin(theta) * archTopHeight;
        handlePoints.push([x, y, 0]);
    }

    const handleWireGeo = makeTaperedTube(handlePoints, 0.0055 * S, 12, 6, { profile: 'round' });
    const handleWireMesh = makeMesh('wire_carrying_handle', handleWireGeo, matTin);
    handlePivot.add(handleWireMesh);
    handleWireGeo.dispose();

    // Wooden handle roller grip in the center top of the wire handle arch
    const gripGeo = makeLatheProfile([
        [0, -0.04 * S],
        [0.012 * S, -0.04 * S],
        [0.015 * S, -0.015 * S],
        [0.016 * S, 0],
        [0.015 * S, 0.015 * S],
        [0.012 * S, 0.04 * S],
        [0, 0.04 * S]
    ], 12);
    const handleGripMesh = makeMesh('handle_wood_grip', gripGeo, makeMat('mat_handle_wood', 'wood_natural', {
        color: '#C69466',
        roughness: 0.64,
        metalness: 0.02
    }));
    handleGripMesh.position.set(0, archTopHeight, 0);
    handleGripMesh.rotation.z = Math.PI * 0.5; // align along the wire arch top
    handlePivot.add(handleGripMesh);
    gripGeo.dispose();

    // Interactive Brand decal graphic centered on the paper label face
    const decMat = makeCanvasDecal('brand_paint_decal', (ctx, w, h) => {
        // Draw background
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(0, 0, w, h);
        
        // Paint Splash Accent graphic
        ctx.fillStyle = activeColor;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.22, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = activeColor;
        // Small splash drops
        for (const [dx, dy, dr] of [[0.3, 0.28, 0.06], [0.72, 0.32, 0.05], [0.44, 0.68, 0.07], [0.6, 0.65, 0.05]]) {
            ctx.beginPath();
            ctx.arc(w * dx, h * dy, w * dr, 0, Math.PI * 2);
            ctx.fill();
        }

        // Text typography layout
        ctx.fillStyle = '#111625';
        ctx.font = 'bold 36px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('CRAFTY', w * 0.5, h * 0.84, w * 0.8);
    }, { width: 256, height: 256, transparent: false, roughness: 0.35 });

    const decMesh = mountSurfaceDecal('brand_badge', labelMesh, decMat, [0.12 * S, 0.12 * S], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.002
    });

    // Setup interactive socket points
    addSocket('pour_mouth', animGroup, [0, L.canH, 0], [0, 0, 0], { provides: 'container_mouth' });
    addSocket('carry_grip', handleGripMesh, [0, 0, 0], [0, 0, 0], { provides: 'hand_grip' });

    // Colliders
    addAutoCollider(animGroup, { name: 'col_can_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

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