// Asset: runway_tile | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m ICAO airport runway tile with raised markings, recessed drains, edge lights, and distance-remaining sign.
// Strictly grid-locked at 6.0m Z depth (flatAxes: ['z']) with seamless entry_port / exit_port connectors.

export const meta = {
    id: 'runway_tile',
    name: 'Airport Runway Tile',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface'],
    sceneTags: ['runway', 'airport', 'aviation', 'tarmac', 'asphalt', 'modular', 'city'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'international_tarmac', options: ['international_tarmac', 'military_concrete', 'arctic_airstrip'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shoulderHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.20, step: 0.02 },
        dashCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasEdgeLights: { type: 'boolean', group: 'structure', default: true },
        hasBlastShoulder: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'International Tarmac',
            values: { colorway: 'international_tarmac', accentColor: '', shoulderHeight: 0.14, dashCount: 2, hasEdgeLights: true, hasBlastShoulder: true, nightMode: false }
        },
        compact_min: {
            label: 'Minimal Open Strip',
            values: { colorway: 'international_tarmac', accentColor: '', shoulderHeight: 0.10, dashCount: 1, hasEdgeLights: false, hasBlastShoulder: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Military Concrete',
            values: { colorway: 'military_concrete', accentColor: '', shoulderHeight: 0.20, dashCount: 3, hasEdgeLights: true, hasBlastShoulder: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Approach Beacon',
            values: { colorway: 'international_tarmac', accentColor: '#00E5FF', shoulderHeight: 0.16, dashCount: 2, hasEdgeLights: true, hasBlastShoulder: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arctic Outpost Strip',
            values: { colorway: 'arctic_airstrip', accentColor: '#FF9E2C', shoulderHeight: 0.18, dashCount: 2, hasEdgeLights: true, hasBlastShoulder: false, nightMode: false }
        }
    },
    relatedAssets: ['runway_threshold_tile', 'airport_control_tower', 'airport_taxiway_curve', 'airport_pushback_tug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['international_tarmac', 'military_concrete', 'arctic_airstrip'], 'international_tarmac');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shoulderHeight = clamp(options.shoulderHeight, 0.10, 0.20, 0.14);
    const dashCount = clampInt(options.dashCount, 1, 3, 2);
    const hasEdgeLights = options.hasEdgeLights !== undefined ? Boolean(options.hasEdgeLights) : true;
    const hasBlastShoulder = options.hasBlastShoulder !== undefined ? Boolean(options.hasBlastShoulder) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, shoulderHeight, dashCount, hasEdgeLights, hasBlastShoulder, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        international_tarmac: {
            tarmac: '#2D323A', shoulder: '#6E7580', gutter: '#565D68',
            stripe: '#F4F6F9', chevron: '#EAB308', metal: '#B8C4D0',
            housing: '#343B44', edgeGlow: '#FF9E2C', centerGlow: '#00E5FF'
        },
        military_concrete: {
            tarmac: '#6D737C', shoulder: '#525861', gutter: '#444A52',
            stripe: '#EFECE4', chevron: '#D97706', metal: '#9AA5B1',
            housing: '#2E343C', edgeGlow: '#F59E0B', centerGlow: '#38BDF8'
        },
        arctic_airstrip: {
            tarmac: '#3B4452', shoulder: '#D5E1EC', gutter: '#9FB1C2',
            stripe: '#FFFFFF', chevron: '#F97316', metal: '#C6D2DE',
            housing: '#2A3340', edgeGlow: '#FF9E2C', centerGlow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.international_tarmac;
    const edgeGlowHex = resolveHex(accentColor, pal.edgeGlow);
    const centerGlowHex = resolveHex(accentColor, pal.centerGlow);

    const L = strictLayout({
        snap: 6.0,
        runwayW: 4.4,
        shoulderW: 0.8,
        deckH: 0.20,
        shoulderH: shoulderHeight,
        gutterW: 0.16,
        markH: 0.020,
        markEmbed: 0.004,
        lightStemH: 0.24,
        rLightBase: 0.072,
        rLightDome: 0.056
    });

    const smooth = roleProfile.smoothness || 2.45;
    const weather = roleProfile.weatheringPreset || 'subtle';

    const matTarmac = makeMat('mat_runway_tarmac', 'stone_mineral', {
        color: pal.tarmac, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: weather
    });
    const matShoulder = makeMat('mat_runway_shoulder', 'stone_mineral', {
        color: pal.shoulder, roughness: 0.85, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: weather
    });
    const matGutter = makeMat('mat_runway_gutter', 'stone_mineral', {
        color: pal.gutter, roughness: 0.82, metalness: 0.04
    });
    const matStripe = makeMat('mat_runway_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.58, metalness: 0.02
    });
    const matChevron = makeMat('mat_runway_chevron', 'secondary_trim', {
        color: pal.chevron, roughness: 0.54, metalness: 0.04
    });
    const matMetal = makeMat('mat_runway_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.27, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matHousing = makeMat('mat_runway_housing', 'secondary_trim', {
        color: pal.housing, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.65
    });
    const matEdgeLight = makeMat('mat_edge_light_core', 'emissive_core', {
        color: edgeGlowHex, roughness: 0.14, metalness: 0.08,
        emissive: edgeGlowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: edgeGlowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: edgeGlowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCenterLight = makeMat('mat_center_light_core', 'emissive_core', {
        color: centerGlowHex, roughness: 0.14, metalness: 0.08,
        emissive: centerGlowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: centerGlowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: centerGlowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matGlassDome = makeMat('mat_edge_light_dome', 'glass_clear', {
        color: '#E8F6FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });

    const matSkidDecal = makeCanvasDecal('mat_tire_skid_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const tracks = [0.22, 0.36, 0.64, 0.78];
        for (const tx of tracks) {
            const x = tx * w;
            const grad = ctx.createLinearGradient(0, 0, 0, h);
            grad.addColorStop(0.0, 'rgba(18, 20, 24, 0.0)');
            grad.addColorStop(0.18, 'rgba(18, 20, 24, 0.34)');
            grad.addColorStop(0.50, 'rgba(14, 16, 20, 0.46)');
            grad.addColorStop(0.82, 'rgba(18, 20, 24, 0.30)');
            grad.addColorStop(1.0, 'rgba(18, 20, 24, 0.0)');
            ctx.fillStyle = grad;
            ctx.fillRect(x - w * 0.045, 0, w * 0.09, h);
        }
    }, { width: 256, height: 512, roughness: 0.92, metalness: 0.0, transparent: true, polygonOffset: true });

    const matSignDecal = makeCanvasDecal('mat_distance_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181C22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#EAB308';
        ctx.lineWidth = Math.round(w * 0.045);
        ctx.strokeRect(w * 0.05, h * 0.05, w * 0.90, h * 0.90);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = `bold ${Math.round(h * 0.62)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('4', w * 0.5, h * 0.53, w * 0.72);
    }, {
        width: 256, height: 256, roughness: 0.34, metalness: 0.04,
        transparent: false, polygonOffset: true,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
        nightEmissive: '#FFF4D6', nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.international_tarmac;
        const eg = rHex(applied.accentColor, p.edgeGlow);
        const cg = rHex(applied.accentColor, p.centerGlow);
        if (matByName.mat_runway_tarmac) matByName.mat_runway_tarmac.color.set(p.tarmac);
        if (matByName.mat_runway_shoulder) matByName.mat_runway_shoulder.color.set(p.shoulder);
        if (matByName.mat_runway_gutter) matByName.mat_runway_gutter.color.set(p.gutter);
        if (matByName.mat_runway_stripe) matByName.mat_runway_stripe.color.set(p.stripe);
        if (matByName.mat_runway_chevron) matByName.mat_runway_chevron.color.set(p.chevron);
        if (matByName.mat_runway_metal) matByName.mat_runway_metal.color.set(p.metal);
        if (matByName.mat_runway_housing) matByName.mat_runway_housing.color.set(p.housing);
        if (matByName.mat_edge_light_core) {
            matByName.mat_edge_light_core.color.set(eg);
            setDayEmissive(matByName.mat_edge_light_core, eg, 0.22);
            setNightEmissive(matByName.mat_edge_light_core, eg, 1.55);
        }
        if (matByName.mat_center_light_core) {
            matByName.mat_center_light_core.color.set(cg);
            setDayEmissive(matByName.mat_center_light_core, cg, 0.18);
            setNightEmissive(matByName.mat_center_light_core, cg, 1.35);
        }
    });

    // Primary 3-layer runway deck slab (strict 6.0m Z seam via flatAxes: ['z'])
    const runwayDeck = markNamedPart(makeMesh(
        'runway_deck_slab',
        makeRoundedBox(L.runwayW, L.deckH, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matTarmac
    ));
    runwayDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(runwayDeck);

    // Tire touchdown skid overlays on left/right landing gear tracks
    mountSurfaceDecal('runway_skid_l', runwayDeck, matSkidDecal, [0.95, 4.6], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [1.02, 0]
    });
    mountSurfaceDecal('runway_skid_r', runwayDeck, matSkidDecal, [0.95, 4.6], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-1.02, 0]
    });

    // Raised solid centerline dashes (>= 0.016m above deck, zero polygonOffset)
    const dashStep = L.snap / dashCount;
    const dashLen = dashStep * 0.54;
    const dashGeo = makeRoundedBox(0.22, L.markH, dashLen, 0.004, 1, 2.6);
    const markY = L.deckH + L.markH * 0.5 - L.markEmbed;
    for (let i = 0; i < dashCount; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * dashStep;
        const dash = makeMesh(`runway_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, markY, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    // Recessed centerline guidance light fixtures positioned strictly in gaps between dashes
    const clHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.026, 0.18, 0.007, 1, 2.5));
    const clLensGeo = makeRoundedBox(0.09, 0.014, 0.06, 0.004, 1, 2.5);
    const lightZs = [];
    for (let i = 0; i <= dashCount; i++) {
        const zGap = -L.snap * 0.5 + i * dashStep;
        if (Math.abs(zGap) < L.snap * 0.48) lightZs.push(zGap);
    }
    if (lightZs.length < 2) {
        lightZs.length = 0;
        lightZs.push(-2.55, 2.55);
    }
    for (let i = 0; i < lightZs.length; i++) {
        const lz = lightZs[i];
        const housing = makeMesh(`centerline_light_housing_${i + 1}`, clHousingGeo, matMetal);
        housing.position.set(0, L.deckH + 0.006, lz);
        animGroup.add(housing);
        const lens = makeMesh(`centerline_light_lens_${i + 1}`, clLensGeo, matCenterLight, false);
        lens.position.set(0, L.deckH + 0.019, lz);
        animGroup.add(lens);
    }
    clHousingGeo.dispose();
    clLensGeo.dispose();

    // Flanking touchdown aiming bars (solid raised markings)
    const aimLen = dashCount >= 3 ? 1.45 : 1.15;
    const aimGeo = makeRoundedBox(0.28, L.markH, aimLen, 0.005, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const aimBar = markNamedPart(makeMesh(`runway_aim_bar_${tag}`, aimGeo, matStripe));
        aimBar.position.set(sgn * 1.15, markY, 0);
        animGroup.add(aimBar);
    }
    aimGeo.dispose();

    // Reusable geometries for shoulders, drains, chevrons, and edge light pedestals
    const drainGeo = makeRecessedPanel(0.34, 0.06, 0.62, 0.04, 0.040, 0.006, { upAxis: '+y' });
    const chevronGeo = makeRoundedBox(0.46, 0.022, 0.15, 0.005, 1, 2.6);
    const padGeo = makeRoundedBox(0.22, 0.040, 0.22, 0.008, 1, 2.5);
    const stemGeo = makeLatheProfile([
        [0, 0],
        [L.rLightBase, 0],
        [L.rLightBase, 0.024],
        [0.036, 0.048],
        [0.028, L.lightStemH - 0.045],
        [0.058, L.lightStemH - 0.028],
        [0.062, L.lightStemH],
        [0, L.lightStemH]
    ], lodSeg(10, 8));
    const coreGeo = makeLatheProfile([
        [0, 0],
        [0.036, 0],
        [0.040, 0.038],
        [0.028, 0.068],
        [0, 0.074]
    ], lodSeg(10, 8));
    const domeGeo = makeLatheProfile([
        [0, 0],
        [L.rLightDome, 0],
        [L.rLightDome, 0.046],
        [L.rLightDome * 0.72, 0.088],
        [0, 0.104]
    ], lodSeg(12, 8));

    const shoulderMeshes = [];
    const swH = L.deckH + L.shoulderH;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swX = sgn * (L.runwayW * 0.5 + L.shoulderW * 0.5);

        // Graded perimeter shoulder slab (butt-flush against tarmac, flatAxes: ['z'])
        const shoulder = markNamedPart(makeMesh(
            `runway_shoulder_${tag}`,
            makeRoundedBox(L.shoulderW, swH, L.snap, 0.018, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matShoulder
        ));
        shoulder.position.set(swX, swH * 0.5, 0);
        animGroup.add(shoulder);
        shoulderMeshes.push(shoulder);

        // Inner concrete drainage gutter curb along tarmac edge
        const gutterH = L.shoulderH * 0.48;
        const gutter = makeMesh(
            `runway_gutter_${tag}`,
            makeRoundedBox(L.gutterW, gutterH + 0.014, L.snap, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matGutter
        );
        gutter.position.set(sgn * (L.runwayW * 0.5 - L.gutterW * 0.5), L.deckH + gutterH * 0.5 - 0.007, 0);
        animGroup.add(gutter);

        // Continuous raised runway edge stripe
        const edgeStripe = makeMesh(
            `runway_edge_stripe_${tag}`,
            makeRoundedBox(0.14, L.markH, L.snap - 0.008, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matStripe
        );
        edgeStripe.position.set(sgn * (L.runwayW * 0.5 - 0.34), markY, 0);
        animGroup.add(edgeStripe);

        // Recessed cast-iron runway storm drain (asymmetric Z offset for realism)
        const drain = markNamedPart(makeMesh(`runway_storm_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(sgn * (L.runwayW * 0.5 - 0.58), L.deckH - 0.016, sgn * 1.45);
        animGroup.add(drain);

        // Blast-pad angled yellow shoulder chevrons
        if (hasBlastShoulder) {
            for (let ci = 0; ci < 3; ci++) {
                const cz = -2.0 + ci * 2.0;
                const chev = makeMesh(`shoulder_chevron_${tag}_${ci + 1}`, chevronGeo, matChevron);
                chev.position.set(swX - sgn * 0.04, swH + 0.006, cz);
                chev.rotation.y = sgn * 0.34;
                animGroup.add(chev);
            }
        }

        // Frangible runway edge light pedestals + glass domes
        if (hasEdgeLights) {
            const lx = sgn * (L.runwayW * 0.5 + 0.24);
            for (const [li, lz] of [-1.85, 1.85].entries()) {
                const pad = makeMesh(`edge_light_pad_${tag}_${li + 1}`, padGeo, matGutter);
                pad.position.set(lx, swH + 0.008, lz);
                animGroup.add(pad);

                const stem = markNamedPart(makeMesh(`edge_light_stem_${tag}_${li + 1}`, stemGeo, matHousing));
                stem.position.set(lx, swH + 0.018, lz);
                animGroup.add(stem);

                const core = makeMesh(`edge_light_core_${tag}_${li + 1}`, coreGeo, matEdgeLight, false);
                core.position.set(lx, swH + 0.018 + L.lightStemH - 0.006, lz);
                animGroup.add(core);

                const dome = makeMesh(`edge_light_dome_${tag}_${li + 1}`, domeGeo, matGlassDome, false);
                dome.position.set(lx, swH + 0.018 + L.lightStemH - 0.008, lz);
                animGroup.add(dome);
            }
        }
    }

    drainGeo.dispose();
    chevronGeo.dispose();
    padGeo.dispose();
    stemGeo.dispose();
    coreGeo.dispose();
    domeGeo.dispose();

    // Asymmetric hero focal accent: ICAO Runway Distance-Remaining Sign on right shoulder (-X)
    if (hasBlastShoulder) {
        const signX = -(L.runwayW * 0.5 + L.shoulderW * 0.56);
        const signZ = -0.95;
        const postH = 0.24;
        const signPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, postH, 0.048, 0.008, 1, 2.5));
        for (const [pi, pzOff] of [-0.17, 0.17].entries()) {
            const post = makeMesh(`distance_sign_post_${pi + 1}`, signPostGeo, matMetal);
            post.position.set(signX, swH + postH * 0.5 - 0.025, signZ + pzOff);
            animGroup.add(post);
        }
        signPostGeo.dispose();

        const signBox = markNamedPart(makeMesh(
            'distance_marker_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.44, 0.52, 0.014, 1, 2.5)),
            matHousing
        ));
        signBox.position.set(signX, swH + postH + 0.18, signZ);
        animGroup.add(signBox);

        // Rear stiffening bracket bar so back_34 view has crisp hardware detail
        const backBrace = makeMesh(
            'distance_sign_back_brace',
            makeRoundedBox(0.036, 0.06, 0.44, 0.006, 1, 2.5),
            matMetal
        );
        backBrace.position.set(signX - 0.058, swH + postH + 0.18, signZ);
        animGroup.add(backBrace);

        mountSurfaceDecal('distance_sign_face', signBox, matSignDecal, [0.44, 0.36], {
            face: '+x', surfaceOffset: 0.0045
        });
    }

    // Seamless 6.0m modular road/runway ports
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    // Analytical physics colliders (deck + raised shoulders)
    addAutoCollider(runwayDeck, { name: 'col_runway_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(shoulderMeshes[0], { name: 'col_shoulder_r', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(shoulderMeshes[1], { name: 'col_shoulder_l', type: 'box', parentNode: animGroup, layer: 'terrain' });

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