// Asset: modular_bridge_deck_slab | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m bridge viaduct deck slab with tapered box-girder soffit, cantilever ribs, expansion joints, and optional parapet rails.
export const meta = {
    id: 'modular_bridge_deck_slab',
    name: 'Modular Bridge Deck Slab',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'bridge_deck_span'],
    sceneTags: ['bridge', 'deck', 'slab', 'viaduct', 'modular', 'infrastructure', 'civil_engineering'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'precast_concrete', options: ['precast_concrete', 'steel_viaduct', 'heritage_stone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckThickness: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.56, step: 0.02 },
        curbHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        ribCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasParapetRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Precast Concrete Viaduct',
            values: { colorway: 'precast_concrete', accentColor: '', deckThickness: 0.42, curbHeight: 0.24, ribCount: 3, hasParapetRail: true, nightMode: false }
        },
        compact_min: {
            label: 'Low-Profile Open Deck',
            values: { colorway: 'precast_concrete', accentColor: '', deckThickness: 0.34, curbHeight: 0.16, ribCount: 2, hasParapetRail: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Steel Box-Girder',
            values: { colorway: 'steel_viaduct', accentColor: '', deckThickness: 0.56, curbHeight: 0.34, ribCount: 4, hasParapetRail: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Beacon Viaduct',
            values: { colorway: 'steel_viaduct', accentColor: '#00E5FF', deckThickness: 0.44, curbHeight: 0.24, ribCount: 3, hasParapetRail: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Heritage Stone Causeway',
            values: { colorway: 'heritage_stone', accentColor: '#FF9E2C', deckThickness: 0.48, curbHeight: 0.28, ribCount: 3, hasParapetRail: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_bridge_pier_column',
        'modular_bridge_arch_span',
        'modular_bridge_ramp_approach',
        'modular_tunnel_portal_entry'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['precast_concrete', 'steel_viaduct', 'heritage_stone'], 'precast_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckThickness = clamp(options.deckThickness, 0.34, 0.56, 0.42);
    const curbHeight = clamp(options.curbHeight, 0.16, 0.34, 0.24);
    const ribCount = clampInt(options.ribCount, 2, 4, 3);
    const hasParapetRail = options.hasParapetRail !== undefined ? Boolean(options.hasParapetRail) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckThickness, curbHeight, ribCount, hasParapetRail, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        precast_concrete: {
            asphalt: '#2E333B', concrete: '#8E95A0', girder: '#6A727E',
            metal: '#B4C0CC', stripe: '#F2C94C', glow: '#FF9E2C', stencil: '#E6ECF2'
        },
        steel_viaduct: {
            asphalt: '#252A32', concrete: '#5B6472', girder: '#3E4754',
            metal: '#98A8B8', stripe: '#F5D042', glow: '#00E5FF', stencil: '#D6E4F0'
        },
        heritage_stone: {
            asphalt: '#4A4E56', concrete: '#A39784', girder: '#7E7262',
            metal: '#48505A', stripe: '#EFE5D4', glow: '#FF9E2C', stencil: '#F4ECE0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.precast_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = roleProfile.smoothness || 2.5;

    const girderH = deckThickness * 0.60;
    const slabH = deckThickness * 0.40;
    const asphaltH = 0.06;
    const L = strictLayout({
        snap: 6.0,
        totalW: 6.0,
        roadW: 4.36,
        walkW: 0.80,
        girderBotW: 3.70,
        girderH,
        slabH,
        deckTopY: girderH + slabH,
        asphaltH,
        roadTopY: girderH + slabH + asphaltH,
        curbH: curbHeight,
        curbTopY: girderH + slabH + asphaltH + curbHeight,
        copingW: 0.24,
        copingH: 0.08,
        railPostH: 0.72,
        ribCount,
        hasParapetRail
    });

    const matAsphalt = makeMat('mat_bridge_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_bridge_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matGirder = makeMat('mat_bridge_girder', 'secondary_trim', {
        color: pal.girder, roughness: 0.64, metalness: 0.18, hdrMetalness: 0.42,
        microTexture: true, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_bridge_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStripe = makeMat('mat_bridge_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matBeacon = makeMat('mat_bridge_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_bridge_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPAN 06', w * 0.5, h * 0.34, w - 80);
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('MAX 40T', w * 0.5, h * 0.58, w - 80);
        ctx.beginPath();
        ctx.moveTo(w * 0.32, h * 0.78);
        ctx.lineTo(w * 0.50, h * 0.69);
        ctx.lineTo(w * 0.68, h * 0.78);
        ctx.stroke();
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.02, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.precast_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_asphalt) matByName.mat_bridge_asphalt.color.set(p.asphalt);
        if (matByName.mat_bridge_concrete) matByName.mat_bridge_concrete.color.set(p.concrete);
        if (matByName.mat_bridge_girder) matByName.mat_bridge_girder.color.set(p.girder);
        if (matByName.mat_bridge_metal) matByName.mat_bridge_metal.color.set(p.metal);
        if (matByName.mat_bridge_stripe) matByName.mat_bridge_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_beacon) {
            matByName.mat_bridge_beacon.color.set(g);
            setDayEmissive(matByName.mat_bridge_beacon, g, 0.25);
            setNightEmissive(matByName.mat_bridge_beacon, g, 1.50);
        }
    });

    // Primary: tapered box-girder core, cantilevered deck slab, and asphalt wearing course
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.girderBotW, L.girderH, L.snap, 0.024, {
        segments: 2, smoothness: sm, taper: 1.18, taperAnchor: 'bottom', flatAxes: ['z']
    }));
    const girderMesh = markNamedPart(makeMesh('bridge_box_girder', girderGeo, matGirder));
    girderMesh.position.set(0, L.girderH * 0.5, 0);
    animGroup.add(girderMesh);

    const deckSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW, L.slabH, L.snap, 0.020, {
        segments: 2, smoothness: sm, flatAxes: ['z']
    }));
    const deckSlab = markNamedPart(makeMesh('bridge_deck_slab', deckSlabGeo, matConcrete));
    deckSlab.position.set(0, L.girderH + L.slabH * 0.5, 0);
    animGroup.add(deckSlab);

    const asphaltGeo = makeRoundedBox(L.roadW, L.asphaltH, L.snap, 0.012, {
        segments: 1, smoothness: sm, flatAxes: ['z']
    });
    const asphaltBed = markNamedPart(makeMesh('bridge_asphalt_bed', asphaltGeo, matAsphalt));
    asphaltBed.position.set(0, L.deckTopY + L.asphaltH * 0.5, 0);
    animGroup.add(asphaltBed);

    mountSurfaceDecal('bridge_deck_stencil', asphaltBed, matStencil, [1.25, 1.25], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [1.05, 0.0], conformToSurface: 'auto'
    });

    // Secondary: under-deck cantilever diaphragm ribs, utility conduits, and steel expansion joints
    const ribPts = [
        [0, 0],
        [0.86, 0],
        [0.86, -L.girderH * 0.28],
        [0.14, -L.girderH * 0.88],
        [0, -L.girderH * 0.88]
    ];
    const ribGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.16, 0.012, { axis: 'z', bevelSegments: 2 }));
    const ribPtsR = ribPts.map(([x, y]) => [-x, y]).reverse();
    const ribGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPtsR, 0.16, 0.012, { axis: 'z', bevelSegments: 2 }));
    const conduitGeo = makeRoundedBox(0.10, 0.10, L.snap - 0.06, 0.028, { segments: 2, smoothness: 2.2, flatAxes: ['z'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < L.ribCount; i++) {
            const rz = -L.snap * 0.5 + (i + 0.5) * (L.snap / L.ribCount);
            const rib = makeMesh(`cantilever_rib_${tag}_${i + 1}`, sgn > 0 ? ribGeoL : ribGeoR, matGirder);
            rib.position.set(sgn * (L.girderBotW * 0.5 + 0.16), L.girderH + 0.02, rz);
            animGroup.add(rib);
        }
        const conduit = makeMesh(`under_deck_conduit_${tag}`, conduitGeo, matMetal);
        conduit.position.set(sgn * (L.girderBotW * 0.5 + 0.46), L.girderH - 0.12, 0);
        animGroup.add(conduit);
    }
    ribGeoL.dispose();
    ribGeoR.dispose();
    conduitGeo.dispose();

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.06, 0.022, 0.20, 0.005, 1, 2.4));
    const boltGeo = makeRoundedBox(0.036, 0.018, 0.036, 0.006, 1, 2.4);
    for (const [endTag, ez] of [['entry', -L.snap * 0.5 + 0.14], ['exit', L.snap * 0.5 - 0.14]]) {
        const expPlate = markNamedPart(makeMesh(`expansion_joint_${endTag}`, expJointGeo, matMetal));
        expPlate.position.set(0, L.roadTopY + 0.006, ez);
        animGroup.add(expPlate);
        for (let bx = -1.8; bx <= 1.81; bx += 0.9) {
            const bolt = makeMesh(`exp_bolt_${endTag}_${bx.toFixed(1)}`, boltGeo, matGirder);
            bolt.position.set(bx, L.roadTopY + 0.018, ez);
            animGroup.add(bolt);
        }
    }
    expJointGeo.dispose();
    boltGeo.dispose();

    // Raised solid road markings (>= 0.014m, zero polygonOffset)
    const dashSpan = L.snap - 0.72;
    const dashLen = (dashSpan / L.ribCount) * 0.54;
    const dashGeo = makeRoundedBox(0.14, 0.016, dashLen, 0.004, 1, 2.6);
    for (let i = 0; i < L.ribCount; i++) {
        const dz = -dashSpan * 0.5 + (i + 0.5) * (dashSpan / L.ribCount);
        const dash = makeMesh(`bridge_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.roadTopY + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    // Curbs, coping lips, recessed storm scuppers, cat's-eyes, and optional parapet rails
    const curbTotalH = L.asphaltH + L.curbH;
    const scupperGeo = makeRecessedPanel(0.32, 0.05, 0.46, 0.04, 0.034, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.08, 0.024, 0.08, 0.006, 1, 2.5);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, L.railPostH, 0.09, 0.012, 1, 2.5));
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.036, 0.16, 0.008, 1, 2.5));
    const railUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.11, L.snap, 0.014, { segments: 1, smoothness: sm, flatAxes: ['z'] }));
    const railLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.08, L.snap, 0.012, { segments: 1, smoothness: sm, flatAxes: ['z'] }));
    const beaconBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.14, 0.12, 0.018, 2, 2.5));
    const beaconLensGeo = makeRoundedBox(0.09, 0.06, 0.09, 0.014, 1, 2.5);

    const parapetColliders = { l: [], r: [] };

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.totalW * 0.5 - L.walkW * 0.5);
        const curbMesh = markNamedPart(makeMesh(`bridge_curb_${tag}`, makeRoundedBox(L.walkW, curbTotalH, L.snap, 0.018, {
            segments: 1, smoothness: sm, flatAxes: ['z']
        }), matConcrete));
        curbMesh.position.set(curbX, L.deckTopY + curbTotalH * 0.5, 0);
        animGroup.add(curbMesh);
        parapetColliders[tag].push(curbMesh);

        const copingX = sgn * (L.totalW * 0.5 - L.copingW * 0.5 - 0.02);
        const copingMesh = markNamedPart(makeMesh(`parapet_coping_${tag}`, makeRoundedBox(L.copingW, L.copingH, L.snap, 0.016, {
            segments: 1, smoothness: sm, flatAxes: ['z']
        }), matGirder));
        copingMesh.position.set(copingX, L.curbTopY + L.copingH * 0.5, 0);
        animGroup.add(copingMesh);
        parapetColliders[tag].push(copingMesh);

        const edgeLine = makeMesh(`bridge_edge_line_${tag}`, makeRoundedBox(0.10, 0.015, L.snap - 0.56, 0.003, 1, 2.5), matStripe);
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.20), L.roadTopY + 0.0075, 0);
        animGroup.add(edgeLine);

        const scupper = markNamedPart(makeMesh(`deck_scupper_${tag}`, scupperGeo, matMetal));
        scupper.position.set(sgn * (L.roadW * 0.5 - 0.22), L.roadTopY - 0.018, sgn * 1.30);
        animGroup.add(scupper);

        for (const rz of [-1.8, 0, 1.8]) {
            const ce = makeMesh(`bridge_cateye_${tag}_${rz}`, catEyeGeo, matBeacon, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.07), L.roadTopY + 0.012, rz);
            animGroup.add(ce);
        }

        if (L.hasParapetRail) {
            const postCount = L.ribCount + 1;
            const copingTopY = L.curbTopY + L.copingH;
            for (let i = 0; i < postCount; i++) {
                const pz = -2.35 + (4.70 * i) / Math.max(1, postCount - 1);
                const basePlate = makeMesh(`stanchion_base_${tag}_${i + 1}`, basePlateGeo, matMetal);
                basePlate.position.set(copingX, copingTopY + 0.012, pz);
                animGroup.add(basePlate);

                const post = makeMesh(`stanchion_post_${tag}_${i + 1}`, postGeo, matMetal);
                post.position.set(copingX, copingTopY + L.railPostH * 0.5 - 0.02, pz);
                animGroup.add(post);
                parapetColliders[tag].push(post);

                const brace = makeStrutBetween(
                    `stanchion_brace_${tag}_${i + 1}`,
                    [copingX - sgn * 0.04, copingTopY + 0.28, pz],
                    [copingX - sgn * 0.26, L.curbTopY + 0.01, pz],
                    0.022, matMetal, { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
                brace.castShadow = true;
            }

            const railUpper = markNamedPart(makeMesh(`parapet_rail_upper_${tag}`, railUpperGeo, matMetal));
            railUpper.position.set(copingX - sgn * 0.06, copingTopY + L.railPostH - 0.10, 0);
            animGroup.add(railUpper);
            parapetColliders[tag].push(railUpper);

            const railLower = markNamedPart(makeMesh(`parapet_rail_lower_${tag}`, railLowerGeo, matMetal));
            railLower.position.set(copingX - sgn * 0.06, copingTopY + L.railPostH * 0.46, 0);
            animGroup.add(railLower);

            for (const bz of [-1.6, 1.6]) {
                const bBody = makeMesh(`beacon_housing_${tag}_${bz}`, beaconBodyGeo, matGirder);
                bBody.position.set(copingX, copingTopY + L.railPostH + 0.05, bz);
                animGroup.add(bBody);

                const bLens = makeMesh(`beacon_lens_${tag}_${bz}`, beaconLensGeo, matBeacon, false);
                bLens.position.set(copingX - sgn * 0.03, copingTopY + L.railPostH + 0.05, bz);
                animGroup.add(bLens);
            }
        }
    }

    scupperGeo.dispose();
    catEyeGeo.dispose();
    postGeo.dispose();
    basePlateGeo.dispose();
    railUpperGeo.dispose();
    railLowerGeo.dispose();
    beaconBodyGeo.dispose();
    beaconLensGeo.dispose();

    addSocket('entry_port', animGroup, [0, L.roadTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.roadTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([girderMesh, deckSlab, asphaltBed], {
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(parapetColliders.l, {
        name: 'col_parapet_l', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(parapetColliders.r, {
        name: 'col_parapet_r', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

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