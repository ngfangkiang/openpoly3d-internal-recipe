// Asset: racing_track_loop | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8m vertical helical stunt racing track loop with steel truss exoskeleton, timing gantry & tire barriers.

export const meta = {
    id: 'racing_track_loop',
    name: 'Racing Track Loop',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_8m', 'tiling_surface', 'stunt_loop'],
    sceneTags: ['racing', 'track', 'loop', 'stunt', 'motorsport', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_circuit', options: ['apex_circuit', 'neon_arcade', 'desert_rally'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        loopRadius: { type: 'number', group: 'proportion', default: 2.75, min: 2.35, max: 3.15, step: 0.2 },
        ribCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasGantryAndTires: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Apex GP Loop',
            values: { colorway: 'apex_circuit', accentColor: '', loopRadius: 2.75, ribCount: 6, hasGantryAndTires: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Open Loop',
            values: { colorway: 'apex_circuit', accentColor: '', loopRadius: 2.35, ribCount: 4, hasGantryAndTires: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Mega Loop',
            values: { colorway: 'desert_rally', accentColor: '', loopRadius: 3.15, ribCount: 8, hasGantryAndTires: true, nightMode: false }
        },
        night_or_state: {
            label: 'Neon Night Boost',
            values: { colorway: 'neon_arcade', accentColor: '#00E5FF', loopRadius: 2.95, ribCount: 6, hasGantryAndTires: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Desert Bare Truss',
            values: { colorway: 'desert_rally', accentColor: '#FF9E2C', loopRadius: 2.55, ribCount: 8, hasGantryAndTires: false, nightMode: false }
        }
    },
    relatedAssets: ['racing_track_straight', 'racing_track_banked_turn', 'racing_start_gantry', 'racing_pit_garage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
        makeRecessedPanel, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_circuit', 'neon_arcade', 'desert_rally'], 'apex_circuit');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const loopRadius = clamp(options.loopRadius, 2.35, 3.15, 2.75);
    const ribCount = clampInt(options.ribCount, 4, 8, 6);
    const hasGantryAndTires = options.hasGantryAndTires !== undefined ? Boolean(options.hasGantryAndTires) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, loopRadius, ribCount, hasGantryAndTires, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_circuit: {
            asphalt: '#2C313A', curb: '#8A929E', kerbA: '#D63842', kerbB: '#F4F6F9',
            steel: '#B2BECA', steelDark: '#3B424D', rubber: '#22262C', glow: '#FF9E2C', bannerBg: '#1C222B'
        },
        neon_arcade: {
            asphalt: '#1E2330', curb: '#3A4254', kerbA: '#FF3B6B', kerbB: '#E8F2FF',
            steel: '#7B8CA3', steelDark: '#262D3B', rubber: '#1D212A', glow: '#00E5FF', bannerBg: '#141926'
        },
        desert_rally: {
            asphalt: '#4A4642', curb: '#B69A78', kerbA: '#E07A2F', kerbB: '#F5EAD6',
            steel: '#9EA6AD', steelDark: '#47433E', rubber: '#282522', glow: '#FFB830', bannerBg: '#2B241E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_circuit;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        deckW: 5.8,
        curbW: 0.74,
        deckH: 0.22,
        curbH: 0.16,
        ribbonW: 2.26,
        helixHalfX: 1.34,
        rLoop: loopRadius,
        ribCount,
        gantryZ: -3.62,
        gantryH: 2.62,
        smooth: roleProfile.smoothness || 2.45
    });

    const swH = L.deckH + L.curbH;
    const hw = L.ribbonW * 0.5;
    const rTireMajor = 0.24;
    const rTireTube = 0.11;

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matCurb = makeMat('mat_track_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.82, metalness: 0.04
    });
    const matKerbA = makeMat('mat_track_kerb_a', 'primary_surface', {
        color: pal.kerbA, roughness: 0.54, metalness: 0.04
    });
    const matKerbB = makeMat('mat_track_kerb_b', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.52, metalness: 0.04
    });
    const matSteel = makeMat('mat_track_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteelDark = makeMat('mat_track_steel_dark', 'metal_hardware', {
        color: pal.steelDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_track_rubber', 'primary_surface', {
        color: pal.rubber, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_track_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });

    const matBoostDecal = makeCanvasDecal('mat_track_boost_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.kerbA;
        for (let i = 0; i < 3; i++) {
            const y0 = h * (0.14 + i * 0.27);
            ctx.beginPath();
            ctx.moveTo(w * 0.5, y0);
            ctx.lineTo(w * 0.86, y0 + h * 0.16);
            ctx.lineTo(w * 0.86, y0 + h * 0.23);
            ctx.lineTo(w * 0.5, y0 + h * 0.07);
            ctx.lineTo(w * 0.14, y0 + h * 0.23);
            ctx.lineTo(w * 0.14, y0 + h * 0.16);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = pal.kerbB;
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BOOST', w * 0.5, h * 0.94, w * 0.86);
    }, { size: 512, roughness: 0.45, metalness: 0.04, polygonOffset: true });

    const matExitDecal = makeCanvasDecal('mat_track_exit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cols = 8;
        const rows = 3;
        const cw = (w * 0.84) / cols;
        const ch = (h * 0.42) / rows;
        const ox = w * 0.08;
        const oy = h * 0.29;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? pal.kerbB : '#1C2026';
                ctx.fillRect(ox + c * cw, oy + r * ch, cw, ch);
            }
        }
    }, { size: 512, roughness: 0.52, metalness: 0.02, polygonOffset: true });

    const matBannerDecal = makeCanvasDecal('mat_track_banner_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.kerbA;
        ctx.fillRect(0, 0, w, h * 0.16);
        ctx.fillRect(0, h * 0.84, w, h * 0.16);
        const sq = h * 0.16;
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i % 2 === 0 ? pal.kerbB : '#181C22';
            ctx.fillRect(i * sq, 0, sq, sq);
            ctx.fillRect(w - (i + 1) * sq, h - sq, sq, sq);
        }
        ctx.fillStyle = pal.kerbB;
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX LOOP 360', w * 0.5, h * 0.52, w * 0.86);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.06, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_circuit;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_curb) matByName.mat_track_curb.color.set(p.curb);
        if (matByName.mat_track_kerb_a) matByName.mat_track_kerb_a.color.set(p.kerbA);
        if (matByName.mat_track_kerb_b) matByName.mat_track_kerb_b.color.set(p.kerbB);
        if (matByName.mat_track_steel) matByName.mat_track_steel.color.set(p.steel);
        if (matByName.mat_track_steel_dark) matByName.mat_track_steel_dark.color.set(p.steelDark);
        if (matByName.mat_track_rubber) matByName.mat_track_rubber.color.set(p.rubber);
        if (matByName.mat_track_glow) {
            matByName.mat_track_glow.color.set(g);
            setDayEmissive(matByName.mat_track_glow, g, 0.28);
            setNightEmissive(matByName.mat_track_glow, g, 1.55);
        }
    });

    // 1. Primary 8m Grid-Locked Base Deck & Side Curbs (flatAxes: ['z'] for flush modular seams)
    const baseDeck = markNamedPart(makeMesh(
        'track_base_deck',
        makeRoundedBox(L.deckW, L.deckH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matAsphalt
    ));
    baseDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(baseDeck);

    const drainGeo = makeRecessedPanel(0.36, 0.05, 0.54, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.08, 0.024, 0.08, 0.006, 1, 2.5);
    const kerbSegCount = 8;
    const kerbSegLen = (L.snap - 0.12) / kerbSegCount;
    const kerbBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.042, kerbSegLen - 0.02, 0.008, 1, 2.4));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.deckW * 0.5 + L.curbW * 0.5);
        const curbMesh = markNamedPart(makeMesh(
            `track_side_curb_${tag}`,
            makeRoundedBox(L.curbW, swH, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matCurb
        ));
        curbMesh.position.set(curbX, swH * 0.5, 0);
        animGroup.add(curbMesh);

        for (let k = 0; k < kerbSegCount; k++) {
            const kz = -L.snap * 0.5 + 0.06 + (k + 0.5) * kerbSegLen;
            const kMat = (k + (sgn > 0 ? 1 : 0)) % 2 === 0 ? matKerbA : matKerbB;
            const kMesh = makeMesh(`track_apex_kerb_${tag}_${k + 1}`, kerbBlockGeo, kMat);
            kMesh.position.set(sgn * (L.deckW * 0.5 - 0.14), L.deckH + 0.021, kz);
            animGroup.add(kMesh);
        }

        const drain = markNamedPart(makeMesh(`track_storm_drain_${tag}`, drainGeo, matSteelDark));
        drain.position.set(sgn * (L.deckW * 0.5 - 0.42), L.deckH - 0.018, sgn * 2.55);
        animGroup.add(drain);

        for (const rz of [-3.0, -1.2, 1.2, 3.0]) {
            const ce = makeMesh(`track_cateye_${tag}_${rz}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.deckW * 0.5 - 0.28), L.deckH + 0.012, rz);
            animGroup.add(ce);
        }
    }
    drainGeo.dispose();
    catEyeGeo.dispose();
    kerbBlockGeo.dispose();

    // Central safety median divider separating entry (-X) and exit (+X) lanes
    const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.34, 4.6, 0.04, 2, 2.4));
    const centerDivider = markNamedPart(makeMesh('track_center_divider', dividerGeo, matCurb));
    centerDivider.position.set(0, L.deckH + 0.15, 0);
    animGroup.add(centerDivider);

    const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.38, 0.42, 0.05, 2, 2.4));
    for (const zSgn of [-1, 1]) {
        const nose = makeMesh(`track_divider_nose_${zSgn > 0 ? 'fwd' : 'aft'}`, noseGeo, matKerbA);
        nose.position.set(0, L.deckH + 0.17, zSgn * 2.32);
        animGroup.add(nose);
        const beacon = makeMesh(`track_divider_beacon_${zSgn > 0 ? 'fwd' : 'aft'}`, makeRoundedBox(0.16, 0.08, 0.16, 0.015, 1, 2.4), matGlow, false);
        beacon.position.set(0, L.deckH + 0.39, zSgn * 2.32);
        animGroup.add(beacon);
    }
    noseGeo.dispose();

    // Raised solid entry/exit guide dashes (>= 0.014m thick, no polygonOffset)
    const dashGeo = makeRoundedBox(0.14, 0.016, 0.85, 0.004, 1, 2.6);
    for (const [laneTag, lx, zs] of [
        ['entry', -L.helixHalfX, [-3.35, -1.95]],
        ['exit', L.helixHalfX, [1.95, 3.35]]
    ]) {
        for (const [idx, dz] of zs.entries()) {
            const dash = makeMesh(`track_dash_${laneTag}_${idx + 1}`, dashGeo, matKerbB);
            dash.position.set(lx, L.deckH + 0.008, dz);
            animGroup.add(dash);
        }
    }
    dashGeo.dispose();

    // Entry & exit flat decals mounted cleanly via mountSurfaceDecal (+Y: +U=+X, +V=-Z)
    mountSurfaceDecal('track_boost_decal', baseDeck, matBoostDecal, [1.55, 1.35], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-L.helixHalfX, 1.15]
    });
    mountSurfaceDecal('track_exit_decal', baseDeck, matExitDecal, [1.85, 0.92], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [L.helixHalfX, -1.15]
    });

    // 2. Parametric 360-Degree Vertical Helical Loop Curve & Lofted Track Ribbon
    const evalLoop = (u) => {
        const su = u * u * (3 - 2 * u);
        const dsu = 6 * u * (1 - u);
        const theta = -Math.PI * 0.5 + u * Math.PI * 2.0;
        const x = -L.helixHalfX + (2 * L.helixHalfX) * su;
        const y = L.deckH + 0.008 + L.rLoop + Math.sin(theta) * L.rLoop;
        const z = Math.cos(theta) * L.rLoop;
        const tx = (2 * L.helixHalfX) * dsu;
        const ty = Math.cos(theta) * L.rLoop * Math.PI * 2.0;
        const tz = -Math.sin(theta) * L.rLoop * Math.PI * 2.0;
        const tLen = Math.hypot(tx, ty, tz) || 1;
        const T = [tx / tLen, ty / tLen, tz / tLen];
        // Normal hint N = [1,0,0], inward binormal B = T x N points toward loop center
        const bx = 0;
        const by = T[2];
        const bz = -T[1];
        const bLen = Math.hypot(bx, by, bz) || 1;
        const B = [0, by / bLen, bz / bLen];
        return { pos: [x, y, z], T, B, theta };
    };

    const loopSamples = lodSeg(36, 24);
    const loopPts = [];
    for (let i = 0; i <= loopSamples; i++) {
        loopPts.push(evalLoop(i / loopSamples).pos);
    }

    const deckProfile = [
        [-hw, 0.0],
        [-hw - 0.08, -0.06],
        [-hw * 0.78, -0.22],
        [hw * 0.78, -0.22],
        [hw + 0.08, -0.06],
        [hw, 0.0]
    ];
    const loopDeckGeo = makeLoftSurface(
        loopPts,
        [{ t: 0, profile: deckProfile, scaleX: 1, scaleY: 1 }, { t: 1, profile: deckProfile, scaleX: 1, scaleY: 1 }],
        { tubularSeg: loopSamples, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false }
    );
    const loopDeckMesh = markNamedPart(makeMesh('loop_asphalt_ribbon', loopDeckGeo, matAsphalt));
    animGroup.add(loopDeckMesh);

    // Sculpted left & right loop safety curb rails + recessed LED guide strips
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const xIn = sgn * (hw - 0.03);
        const xOut = sgn * (hw + 0.16);
        const x0 = Math.min(xIn, xOut);
        const x1 = Math.max(xIn, xOut);
        const railProfile = [
            [x0, 0.32],
            [x0, -0.14],
            [x1, -0.14],
            [x1, 0.26],
            [x0 + (x1 - x0) * 0.5, 0.35]
        ];
        const railGeo = makeLoftSurface(
            loopPts,
            [{ t: 0, profile: railProfile, scaleX: 1, scaleY: 1 }, { t: 1, profile: railProfile, scaleX: 1, scaleY: 1 }],
            { tubularSeg: loopSamples, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false }
        );
        const railMesh = markNamedPart(makeMesh(`loop_curb_rail_${tag}`, railGeo, sgn > 0 ? matKerbA : matKerbB));
        animGroup.add(railMesh);

        const ledPts = [];
        for (let i = 0; i <= loopSamples; i++) {
            const st = evalLoop(i / loopSamples);
            ledPts.push([
                st.pos[0] + sgn * (hw - 0.045),
                st.pos[1] + st.B[1] * 0.16,
                st.pos[2] + st.B[2] * 0.16
            ]);
        }
        const ledGeo = makeTaperedTube(ledPts, 0.028, { tubularSeg: loopSamples, radialSeg: 5, profile: 'round' });
        const ledMesh = makeMesh(`loop_led_strip_${tag}`, ledGeo, matGlow, false);
        animGroup.add(ledMesh);
    }

    // Glowing boost chevron bars embedded on the rising & inverted sections of the loop
    const chevronGeo = makeRoundedBox(L.ribbonW * 0.62, 0.024, 0.22, 0.006, 1, 2.4);
    for (const [idx, cu] of [0.16, 0.32, 0.50, 0.68].entries()) {
        const st = evalLoop(cu);
        const bar = makeMesh(`loop_boost_bar_${idx + 1}`, chevronGeo, matGlow, false);
        bar.position.set(st.pos[0], st.pos[1] + st.B[1] * 0.012, st.pos[2] + st.B[2] * 0.012);
        bar.rotation.x = Math.atan2(-st.T[1], st.T[2]);
        animGroup.add(bar);
    }
    chevronGeo.dispose();

    // 3. Structural Steel Arch Ribs, Outer Spine Truss & Grounded A-Frame Support Legs
    const ribAnchorPts = [];
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribbonW + 0.44, 0.14, 0.26, 0.02, 1, 2.4));
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.22, 0.56, 0.025, 1, 2.4));

    for (let i = 0; i < L.ribCount; i++) {
        const u = 0.11 + (i / (L.ribCount - 1)) * 0.78;
        const st = evalLoop(u);
        const outX = 0;
        const outY = -st.B[1];
        const outZ = -st.B[2];
        const spinePos = [
            st.pos[0] + outX * 0.24,
            st.pos[1] + outY * 0.24,
            st.pos[2] + outZ * 0.24
        ];
        ribAnchorPts.push({ u, pos: st.pos, spinePos, outDir: [outX, outY, outZ], theta: st.theta });

        const clampMesh = markNamedPart(makeMesh(`loop_arch_rib_${i + 1}`, clampGeo, matSteel));
        clampMesh.position.set(spinePos[0], spinePos[1], spinePos[2]);
        clampMesh.rotation.x = Math.atan2(-st.T[1], st.T[2]);
        animGroup.add(clampMesh);

        // Grounded A-frame steel legs on lower/mid-flank ribs
        if (i === 0 || i === 1 || i === L.ribCount - 2 || i === L.ribCount - 1) {
            const footZ = clamp(spinePos[2] * 1.04, -3.35, 3.35, spinePos[2]);
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const lugPos = [spinePos[0] + sgn * (hw + 0.14), spinePos[1], spinePos[2]];
                const footX = sgn * (L.deckW * 0.5 + L.curbW * 0.46);
                const footPos = [footX, swH + 0.08, footZ];
                makeStrutBetween(`loop_support_leg_${i + 1}_${tag}`, lugPos, footPos, [0.075, 0.095], matSteelDark, {
                    embed: 0.04, radialSeg: 6, parent: animGroup
                });
                const foot = makeMesh(`loop_footing_${i + 1}_${tag}`, footingGeo, matCurb);
                foot.position.set(footX, swH + 0.08, footZ);
                animGroup.add(foot);
            }
        }
    }
    clampGeo.dispose();
    footingGeo.dispose();

    // Longitudinal steel exoskeleton spine struts connecting consecutive arch ribs
    for (let i = 0; i < ribAnchorPts.length - 1; i++) {
        const a = ribAnchorPts[i].spinePos;
        const b = ribAnchorPts[i + 1].spinePos;
        for (const sgn of [-1, 1]) {
            const pA = [a[0] + sgn * (hw * 0.68), a[1], a[2]];
            const pB = [b[0] + sgn * (hw * 0.68), b[1], b[2]];
            makeStrutBetween(`loop_spine_truss_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, pA, pB, 0.055, matSteel, {
                embed: 0.03, radialSeg: 6, parent: animGroup
            });
        }
    }

    // 4. Optional Overhead Timing Gantry & Low-Poly Tire Barrier Stacks
    if (hasGantryAndTires) {
        const towerX = L.deckW * 0.5 + L.curbW * 0.48;
        const towerH = L.gantryH - swH + 0.28;
        const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, towerH, 0.34, 0.025, 1, 2.4));
        const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.16, 0.48, 0.02, 1, 2.4));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tower = markNamedPart(makeMesh(`gantry_tower_${tag}`, towerGeo, matSteelDark));
            tower.position.set(sgn * towerX, swH + towerH * 0.5 - 0.04, L.gantryZ);
            animGroup.add(tower);

            const plate = makeMesh(`gantry_base_${tag}`, basePlateGeo, matSteel);
            plate.position.set(sgn * towerX, swH + 0.06, L.gantryZ);
            animGroup.add(plate);
        }
        towerGeo.dispose();
        basePlateGeo.dispose();

        const beamW = towerX * 2 + 0.36;
        const beamMesh = markNamedPart(makeMesh(
            'gantry_crossbeam',
            bakeConvexEdgeHighlight(makeRoundedBox(beamW, 0.56, 0.34, 0.025, 1, 2.4)),
            matSteel
        ));
        beamMesh.position.set(0, L.gantryH, L.gantryZ);
        animGroup.add(beamMesh);

        // Dual-sided 512px timing gantry banner decals (visible from front_34 & back_34)
        mountSurfaceDecal('gantry_banner_front', beamMesh, matBannerDecal, [beamW * 0.78, 0.44], {
            face: '-z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('gantry_banner_back', beamMesh, matBannerDecal, [beamW * 0.78, 0.44], {
            face: '+z', surfaceOffset: 0.0045
        });

        const podGeo = makeRoundedBox(0.24, 0.12, 0.18, 0.015, 1, 2.4);
        for (const [idx, lx] of [-2.1, -0.7, 0.7, 2.1].entries()) {
            const pod = makeMesh(`gantry_light_pod_${idx + 1}`, podGeo, matGlow, false);
            pod.position.set(lx, L.gantryH - 0.32, L.gantryZ);
            animGroup.add(pod);
        }
        podGeo.dispose();

        // Lean low-poly tire barrier stacks (6x10 torus = 120 tris/tire)
        const tireGeo = new THREE.TorusGeometry(rTireMajor, rTireTube, 6, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const tireZList = [-2.55, -1.95, 1.95, 2.55];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tx = sgn * (L.deckW * 0.5 + 0.36);
            for (const [ti, tz] of tireZList.entries()) {
                for (let layer = 0; layer < 2; layer++) {
                    const tMat = layer === 1 && ti % 2 === 0 ? matKerbA : (layer === 1 ? matKerbB : matRubber);
                    const tire = makeMesh(`tire_barrier_${tag}_${ti + 1}_${layer + 1}`, tireGeo, tMat);
                    tire.position.set(tx, swH + rTireTube * 0.85 + layer * (rTireTube * 1.82), tz);
                    animGroup.add(tire);
                }
            }
        }
        tireGeo.dispose();
    }

    // 5. Modular Track Ports & Analytical Physics Colliders (keeping drive-through tunnel open)
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_track_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0], halfExtents: [(L.deckW + L.curbW * 2) * 0.5, L.deckH * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_loop_pillar_l', type: 'box', parentNode: animGroup,
        center: [L.deckW * 0.5 + L.curbW * 0.5, L.deckH + L.rLoop, 0], halfExtents: [0.42, L.rLoop, L.rLoop + 0.35],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_loop_pillar_r', type: 'box', parentNode: animGroup,
        center: [-(L.deckW * 0.5 + L.curbW * 0.5), L.deckH + L.rLoop, 0], halfExtents: [0.42, L.rLoop, L.rLoop + 0.35],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_loop_crown', type: 'box', parentNode: animGroup,
        center: [0, L.deckH + L.rLoop * 2 + 0.14, 0], halfExtents: [L.ribbonW * 0.65, 0.28, 1.35],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}