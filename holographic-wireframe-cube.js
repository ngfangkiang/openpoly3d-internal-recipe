// Asset: holographic_wireframe_cube | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Grounded holo-projector plinth with levitating isometric wireframe cube, nested tesseract core, and gyroscopic orbit rings.
// Supports 3 palettes, night telemetry glow, adjustable cube scale/structure, and glTF 2.0 zero-sort-flicker VFX.

export const meta = {
    id: 'holographic_wireframe_cube',
    name: 'Holographic Wireframe Cube',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'hologram_projector', 'orbital_sculpture'],
    sceneTags: ['abstract', 'hologram', 'wireframe', 'cube', 'tesseract', 'scifi', 'web3d', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_cyan', options: ['cyber_cyan', 'prism_violet', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cubeSize: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.04 },
        orbitRingCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasNestedCube: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cyber Cyan Tesseract',
            values: { colorway: 'cyber_cyan', accentColor: '', cubeSize: 0.56, orbitRingCount: 2, hasNestedCube: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Holo Frame',
            values: { colorway: 'cyber_cyan', accentColor: '', cubeSize: 0.44, orbitRingCount: 0, hasNestedCube: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Prism Hypercube',
            values: { colorway: 'prism_violet', accentColor: '', cubeSize: 0.68, orbitRingCount: 2, hasNestedCube: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Overdrive Matrix',
            values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', cubeSize: 0.60, orbitRingCount: 2, hasNestedCube: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Solar Single-Ring Cube',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', cubeSize: 0.52, orbitRingCount: 1, hasNestedCube: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['holographic_data_sphere', 'quantum_prism_monolith', 'cyber_telemetry_pedestal', 'neon_orbital_ring_sculpture'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_cyan', 'prism_violet', 'solar_amber'], 'cyber_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cubeSize = clamp(options.cubeSize, 0.44, 0.68, 0.56);
    const orbitRingCount = clampInt(options.orbitRingCount, 0, 2, 2);
    const hasNestedCube = options.hasNestedCube !== undefined ? Boolean(options.hasNestedCube) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cubeSize, orbitRingCount, hasNestedCube, nightMode, scale: S });

    const PALETTES = {
        cyber_cyan: {
            chassis: '#242B35',
            shroud: '#DCE4EC',
            metal: '#4B5A6E',
            glass: '#8FD3F4',
            glow: '#00E5FF',
            glowSub: '#7C4DFF',
            ramp: ['#FFFFFF', '#A8F9FF', '#00E5FF', '#0E3B6E']
        },
        prism_violet: {
            chassis: '#231E2E',
            shroud: '#E8E2F6',
            metal: '#5D4E7E',
            glass: '#D1B3FF',
            glow: '#B366FF',
            glowSub: '#00E5FF',
            ramp: ['#FFFFFF', '#E6CCFF', '#B366FF', '#2E1059']
        },
        solar_amber: {
            chassis: '#2A231E',
            shroud: '#F2EAE0',
            metal: '#8A6A42',
            glass: '#FFD9A0',
            glow: '#FF9E2C',
            glowSub: '#FF3B6B',
            ramp: ['#FFFFFF', '#FFE49E', '#FF9E2C', '#6B2400']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const outerEdge = cubeSize * S;
    const outerHalf = outerEdge * 0.5;
    const innerHalf = outerHalf * 0.50;
    const plinthH = 0.14 * S;
    const shroudH = 0.055 * S;
    const deckTopY = plinthH + shroudH;
    const cubeCenterY = deckTopY + 0.14 * S + outerEdge * 0.78;

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH,
        plinthD: 0.74 * S,
        shroudW: 0.62 * S,
        shroudH,
        shroudD: 0.62 * S,
        deckTopY,
        outerEdge,
        outerHalf,
        innerHalf,
        cubeCenterY,
        rOuterStrut: 0.017 * S,
        rInnerStrut: 0.010 * S,
        rDiagStrut: 0.007 * S,
        rCornerNode: 0.036 * S,
        rInnerNode: 0.022 * S,
        rCore: 0.088 * S,
        rLensOuter: 0.21 * S,
        rHoloRing: 0.24 * S,
        rOrbit1: outerEdge * 0.84,
        rOrbit2: outerEdge * 0.96,
        orbitRingCount,
        hasNestedCube,
        labelY: cubeCenterY + outerEdge * 0.92 + 0.14 * S
    });

    const matChassis = makeMat('mat_holo_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matShroud = makeMat('mat_holo_shroud', 'primary_surface', {
        color: pal.shroud, roughness: 0.28, metalness: 0.12, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_holo_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_holo_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matWire = makeMat('mat_holo_wire', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });
    const matCore = makeMat('mat_holo_core', 'emissive_core', {
        color: pal.glowSub, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.58,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.58,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const glyphTex = makeVfxAlphaGradient('arcane_glyph_band', {
        size: 256, wrap: 'repeat', steps: 4, colorRamp: pal.ramp
    });
    const matHoloRing = makeMat('mat_holo_ring_mask', 'emissive_core', {
        color: '#FFFFFF', map: glyphTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    registerMaterialEffect(matHoloRing, { scrollUV: [0.32, 0], pulseHz: 1.2, pulseAmpRange: [0.78, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_holo_chassis) matByName.mat_holo_chassis.color.set(p.chassis);
        if (matByName.mat_holo_shroud) matByName.mat_holo_shroud.color.set(p.shroud);
        if (matByName.mat_holo_metal) matByName.mat_holo_metal.color.set(p.metal);
        if (matByName.mat_holo_glass) matByName.mat_holo_glass.color.set(p.glass);
        if (matByName.mat_holo_wire) {
            matByName.mat_holo_wire.color.set(g);
            setDayEmissive(matByName.mat_holo_wire, g, 0.48);
            setNightEmissive(matByName.mat_holo_wire, g, 1.40);
        }
        if (matByName.mat_holo_core) {
            matByName.mat_holo_core.color.set(p.glowSub);
            setDayEmissive(matByName.mat_holo_core, g, 0.58);
            setNightEmissive(matByName.mat_holo_core, g, 1.65);
        }
        if (matByName.mat_holo_ring_mask) {
            setDayEmissive(matByName.mat_holo_ring_mask, g, 0.45);
            setNightEmissive(matByName.mat_holo_ring_mask, g, 1.35);
        }
    });

    // 1. Grounded Holographic Projector Plinth
    const plinth = markNamedPart(makeMesh(
        'holo_projector_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
        matChassis
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const shroud = markNamedPart(makeMesh(
        'holo_upper_shroud',
        makeRoundedBox(L.shroudW, L.shroudH, L.shroudD, 0.022 * S, 3, roleProfile.smoothness),
        matShroud
    ));
    shroud.position.set(0, L.plinthH + L.shroudH * 0.5 - 0.008 * S, 0);
    animGroup.add(shroud);

    const footGeo = makeRoundedBox(0.11 * S, 0.030 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`holo_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.015 * S, sz * (L.plinthD * 0.40));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Recessed Optical Emitter Dish
    const lensRingGeo = makeLatheProfile([
        [0, 0],
        [L.rLensOuter, 0],
        [L.rLensOuter, 0.022 * S],
        [L.rLensOuter * 0.82, 0.036 * S],
        [L.rLensOuter * 0.70, 0.014 * S],
        [0, 0.014 * S]
    ], 24);
    const lensRing = markNamedPart(makeMesh('holo_emitter_aperture', lensRingGeo, matMetal));
    lensRing.position.set(0, L.deckTopY - 0.012 * S, 0);
    animGroup.add(lensRing);

    const lensGlassGeo = makeLatheProfile([
        [0, 0],
        [L.rLensOuter * 0.68, 0],
        [L.rLensOuter * 0.68, 0.012 * S],
        [L.rLensOuter * 0.45, 0.024 * S],
        [0, 0.028 * S]
    ], 20);
    const lensGlass = makeMesh('holo_emitter_lens', lensGlassGeo, matWire, false);
    lensGlass.position.set(0, L.deckTopY - 0.004 * S, 0);
    animGroup.add(lensGlass);

    const finGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.12 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const fin = makeMesh(`holo_emitter_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(Math.sin(ang) * (L.rLensOuter + 0.038 * S), L.deckTopY + 0.014 * S, Math.cos(ang) * (L.rLensOuter + 0.038 * S));
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Front Telemetry Plaque (mountOnBounds + mountSurfaceDecal)
    const plaqueHousing = markNamedPart(makeMesh(
        'holo_telemetry_bezel',
        makeRoundedBox(0.34 * S, 0.088 * S, 0.042 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_holo_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(32, 34, 68, 68);
        ctx2d.strokeRect(50, 52, 68, 68);
        ctx2d.fillStyle = '#EAF6FF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('HOLO-CUBE // V1.0', 140, 68, w - 165);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(140, 92, 180, 14);
        ctx2d.fillStyle = pal.glowSub;
        ctx2d.fillRect(334, 92, 92, 14);
    }, {
        width: 512, height: 152, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    mountSurfaceDecal('holo_telemetry_screen', plaqueHousing, matPlaque, [0.29 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Back 3/4 & Side Mechanical Polish
    const rearVent = makeMesh(
        'holo_rear_vent',
        makeRecessedPanel(0.36 * S, 0.072 * S, 0.036 * S, 0.020 * S, 0.022 * S, 0.006 * S),
        matMetal
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(rearVent);

    const sideGrillGeo = makeRoundedBox(0.032 * S, 0.060 * S, 0.28 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const sideGrill = makeMesh(`holo_side_heatsink_${sx > 0 ? 'l' : 'r'}`, sideGrillGeo, matMetal);
        sideGrill.position.set(sx * (L.plinthW * 0.5 + 0.004 * S), L.plinthH * 0.52, 0);
        animGroup.add(sideGrill);
    }
    sideGrillGeo.dispose();

    // Floating MASK Projection Band above Emitter
    const holoBandPivot = markNamedPart(mountPivotAtLocal('holo_band_pivot', animGroup, [0, L.deckTopY + 0.09 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.1 }
    }));
    const holoBandMesh = makeMesh(
        'holo_emitter_glyph_band',
        new THREE.CylinderGeometry(L.rHoloRing, L.rHoloRing * 0.78, 0.085 * S, 28, 1, true),
        matHoloRing,
        false
    );
    holoBandMesh.userData.allowFloat = true;
    holoBandPivot.add(holoBandMesh);

    // 2. Levitating Isometric Wireframe Cube Assembly
    const cubePivot = markNamedPart(mountPivotAtLocal('cube_pivot', animGroup, [0, L.cubeCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.024 * S, bobHz: 0.75 }
    }));
    const cubeTiltOffset = makeOffsetGroup(cubePivot, 'cube_tilt_offset', { rot: [0.54, 0.62, 0.26] });

    const cubeCorners = [
        [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
        [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
    ];
    const cubeEdges = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7]
    ];

    const outerVerts = cubeCorners.map(([cx, cy, cz]) => [cx * L.outerHalf, cy * L.outerHalf, cz * L.outerHalf]);
    const outerNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCornerNode, 0)));
    for (let i = 0; i < outerVerts.length; i++) {
        const node = makeMesh(`holo_outer_node_${i + 1}`, outerNodeGeo, matMetal, false);
        node.position.set(outerVerts[i][0], outerVerts[i][1], outerVerts[i][2]);
        node.userData.allowFloat = true;
        cubeTiltOffset.add(node);
    }
    outerNodeGeo.dispose();

    for (let i = 0; i < cubeEdges.length; i++) {
        const [a, b] = cubeEdges[i];
        const strut = makeStrutBetween(
            `holo_outer_edge_${i + 1}`,
            outerVerts[a],
            outerVerts[b],
            L.rOuterStrut,
            matWire,
            { embed: 0.012 * S, radialSeg: 8, shadow: false, parent: cubeTiltOffset }
        );
        strut.userData.allowFloat = true;
    }

    // Optional Nested Tesseract Inner Cube + Diagonal Links
    if (L.hasNestedCube) {
        const innerVerts = cubeCorners.map(([cx, cy, cz]) => [cx * L.innerHalf, cy * L.innerHalf, cz * L.innerHalf]);
        const innerNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rInnerNode, 0)));
        for (let i = 0; i < innerVerts.length; i++) {
            const node = makeMesh(`holo_inner_node_${i + 1}`, innerNodeGeo, matCore, false);
            node.position.set(innerVerts[i][0], innerVerts[i][1], innerVerts[i][2]);
            node.userData.allowFloat = true;
            cubeTiltOffset.add(node);

            const diag = makeStrutBetween(
                `holo_tesseract_link_${i + 1}`,
                innerVerts[i],
                outerVerts[i],
                L.rDiagStrut,
                matWire,
                { embed: 0.008 * S, radialSeg: 6, shadow: false, parent: cubeTiltOffset }
            );
            diag.userData.allowFloat = true;
        }
        innerNodeGeo.dispose();

        for (let i = 0; i < cubeEdges.length; i++) {
            const [a, b] = cubeEdges[i];
            const strut = makeStrutBetween(
                `holo_inner_edge_${i + 1}`,
                innerVerts[a],
                innerVerts[b],
                L.rInnerStrut,
                matCore,
                { embed: 0.008 * S, radialSeg: 6, shadow: false, parent: cubeTiltOffset }
            );
            strut.userData.allowFloat = true;
        }
    }

    // 3. Central Volumetric Quantum Core (Single-Shell BLEND Cap)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cubePivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -22, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.1 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const coreShell = makeVolumetricShellPair('holo_quantum_core', coreGeo, matCore, matGlass, {
        coreScale: 0.72, gltfSafeOpaqueCore: true
    });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShell.group);
    coreGeo.dispose();

    // 4. Optional Gyroscopic Telemetry Orbit Rings
    if (L.orbitRingCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cubeCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.42, 0, 0.24] });
        const ring1Geo = new THREE.TorusGeometry(L.rOrbit1, 0.012 * S, 8, 28);
        const ring1Mesh = makeMesh('holo_orbit_ring_1', ring1Geo, matMetal, false);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const pipGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const pip = makeMesh(`holo_orbit_pip_1_${sgn > 0 ? 'a' : 'b'}`, pipGeo, matWire, false);
            pip.position.set(sgn * L.rOrbit1, 0, 0);
            pip.userData.allowFloat = true;
            ring1Offset.add(pip);
        }
        pipGeo.dispose();
    }

    if (L.orbitRingCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.cubeCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.48, 0.22, -0.32] });
        const ring2Geo = new THREE.TorusGeometry(L.rOrbit2, 0.010 * S, 8, 30);
        const ring2Mesh = makeMesh('holo_orbit_ring_2', ring2Geo, matWire, false);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const pip2Geo = new THREE.SphereGeometry(0.020 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const pip = makeMesh(`holo_orbit_pip_2_${sgn > 0 ? 'a' : 'b'}`, pip2Geo, matCore, false);
            pip.position.set(0, sgn * L.rOrbit2, 0);
            pip.userData.allowFloat = true;
            ring2Offset.add(pip);
        }
        pip2Geo.dispose();
    }

    // 5. Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([plinth, shroud, plaqueHousing], {
        name: 'col_holo_plinth', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider(animGroup, {
        name: 'col_holo_showcase', type: 'box', parentNode: animGroup, layer: 'prop'
    });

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