// Asset: racing_curved_track | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | Grid: 8.0m x 8.0m locked
// 90-degree motorsport corner (-Z entry to +X exit) with kerbs, gravel trap, tire barriers, chevrons & floodlight mast.

export const meta = {
    id: 'racing_curved_track',
    name: 'Racing Curved Track',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'curve_90deg', 'tiling_surface'],
    sceneTags: ['racing', 'track', 'curve', 'motorsport', 'apex', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_gp', options: ['apex_gp', 'street_circuit', 'cyber_drift'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.10, max: 0.24, step: 0.02 },
        kerbCount: { type: 'number', group: 'structure', default: 10, min: 6, max: 14, step: 2 },
        hasTireBarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Grand Prix Apex', values: { colorway: 'apex_gp', accentColor: '', curbHeight: 0.16, kerbCount: 10, hasTireBarrier: true, nightMode: false } },
        compact_min: { label: 'Open Practice Bend', values: { colorway: 'apex_gp', accentColor: '', curbHeight: 0.10, kerbCount: 6, hasTireBarrier: false, nightMode: false } },
        grand_max: { label: 'Pro Endurance Chicane', values: { colorway: 'street_circuit', accentColor: '', curbHeight: 0.24, kerbCount: 14, hasTireBarrier: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Drift', values: { colorway: 'cyber_drift', accentColor: '#00E5FF', curbHeight: 0.18, kerbCount: 10, hasTireBarrier: true, nightMode: true } },
        alt_silhouette: { label: 'Street Hairpin Bare', values: { colorway: 'street_circuit', accentColor: '#FF9E2C', curbHeight: 0.20, kerbCount: 8, hasTireBarrier: false, nightMode: false } }
    },
    relatedAssets: ['racing_straight_track', 'racing_start_gantry', 'racing_gt_supercar', 'racing_pit_garage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_gp', 'street_circuit', 'cyber_drift'], 'apex_gp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.10, 0.24, 0.16);
    const kerbCount = clampInt(options.kerbCount, 6, 14, 10);
    const hasTireBarrier = options.hasTireBarrier !== undefined ? Boolean(options.hasTireBarrier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, kerbCount, hasTireBarrier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_gp: {
            base: '#4C545E', road: '#2B3038', turf: '#4E9A42', gravel: '#C9B38C',
            kerbA: '#D63838', kerbB: '#F2F4F7', stripe: '#F4F6FA', wall: '#8F98A3',
            tire: '#22262C', metal: '#B8C4D0', glow: '#FF9E2C', chevronBg: '#F2C94C'
        },
        street_circuit: {
            base: '#545B64', road: '#30363F', turf: '#5E6B58', gravel: '#9DA3AA',
            kerbA: '#E07A28', kerbB: '#EDEFF2', stripe: '#F5D042', wall: '#7C848F',
            tire: '#242830', metal: '#A8B5C4', glow: '#FF9E2C', chevronBg: '#F5D042'
        },
        cyber_drift: {
            base: '#202632', road: '#191E28', turf: '#1E4652', gravel: '#2D3647',
            kerbA: '#FF3B6B', kerbB: '#00E5FF', stripe: '#00E5FF', wall: '#384252',
            tire: '#1B1F27', metal: '#6E7D91', glow: '#00E5FF', chevronBg: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_gp;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = roleProfile.smoothness || 2.45;
    const wPreset = roleProfile.weatheringPreset || 'subtle';

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        baseH: 0.14,
        apronTopY: 0.172,
        deckH: 0.22,
        asphaltThick: 0.095,
        roadW: 4.6,
        halfRoadW: 2.3,
        rCenter: 4.0,
        rInner: 1.70,
        rOuter: 6.30,
        rInKerb: 1.48,
        rOutKerb: 6.52,
        rGravel: 7.05,
        rWall: 7.45,
        rTire: 7.04,
        rChevron: 7.72,
        curbH: curbHeight,
        wallH: 0.48 + curbHeight * 1.15,
        kerbCount,
        hasTireBarrier
    });

    const matBase = makeMat('mat_track_base', 'stone_mineral', {
        color: pal.base, roughness: 0.90, metalness: 0.02, weathering: wPreset
    });
    const matRoad = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.88, metalness: 0.02, weathering: wPreset
    });
    const matTurf = makeMat('mat_track_turf', 'cloth_accent', {
        color: pal.turf, roughness: 0.90, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
    });
    const matGravel = makeMat('mat_track_gravel', 'stone_mineral', {
        color: pal.gravel, roughness: 0.92, metalness: 0.01, weathering: wPreset
    });
    const matKerbA = makeMat('mat_kerb_accent', 'primary_surface', {
        color: pal.kerbA, roughness: 0.56, metalness: 0.04
    });
    const matKerbB = makeMat('mat_kerb_white', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.54, metalness: 0.04
    });
    const matStripe = makeMat('mat_track_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.58, metalness: 0.03
    });
    const matWall = makeMat('mat_barrier_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.84, metalness: 0.05, weathering: wPreset
    });
    const matTire = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.tire, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_track_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_track_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalChevron = makeCanvasDecal('mat_decal_chevron', (ctx, w, h) => {
        ctx.fillStyle = pal.chevronBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#181C22';
        for (let i = -1; i < 4; i++) {
            const x0 = i * (w * 0.34);
            ctx.beginPath();
            ctx.moveTo(x0, 0);
            ctx.lineTo(x0 + w * 0.17, 0);
            ctx.lineTo(x0 + w * 0.31, h * 0.5);
            ctx.lineTo(x0 + w * 0.17, h);
            ctx.lineTo(x0, h);
            ctx.lineTo(x0 + w * 0.14, h * 0.5);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#111418';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08, transparent: false });

    const decalSector = makeCanvasDecal('mat_decal_sector', (ctx, w, h) => {
        ctx.fillStyle = '#1A2028';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.kerbA;
        ctx.fillRect(0, 0, w, 58);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 1', w * 0.5, 30, w - 24);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 92px sans-serif';
        ctx.fillText('T-01', w * 0.5, 146, w - 24);
        ctx.fillStyle = '#DCE4EE';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('APEX 90°', w * 0.5, 222, w - 24);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_gp;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_base) matByName.mat_track_base.color.set(p.base);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.road);
        if (matByName.mat_track_turf) matByName.mat_track_turf.color.set(p.turf);
        if (matByName.mat_track_gravel) matByName.mat_track_gravel.color.set(p.gravel);
        if (matByName.mat_kerb_accent) matByName.mat_kerb_accent.color.set(p.kerbA);
        if (matByName.mat_kerb_white) matByName.mat_kerb_white.color.set(p.kerbB);
        if (matByName.mat_track_stripe) matByName.mat_track_stripe.color.set(p.stripe);
        if (matByName.mat_barrier_wall) matByName.mat_barrier_wall.color.set(p.wall);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.tire);
        if (matByName.mat_track_metal) matByName.mat_track_metal.color.set(p.metal);
        if (matByName.mat_track_glow) {
            matByName.mat_track_glow.color.set(g);
            setDayEmissive(matByName.mat_track_glow, g, 0.24);
            setNightEmissive(matByName.mat_track_glow, g, 1.55);
        }
    });

    const evalArcXZ = (radius, t) => {
        const phi = Math.PI - t * (Math.PI * 0.5);
        return [L.halfSnap + radius * Math.cos(phi), -L.halfSnap + radius * Math.sin(phi), phi];
    };
    const makeArcPath = (radius, yVal, steps = 16, tStart = 0, tEnd = 1) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const t = tStart + (tEnd - tStart) * (i / steps);
            const [x, z] = evalArcXZ(radius, t);
            pts.push([x, yVal, z]);
        }
        return pts;
    };
    const makeRectProfile = (halfH, halfW, bevel = 0.008) => {
        const bH = Math.min(bevel, halfH * 0.35);
        const bW = Math.min(bevel, halfW * 0.35);
        return [
            [-halfH, -halfW],
            [halfH - bH, -halfW],
            [halfH, -halfW + bW],
            [halfH, halfW - bW],
            [halfH - bH, halfW],
            [-halfH, halfW]
        ];
    };

    // 1. Primary Massing: 8.0m x 8.0m Grid-Locked Sub-Base Slab (flush on X & Z seams)
    const baseSlab = markNamedPart(makeMesh(
        'track_base_slab',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] }),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    // 2. Curved Asphalt Track Deck (90° sweep from -Z entry to +X exit)
    const asphaltCenterY = L.deckH - L.asphaltThick * 0.5;
    const asphaltProfile = makeRectProfile(L.asphaltThick * 0.5, L.halfRoadW, 0.012);
    const asphaltGeo = makeLoftSurface(
        makeArcPath(L.rCenter, asphaltCenterY, 18, 0, 1),
        [{ t: 0, profile: asphaltProfile }, { t: 1, profile: asphaltProfile }],
        { tubularSeg: 20, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const asphaltMesh = markNamedPart(makeMesh('track_asphalt_curve', asphaltGeo, matRoad));
    animGroup.add(asphaltMesh);

    // 3. Inner Turf Apron & Outer Gravel Runoff Bed (Stepped Relief)
    const apronThick = 0.042;
    const apronCenterY = L.apronTopY - apronThick * 0.5;
    const turfProf = makeRectProfile(apronThick * 0.5, 0.62, 0.008);
    const turfGeo = makeLoftSurface(
        makeArcPath(0.70, apronCenterY, 12, 0.01, 0.99),
        [{ t: 0, profile: turfProf }, { t: 1, profile: turfProf }],
        { tubularSeg: 14, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    animGroup.add(markNamedPart(makeMesh('track_inner_turf', turfGeo, matTurf)));

    const gravelProf = makeRectProfile(apronThick * 0.5, 0.52, 0.010);
    const gravelGeo = makeLoftSurface(
        makeArcPath(L.rGravel, apronCenterY, 16, 0.01, 0.99),
        [{ t: 0, profile: gravelProf }, { t: 1, profile: gravelProf }],
        { tubularSeg: 16, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    animGroup.add(markNamedPart(makeMesh('track_outer_gravel', gravelGeo, matGravel)));

    // 4. Raised Solid Track Boundary Lines & Dashed Centerline (>= 0.016m, no polygonOffset)
    const lineThick = 0.018;
    const lineCenterY = L.deckH + lineThick * 0.5 - 0.002;
    const edgeLineProf = makeRectProfile(lineThick * 0.5, 0.06, 0.003);
    for (const [tag, rLine] of [['inner', L.rInner + 0.16], ['outer', L.rOuter - 0.16]]) {
        const lineGeo = makeLoftSurface(
            makeArcPath(rLine, lineCenterY, 16, 0.005, 0.995),
            [{ t: 0, profile: edgeLineProf }, { t: 1, profile: edgeLineProf }],
            { tubularSeg: 18, normalHint: [0, 1, 0], smoothCapNormals: false }
        );
        animGroup.add(makeMesh(`track_edge_line_${tag}`, lineGeo, matStripe));
    }

    const dashCount = 5;
    const dashGeo = makeRoundedBox(0.14, 0.016, 0.68, 0.004, 1, 2.6);
    for (let i = 0; i < dashCount; i++) {
        const t = (i + 0.5) / dashCount;
        const [dx, dz, phi] = evalArcXZ(L.rCenter, t);
        const dash = makeMesh(`track_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(dx, L.deckH + 0.008, dz);
        dash.rotation.y = Math.PI - phi;
        animGroup.add(dash);
    }
    dashGeo.dispose();

    // 5. Alternating Red/White Chamfered Inner & Outer Apex Kerbs
    const kerbBaseY = L.baseH - 0.015;
    const kerbTotalH = (L.deckH + L.curbH) - kerbBaseY;
    const inArcStep = (Math.PI * 0.5 * L.rInKerb) / L.kerbCount;
    const outArcStep = (Math.PI * 0.5 * L.rOutKerb) / L.kerbCount;
    const inKerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, kerbTotalH, inArcStep * 0.92, 0.022, 1, smooth));
    const outKerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40, kerbTotalH, outArcStep * 0.93, 0.024, 1, smooth));

    for (let i = 0; i < L.kerbCount; i++) {
        const t = (i + 0.5) / L.kerbCount;
        const kMat = i % 2 === 0 ? matKerbA : matKerbB;

        const [ix, iz, iphi] = evalArcXZ(L.rInKerb, t);
        const inKerb = makeMesh(`kerb_inner_${i + 1}`, inKerbGeo, kMat);
        inKerb.position.set(ix, kerbBaseY + kerbTotalH * 0.5, iz);
        inKerb.rotation.y = Math.PI - iphi;
        animGroup.add(inKerb);

        const [ox, oz, ophi] = evalArcXZ(L.rOutKerb, t);
        const outKerb = makeMesh(`kerb_outer_${i + 1}`, outKerbGeo, kMat);
        outKerb.position.set(ox, kerbBaseY + kerbTotalH * 0.5, oz);
        outKerb.rotation.y = Math.PI - ophi;
        animGroup.add(outKerb);
    }
    inKerbGeo.dispose();
    outKerbGeo.dispose();

    // 6. Recessed Trackside Storm Drain & Inner Apex Marshal Bollard + LED Reflectors
    const drainMesh = markNamedPart(makeMesh(
        'track_apex_drain',
        makeRecessedPanel(0.42, 0.06, 0.54, 0.045, 0.04, 0.006, { upAxis: '+y' }),
        matMetal
    ));
    drainMesh.position.set(3.15, L.apronTopY - 0.022, -3.15);
    drainMesh.rotation.y = Math.PI * 0.25;
    animGroup.add(drainMesh);

    const bollardBase = makeMesh('apex_bollard_base', makeRoundedBox(0.28, 0.10, 0.28, 0.016, 1, smooth), matWall);
    bollardBase.position.set(3.52, L.apronTopY + 0.03, -3.52);
    animGroup.add(bollardBase);

    const bollardPost = markNamedPart(makeMesh('apex_bollard_post', new THREE.CylinderGeometry(0.065, 0.075, 0.68, 8), matKerbA));
    bollardPost.position.set(3.52, L.apronTopY + 0.40, -3.52);
    animGroup.add(bollardPost);

    const bollardCap = makeMesh('apex_bollard_beacon', new THREE.CylinderGeometry(0.068, 0.068, 0.12, 8), matGlow, false);
    bollardCap.position.set(3.52, L.apronTopY + 0.76, -3.52);
    animGroup.add(bollardCap);

    const podGeo = makeRoundedBox(0.11, 0.036, 0.14, 0.008, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const t = 0.12 + i * 0.152;
        const [rx, rz, rphi] = evalArcXZ(L.rOuter - 0.05, t);
        const pod = makeMesh(`track_apex_led_${i + 1}`, podGeo, matGlow, false);
        pod.position.set(rx, L.deckH + 0.016, rz);
        pod.rotation.y = Math.PI - rphi;
        animGroup.add(pod);
    }
    podGeo.dispose();

    // 7. Outer Corner Floodlight & Sector Timing Mast (Always Present, Strong Silhouette + Night Focal)
    const mastX = -3.18;
    const mastZ = 3.18;
    const mastPlinth = markNamedPart(makeMesh('mast_concrete_plinth', makeRoundedBox(0.68, 0.34, 0.68, 0.028, 1, smooth), matWall));
    mastPlinth.position.set(mastX, L.baseH + 0.14, mastZ);
    mastPlinth.rotation.y = Math.PI * 0.25;
    animGroup.add(mastPlinth);

    const mastPole = markNamedPart(makeMesh('mast_steel_pole', new THREE.CylinderGeometry(0.065, 0.105, 3.25, 8), matMetal));
    mastPole.position.set(mastX, L.baseH + 1.88, mastZ);
    animGroup.add(mastPole);

    const mastArm = makeMesh('mast_light_crossarm', bakeConvexEdgeHighlight(makeRoundedBox(1.18, 0.10, 0.12, 0.016, 1, smooth)), matMetal);
    mastArm.position.set(mastX + 0.14, L.baseH + 3.44, mastZ - 0.14);
    mastArm.rotation.y = Math.PI * 0.25;
    animGroup.add(mastArm);

    const lampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.18, 0.22, 0.018, 1, smooth));
    const lampLensGeo = makeRoundedBox(0.30, 0.12, 0.04, 0.008, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const lx = mastX + 0.22 + sgn * 0.28;
        const lz = mastZ - 0.22 + sgn * 0.28;
        const lamp = makeMesh(`mast_lamp_head_${sgn > 0 ? 'l' : 'r'}`, lampBodyGeo, matMetal);
        lamp.position.set(lx, L.baseH + 3.36, lz);
        lamp.rotation.set(0.38, Math.PI * 0.25, 0);
        animGroup.add(lamp);

        const lens = makeMesh(`mast_lamp_lens_${sgn > 0 ? 'l' : 'r'}`, lampLensGeo, matGlow, false);
        lens.position.set(lx + 0.07, L.baseH + 3.31, lz - 0.07);
        lens.rotation.set(0.38, Math.PI * 0.25, 0);
        animGroup.add(lens);
    }
    lampBodyGeo.dispose();
    lampLensGeo.dispose();

    const sectorBoard = markNamedPart(makeMesh('mast_sector_board', bakeConvexEdgeHighlight(makeRoundedBox(0.86, 0.86, 0.08, 0.016, 1, smooth)), matMetal));
    sectorBoard.position.set(mastX + 0.16, L.baseH + 1.56, mastZ - 0.16);
    sectorBoard.rotation.y = Math.PI * 0.75;
    animGroup.add(sectorBoard);
    mountSurfaceDecal('decal_sector_face', sectorBoard, decalSector, [0.76, 0.76], { face: '+z', surfaceOffset: 0.0045 });

    // 8. Optional Outer Safety Barrier Wall, Low-Poly Tire Stacks & Directional Chevron Boards
    if (L.hasTireBarrier) {
        const wallBaseY = L.baseH - 0.015;
        const wallCenterY = wallBaseY + L.wallH * 0.5;
        const wallProf = makeRectProfile(L.wallH * 0.5, 0.10, 0.016);
        const wallGeo = makeLoftSurface(
            makeArcPath(L.rWall, wallCenterY, 16, 0.03, 0.97),
            [{ t: 0, profile: wallProf }, { t: 1, profile: wallProf }],
            { tubularSeg: 18, normalHint: [0, 1, 0], smoothCapNormals: false }
        );
        const barrierWall = markNamedPart(makeMesh('track_outer_barrier_wall', wallGeo, matWall));
        animGroup.add(barrierWall);

        const railProf = makeRectProfile(0.065, 0.045, 0.010);
        const railGeo = makeLoftSurface(
            makeArcPath(L.rWall - 0.11, wallBaseY + L.wallH * 0.76, 16, 0.03, 0.97),
            [{ t: 0, profile: railProf }, { t: 1, profile: railProf }],
            { tubularSeg: 18, normalHint: [0, 1, 0], smoothCapNormals: false }
        );
        animGroup.add(markNamedPart(makeMesh('track_armco_rail', railGeo, matMetal)));

        const tireGeo = new THREE.TorusGeometry(0.22, 0.095, 7, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const stackCount = 5;
        for (let s = 0; s < stackCount; s++) {
            const t = 0.16 + (s / (stackCount - 1)) * 0.68;
            const [tx, tz] = evalArcXZ(L.rTire, t);
            for (let tier = 0; tier < 3; tier++) {
                const tMat = tier === 2 ? (s % 2 === 0 ? matKerbA : matKerbB) : matTire;
                const tire = makeMesh(`tire_stack_${s + 1}_tier_${tier + 1}`, tireGeo, tMat);
                tire.position.set(tx, L.apronTopY + 0.08 + tier * 0.185, tz);
                animGroup.add(tire);
            }
        }
        tireGeo.dispose();

        const signPostGeo = new THREE.CylinderGeometry(0.036, 0.042, 1.18, 6);
        const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.04, 0.52, 0.06, 0.012, 1, smooth));
        for (let c = 0; c < 3; c++) {
            const t = 0.25 + c * 0.25;
            const [cx, cz, cphi] = evalArcXZ(L.rChevron, t);
            const rotY = Math.PI * 0.5 - cphi;
            const tanX = Math.sin(cphi);
            const tanZ = -Math.cos(cphi);

            for (const sgn of [-1, 1]) {
                const pMesh = makeMesh(`chevron_post_${c + 1}_${sgn > 0 ? 'l' : 'r'}`, signPostGeo, matMetal);
                pMesh.position.set(cx + tanX * sgn * 0.34, L.baseH + 0.56, cz + tanZ * sgn * 0.34);
                animGroup.add(pMesh);
            }

            const board = markNamedPart(makeMesh(`chevron_board_${c + 1}`, signBoardGeo, matMetal));
            board.position.set(cx, L.baseH + 1.06, cz);
            board.rotation.y = rotY;
            animGroup.add(board);
            mountSurfaceDecal(`decal_chevron_${c + 1}`, board, decalChevron, [0.96, 0.44], { face: '+z', surfaceOffset: 0.0045 });
        }
        signPostGeo.dispose();
        signBoardGeo.dispose();
    }

    // 9. Boundary Sockets (Exact 8.0m Grid Seams & Curve Tangents) + Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [L.halfSnap, L.deckH, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port'] });
    addAutoCollider(baseSlab, { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mastPole, { name: 'col_floodlight_mast', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}