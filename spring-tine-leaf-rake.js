// Asset: spring_tine_leaf_rake | Pack: farm | OpenPoly3D V1.0 Recipe
// Description: Cozy artisan garden rake featuring a long curved Ash handle, brushed brass mounting hardware, and spring steel fan-shaped tines.

export const meta = {
    id: 'spring_tine_leaf_rake',
    name: 'Spring Tine Leaf Rake',
    pack: 'farm',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ground_or_wall', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['handheld_tool', 'gardening', 'environmental_interaction'],
    sceneTags: ['tool', 'garden', 'rake', 'farm', 'crafting', 'cozy_artisan_wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
    parameters: {
        tineSpread: { type: 'number', group: 'proportion', default: 0.45, min: 0.30, max: 0.60, step: 0.05 },
        rakeLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.35, max: 1.75, step: 0.10 },
        headWidth: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.52, step: 0.04 },
        hasReinforcementBar: { type: 'boolean', group: 'structure', default: true },
        wearLevel: { type: 'select', group: 'style', default: 'subtle', options: ['none', 'subtle', 'worn'] },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cozy Leaf Rake', values: { tineSpread: 0.45, rakeLength: 1.55, headWidth: 0.42, hasReinforcementBar: true, wearLevel: 'subtle', scale: 1.0 } },
        compact_min: { label: 'Handy Shrub Rake', values: { tineSpread: 0.30, rakeLength: 1.35, headWidth: 0.32, hasReinforcementBar: false, wearLevel: 'none', scale: 0.88 } },
        grand_max: { label: 'Grand Orchard Rake', values: { tineSpread: 0.60, rakeLength: 1.75, headWidth: 0.52, hasReinforcementBar: true, wearLevel: 'subtle', scale: 1.12 } },
        night_or_state: { label: 'Arcane Firefly Rake', values: { tineSpread: 0.48, rakeLength: 1.55, headWidth: 0.46, hasReinforcementBar: true, wearLevel: 'subtle', scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Duty Forager', values: { tineSpread: 0.38, rakeLength: 1.65, headWidth: 0.40, hasReinforcementBar: true, wearLevel: 'worn', scale: 1.0 } }
    },
    relatedAssets: ['wooden_wheelbarrow', 'artisan_garden_shears', 'cozy_wooden_trug', 'hand_cultivator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        inferSpatialPropRoleProfile, makeTaperedTube,
        makeRoundedBox, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tineSpread = clamp(options.tineSpread, 0.30, 0.60, 0.45);
    const rakeLength = clamp(options.rakeLength, 1.35, 1.75, 1.55);
    const headWidth = clamp(options.headWidth, 0.32, 0.52, 0.42);
    const hasReinforcementBar = options.hasReinforcementBar !== undefined ? Boolean(options.hasReinforcementBar) : true;
    const wearLevel = pick(options.wearLevel, ['none', 'subtle', 'worn'], 'subtle');
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ tineSpread, rakeLength, headWidth, hasReinforcementBar, wearLevel, scale: S });

    // 1. Resolve role profile dynamically
    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'interactive_prop',
        sceneTags: meta.sceneTags
    });

    // 2. Define Master Color Palette & Materials
    const PALETTES = {
        none: {
            handle: '#C49770',   // Clean varnished ash wood
            socket: '#C5A059',   // Brushed yellow brass
            springHead: '#525964', // Dark blued spring steel
            springTines: '#6E7681', // Flexible tine steel
            clasp: '#D4A24C'     // Accent brass hardware
        },
        subtle: {
            handle: '#B08862',   // Slightly weathered ash
            socket: '#B6924D',   // Aged brass
            springHead: '#444A53', // Clean steel
            springTines: '#5C626E', // Satin spring steel
            clasp: '#BD903C'     // Aged polished accents
        },
        worn: {
            handle: '#8F6B4B',   // Deeply patinated, dirty wood
            socket: '#8D7039',   // Oxidized, dark brass
            springHead: '#2E3238', // Rusted, blackened iron
            springTines: '#3D4148', // Distressed grey steel
            clasp: '#96712E'     // Tarnished copper-brass
        }
    };

    const pal = PALETTES[wearLevel] || PALETTES.subtle;

    // Build PBR Materials with exact roughness spread (PBR Roughness Ladder >= 0.22)
    const matHandle = makeMat('mat_rake_handle', 'wood_natural', {
        color: pal.handle,
        roughness: wearLevel === 'worn' ? 0.88 : 0.74,
        metalness: 0.02,
        microKind: 'wood'
    });

    const matSocket = makeMat('mat_rake_socket', 'metal_hardware', {
        color: pal.socket,
        roughness: wearLevel === 'worn' ? 0.44 : 0.28,
        metalness: 0.58,
        hdrMetalness: 0.88
    });

    const matSpringHead = makeMat('mat_rake_head', 'metal_hardware', {
        color: pal.springHead,
        roughness: wearLevel === 'worn' ? 0.48 : 0.32,
        metalness: 0.54,
        hdrMetalness: 0.85
    });

    const matTines = makeMat('mat_rake_tines', 'metal_hardware', {
        color: pal.springTines,
        roughness: wearLevel === 'worn' ? 0.52 : 0.34,
        metalness: 0.52,
        hdrMetalness: 0.82
    });

    const matClasp = makeMat('mat_rake_clasp', 'metal_hardware', {
        color: pal.clasp,
        roughness: wearLevel === 'worn' ? 0.38 : 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });

    // 3. Register Style Updaters to handle dynamic hot-reloading
    registerStyleUpdater((applied, { matByName }) => {
        const p = PALETTES[applied.wearLevel] || PALETTES.subtle;
        if (matByName.mat_rake_handle) matByName.mat_rake_handle.color.set(p.handle);
        if (matByName.mat_rake_socket) matByName.mat_rake_socket.color.set(p.socket);
        if (matByName.mat_rake_head) matByName.mat_rake_head.color.set(p.springHead);
        if (matByName.mat_rake_tines) matByName.mat_rake_tines.color.set(p.springTines);
        if (matByName.mat_rake_clasp) matByName.mat_rake_clasp.color.set(p.clasp);
    });

    // 4. Set Layout Metrics
    const L = strictLayout({
        S,
        totalH: rakeLength * S,
        handleR: 0.016 * S,
        socketH: 0.12 * S,
        socketR: 0.020 * S,
        headDepth: 0.045 * S,
        fanW: headWidth * S,
        fanSpread: tineSpread * S,
        rebarW: headWidth * 0.72 * S
    });

    // 5. Build Handle (Primary Shaft)
    // The handle curves backwards slightly at the top for premium ergonomics
    const handlePoints = [];
    const handleSegments = 16;
    for (let i = 0; i <= handleSegments; i++) {
        const t = i / handleSegments;
        const currY = t * (L.totalH - L.socketH);
        // Subtle G2 ergonomic sweep backwards (-Z) at the top of the handle
        const curveZ = -0.05 * Math.pow(t, 2.2) * S; 
        handlePoints.push(new THREE.Vector3(0, currY, curveZ));
    }

    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePoints, L.handleR, 12, 10, { profile: 'round' }));
    const handleMesh = markNamedPart(makeMesh('rake_handle', handleGeo, matHandle));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    // 6. Build Socket Collar
    // transition cuff between handle and fan tines
    const socketY = L.totalH - L.socketH;
    const socketOffsetZ = -0.05 * S; // matches the handle curve tip offset
    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketR * 2.2, L.socketH, L.socketR * 2.2, 0.005 * S, 2, 2.5));
    const socketMesh = markNamedPart(makeMesh('rake_socket', socketGeo, matSocket));
    socketMesh.position.set(0, socketY + L.socketH * 0.5, socketOffsetZ);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    // 7. Build Fan-Shaped Tine Base (The steel bridge)
    const bridgeY = socketY + L.socketH;
    const bridgeW = 0.08 * S;
    const bridgeH = 0.025 * S;
    const bridgeThick = 0.035 * S;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, bridgeH, bridgeThick, 0.006 * S, 2, 2.5));
    const bridgeMesh = markNamedPart(makeMesh('rake_bridge', bridgeGeo, matSpringHead));
    bridgeMesh.position.set(0, bridgeY, socketOffsetZ);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    // 8. Generate 22 Spring Steel Tines
    // Tines fan out laterally (X) and curve gracefully forward (+Y/ -Z) to rake leaves efficiently.
    const tineCount = 22;
    const tineCurveSegments = 10;
    const tineR = 0.0028 * S; // Stylized chunky chibified tines

    for (let i = 0; i < tineCount; i++) {
        const frac = tineCount > 1 ? (i / (tineCount - 1)) - 0.5 : 0;
        
        // Calculate dynamic spread coordinates (forming a fan shape)
        const startX = frac * (bridgeW * 0.8);
        const endX = frac * L.fanW;
        
        const startY = bridgeY;
        const endY = bridgeY + 0.38 * S; // Overall head height span
        
        // Path curves out and down to gather debris comfortably
        const tinePoints = [];
        for (let j = 0; j <= tineCurveSegments; j++) {
            const tj = j / tineCurveSegments;
            const currX = THREE.MathUtils.lerp(startX, endX, tj);
            const currY = THREE.MathUtils.lerp(startY, endY, tj);
            
            // Dramatic curved claw tip profile matching physical steel tines:
            // Tines stretch forward and hook downwards at the terminal 15%
            let offsetZ = socketOffsetZ;
            if (tj > 0.85) {
                const hookFrac = (tj - 0.85) / 0.15;
                offsetZ += 0.05 * S * hookFrac; // Hooks forward (+Z)
            } else {
                offsetZ += Math.sin(tj * Math.PI) * (0.02 * S * L.fanSpread);
            }

            tinePoints.push(new THREE.Vector3(currX, currY, offsetZ));
        }

        const tineGeo = makeTaperedTube(tinePoints, [tineR, tineR * 0.7], 8, 5, { profile: 'round' });
        const tineMesh = makeMesh(`rake_tine_${i}`, tineGeo, matTines);
        animGroup.add(tineMesh);
        tineGeo.dispose();
    }

    // 9. Structural Reinforcement Slider Cross-Bar & Adjuster Clasp
    if (hasReinforcementBar) {
        // Slider cross-bar sitting mid-way along the spring steel fan
        const rebarY = bridgeY + 0.18 * S;
        const rebarW = L.rebarW;
        const rebarH = 0.012 * S;
        const rebarThick = 0.016 * S;

        const rebarGeo = bakeConvexEdgeHighlight(makeRoundedBox(rebarW, rebarH, rebarThick, 0.003 * S, 2, 2.5));
        const rebarMesh = markNamedPart(makeMesh('rake_reinforcement_bar', rebarGeo, matSpringHead));
        rebarMesh.position.set(0, rebarY, socketOffsetZ + 0.006 * S);
        animGroup.add(rebarMesh);
        rebarGeo.dispose();

        // Dual structural bracing struts connecting the adjuster bar back to the main socket
        const strutLA = new THREE.Vector3(-0.015 * S, bridgeY - 0.02 * S, socketOffsetZ);
        const strutLB = new THREE.Vector3(-L.rebarW * 0.35, rebarY, socketOffsetZ + 0.006 * S);
        const leftStrut = makeStrutBetween('rake_strut_left', strutLA, strutLB, 0.004 * S, matClasp, { parent: animGroup });
        markNamedPart(leftStrut);

        const strutRA = new THREE.Vector3(0.015 * S, bridgeY - 0.02 * S, socketOffsetZ);
        const strutRB = new THREE.Vector3(L.rebarW * 0.35, rebarY, socketOffsetZ + 0.006 * S);
        const rightStrut = makeStrutBetween('rake_strut_right', strutRA, strutRB, 0.004 * S, matClasp, { parent: animGroup });
        markNamedPart(rightStrut);

        // Center sliding adjustment bolt & butterfly wingnut
        const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.02 * S, 0.02 * S, 0.024 * S, 0.004 * S, 2, 2.5));
        const boltMesh = markNamedPart(makeMesh('rake_adjustment_clasp', boltGeo, matClasp));
        boltMesh.position.set(0, rebarY, socketOffsetZ + 0.012 * S);
        animGroup.add(boltMesh);
        boltGeo.dispose();
    }

    // 10. Register Mounting Sockets & Colliders
    // Primary tool holding socket located at the ergonomic center-of-mass (roughly 42% up handle)
    addSocket('grip_primary', animGroup, [0, L.totalH * 0.42, -0.01 * S], [0, 0, 0], { provides: 'handheld_tool' });
    // Support/Off-hand grip socket located further up the shaft
    addSocket('grip_secondary', animGroup, [0, L.totalH * 0.65, -0.02 * S], [0, 0, 0], { provides: 'handheld_tool' });

    // Precise capsule colliders covering the handle and rake head
    addAutoCollider(animGroup, { name: 'col_rake_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            handleLength: L.totalH,
            headSpan: L.fanW,
            socketWidth: L.socketR * 2.2
        }
    });
}