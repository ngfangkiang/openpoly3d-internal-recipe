// Asset: pedestrian_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m arched pedestrian skywalk bridge with Warren-truss hangers, safety glass balustrades, and optional barrel-vault canopy.
export const meta = {
    id: 'pedestrian_bridge',
    name: 'Pedestrian Arch Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'pedestrian_walkway', 'tiling_surface'],
    sceneTags: ['bridge', 'pedestrian', 'skywalk', 'footbridge', 'arch', 'urban', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_steel', options: ['civic_steel', 'timber_park', 'cyber_skywalk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.5, min: 1.2, max: 2.1, step: 0.15 },
        trussBays: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Civic Steel Skywalk', values: { colorway: 'civic_steel', accentColor: '', archHeight: 1.5, trussBays: 4, hasCanopy: true, nightMode: false } },
        compact_min: { label: 'Open Park Footbridge', values: { colorway: 'timber_park', accentColor: '', archHeight: 1.2, trussBays: 3, hasCanopy: false, nightMode: false } },
        grand_max: { label: 'Grand Covered Arch', values: { colorway: 'civic_steel', accentColor: '', archHeight: 2.1, trussBays: 5, hasCanopy: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Skywalk', values: { colorway: 'cyber_skywalk', accentColor: '#00E5FF', archHeight: 1.65, trussBays: 4, hasCanopy: true, nightMode: true } },
        alt_silhouette: { label: 'Open High-Arch Span', values: { colorway: 'timber_park', accentColor: '#FF9E2C', archHeight: 1.8, trussBays: 4, hasCanopy: false, nightMode: false } }
    },
    relatedAssets: ['stone_canal_bridge', 'suspension_footbridge', 'subway_tunnel_portal', 'elevated_monorail_span'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeStrutBetween, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_steel', 'timber_park', 'cyber_skywalk'], 'civic_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.2, 2.1, 1.5);
    const trussBays = clampInt(options.trussBays, 3, 5, 4);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, trussBays, hasCanopy, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        civic_steel: {
            deck: '#6F7782', stone: '#8B929E', arch: '#2F6FD6', metal: '#B8C4D0',
            darkMetal: '#3A414A', tactile: '#F2C94C', glass: '#8FD3F4', glow: '#FF9E2C'
        },
        timber_park: {
            deck: '#9C6B3F', stone: '#8A8478', arch: '#3B8C5A', metal: '#6A737D',
            darkMetal: '#3A414A', tactile: '#E2C285', glass: '#A8DEC9', glow: '#FF9E2C'
        },
        cyber_skywalk: {
            deck: '#262C36', stone: '#3E4652', arch: '#243044', metal: '#9AA8B8',
            darkMetal: '#1B2028', tactile: '#00E5FF', glass: '#6AD8F5', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 2.60,
        curbW: 0.24,
        abutmentD: 0.76,
        deckBotY: 0.20,
        deckThick: 0.18,
        deckTopY: 0.38,
        curbH: 0.14,
        curbTopY: 0.52,
        railTopY: 1.46,
        midRailY: 0.98,
        archH: archHeight,
        archSpanHalf: 2.74,
        bays: trussBays,
        hasCanopyFlag: hasCanopy ? 1 : 0,
        smooth: roleProfile.smoothness || 2.5
    });

    const matDeck = makeMat('mat_bridge_deck', colorway === 'timber_park' ? 'wood_natural' : 'stone_mineral', {
        color: pal.deck,
        roughness: colorway === 'timber_park' ? 0.74 : 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: colorway === 'timber_park' ? 'wood' : 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_bridge_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.86,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matArch = makeMat('mat_bridge_arch', 'primary_surface', {
        color: pal.arch,
        roughness: 0.42,
        metalness: 0.30,
        hdrMetalness: 0.68,
        microTexture: true,
        microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_bridge_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_bridge_dark_metal', 'secondary_trim', {
        color: pal.darkMetal,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matTactile = makeMat('mat_bridge_tactile', 'cloth_accent', {
        color: pal.tactile,
        roughness: 0.64,
        metalness: 0.04
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.40,
        depthWrite: false
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDeckDecal = makeCanvasDecal('mat_bridge_wayfinding_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(246, 249, 255, 0.88)';
        ctx.fillStyle = 'rgba(246, 249, 255, 0.90)';
        ctx.lineWidth = 10;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        // Upward chevron arrow
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 68);
        ctx.lineTo(w * 0.72, 132);
        ctx.lineTo(w * 0.60, 132);
        ctx.lineTo(w * 0.5, 102);
        ctx.lineTo(w * 0.40, 132);
        ctx.lineTo(w * 0.28, 132);
        ctx.closePath();
        ctx.fill();
        // Stylized pedestrian icon
        ctx.beginPath();
        ctx.arc(w * 0.5, 196, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 224);
        ctx.lineTo(w * 0.5, 298);
        ctx.moveTo(w * 0.36, 258);
        ctx.lineTo(w * 0.5, 238);
        ctx.lineTo(w * 0.65, 262);
        ctx.moveTo(w * 0.5, 298);
        ctx.lineTo(w * 0.38, 360);
        ctx.moveTo(w * 0.5, 298);
        ctx.lineTo(w * 0.62, 360);
        ctx.stroke();
        // Label
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('WALKWAY', w * 0.5, 434, w - 80);
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_deck) matByName.mat_bridge_deck.color.set(p.deck);
        if (matByName.mat_bridge_stone) matByName.mat_bridge_stone.color.set(p.stone);
        if (matByName.mat_bridge_arch) matByName.mat_bridge_arch.color.set(p.arch);
        if (matByName.mat_bridge_metal) matByName.mat_bridge_metal.color.set(p.metal);
        if (matByName.mat_bridge_dark_metal) matByName.mat_bridge_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_bridge_tactile) matByName.mat_bridge_tactile.color.set(p.tactile);
        if (matByName.mat_bridge_glass) matByName.mat_bridge_glass.color.set(p.glass);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.55);
        }
    });

    // 1. Primary: Main Walkway Deck Slab (exact 6.000m flat Z-seams)
    const deckSlab = markNamedPart(makeMesh(
        'bridge_deck_slab',
        makeRoundedBox(L.deckW, L.deckThick, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matDeck
    ));
    deckSlab.position.set(0, L.deckBotY + L.deckThick * 0.5, 0);
    animGroup.add(deckSlab);

    mountSurfaceDecal('pedestrian_deck_decal', deckSlab, matDeckDecal, [1.10, 1.65], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Primary: End Abutment Plinths (flush at z = ±3.000m, inset on X from curbs)
    const abutGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.deckW + L.curbW * 2 - 0.08, L.deckBotY + 0.02, L.abutmentD, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] })
    );
    for (const sgnZ of [-1, 1]) {
        const tagZ = sgnZ > 0 ? 'front' : 'rear';
        const abut = markNamedPart(makeMesh(`bridge_abutment_${tagZ}`, abutGeo, matStone));
        abut.position.set(0, (L.deckBotY + 0.02) * 0.5, sgnZ * (L.halfSnap - L.abutmentD * 0.5));
        animGroup.add(abut);
    }
    abutGeo.dispose();

    // 3. Primary: Under-Deck Steel Box Girders & Cross-Braces
    const girderSpan = L.snap - L.abutmentD * 2 + 0.06;
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.18, girderSpan, 0.012, 1, 2.5));
    for (const sgnX of [-1, 1]) {
        const girder = makeMesh(`under_girder_${sgnX > 0 ? 'l' : 'r'}`, girderGeo, matDarkMetal);
        girder.position.set(sgnX * 0.96, 0.13, 0);
        animGroup.add(girder);
    }
    girderGeo.dispose();

    const crossBeamGeo = makeRoundedBox(1.88, 0.12, 0.14, 0.010, 1, 2.4);
    for (const cz of [-1.45, 0, 1.45]) {
        const cb = makeMesh(`under_cross_beam_${cz}`, crossBeamGeo, matDarkMetal);
        cb.position.set(0, 0.14, cz);
        animGroup.add(cb);
    }
    crossBeamGeo.dispose();

    // 4. Secondary: Expansion Joint Plates (raised >= 0.016m, no polygonOffset)
    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.06, 0.018, 0.16, 0.004, 1, 2.6));
    for (const sgnZ of [-1, 1]) {
        const ej = markNamedPart(makeMesh(`expansion_joint_${sgnZ > 0 ? 'front' : 'rear'}`, expJointGeo, matMetal));
        ej.position.set(0, L.deckTopY + 0.009, sgnZ * 2.78);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    // Helper for parabolic arch elevation along Z
    const evalArchY = (zVal) => {
        const u = Math.max(-1, Math.min(1, zVal / L.archSpanHalf));
        return L.curbTopY + (1 - u * u) * L.archH;
    };

    const curbX = L.deckW * 0.5 + L.curbW * 0.5;
    const drainGeo = makeRecessedPanel(0.24, 0.048, 0.44, 0.032, 0.034, 0.005, { upAxis: '+y' });
    const tactileGeo = makeRoundedBox(0.14, 0.016, 5.10, 0.004, 1, 2.6);
    const handrailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.065, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const midRailGeo = makeRoundedBox(0.048, 0.045, L.snap, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const ledStripGeo = makeRoundedBox(0.024, 0.022, 4.90, 0.004, 1, 2.4);
    const bollardBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.34, 0.22, 0.018, 1, 2.4));
    const bollardLensGeo = makeRoundedBox(0.16, 0.16, 0.16, 0.014, 1, 2.4);
    const bollardCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.23, 0.06, 0.23, 0.012, 1, 2.4));
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.18, 0.36, 0.012, 1, 2.4));

    const bayStep = (L.archSpanHalf * 2) / L.bays;
    const bayZList = [];
    for (let i = 0; i <= L.bays; i++) {
        bayZList.push(-L.archSpanHalf + i * bayStep);
    }

    // 5. Primary & Secondary: Side Curbs, Parabolic Arch Ribs, Truss Hangers, Handrails, Safety Glass & Bollards
    for (const sgnX of [-1, 1]) {
        const tag = sgnX > 0 ? 'l' : 'r';
        const sx = sgnX * curbX;

        // Raised Side Curb (exact 6.000m flat Z-seams, butts flush to deckW at ±1.30)
        const curbHFull = L.curbTopY - L.deckBotY;
        const curb = markNamedPart(makeMesh(
            `bridge_curb_${tag}`,
            makeRoundedBox(L.curbW, curbHFull, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matStone
        ));
        curb.position.set(sx, L.deckBotY + curbHFull * 0.5, 0);
        animGroup.add(curb);

        // Raised Tactile Guide Strip
        const tactile = makeMesh(`tactile_strip_${tag}`, tactileGeo, matTactile);
        tactile.position.set(sgnX * 0.88, L.deckTopY + 0.008, 0);
        animGroup.add(tactile);

        // Recessed Storm Drains
        for (const dz of [-1.40, 1.40]) {
            const drain = makeMesh(`deck_drain_${tag}_${dz}`, drainGeo, matDarkMetal);
            drain.position.set(sgnX * 1.14, L.deckTopY - 0.015, dz);
            animGroup.add(drain);
        }

        // Sculpted Parabolic Arch Rib
        const archPts = [];
        const archSegs = 18;
        for (let k = 0; k <= archSegs; k++) {
            const u = -1 + (2 * k) / archSegs;
            const az = u * L.archSpanHalf;
            const ay = evalArchY(az) - (k === 0 || k === archSegs ? 0.03 : 0);
            archPts.push([sx, ay, az]);
        }
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, 0.095, 22, 8, {
            profile: 'rect', squareness: 0.72, normalHint: [0, 1, 0], capEnds: true
        }));
        const archMesh = markNamedPart(makeMesh(`bridge_arch_rib_${tag}`, archGeo, matArch));
        animGroup.add(archMesh);

        // Springer Gusset Anchor Plates at Arch Ends
        for (const sgnZ of [-1, 1]) {
            const gusset = makeMesh(`arch_gusset_${tag}_${sgnZ > 0 ? 'f' : 'r'}`, gussetGeo, matDarkMetal);
            gusset.position.set(sx, L.curbTopY + 0.07, sgnZ * (L.archSpanHalf - 0.04));
            animGroup.add(gusset);
        }

        // Continuous Top Handrail & Mid-Rail (flush at z = ±3.000m)
        const railX = sx - sgnX * 0.03;
        const topRail = markNamedPart(makeMesh(`handrail_top_${tag}`, handrailGeo, matMetal));
        topRail.position.set(railX, L.railTopY, 0);
        animGroup.add(topRail);

        const midRail = makeMesh(`handrail_mid_${tag}`, midRailGeo, matMetal);
        midRail.position.set(railX, L.midRailY, 0);
        animGroup.add(midRail);

        // Under-Handrail Accent LED Guide Strip
        const ledStrip = makeMesh(`handrail_led_${tag}`, ledStripGeo, matGlow, false);
        ledStrip.position.set(railX - sgnX * 0.025, L.railTopY - 0.05, 0);
        animGroup.add(ledStrip);

        // Vertical Hangers, Stanchions & Safety Glass Panels per Bay
        for (let i = 0; i < L.bays; i++) {
            const z0 = bayZList[i];
            const z1 = bayZList[i + 1];
            const zMid = (z0 + z1) * 0.5;
            const glassW = Math.max(0.24, Math.abs(z1 - z0) - 0.14);

            // Safety Glass Infill Panel (cleanly recessed between stanchions)
            const glassPanel = makeMesh(
                `balustrade_glass_${tag}_${i + 1}`,
                makeRoundedBox(0.024, 0.76, glassW, 0.005, 1, 2.2),
                matGlass,
                false
            );
            glassPanel.position.set(railX, L.curbTopY + 0.46, zMid);
            animGroup.add(glassPanel);

            // Vertical Stanchion & Arch Hanger at interior bay stations
            if (i > 0) {
                const topY = Math.max(L.railTopY, evalArchY(z0));
                makeStrutBetween(
                    `arch_hanger_${tag}_${i}`,
                    [sx, L.curbTopY - 0.02, z0],
                    [sx, topY, z0],
                    [0.038, 0.034],
                    matMetal,
                    { embed: 0.025, radialSeg: 8, parent: animGroup }
                );
            }

            // Diagonal Warren-Truss Web Bracing inside upper arch zone
            const yArch0 = evalArchY(z0);
            const yArch1 = evalArchY(z1);
            if (yArch0 > L.railTopY + 0.18 && yArch1 > L.railTopY + 0.18) {
                const pBot = [sx, L.railTopY - 0.02, i % 2 === 0 ? z0 : z1];
                const pTop = [sx, i % 2 === 0 ? yArch1 : yArch0, i % 2 === 0 ? z1 : z0];
                makeStrutBetween(
                    `truss_diag_${tag}_${i + 1}`,
                    pBot,
                    pTop,
                    [0.024, 0.024],
                    matDarkMetal,
                    { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
            }
        }

        // End Balustrade Posts near z = ±2.86
        for (const sgnZ of [-1, 1]) {
            makeStrutBetween(
                `end_post_${tag}_${sgnZ > 0 ? 'f' : 'r'}`,
                [railX, L.curbTopY - 0.02, sgnZ * 2.86],
                [railX, L.railTopY, sgnZ * 2.86],
                [0.036, 0.036],
                matMetal,
                { embed: 0.02, radialSeg: 8, parent: animGroup }
            );

            // Corner Architectural Lantern Bollards
            const bz = sgnZ * 2.58;
            const bBase = makeMesh(`bollard_base_${tag}_${sgnZ > 0 ? 'f' : 'r'}`, bollardBaseGeo, matDarkMetal);
            bBase.position.set(sx, L.curbTopY + 0.16, bz);
            animGroup.add(bBase);

            const bLens = makeMesh(`bollard_lens_${tag}_${sgnZ > 0 ? 'f' : 'r'}`, bollardLensGeo, matGlow, false);
            bLens.position.set(sx, L.curbTopY + 0.40, bz);
            animGroup.add(bLens);

            const bCap = makeMesh(`bollard_cap_${tag}_${sgnZ > 0 ? 'f' : 'r'}`, bollardCapGeo, matMetal);
            bCap.position.set(sx, L.curbTopY + 0.50, bz);
            animGroup.add(bCap);
        }
    }
    drainGeo.dispose(); tactileGeo.dispose(); handrailGeo.dispose(); midRailGeo.dispose();
    ledStripGeo.dispose(); bollardBaseGeo.dispose(); bollardLensGeo.dispose(); bollardCapGeo.dispose(); gussetGeo.dispose();

    // 6. Primary/Secondary: Overhead Transverse Arch Ties (connecting L & R arch ribs)
    for (let i = 1; i < L.bays; i++) {
        const bz = bayZList[i];
        const archY = evalArchY(bz);
        if (archY >= L.curbTopY + 1.05) {
            const tiePts = [
                [-curbX, archY, bz],
                [-curbX * 0.45, archY + 0.16, bz],
                [0, archY + 0.22, bz],
                [curbX * 0.45, archY + 0.16, bz],
                [curbX, archY, bz]
            ];
            const tieGeo = bakeConvexEdgeHighlight(makeTaperedTube(tiePts, 0.052, 12, 8, {
                profile: 'rect', squareness: 0.65, normalHint: [0, 1, 0], capEnds: true
            }));
            const tieMesh = markNamedPart(makeMesh(`arch_overhead_tie_${i}`, tieGeo, matArch));
            animGroup.add(tieMesh);
        }
    }

    // 7. Structure Knob (hasCanopy): Barrel-Vault Translucent Skywalk Canopy
    if (hasCanopy) {
        const canopySpanZ = 3.60;
        const canopyW = curbX * 2 + 0.16;
        const crownBaseY = L.curbTopY + L.archH + 0.28;

        const canopyGlassGeo = makeCurvedPatch(canopyW, canopySpanZ, 0.036, 0.36, 0, { segX: 12, segY: 4 });
        const canopyGlass = markNamedPart(makeMesh('bridge_canopy_glass', canopyGlassGeo, matGlass, false));
        canopyGlass.rotation.x = -Math.PI * 0.5;
        canopyGlass.position.set(0, crownBaseY, 0);
        animGroup.add(canopyGlass);

        // Longitudinal Canopy Ridge Spine & Edge Gutters
        const ridgeSpine = makeMesh(
            'canopy_ridge_spine',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.075, canopySpanZ + 0.08, 0.012, 1, 2.4)),
            matMetal
        );
        ridgeSpine.position.set(0, crownBaseY + 0.04, 0);
        animGroup.add(ridgeSpine);

        // Canopy Support Struts Anchoring Canopy Edges to Arch Ribs
        const edgeDropY = crownBaseY - 0.36 * (canopyW * 0.5) * (canopyW * 0.5) * 0.5;
        for (const sgnX of [-1, 1]) {
            const tag = sgnX > 0 ? 'l' : 'r';
            const gutter = makeMesh(
                `canopy_gutter_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.065, canopySpanZ + 0.06, 0.010, 1, 2.4)),
                matDarkMetal
            );
            gutter.position.set(sgnX * curbX, edgeDropY, 0);
            animGroup.add(gutter);

            for (const cz of [-1.55, 0, 1.55]) {
                const aY = evalArchY(cz);
                makeStrutBetween(
                    `canopy_strut_${tag}_${cz}`,
                    [sgnX * curbX, aY - 0.02, cz],
                    [sgnX * curbX, edgeDropY + 0.01, cz],
                    [0.032, 0.028],
                    matMetal,
                    { embed: 0.025, radialSeg: 8, parent: animGroup }
                );
            }
        }
    }

    // 8. Modular Bridge Port Sockets & Analytical Physics Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [L.deckW * 0.5 + L.curbW, L.deckTopY * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    for (const sgnX of [-1, 1]) {
        addCollider({
            name: `col_bridge_rail_${sgnX > 0 ? 'l' : 'r'}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgnX * curbX, L.curbTopY + 0.50, 0],
            halfExtents: [0.14, 0.50, L.halfSnap],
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