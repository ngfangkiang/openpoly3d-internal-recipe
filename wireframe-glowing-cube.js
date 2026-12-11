// Asset: wireframe_glowing_cube | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Pivot: bottom-center (locked)
// Architecture: Zero-flicker MASK rune/glyph rings + 3D wireframe cube + nested tesseract + volumetric core

export const meta = {
    id: 'wireframe_glowing_cube',
    name: 'Wireframe Glowing Cube',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['vfx_artifact', 'rotary_holo_cube', 'night_beacon'],
    sceneTags: ['vfx', 'wireframe', 'cube', 'glowing', 'hologram', 'scifi', 'tesseract'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_cyan', options: ['cyber_cyan', 'solar_amber', 'plasma_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cubeSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.15 },
        hasInnerTesseract: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cyber Holo Tesseract', values: { colorway: 'cyber_cyan', accentColor: '', cubeSize: 1.0, hasInnerTesseract: true, hasOrbitRings: true, nightMode: false } },
        compact_min: { label: 'Compact Wireframe Core', values: { colorway: 'solar_amber', accentColor: '', cubeSize: 0.7, hasInnerTesseract: false, hasOrbitRings: false, nightMode: false } },
        grand_max: { label: 'Grand Plasma Matrix', values: { colorway: 'plasma_magenta', accentColor: '', cubeSize: 1.35, hasInnerTesseract: true, hasOrbitRings: true, nightMode: false } },
        night_or_state: { label: 'Night Overdrive Surge', values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', cubeSize: 1.15, hasInnerTesseract: true, hasOrbitRings: true, nightMode: true } },
        alt_silhouette: { label: 'Amber Nested Cube', values: { colorway: 'solar_amber', accentColor: '#FF9E2C', cubeSize: 1.0, hasInnerTesseract: true, hasOrbitRings: false, nightMode: false } }
    },
    relatedAssets: ['holo_data_pylon', 'quantum_portal_ring', 'cyber_beacon_marker', 'plasma_energy_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_cyan', 'solar_amber', 'plasma_magenta'], 'cyber_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cubeSize = clamp(options.cubeSize, 0.7, 1.35, 1.0);
    const hasInnerTesseract = options.hasInnerTesseract !== undefined ? Boolean(options.hasInnerTesseract) : true;
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, cubeSize, hasInnerTesseract, hasOrbitRings, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        cyber_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#00B8FF', '#0E2954'],
            glow: '#00E5FF',
            wireTint: '#D8FAFF',
            frame: '#2D3542',
            trim: '#9FB2C8'
        },
        solar_amber: {
            ramp: ['#FFFFFF', '#FFF0A8', '#FF9E2C', '#5C2C06'],
            glow: '#FF9E2C',
            wireTint: '#FFF4D4',
            frame: '#3A342E',
            trim: '#D4A24C'
        },
        plasma_magenta: {
            ramp: ['#FFFFFF', '#FFB3E6', '#FF3B8D', '#3D0A33'],
            glow: '#FF3B6B',
            wireTint: '#FFE0F0',
            frame: '#33283A',
            trim: '#B8A8C8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = cubeSize;
    const L = strictLayout({
        S,
        baseTopY: 0.068 * S,
        rBaseOuter: 0.62 * S,
        rBaseCap: 0.48 * S,
        rRingInner: 0.56 * S,
        rRingOuter: 0.88 * S,
        cubeCenterY: 0.86 * S,
        halfCube: 0.38 * S,
        halfInner: 0.20 * S,
        rOuterEdge: 0.021 * S,
        rInnerEdge: 0.013 * S,
        rOuterNode: 0.056 * S,
        rInnerNode: 0.032 * S,
        coreBoxSize: 0.17 * S,
        rOrbitInner: 0.64 * S,
        rOrbitOuter: 0.78 * S,
        footW: 0.14 * S,
        footH: 0.058 * S,
        footD: 0.20 * S
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_cube_backing', 'stone_mineral', {
        color: '#161B24', roughness: 0.88, metalness: 0.06
    });
    const matFrame = makeMat('mat_cube_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_cube_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.84
    });
    const matWireEdge = makeMat('mat_wire_edge', 'emissive_core', {
        color: pal.wireTint, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matArcBeam = makeMat('mat_arc_beam', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matRuneMask = makeMat('mat_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.30,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matEmitterDecal = makeCanvasDecal('mat_emitter_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#141923';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        for (const frac of [0.42, 0.29, 0.15]) {
            ctx.beginPath();
            ctx.arc(cx, cy, w * frac, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.lineWidth = 4;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.15, cy + Math.sin(a) * w * 0.15);
            ctx.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * w * 0.42);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    registerMaterialEffect(matWireEdge, {
        pulseHz: roleProfile.materialEffects.pulseHz || 1.5,
        pulseAmpRange: [0.80, 1.30]
    });
    registerMaterialEffect(matGlyphMask, {
        scrollUV: [0.40, 0],
        pulseHz: 1.4,
        pulseAmpRange: [0.75, 1.30]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cube_frame) matByName.mat_cube_frame.color.set(p.frame);
        if (matByName.mat_cube_trim) matByName.mat_cube_trim.color.set(p.trim);
        if (matByName.mat_wire_edge) matByName.mat_wire_edge.color.set(p.wireTint);
        for (const [mName, dInt, nInt] of [
            ['mat_wire_edge', 0.90, 1.75],
            ['mat_arc_beam', 0.82, 1.65],
            ['mat_rune_mask', 0.78, 1.55],
            ['mat_glyph_mask', 0.72, 1.50],
            ['mat_core_solid', 0.95, 1.85],
            ['mat_halo_blend', 0.65, 1.35],
            ['mat_emitter_decal', 0.55, 1.30]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Dark metallic holographic emitter base (ensures daylight/snow readability)
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBaseOuter, 0],
        [L.rBaseOuter, 0.022 * S],
        [L.rBaseCap * 1.12, 0.048 * S],
        [L.rBaseCap, L.baseTopY],
        [0, L.baseTopY]
    ], 24);
    const backingMesh = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backingMesh);
    backingGeo.dispose();

    const dialSize = L.rBaseCap * 1.72;
    mountSurfaceDecal('vfx_emitter_dial_decal', backingMesh, matEmitterDecal, [dialSize, dialSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const footGeo = makeRoundedBox(L.footW, L.footH, L.footD, 0.014 * S, 2);
    for (let f = 0; f < 4; f++) {
        const fa = (f / 4) * Math.PI * 2 + Math.PI * 0.25;
        const foot = makeMesh(`vfx_emitter_foot_${f + 1}`, footGeo, matFrame);
        foot.position.set(Math.cos(fa) * L.rBaseOuter * 0.88, L.footH * 0.5, Math.sin(fa) * L.rBaseOuter * 0.88);
        foot.rotation.y = -fa + Math.PI * 0.5;
        animGroup.add(foot);
    }
    footGeo.dispose();

    // Outer ground rune ring pivot
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.024 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerDiscGeo = new THREE.RingGeometry(L.rRingInner, L.rRingOuter, 28);
    outerDiscGeo.rotateX(-Math.PI * 0.5);
    const outerDisc = makeMesh('vfx_ground_rune_disc', outerDiscGeo, matRuneMask, false);
    outerDisc.userData.allowFloat = true;
    ringOuterPivot.add(outerDisc);
    outerDiscGeo.dispose();

    if (hasOrbitRings) {
        const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
        for (let p = 0; p < 4; p++) {
            const pa = (p / 4) * Math.PI * 2;
            const prism = makeMesh(`vfx_data_prism_${p + 1}`, prismGeo, matTrim);
            prism.position.set(Math.cos(pa) * L.rRingOuter * 0.94, 0.24 * S + (p % 2) * 0.14 * S, Math.sin(pa) * L.rRingOuter * 0.94);
            prism.rotation.set(0.35, pa, 0.22);
            prism.userData.allowFloat = true;
            ringOuterPivot.add(prism);
        }
        prismGeo.dispose();
    }

    // Floating bob pivot for the suspended wireframe cube assembly
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.cubeCenterY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.06, bobHz: 0.85 }
    }));

    // Primary outer wireframe cube rotor
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'YXZ', axes: ['x', 'y', 'z'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cubeTiltOffset = makeOffsetGroup(rotorPivot, 'cube_tilt_offset', { rot: [0.34, 0.48, 0.24] });

    const CUBE_CORNERS = [
        [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
        [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
    ];
    const CUBE_EDGES = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7]
    ];

    const outerPts = CUBE_CORNERS.map(([sx, sy, sz]) => [sx * L.halfCube, sy * L.halfCube, sz * L.halfCube]);
    for (let e = 0; e < CUBE_EDGES.length; e++) {
        const [a, b] = CUBE_EDGES[e];
        const edgeMesh = makeStrutBetween(`vfx_outer_edge_${e + 1}`, outerPts[a], outerPts[b], L.rOuterEdge, matWireEdge, {
            embed: 0.008 * S, radialSeg: 8, shadow: false, parent: cubeTiltOffset
        });
        edgeMesh.userData.allowFloat = true;
    }

    const outerNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOuterNode, 0)));
    for (let n = 0; n < outerPts.length; n++) {
        const node = makeMesh(`vfx_outer_node_${n + 1}`, outerNodeGeo, matFrame);
        node.position.set(outerPts[n][0], outerPts[n][1], outerPts[n][2]);
        node.userData.allowFloat = true;
        cubeTiltOffset.add(node);
    }
    outerNodeGeo.dispose();

    // Branched internal energy arcs tying outer corners toward the glowing core
    const ARC_CORNER_IDX = [0, 2, 5, 7];
    for (let k = 0; k < ARC_CORNER_IDX.length; k++) {
        const pCorner = outerPts[ARC_CORNER_IDX[k]];
        const pCoreEdge = [pCorner[0] * 0.22, pCorner[1] * 0.22, pCorner[2] * 0.22];
        const arcGeo = makeLightningBoltGeo(pCoreEdge, pCorner, {
            segments: 6, jaggedness: 0.032 * S, radius: 0.007 * S, branches: 1, seed: 101 + k * 17
        });
        const arcMesh = makeMesh(`vfx_core_arc_${k + 1}`, arcGeo, matArcBeam, false);
        arcMesh.userData.allowFloat = true;
        cubeTiltOffset.add(arcMesh);
        arcGeo.dispose();
    }

    // Counter-rotating inner tesseract & orbital glyph ring pivot
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'YXZ', axes: ['x', 'y', 'z'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    if (hasInnerTesseract) {
        const innerCubeOffset = makeOffsetGroup(ringInnerPivot, 'inner_cube_offset', { rot: [-0.28, 0.78, -0.22] });
        const innerPts = CUBE_CORNERS.map(([sx, sy, sz]) => [sx * L.halfInner, sy * L.halfInner, sz * L.halfInner]);
        for (let e = 0; e < CUBE_EDGES.length; e++) {
            const [a, b] = CUBE_EDGES[e];
            const innerEdge = makeStrutBetween(`vfx_inner_edge_${e + 1}`, innerPts[a], innerPts[b], L.rInnerEdge, matWireEdge, {
                embed: 0.006 * S, radialSeg: 6, shadow: false, parent: innerCubeOffset
            });
            innerEdge.userData.allowFloat = true;
        }
        const innerNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rInnerNode, 0)));
        for (let n = 0; n < innerPts.length; n++) {
            const iNode = makeMesh(`vfx_inner_node_${n + 1}`, innerNodeGeo, matTrim);
            iNode.position.set(innerPts[n][0], innerPts[n][1], innerPts[n][2]);
            iNode.userData.allowFloat = true;
            innerCubeOffset.add(iNode);
        }
        innerNodeGeo.dispose();
    }

    if (hasOrbitRings) {
        for (let a = 0; a < 3; a++) {
            const sectorGeo = makeShockwaveRingGeo(L.rOrbitInner, L.rOrbitOuter, 0.09 * S, {
                arcDeg: 102, startDeg: a * 120, waveCount: 3, radialSeg: 16, ringSeg: 3
            });
            const sectorMesh = makeMesh(`vfx_orbit_glyph_${a + 1}`, sectorGeo, matGlyphMask, false);
            sectorMesh.userData.allowFloat = true;
            ringInnerPivot.add(sectorMesh);
            sectorGeo.dispose();
        }
    }

    // Energy core pivot with single glTF-safe volumetric dual-shell
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 30, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeRoundedBox(L.coreBoxSize, L.coreBoxSize, L.coreBoxSize, L.coreBoxSize * 0.18, 2);
    const shellPair = makeVolumetricShellPair('vfx_cube_energy_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    shellPair.coreMesh.userData.allowFloat = true;
    shellPair.haloMesh.userData.allowFloat = true;
    corePivot.add(shellPair.group);
    coreGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.cubeCenterY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_vfx_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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