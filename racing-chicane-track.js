// Asset: racing_chicane_track | Pack: racing_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'racing_chicane_track',
    name: 'Racing Chicane Track',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface', 'motorsport_chicane'],
    sceneTags: ['racing', 'chicane', 'track', 'motorsport', 'circuit', 'modular', 'asphalt'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'grand_prix', options: ['grand_prix', 'night_street', 'desert_circuit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        curbHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.20, step: 0.02 },
        kerbSegments: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasTireBarrier: { type: 'boolean', group: 'structure', default: true },
        hasGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Grand Prix Chicane', values: { colorway: 'grand_prix', accentColor: '', curbHeight: 0.14, kerbSegments: 5, hasTireBarrier: true, hasGantry: true, nightMode: false } },
        compact_min: { label: 'Open Practice Track', values: { colorway: 'grand_prix', accentColor: '', curbHeight: 0.10, kerbSegments: 3, hasTireBarrier: false, hasGantry: false, nightMode: false } },
        grand_max: { label: 'Championship Chicane', values: { colorway: 'desert_circuit', accentColor: '', curbHeight: 0.20, kerbSegments: 7, hasTireBarrier: true, hasGantry: true, nightMode: false } },
        night_or_state: { label: 'Night Street Circuit', values: { colorway: 'night_street', accentColor: '#00E5FF', curbHeight: 0.16, kerbSegments: 5, hasTireBarrier: true, hasGantry: true, nightMode: true } },
        alt_silhouette: { label: 'Open-Sky Desert Chicane', values: { colorway: 'desert_circuit', accentColor: '#FF9E2C', curbHeight: 0.14, kerbSegments: 5, hasTireBarrier: true, hasGantry: false, nightMode: false } }
    },
    relatedAssets: ['formula_race_car', 'racing_pit_lane_garage', 'racing_start_finish_straight', 'racing_hairpin_curve'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grand_prix', 'night_street', 'desert_circuit'], 'grand_prix');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const curbHeight = clamp(options.curbHeight, 0.10, 0.20, 0.14);
    const kerbSegments = clampInt(options.kerbSegments, 3, 7, 5);
    const hasTireBarrier = options.hasTireBarrier !== undefined ? Boolean(options.hasTireBarrier) : true;
    const hasGantry = options.hasGantry !== undefined ? Boolean(options.hasGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, curbHeight, kerbSegments, hasTireBarrier, hasGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        grand_prix: {
            asphalt: '#2B3038', runoff: '#4B8E42', apron: '#646C76',
            kerbA: '#D63838', kerbB: '#F2F4F7', sausage: '#F2A922',
            tire: '#23272D', steel: '#B8C4D0', darkSteel: '#3A414A',
            glow: '#FF9E2C', gantryBg: '#1B222C'
        },
        night_street: {
            asphalt: '#1F242C', runoff: '#3F4650', apron: '#4D5560',
            kerbA: '#E8B828', kerbB: '#262B33', sausage: '#FF4B4B',
            tire: '#1C2026', steel: '#9AA8B8', darkSteel: '#2E343D',
            glow: '#00E5FF', gantryBg: '#121822'
        },
        desert_circuit: {
            asphalt: '#34383F', runoff: '#CFA96E', apron: '#827B70',
            kerbA: '#2B6FD6', kerbB: '#F4F1EA', sausage: '#E86A2C',
            tire: '#25282E', steel: '#C0C8D2', darkSteel: '#454C56',
            glow: '#FF9E2C', gantryBg: '#1E2530'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.grand_prix;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        roadW: 5.4,
        shoulderW: 1.3,
        deckH: 0.22,
        shoulderH: 0.26,
        curbH: curbHeight,
        kerbN: kerbSegments,
        gantryH: 2.95,
        rTire: 0.23,
        rTube: 0.11,
        rBollard: 0.058,
        rLight: 0.085
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matRunoff = makeMat('mat_track_runoff', 'primary_surface', {
        color: pal.runoff, roughness: 0.90, metalness: 0.01, microKind: 'stone'
    });
    const matApron = makeMat('mat_track_apron', 'stone_mineral', {
        color: pal.apron, roughness: 0.84, metalness: 0.03
    });
    const matKerbA = makeMat('mat_kerb_primary', 'secondary_trim', {
        color: pal.kerbA, roughness: 0.64, metalness: 0.03
    });
    const matKerbB = makeMat('mat_kerb_white', 'primary_surface', {
        color: pal.kerbB, roughness: 0.62, metalness: 0.02
    });
    const matSausage = makeMat('mat_sausage_kerb', 'cloth_accent', {
        color: pal.sausage, roughness: 0.46, metalness: 0.04
    });
    const matTire = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: pal.tire, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_steel_barrier', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkSteel = makeMat('mat_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_led_accent', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalSkids = makeCanvasDecal('decal_chicane_skids', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.lineCap = 'round';
        for (const offset of [-32, 32]) {
            ctx.strokeStyle = 'rgba(14, 16, 20, 0.46)';
            ctx.lineWidth = 22;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + offset, h * 0.96);
            ctx.bezierCurveTo(w * 0.74 + offset, h * 0.68, w * 0.26 + offset, h * 0.32, w * 0.5 + offset, h * 0.04);
            ctx.stroke();

            ctx.strokeStyle = 'rgba(10, 12, 16, 0.28)';
            ctx.lineWidth = 38;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + offset, h * 0.96);
            ctx.bezierCurveTo(w * 0.74 + offset, h * 0.68, w * 0.26 + offset, h * 0.32, w * 0.5 + offset, h * 0.04);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(245, 247, 250, 0.58)';
        for (const [cx, cy, rot] of [[w * 0.61, h * 0.67, -0.35], [w * 0.39, h * 0.33, 0.35]]) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(rot);
            ctx.beginPath();
            ctx.moveTo(0, -28);
            ctx.lineTo(24, 18);
            ctx.lineTo(10, 18);
            ctx.lineTo(0, -2);
            ctx.lineTo(-10, 18);
            ctx.lineTo(-24, 18);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
    }, { width: 512, height: 512, transparent: true, polygonOffset: true, roughness: 0.85, metalness: 0.02 });

    const decalGantry = makeCanvasDecal('decal_gantry_timing', (ctx, w, h) => {
        ctx.fillStyle = pal.gantryBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.kerbA;
        ctx.fillRect(0, 0, w, 14);
        ctx.fillRect(0, h - 14, w, 14);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#F4F6F9' : '#1A1E24';
            ctx.fillRect(14 + i * 16, 20, 16, 44);
            ctx.fillStyle = i % 2 === 1 ? '#F4F6F9' : '#1A1E24';
            ctx.fillRect(14 + i * 16, 64, 16, 44);
            ctx.fillStyle = i % 2 === 0 ? '#F4F6F9' : '#1A1E24';
            ctx.fillRect(w - 110 + i * 16, 20, 16, 44);
            ctx.fillStyle = i % 2 === 1 ? '#F4F6F9' : '#1A1E24';
            ctx.fillRect(w - 110 + i * 16, 64, 16, 44);
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX CHICANE', w * 0.5, h * 0.42, w - 240);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('SECTOR 2  //  DRS ZONE', w * 0.5, h * 0.74, w - 240);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.28, metalness: 0.06,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.72
    });

    const decalBrake = makeCanvasDecal('decal_brake_board', (ctx, w, h) => {
        ctx.fillStyle = '#F5F7FA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1D222B';
        ctx.lineWidth = 10;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#D63838';
        ctx.fillRect(14, 14, 28, h - 28);
        ctx.fillStyle = '#1A1F26';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('50m', w * 0.56, h * 0.52, w - 76);
    }, { width: 256, height: 128, transparent: false, roughness: 0.48, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grand_prix;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_runoff) matByName.mat_track_runoff.color.set(p.runoff);
        if (matByName.mat_track_apron) matByName.mat_track_apron.color.set(p.apron);
        if (matByName.mat_kerb_primary) matByName.mat_kerb_primary.color.set(p.kerbA);
        if (matByName.mat_kerb_white) matByName.mat_kerb_white.color.set(p.kerbB);
        if (matByName.mat_sausage_kerb) matByName.mat_sausage_kerb.color.set(p.sausage);
        if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.tire);
        if (matByName.mat_steel_barrier) matByName.mat_steel_barrier.color.set(p.steel);
        if (matByName.mat_dark_steel) matByName.mat_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_led_accent) {
            matByName.mat_led_accent.color.set(g);
            setDayEmissive(matByName.mat_led_accent, g, 0.28);
            setNightEmissive(matByName.mat_led_accent, g, 1.55);
        }
    });

    const asphaltDeck = markNamedPart(makeMesh(
        'track_asphalt_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matAsphalt
    ));
    asphaltDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(asphaltDeck);

    mountSurfaceDecal('track_chicane_skids_decal', asphaltDeck, decalSkids, [4.6, 5.4], {
        face: '+y', surfaceOffset: 0.0045
    });

    const shoulderGeo = makeRoundedBox(L.shoulderW, L.shoulderH, L.snap, 0.02, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const edgeLineGeo = makeRoundedBox(0.11, 0.016, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const drainGeo = makeRecessedPanel(0.38, 0.05, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.roadW * 0.5 + L.shoulderW * 0.5);
        const shoulder = markNamedPart(makeMesh(`track_runoff_shoulder_${tag}`, shoulderGeo, matRunoff));
        shoulder.position.set(sx, L.shoulderH * 0.5, 0);
        animGroup.add(shoulder);

        const edgeLine = makeMesh(`track_limit_line_${tag}`, edgeLineGeo, matKerbB);
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.14), L.deckH + 0.006, 0);
        animGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`track_storm_drain_${tag}`, drainGeo, matDarkSteel));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.34), L.deckH - 0.018, sgn * 3.15);
        animGroup.add(drain);
    }
    shoulderGeo.dispose(); edgeLineGeo.dispose(); drainGeo.dispose();

    const entryDashGeo = makeRoundedBox(0.14, 0.016, 0.72, 0.004, 1, 2.6);
    for (const [idx, dz] of [-3.35, 3.35].entries()) {
        const dash = makeMesh(`track_center_dash_${idx + 1}`, entryDashGeo, matKerbB);
        dash.position.set(0, L.deckH + 0.006, dz);
        animGroup.add(dash);
    }
    entryDashGeo.dispose();

    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.45, 0], [L.rBollard * 1.45, 0.05],
        [L.rBollard, 0.07], [L.rBollard * 0.85, 0.44], [L.rBollard * 0.45, 0.48], [0, 0.48]
    ], 10);
    const catEyeGeo = makeRoundedBox(0.09, 0.024, 0.09, 0.006, 1, 2.5);
    const apexSpanZ = 3.10;
    const kerbBlockLen = (apexSpanZ / L.kerbN) * 0.94;
    const apexKerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, L.curbH, kerbBlockLen, 0.016, 1, 2.5));
    const outerKerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, L.curbH * 0.75, (2.40 / L.kerbN) * 0.94, 0.012, 1, 2.5));
    const sausageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.curbH * 0.72, 0.96, 0.04, 1, 2.4));

    for (const [aIdx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'exit_l' : 'entry_r';
        const zCenter = sgn * 1.35;
        const zStart = zCenter - apexSpanZ * 0.5;

        const apron = markNamedPart(makeMesh(
            `chicane_apex_apron_${tag}`,
            makeRoundedBox(0.76, L.curbH * 0.72, 1.85, 0.04, 1, 2.4),
            matApron
        ));
        apron.position.set(sgn * (L.roadW * 0.5 - 0.34), L.deckH + L.curbH * 0.30, zCenter);
        animGroup.add(apron);

        for (let i = 0; i < L.kerbN; i++) {
            const u = (i + 0.5) / L.kerbN;
            const kz = zStart + u * apexSpanZ;
            const bulge = Math.sin(u * Math.PI);
            const kx = sgn * (L.roadW * 0.5 - 0.28 - bulge * 0.62);
            const slope = Math.cos(u * Math.PI) * (Math.PI / apexSpanZ) * 0.62;
            const kMat = i % 2 === 0 ? matKerbA : matKerbB;
            const kerb = makeMesh(`chicane_apex_kerb_${tag}_${i + 1}`, apexKerbGeo, kMat);
            kerb.position.set(kx, L.deckH + L.curbH * 0.44, kz);
            kerb.rotation.y = -sgn * Math.atan(slope);
            animGroup.add(kerb);

            const oz = -zCenter - 1.20 + u * 2.40;
            const oKerb = makeMesh(`chicane_outer_kerb_${tag}_${i + 1}`, outerKerbGeo, kMat);
            oKerb.position.set(-sgn * (L.roadW * 0.5 - 0.20), L.deckH + L.curbH * 0.32, oz);
            animGroup.add(oKerb);
        }

        const sausage = markNamedPart(makeMesh(`chicane_sausage_kerb_${tag}`, sausageGeo, matSausage));
        sausage.position.set(sgn * (L.roadW * 0.5 - 0.62), L.deckH + L.curbH * 0.88, zCenter);
        animGroup.add(sausage);

        const bollard = markNamedPart(makeMesh(`chicane_apex_bollard_${tag}`, bollardGeo, matSausage));
        bollard.position.set(sgn * (L.roadW * 0.5 - 0.44), L.deckH + L.curbH * 0.62, zCenter);
        animGroup.add(bollard);

        for (const [rIdx, rz] of [zCenter - 0.95, zCenter, zCenter + 0.95].entries()) {
            const ce = makeMesh(`track_apex_reflector_${aIdx + 1}_${rIdx + 1}`, catEyeGeo, matGlow, false);
            ce.position.set(-sgn * (L.roadW * 0.5 - 0.08), L.deckH + 0.010, -rz);
            animGroup.add(ce);
        }
    }
    bollardGeo.dispose(); catEyeGeo.dispose(); apexKerbGeo.dispose(); outerKerbGeo.dispose(); sausageGeo.dispose();

    const marshalPostGeo = makeRoundedBox(0.10, 1.35, 0.10, 0.012, 1, 2.5);
    const marshalBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.44, 0.14, 0.018, 1, 2.5));
    const marshalScreenGeo = makeRoundedBox(0.44, 0.32, 0.03, 0.008, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mx = sgn * (L.roadW * 0.5 + 0.62);
        const mz = -sgn * 2.65;
        const mPost = markNamedPart(makeMesh(`marshal_panel_post_${tag}`, marshalPostGeo, matDarkSteel));
        mPost.position.set(mx, L.shoulderH + 0.64, mz);
        animGroup.add(mPost);

        const mBox = markNamedPart(makeMesh(`marshal_panel_housing_${tag}`, marshalBoxGeo, matDarkSteel));
        mBox.position.set(mx, L.shoulderH + 1.34, mz);
        mBox.rotation.y = sgn * 0.32;
        animGroup.add(mBox);

        const mLed = makeMesh(`marshal_panel_led_${tag}`, marshalScreenGeo, matGlow, false);
        mLed.position.set(mx - Math.sin(sgn * 0.32) * 0.068, L.shoulderH + 1.34, mz - Math.cos(sgn * 0.32) * 0.068);
        mLed.rotation.y = sgn * 0.32;
        animGroup.add(mLed);
    }
    marshalPostGeo.dispose(); marshalBoxGeo.dispose(); marshalScreenGeo.dispose();

    if (hasTireBarrier) {
        const tireGeo = new THREE.TorusGeometry(L.rTire, L.rTube, 6, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.72, 0.09, 0.010, 1, 2.5));
        const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.24, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
        const brakePostGeo = makeRoundedBox(0.06, 0.56, 0.06, 0.008, 1, 2.4);
        const brakeBoardGeo = makeRoundedBox(0.62, 0.34, 0.06, 0.010, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gx = sgn * (L.roadW * 0.5 + L.shoulderW - 0.16);

            for (const [pIdx, pz] of [-3.2, -1.1, 1.1, 3.2].entries()) {
                const post = makeMesh(`armco_post_${tag}_${pIdx + 1}`, postGeo, matDarkSteel);
                post.position.set(gx, L.shoulderH + 0.34, pz);
                animGroup.add(post);
            }
            const rail = markNamedPart(makeMesh(`armco_guardrail_${tag}`, beamGeo, matSteel));
            rail.position.set(gx - sgn * 0.06, L.shoulderH + 0.48, 0);
            animGroup.add(rail);

            const stackCenterZ = -sgn * 1.15;
            const tireX = sgn * (L.roadW * 0.5 + 0.58);
            for (let col = 0; col < 4; col++) {
                const tz = stackCenterZ - 0.84 + col * 0.56;
                const tMat = col % 2 === 0 ? matTire : matKerbA;
                const botTire = makeMesh(`tire_stack_bot_${tag}_${col + 1}`, tireGeo, tMat);
                botTire.position.set(tireX, L.shoulderH + L.rTube - 0.014, tz);
                animGroup.add(botTire);

                const topTire = makeMesh(`tire_stack_top_${tag}_${col + 1}`, tireGeo, col % 2 === 0 ? matKerbB : matTire);
                topTire.position.set(tireX, L.shoulderH + L.rTube * 3.0 - 0.032, tz);
                animGroup.add(topTire);
            }

            const bx = sgn * (L.roadW * 0.5 + 0.52);
            const bz = sgn * 3.35;
            const bPost = makeMesh(`brake_board_post_${tag}`, brakePostGeo, matDarkSteel);
            bPost.position.set(bx, L.shoulderH + 0.25, bz);
            animGroup.add(bPost);

            const bPanel = markNamedPart(makeMesh(`brake_board_panel_${tag}`, brakeBoardGeo, matKerbB));
            bPanel.position.set(bx, L.shoulderH + 0.56, bz);
            animGroup.add(bPanel);

            mountSurfaceDecal(`brake_decal_front_${tag}`, bPanel, decalBrake, [0.56, 0.28], {
                face: '-z', surfaceOffset: 0.0045
            });
            mountSurfaceDecal(`brake_decal_back_${tag}`, bPanel, decalBrake, [0.56, 0.28], {
                face: '+z', surfaceOffset: 0.0045
            });
        }
        tireGeo.dispose(); postGeo.dispose(); beamGeo.dispose(); brakePostGeo.dispose(); brakeBoardGeo.dispose();
    }

    if (hasGantry) {
        const pillarX = L.roadW * 0.5 + 0.42;
        const gantrySpan = pillarX * 2 + 0.48;
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.34, 0.64, 0.025, 1, 2.5));
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, L.gantryH, 0.34, 0.02, 1, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * pillarX;
            const plinth = markNamedPart(makeMesh(`gantry_plinth_${tag}`, plinthGeo, matApron));
            plinth.position.set(px, L.shoulderH + 0.14, 0);
            animGroup.add(plinth);

            const col = markNamedPart(makeMesh(`gantry_pillar_${tag}`, colGeo, matDarkSteel));
            col.position.set(px, L.shoulderH + L.gantryH * 0.5 - 0.02, 0);
            animGroup.add(col);

            makeStrutBetween(
                `gantry_knee_brace_${tag}`,
                [px - sgn * 0.08, L.shoulderH + L.gantryH - 0.72, 0],
                [px - sgn * 0.68, L.shoulderH + L.gantryH - 0.18, 0],
                0.055, matSteel, { embed: 0.02, radialSeg: 8, parent: animGroup }
            );
        }
        plinthGeo.dispose(); colGeo.dispose();

        const beamY = L.shoulderH + L.gantryH - 0.14;
        const topBeam = markNamedPart(makeMesh(
            'gantry_truss_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(gantrySpan, 0.28, 0.38, 0.02, 1, 2.5)),
            matSteel
        ));
        topBeam.position.set(0, beamY, 0);
        animGroup.add(topBeam);

        const signPanel = markNamedPart(makeMesh(
            'gantry_signboard_panel',
            bakeConvexEdgeHighlight(makeRoundedBox(4.76, 0.78, 0.18, 0.02, 1, 2.5)),
            matDarkSteel
        ));
        signPanel.position.set(0, beamY + 0.24, 0);
        animGroup.add(signPanel);

        mountSurfaceDecal('gantry_timing_decal_front', signPanel, decalGantry, [4.56, 0.68], {
            face: '-z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('gantry_timing_decal_back', signPanel, decalGantry, [4.56, 0.68], {
            face: '+z', surfaceOffset: 0.0045
        });

        const podGeo = makeRoundedBox(0.28, 0.24, 0.22, 0.018, 1, 2.4);
        const lensGeo = makeLatheProfile([
            [0, 0], [L.rLight, 0], [L.rLight, 0.03], [L.rLight * 0.6, 0.048], [0, 0.05]
        ], 10);
        lensGeo.rotateX(Math.PI * 0.5);

        for (let i = 0; i < 5; i++) {
            const lx = -1.6 + i * 0.8;
            const pod = makeMesh(`gantry_light_pod_${i + 1}`, podGeo, matDarkSteel);
            pod.position.set(lx, beamY - 0.22, 0);
            animGroup.add(pod);

            const lensF = makeMesh(`gantry_light_lens_f_${i + 1}`, lensGeo, matGlow, false);
            lensF.position.set(lx, beamY - 0.22, -0.105);
            lensF.rotation.x = Math.PI;
            animGroup.add(lensF);

            const lensB = makeMesh(`gantry_light_lens_b_${i + 1}`, lensGeo, matGlow, false);
            lensB.position.set(lx, beamY - 0.22, 0.105);
            animGroup.add(lensB);
        }
        podGeo.dispose(); lensGeo.dispose();
    }

    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(asphaltDeck, { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}