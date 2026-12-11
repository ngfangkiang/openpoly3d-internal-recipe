// Asset: racing_curb_strip | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m motorsport apex curb strip with chamfered alternating kerbs, recessed drains, tire barriers, and braking markers.
// Rig: static_diorama | GridSnap: 8.0m | Locked 1:1 scale

export const meta = {
    id: 'racing_curb_strip',
    name: 'Racing Curb Strip',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface', 'apex_kerb'],
    sceneTags: ['racing', 'curb', 'kerb', 'track', 'motorsport', 'apex', 'modular', 'asphalt'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gp_red_white', options: ['gp_red_white', 'circuit_blue_white', 'endurance_yellow_black', 'cyber_neon_apex'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.18, min: 0.12, max: 0.26, step: 0.02 },
        kerbSegments: { type: 'number', group: 'structure', default: 8, min: 4, max: 12, step: 2 },
        hasTireBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'GP Apex Red-White', values: { colorway: 'gp_red_white', accentColor: '', curbHeight: 0.18, kerbSegments: 8, hasTireBarrier: true, nightMode: false } },
        compact_min: { label: 'Open Low-Kerb Strip', values: { colorway: 'gp_red_white', accentColor: '', curbHeight: 0.12, kerbSegments: 4, hasTireBarrier: false, nightMode: false } },
        grand_max: { label: 'Endurance High-Kerb', values: { colorway: 'endurance_yellow_black', accentColor: '', curbHeight: 0.26, kerbSegments: 12, hasTireBarrier: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Apex', values: { colorway: 'cyber_neon_apex', accentColor: '#00E5FF', curbHeight: 0.20, kerbSegments: 8, hasTireBarrier: true, nightMode: true } },
        alt_silhouette: { label: 'Circuit Blue Verge', values: { colorway: 'circuit_blue_white', accentColor: '#FF9E2C', curbHeight: 0.22, kerbSegments: 6, hasTireBarrier: false, nightMode: false } }
    },
    relatedAssets: ['racing_start_gantry', 'racing_pit_lane_bay', 'racing_chicane_curve', 'racing_gt_coupe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gp_red_white', 'circuit_blue_white', 'endurance_yellow_black', 'cyber_neon_apex'], 'gp_red_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.12, 0.26, 0.18);
    const kerbSegments = clampInt(options.kerbSegments, 4, 12, 8);
    const hasTireBarrier = options.hasTireBarrier !== undefined ? Boolean(options.hasTireBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, kerbSegments, hasTireBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gp_red_white: { asphalt: '#2A2F37', concrete: '#7D8591', kerbA: '#C93B4B', kerbB: '#F2F4F8', stripe: '#F5F7FA', rubber: '#23272E', metal: '#B8C4D0', darkMetal: '#3A414A', glow: '#FF9E2C' },
        circuit_blue_white: { asphalt: '#2B313A', concrete: '#868F9B', kerbA: '#2F6FD6', kerbB: '#EEF4FA', stripe: '#F5F7FA', rubber: '#252A31', metal: '#BAC6D2', darkMetal: '#373F49', glow: '#00E5FF' },
        endurance_yellow_black: { asphalt: '#282C33', concrete: '#767D87', kerbA: '#E5B82E', kerbB: '#2E333B', stripe: '#F2C94C', rubber: '#1F2329', metal: '#A8B4C0', darkMetal: '#333A42', glow: '#FF9E2C' },
        cyber_neon_apex: { asphalt: '#1C2029', concrete: '#3A414E', kerbA: '#FF3B6B', kerbB: '#262D3A', stripe: '#00E5FF', rubber: '#1A1E24', metal: '#7D8B9D', darkMetal: '#2A313D', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.gp_red_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        totalW: 8.0,
        subBaseH: 0.10,
        roadW: 5.20,
        deckH: 0.20,
        kerbW: 0.68,
        vergeW: 0.72,
        vergeH: 0.22,
        curbH: curbHeight,
        kerbCount: kerbSegments
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const wPreset = roleProfile.weatheringPreset || 'subtle';

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: wPreset
    });
    const matConcrete = makeMat('mat_track_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: wPreset
    });
    const matKerbA = makeMat('mat_kerb_primary', 'primary_surface', {
        color: pal.kerbA, roughness: 0.56, metalness: 0.04, weathering: wPreset
    });
    const matKerbB = makeMat('mat_kerb_secondary', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.58, metalness: 0.03, weathering: wPreset
    });
    const matStripe = makeMat('mat_track_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matRubber = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'rubber', weathering: wPreset
    });
    const matMetal = makeMat('mat_track_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_track_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_track_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matSkidDecal = makeCanvasDecal('mat_track_skid_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.strokeStyle = 'rgba(15, 17, 21, 0.52)';
        ctx.lineCap = 'round';
        for (const ox of [-58, 58]) {
            ctx.lineWidth = 34;
            ctx.beginPath();
            ctx.moveTo(w * 0.44 + ox, 0);
            ctx.bezierCurveTo(w * 0.34 + ox, h * 0.34, w * 0.32 + ox, h * 0.66, w * 0.46 + ox, h);
            ctx.stroke();
            ctx.lineWidth = 14;
            ctx.strokeStyle = 'rgba(10, 12, 15, 0.35)';
            ctx.stroke();
            ctx.strokeStyle = 'rgba(15, 17, 21, 0.52)';
        }
        ctx.fillStyle = 'rgba(245, 247, 250, 0.24)';
        for (let i = 0; i < 3; i++) {
            const cy = h * (0.20 + i * 0.30);
            ctx.beginPath();
            ctx.moveTo(w * 0.50, cy - 28);
            ctx.lineTo(w * 0.58, cy + 12);
            ctx.lineTo(w * 0.54, cy + 20);
            ctx.lineTo(w * 0.50, cy - 6);
            ctx.lineTo(w * 0.46, cy + 20);
            ctx.lineTo(w * 0.42, cy + 12);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }, { width: 512, height: 512, roughness: 0.80, metalness: 0.02, transparent: true, polygonOffset: true });

    const matBoardDecal = makeCanvasDecal('mat_brake_board_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F4F6F9';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(8, 8, w - 16, 38);
        ctx.fillRect(8, h - 46, w - 16, 38);
        ctx.fillStyle = '#1E232B';
        ctx.font = '900 104px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('50m', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04, transparent: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gp_red_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_concrete) matByName.mat_track_concrete.color.set(p.concrete);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_secondary) matByName.mat_kerb_secondary.color.set(p.kerbB);
        if (matByName.mat_track_stripe) matByName.mat_track_stripe.color.set(p.stripe);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
        if (matByName.mat_track_metal) matByName.mat_track_metal.color.set(p.metal);
        if (matByName.mat_track_dark_metal) matByName.mat_track_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_track_beacon) {
            matByName.mat_track_beacon.color.set(g);
            setDayEmissive(matByName.mat_track_beacon, g, 0.22);
            setNightEmissive(matByName.mat_track_beacon, g, 1.50);
        }
    });

    const subBase = markNamedPart(makeMesh(
        'track_subbase_slab',
        makeRoundedBox(L.totalW, L.subBaseH, L.snap, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matConcrete
    ));
    subBase.position.set(0, L.subBaseH * 0.5, 0);
    animGroup.add(subBase);

    const asphaltH = L.deckH - L.subBaseH;
    const roadDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.roadW, asphaltH, L.snap, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matAsphalt
    ));
    roadDeck.position.set(0, L.subBaseH + asphaltH * 0.5, 0);
    animGroup.add(roadDeck);

    mountSurfaceDecal('track_skid_decal', roadDeck, matSkidDecal, [L.roadW * 0.88, L.snap * 0.88], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const dashGeo = makeRoundedBox(0.14, 0.015, 0.88, 0.004, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * (L.snap / 3);
        const dash = makeMesh(`track_center_tick_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.deckH + 0.0075, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const kerbEmbed = 0.015;
    const kerbBaseY = L.subBaseH - kerbEmbed;
    const lowLipY = (L.deckH - kerbBaseY) + 0.025;
    const peakY = (L.deckH - kerbBaseY) + L.curbH;
    const hwKerb = L.kerbW * 0.5;
    const kerbProfile = [
        [-hwKerb, 0],
        [hwKerb, 0],
        [hwKerb, peakY - 0.024],
        [hwKerb - 0.14, peakY],
        [-hwKerb + 0.05, lowLipY + 0.016],
        [-hwKerb, lowLipY]
    ];
    const slotLen = L.snap / L.kerbCount;
    const blockDepth = Math.max(0.20, slotLen - 0.024);
    const kerbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kerbProfile, blockDepth, 0.008, {
        axis: 'z', bevelDepth: 0.008, bevelSegments: 2, smoothBevel: true
    }));

    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const studBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.042, 0.14, 0.008, 1, 2.5));
    const studLensGeo = makeRoundedBox(0.08, 0.024, 0.09, 0.006, 1, 2.6);

    const vergeSlabH = L.vergeH - L.subBaseH;
    const kerbCenterX = L.roadW * 0.5 + L.kerbW * 0.5;
    const vergeCenterX = L.roadW * 0.5 + L.kerbW + L.vergeW * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const edgeLine = markNamedPart(makeMesh(
            `track_limit_line_${tag}`,
            makeRoundedBox(0.12, 0.015, L.snap, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matStripe
        ));
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.14), L.deckH + 0.0075, 0);
        animGroup.add(edgeLine);

        for (let i = 0; i < L.kerbCount; i++) {
            const kz = -L.snap * 0.5 + (i + 0.5) * slotLen;
            const usePrimary = (i % 2 === 0);
            const block = makeMesh(`apex_kerb_${tag}_${i + 1}`, kerbGeo, usePrimary ? matKerbA : matKerbB);
            block.position.set(sgn * kerbCenterX, kerbBaseY, kz);
            if (sgn < 0) block.rotation.y = Math.PI;
            if (i === 0) markNamedPart(block);
            animGroup.add(block);
        }

        const verge = markNamedPart(makeMesh(
            `track_verge_${tag}`,
            makeRoundedBox(L.vergeW, vergeSlabH, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matConcrete
        ));
        verge.position.set(sgn * vergeCenterX, L.subBaseH + vergeSlabH * 0.5, 0);
        animGroup.add(verge);

        for (const dz of [-2.0, 2.0]) {
            const drain = makeMesh(`verge_drain_${tag}_${dz > 0 ? 'f' : 'r'}`, drainGeo, matDarkMetal);
            drain.position.set(sgn * (L.roadW * 0.5 + L.kerbW + 0.24), L.vergeH - 0.016, dz);
            if (dz > 0) markNamedPart(drain);
            animGroup.add(drain);
        }

        for (const sz of [-2.6, 0, 2.6]) {
            const sx = sgn * (L.roadW * 0.5 + L.kerbW + 0.12);
            const sBase = makeMesh(`kerb_stud_base_${tag}_${sz}`, studBaseGeo, matDarkMetal);
            sBase.position.set(sx, L.vergeH + 0.012, sz);
            animGroup.add(sBase);

            const sLens = makeMesh(`kerb_stud_lens_${tag}_${sz}`, studLensGeo, matGlow, false);
            sLens.position.set(sx, L.vergeH + 0.036, sz);
            animGroup.add(sLens);
        }
    }
    kerbGeo.dispose(); drainGeo.dispose(); studBaseGeo.dispose(); studLensGeo.dispose();

    if (hasTireBarrier) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.74, 0.09, 0.010, 1, 2.5));
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.16, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gx = sgn * (L.totalW * 0.5 - 0.14);
            for (const pz of [-2.8, 0, 2.8]) {
                const post = makeMesh(`armco_post_${tag}_${pz}`, postGeo, matDarkMetal);
                post.position.set(gx, L.vergeH + 0.35, pz);
                animGroup.add(post);
            }
            const railLow = makeMesh(`armco_rail_low_${tag}`, railGeo, matMetal);
            railLow.position.set(gx - sgn * 0.05, L.vergeH + 0.34, 0);
            animGroup.add(railLow);

            const railTop = markNamedPart(makeMesh(`armco_rail_top_${tag}`, railGeo, matMetal));
            railTop.position.set(gx - sgn * 0.05, L.vergeH + 0.58, 0);
            animGroup.add(railTop);
        }
        postGeo.dispose();
        railGeo.dispose();

        const rTire = 0.23;
        const rTube = 0.095;
        const tireGeo = new THREE.TorusGeometry(rTire, rTube, 7, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const tireZs = [-2.55, -0.85, 0.85, 2.55];
        for (let i = 0; i < tireZs.length; i++) {
            const tz = tireZs[i];
            for (let tier = 0; tier < 2; tier++) {
                const tire = makeMesh(`tire_barrier_${i + 1}_${tier + 1}`, tireGeo, matRubber);
                tire.position.set(-3.54, L.vergeH + rTube - 0.015 + tier * (rTube * 1.92), tz);
                if (i === 0 && tier === 1) markNamedPart(tire);
                animGroup.add(tire);
            }
        }
        tireGeo.dispose();

        const beltStrip = markNamedPart(makeMesh(
            'tire_barrier_belt_r',
            makeRoundedBox(0.035, 0.34, 6.20, 0.008, 1, 2.4),
            matKerbB
        ));
        beltStrip.position.set(-3.21, L.vergeH + 0.19, 0);
        animGroup.add(beltStrip);

        const boardX = 3.56;
        const boardZ = 2.15;
        const stanchionGeo = makeRoundedBox(0.045, 0.68, 0.045, 0.006, 1, 2.4);
        for (const ox of [-0.18, 0.18]) {
            const leg = makeMesh(`brake_board_leg_${ox > 0 ? 'o' : 'i'}`, stanchionGeo, matDarkMetal);
            leg.position.set(boardX + ox, L.vergeH + 0.32, boardZ);
            animGroup.add(leg);
        }
        stanchionGeo.dispose();

        const brakeBoard = markNamedPart(makeMesh(
            'brake_distance_board_l',
            bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.50, 0.06, 0.010, 1, 2.5)),
            matDarkMetal
        ));
        brakeBoard.position.set(boardX, L.vergeH + 0.82, boardZ);
        animGroup.add(brakeBoard);

        mountSurfaceDecal('brake_board_front_decal', brakeBoard, matBoardDecal, [0.56, 0.44], {
            face: '+z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('brake_board_back_decal', brakeBoard, matBoardDecal, [0.56, 0.44], {
            face: '-z', surfaceOffset: 0.0045
        });

        const beaconX = 3.60;
        const beaconZ = -2.20;
        const mast = makeMesh(
            'marshal_beacon_mast_l',
            bakeConvexEdgeHighlight(makeRoundedBox(0.08, 1.18, 0.08, 0.010, 1, 2.5)),
            matDarkMetal
        );
        mast.position.set(beaconX, L.vergeH + 0.57, beaconZ);
        animGroup.add(mast);

        const beaconHood = markNamedPart(makeMesh(
            'marshal_beacon_hood_l',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.28, 0.22, 0.014, 1, 2.5)),
            matDarkMetal
        ));
        beaconHood.position.set(beaconX - 0.04, L.vergeH + 1.18, beaconZ);
        animGroup.add(beaconHood);

        const beaconLens = makeMesh(
            'marshal_beacon_lens_l',
            makeRoundedBox(0.04, 0.20, 0.16, 0.008, 1, 2.5),
            matGlow,
            false
        );
        beaconLens.position.set(beaconX - 0.13, L.vergeH + 1.18, beaconZ);
        animGroup.add(beaconLens);
    }

    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([subBase, roadDeck], { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (hasTireBarrier) {
        addCollider({ name: 'col_barrier_l', type: 'box', parentNode: animGroup, center: [3.68, 0.58, 0], halfExtents: [0.32, 0.48, 4.0], layer: 'architecture' });
        addCollider({ name: 'col_barrier_r', type: 'box', parentNode: animGroup, center: [-3.64, 0.54, 0], halfExtents: [0.36, 0.44, 4.0], layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}