// Asset: racing_track_curve | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m x 8.0m 90-degree motorsport circuit curve with apex kerbs, gravel trap, tire barrier, and floodlights.
export const meta = {
    id: 'racing_track_curve',
    name: 'Racing Track Curve',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface', 'curve_90deg'],
    sceneTags: ['racing', 'track', 'curve', 'apex', 'motorsport', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gp_asphalt', options: ['gp_asphalt', 'night_circuit', 'rally_tarmac'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.22, step: 0.02 },
        kerbSegments: { type: 'number', group: 'structure', default: 10, min: 6, max: 14, step: 2 },
        hasTireBarrier: { type: 'boolean', group: 'structure', default: true },
        hasGantryLights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'GP Apex Curve', values: { colorway: 'gp_asphalt', accentColor: '', curbHeight: 0.14, kerbSegments: 10, hasTireBarrier: true, hasGantryLights: true, nightMode: false } },
        compact_min: { label: 'Open Club Bend', values: { colorway: 'gp_asphalt', accentColor: '', curbHeight: 0.10, kerbSegments: 6, hasTireBarrier: false, hasGantryLights: false, nightMode: false } },
        grand_max: { label: 'Chicane Barrier Pro', values: { colorway: 'rally_tarmac', accentColor: '', curbHeight: 0.22, kerbSegments: 14, hasTireBarrier: true, hasGantryLights: true, nightMode: false } },
        night_or_state: { label: 'Neon Night Circuit', values: { colorway: 'night_circuit', accentColor: '#00E5FF', curbHeight: 0.16, kerbSegments: 10, hasTireBarrier: true, hasGantryLights: true, nightMode: true } },
        alt_silhouette: { label: 'Rally Tarmac Turn', values: { colorway: 'rally_tarmac', accentColor: '#FF9E2C', curbHeight: 0.18, kerbSegments: 8, hasTireBarrier: true, hasGantryLights: false, nightMode: false } }
    },
    relatedAssets: ['racing_track_straight', 'racing_pit_lane_garage', 'racing_start_gantry', 'racing_grandstand_bleachers'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeRecessedPanel,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gp_asphalt', 'night_circuit', 'rally_tarmac'], 'gp_asphalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.10, 0.22, 0.14);
    const kerbSegments = clampInt(options.kerbSegments, 6, 14, 10);
    const hasTireBarrier = options.hasTireBarrier !== undefined ? Boolean(options.hasTireBarrier) : true;
    const hasGantryLights = options.hasGantryLights !== undefined ? Boolean(options.hasGantryLights) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, kerbSegments, hasTireBarrier, hasGantryLights, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gp_asphalt: {
            turf: '#4C8B42', gravel: '#C5B89E', asphalt: '#2B3038',
            kerbA: '#D6383E', kerbB: '#F2F4F7', concrete: '#8E95A0',
            tire: '#22262C', metal: '#B8C4D0', glow: '#FF9E2C',
            signBg: '#1D222B', signFg: '#F5C542'
        },
        night_circuit: {
            turf: '#2A4A3E', gravel: '#687280', asphalt: '#1E232C',
            kerbA: '#00B8D4', kerbB: '#E2EDF5', concrete: '#4C5564',
            tire: '#1A1E24', metal: '#92A2B4', glow: '#00E5FF',
            signBg: '#141922', signFg: '#00E5FF'
        },
        rally_tarmac: {
            turf: '#6B7D3E', gravel: '#C8A575', asphalt: '#3E424A',
            kerbA: '#E06C28', kerbB: '#EFE6D5', concrete: '#968F84',
            tire: '#26292E', metal: '#A8B2BC', glow: '#FF9E2C',
            signBg: '#2A231E', signFg: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gp_asphalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        baseH: 0.14,
        asphaltH: 0.08,
        deckH: 0.22,
        centerR: 4.0,
        trackW: 4.5,
        halfTrackW: 2.25,
        curbH: curbHeight,
        kerbW: 0.34,
        gravelW: 1.02,
        wallH: 0.66,
        wallThick: 0.24,
        fenceH: 0.88,
        mastH: 2.35,
        rTireMajor: 0.20,
        rTireTube: 0.09,
        kerbCount: kerbSegments,
        hasBarrier: hasTireBarrier ? 1 : 0,
        hasLights: hasGantryLights ? 1 : 0
    });

    const smooth = roleProfile ? roleProfile.smoothness : 2.5;

    const matTurf = makeMat('mat_track_turf', 'stone_mineral', {
        color: pal.turf, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matGravel = makeMat('mat_track_gravel', 'stone_mineral', {
        color: pal.gravel, roughness: 0.92, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matKerbA = makeMat('mat_kerb_primary', 'primary_surface', {
        color: pal.kerbA, roughness: 0.56, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_secondary', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.58, metalness: 0.02
    });
    const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matTire = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.tire, roughness: 0.76, metalness: 0.04, microTexture: true, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_track_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matGlow = makeMat('mat_track_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matChevron = makeCanvasDecal('mat_curve_chevron', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.signFg;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.signFg;
        for (let i = 0; i < 3; i++) {
            const ox = 58 + i * 138;
            ctx.beginPath();
            ctx.moveTo(ox, 40);
            ctx.lineTo(ox + 64, 40);
            ctx.lineTo(ox + 114, h * 0.5);
            ctx.lineTo(ox + 64, h - 40);
            ctx.lineTo(ox, h - 40);
            ctx.lineTo(ox + 50, h * 0.5);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('APEX TURN', w * 0.5, 32, w - 40);
    }, {
        width: 512, height: 256, roughness: 0.42, metalness: 0.05, transparent: false,
        dayEmissive: pal.signFg, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.signFg, nightEmissiveIntensity: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gp_asphalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_turf) matByName.mat_track_turf.color.set(p.turf);
        if (matByName.mat_track_gravel) matByName.mat_track_gravel.color.set(p.gravel);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_secondary) matByName.mat_kerb_secondary.color.set(p.kerbB);
        if (matByName.mat_barrier_concrete) matByName.mat_barrier_concrete.color.set(p.concrete);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.tire);
        if (matByName.mat_track_metal) matByName.mat_track_metal.color.set(p.metal);
        if (matByName.mat_track_glow) {
            matByName.mat_track_glow.color.set(g);
            setDayEmissive(matByName.mat_track_glow, g, 0.25);
            setNightEmissive(matByName.mat_track_glow, g, 1.50);
        }
        if (matByName.mat_curve_chevron) {
            setDayEmissive(matByName.mat_curve_chevron, p.signFg, 0.06);
            setNightEmissive(matByName.mat_curve_chevron, p.signFg, 0.48);
        }
    });

    const evalArc = (u, rOffset = 0) => {
        const a = Math.PI - u * (Math.PI * 0.5);
        const r = L.centerR + rOffset;
        const x = L.halfSnap + r * Math.cos(a);
        const z = -L.halfSnap + r * Math.sin(a);
        const yaw = u * (Math.PI * 0.5);
        return { x, z, yaw, r };
    };

    const makeArcPoints = (rOffset, y, u0 = 0, u1 = 1, steps = 16) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const u = u0 + (u1 - u0) * (i / steps);
            const p = evalArc(u, rOffset);
            pts.push([p.x, y, p.z]);
        }
        return pts;
    };

    const makeChamferRect = (halfH, halfW, ch = 0.012) => {
        const c = Math.min(ch, halfH * 0.45, halfW * 0.45);
        return [
            [halfH, halfW - c], [halfH - c, halfW],
            [-halfH + c, halfW], [-halfH, halfW - c],
            [-halfH, -halfW + c], [-halfH + c, -halfW],
            [halfH - c, -halfW], [halfH, -halfW + c]
        ];
    };

    const baseTurf = markNamedPart(makeMesh(
        'track_base_turf',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.015, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] }),
        matTurf
    ));
    baseTurf.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseTurf);

    const asphaltHalfH = (L.asphaltH + 0.02) * 0.5;
    const asphaltCenterY = L.baseH + L.asphaltH * 0.5 - 0.01;
    const asphaltProf = makeChamferRect(asphaltHalfH, L.halfTrackW, 0.014);
    const asphaltGeo = makeLoftSurface(
        makeArcPoints(0, asphaltCenterY, 0, 1, 18),
        [{ t: 0, profile: asphaltProf }, { t: 1, profile: asphaltProf }],
        { tubularSeg: 18, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const asphaltMesh = markNamedPart(makeMesh('track_asphalt_deck', asphaltGeo, matAsphalt));
    animGroup.add(asphaltMesh);

    const gravelProf = makeChamferRect(0.032, L.gravelW * 0.5, 0.012);
    const gravelGeo = makeLoftSurface(
        makeArcPoints(L.halfTrackW + L.kerbW + L.gravelW * 0.5 - 0.06, L.baseH + 0.012, 0.03, 0.97, 14),
        [{ t: 0, profile: gravelProf }, { t: 1, profile: gravelProf }],
        { tubularSeg: 14, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const gravelMesh = markNamedPart(makeMesh('track_gravel_trap', gravelGeo, matGravel));
    animGroup.add(gravelMesh);

    const innerApronProf = makeChamferRect(0.036, 0.32, 0.012);
    const innerApronGeo = makeLoftSurface(
        makeArcPoints(-(L.halfTrackW + L.kerbW + 0.24), L.baseH + 0.016, 0.04, 0.96, 12),
        [{ t: 0, profile: innerApronProf }, { t: 1, profile: innerApronProf }],
        { tubularSeg: 12, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const innerApronMesh = markNamedPart(makeMesh('track_inner_apron', innerApronGeo, matConcrete));
    animGroup.add(innerApronMesh);

    const lineProf = makeChamferRect(0.009, 0.055, 0.003);
    for (const side of [-1, 1]) {
        const tag = side > 0 ? 'outer' : 'inner';
        const lineGeo = makeLoftSurface(
            makeArcPoints(side * (L.halfTrackW - 0.16), L.deckH + 0.006, 0.004, 0.996, 16),
            [{ t: 0, profile: lineProf }, { t: 1, profile: lineProf }],
            { tubularSeg: 16, normalHint: [0, 1, 0], smoothCapNormals: false }
        );
        const lineMesh = markNamedPart(makeMesh(`track_edge_line_${tag}`, lineGeo, matKerbB));
        animGroup.add(lineMesh);
    }

    const dashCount = Math.max(4, Math.floor(L.kerbCount * 0.7));
    const dashLen = (Math.PI * 0.5 * L.centerR / dashCount) * 0.48;
    const dashGeo = makeRoundedBox(0.13, 0.018, dashLen, 0.004, 1, 2.6);
    for (let i = 0; i < dashCount; i++) {
        const u = (i + 0.5) / dashCount;
        const p = evalArc(u, 0);
        const dash = makeMesh(`track_center_dash_${i + 1}`, dashGeo, matKerbB);
        dash.position.set(p.x, L.deckH + 0.006, p.z);
        dash.rotation.y = p.yaw;
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const innerKerbR = L.centerR - (L.halfTrackW + L.kerbW * 0.46);
    const outerKerbR = L.centerR + (L.halfTrackW + L.kerbW * 0.46);
    const innerKerbLen = (Math.PI * 0.5 * innerKerbR / L.kerbCount) * 0.94;
    const outerKerbLen = (Math.PI * 0.5 * outerKerbR / L.kerbCount) * 0.94;
    const kerbBlockH = L.asphaltH + L.curbH * 0.58 + 0.02;
    const kerbCenterY = L.baseH - 0.02 + kerbBlockH * 0.5;
    const innerKerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW, kerbBlockH, innerKerbLen, 0.022, 1, smooth));
    const outerKerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW, kerbBlockH, outerKerbLen, 0.022, 1, smooth));

    for (let i = 0; i < L.kerbCount; i++) {
        const u = (i + 0.5) / L.kerbCount;
        const kMat = i % 2 === 0 ? matKerbA : matKerbB;
        const pIn = evalArc(u, -(L.halfTrackW + L.kerbW * 0.46));
        const kIn = makeMesh(`kerb_inner_${i + 1}`, innerKerbGeo, kMat);
        kIn.position.set(pIn.x, kerbCenterY, pIn.z);
        kIn.rotation.y = pIn.yaw;
        animGroup.add(kIn);

        const pOut = evalArc(u, L.halfTrackW + L.kerbW * 0.46);
        const kOut = makeMesh(`kerb_outer_${i + 1}`, outerKerbGeo, kMat);
        kOut.position.set(pOut.x, kerbCenterY, pOut.z);
        kOut.rotation.y = pOut.yaw;
        animGroup.add(kOut);
    }
    innerKerbGeo.dispose();
    outerKerbGeo.dispose();

    const drainGeo = makeRecessedPanel(0.34, 0.05, 0.52, 0.04, 0.036, 0.006, { upAxis: '+y' });
    for (const [idx, u] of [0.22, 0.78].entries()) {
        const p = evalArc(u, -(L.halfTrackW - 0.24));
        const drain = markNamedPart(makeMesh(`track_storm_drain_${idx + 1}`, drainGeo, matMetal));
        drain.position.set(p.x, L.deckH - 0.018, p.z);
        drain.rotation.y = p.yaw;
        animGroup.add(drain);
    }
    drainGeo.dispose();

    const studGeo = makeRoundedBox(0.08, 0.026, 0.08, 0.008, 1, 2.6);
    for (let i = 0; i < 5; i++) {
        const u = 0.14 + i * 0.18;
        const p = evalArc(u, L.halfTrackW + L.kerbW * 0.78);
        const stud = makeMesh(`apex_reflector_${i + 1}`, studGeo, matGlow, false);
        stud.position.set(p.x, kerbCenterY + kerbBlockH * 0.5 + 0.008, p.z);
        stud.rotation.y = p.yaw;
        animGroup.add(stud);
    }
    studGeo.dispose();

    const bollardPos = evalArc(0.5, -(L.halfTrackW + L.kerbW + 0.24));
    const bollardBase = markNamedPart(makeMesh('inner_apex_bollard_base', makeRoundedBox(0.26, 0.10, 0.26, 0.018, 1, smooth), matMetal));
    bollardBase.position.set(bollardPos.x, L.baseH + 0.05, bollardPos.z);
    bollardBase.rotation.y = bollardPos.yaw;
    animGroup.add(bollardBase);

    const bollardShaft = makeMesh('inner_apex_bollard_shaft', makeRoundedBox(0.14, 0.46, 0.14, 0.036, 1, smooth), matKerbA);
    bollardShaft.position.set(bollardPos.x, L.baseH + 0.28, bollardPos.z);
    bollardShaft.rotation.y = bollardPos.yaw;
    animGroup.add(bollardShaft);

    const bollardBand = makeMesh('inner_apex_bollard_glow', makeRoundedBox(0.156, 0.07, 0.156, 0.018, 1, smooth), matGlow, false);
    bollardBand.position.set(bollardPos.x, L.baseH + 0.40, bollardPos.z);
    bollardBand.rotation.y = bollardPos.yaw;
    animGroup.add(bollardBand);

    let outerWallMesh = null;
    if (hasTireBarrier) {
        const wallOffset = L.halfTrackW + L.kerbW + L.gravelW + 0.06;
        const wallProf = makeChamferRect(L.wallH * 0.5, L.wallThick * 0.5, 0.024);
        const wallGeo = makeLoftSurface(
            makeArcPoints(wallOffset, L.baseH + L.wallH * 0.5 - 0.03, 0.03, 0.97, 16),
            [{ t: 0, profile: wallProf }, { t: 1, profile: wallProf }],
            { tubularSeg: 16, normalHint: [0, 1, 0], smoothCapNormals: false }
        );
        outerWallMesh = markNamedPart(makeMesh('track_outer_wall', wallGeo, matConcrete));
        animGroup.add(outerWallMesh);

        const railProf = makeChamferRect(0.036, 0.036, 0.008);
        const railGeo = makeLoftSurface(
            makeArcPoints(wallOffset, L.baseH + L.wallH + L.fenceH - 0.10, 0.04, 0.96, 14),
            [{ t: 0, profile: railProf }, { t: 1, profile: railProf }],
            { tubularSeg: 14, normalHint: [0, 1, 0], smoothCapNormals: false }
        );
        const fenceRail = markNamedPart(makeMesh('catch_fence_rail', railGeo, matMetal));
        animGroup.add(fenceRail);

        const fenceMidGeo = makeLoftSurface(
            makeArcPoints(wallOffset, L.baseH + L.wallH + L.fenceH * 0.46, 0.04, 0.96, 14),
            [{ t: 0, profile: railProf }, { t: 1, profile: railProf }],
            { tubularSeg: 14, normalHint: [0, 1, 0], smoothCapNormals: false }
        );
        const fenceMidRail = makeMesh('catch_fence_mid_rail', fenceMidGeo, matMetal);
        animGroup.add(fenceMidRail);

        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, L.fenceH + 0.08, 0.07, 0.010, 1, 2.6));
        for (let i = 0; i < 6; i++) {
            const u = 0.05 + i * 0.18;
            const p = evalArc(u, wallOffset);
            const post = makeMesh(`catch_fence_post_${i + 1}`, postGeo, matMetal);
            post.position.set(p.x, L.baseH + L.wallH + L.fenceH * 0.5 - 0.06, p.z);
            post.rotation.y = p.yaw;
            animGroup.add(post);
        }
        postGeo.dispose();

        const tireGeo = new THREE.TorusGeometry(L.rTireMajor, L.rTireTube, 6, 10);
        const tireOffset = wallOffset - L.wallThick * 0.5 - L.rTireMajor - 0.08;
        for (let i = 0; i < 6; i++) {
            const u = 0.18 + i * 0.128;
            const p = evalArc(u, tireOffset);
            for (let tier = 0; tier < 2; tier++) {
                const tire = makeMesh(`tire_barrier_${i + 1}_${tier + 1}`, tireGeo, matTire);
                tire.rotation.x = Math.PI * 0.5;
                tire.position.set(p.x, L.baseH + 0.03 + L.rTireTube + tier * (L.rTireTube * 1.92), p.z);
                animGroup.add(tire);
            }
        }
        tireGeo.dispose();

        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.16, 0.58, 0.07, 0.014, 1, 2.6));
        const signPostGeo = makeRoundedBox(0.07, 0.56, 0.07, 0.010, 1, 2.6);
        for (const [idx, u] of [0.32, 0.68].entries()) {
            const p = evalArc(u, wallOffset - 0.02);
            const boardY = L.baseH + L.wallH + 0.54;
            const faceYaw = p.yaw - Math.PI * 0.5;
            const sPost = makeMesh(`chevron_post_${idx + 1}`, signPostGeo, matMetal);
            sPost.position.set(p.x, L.baseH + L.wallH + 0.22, p.z);
            sPost.rotation.y = faceYaw;
            animGroup.add(sPost);

            const board = markNamedPart(makeMesh(`chevron_sign_board_${idx + 1}`, boardGeo, matMetal));
            board.position.set(p.x, boardY, p.z);
            board.rotation.y = faceYaw;
            animGroup.add(board);

            mountSurfaceDecal(`chevron_sign_decal_${idx + 1}`, board, matChevron, [1.06, 0.50], {
                face: '+z', surfaceOffset: 0.0045
            });
        }
        boardGeo.dispose();
        signPostGeo.dispose();
    }

    if (hasGantryLights) {
        const mastOffset = L.halfTrackW + L.kerbW + L.gravelW + 0.26;
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.26, 0.36, 0.020, 1, smooth));
        const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.16, 0.28, 0.024, 1, smooth));
        const lensGeo = makeRoundedBox(0.58, 0.04, 0.18, 0.008, 1, 2.6);

        for (const [idx, u] of [0.20, 0.80].entries()) {
            const pBase = evalArc(u, mastOffset);
            const pTip = evalArc(u, mastOffset - 0.88);
            const plinth = makeMesh(`floodlight_plinth_${idx + 1}`, plinthGeo, matConcrete);
            plinth.position.set(pBase.x, L.baseH + 0.11, pBase.z);
            plinth.rotation.y = pBase.yaw;
            animGroup.add(plinth);

            const poleTop = [pBase.x, L.baseH + L.mastH, pBase.z];
            makeStrutBetween(`floodlight_mast_${idx + 1}`, [pBase.x, L.baseH + 0.18, pBase.z], poleTop, [0.065, 0.048], matMetal, {
                embedA: 0.04, embedB: 0.03, radialSeg: 8, parent: animGroup
            });

            const armEnd = [pTip.x, L.baseH + L.mastH + 0.24, pTip.z];
            makeStrutBetween(`floodlight_arm_${idx + 1}`, [pBase.x, L.baseH + L.mastH - 0.04, pBase.z], armEnd, [0.045, 0.036], matMetal, {
                embedA: 0.03, embedB: 0.03, radialSeg: 8, parent: animGroup
            });

            const head = markNamedPart(makeMesh(`floodlight_head_${idx + 1}`, headGeo, matMetal));
            head.position.set(armEnd[0], armEnd[1] - 0.04, armEnd[2]);
            head.rotation.y = pBase.yaw;
            head.rotation.z = -0.22;
            animGroup.add(head);

            const lens = makeMesh(`floodlight_lens_${idx + 1}`, lensGeo, matGlow, false);
            lens.position.set(armEnd[0], armEnd[1] - 0.11, armEnd[2]);
            lens.rotation.y = pBase.yaw;
            lens.rotation.z = -0.22;
            animGroup.add(lens);
        }
        plinthGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();

        const marshalPos = [3.18, L.baseH, -3.18];
        const mPlinth = markNamedPart(makeMesh('marshal_post_box', makeRoundedBox(0.56, 0.84, 0.44, 0.028, 1, smooth), matConcrete));
        mPlinth.position.set(marshalPos[0], L.baseH + 0.40, marshalPos[2]);
        mPlinth.rotation.y = Math.PI * 0.25;
        animGroup.add(mPlinth);

        const mBeacon = makeMesh('marshal_signal_lamp', makeRoundedBox(0.32, 0.18, 0.14, 0.018, 1, smooth), matGlow, false);
        mBeacon.position.set(marshalPos[0], L.baseH + 0.89, marshalPos[2]);
        mBeacon.rotation.y = Math.PI * 0.25;
        animGroup.add(mBeacon);
    }

    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [L.halfSnap, L.deckH, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port'] });

    addAutoCollider(baseTurf, { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (outerWallMesh) {
        addAutoCollider(outerWallMesh, { name: 'col_outer_barrier', type: 'box', parentNode: animGroup, layer: 'architecture' });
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