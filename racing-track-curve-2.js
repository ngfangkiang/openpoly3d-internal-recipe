// Asset: racing_track_curve | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// 8.0m x 8.0m modular 90-degree motorsport apex curve with chamfered kerbs, gravel trap, tire barrier, and corner chevron gantry.
// Grid-locked static_diorama with exact -Z entry_port and +X exit_port tangents.

export const meta = {
    id: 'racing_track_curve',
    name: 'Racing Track 90° Apex Curve',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface'],
    sceneTags: ['racing', 'track', 'curve', 'motorsport', 'apex', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'grand_prix', options: ['grand_prix', 'night_street', 'desert_rally'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.10, min: 0.06, max: 0.14, step: 0.02 },
        dashCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasTireBarrier: { type: 'boolean', group: 'structure', default: true },
        hasGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Grand Prix Apex', values: { colorway: 'grand_prix', accentColor: '', curbHeight: 0.10, dashCount: 4, hasTireBarrier: true, hasGantry: true, nightMode: false } },
        compact_min: { label: 'Open Track Bend', values: { colorway: 'grand_prix', accentColor: '', curbHeight: 0.06, dashCount: 3, hasTireBarrier: false, hasGantry: false, nightMode: false } },
        grand_max: { label: 'Championship Apex', values: { colorway: 'grand_prix', accentColor: '', curbHeight: 0.14, dashCount: 6, hasTireBarrier: true, hasGantry: true, nightMode: false } },
        night_or_state: { label: 'Night Street Circuit', values: { colorway: 'night_street', accentColor: '#00E5FF', curbHeight: 0.10, dashCount: 5, hasTireBarrier: true, hasGantry: true, nightMode: true } },
        alt_silhouette: { label: 'Desert Rally Sweep', values: { colorway: 'desert_rally', accentColor: '#FF9E2C', curbHeight: 0.12, dashCount: 4, hasTireBarrier: true, hasGantry: false, nightMode: false } }
    },
    relatedAssets: ['racing_track_straight', 'racing_start_gantry', 'racing_pit_lane_garage', 'racing_gt_coupe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLoftSurface,
        makeRecessedPanel, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grand_prix', 'night_street', 'desert_rally'], 'grand_prix');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.06, 0.14, 0.10);
    const dashCount = clampInt(options.dashCount, 3, 6, 4);
    const hasTireBarrier = options.hasTireBarrier !== undefined ? Boolean(options.hasTireBarrier) : true;
    const hasGantry = options.hasGantry !== undefined ? Boolean(options.hasGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, dashCount, hasTireBarrier, hasGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        grand_prix: {
            turf: '#4C9A42', gravel: '#C5B89E', asphalt: '#2B3038', concrete: '#8B929E',
            kerbA: '#D6323B', kerbB: '#F5F2EA', stripe: '#F7F5EE', rubber: '#22262C',
            metal: '#B8C4D0', signBg: '#1E242E', glow: '#FF9E2C'
        },
        night_street: {
            turf: '#232934', gravel: '#444B57', asphalt: '#1E222B', concrete: '#555E6C',
            kerbA: '#00C8E8', kerbB: '#DCE6F2', stripe: '#E8F2FF', rubber: '#181B20',
            metal: '#8A98AA', signBg: '#121824', glow: '#00E5FF'
        },
        desert_rally: {
            turf: '#CFA76E', gravel: '#B78852', asphalt: '#3A3633', concrete: '#9E8F7B',
            kerbA: '#E06824', kerbB: '#F4E9D6', stripe: '#F5DFB0', rubber: '#262320',
            metal: '#A89E92', signBg: '#2C241E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.grand_prix;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        baseH: 0.14,
        deckY: 0.22,
        asphaltH: 0.10,
        curbH: curbHeight,
        rCenter: 4.0,
        trackW: 4.6,
        rInner: 1.70,
        rOuter: 6.30,
        kerbW: 0.44,
        rKerbIn: 1.48,
        rKerbOut: 6.52,
        rGravel: 7.05,
        gravelW: 0.84,
        rTireLine: 7.02,
        rGuard: 7.42,
        rBollard: 1.02
    });

    const matTurf = makeMat('mat_track_turf', 'stone_mineral', { color: pal.turf, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone' });
    const matGravel = makeMat('mat_track_gravel', 'stone_mineral', { color: pal.gravel, roughness: 0.92, metalness: 0.02, microTexture: true, microKind: 'stone' });
    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', { color: pal.asphalt, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: roleProfile.primaryMicroKind || 'stone' });
    const matConcrete = makeMat('mat_track_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.84, metalness: 0.04 });
    const matKerbA = makeMat('mat_kerb_primary', 'primary_surface', { color: pal.kerbA, roughness: 0.56, metalness: 0.04 });
    const matKerbB = makeMat('mat_kerb_white', 'secondary_trim', { color: pal.kerbB, roughness: 0.58, metalness: 0.04 });
    const matStripe = makeMat('mat_track_stripe', 'primary_surface', { color: pal.stripe, roughness: 0.54, metalness: 0.02 });
    const matRubber = makeMat('mat_tire_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.76, metalness: 0.04, microTexture: true, microKind: 'rubber' });
    const matMetal = makeMat('mat_track_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matSignBody = makeMat('mat_sign_housing', 'secondary_trim', { color: pal.signBg, roughness: 0.44, metalness: 0.24 });
    const matGlow = makeMat('mat_track_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matChevronFront = makeCanvasDecal('mat_chevron_front', (ctx, w, h) => {
        ctx.fillStyle = '#181D26';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F7F5EE';
        for (let i = 0; i < 4; i++) {
            const ox = 42 + i * 114;
            ctx.beginPath();
            ctx.moveTo(ox + 64, 24);
            ctx.lineTo(ox + 106, 24);
            ctx.lineTo(ox + 48, h * 0.5);
            ctx.lineTo(ox + 106, h - 24);
            ctx.lineTo(ox + 64, h - 24);
            ctx.lineTo(ox + 6, h * 0.5);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#D6323B';
        ctx.fillRect(0, 0, w, 14);
        ctx.fillRect(0, h - 14, w, 14);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('APEX 90°', w * 0.5, h - 24, w - 40);
    }, { width: 512, height: 256, transparent: false, roughness: 0.36, metalness: 0.08 });

    const matChevronBack = makeCanvasDecal('mat_chevron_back', (ctx, w, h) => {
        ctx.fillStyle = '#202631';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E7A8A';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#D6323B';
        ctx.fillRect(28, 32, w - 56, 36);
        ctx.fillStyle = '#F7F5EE';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SECTOR 01 // MARSHAL POST', w * 0.5, 59, w - 80);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('T1 APEX', w * 0.5, 152, w - 80);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('OPENPOLY3D CIRCUIT', w * 0.5, 208, w - 80);
    }, { width: 512, height: 256, transparent: false, roughness: 0.42, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grand_prix;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_turf) matByName.mat_track_turf.color.set(p.turf);
        if (matByName.mat_track_gravel) matByName.mat_track_gravel.color.set(p.gravel);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_concrete) matByName.mat_track_concrete.color.set(p.concrete);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_white) matByName.mat_kerb_white.color.set(p.kerbB);
        if (matByName.mat_track_stripe) matByName.mat_track_stripe.color.set(p.stripe);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
        if (matByName.mat_track_metal) matByName.mat_track_metal.color.set(p.metal);
        if (matByName.mat_sign_housing) matByName.mat_sign_housing.color.set(p.signBg);
        if (matByName.mat_track_glow) {
            matByName.mat_track_glow.color.set(g);
            setDayEmissive(matByName.mat_track_glow, g, 0.25);
            setNightEmissive(matByName.mat_track_glow, g, 1.50);
        }
    });

    const arcPos = (radius, tFrac, yVal) => {
        const ang = tFrac * Math.PI * 0.5;
        return [L.halfSnap - radius * Math.cos(ang), yVal, -L.halfSnap + radius * Math.sin(ang)];
    };

    const makeArcPath = (radius, yVal, steps, tStart = 0, tEnd = 1) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const f = tStart + (tEnd - tStart) * (i / steps);
            pts.push(arcPos(radius, f, yVal));
        }
        return pts;
    };

    const makeChamferRect = (h, w, ch) => {
        const hh = h * 0.5;
        const hw = w * 0.5;
        const c = Math.min(ch, hh * 0.4, hw * 0.4);
        return [
            [hh, -hw + c], [hh, hw - c],
            [hh - c, hw], [-hh + c, hw],
            [-hh, hw - c], [-hh, -hw + c],
            [-hh + c, -hw], [hh - c, -hw]
        ];
    };

    // 1. Primary 8.0m x 8.0m turf ground slab (flush modular edges on X and Z)
    const turfBase = markNamedPart(makeMesh(
        'track_turf_base',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.015, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matTurf
    ));
    turfBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(turfBase);

    // 2. Swept outer gravel runoff bed
    const arcSegs = lodSeg(18, 12);
    const gravelProf = makeChamferRect(0.06, L.gravelW, 0.015);
    const gravelGeo = makeLoftSurface(
        makeArcPath(L.rGravel, L.baseH + 0.012, arcSegs, 0.01, 0.99),
        [{ t: 0, profile: gravelProf, scaleX: 1, scaleY: 1 }, { t: 1, profile: gravelProf, scaleX: 1, scaleY: 1 }],
        { tubularSeg: arcSegs, radialSeg: gravelProf.length, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const gravelBed = markNamedPart(makeMesh('track_gravel_trap', gravelGeo, matGravel));
    animGroup.add(gravelBed);

    // 3. Swept 90-degree racing asphalt deck (exact flush seams at z = -4.0 and x = +4.0)
    const asphaltProf = makeChamferRect(L.asphaltH, L.trackW, 0.012);
    const asphaltGeo = makeLoftSurface(
        makeArcPath(L.rCenter, L.deckY - L.asphaltH * 0.5, arcSegs, 0, 1),
        [{ t: 0, profile: asphaltProf, scaleX: 1, scaleY: 1 }, { t: 1, profile: asphaltProf, scaleX: 1, scaleY: 1 }],
        { tubularSeg: arcSegs, radialSeg: asphaltProf.length, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const asphaltDeck = markNamedPart(makeMesh('track_asphalt_deck', asphaltGeo, matAsphalt));
    animGroup.add(asphaltDeck);

    // 4. Raised solid track-limit edge lines (>= 0.012m, no polygonOffset)
    const edgeProf = makeChamferRect(0.016, 0.12, 0.003);
    for (const [tag, rLine] of [['inner', L.rInner + 0.18], ['outer', L.rOuter - 0.18]]) {
        const lineGeo = makeLoftSurface(
            makeArcPath(rLine, L.deckY + 0.008, arcSegs, 0.005, 0.995),
            [{ t: 0, profile: edgeProf, scaleX: 1, scaleY: 1 }, { t: 1, profile: edgeProf, scaleX: 1, scaleY: 1 }],
            { tubularSeg: arcSegs, radialSeg: edgeProf.length, normalHint: [0, 1, 0], smoothCapNormals: false }
        );
        const lineMesh = markNamedPart(makeMesh(`track_edge_line_${tag}`, lineGeo, matStripe));
        animGroup.add(lineMesh);
    }

    // 5. Segmented racing centerline dashes (controlled by dashCount)
    const arcLen = L.rCenter * Math.PI * 0.5;
    const dashLen = (arcLen / dashCount) * 0.52;
    const dashGeo = makeRoundedBox(0.14, 0.016, dashLen, 0.004, 1, 2.6);
    for (let i = 0; i < dashCount; i++) {
        const f = (i + 0.5) / dashCount;
        const ang = f * Math.PI * 0.5;
        const [dx, dy, dz] = arcPos(L.rCenter, f, L.deckY + 0.008);
        const dash = makeMesh(`track_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(dx, dy, dz);
        dash.rotation.y = ang;
        animGroup.add(dash);
    }
    dashGeo.dispose();

    // 6. Alternating chamfered inner & outer apex kerbs (gapped cleanly to prevent coplanar Z-fighting)
    const innerKerbCount = 6;
    const innerSegLen = ((L.rKerbIn * Math.PI * 0.5) / innerKerbCount) - 0.025;
    const kerbTotalH = L.deckY - L.baseH + L.curbH + 0.02;
    const kerbCenterY = L.baseH - 0.02 + kerbTotalH * 0.5;
    const innerKerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW, kerbTotalH, innerSegLen, 0.018, 1, 2.4));
    for (let i = 0; i < innerKerbCount; i++) {
        const f = (i + 0.5) / innerKerbCount;
        const ang = f * Math.PI * 0.5;
        const [kx, ky, kz] = arcPos(L.rKerbIn, f, kerbCenterY);
        const kMesh = makeMesh(`kerb_inner_${i + 1}`, innerKerbGeo, i % 2 === 0 ? matKerbA : matKerbB);
        kMesh.position.set(kx, ky, kz);
        kMesh.rotation.y = ang;
        animGroup.add(kMesh);
    }
    innerKerbGeo.dispose();

    const outerKerbCount = 10;
    const outerSegLen = ((L.rKerbOut * Math.PI * 0.5) / outerKerbCount) - 0.028;
    const outerKerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.kerbW, kerbTotalH, outerSegLen, 0.018, 1, 2.4));
    for (let i = 0; i < outerKerbCount; i++) {
        const f = (i + 0.5) / outerKerbCount;
        const ang = f * Math.PI * 0.5;
        const [kx, ky, kz] = arcPos(L.rKerbOut, f, kerbCenterY);
        const kMesh = makeMesh(`kerb_outer_${i + 1}`, outerKerbGeo, i % 2 === 0 ? matKerbA : matKerbB);
        kMesh.position.set(kx, ky, kz);
        kMesh.rotation.y = ang;
        animGroup.add(kMesh);
    }
    outerKerbGeo.dispose();

    // 7. Recessed cast-iron trackside storm drains & inner apex bollards
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.46, 0.036, 0.034, 0.005, { upAxis: '+y' });
    for (const [idx, f] of [0.22, 0.78].entries()) {
        const ang = f * Math.PI * 0.5;
        const [dx, dy, dz] = arcPos(L.rInner + 0.24, f, L.deckY - 0.018);
        const drain = markNamedPart(makeMesh(`track_storm_drain_${idx + 1}`, drainGeo, matMetal));
        drain.position.set(dx, dy, dz);
        drain.rotation.y = ang;
        animGroup.add(drain);
    }
    drainGeo.dispose();

    const bollardBaseGeo = makeRoundedBox(0.22, 0.05, 0.22, 0.010, 1, 2.5);
    const bollardPostGeo = new THREE.CylinderGeometry(0.055, 0.068, 0.48, lodSeg(10, 8));
    const bollardCapGeo = new THREE.CylinderGeometry(0.058, 0.058, 0.09, lodSeg(10, 8));
    for (const [idx, f] of [0.20, 0.50, 0.80].entries()) {
        const [bx, , bz] = arcPos(L.rBollard, f, 0);
        const bBase = makeMesh(`apex_bollard_base_${idx + 1}`, bollardBaseGeo, matConcrete);
        bBase.position.set(bx, L.baseH + 0.015, bz);
        animGroup.add(bBase);

        const bPost = makeMesh(`apex_bollard_post_${idx + 1}`, bollardPostGeo, matKerbA);
        bPost.position.set(bx, L.baseH + 0.25, bz);
        animGroup.add(bPost);

        const bBand = makeMesh(`apex_bollard_band_${idx + 1}`, bollardCapGeo, matKerbB);
        bBand.position.set(bx, L.baseH + 0.36, bz);
        animGroup.add(bBand);
    }
    bollardBaseGeo.dispose(); bollardPostGeo.dispose(); bollardCapGeo.dispose();

    // 8. Outer kerb LED cat's-eye reflectors (localized night accent)
    const reflectorGeo = makeRoundedBox(0.09, 0.026, 0.14, 0.006, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const f = 0.10 + i * 0.20;
        const ang = f * Math.PI * 0.5;
        const [rx, ry, rz] = arcPos(L.rOuter - 0.04, f, L.deckY + 0.013);
        const refMesh = makeMesh(`track_reflector_${i + 1}`, reflectorGeo, matGlow, false);
        refMesh.position.set(rx, ry, rz);
        refMesh.rotation.y = ang;
        animGroup.add(refMesh);
    }
    reflectorGeo.dispose();

    // 9. Optional outer Armco guardrail & lean low-poly tire-barrier stacks
    if (hasTireBarrier) {
        const railProf = makeChamferRect(0.24, 0.07, 0.014);
        const railGeo = bakeConvexEdgeHighlight(makeLoftSurface(
            makeArcPath(L.rGuard, L.baseH + 0.50, arcSegs, 0.03, 0.97),
            [{ t: 0, profile: railProf, scaleX: 1, scaleY: 1 }, { t: 1, profile: railProf, scaleX: 1, scaleY: 1 }],
            { tubularSeg: arcSegs, radialSeg: railProf.length, normalHint: [0, 1, 0], smoothCapNormals: false }
        ));
        const railMesh = markNamedPart(makeMesh('outer_guardrail_beam', railGeo, matMetal));
        animGroup.add(railMesh);

        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.72, 0.09, 0.012, 1, 2.5));
        for (let i = 0; i < 6; i++) {
            const f = 0.05 + i * 0.18;
            const ang = f * Math.PI * 0.5;
            const [px, , pz] = arcPos(L.rGuard + 0.05, f, 0);
            const post = makeMesh(`outer_guardrail_post_${i + 1}`, postGeo, matMetal);
            post.position.set(px, L.baseH + 0.32, pz);
            post.rotation.y = ang;
            animGroup.add(post);
        }
        postGeo.dispose();

        const tireGeo = new THREE.TorusGeometry(0.22, 0.095, 6, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const coreGeo = new THREE.CylinderGeometry(0.14, 0.15, 0.44, 8);
        for (let i = 0; i < 5; i++) {
            const f = 0.12 + i * 0.19;
            const [tx, , tz] = arcPos(L.rTireLine, f, 0);
            const core = makeMesh(`tire_stack_core_${i + 1}`, coreGeo, matConcrete);
            core.position.set(tx, L.baseH + 0.21, tz);
            animGroup.add(core);

            const tireBot = makeMesh(`tire_stack_bot_${i + 1}`, tireGeo, matRubber);
            tireBot.position.set(tx, L.baseH + 0.12, tz);
            animGroup.add(tireBot);

            const tireTop = makeMesh(`tire_stack_top_${i + 1}`, tireGeo, i % 2 === 0 ? matKerbA : matKerbB);
            tireTop.position.set(tx, L.baseH + 0.31, tz);
            animGroup.add(tireTop);
        }
        tireGeo.dispose(); coreGeo.dispose();
    }

    // 10. Optional outer apex chevron gantry + twin floodlights (high-detail front & back_34)
    let gantryGroup = null;
    if (hasGantry) {
        gantryGroup = markNamedPart(makeGroup('apex_chevron_gantry'));
        gantryGroup.position.set(-2.55, L.baseH, 2.55);
        gantryGroup.rotation.y = Math.PI * 0.75;
        animGroup.add(gantryGroup);

        const plinth = makeMesh('gantry_plinth', bakeConvexEdgeHighlight(makeRoundedBox(2.20, 0.22, 0.62, 0.020, 1, 2.5)), matConcrete);
        plinth.position.set(0, 0.09, 0);
        gantryGroup.add(plinth);

        const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 2.35, 0.11, 0.014, 1, 2.5));
        for (const [idx, sx] of [-0.88, 0.88].entries()) {
            const up = makeMesh(`gantry_upright_${idx + 1}`, uprightGeo, matMetal);
            up.position.set(sx, 1.32, 0);
            gantryGroup.add(up);
        }
        uprightGeo.dispose();

        makeStrutBetween('gantry_brace_a', [-0.88, 0.24, 0], [0.88, 1.12, 0], 0.032, matMetal, { embed: 0.02, radialSeg: 6, parent: gantryGroup });
        makeStrutBetween('gantry_brace_b', [0.88, 0.24, 0], [-0.88, 1.12, 0], 0.032, matMetal, { embed: 0.02, radialSeg: 6, parent: gantryGroup });

        const signBoard = markNamedPart(makeMesh('gantry_chevron_board', bakeConvexEdgeHighlight(makeRoundedBox(2.12, 0.96, 0.14, 0.018, 1, 2.5)), matSignBody));
        signBoard.position.set(0, 1.66, 0);
        gantryGroup.add(signBoard);

        mountSurfaceDecal('gantry_chevron_front_decal', signBoard, matChevronFront, [1.96, 0.84], { face: '+z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('gantry_chevron_back_decal', signBoard, matChevronBack, [1.96, 0.84], { face: '-z', surfaceOffset: 0.0045 });

        const lampArmGeo = makeRoundedBox(0.06, 0.06, 0.34, 0.008, 1, 2.5);
        const lampHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.14, 0.18, 0.016, 1, 2.5));
        const lampLensGeo = makeRoundedBox(0.28, 0.04, 0.12, 0.006, 1, 2.5);
        for (const [idx, sx] of [-0.62, 0.62].entries()) {
            const arm = makeMesh(`gantry_lamp_arm_${idx + 1}`, lampArmGeo, matMetal);
            arm.position.set(sx, 2.38, 0.14);
            gantryGroup.add(arm);

            const head = makeMesh(`gantry_lamp_head_${idx + 1}`, lampHeadGeo, matSignBody);
            head.position.set(sx, 2.40, 0.30);
            head.rotation.x = 0.28;
            gantryGroup.add(head);

            const lens = makeMesh(`gantry_lamp_lens_${idx + 1}`, lampLensGeo, matGlow, false);
            lens.position.set(sx, 2.33, 0.31);
            lens.rotation.x = 0.28;
            gantryGroup.add(lens);
        }
        lampArmGeo.dispose(); lampHeadGeo.dispose(); lampLensGeo.dispose();
    }

    // Sockets: exact -Z entry tangent and +X exit tangent on the 8.0m grid boundary
    addSocket('entry_port', animGroup, [0, L.deckY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [L.halfSnap, L.deckY, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port'] });

    // Analytical colliders (terrain deck + optional outer barrier OBB + optional gantry)
    addAutoCollider(turfBase, { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (hasTireBarrier) {
        addCollider({
            name: 'col_outer_barrier', type: 'box', parentNode: animGroup,
            center: [-1.15, 0.52, 1.15], halfExtents: [2.85, 0.42, 0.46],
            rot: [0, Math.PI * 0.25, 0], layer: 'architecture'
        });
    }
    if (gantryGroup) {
        addAutoCollider(gantryGroup, { name: 'col_apex_gantry', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}