// Asset: penrose_triangle_sculpture | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Architectural 3D Penrose Tribar showcase sculpture with mitered interlocking beams, stepped illusions & kinetic core.
// Archetype: #9 web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'penrose_triangle_sculpture',
    name: 'Penrose Triangle Sculpture',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'hero_sculpture'],
    sceneTags: ['abstract', 'penrose', 'triangle', 'sculpture', 'impossible', 'gallery', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gallery_obsidian', options: ['gallery_obsidian', 'royal_brass', 'cobalt_ceramic', 'jade_prism'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.02 },
        orbitRingCount: { type: 'integer', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        hasCoreCrystal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gallery Obsidian Tribar', values: { colorway: 'gallery_obsidian', accentColor: '', extrudeDepth: 0.18, orbitRingCount: 1, hasCoreCrystal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Cobalt Frame', values: { colorway: 'cobalt_ceramic', accentColor: '', extrudeDepth: 0.14, orbitRingCount: 0, hasCoreCrystal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Monument', values: { colorway: 'royal_brass', accentColor: '', extrudeDepth: 0.24, orbitRingCount: 2, hasCoreCrystal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Paradox Resonance', values: { colorway: 'gallery_obsidian', accentColor: '#00E5FF', extrudeDepth: 0.20, orbitRingCount: 2, hasCoreCrystal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Prism Monolith', values: { colorway: 'jade_prism', accentColor: '#FF9E2C', extrudeDepth: 0.22, orbitRingCount: 0, hasCoreCrystal: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mobius_infinity_loop', 'klein_bottle_prism', 'hypercube_tesseract_monolith', 'kinetic_armillary_sphere'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gallery_obsidian', 'royal_brass', 'cobalt_ceramic', 'jade_prism'], 'gallery_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const orbitRingCount = clampInt(options.orbitRingCount, 0, 2, 1);
    const hasCoreCrystal = options.hasCoreCrystal !== undefined ? Boolean(options.hasCoreCrystal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, orbitRingCount, hasCoreCrystal, nightMode, scale: S });

    const PALETTES = {
        gallery_obsidian: { primary: '#E6E9F0', metal: '#D4A24C', plinth: '#232832', glass: '#8FD3F4', glow: '#00E5FF' },
        royal_brass: { primary: '#F3E9DC', metal: '#D8A648', plinth: '#2A221E', glass: '#FFE0A3', glow: '#FF9E2C' },
        cobalt_ceramic: { primary: '#DCE6F5', metal: '#2F6FD6', plinth: '#1E2530', glass: '#8FD3F4', glow: '#38BDF8' },
        jade_prism: { primary: '#E2F2EC', metal: '#3B8C5A', plinth: '#222D2A', glass: '#A7F3D0', glow: '#34D399' }
    };
    const pal = PALETTES[colorway] || PALETTES.gallery_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const SQRT3 = Math.sqrt(3);
    const plinthW = 0.76 * S;
    const plinthH = 0.14 * S;
    const plinthD = 0.56 * S;
    const tierH = 0.044 * S;
    const cradleGap = 0.125 * S;
    const rTri = 0.40 * S;
    const beamW = 0.132 * S;
    const beamD = extrudeDepth * S;
    const sculpY = plinthH + tierH + cradleGap + beamW * 0.5 + rTri * 0.5;

    const L = strictLayout({
        S, plinthW, plinthH, plinthD, tierH, cradleGap,
        rTri, beamW, beamD, sculpY,
        sideLen: rTri * SQRT3,
        rCorner: beamW * 0.66,
        rOrbit1: 0.49 * S,
        rOrbit2: 0.57 * S,
        rCore: 0.088 * S,
        rBolt: 0.017 * S
    });

    const matPrimary = makeMat('mat_tribar_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.60
    });
    const matMetal = makeMat('mat_tribar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_tribar_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_tribar_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.52, depthWrite: false, hdrClearcoat: 0.90
    });
    const matGlow = makeMat('mat_tribar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gallery_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tribar_primary) matByName.mat_tribar_primary.color.set(p.primary);
        if (matByName.mat_tribar_metal) matByName.mat_tribar_metal.color.set(p.metal);
        if (matByName.mat_tribar_plinth) matByName.mat_tribar_plinth.color.set(p.plinth);
        if (matByName.mat_tribar_glass) matByName.mat_tribar_glass.color.set(p.glass);
        if (matByName.mat_tribar_glow) {
            matByName.mat_tribar_glow.color.set(g);
            setDayEmissive(matByName.mat_tribar_glow, g, 0.35);
            setNightEmissive(matByName.mat_tribar_glow, g, 1.48);
        }
    });

    // 1. Stepped Gallery Plinth & Mounted Spec Plaque
    const plinthBase = markNamedPart(makeMesh(
        'sculpture_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTier = markNamedPart(makeMesh(
        'sculpture_plinth_tier',
        makeRoundedBox(L.plinthW - 0.12 * S, L.tierH + 0.014 * S, L.plinthD - 0.12 * S, 0.018 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    plinthTier.position.set(0, L.plinthH + L.tierH * 0.5 - 0.007 * S, 0);
    animGroup.add(plinthTier);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
        'sculpture_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_tribar_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121721';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(74, 34);
        ctx2d.lineTo(114, 114);
        ctx2d.lineTo(34, 114);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('PENROSE TRIBAR', 142, 74, w - 166);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('IMPOSSIBLE LOOP · 01', 142, 114, w - 166);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('sculpture_plaque_face', plaqueBezel, matPlaque, [0.29 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Sculpted Cradle Hub & V-Strut Supports
    const yPlinthTop = L.plinthH + L.tierH;
    const yBotEdge = L.sculpY - L.rTri * 0.5;

    const cradleHub = markNamedPart(makeMesh(
        'sculpture_cradle_hub',
        makeRoundedBox(0.16 * S, L.cradleGap + 0.055 * S, 0.14 * S, 0.022 * S, 2, roleProfile.smoothness),
        matPlinth
    ));
    cradleHub.position.set(0, yPlinthTop + L.cradleGap * 0.5, 0);
    animGroup.add(cradleHub);

    const rearCounterFin = makeMesh(
        'sculpture_rear_counter_fin',
        makeRoundedBox(0.048 * S, L.cradleGap * 0.82, 0.11 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    );
    rearCounterFin.position.set(0, yPlinthTop + L.cradleGap * 0.42, -0.095 * S);
    animGroup.add(rearCounterFin);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `sculpture_cradle_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.14 * S, yPlinthTop - 0.006 * S, 0],
            [sx * 0.22 * S, yBotEdge, 0],
            [0.026 * S, 0.022 * S],
            matMetal,
            { embed: 0.024 * S, radialSeg: 10, parent: animGroup }
        );
    }

    // 3. Interlocking 3-Bar Penrose Triangle Sculpture
    const verts = [];
    for (let i = 0; i < 3; i++) {
        const ang = Math.PI * 0.5 + i * (Math.PI * 2 / 3);
        verts.push([L.rTri * Math.cos(ang), L.sculpY + L.rTri * Math.sin(ang)]);
    }

    const halfL = L.sideLen * 0.5;
    const halfW = L.beamW * 0.5;
    const miterGap = 0.006 * S;
    const outerX = halfL + halfW * SQRT3 - miterGap;
    const innerX = halfL - halfW * SQRT3 - miterGap;

    const beamPts = [
        [-outerX, -halfW],
        [outerX, -halfW],
        [innerX, halfW],
        [-innerX, halfW]
    ];
    const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beamPts, L.beamD, 0.014 * S, {
        axis: 'z', bevelSegments: 3, cornerRadius: 0.012 * S
    }));

    const ribbonOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-outerX * 0.86, -halfW * 0.84],
        [outerX * 0.86, -halfW * 0.84],
        [outerX * 0.72, -halfW * 0.16],
        [-outerX * 0.72, -halfW * 0.16]
    ], 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.006 * S }));

    const ribbonStepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-innerX * 0.35, halfW * 0.22],
        [innerX * 0.94, halfW * 0.22],
        [innerX * 0.82, halfW * 0.78],
        [-innerX * 0.25, halfW * 0.78]
    ], 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.005 * S }));

    const recessGeo = makeRecessedPanel(
        innerX * 1.48, L.beamW * 0.44, 0.026 * S, 0.014 * S, 0.014 * S, 0.004 * S
    );
    const glowRailGeo = makeRoundedBox(innerX * 1.62, 0.018 * S, L.beamD * 0.34, 0.005 * S, 2, 2.4);

    for (let i = 0; i < 3; i++) {
        const j = (i + 1) % 3;
        const mx = (verts[i][0] + verts[j][0]) * 0.5;
        const my = (verts[i][1] + verts[j][1]) * 0.5;
        const theta = Math.atan2(verts[j][1] - verts[i][1], verts[j][0] - verts[i][0]);

        const beamGroup = new THREE.Group();
        beamGroup.name = `tribar_arm_group_${i}`;
        beamGroup.position.set(mx, my, 0);
        beamGroup.rotation.z = theta;
        animGroup.add(beamGroup);

        const beamMesh = markNamedPart(makeMesh(`tribar_beam_${i}`, beamGeo, matPrimary));
        beamGroup.add(beamMesh);

        for (const sz of [1, -1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const recess = makeMesh(`tribar_recess_${tag}_${i}`, recessGeo, matPlinth);
            recess.position.set(0, halfW * 0.08, sz * (L.beamD * 0.5 - 0.002 * S));
            if (sz < 0) recess.rotation.y = Math.PI;
            beamGroup.add(recess);

            const ribOuter = makeMesh(`tribar_ribbon_outer_${tag}_${i}`, ribbonOuterGeo, matMetal);
            ribOuter.position.set(0, 0, sz * (L.beamD * 0.5 + 0.006 * S));
            beamGroup.add(ribOuter);

            const ribStep = makeMesh(`tribar_ribbon_step_${tag}_${i}`, ribbonStepGeo, matMetal);
            ribStep.position.set(0, 0, sz * (L.beamD * 0.5 + 0.012 * S));
            beamGroup.add(ribStep);
        }

        const glowRail = makeMesh(`tribar_glow_rail_${i}`, glowRailGeo, matGlow, false);
        glowRail.position.set(0, halfW - 0.004 * S, 0);
        beamGroup.add(glowRail);
    }

    beamGeo.dispose();
    ribbonOuterGeo.dispose();
    ribbonStepGeo.dispose();
    recessGeo.dispose();
    glowRailGeo.dispose();

    // 4. Mitered Corner Lock Knuckles & Hex Fasteners (Zero Coplanar Seams)
    const hexPts = [];
    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
        hexPts.push([L.rCorner * Math.cos(a), L.rCorner * Math.sin(a)]);
    }
    const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.beamD + 0.026 * S, 0.012 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.010 * S
    }));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.020 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < 3; i++) {
        const cornerMesh = markNamedPart(makeMesh(`tribar_corner_${i}`, cornerGeo, matMetal));
        cornerMesh.position.set(verts[i][0], verts[i][1], 0);
        cornerMesh.rotation.z = i * (Math.PI * 2 / 3);
        animGroup.add(cornerMesh);

        for (const sz of [1, -1]) {
            const bolt = makeMesh(`tribar_corner_bolt_${sz > 0 ? 'f' : 'b'}_${i}`, boltGeo, matPlinth);
            bolt.position.set(verts[i][0], verts[i][1], sz * (L.beamD * 0.5 + 0.018 * S));
            animGroup.add(bolt);
        }
    }
    cornerGeo.dispose();
    boltGeo.dispose();

    // 5. Kinetic Floating Core Crystal (Optional Structure Knob)
    if (hasCoreCrystal) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.sculpY, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.75 }
        }));
        const coreInner = makeMesh(
            'sculpture_core_inner',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.74, 0))),
            matGlow,
            false
        );
        coreInner.userData.allowFloat = true;
        const coreShell = makeMesh(
            'sculpture_core_glass_shell',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 1.24, 0))),
            matGlass,
            false
        );
        coreShell.userData.allowFloat = true;
        corePivot.add(coreInner, coreShell);
    }

    // 6. Kinetic Orbiting Gyro Rings (0-2 Structure Knob)
    if (orbitRingCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.sculpY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Geo = new THREE.TorusGeometry(L.rOrbit1, 0.016 * S, 8, 32);
        const ring1Mesh = makeMesh('sculpture_orbit_ring_1', ring1Geo, matMetal);
        ring1Mesh.rotation.set(0.52, 0, 0.28);
        ring1Mesh.userData.allowFloat = true;
        ring1Pivot.add(ring1Mesh);
        ring1Geo.dispose();

        const node1Geo = new THREE.OctahedronGeometry(0.026 * S, 0);
        for (const sgn of [-1, 1]) {
            const orb = makeMesh(`sculpture_orbit_node_1_${sgn > 0 ? 'a' : 'b'}`, node1Geo, matGlow, false);
            orb.position.set(sgn * L.rOrbit1 * Math.cos(0.28), sgn * L.rOrbit1 * Math.sin(0.28), 0);
            orb.userData.allowFloat = true;
            ring1Pivot.add(orb);
        }
        node1Geo.dispose();
    }

    if (orbitRingCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.sculpY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -9, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Geo = new THREE.TorusGeometry(L.rOrbit2, 0.012 * S, 8, 32);
        const ring2Mesh = makeMesh('sculpture_orbit_ring_2', ring2Geo, matPrimary);
        ring2Mesh.rotation.set(-0.62, 0.35, -0.40);
        ring2Mesh.userData.allowFloat = true;
        ring2Pivot.add(ring2Mesh);
        ring2Geo.dispose();
    }

    // 7. Standard Showcase Socket & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.sculpY + L.rTri + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(plinthBase, { name: 'col_sculpture_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_sculpture_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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