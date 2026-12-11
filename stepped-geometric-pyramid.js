// Asset: stepped_geometric_pyramid | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Sculptural stepped geometric pyramid with architectural reveal channels, 4-way axial spines,
// levitating faceted apex crystal, optional tilted orbital gimbal ring, and gallery plinth.

export const meta = {
    id: 'stepped_geometric_pyramid',
    name: 'Stepped Geometric Pyramid',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'abstract_sculpture'],
    sceneTags: ['abstract', 'geometric', 'pyramid', 'stepped', 'sculpture', 'showcase', 'minimal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'alabaster_cobalt', 'jade_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierCount: { type: 'integer', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Gold Monolith',
            values: { colorway: 'obsidian_gold', accentColor: '', tierCount: 5, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Alabaster 4-Tier',
            values: { colorway: 'alabaster_cobalt', accentColor: '', tierCount: 4, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Jade 6-Tier Orbital',
            values: { colorway: 'jade_copper', accentColor: '', tierCount: 6, hasOrbitRing: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Telemetry Monolith',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', tierCount: 5, hasOrbitRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tall 6-Tier Gallery Spire',
            values: { colorway: 'alabaster_cobalt', accentColor: '#FF9E2C', tierCount: 6, hasOrbitRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['floating_faceted_octahedron', 'brushed_metal_torus_knot', 'minimalist_gallery_plinth', 'holographic_grid_cube'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'alabaster_cobalt', 'jade_copper'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierCount = clampInt(options.tierCount, 4, 6, 5);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tierCount, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        obsidian_gold: { primary: '#3A414A', metal: '#D4A24C', plinth: '#232730', reveal: '#1B1F27', glow: '#FF9E2C' },
        alabaster_cobalt: { primary: '#E8ECF2', metal: '#2F6FD6', plinth: '#282E3A', reveal: '#4B5566', glow: '#00E5FF' },
        jade_copper: { primary: '#2E6F5E', metal: '#C97B4B', plinth: '#232B2A', reveal: '#1C2E2B', glow: '#38F2B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const footH = 0.024 * S;
    const plinthBottomY = 0.016 * S;
    const plinthH = 0.14 * S;
    const plinthTopY = plinthBottomY + plinthH;
    const collarH = 0.044 * S;
    const stageTopY = plinthTopY + collarH - 0.008 * S;
    const pyrBodyH = (0.64 + (tierCount - 4) * 0.06) * S;
    const revealH = 0.022 * S;
    const slabH = (pyrBodyH - (tierCount - 1) * revealH) / tierCount;
    const pyrTopY = stageTopY + pyrBodyH;
    const apexY = pyrTopY + 0.165 * S;

    const L = strictLayout({
        S,
        tierCount,
        plinthW: 0.96 * S,
        plinthD: 0.96 * S,
        plinthH,
        footH,
        plinthBottomY,
        plinthTopY,
        collarW: 0.88 * S,
        collarH,
        stageTopY,
        baseW: 0.80 * S,
        topW: 0.28 * S,
        pyrBodyH,
        revealH,
        slabH,
        pyrTopY,
        apexY,
        rCore: 0.105 * S,
        orbitY: stageTopY + pyrBodyH * 0.56,
        rOrbit: 0.60 * S,
        rRingTube: 0.017 * S,
        rSat: 0.034 * S,
        labelY: apexY + 0.22 * S
    });

    const matPrimary = makeMat('mat_pyr_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.44,
        metalness: 0.06,
        hdrClearcoat: 0.55,
        hdrClearcoatRoughness: 0.24,
        microKind: 'stone'
    });
    const matMetal = makeMat('mat_pyr_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_pyr_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matReveal = makeMat('mat_pyr_reveal', 'stone_mineral', {
        color: pal.reveal,
        roughness: 0.66,
        metalness: 0.16,
        microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_pyr_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pyr_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_pyr_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#10141C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        // Geometric stepped pyramid glyph on left
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(34, 104, 72, 18);
        ctx2d.fillRect(46, 80, 48, 18);
        ctx2d.fillRect(58, 56, 24, 18);
        ctx2d.beginPath();
        ctx2d.moveTo(70, 32);
        ctx2d.lineTo(80, 48);
        ctx2d.lineTo(60, 48);
        ctx2d.closePath();
        ctx2d.fill();
        // Title & telemetry bars
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('GEO-PYRAMID', 132, 66, w - 160);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(132, 86, 190, 10);
        ctx2d.fillStyle = '#8FA3B8';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText(`TIERS 0${tierCount} // SERIES V1`, 132, 124, w - 160);
    }, {
        width: 512,
        height: 160,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pyr_primary) matByName.mat_pyr_primary.color.set(p.primary);
        if (matByName.mat_pyr_metal) matByName.mat_pyr_metal.color.set(p.metal);
        if (matByName.mat_pyr_plinth) matByName.mat_pyr_plinth.color.set(p.plinth);
        if (matByName.mat_pyr_reveal) matByName.mat_pyr_reveal.color.set(p.reveal);
        if (matByName.mat_pyr_glow) {
            matByName.mat_pyr_glow.color.set(g);
            setDayEmissive(matByName.mat_pyr_glow, g, 0.35);
            setNightEmissive(matByName.mat_pyr_glow, g, 1.45);
        }
        if (matByName.mat_pyr_plaque_decal) {
            setDayEmissive(matByName.mat_pyr_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_pyr_plaque_decal, g, 1.25);
        }
    });

    // 1. Gallery Plinth, Feet, Stage Collar, Front Plaque & Rear Service Bay
    const plinth = markNamedPart(makeMesh(
        'showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthBottomY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.12 * S, L.footH, 0.12 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), L.footH * 0.5, sz * (L.plinthD * 0.40));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthCollar = markNamedPart(makeMesh(
        'showcase_plinth_collar',
        makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.018 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    plinthCollar.position.set(0, L.plinthTopY + L.collarH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinthCollar);

    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.096 * S, 0.040 * S, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.074 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const rearBay = makeMesh(
        'showcase_plinth_rear_bay',
        makeRecessedPanel(0.42 * S, 0.088 * S, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }),
        matReveal
    );
    rearBay.position.set(0, L.plinthBottomY + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearBay);

    const pinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.028 * S, 8);
    pinGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`showcase_rear_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matMetal);
        pin.position.set(sx * 0.14 * S, L.plinthBottomY + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.010 * S);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    // 2. Stepped Geometric Pyramid Tiers, Shadow Reveals, Localized Glow Bands & Corner Brackets
    const midTierIdx = Math.floor(L.tierCount * 0.5);
    for (let i = 0; i < L.tierCount; i++) {
        const t = i / (L.tierCount - 1);
        const tierW = L.baseW * (1 - t) + L.topW * t;
        const tierBotY = L.stageTopY + i * (L.slabH + L.revealH);
        const slabGeo = makeRoundedBox(tierW, L.slabH + 0.008 * S, tierW, 0.018 * S, 3, roleProfile.smoothness);
        const tierMesh = markNamedPart(makeMesh(`pyramid_tier_${i + 1}`, slabGeo, matPrimary));
        tierMesh.position.set(0, tierBotY + L.slabH * 0.5 - 0.004 * S, 0);
        animGroup.add(tierMesh);

        if (i === 0 || i === midTierIdx) {
            const capSize = (i === 0 ? 0.072 : 0.056) * S;
            const capH = L.slabH * 0.62;
            const capGeo = makeRoundedBox(capSize, capH, capSize, 0.010 * S, 2, roleProfile.smoothness);
            const cornerOff = tierW * 0.5 - capSize * 0.36;
            for (const sx of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    const cap = makeMesh(
                        `pyramid_corner_cap_${i + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                        capGeo,
                        matMetal
                    );
                    cap.position.set(sx * cornerOff, tierBotY + L.slabH * 0.5, sz * cornerOff);
                    animGroup.add(cap);
                }
            }
            capGeo.dispose();
        }

        if (i < L.tierCount - 1) {
            const tNext = (i + 1) / (L.tierCount - 1);
            const nextW = L.baseW * (1 - tNext) + L.topW * tNext;
            const revealW = nextW - 0.036 * S;
            const revealY = tierBotY + L.slabH + L.revealH * 0.5;
            const revealMesh = makeMesh(
                `pyramid_reveal_${i + 1}`,
                makeRoundedBox(revealW, L.revealH + 0.016 * S, revealW, 0.008 * S, 2, 2.4),
                matReveal
            );
            revealMesh.position.set(0, revealY, 0);
            animGroup.add(revealMesh);

            if (i === 1 || i === L.tierCount - 2) {
                const bandW = nextW - 0.018 * S;
                const bandMesh = makeMesh(
                    `pyramid_glow_band_${i + 1}`,
                    makeRoundedBox(bandW, L.revealH * 0.54, bandW, 0.004 * S, 2, 2.3),
                    matGlow,
                    false
                );
                bandMesh.position.set(0, revealY, 0);
                animGroup.add(bandMesh);
            }
        }
    }

    // 3. Four-Sided Axial Buttress Spines (4-View Architectural Detail)
    const cardinalAxes = [
        { tag: 'f', dx: 0, dz: 1 },
        { tag: 'b', dx: 0, dz: -1 },
        { tag: 'l', dx: 1, dz: 0 },
        { tag: 'r', dx: -1, dz: 0 }
    ];
    for (const c of cardinalAxes) {
        const pBot = [c.dx * (L.baseW * 0.48), L.stageTopY + 0.010 * S, c.dz * (L.baseW * 0.48)];
        const pTop = [c.dx * (L.topW * 0.48), L.pyrTopY - 0.012 * S, c.dz * (L.topW * 0.48)];
        makeStrutBetween(`pyramid_axial_spine_${c.tag}`, pBot, pTop, [0.036 * S, 0.022 * S], matMetal, {
            embed: 0.018 * S,
            radialSeg: 6,
            parent: animGroup
        });
    }

    // 4. Top Capstone Cradle, Glass Lens Collar & Corner Prongs
    const cradleW = L.topW * 0.86;
    const cradleH = 0.044 * S;
    const cradle = markNamedPart(makeMesh(
        'pyramid_capstone_cradle',
        makeRecessedPanel(cradleW, cradleH, cradleW, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }),
        matMetal
    ));
    cradle.position.set(0, L.pyrTopY + cradleH * 0.5 - 0.008 * S, 0);
    animGroup.add(cradle);

    const lensGeo = new THREE.CylinderGeometry(cradleW * 0.30, cradleW * 0.34, 0.016 * S, 16);
    const lensMesh = makeMesh('pyramid_cradle_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, L.pyrTopY + cradleH - 0.022 * S, 0);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const prongRBot = cradleW * 0.38;
    const prongRTop = cradleW * 0.46;
    for (let k = 0; k < 4; k++) {
        const ang = Math.PI * 0.25 + k * Math.PI * 0.5;
        const pA = [Math.cos(ang) * prongRBot, L.pyrTopY + 0.024 * S, Math.sin(ang) * prongRBot];
        const pB = [Math.cos(ang) * prongRTop, L.pyrTopY + 0.115 * S, Math.sin(ang) * prongRTop];
        makeStrutBetween(`pyramid_apex_prong_${k + 1}`, pA, pB, [0.016 * S, 0.009 * S], matMetal, {
            embed: 0.014 * S,
            radialSeg: 6,
            parent: animGroup
        });
    }

    // 5. Levitating Faceted Apex Capstone Crystal (`core_pivot`)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.apexY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.8 }
    }));
    const rawCoreGeo = new THREE.OctahedronGeometry(L.rCore, 0);
    rawCoreGeo.scale(1.0, 1.32, 1.0);
    const coreMesh = makeMesh('pyramid_apex_crystal', bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo)), matGlow, false);
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.16, 0.011 * S, 8, 24);
    const coreRing = makeMesh('pyramid_apex_girdle', coreRingGeo, matMetal);
    coreRing.rotation.x = Math.PI * 0.5;
    coreRing.userData.allowFloat = true;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // 6. Optional Tilted Orbital Gimbal Ring & Satellite Prisms (`ring_1_pivot`)
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbitY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.30, 0, -0.22] });

        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, L.rRingTube, 8, 32);
        const orbitMesh = makeMesh('pyramid_orbit_ring', orbitGeo, matMetal);
        orbitMesh.rotation.x = Math.PI * 0.5;
        orbitMesh.userData.allowFloat = true;
        ringOffset.add(orbitMesh);
        orbitGeo.dispose();

        const satGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSat, 0)));
        const bezelGeo = new THREE.TorusGeometry(L.rSat * 0.92, 0.007 * S, 6, 16);
        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2;
            const sx = Math.cos(ang) * L.rOrbit;
            const sz = Math.sin(ang) * L.rOrbit;
            const sat = makeMesh(`pyramid_orbit_sat_${k + 1}`, satGeo, matGlow, false);
            sat.position.set(sx, 0, sz);
            sat.userData.allowFloat = true;
            const bezel = makeMesh(`pyramid_orbit_bezel_${k + 1}`, bezelGeo, matMetal);
            bezel.position.set(sx, 0, sz);
            bezel.rotation.x = Math.PI * 0.5;
            bezel.userData.allowFloat = true;
            ringOffset.add(sat, bezel);
        }
        satGeo.dispose();
        bezelGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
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