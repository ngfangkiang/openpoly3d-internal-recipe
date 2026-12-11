// Asset: racing_track_chicane | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m motorsport S-chicane track tile with serrated apex kerbs, tire barriers, chevron signs, and FIA light panel.

export const meta = {
    id: 'racing_track_chicane',
    name: 'Racing Track Chicane',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface'],
    sceneTags: ['racing', 'track', 'chicane', 'motorsport', 'kerb', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gp_classic', options: ['gp_classic', 'night_circuit', 'rally_tarmac'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        kerbHeight: { type: 'number', group: 'proportion', default: 0.12, min: 0.08, max: 0.18, step: 0.02 },
        chicaneSeverity: { type: 'number', group: 'proportion', default: 0.75, min: 0.45, max: 1.05, step: 0.15 },
        tireStackCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasBollardAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'GP Classic Chicane',
            values: { colorway: 'gp_classic', accentColor: '', kerbHeight: 0.12, chicaneSeverity: 0.75, tireStackCount: 4, hasBollardAndSign: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Fast Chicane',
            values: { colorway: 'gp_classic', accentColor: '', kerbHeight: 0.08, chicaneSeverity: 0.45, tireStackCount: 2, hasBollardAndSign: false, nightMode: false }
        },
        grand_max: {
            label: 'Tight Rally Apex',
            values: { colorway: 'rally_tarmac', accentColor: '', kerbHeight: 0.18, chicaneSeverity: 1.05, tireStackCount: 6, hasBollardAndSign: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Street Circuit',
            values: { colorway: 'night_circuit', accentColor: '#00E5FF', kerbHeight: 0.14, chicaneSeverity: 0.75, tireStackCount: 4, hasBollardAndSign: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Clubman Tarmac Bend',
            values: { colorway: 'rally_tarmac', accentColor: '#FF9E2C', kerbHeight: 0.10, chicaneSeverity: 0.90, tireStackCount: 3, hasBollardAndSign: false, nightMode: false }
        }
    },
    relatedAssets: ['racing_track_straight', 'racing_track_hairpin', 'racing_start_gantry', 'racing_pit_garage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gp_classic', 'night_circuit', 'rally_tarmac'], 'gp_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const kerbHeight = clamp(options.kerbHeight, 0.08, 0.18, 0.12);
    const chicaneSeverity = clamp(options.chicaneSeverity, 0.45, 1.05, 0.75);
    const tireStackCount = clampInt(options.tireStackCount, 2, 6, 4);
    const hasBollardAndSign = options.hasBollardAndSign !== undefined ? Boolean(options.hasBollardAndSign) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, kerbHeight, chicaneSeverity, tireStackCount, hasBollardAndSign, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        gp_classic: {
            asphalt: '#2E333B', verge: '#4A8C3F', kerbA: '#D63838', kerbB: '#F2F4F7',
            wall: '#C8CED6', stripe: '#F4F6F9', tire: '#23272E', metal: '#B8C4D0',
            bollard: '#FF6A2B', glow: '#FF9E2C'
        },
        night_circuit: {
            asphalt: '#22262E', verge: '#363E4A', kerbA: '#2F6FD6', kerbB: '#EBF2FA',
            wall: '#687382', stripe: '#E4EEF8', tire: '#1C2026', metal: '#98A8B8',
            bollard: '#00E5FF', glow: '#00E5FF'
        },
        rally_tarmac: {
            asphalt: '#3A3E45', verge: '#8E7858', kerbA: '#E09A2B', kerbB: '#EDEAE2',
            wall: '#9A948A', stripe: '#F2C94C', tire: '#26292E', metal: '#8E99A6',
            bollard: '#E05532', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gp_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        baseH: 0.16,
        asphaltH: 0.08,
        roadTopY: 0.22,
        trackW: 4.2,
        trackHalfW: 2.1,
        kerbH: kerbHeight,
        kerbW: 0.42,
        chicaneAmp: chicaneSeverity,
        wallW: 0.30,
        wallH: 0.68,
        wallX: 3.85,
        rTireMajor: 0.22,
        rTireTube: 0.10,
        tireStackCount,
        hasBollardAndSign: hasBollardAndSign ? 1 : 0,
        smooth: roleProfile.smoothness || 2.4
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matVerge = makeMat('mat_track_verge', 'stone_mineral', {
        color: pal.verge, roughness: 0.90, metalness: 0.01, microKind: 'stone'
    });
    const matKerbA = makeMat('mat_kerb_primary', 'primary_surface', {
        color: pal.kerbA, roughness: 0.64, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_secondary', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.66, metalness: 0.03
    });
    const matWall = makeMat('mat_barrier_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.78, metalness: 0.04, microKind: 'stone'
    });
    const matStripe = makeMat('mat_track_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.60, metalness: 0.02
    });
    const matTire = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.tire, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_track_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBollard = makeMat('mat_apex_bollard', 'cloth_accent', {
        color: pal.bollard, roughness: 0.44, metalness: 0.05
    });
    const matGlow = makeMat('mat_track_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const chevronDecalMat = makeCanvasDecal('decal_chevron_board', (ctx, w, h) => {
        ctx.fillStyle = '#1E242C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2C94C';
        const stripeCount = 3;
        const stepX = w / stripeCount;
        for (let i = 0; i < stripeCount; i++) {
            const sx = i * stepX + stepX * 0.18;
            ctx.beginPath();
            ctx.moveTo(sx, h * 0.14);
            ctx.lineTo(sx + stepX * 0.36, h * 0.14);
            ctx.lineTo(sx + stepX * 0.68, h * 0.50);
            ctx.lineTo(sx + stepX * 0.36, h * 0.86);
            ctx.lineTo(sx, h * 0.86);
            ctx.lineTo(sx + stepX * 0.32, h * 0.50);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = Math.max(4, h * 0.04);
        ctx.strokeRect(8, 8, w - 16, h - 16);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.06, transparent: false, polygonOffset: true });

    const apronDecalMat = makeCanvasDecal('decal_entry_braking', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 22, 26, 0.42)';
        ctx.fillRect(w * 0.18, h * 0.08, w * 0.12, h * 0.84);
        ctx.fillRect(w * 0.70, h * 0.08, w * 0.12, h * 0.84);
        ctx.fillStyle = 'rgba(244, 246, 249, 0.88)';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHICANE', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.82, metalness: 0.02, transparent: true, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gp_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_verge) matByName.mat_track_verge.color.set(p.verge);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_secondary) matByName.mat_kerb_secondary.color.set(p.kerbB);
        if (matByName.mat_barrier_wall) matByName.mat_barrier_wall.color.set(p.wall);
        if (matByName.mat_track_stripe) matByName.mat_track_stripe.color.set(p.stripe);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.tire);
        if (matByName.mat_track_metal) matByName.mat_track_metal.color.set(p.metal);
        if (matByName.mat_apex_bollard) matByName.mat_apex_bollard.color.set(p.bollard);
        if (matByName.mat_track_glow) {
            matByName.mat_track_glow.color.set(g);
            setDayEmissive(matByName.mat_track_glow, g, 0.25);
            setNightEmissive(matByName.mat_track_glow, g, 1.50);
        }
    });

    const NORM_PEAK = 0.64951905;
    const evalTrackX = (z) => {
        const u = (z + L.halfSnap) / L.snap;
        return L.chicaneAmp * (Math.sin(2 * Math.PI * u) * 0.5 * (1 - Math.cos(2 * Math.PI * u))) / NORM_PEAK;
    };
    const evalTrackYaw = (z) => {
        const eps = 0.05;
        const z0 = Math.max(-L.halfSnap, z - eps);
        const z1 = Math.min(L.halfSnap, z + eps);
        return Math.atan2(evalTrackX(z1) - evalTrackX(z0), z1 - z0);
    };

    const vergeDeck = markNamedPart(makeMesh(
        'track_verge_base',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matVerge
    ));
    vergeDeck.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(vergeDeck);

    const pathPoints = [];
    const pathSamples = 20;
    const roadCenterY = L.roadTopY - L.asphaltH * 0.5;
    for (let i = 0; i <= pathSamples; i++) {
        const z = -L.halfSnap + (i / pathSamples) * L.snap;
        pathPoints.push([evalTrackX(z), roadCenterY, z]);
    }
    const hw = L.trackHalfW;
    const hh = L.asphaltH * 0.5;
    const ch = 0.016;
    const roadProfile = [
        [-hw, -hh], [hw, -hh], [hw, hh - ch], [hw - ch, hh], [-hw + ch, hh], [-hw, hh - ch]
    ];
    const asphaltGeo = makeLoftSurface(
        pathPoints,
        [{ t: 0, profile: roadProfile }, { t: 1, profile: roadProfile }],
        { tubularSeg: 24, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    const asphaltRibbon = markNamedPart(makeMesh('track_asphalt_chicane', asphaltGeo, matAsphalt));
    animGroup.add(asphaltRibbon);

    const entryApron = makeMesh(
        'track_entry_apron',
        makeRoundedBox(L.trackW - 0.5, 0.024, 1.35, 0.004, 1, 2.6),
        matAsphalt
    );
    entryApron.position.set(0, L.roadTopY - 0.010, -3.15);
    animGroup.add(entryApron);
    mountSurfaceDecal('decal_entry_stencil', entryApron, apronDecalMat, [2.6, 1.1], {
        face: '+y', surfaceOffset: 0.0045
    });

    const kerbCount = 10;
    const kerbLen = 0.72;
    const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW, L.kerbH, kerbLen, 0.022, 1, 2.4));
    const kerbTopY = L.roadTopY + L.kerbH - 0.025;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < kerbCount; i++) {
            const z = -3.45 + (i + 0.5) * (6.90 / kerbCount);
            const cx = evalTrackX(z);
            const ry = evalTrackYaw(z);
            const lat = L.trackHalfW + L.kerbW * 0.38;
            const kx = cx + sgn * lat * Math.cos(ry);
            const kz = z - sgn * lat * Math.sin(ry);
            const matK = (i % 2 === 0) ? matKerbA : matKerbB;
            const kerb = makeMesh(`track_kerb_${tag}_${i + 1}`, kerbGeo, matK);
            kerb.position.set(kx, kerbTopY - L.kerbH * 0.5, kz);
            kerb.rotation.set(0, ry, -sgn * 0.09);
            animGroup.add(kerb);
        }
    }
    kerbGeo.dispose();

    const sausageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.kerbH * 0.62, 1.35, 0.04, 1, 2.2));
    const apexDefs = [
        { tag: 'apex_1', z: -1.33, sgn: -1 },
        { tag: 'apex_2', z: 1.33, sgn: 1 }
    ];
    for (const ap of apexDefs) {
        const cx = evalTrackX(ap.z);
        const ry = evalTrackYaw(ap.z);
        const lat = L.trackHalfW + L.kerbW * 0.76;
        const sx = cx + ap.sgn * lat * Math.cos(ry);
        const sz = ap.z - ap.sgn * lat * Math.sin(ry);
        const sausage = markNamedPart(makeMesh(`track_sausage_${ap.tag}`, sausageGeo, matKerbA));
        sausage.position.set(sx, kerbTopY + L.kerbH * 0.20, sz);
        sausage.rotation.set(0, ry, 0);
        animGroup.add(sausage);
    }
    sausageGeo.dispose();

    const dashGeo = makeRoundedBox(0.14, 0.016, 0.82, 0.004, 1, 2.6);
    for (const dz of [-2.4, -0.8, 0.8, 2.4]) {
        const cx = evalTrackX(dz);
        const ry = evalTrackYaw(dz);
        const dash = makeMesh(`track_center_dash_${dz > 0 ? 'p' : 'n'}${Math.round(Math.abs(dz) * 10)}`, dashGeo, matStripe);
        dash.position.set(cx, L.roadTopY + 0.007, dz);
        dash.rotation.set(0, ry, 0);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const catEyeGeo = makeRoundedBox(0.08, 0.026, 0.12, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const cz of [-2.7, -0.9, 0.9, 2.7]) {
            const cx = evalTrackX(cz);
            const ry = evalTrackYaw(cz);
            const lat = L.trackHalfW - 0.10;
            const ce = makeMesh(`track_cateye_${tag}_${cz > 0 ? 'p' : 'n'}${Math.round(Math.abs(cz) * 10)}`, catEyeGeo, matGlow, false);
            ce.position.set(cx + sgn * lat * Math.cos(ry), L.roadTopY + 0.011, cz - sgn * lat * Math.sin(ry));
            ce.rotation.set(0, ry, 0);
            animGroup.add(ce);
        }
    }
    catEyeGeo.dispose();

    const drainGeo = makeRecessedPanel(0.38, 0.05, 0.56, 0.04, 0.034, 0.006, { upAxis: '+y' });
    const wallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.snap, 0.02, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.08, L.snap, 0.01, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.44, 0.07, 0.01, 1, 2.5));
    const wallMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = markNamedPart(makeMesh(`track_safety_wall_${tag}`, wallGeo, matWall));
        wall.position.set(sgn * L.wallX, L.baseH + L.wallH * 0.5 - 0.02, 0);
        animGroup.add(wall);
        wallMeshes.push(wall);

        const rail = markNamedPart(makeMesh(`track_catch_rail_${tag}`, railGeo, matMetal));
        rail.position.set(sgn * L.wallX, L.baseH + L.wallH + 0.34, 0);
        animGroup.add(rail);

        for (const pz of [-3.0, -1.0, 1.0, 3.0]) {
            const post = makeMesh(`track_fence_post_${tag}_${pz > 0 ? 'p' : 'n'}${Math.abs(pz)}`, postGeo, matMetal);
            post.position.set(sgn * L.wallX, L.baseH + L.wallH + 0.16, pz);
            animGroup.add(post);
        }

        const drain = markNamedPart(makeMesh(`track_runoff_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(sgn * 2.92, L.baseH - 0.015, sgn * 2.85);
        animGroup.add(drain);
    }
    drainGeo.dispose(); wallGeo.dispose(); railGeo.dispose(); postGeo.dispose();

    const tireGeo = new THREE.TorusGeometry(L.rTireMajor, L.rTireTube, 7, 10);
    tireGeo.rotateX(Math.PI * 0.5);
    const tireZones = [
        { tag: 'l', sgn: 1, zMid: -1.30 },
        { tag: 'r', sgn: -1, zMid: 1.30 }
    ];
    for (const tz of tireZones) {
        const spanZ = Math.min(3.0, (L.tireStackCount - 1) * 0.52);
        const xBase = tz.sgn * (L.wallX - L.wallW * 0.5 - L.rTireMajor - L.rTireTube + 0.02);
        for (let i = 0; i < L.tireStackCount; i++) {
            const f = L.tireStackCount === 1 ? 0 : (i / (L.tireStackCount - 1) - 0.5);
            const zPos = tz.zMid + f * spanZ;
            const matT = (i % 3 === 1) ? matKerbA : matTire;
            for (let tier = 0; tier < 2; tier++) {
                const tire = makeMesh(`tire_stack_${tz.tag}_${i + 1}_${tier + 1}`, tireGeo, tier === 1 ? matTire : matT);
                tire.position.set(xBase, L.baseH + L.rTireTube * (1 + tier * 1.85) - 0.012, zPos);
                animGroup.add(tire);
            }
        }
    }
    tireGeo.dispose();

    if (hasBollardAndSign) {
        const bollardGeo = makeLatheProfile([
            [0, 0], [0.11, 0], [0.11, 0.04], [0.065, 0.06],
            [0.052, 0.56], [0.048, 0.62], [0.030, 0.66], [0, 0.66]
        ], 8);
        for (const ap of apexDefs) {
            const cx = evalTrackX(ap.z);
            const ry = evalTrackYaw(ap.z);
            const lat = L.trackHalfW + L.kerbW * 0.82;
            const bx = cx + ap.sgn * lat * Math.cos(ry);
            const bz = ap.z - ap.sgn * lat * Math.sin(ry);
            const bollard = markNamedPart(makeMesh(`track_apex_bollard_${ap.tag}`, bollardGeo, matBollard));
            bollard.position.set(bx, kerbTopY - 0.02, bz);
            animGroup.add(bollard);
        }
        bollardGeo.dispose();

        const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.24, 0.58, 0.08, 0.016, 1, 2.5));
        const signPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.92, 0.08, 0.012, 1, 2.5));
        const signConfigs = [
            { tag: 'l', x: L.wallX - 0.16, z: -1.35, yaw: -0.32, face: '-z' },
            { tag: 'r', x: -L.wallX + 0.16, z: 1.35, yaw: 0.32, face: '+z' }
        ];
        for (const sc of signConfigs) {
            const post = makeMesh(`chevron_sign_post_${sc.tag}`, signPostGeo, matMetal);
            post.position.set(sc.x, L.baseH + L.wallH + 0.32, sc.z);
            animGroup.add(post);

            const board = markNamedPart(makeMesh(`chevron_sign_board_${sc.tag}`, signBoardGeo, matWall));
            board.position.set(sc.x, L.baseH + L.wallH + 0.86, sc.z);
            board.rotation.set(0, sc.yaw, 0);
            animGroup.add(board);

            mountSurfaceDecal(`decal_chevron_${sc.tag}`, board, chevronDecalMat, [1.14, 0.50], {
                face: sc.face, surfaceOffset: 0.0045
            });
        }
        signBoardGeo.dispose(); signPostGeo.dispose();

        const mast = markNamedPart(makeMesh('marshall_light_mast', makeRoundedBox(0.10, 1.85, 0.10, 0.014, 1, 2.5), matMetal));
        mast.position.set(L.wallX, L.baseH + L.wallH + 0.86, 1.95);
        animGroup.add(mast);

        const panelHousing = markNamedPart(makeMesh(
            'marshall_light_housing',
            makeRecessedPanel(0.56, 0.44, 0.12, 0.05, 0.05, 0.01, { upAxis: '-z' }),
            matMetal
        ));
        panelHousing.position.set(L.wallX - 0.12, L.baseH + L.wallH + 1.58, 1.95);
        panelHousing.rotation.set(0, -0.25, 0);
        animGroup.add(panelHousing);

        const ledMatrix = markNamedPart(makeMesh(
            'marshall_light_led',
            makeRoundedBox(0.42, 0.30, 0.04, 0.008, 1, 2.5),
            matGlow,
            false
        ));
        ledMatrix.position.set(L.wallX - 0.12, L.baseH + L.wallH + 1.58, 1.95);
        ledMatrix.rotation.set(0, -0.25, 0);
        animGroup.add(ledMatrix);
    }

    addSocket('entry_port', animGroup, [0, L.roadTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.roadTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([vergeDeck, asphaltRibbon], { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wallMeshes[0], { name: 'col_barrier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMeshes[1], { name: 'col_barrier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });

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