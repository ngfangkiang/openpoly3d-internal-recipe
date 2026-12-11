// Asset: modular_cyber_skybridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// 6m grid-locked modular cyberpunk elevated skybridge with under-deck spine truss, glass balustrades, and parametric arch canopy.
// Zero-gap z=+-3.0m mating seams, recessed drainage/conduit relief, localized neon light guides, and dual-face transit gantry signage.

export const meta = {
    id: 'modular_cyber_skybridge',
    name: 'Modular Cyber Skybridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'elevated_walkway'],
    sceneTags: ['bridge', 'skybridge', 'cyberpunk', 'scifi', 'neon', 'modular', 'walkway'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_cyan', options: ['neo_cyan', 'solar_amber', 'crimson_synth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.1, max: 3.2, step: 0.1 },
        ribCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Neo-Cyan Skyway', values: { colorway: 'neo_cyan', accentColor: '', archHeight: 2.6, ribCount: 3, hasCanopy: true, nightMode: false } },
        compact_min: { label: 'Open Low Walkway', values: { colorway: 'neo_cyan', accentColor: '', archHeight: 2.1, ribCount: 2, hasCanopy: false, nightMode: false } },
        grand_max: { label: 'High-Arch Amber Span', values: { colorway: 'solar_amber', accentColor: '', archHeight: 3.2, ribCount: 4, hasCanopy: true, nightMode: false } },
        night_or_state: { label: 'Crimson Night Transit', values: { colorway: 'crimson_synth', accentColor: '#FF3B6B', archHeight: 2.7, ribCount: 3, hasCanopy: true, nightMode: true } },
        alt_silhouette: { label: 'Open-Air Beacon Deck', values: { colorway: 'solar_amber', accentColor: '#00E5FF', archHeight: 2.4, ribCount: 4, hasCanopy: false, nightMode: false } }
    },
    relatedAssets: ['cyber_pedestrian_overpass', 'neon_elevated_monorail', 'modular_cyber_tunnel_portal', 'cyber_street_gantry_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_cyan', 'solar_amber', 'crimson_synth'], 'neo_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.1, 3.2, 2.6);
    const ribCount = clampInt(options.ribCount, 2, 4, 3);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, ribCount, hasCanopy, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        neo_cyan: { deck: '#232832', trim: '#394252', armor: '#5D6B7E', metal: '#B8C4D0', stripe: '#DCE8F5', glass: '#8FD3F4', glow: '#00E5FF' },
        solar_amber: { deck: '#27262A', trim: '#46413C', armor: '#766D61', metal: '#C8B99B', stripe: '#F4D898', glass: '#F6DCA8', glow: '#FF9E2C' },
        crimson_synth: { deck: '#201D27', trim: '#3B3446', armor: '#615670', metal: '#B4BCC8', stripe: '#F2D2DE', glass: '#EFA6C6', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const underH = 0.40;
    const deckH = 0.22;
    const deckTopY = underH + deckH;
    const curbH = 0.22;
    const curbTopY = deckTopY + curbH;
    const railH = 0.96;
    const railTopY = curbTopY + railH;

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 4.36,
        curbW: 0.54,
        underH,
        deckH,
        deckTopY,
        curbH,
        curbTopY,
        railH,
        railTopY,
        archH: archHeight,
        apexY: deckTopY + archHeight,
        ribCount,
        hasCanopy,
        rConduit: 0.065,
        rStrut: 0.036
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
    const matDeck = makeMat('mat_skybridge_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_skybridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.14, microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_skybridge_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, microTexture: true, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_skybridge_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matStripe = makeMat('mat_skybridge_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.56, metalness: 0.04
    });
    const matGlass = makeMat('mat_skybridge_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_skybridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    const matDecalDeck = makeCanvasDecal('mat_skybridge_deck_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = glowHex;
        for (let i = 0; i < 3; i++) {
            const cy = 110 + i * 58;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, cy - 22);
            ctx.lineTo(w * 0.72, cy + 16);
            ctx.lineTo(w * 0.64, cy + 28);
            ctx.lineTo(w * 0.5, cy + 4);
            ctx.lineTo(w * 0.36, cy + 28);
            ctx.lineTo(w * 0.28, cy + 16);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SKYWAY // 04', w * 0.5, h - 98, w - 80);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = glowHex;
        ctx.fillText('PEDESTRIAN TRANSIT', w * 0.5, h - 56, w - 80);
    }, {
        width: 512, height: 512, roughness: 0.65, metalness: 0.04,
        polygonOffset: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matDecalGantry = makeCanvasDecal('mat_skybridge_gantry_decal', (ctx, w, h) => {
        ctx.fillStyle = '#121722';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = glowHex;
        ctx.fillRect(28, 30, 18, h - 60);
        ctx.fillRect(w - 46, 30, 18, h - 60);
        ctx.fillStyle = '#EEF6FF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SECTOR 07', w * 0.5, h * 0.48, w - 120);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('SKYBRIDGE LINK', w * 0.5, h * 0.78, w - 120);
    }, {
        width: 512, height: 256, roughness: 0.24, metalness: 0.08,
        transparent: false, polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_skybridge_deck) matByName.mat_skybridge_deck.color.set(p.deck);
        if (matByName.mat_skybridge_trim) matByName.mat_skybridge_trim.color.set(p.trim);
        if (matByName.mat_skybridge_armor) matByName.mat_skybridge_armor.color.set(p.armor);
        if (matByName.mat_skybridge_metal) matByName.mat_skybridge_metal.color.set(p.metal);
        if (matByName.mat_skybridge_stripe) matByName.mat_skybridge_stripe.color.set(p.stripe);
        if (matByName.mat_skybridge_glass) matByName.mat_skybridge_glass.color.set(p.glass);
        if (matByName.mat_skybridge_glow) {
            matByName.mat_skybridge_glow.color.set(g);
            setDayEmissive(matByName.mat_skybridge_glow, g, 0.26);
            setNightEmissive(matByName.mat_skybridge_glow, g, 1.48);
        }
        if (matByName.mat_skybridge_deck_decal) {
            setDayEmissive(matByName.mat_skybridge_deck_decal, g, 0.12);
            setNightEmissive(matByName.mat_skybridge_deck_decal, g, 0.65);
        }
        if (matByName.mat_skybridge_gantry_decal) {
            setDayEmissive(matByName.mat_skybridge_gantry_decal, g, 0.24);
            setNightEmissive(matByName.mat_skybridge_gantry_decal, g, 1.35);
        }
    });

    const bellyGirder = markNamedPart(makeMesh(
        'skybridge_belly_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(1.88, L.underH + 0.02, L.snap, 0.024, { segments: 1, smoothness: smooth, taper: 1.16, flatAxes: ['z'] })),
        matTrim
    ));
    bellyGirder.position.set(0, L.underH * 0.5, 0);
    animGroup.add(bellyGirder);

    const deckSlab = markNamedPart(makeMesh(
        'skybridge_deck_slab',
        makeRoundedBox(L.deckW, L.deckH, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matDeck
    ));
    deckSlab.position.set(0, L.underH + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    mountSurfaceDecal('skybridge_deck_stencil', deckSlab, matDecalDeck, [1.55, 1.85], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0]
    });

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.14, 0.018, 0.12, 0.004, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'exit' : 'entry';
        const ej = markNamedPart(makeMesh(`skybridge_expansion_joint_${tag}`, expJointGeo, matMetal));
        ej.position.set(0, L.deckTopY + 0.007, sgn * (L.halfSnap - 0.09));
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const dashGeo = makeRoundedBox(0.14, 0.016, 0.62, 0.004, 1, 2.6);
    for (const dz of [-2.15, -1.25, 1.25, 2.15]) {
        const dash = makeMesh(`skybridge_center_dash_${dz}`, dashGeo, matStripe);
        dash.position.set(0, L.deckTopY + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const ribZs = [];
    const ribSpan = 4.24;
    for (let i = 0; i < L.ribCount; i++) {
        const t = L.ribCount === 1 ? 0.5 : i / (L.ribCount - 1);
        ribZs.push(-ribSpan * 0.5 + t * ribSpan);
    }

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.72, 0.16, 0.20, 0.014, 1, smooth));
    for (let i = 0; i < ribZs.length; i++) {
        const rz = ribZs[i];
        const cb = makeMesh(`skybridge_cross_beam_${i + 1}`, crossBeamGeo, matTrim);
        cb.position.set(0, L.underH - 0.06, rz);
        animGroup.add(cb);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `skybridge_belly_strut_${tag}_${i + 1}`,
                [sgn * 0.86, 0.09, rz],
                [sgn * (L.deckW * 0.5 + 0.14), L.underH - 0.06, rz],
                L.rStrut, matMetal, { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
        }
    }
    crossBeamGeo.dispose();

    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.54, 0.04, 0.034, 0.006, { upAxis: '+y' });
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, L.underH * 0.70, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const conduitGeo = new THREE.CylinderGeometry(L.rConduit, L.rConduit, L.snap, 8);
    conduitGeo.rotateX(Math.PI * 0.5);
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.deckH + L.curbH, L.snap, 0.018, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const glowStripGeo = makeRoundedBox(0.056, 0.015, L.snap - 0.04, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const handrailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.072, L.snap, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const midrailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.046, L.snap, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const curbPodGeo = makeRoundedBox(0.038, 0.054, 0.28, 0.006, 1, 2.5);

    const pylonPts = [
        [0.0, 0.0], [0.22, 0.0], [0.28, 0.34], [0.24, 1.06],
        [0.14, 1.24], [-0.04, 1.24], [-0.02, 0.36]
    ];
    const pylonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pylonPts, 0.22, 0.014, { axis: 'z', bevelSegments: 2, cornerRadius: 0.016 }));
    const beaconArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.09, 0.14, 0.012, 1, smooth));
    const beaconLensGeo = makeRoundedBox(0.28, 0.032, 0.088, 0.006, 1, 2.4);

    const curbCenterX = L.deckW * 0.5 + L.curbW * 0.5 + 0.008;
    const railX = L.deckW * 0.5 + 0.18;
    const pylonX = L.deckW * 0.5 + 0.24;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const stringer = markNamedPart(makeMesh(`skybridge_side_stringer_${tag}`, stringerGeo, matTrim));
        stringer.position.set(sgn * (L.deckW * 0.5 + 0.14), L.underH - (L.underH * 0.70) * 0.5 + 0.015, 0);
        animGroup.add(stringer);

        const conduit = makeMesh(`skybridge_conduit_${tag}`, conduitGeo, matMetal);
        conduit.position.set(sgn * 1.18, L.underH * 0.52, 0);
        animGroup.add(conduit);

        const curb = markNamedPart(makeMesh(`skybridge_curb_${tag}`, curbGeo, matTrim));
        curb.position.set(sgn * curbCenterX, L.underH + (L.deckH + L.curbH) * 0.5, 0);
        animGroup.add(curb);

        const glowStrip = makeMesh(`skybridge_lane_glow_${tag}`, glowStripGeo, matGlow, false);
        glowStrip.position.set(sgn * (L.deckW * 0.5 - 0.24), L.deckTopY + 0.0075, 0);
        animGroup.add(glowStrip);

        const drain = markNamedPart(makeMesh(`skybridge_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(sgn * (L.deckW * 0.5 - 0.50), L.deckTopY - 0.017, sgn * 1.42);
        animGroup.add(drain);

        const handrail = markNamedPart(makeMesh(`skybridge_handrail_${tag}`, handrailGeo, matMetal));
        handrail.position.set(sgn * railX, L.railTopY, 0);
        animGroup.add(handrail);

        const midrail = makeMesh(`skybridge_midrail_${tag}`, midrailGeo, matMetal);
        midrail.position.set(sgn * railX, L.curbTopY + 0.44, 0);
        animGroup.add(midrail);

        const glassZEdges = [-L.halfSnap + 0.04, ...ribZs, L.halfSnap - 0.04];
        for (let b = 0; b < glassZEdges.length - 1; b++) {
            const z0 = glassZEdges[b] + 0.12;
            const z1 = glassZEdges[b + 1] - 0.12;
            const bayLen = z1 - z0;
            if (bayLen > 0.22) {
                const bayH = L.railH - 0.14;
                const glassPane = makeMesh(
                    `skybridge_balustrade_glass_${tag}_${b + 1}`,
                    makeRoundedBox(0.026, bayH, bayLen, 0.004, 1, 2.4),
                    matGlass,
                    false
                );
                glassPane.position.set(sgn * (railX - 0.015), L.curbTopY + 0.07 + bayH * 0.5, (z0 + z1) * 0.5);
                animGroup.add(glassPane);
            }
        }

        for (let i = 0; i < ribZs.length; i++) {
            const rz = ribZs[i];
            const pylon = markNamedPart(makeMesh(`skybridge_rib_pylon_${tag}_${i + 1}`, pylonGeo, matArmor));
            pylon.position.set(sgn * pylonX, L.curbTopY - 0.06, rz);
            if (sgn < 0) pylon.rotation.y = Math.PI;
            animGroup.add(pylon);

            const pod = makeMesh(`skybridge_curb_light_${tag}_${i + 1}`, curbPodGeo, matGlow, false);
            pod.position.set(sgn * (L.deckW * 0.5 + 0.016), L.deckTopY + L.curbH * 0.54, rz);
            animGroup.add(pod);

            if (!L.hasCanopy) {
                const arm = makeMesh(`skybridge_beacon_arm_${tag}_${i + 1}`, beaconArmGeo, matArmor);
                arm.position.set(sgn * (pylonX - 0.14), L.curbTopY + 1.20, rz);
                arm.rotation.z = sgn * 0.24;
                animGroup.add(arm);

                const lens = makeMesh(`skybridge_beacon_lens_${tag}_${i + 1}`, beaconLensGeo, matGlow, false);
                lens.position.set(sgn * (pylonX - 0.20), L.curbTopY + 1.15, rz);
                lens.rotation.z = sgn * 0.24;
                animGroup.add(lens);
            }

            if (i < ribZs.length - 1) {
                const nextZ = ribZs[i + 1];
                makeStrutBetween(
                    `skybridge_side_brace_${tag}_${i + 1}`,
                    [sgn * (pylonX + 0.16), L.curbTopY + 0.12, rz],
                    [sgn * (pylonX + 0.16), L.railTopY - 0.08, nextZ],
                    0.026, matMetal, { embed: 0.025, radialSeg: 6, parent: animGroup }
                );
            }
        }
    }

    drainGeo.dispose(); stringerGeo.dispose(); conduitGeo.dispose(); curbGeo.dispose();
    glowStripGeo.dispose(); handrailGeo.dispose(); midrailGeo.dispose(); curbPodGeo.dispose();
    pylonGeo.dispose(); beaconArmGeo.dispose(); beaconLensGeo.dispose();

    if (L.hasCanopy) {
        const shoulderY = L.curbTopY + 1.14;
        const archRise = Math.max(0.55, L.apexY - shoulderY);
        const spanHalf = pylonX + 0.08;
        const archPts = [
            [-spanHalf, 0.0],
            [-spanHalf + 0.18, 0.0],
            [-spanHalf * 0.68, archRise - 0.16],
            [spanHalf * 0.68, archRise - 0.16],
            [spanHalf - 0.18, 0.0],
            [spanHalf, 0.0],
            [spanHalf * 0.76, archRise + 0.04],
            [-spanHalf * 0.76, archRise + 0.04]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.20, 0.014, { axis: 'z', bevelSegments: 2, cornerRadius: 0.018 }));
        for (let i = 0; i < ribZs.length; i++) {
            const arch = markNamedPart(makeMesh(`skybridge_arch_rib_${i + 1}`, archGeo, matArmor));
            arch.position.set(0, shoulderY, ribZs[i]);
            animGroup.add(arch);
        }
        archGeo.dispose();

        const crownSpine = markNamedPart(makeMesh(
            'skybridge_canopy_spine',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.14, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] })),
            matTrim
        ));
        crownSpine.position.set(0, L.apexY - 0.04, 0);
        animGroup.add(crownSpine);

        const ceilingGlow = makeMesh(
            'skybridge_canopy_light_strip',
            makeRoundedBox(0.11, 0.024, L.snap - 0.08, 0.004, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matGlow,
            false
        );
        ceilingGlow.position.set(0, L.apexY - 0.115, 0);
        animGroup.add(ceilingGlow);

        const purlinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.09, L.snap, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
        const skylightW = Math.hypot(spanHalf * 0.72 - 0.18, archRise * 0.18) + 0.20;
        const skylightGeo = makeRoundedBox(skylightW, 0.032, L.snap - 0.06, 0.005, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const purlin = makeMesh(`skybridge_canopy_purlin_${tag}`, purlinGeo, matMetal);
            purlin.position.set(sgn * (spanHalf * 0.72), L.apexY - 0.12, 0);
            animGroup.add(purlin);

            const skylight = markNamedPart(makeMesh(`skybridge_skylight_glass_${tag}`, skylightGeo, matGlass, false));
            skylight.position.set(sgn * (spanHalf * 0.39), L.apexY - 0.05, 0);
            skylight.rotation.z = -sgn * 0.08;
            animGroup.add(skylight);
        }
        purlinGeo.dispose(); skylightGeo.dispose();

        const gantrySign = markNamedPart(makeMesh(
            'skybridge_gantry_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(2.24, 0.44, 0.14, 0.014, 1, smooth)),
            matTrim
        ));
        gantrySign.position.set(0, L.apexY - 0.34, 0);
        animGroup.add(gantrySign);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `skybridge_gantry_hanger_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.88, L.apexY - 0.14, 0],
                [sgn * 0.88, L.apexY - 0.04, 0],
                0.024, matMetal, { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
        }

        mountSurfaceDecal('skybridge_gantry_face_front', gantrySign, matDecalGantry, [2.10, 0.38], {
            face: '+z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('skybridge_gantry_face_back', gantrySign, matDecalGantry, [2.10, 0.38], {
            face: '-z', surfaceOffset: 0.0045
        });
    }

    const junctionBox = markNamedPart(makeMesh(
        'skybridge_utility_junction',
        makeRecessedPanel(0.24, 0.42, 0.36, 0.035, 0.032, 0.008, { upAxis: '-x' }),
        matTrim
    ));
    junctionBox.position.set(-(curbCenterX + L.curbW * 0.5 + 0.08), L.deckTopY + 0.04, 0.65);
    animGroup.add(junctionBox);

    const junctionLed = makeMesh('skybridge_utility_led', makeRoundedBox(0.022, 0.08, 0.08, 0.004, 1, 2.4), matGlow, false);
    junctionLed.position.set(-(curbCenterX + L.curbW * 0.5 + 0.19), L.deckTopY + 0.14, 0.65);
    animGroup.add(junctionLed);

    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_skybridge_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [L.deckW * 0.5 + L.curbW, L.deckTopY * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_skybridge_rail_${sgn > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
            center: [sgn * curbCenterX, L.deckTopY + (L.curbH + L.railH) * 0.5, 0],
            halfExtents: [L.curbW * 0.5, (L.curbH + L.railH) * 0.5, L.halfSnap],
            layer: 'architecture'
        });
    }
    if (L.hasCanopy) {
        addCollider({
            name: 'col_skybridge_canopy', type: 'box', parentNode: animGroup,
            center: [0, L.apexY - 0.08, 0],
            halfExtents: [L.deckW * 0.5 + L.curbW * 0.5, 0.16, L.halfSnap],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}