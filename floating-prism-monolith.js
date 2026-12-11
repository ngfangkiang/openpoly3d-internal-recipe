// Asset: floating_prism_monolith | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Sculptural levitating split-prism monolith with refractive crystal core, orbiting gyro rings & optional magnetic plinth.
// Rig: handheld_showcase (core_pivot + ring_1/2_pivot idleMotion), socket_label_anchor, 5-tier PBR roughness ladder.

export const meta = {
    id: 'floating_prism_monolith',
    name: 'Floating Prism Monolith',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'levitating_sculpture', 'orbital_icon'],
    sceneTags: ['abstract', 'prism', 'monolith', 'floating', 'crystal', 'showcase', 'sculpture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyan', options: ['obsidian_cyan', 'alabaster_gold', 'cobalt_prism'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        monolithDepth: { type: 'number', group: 'proportion', default: 0.26, min: 0.18, max: 0.34, step: 0.04 },
        orbitCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Cyan Monolith',
            values: { colorway: 'obsidian_cyan', accentColor: '', monolithDepth: 0.26, orbitCount: 2, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Alabaster Obelisk',
            values: { colorway: 'alabaster_gold', accentColor: '', monolithDepth: 0.18, orbitCount: 0, hasPedestal: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cobalt Relic',
            values: { colorway: 'cobalt_prism', accentColor: '', monolithDepth: 0.34, orbitCount: 2, hasPedestal: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Magenta Resonance',
            values: { colorway: 'obsidian_cyan', accentColor: '#FF3B6B', monolithDepth: 0.26, orbitCount: 1, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Zero-G Floating Prism',
            values: { colorway: 'alabaster_gold', accentColor: '#00E5FF', monolithDepth: 0.22, orbitCount: 2, hasPedestal: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'levitating_torus_sculpture',
        'crystalline_gyro_totem',
        'iridescent_ribbon_monument',
        'kinetic_pendulum_plinth'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyan', 'alabaster_gold', 'cobalt_prism'], 'obsidian_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const monolithDepth = clamp(options.monolithDepth, 0.18, 0.34, 0.26);
    const orbitCount = clampInt(options.orbitCount, 0, 2, 2);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, monolithDepth, orbitCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        obsidian_cyan: { body: '#2B323D', trim: '#B8C4D0', plinth: '#3A414A', glass: '#8FD3F4', glow: '#00E5FF' },
        alabaster_gold: { body: '#ECE6DC', trim: '#D4A24C', plinth: '#525964', glass: '#C8E9FA', glow: '#FF9E2C' },
        cobalt_prism: { body: '#2F6FD6', trim: '#DCE4EC', plinth: '#252B36', glass: '#9CE5FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        hasPedestal,
        orbitCount,
        plinthW: 0.72 * S,
        plinthH: 0.15 * S,
        plinthD: 0.64 * S,
        collarW: 0.56 * S,
        collarH: 0.055 * S,
        collarD: 0.50 * S,
        hoverGap: 0.18 * S,
        monoW: 0.36 * S,
        monoD: monolithDepth * S,
        lowerH: 0.36 * S,
        coreGapH: 0.22 * S,
        upperH: 0.42 * S,
        rCore: 0.125 * S,
        rOrbit1: 0.44 * S,
        rOrbit2: 0.34 * S,
        monolithCenterY: hasPedestal ? (0.15 + 0.055 + 0.18 + 0.36 + 0.11) * S : 0
    });

    const matBody = makeMat('mat_monolith_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.22,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_monolith_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_monolith_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matGlass = makeMat('mat_prism_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matCore = makeMat('mat_prism_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.35, 0.72] });

    const matPlaque = makeCanvasDecal('mat_monolith_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121721';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.beginPath();
        ctx2d.moveTo(58, h * 0.22);
        ctx2d.lineTo(86, h * 0.50);
        ctx2d.lineTo(58, h * 0.78);
        ctx2d.lineTo(30, h * 0.50);
        ctx2d.closePath();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.fillText('PRISM-01', 114, h * 0.50, w - 144);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('RESONANCE MONOLITH', 114, h * 0.77, w - 144);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monolith_body) matByName.mat_monolith_body.color.set(p.body);
        if (matByName.mat_monolith_trim) matByName.mat_monolith_trim.color.set(p.trim);
        if (matByName.mat_monolith_plinth) matByName.mat_monolith_plinth.color.set(p.plinth);
        if (matByName.mat_prism_glass) matByName.mat_prism_glass.color.set(p.glass);
        if (matByName.mat_prism_core) {
            matByName.mat_prism_core.color.set(g);
            setDayEmissive(matByName.mat_prism_core, g, 0.42);
            setNightEmissive(matByName.mat_prism_core, g, 1.55);
        }
        if (matByName.mat_monolith_plaque_decal) {
            setDayEmissive(matByName.mat_monolith_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_monolith_plaque_decal, g, 1.25);
        }
    });

    const markFloat = (mesh) => {
        mesh.userData.allowFloat = true;
        return mesh;
    };

    let plinthMesh = null;
    if (L.hasPedestal) {
        plinthMesh = markNamedPart(makeMesh(
            'monolith_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.55, 0.94),
            matPlinth
        ));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);

        const footGeo = makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.010 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
                foot.position.set(sx * (L.plinthW * 0.39), 0.016 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const collar = markNamedPart(makeMesh(
            'plinth_emitter_collar',
            makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.020 * S, 3, 2.55, 0.92),
            matBody
        ));
        collar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.012 * S, 0);
        animGroup.add(collar);

        const emitterBay = makeMesh(
            'plinth_emitter_bay',
            makeRecessedPanel(L.collarW * 0.72, 0.038 * S, L.collarD * 0.72, 0.035 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }),
            matPlinth
        );
        emitterBay.position.set(0, L.plinthH + L.collarH - 0.018 * S, 0);
        animGroup.add(emitterBay);

        const emitterRingGeo = new THREE.TorusGeometry(0.135 * S, 0.014 * S, 8, 24);
        const emitterRing = makeMesh('plinth_emitter_ring', emitterRingGeo, matCore, false);
        emitterRing.rotation.x = Math.PI * 0.5;
        emitterRing.position.set(0, L.plinthH + L.collarH - 0.010 * S, 0);
        animGroup.add(emitterRing);
        emitterRingGeo.dispose();

        const prongGeo = makeRoundedBox(0.036 * S, 0.082 * S, 0.048 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const prong = makeMesh(`plinth_emitter_prong_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, prongGeo, matTrim);
                prong.position.set(sx * (L.collarW * 0.34), L.plinthH + L.collarH + 0.014 * S, sz * (L.collarD * 0.32));
                prong.rotation.set(-sz * 0.24, 0, sx * 0.24);
                animGroup.add(prong);
            }
        }
        prongGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'plinth_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.095 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matTrim
        ));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);
        mountSurfaceDecal('plinth_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearVent = makeMesh(
            'plinth_rear_vent',
            makeRecessedPanel(0.30 * S, 0.072 * S, 0.036 * S, 0.022 * S, 0.020 * S, 0.005 * S, { upAxis: '-z' }),
            matBody
        );
        mountOnBounds(rearVent, plinthMesh, '-z', 0.012 * S, [0, 0, 0], animGroup);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.monolithCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.65 }
    }));

    const lowerPts = [
        [-L.monoW * 0.44, 0],
        [L.monoW * 0.44, 0],
        [L.monoW * 0.36, -L.lowerH * 0.62],
        [0, -L.lowerH],
        [-L.monoW * 0.36, -L.lowerH * 0.62]
    ];
    const lowerGeo = makeBeveledExtrude(lowerPts, L.monoD, 0.020 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.018 * S, smoothBevel: true, bevelHighlight: 0.14
    });
    const lowerSlab = markNamedPart(markFloat(makeMesh('prism_lower_slab', lowerGeo, matBody)));
    lowerSlab.position.set(0, -L.coreGapH * 0.5, 0);
    corePivot.add(lowerSlab);

    const lowerFrontRecess = markFloat(makeMesh(
        'prism_lower_front_channel',
        makeRecessedPanel(L.monoW * 0.46, L.lowerH * 0.48, 0.036 * S, 0.024 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' }),
        matPlinth
    ));
    mountOnBounds(lowerFrontRecess, lowerSlab, '+z', 0.014 * S, [0, L.lowerH * 0.10, 0], corePivot);

    const lowerRearRecess = markFloat(makeMesh(
        'prism_lower_rear_channel',
        makeRecessedPanel(L.monoW * 0.42, L.lowerH * 0.44, 0.036 * S, 0.022 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' }),
        matPlinth
    ));
    mountOnBounds(lowerRearRecess, lowerSlab, '-z', 0.014 * S, [0, L.lowerH * 0.10, 0], corePivot);

    const sideRibGeo = makeRoundedBox(0.036 * S, L.lowerH * 0.52, L.monoD * 0.62, 0.009 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const rib = markFloat(makeMesh(`prism_lower_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim));
        rib.position.set(sx * (L.monoW * 0.42), -L.coreGapH * 0.5 - L.lowerH * 0.30, 0);
        rib.rotation.z = -sx * 0.12;
        corePivot.add(rib);
    }
    sideRibGeo.dispose();

    const coreCrystal = markNamedPart(markFloat(makeMesh(
        'prism_core_crystal',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.72, 0))),
        matCore,
        false
    )));
    coreCrystal.scale.set(0.88, 1.42, 0.88);
    corePivot.add(coreCrystal);

    const glassShell = markNamedPart(markFloat(makeMesh(
        'prism_refractive_shell',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 1.18, 0))),
        matGlass,
        false
    )));
    glassShell.scale.set(0.96, 1.38, 0.96);
    glassShell.rotation.y = Math.PI * 0.25;
    corePivot.add(glassShell);

    const upperPts = [
        [-L.monoW * 0.46, 0],
        [L.monoW * 0.46, 0],
        [L.monoW * 0.36, L.upperH * 0.66],
        [0, L.upperH],
        [-L.monoW * 0.36, L.upperH * 0.66]
    ];
    const upperGeo = makeBeveledExtrude(upperPts, L.monoD, 0.020 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.018 * S, smoothBevel: true, bevelHighlight: 0.14
    });
    const upperSlab = markNamedPart(markFloat(makeMesh('prism_upper_crown', upperGeo, matBody)));
    upperSlab.position.set(0, L.coreGapH * 0.5, 0);
    corePivot.add(upperSlab);

    const upperFrontTrim = markFloat(makeMesh(
        'prism_upper_front_plate',
        makeRecessedPanel(L.monoW * 0.48, L.upperH * 0.44, 0.036 * S, 0.024 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' }),
        matTrim
    ));
    mountOnBounds(upperFrontTrim, upperSlab, '+z', 0.014 * S, [0, -L.upperH * 0.08, 0], corePivot);

    const upperRearSpine = markFloat(makeMesh(
        'prism_upper_rear_spine',
        makeRoundedBox(0.068 * S, L.upperH * 0.54, 0.056 * S, 0.012 * S, 2, 2.55),
        matTrim
    ));
    mountOnBounds(upperRearSpine, upperSlab, '-z', 0.014 * S, [0, -L.upperH * 0.06, 0], corePivot);

    const heroCrest = markNamedPart(markFloat(makeMesh(
        'prism_asymmetric_crest',
        makeRoundedBox(0.044 * S, L.upperH * 0.46, L.monoD * 0.54, 0.010 * S, 2, 2.5),
        matTrim
    )));
    heroCrest.position.set(L.monoW * 0.44, L.coreGapH * 0.5 + L.upperH * 0.38, -0.012 * S);
    heroCrest.rotation.z = -0.22;
    corePivot.add(heroCrest);

    const crownInlay = markFloat(makeMesh(
        'prism_crown_inlay',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0))),
        matCore,
        false
    ));
    crownInlay.scale.set(1.0, 0.55, 1.0);
    crownInlay.position.set(0, L.coreGapH * 0.5 + L.upperH + 0.012 * S, 0);
    corePivot.add(crownInlay);

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.064 * S, 0)));
    const shardL = markFloat(makeMesh('prism_flank_shard_l', shardGeo, matBody));
    shardL.scale.set(0.55, 1.65, 0.65);
    shardL.position.set(L.monoW * 0.72, 0.045 * S, 0.03 * S);
    shardL.rotation.set(0.12, 0.35, -0.18);
    const shardR = markFloat(makeMesh('prism_flank_shard_r', shardGeo, matTrim));
    shardR.scale.set(0.48, 1.38, 0.58);
    shardR.position.set(-L.monoW * 0.68, -0.055 * S, -0.025 * S);
    shardR.rotation.set(-0.14, -0.28, 0.22);
    corePivot.add(shardL, shardR);
    shardGeo.dispose();

    if (!L.hasPedestal) {
        const chevGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.055 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const chev = markFloat(makeMesh(`prism_float_stabilizer_${sx > 0 ? 'l' : 'r'}`, chevGeo, matTrim));
            chev.position.set(sx * 0.14 * S, -L.coreGapH * 0.5 - L.lowerH - 0.075 * S, 0);
            chev.rotation.z = sx * 0.32;
            corePivot.add(chev);
        }
        chevGeo.dispose();
    }

    if (L.orbitCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.monolithCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.42, 0, 0.24] });
        const ring1Geo = new THREE.TorusGeometry(L.rOrbit1, 0.018 * S, 8, 28);
        ring1Offset.add(markFloat(makeMesh('orbit_ring_outer', ring1Geo, matTrim)));
        ring1Geo.dispose();

        const node1Geo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3;
            const node = markFloat(makeMesh(`orbit_node_outer_${i + 1}`, node1Geo, i === 0 ? matCore : matBody, i !== 0));
            node.position.set(Math.cos(ang) * L.rOrbit1, Math.sin(ang) * L.rOrbit1, 0);
            ring1Offset.add(node);
        }
        node1Geo.dispose();
    }

    if (L.orbitCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.monolithCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: -21, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 1.05 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.52, 0.30, -0.34] });
        const ring2Geo = new THREE.TorusGeometry(L.rOrbit2, 0.013 * S, 8, 24);
        ring2Offset.add(markFloat(makeMesh('orbit_ring_inner', ring2Geo, matBody)));
        ring2Geo.dispose();

        const node2Geo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
        for (let i = 0; i < 2; i++) {
            const ang = i * Math.PI + 0.5;
            const satNode = markFloat(makeMesh(`orbit_node_inner_${i + 1}`, node2Geo, matCore, false));
            satNode.position.set(Math.cos(ang) * L.rOrbit2, Math.sin(ang) * L.rOrbit2, 0);
            ring2Offset.add(satNode);
        }
        node2Geo.dispose();
    }

    const labelY = L.monolithCenterY + L.coreGapH * 0.5 + L.upperH + 0.16 * S;
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    if (plinthMesh) {
        addAutoCollider(plinthMesh, { name: 'col_monolith_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }
    addAutoCollider(corePivot, { name: 'col_monolith_core', type: 'box', parentNode: corePivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: L.hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: L.hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}