// Asset: glass_skybridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// 6.0m modular architectural glass skybridge with under-deck steel truss, walkable glass floor,
// sculpted portal arch ribs, optional vaulted glass canopy, and localized floor/ridge LED accents.

export const meta = {
    id: 'glass_skybridge',
    name: 'Glass Skybridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'walkable_glass_deck', 'tiling_surface'],
    sceneTags: ['bridge', 'skybridge', 'glass', 'pedestrian', 'modern', 'modular', 'architecture', 'truss'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aero_titanium', options: ['aero_titanium', 'obsidian_cyber', 'warm_atrium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.1, max: 3.2, step: 0.1 },
        ribCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasGlassCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Aero Glass Skybridge', values: { colorway: 'aero_titanium', accentColor: '', archHeight: 2.6, ribCount: 3, hasGlassCanopy: true, nightMode: false } },
        compact_min: { label: 'Open-Air Low Span', values: { colorway: 'aero_titanium', accentColor: '', archHeight: 2.1, ribCount: 2, hasGlassCanopy: false, nightMode: false } },
        grand_max: { label: 'Grand Atrium Vault', values: { colorway: 'warm_atrium', accentColor: '', archHeight: 3.2, ribCount: 4, hasGlassCanopy: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Cyber Night', values: { colorway: 'obsidian_cyber', accentColor: '#00E5FF', archHeight: 2.8, ribCount: 3, hasGlassCanopy: true, nightMode: true } },
        alt_silhouette: { label: 'Open Ribbed Promenade', values: { colorway: 'warm_atrium', accentColor: '#FF9E2C', archHeight: 2.4, ribCount: 4, hasGlassCanopy: false, nightMode: false } }
    },
    relatedAssets: ['skybridge_tower_portal', 'elevated_monorail_span', 'modular_pedestrian_overpass', 'glass_observation_deck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aero_titanium', 'obsidian_cyber', 'warm_atrium'], 'aero_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.1, 3.2, 2.6);
    const ribCount = clampInt(options.ribCount, 2, 4, 3);
    const hasGlassCanopy = options.hasGlassCanopy !== undefined ? Boolean(options.hasGlassCanopy) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, ribCount, hasGlassCanopy, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aero_titanium: {
            frame: '#D6DEE8',
            curb: '#7E8896',
            steel: '#B8C4D0',
            darkMetal: '#3E4652',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        obsidian_cyber: {
            frame: '#2B313C',
            curb: '#464E5C',
            steel: '#6E7A8A',
            darkMetal: '#1D222B',
            glass: '#5BC8F2',
            glow: '#00E5FF'
        },
        warm_atrium: {
            frame: '#E5DEC9',
            curb: '#8C8476',
            steel: '#C9A45C',
            darkMetal: '#4C433B',
            glass: '#A4DEF5',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aero_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        totalW: 3.72,
        girderX: 1.44,
        girderW: 0.28,
        girderH: 0.36,
        deckTopY: 0.48,
        curbW: 0.66,
        curbX: 1.47,
        curbH: 0.12,
        glassFloorW: 2.26,
        glassFloorH: 0.048,
        glassFloorY: 0.44,
        railX: 1.72,
        railH: 1.06,
        archH: archHeight,
        ribSpanHalfW: 1.84,
        ribInnerHalfW: 1.66,
        ribDepth: 0.16,
        canopyPitchDrop: 0.42,
        rStrut: 0.032,
        rBrace: 0.026,
        rClamp: 0.036
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matCurb = makeMat('mat_skybridge_curb', 'stone_mineral', {
        color: pal.curb,
        roughness: 0.86,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone'
    });
    const matFrame = makeMat('mat_skybridge_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.22,
        hdrMetalness: 0.45,
        microTexture: true,
        microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_skybridge_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_skybridge_dark_metal', 'metal_hardware', {
        color: pal.darkMetal,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_skybridge_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.46,
        depthWrite: false,
        side: THREE.FrontSide,
        renderOrder: 4
    });
    const matGlow = makeMat('mat_skybridge_led', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.48 : 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_skybridge_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E2530';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.fillRect(26, 28, 14, h - 56);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SKYBRIDGE', 58, h * 0.36, w - 86);
        ctx.fillStyle = '#A8B8CC';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('SECTOR 04  //  SPAN 6M', 58, h * 0.70, w - 86);
    }, {
        width: 512,
        height: 192,
        transparent: false,
        roughness: 0.36,
        metalness: 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aero_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_skybridge_curb) matByName.mat_skybridge_curb.color.set(p.curb);
        if (matByName.mat_skybridge_frame) matByName.mat_skybridge_frame.color.set(p.frame);
        if (matByName.mat_skybridge_steel) matByName.mat_skybridge_steel.color.set(p.steel);
        if (matByName.mat_skybridge_dark_metal) matByName.mat_skybridge_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_skybridge_glass) matByName.mat_skybridge_glass.color.set(p.glass);
        if (matByName.mat_skybridge_led) {
            matByName.mat_skybridge_led.color.set(g);
            setDayEmissive(matByName.mat_skybridge_led, g, 0.24);
            setNightEmissive(matByName.mat_skybridge_led, g, 1.48);
        }
    });

    // 1. Primary Under-Deck Steel Box Girders, Utility Spine & End Diaphragms
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.girderW, L.girderH, L.snap, 0.016,
        { segments: 1, smoothness: smooth, flatAxes: ['z'] }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const girder = markNamedPart(makeMesh(`skybridge_girder_${tag}`, girderGeo, matDarkMetal));
        girder.position.set(sgn * L.girderX, L.girderH * 0.5, 0);
        animGroup.add(girder);
    }
    girderGeo.dispose();

    const spineMesh = markNamedPart(makeMesh(
        'skybridge_utility_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.16, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] })),
        matDarkMetal
    ));
    spineMesh.position.set(0, 0.14, 0);
    animGroup.add(spineMesh);

    // End expansion joint cross-beams & raised expansion plates at z = ±(halfSnap - 0.12)
    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.girderX * 2 - 0.20, 0.22, 0.18, 0.012, 1, smooth));
    const expPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.glassFloorW + 0.12, 0.018, 0.14, 0.004, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        const zEnd = sgn * (L.halfSnap - 0.11);
        const cb = markNamedPart(makeMesh(`skybridge_end_beam_${tag}`, crossBeamGeo, matDarkMetal));
        cb.position.set(0, 0.25, zEnd);
        animGroup.add(cb);

        const expPlate = makeMesh(`skybridge_expansion_joint_${tag}`, expPlateGeo, matSteel);
        expPlate.position.set(0, L.glassFloorY + L.glassFloorH * 0.5 + 0.009, zEnd);
        animGroup.add(expPlate);
    }
    crossBeamGeo.dispose();
    expPlateGeo.dispose();

    // Rib Z positions strictly inside modular bounds
    const ribZs = [];
    for (let i = 0; i < ribCount; i++) {
        const t = ribCount === 1 ? 0.5 : i / (ribCount - 1);
        ribZs.push(-2.15 + t * 4.30);
    }

    // Transverse under-deck glass mullions & diagonal X-bracing
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.girderX * 2 - 0.22, 0.12, 0.12, 0.010, 1, smooth));
    for (let i = 0; i < ribZs.length; i++) {
        const rz = ribZs[i];
        const mullion = makeMesh(`skybridge_floor_mullion_${i + 1}`, mullionGeo, matSteel);
        mullion.position.set(0, 0.34, rz);
        animGroup.add(mullion);
    }
    mullionGeo.dispose();

    // Diagonal truss X-bracing between girder bays
    const braceStops = [-2.75, ...ribZs, 2.75];
    for (let i = 0; i < braceStops.length - 1; i++) {
        const z0 = braceStops[i];
        const z1 = braceStops[i + 1];
        if (z1 - z0 < 0.35) continue;
        makeStrutBetween(
            `skybridge_under_brace_a_${i + 1}`,
            [-L.girderX + 0.10, 0.18, z0],
            [L.girderX - 0.10, 0.18, z1],
            L.rBrace, matSteel, { embed: 0.03, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            `skybridge_under_brace_b_${i + 1}`,
            [L.girderX - 0.10, 0.18, z0],
            [-L.girderX + 0.10, 0.18, z1],
            L.rBrace, matSteel, { embed: 0.03, radialSeg: 6, parent: animGroup }
        );
    }

    // 2. Walkable Outer Stone Curbs, Recessed Drainage Grates & Central Glass Floor
    const curbGeo = makeRoundedBox(
        L.curbW, L.curbH, L.snap, 0.014,
        { segments: 1, smoothness: smooth, flatAxes: ['z'] }
    );
    const ledStripGeo = makeRoundedBox(
        0.042, 0.028, L.snap, 0.006,
        { segments: 1, smoothness: smooth, flatAxes: ['z'] }
    );
    const tractionGeo = makeRoundedBox(
        0.08, 0.014, L.snap - 0.04, 0.003,
        { segments: 1, smoothness: smooth, flatAxes: ['z'] }
    );
    const drainGeo = makeRecessedPanel(0.24, 0.044, 0.42, 0.032, 0.030, 0.005, { upAxis: '+y' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`skybridge_walkway_curb_${tag}`, curbGeo, matCurb));
        curb.position.set(sgn * L.curbX, L.girderH + L.curbH * 0.5, 0);
        animGroup.add(curb);

        // Recessed storm drain inset cleanly into outer walkway
        const drain = markNamedPart(makeMesh(`skybridge_deck_drain_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * (L.curbX - 0.04), L.deckTopY - 0.014, sgn * 1.35);
        animGroup.add(drain);

        // Raised solid anti-slip steel traction edge along glass walkway border
        const traction = makeMesh(`skybridge_traction_strip_${tag}`, tractionGeo, matSteel);
        traction.position.set(sgn * (L.glassFloorW * 0.5 - 0.10), L.glassFloorY + L.glassFloorH * 0.5 + 0.007, 0);
        animGroup.add(traction);

        // Localized linear LED floor-wash accent along balustrade plinth
        const floorLed = makeMesh(`skybridge_floor_led_${tag}`, ledStripGeo, matGlow, false);
        floorLed.position.set(sgn * (L.railX - 0.07), L.deckTopY + 0.06, 0);
        animGroup.add(floorLed);
    }
    curbGeo.dispose();
    ledStripGeo.dispose();
    tractionGeo.dispose();
    drainGeo.dispose();

    // Central walkable laminated glass floor slab
    const glassFloor = markNamedPart(makeMesh(
        'skybridge_glass_floor',
        makeRoundedBox(L.glassFloorW, L.glassFloorH, L.snap, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matGlass,
        false
    ));
    glassFloor.position.set(0, L.glassFloorY, 0);
    animGroup.add(glassFloor);

    // 3. Glass Balustrades, Stanchion Posts & Sculpted Handrails
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.14, 0.14, L.snap, 0.012,
        { segments: 1, smoothness: smooth, flatAxes: ['z'] }
    ));
    const balGlassGeo = makeRoundedBox(
        0.036, L.railH - 0.14, L.snap - 0.02, 0.006,
        { segments: 1, smoothness: smooth, flatAxes: ['z'] }
    );
    const handrailGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.088, 0.064, L.snap, 0.018,
        { segments: 2, smoothness: smooth, flatAxes: ['z'] }
    ));
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, L.railH + 0.04, 0.082, 0.012, 1, smooth));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.072, 0.072, 0.010, 1, smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plinth = markNamedPart(makeMesh(`skybridge_balustrade_plinth_${tag}`, plinthGeo, matFrame));
        plinth.position.set(sgn * L.railX, L.deckTopY + 0.055, 0);
        animGroup.add(plinth);

        const balGlass = markNamedPart(makeMesh(`skybridge_balustrade_glass_${tag}`, balGlassGeo, matGlass, false));
        balGlass.position.set(sgn * L.railX, L.deckTopY + 0.12 + (L.railH - 0.14) * 0.5, 0);
        animGroup.add(balGlass);

        const handrail = markNamedPart(makeMesh(`skybridge_handrail_${tag}`, handrailGeo, matSteel));
        handrail.position.set(sgn * L.railX, L.deckTopY + L.railH + 0.02, 0);
        animGroup.add(handrail);

        for (let i = 0; i < 4; i++) {
            const pz = -2.4 + i * 1.6;
            const post = makeMesh(`skybridge_stanchion_${tag}_${i + 1}`, stanchionGeo, matSteel);
            post.position.set(sgn * (L.railX + 0.015), L.deckTopY + L.railH * 0.5, pz);
            animGroup.add(post);

            const clampTop = makeMesh(`skybridge_clamp_${tag}_${i + 1}`, clampGeo, matDarkMetal);
            clampTop.position.set(sgn * L.railX, L.deckTopY + L.railH - 0.18, pz);
            animGroup.add(clampTop);
        }
    }
    plinthGeo.dispose();
    balGlassGeo.dispose();
    handrailGeo.dispose();
    stanchionGeo.dispose();
    clampGeo.dispose();

    // 4. Sculpted Portal Arch Ribs & Overhead Vaulted Glass Canopy
    const archBaseY = L.deckTopY - 0.04;
    const archPeakY = L.deckTopY + L.archH;
    const shoulderY = archPeakY - L.canopyPitchDrop;
    const innerShoulderY = shoulderY - 0.16;
    const innerPeakY = archPeakY - 0.18;

    const archPts = [
        [-L.ribSpanHalfW, archBaseY],
        [-L.ribSpanHalfW, shoulderY],
        [-0.36, archPeakY],
        [0.36, archPeakY],
        [L.ribSpanHalfW, shoulderY],
        [L.ribSpanHalfW, archBaseY],
        [L.ribInnerHalfW, archBaseY],
        [L.ribInnerHalfW, innerShoulderY],
        [0.28, innerPeakY],
        [-0.28, innerPeakY],
        [-L.ribInnerHalfW, innerShoulderY],
        [-L.ribInnerHalfW, archBaseY]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.ribDepth, 0.016, {
        axis: 'z',
        cornerRadius: 0.06,
        cornerSegments: 2,
        bevelSegments: 2
    }));
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.24, 0.24, 0.016, 1, smooth));

    for (let i = 0; i < ribZs.length; i++) {
        const rz = ribZs[i];
        const rib = markNamedPart(makeMesh(`skybridge_arch_rib_${i + 1}`, archGeo, matFrame));
        rib.position.set(0, 0, rz);
        animGroup.add(rib);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gusset = makeMesh(`skybridge_rib_gusset_${tag}_${i + 1}`, gussetGeo, matDarkMetal);
            gusset.position.set(sgn * (L.ribSpanHalfW - 0.08), L.deckTopY + 0.08, rz);
            animGroup.add(gusset);
        }
    }
    archGeo.dispose();
    gussetGeo.dispose();

    // Longitudinal overhead crown spine & purlins connecting the arch ribs
    const ridgeBeam = markNamedPart(makeMesh(
        'skybridge_ridge_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.12, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] })),
        matDarkMetal
    ));
    ridgeBeam.position.set(0, archPeakY + 0.01, 0);
    animGroup.add(ridgeBeam);

    // Recessed overhead linear skylight LED accent
    const ridgeLed = makeMesh(
        'skybridge_ridge_led',
        makeRoundedBox(0.08, 0.032, L.snap - 0.08, 0.006, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matGlow,
        false
    );
    ridgeLed.position.set(0, innerPeakY - 0.01, 0);
    animGroup.add(ridgeLed);

    // Side longitudinal eaves beams
    const eaveBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eave = markNamedPart(makeMesh(`skybridge_eave_beam_${tag}`, eaveBeamGeo, matSteel));
        eave.position.set(sgn * (L.ribSpanHalfW - 0.08), shoulderY - 0.06, 0);
        animGroup.add(eave);
    }
    eaveBeamGeo.dispose();

    // Optional Vaulted Overhead Glass Canopy & Tension Cross-Struts
    if (hasGlassCanopy) {
        const slopeDx = L.ribSpanHalfW - 0.18;
        const slopeDy = L.canopyPitchDrop;
        const slopeLen = Math.hypot(slopeDx, slopeDy);
        const slopeAng = Math.atan2(slopeDy, slopeDx);
        const canopyGlassGeo = makeRoundedBox(
            slopeLen, 0.036, L.snap, 0.006,
            { segments: 1, smoothness: smooth, flatAxes: ['z'] }
        );
        const purlinGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            0.072, 0.072, L.snap, 0.010,
            { segments: 1, smoothness: smooth, flatAxes: ['z'] }
        ));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const midX = sgn * (0.18 + slopeDx * 0.5);
            const midY = archPeakY - slopeDy * 0.5 + 0.045;
            const canopyPanel = markNamedPart(makeMesh(`skybridge_canopy_glass_${tag}`, canopyGlassGeo, matGlass, false));
            canopyPanel.position.set(midX, midY, 0);
            canopyPanel.rotation.z = -sgn * slopeAng;
            animGroup.add(canopyPanel);

            const purlin = makeMesh(`skybridge_canopy_purlin_${tag}`, purlinGeo, matSteel);
            purlin.position.set(midX, midY - 0.045, 0);
            purlin.rotation.z = -sgn * slopeAng;
            animGroup.add(purlin);
        }
        canopyGlassGeo.dispose();
        purlinGeo.dispose();
    } else {
        // Open-air architectural wind-bracing X-cables overhead between portal ribs
        for (let i = 0; i < ribZs.length - 1; i++) {
            const z0 = ribZs[i];
            const z1 = ribZs[i + 1];
            makeStrutBetween(
                `skybridge_roof_brace_a_${i + 1}`,
                [-L.ribInnerHalfW + 0.04, shoulderY - 0.06, z0],
                [L.ribInnerHalfW - 0.04, shoulderY - 0.06, z1],
                0.022, matSteel, { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `skybridge_roof_brace_b_${i + 1}`,
                [L.ribInnerHalfW - 0.04, shoulderY - 0.06, z0],
                [-L.ribInnerHalfW + 0.04, shoulderY - 0.06, z1],
                0.022, matSteel, { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 5. Architectural Exterior Wayfinding Fascia Plate (Asymmetric Hero Detail + 512px Decal)
    const signHousing = markNamedPart(makeMesh(
        'skybridge_sign_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.30, 0.88, 0.010, 1, smooth)),
        matDarkMetal
    ));
    signHousing.position.set(L.girderX + L.girderW * 0.5 + 0.02, L.girderH * 0.5 + 0.02, 0);
    animGroup.add(signHousing);

    mountSurfaceDecal('skybridge_sign_plaque', signHousing, matSignDecal, [0.76, 0.24], {
        face: '+x',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 6. Modular Bridge Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_skybridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [L.totalW * 0.5, L.deckTopY * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_skybridge_rail_l',
        type: 'box',
        parentNode: animGroup,
        center: [L.railX, L.deckTopY + L.railH * 0.5, 0],
        halfExtents: [0.12, L.railH * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_skybridge_rail_r',
        type: 'box',
        parentNode: animGroup,
        center: [-L.railX, L.deckTopY + L.railH * 0.5, 0],
        halfExtents: [0.12, L.railH * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    if (hasGlassCanopy) {
        addCollider({
            name: 'col_skybridge_canopy',
            type: 'box',
            parentNode: animGroup,
            center: [0, archPeakY - L.canopyPitchDrop * 0.45, 0],
            halfExtents: [L.ribSpanHalfW, L.canopyPitchDrop * 0.55, L.halfSnap],
            layer: 'architecture'
        });
    }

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