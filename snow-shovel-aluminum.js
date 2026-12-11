// Asset: snow_shovel_aluminum | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Description: Stylized Aluminum Snow Shovel with a warm Ashwood shaft, chunky hardware, and heavy snow clods.

export const meta = {
    id: 'snow_shovel_aluminum',
    name: 'Snow Shovel Aluminum',
    pack: 'camping_outdoor',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['usable_tool', 'scavenge_loot'],
    sceneTags: ['shovel', 'snow', 'winter', 'tool', 'outdoor', 'survival', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        wearLevel: { type: 'select', group: 'style', default: 'subtle', options: ['none', 'subtle', 'worn'] },
        hasSnowClods: { type: 'boolean', group: 'structure', default: true },
        shaftLength: { type: 'number', group: 'proportion', default: 0.65, min: 0.50, max: 0.85, step: 0.05 },
        handleWidth: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.20, step: 0.02 },
        scoopWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Blizzard Shovel', values: { wearLevel: 'subtle', hasSnowClods: true, shaftLength: 0.65, handleWidth: 0.16, scoopWidth: 0.28, scale: 1.0 } },
        compact_min: { label: 'Trenching Hand Shovel', values: { wearLevel: 'none', hasSnowClods: false, shaftLength: 0.50, handleWidth: 0.12, scoopWidth: 0.22, scale: 0.85 } },
        grand_max: { label: 'Heavy Duty Trail Scooper', values: { wearLevel: 'worn', hasSnowClods: true, shaftLength: 0.80, handleWidth: 0.18, scoopWidth: 0.34, scale: 1.15 } },
        night_or_state: { label: 'Frosty Emergency Tool', values: { wearLevel: 'subtle', hasSnowClods: true, shaftLength: 0.65, handleWidth: 0.16, scoopWidth: 0.30, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Metal Snow Shovel', values: { wearLevel: 'none', hasSnowClods: false, shaftLength: 0.70, handleWidth: 0.16, scoopWidth: 0.28, scale: 1.0 } }
    },
    relatedAssets: ['camp_bonfire_stone', 'winter_timber_cabin', 'canvas_winter_tent', 'frozen_lake_ice_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options with strict guardrails
    const wearLevel = pick(options.wearLevel, ['none', 'subtle', 'worn'], 'subtle');
    const hasSnowClods = options.hasSnowClods !== undefined ? Boolean(options.hasSnowClods) : true;
    const shaftLength = clamp(options.shaftLength, 0.50, 0.85, 0.65);
    const handleWidth = clamp(options.handleWidth, 0.12, 0.20, 0.16);
    const scoopWidth = clamp(options.scoopWidth, 0.22, 0.36, 0.28);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ wearLevel, hasSnowClods, shaftLength, handleWidth, scoopWidth, scale: S });

    // Derive layout meters
    const L = strictLayout({
        S,
        shaftLength: shaftLength * S,
        handleWidth: handleWidth * S,
        scoopWidth: scoopWidth * S,
        scoopHeight: 0.32 * S,
        scoopDepth: 0.08 * S,
        shaftRadius: 0.018 * S,
        wallThickness: 0.008 * S
    });

    // Enforce 5-tier PBR Roughness Ladder
    const matWood = makeMat('mat_shovel_shaft', 'wood_natural', {
        color: '#9C6B3F',
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood',
        weathering: wearLevel
    });
    const matAluminum = makeMat('mat_shovel_metal', 'metal_hardware', {
        color: '#D2DCE6',
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.85,
        weathering: wearLevel
    });
    const matHandleGrip = makeMat('mat_shovel_grip', 'primary_surface', {
        color: '#2F6FD6', // Royal Blue vinyl accent
        roughness: 0.44,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matSnow = makeMat('mat_shovel_snow', 'organic_skin', {
        color: '#EEF5FB', // Soft winter white
        roughness: 0.88,
        metalness: 0.0,
        aoMode: 'cool'
    });

    registerStyleUpdater((applied, { matByName }) => {
        if (matByName.mat_shovel_shaft) {
            matByName.mat_shovel_shaft.roughness = applied.wearLevel === 'worn' ? 0.82 : 0.72;
        }
        if (matByName.mat_shovel_metal) {
            matByName.mat_shovel_metal.roughness = applied.wearLevel === 'worn' ? 0.38 : 0.28;
        }
    });

    // Calculate Y vertical ranges
    // Base scoop is at [0..scoopHeight]
    // Shaft extends from near scoop collar up to the D-handle
    const scoopBaseY = 0.02 * S;
    const scoopTopY = scoopBaseY + L.scoopHeight;
    const collarTopY = scoopBaseY + 0.12 * S;
    const shaftTopY = collarTopY + L.shaftLength;
    const handleBaseY = shaftTopY - 0.02 * S;

    // 1. MAIN WOODEN SHAFT (Ashwood cylinder)
    const shaftPts = [];
    const steps = 6;
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = collarTopY + (shaftTopY - collarTopY) * t;
        shaftPts.push([0, y, 0]);
    }
    const shaftGeo = makeTaperedTube(shaftPts, L.shaftRadius, 8, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('shovel_wooden_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    // 2. THE METAL SCOOP (Aluminium Beveled Plate with scoop walls)
    // We build a stylized curved beveled scoop facing +Z (slightly scoop-curved)
    const halfW = L.scoopWidth * 0.5;
    const scoopPts = [
        [-halfW, scoopBaseY],
        [-halfW * 0.95, scoopTopY],
        [halfW * 0.95, scoopTopY],
        [halfW, scoopBaseY],
        [-halfW, scoopBaseY]
    ];
    // Extrude the profile flatly, beveling the edges heavily for the vinyl-chibi look
    const scoopPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scoopPts, L.scoopDepth, 0.012 * S, {
        axis: 'z',
        bevelSegments: 3,
        cornerRadius: 0.015 * S
    }));
    const scoopPlateMesh = makeMesh('shovel_scoop_plate', scoopPlateGeo, matAluminum);
    // Shift slightly in Z to align and nest with the shaft center
    scoopPlateMesh.position.set(0, 0, -L.scoopDepth * 0.4);
    animGroup.add(markNamedPart(scoopPlateMesh));
    scoopPlateGeo.dispose();

    // 3. COLLAR SOCKET (Metal tube mounting the shaft to the scoop)
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, scoopBaseY + 0.01 * S],
        [L.shaftRadius * 1.34, scoopBaseY + 0.01 * S],
        [L.shaftRadius * 1.34, collarTopY],
        [L.shaftRadius * 1.12, collarTopY],
        [0, collarTopY]
    ], 12));
    const collarMesh = makeMesh('shovel_metal_collar', collarGeo, matAluminum);
    collarMesh.position.set(0, 0, -L.scoopDepth * 0.1);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // Rivet on the collar socket (Tertiary Detail)
    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    const rivetMesh = makeMesh('shovel_collar_rivet', rivetGeo, matAluminum);
    rivetMesh.position.set(0, collarTopY - 0.02 * S, L.shaftRadius * 1.25 - L.scoopDepth * 0.1);
    animGroup.add(rivetMesh);
    rivetGeo.dispose();

    // 4. THE D-HANDLE ASSEMBLY (Chunky metal frame + blue vinyl grip)
    // Handle socket fitting over the top wood shaft
    const handleCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, handleBaseY],
        [L.shaftRadius * 1.28, handleBaseY],
        [L.shaftRadius * 1.28, handleBaseY + 0.04 * S],
        [L.shaftRadius * 1.12, handleBaseY + 0.04 * S],
        [0, handleBaseY + 0.04 * S]
    ], 12));
    animGroup.add(makeMesh('shovel_handle_collar', handleCollarGeo, matAluminum));
    handleCollarGeo.dispose();

    // D-bracket branches (Two curved loops reaching outwards)
    const handHalfW = L.handleWidth * 0.5;
    const bracketZ = -0.01 * S;
    const branchLeftPts = [
        [0, handleBaseY + 0.03 * S, bracketZ],
        [-handHalfW * 0.75, handleBaseY + 0.06 * S, bracketZ],
        [-handHalfW, handleBaseY + 0.12 * S, bracketZ]
    ];
    const branchLeftGeo = makeTaperedTube(branchLeftPts, [L.shaftRadius * 0.95, L.shaftRadius * 0.85, L.shaftRadius * 0.80], 8, 6, { profile: 'round' });
    animGroup.add(makeMesh('shovel_handle_branch_l', branchLeftGeo, matAluminum));
    branchLeftGeo.dispose();

    const branchRightPts = [
        [0, handleBaseY + 0.03 * S, bracketZ],
        [handHalfW * 0.75, handleBaseY + 0.06 * S, bracketZ],
        [handHalfW, handleBaseY + 0.12 * S, bracketZ]
    ];
    const branchRightGeo = makeTaperedTube(branchRightPts, [L.shaftRadius * 0.95, L.shaftRadius * 0.85, L.shaftRadius * 0.80], 8, 6, { profile: 'round' });
    animGroup.add(makeMesh('shovel_handle_branch_r', branchRightGeo, matAluminum));
    branchRightGeo.dispose();

    // Horizontal crossbar (the grip core inside the loops)
    const gripCoreGeo = makeTaperedTube([
        [-handHalfW, handleBaseY + 0.12 * S, bracketZ],
        [handHalfW, handleBaseY + 0.12 * S, bracketZ]
    ], L.shaftRadius * 0.78, 6, 8, { profile: 'round' });
    animGroup.add(makeMesh('shovel_handle_grip_core', gripCoreGeo, matAluminum));
    gripCoreGeo.dispose();

    // Blue Vinyl Grip casing wrapped over the metal crossbar
    const vinylGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.handleWidth * 0.85,
        L.shaftRadius * 2.2,
        L.shaftRadius * 2.2,
        0.006 * S,
        { segments: 2, smoothness: 2.15 }
    ));
    const vinylGripMesh = makeMesh('shovel_vinyl_grip', vinylGripGeo, matHandleGrip);
    vinylGripMesh.position.set(0, handleBaseY + 0.12 * S, bracketZ);
    animGroup.add(vinylGripMesh);
    vinylGripGeo.dispose();

    // 5. SNOW CLODS (Optional Structure block adding procedural pile of snow in the scoop)
    if (hasSnowClods) {
        // Sculpted procedural snow blobs sitting inside the hollow bucket
        const snowBlobGeo = new THREE.SphereGeometry(0.052 * S, 12, 10);
        
        // Large clump nested at bottom-center of the scoop
        const snowMain = makeMesh('shovel_snow_clod_main', snowBlobGeo, matSnow, false);
        snowMain.position.set(0.01 * S, scoopBaseY + 0.06 * S, L.scoopDepth * 0.2);
        snowMain.scale.set(1.4, 0.8, 1.1);
        animGroup.add(markNamedPart(snowMain));

        // Side secondary spillover snow
        const snowLeft = makeMesh('shovel_snow_clod_side_l', snowBlobGeo, matSnow, false);
        snowLeft.position.set(-L.scoopWidth * 0.24, scoopBaseY + 0.05 * S, L.scoopDepth * 0.25);
        snowLeft.scale.set(0.85, 0.65, 0.8);
        animGroup.add(snowLeft);

        const snowRight = makeMesh('shovel_snow_clod_side_r', snowBlobGeo, matSnow, false);
        snowRight.position.set(L.scoopWidth * 0.26, scoopBaseY + 0.08 * S, L.scoopDepth * 0.15);
        snowRight.scale.set(0.95, 0.75, 0.85);
        animGroup.add(snowRight);

        snowBlobGeo.dispose();
    }

    // Add standard physical boundaries
    addSocket('pickup_center', animGroup, [0, collarTopY + L.shaftLength * 0.45, 0], [0, 0, 0], { provides: 'usable_tool' });
    addAutoCollider(animGroup, { name: 'col_shovel_scoop', type: 'box', parentNode: animGroup, layer: 'prop' });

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