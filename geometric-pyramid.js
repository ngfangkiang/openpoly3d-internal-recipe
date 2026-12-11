// Asset: geometric_pyramid | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'geometric_pyramid',
    name: 'Geometric Pyramid',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_sculpture'],
    sceneTags: ['abstract', 'geometric', 'pyramid', 'prism', 'sculpture', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'alabaster_cobalt', 'emerald_prism'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pyramidHeight: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.15, step: 0.05 },
        orbitCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Gold Hero',
            values: { colorway: 'obsidian_gold', accentColor: '', pyramidHeight: 0.92, orbitCount: 2, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Floor Pyramid',
            values: { colorway: 'alabaster_cobalt', accentColor: '', pyramidHeight: 0.72, orbitCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sovereign Spire',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', pyramidHeight: 1.15, orbitCount: 2, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Prism Core',
            values: { colorway: 'emerald_prism', accentColor: '#00E5FF', pyramidHeight: 0.96, orbitCount: 2, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Alabaster Single Orbit',
            values: { colorway: 'alabaster_cobalt', accentColor: '#FF3B6B', pyramidHeight: 0.82, orbitCount: 1, hasPedestal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['geometric_octahedron', 'kinetic_gyro_monolith', 'faceted_torus_knot', 'minimal_cube_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'alabaster_cobalt', 'emerald_prism'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pyramidHeight = clamp(options.pyramidHeight, 0.72, 1.15, 0.92);
    const orbitCount = clampInt(options.orbitCount, 0, 2, 2);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pyramidHeight, orbitCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        obsidian_gold: { body: '#2B303A', metal: '#D4A24C', plinth: '#232730', glass: '#8FD3F4', glow: '#FF9E2C' },
        alabaster_cobalt: { body: '#EAECEF', metal: '#2F6FD6', plinth: '#282F3B', glass: '#B8E4FA', glow: '#00E5FF' },
        emerald_prism: { body: '#27453C', metal: '#B8C4D0', plinth: '#1E2825', glass: '#7CE8D8', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const pyrH = pyramidHeight * S;
    const pyrW = 0.78 * S;
    const plinthH = hasPedestal ? 0.15 * S : 0;
    const plinthTrimH = hasPedestal ? 0.042 * S : 0;
    const footH = hasPedestal ? 0.026 * S : 0;
    const baseY = hasPedestal ? (footH + plinthH + plinthTrimH - 0.016 * S) : 0;
    const collarH = 0.068 * S;
    const lowerY0 = baseY + collarH - 0.010 * S;
    const lowerH = pyrH * 0.44;
    const channelH = pyrH * 0.055;
    const midY0 = lowerY0 + lowerH + channelH - 0.014 * S;
    const midH = pyrH * 0.28;
    const capY0 = midY0 + midH - 0.008 * S;
    const capH = pyrH * 0.26;
    const rBase = (pyrW * 0.5) * Math.SQRT2;
    const rLowerTop = rBase * 0.62;
    const rChannel = rLowerTop * 0.90;
    const rMidBot = rLowerTop * 0.98;
    const rMidTop = rBase * 0.34;
    const rCap = rMidTop * 0.92;
    const apexY = capY0 + capH;

    const L = strictLayout({
        S, pyrH, pyrW,
        plinthW: 0.92 * S, plinthH, plinthD: 0.92 * S, plinthTrimH, footH,
        baseY, collarH,
        lowerY0, lowerH, channelH,
        midY0, midH,
        capY0, capH, apexY,
        rBase, rLowerTop, rChannel, rMidBot, rMidTop, rCap,
        coreY: capY0 + capH * 0.38,
        orbitY: lowerY0 + pyrH * 0.50,
        rOrbit1: pyrW * 0.64,
        rOrbit2: pyrW * 0.76
    });

    const matBody = makeMat('mat_pyramid_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_pyramid_frame', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_pyramid_base', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pyramid_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_pyramid_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pyramid_body) matByName.mat_pyramid_body.color.set(p.body);
        if (matByName.mat_pyramid_frame) matByName.mat_pyramid_frame.color.set(p.metal);
        if (matByName.mat_pyramid_base) matByName.mat_pyramid_base.color.set(p.plinth);
        if (matByName.mat_pyramid_glass) matByName.mat_pyramid_glass.color.set(p.glass);
        if (matByName.mat_pyramid_core) {
            matByName.mat_pyramid_core.color.set(g);
            setDayEmissive(matByName.mat_pyramid_core, g, 0.35);
            setNightEmissive(matByName.mat_pyramid_core, g, 1.55);
        }
    });

    if (hasPedestal) {
        const plinthLower = markNamedPart(makeMesh(
            'pyramid_plinth_lower',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthLower.position.set(0, L.footH + L.plinthH * 0.5 - 0.008 * S, 0);
        animGroup.add(plinthLower);

        const plinthTrim = markNamedPart(makeMesh(
            'pyramid_plinth_trim',
            makeRoundedBox(L.plinthW * 0.86, L.plinthTrimH, L.plinthD * 0.86, 0.018 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        plinthTrim.position.set(0, L.footH + L.plinthH + L.plinthTrimH * 0.5 - 0.016 * S, 0);
        animGroup.add(plinthTrim);

        const footGeo = makeRoundedBox(0.12 * S, L.footH, 0.12 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`pyramid_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * L.plinthW * 0.38, L.footH * 0.5, sz * L.plinthD * 0.38);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'pyramid_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        mountOnBounds(plaqueBezel, plinthLower, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_pyramid_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#F5F7FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('POLY-04 PYRAMID', w * 0.5, h * 0.42, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(w * 0.22, h * 0.70, w * 0.56, 10);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('pyramid_plaque_face', plaqueBezel, matPlaque, [0.27 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearVent = makeMesh(
            'pyramid_plinth_rear_vent',
            makeRecessedPanel(0.36 * S, 0.088 * S, 0.036 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
            matMetal
        );
        rearVent.position.set(0, L.footH + L.plinthH * 0.5 - 0.008 * S, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(rearVent);
    }

    const baseCollar = markNamedPart(makeMesh(
        'pyramid_base_collar',
        makeRoundedBox(L.pyrW * 1.05, L.collarH, L.pyrW * 1.05, 0.024 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    baseCollar.position.set(0, L.baseY + L.collarH * 0.5, 0);
    animGroup.add(baseCollar);

    const lowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rLowerTop, L.lowerH], [0, L.lowerH]
    ], 4)));
    const lowerTier = markNamedPart(makeMesh('pyramid_tier_lower', lowerGeo, matBody));
    lowerTier.position.set(0, L.lowerY0, 0);
    lowerTier.rotation.y = Math.PI * 0.25;
    animGroup.add(lowerTier);

    const chanGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rChannel, 0], [L.rChannel * 0.96, L.channelH], [0, L.channelH]
    ], 4)));
    const midChannel = markNamedPart(makeMesh('pyramid_mid_channel', chanGeo, matMetal));
    midChannel.position.set(0, L.lowerY0 + L.lowerH - 0.008 * S, 0);
    midChannel.rotation.y = Math.PI * 0.25;
    animGroup.add(midChannel);

    const midGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rMidBot, 0], [L.rMidTop, L.midH], [0, L.midH]
    ], 4)));
    const midTier = markNamedPart(makeMesh('pyramid_tier_mid', midGeo, matBody));
    midTier.position.set(0, L.midY0, 0);
    midTier.rotation.y = Math.PI * 0.25;
    animGroup.add(midTier);

    const apexCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rMidTop * 1.03, 0], [L.rCap * 1.02, 0.032 * S], [0, 0.032 * S]
    ], 4)));
    const apexCollar = markNamedPart(makeMesh('pyramid_apex_collar', apexCollarGeo, matMetal));
    apexCollar.position.set(0, L.capY0 - 0.010 * S, 0);
    apexCollar.rotation.y = Math.PI * 0.25;
    animGroup.add(apexCollar);

    const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rCap, 0], [0.005 * S, L.capH], [0, L.capH]
    ], 4)));
    const capstone = markNamedPart(makeMesh('pyramid_capstone_glass', capGeo, matGlass, false));
    capstone.position.set(0, L.capY0, 0);
    capstone.rotation.y = Math.PI * 0.25;
    animGroup.add(capstone);

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.004 * S, 0.056 * S], [0, 0.056 * S]
    ], 4)));
    const finial = markNamedPart(makeMesh('pyramid_apex_finial', finialGeo, matMetal));
    finial.position.set(0, L.apexY - 0.026 * S, 0);
    finial.rotation.y = Math.PI * 0.25;
    animGroup.add(finial);

    const cornerDirs = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
    const bracketGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.012 * S, 2, roleProfile.smoothness);
    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const halfBase = L.pyrW * 0.5;
    const halfMid = L.rLowerTop * Math.SQRT1_2;
    const halfCap = L.rCap * Math.SQRT1_2;

    for (let i = 0; i < cornerDirs.length; i++) {
        const [sx, sz] = cornerDirs[i];
        makeStrutBetween(
            `pyramid_rib_${i}`,
            [sx * (halfBase - 0.008 * S), L.lowerY0 + 0.006 * S, sz * (halfBase - 0.008 * S)],
            [sx * (halfCap + 0.004 * S), L.capY0 + 0.012 * S, sz * (halfCap + 0.004 * S)],
            [0.024 * S, 0.016 * S],
            matMetal,
            { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
        );

        const bracket = makeMesh(`pyramid_bracket_${i}`, bracketGeo, matMetal);
        bracket.position.set(sx * (halfMid * 0.98), L.lowerY0 + L.lowerH + L.channelH * 0.35, sz * (halfMid * 0.98));
        bracket.rotation.y = Math.PI * 0.25;
        animGroup.add(bracket);

        const stud = makeMesh(`pyramid_corner_stud_${i}`, studGeo, matCore, false);
        stud.position.set(sx * (L.pyrW * 0.49), L.baseY + L.collarH * 0.52, sz * (L.pyrW * 0.49));
        animGroup.add(stud);
    }
    bracketGeo.dispose();
    studGeo.dispose();

    const slopeFlatRad = Math.atan2(halfBase - halfMid, L.lowerH);
    const faceMidDist = (halfBase + halfMid) * 0.5;
    const faceMidY = L.lowerY0 + L.lowerH * 0.5;
    const inlayGeo = makeRoundedBox(L.pyrW * 0.34, L.lowerH * 0.44, 0.026 * S, 0.008 * S, 2, roleProfile.smoothness);
    const faceYaws = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];
    for (let i = 0; i < faceYaws.length; i++) {
        const yaw = faceYaws[i];
        const inlayHolder = makeOffsetGroup(animGroup, `pyramid_inlay_holder_${i}`, [0, yaw, 0], [0, faceMidY, 0]);
        const inlay = makeMesh(`pyramid_face_inlay_${i}`, inlayGeo, matMetal);
        inlay.position.set(0, 0, faceMidDist - 0.004 * S);
        inlay.rotation.x = -slopeFlatRad;
        inlayHolder.add(inlay);
    }
    inlayGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh('pyramid_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0))), matCore, false);
    coreGem.userData.allowFloat = true;
    const coreCageGeo = new THREE.TorusGeometry(0.092 * S, 0.010 * S, 6, 4);
    const coreCage = makeMesh('pyramid_core_cage', bakeConvexEdgeHighlight(makeFaceted(coreCageGeo)), matMetal, false);
    coreCage.rotation.x = Math.PI * 0.5;
    coreCage.userData.allowFloat = true;
    corePivot.add(coreGem, coreCage);

    if (orbitCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbitY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', [0.36, 0, 0.24], [0, 0, 0]);
        const ring1Geo = new THREE.TorusGeometry(L.rOrbit1, 0.018 * S, 8, 32);
        const ring1Mesh = makeMesh('pyramid_orbit_ring_1', ring1Geo, matMetal);
        ring1Mesh.rotation.x = Math.PI * 0.5;
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const node1Geo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
        for (const sgn of [-1, 1]) {
            const node = makeMesh(`pyramid_orbit_node_1_${sgn > 0 ? 'a' : 'b'}`, node1Geo, matCore, false);
            node.position.set(sgn * L.rOrbit1, 0, 0);
            node.userData.allowFloat = true;
            ring1Offset.add(node);
        }
        node1Geo.dispose();
    }

    if (orbitCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbitY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', [-0.42, 0, -0.32], [0, 0, 0]);
        const ring2Geo = new THREE.TorusGeometry(L.rOrbit2, 0.015 * S, 8, 36);
        const ring2Mesh = makeMesh('pyramid_orbit_ring_2', ring2Geo, matBody);
        ring2Mesh.rotation.x = Math.PI * 0.5;
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const node2Geo = makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.012 * S, 2, roleProfile.smoothness);
        for (const sgn of [-1, 1]) {
            const node = makeMesh(`pyramid_orbit_node_2_${sgn > 0 ? 'a' : 'b'}`, node2Geo, matMetal);
            node.position.set(0, 0, sgn * L.rOrbit2);
            node.userData.allowFloat = true;
            ring2Offset.add(node);
        }
        node2Geo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.apexY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_pyramid_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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