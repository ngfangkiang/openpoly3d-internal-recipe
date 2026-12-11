// Asset: stunt_loop_track | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 8m modular motorsport vertical 360-degree helical stunt loop with boost pad, steel truss bracing, apex tire stacks & timing gantry.
// Rig: static_diorama | Grid-locked 8.0m (-Z entry_port -> +Z exit_port) | Zero-floating embedded pylons & flush Z-seams.

export const meta = {
    id: 'stunt_loop_track',
    name: 'Stunt Loop Track',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'stunt_loop', 'boost_strip'],
    sceneTags: ['racing', 'track', 'loop', 'stunt', 'motorsport', 'modular', 'arcade'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_motorsport', options: ['apex_motorsport', 'arcade_candy', 'cyber_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        loopRadius: { type: 'number', group: 'proportion', default: 2.35, min: 2.0, max: 2.65, step: 0.05 },
        ribCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasGantry: { type: 'boolean', group: 'structure', default: true },
        hasTireBarriers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Apex Motorsport Loop',
            values: { colorway: 'apex_motorsport', accentColor: '', loopRadius: 2.35, ribCount: 7, hasGantry: true, hasTireBarriers: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Loop',
            values: { colorway: 'apex_motorsport', accentColor: '', loopRadius: 2.0, ribCount: 5, hasGantry: false, hasTireBarriers: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Arcade Stunt Loop',
            values: { colorway: 'arcade_candy', accentColor: '', loopRadius: 2.65, ribCount: 9, hasGantry: true, hasTireBarriers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Night Loop',
            values: { colorway: 'cyber_neon', accentColor: '#00E5FF', loopRadius: 2.45, ribCount: 7, hasGantry: true, hasTireBarriers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Tire-Guarded Loop',
            values: { colorway: 'arcade_candy', accentColor: '#FF9E2C', loopRadius: 2.2, ribCount: 5, hasGantry: false, hasTireBarriers: true, nightMode: false }
        }
    },
    relatedAssets: ['racing_boost_straight', 'racing_banked_curve', 'racing_start_gantry', 'racing_pit_lane_garage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeLoftSurface, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_motorsport', 'arcade_candy', 'cyber_neon'], 'apex_motorsport');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const loopRadius = clamp(options.loopRadius, 2.0, 2.65, 2.35);
    const ribCount = clampInt(options.ribCount, 5, 9, 7);
    const hasGantry = options.hasGantry !== undefined ? Boolean(options.hasGantry) : true;
    const hasTireBarriers = options.hasTireBarriers !== undefined ? Boolean(options.hasTireBarriers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, loopRadius, ribCount, hasGantry, hasTireBarriers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_motorsport: {
            asphalt: '#2C313A', concrete: '#8B929E', kerbA: '#C93B4B', kerbB: '#F4F1EA',
            steel: '#B8C4D0', steelDark: '#3A414A', tire: '#23272E', glow: '#FF9E2C'
        },
        arcade_candy: {
            asphalt: '#333A4A', concrete: '#D8DEE8', kerbA: '#2F6FD6', kerbB: '#FFF6E5',
            steel: '#D4A24C', steelDark: '#445066', tire: '#2A2F3A', glow: '#FF3B6B'
        },
        cyber_neon: {
            asphalt: '#1B2029', concrete: '#363E4D', kerbA: '#263042', kerbB: '#6E7C94',
            steel: '#5A677A', steelDark: '#232A36', tire: '#181C22', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_motorsport;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        roadW: 5.2,
        shoulderW: 0.95,
        deckH: 0.22,
        curbH: 0.16,
        laneOffset: 1.24,
        loopTrackW: 2.12,
        ribbonThick: 0.18,
        loopRad: loopRadius,
        ribCount,
        gantryZ: -3.42,
        gantryH: 3.15,
        rTire: 0.26,
        rTireTube: 0.11
    });

    const matAsphalt = makeMat('mat_track_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_track_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matKerbA = makeMat('mat_track_kerb_a', 'primary_surface', {
        color: pal.kerbA, roughness: 0.46, metalness: 0.04
    });
    const matKerbB = makeMat('mat_track_kerb_b', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.50, metalness: 0.03
    });
    const matSteel = makeMat('mat_track_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matSteelDark = makeMat('mat_track_steel_dark', 'metal_hardware', {
        color: pal.steelDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
        microTexture: true, microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_track_tire', 'secondary_trim', {
        color: pal.tire, roughness: 0.82, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_track_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    const matBoostDecal = makeCanvasDecal('mat_decal_boost_pad', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 26, 36, 0.86)';
        ctx.fillRect(18, 12, w - 36, h - 24);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 18, w - 48, h - 36);
        for (let i = 0; i < 3; i++) {
            const cy = 115 + i * 135;
            ctx.beginPath();
            ctx.moveTo(86, cy + 56);
            ctx.lineTo(w * 0.5, cy - 38);
            ctx.lineTo(w - 86, cy + 56);
            ctx.lineTo(w - 132, cy + 56);
            ctx.lineTo(w * 0.5, cy + 8);
            ctx.lineTo(132, cy + 56);
            ctx.closePath();
            ctx.fillStyle = i === 1 ? '#FFF6E5' : glowHex;
            ctx.fill();
        }
    }, {
        size: 512, roughness: 0.28, metalness: 0.12, polygonOffset: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    registerMaterialEffect(matBoostDecal, { scrollUV: [0, -1.1], pulseHz: 1.4, pulseAmpRange: [0.7, 1.15] });

    const matGantryDecal = makeCanvasDecal('mat_decal_gantry_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1D232E';
        ctx.fillRect(0, 0, w, h);
        const sq = 32;
        for (let col = 0; col < 16; col++) {
            ctx.fillStyle = col % 2 === 0 ? '#F4F1EA' : '#1D232E';
            ctx.fillRect(col * sq, 0, sq, 28);
            ctx.fillRect(col * sq, h - 28, sq, 28);
        }
        ctx.fillStyle = glowHex;
        ctx.fillRect(28, 44, w - 56, 8);
        ctx.fillRect(28, h - 52, w - 56, 8);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOOP 360', w * 0.5, h * 0.52, w - 72);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.34, metalness: 0.08, polygonOffset: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_motorsport;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_track_asphalt) matByName.mat_track_asphalt.color.set(p.asphalt);
        if (matByName.mat_track_concrete) matByName.mat_track_concrete.color.set(p.concrete);
        if (matByName.mat_track_kerb_a) matByName.mat_track_kerb_a.color.set(p.kerbA);
        if (matByName.mat_track_kerb_b) matByName.mat_track_kerb_b.color.set(p.kerbB);
        if (matByName.mat_track_steel) matByName.mat_track_steel.color.set(p.steel);
        if (matByName.mat_track_steel_dark) matByName.mat_track_steel_dark.color.set(p.steelDark);
        if (matByName.mat_track_tire) matByName.mat_track_tire.color.set(p.tire);
        if (matByName.mat_track_glow) {
            matByName.mat_track_glow.color.set(g);
            setDayEmissive(matByName.mat_track_glow, g, 0.28);
            setNightEmissive(matByName.mat_track_glow, g, 1.48);
        }
        if (matByName.mat_decal_boost_pad) {
            setDayEmissive(matByName.mat_decal_boost_pad, g, 0.35);
            setNightEmissive(matByName.mat_decal_boost_pad, g, 1.35);
        }
        if (matByName.mat_decal_gantry_sign) {
            setDayEmissive(matByName.mat_decal_gantry_sign, g, 0.15);
            setNightEmissive(matByName.mat_decal_gantry_sign, g, 0.85);
        }
    });

    // 1. Base 8.0m Modular Track Deck & Flush Shoulders (flatAxes: ['z'] for zero seam gaps)
    const baseDeck = markNamedPart(makeMesh(
        'track_base_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matAsphalt
    ));
    baseDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(baseDeck);

    const shoulderH = L.deckH + L.curbH;
    const drainGeo = makeRecessedPanel(0.38, 0.05, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const kerbSegCount = 10;
    const kerbSegLen = L.snap / kerbSegCount;
    const kerbGeo = makeRoundedBox(0.24, 0.045, kerbSegLen - 0.012, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });
    const catEyeGeo = makeRoundedBox(0.09, 0.026, 0.09, 0.006, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shX = sgn * (L.roadW * 0.5 + L.shoulderW * 0.5);
        const shoulder = markNamedPart(makeMesh(
            `track_shoulder_${tag}`,
            makeRoundedBox(L.shoulderW, shoulderH, L.snap, 0.020, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matConcrete
        ));
        shoulder.position.set(shX, shoulderH * 0.5, 0);
        animGroup.add(shoulder);

        for (let k = 0; k < kerbSegCount; k++) {
            const kz = -L.snap * 0.5 + (k + 0.5) * kerbSegLen;
            const kerb = makeMesh(`track_kerb_${tag}_${k + 1}`, kerbGeo, k % 2 === 0 ? matKerbA : matKerbB);
            kerb.position.set(sgn * (L.roadW * 0.5 - 0.14), L.deckH + 0.0225, kz);
            animGroup.add(kerb);
        }

        const drain = markNamedPart(makeMesh(`track_drain_${tag}`, drainGeo, matSteelDark));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.44), L.deckH - 0.018, sgn * 2.15);
        animGroup.add(drain);

        for (const cz of [-3.1, -1.6, 1.6, 3.1]) {
            const ce = makeMesh(`track_cateye_${tag}_${cz > 0 ? 'f' : 'b'}_${Math.abs(cz).toFixed(1)}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.30), L.deckH + 0.013, cz);
            animGroup.add(ce);
        }
    }
    drainGeo.dispose();
    kerbGeo.dispose();
    catEyeGeo.dispose();

    // Raised Solid Center Lane Divider (separates -X entry lane & +X exit lane, >= 0.016m solid)
    const dividerGeo = makeRoundedBox(0.14, 0.022, 0.92, 0.005, 1, 2.5);
    for (const dz of [-3.15, -1.85, 1.85, 3.15]) {
        const div = makeMesh(`track_lane_divider_${dz > 0 ? 'f' : 'b'}_${Math.abs(dz).toFixed(2)}`, dividerGeo, matKerbB);
        div.position.set(0, L.deckH + 0.011, dz);
        animGroup.add(div);
    }
    dividerGeo.dispose();

    // Mount Boost Pad Decal on -X Entry Lane (z = -2.35 -> +V = +2.35 on face '+y')
    mountSurfaceDecal('decal_boost_entry', baseDeck, matBoostDecal, [1.56, 1.48], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [-L.laneOffset, 2.35], parent: animGroup
    });

    // 2. Helical 360-Degree Stunt Loop Ribbon, Guardrails, Neon Guides & Outer Truss Spine
    const loopBaseY = L.deckH - L.ribbonThick * 0.5 + 0.014;
    const evalLoopPoint = (t, lateralOffset = 0, inwardOffset = 0) => {
        const theta = t * Math.PI * 2;
        const smoothT = t - Math.sin(theta) / (Math.PI * 2);
        const x = -L.laneOffset + (2 * L.laneOffset) * smoothT + lateralOffset;
        const inY = Math.cos(theta);
        const inZ = -Math.sin(theta);
        const y = loopBaseY + L.loopRad * (1 - Math.cos(theta)) + inwardOffset * inY;
        const z = L.loopRad * Math.sin(theta) + inwardOffset * inZ;
        return [x, y, z];
    };

    const sampleCount = lodSeg(36, 22);
    const loopPts = [];
    const railLPts = [];
    const railRPts = [];
    const glowLPts = [];
    const glowRPts = [];
    const spinePts = [];

    const railX = L.loopTrackW * 0.5 - 0.08;
    const railIn = L.ribbonThick * 0.5 + 0.095;
    const glowX = L.loopTrackW * 0.5 - 0.17;
    const glowIn = L.ribbonThick * 0.5 + 0.045;
    const spineOut = -(L.ribbonThick * 0.5 + 0.12);

    for (let i = 0; i <= sampleCount; i++) {
        const t = i / sampleCount;
        loopPts.push(evalLoopPoint(t, 0, 0));
        railLPts.push(evalLoopPoint(t, +railX, railIn));
        railRPts.push(evalLoopPoint(t, -railX, railIn));
        glowLPts.push(evalLoopPoint(t, +glowX, glowIn));
        glowRPts.push(evalLoopPoint(t, -glowX, glowIn));
        spinePts.push(evalLoopPoint(t, 0, spineOut));
    }

    const loftSegs = lodSeg(36, 20);
    const loopRibbonGeo = makeLoftSurface(loopPts, [
        { t: 0, profile: 'rect', scaleX: L.loopTrackW * 0.5, scaleY: L.ribbonThick * 0.5 },
        { t: 1, profile: 'rect', scaleX: L.loopTrackW * 0.5, scaleY: L.ribbonThick * 0.5 }
    ], { tubularSeg: loftSegs, radialSeg: 8, normalHint: [1, 0, 0] });
    const loopRibbon = markNamedPart(makeMesh('stunt_loop_ribbon', loopRibbonGeo, matAsphalt));
    animGroup.add(loopRibbon);

    const railOpts = { tubularSeg: loftSegs, radialSeg: 8, normalHint: [1, 0, 0] };
    const railStations = [
        { t: 0, profile: 'rect', scaleX: 0.085, scaleY: 0.105 },
        { t: 1, profile: 'rect', scaleX: 0.085, scaleY: 0.105 }
    ];
    const loopRailL = markNamedPart(makeMesh('stunt_loop_rail_l', makeLoftSurface(railLPts, railStations, railOpts), matKerbA));
    const loopRailR = markNamedPart(makeMesh('stunt_loop_rail_r', makeLoftSurface(railRPts, railStations, railOpts), matKerbA));
    animGroup.add(loopRailL, loopRailR);

    const glowOpts = { tubularSeg: lodSeg(30, 18), radialSeg: 6, normalHint: [1, 0, 0] };
    const glowStations = [
        { t: 0, profile: 'rect', scaleX: 0.032, scaleY: 0.028 },
        { t: 1, profile: 'rect', scaleX: 0.032, scaleY: 0.028 }
    ];
    const loopGlowL = markNamedPart(makeMesh('stunt_loop_neon_l', makeLoftSurface(glowLPts, glowStations, glowOpts), matGlow, false));
    const loopGlowR = markNamedPart(makeMesh('stunt_loop_neon_r', makeLoftSurface(glowRPts, glowStations, glowOpts), matGlow, false));
    animGroup.add(loopGlowL, loopGlowR);

    const spineGeo = bakeConvexEdgeHighlight(makeLoftSurface(spinePts, [
        { t: 0, profile: 'rect', scaleX: 0.24, scaleY: 0.11 },
        { t: 1, profile: 'rect', scaleX: 0.24, scaleY: 0.11 }
    ], { tubularSeg: lodSeg(32, 18), radialSeg: 8, normalHint: [1, 0, 0] }));
    const loopSpine = markNamedPart(makeMesh('stunt_loop_spine_truss', spineGeo, matSteel));
    animGroup.add(loopSpine);

    // 3. Radial Steel Rib Brackets along the Loop Outer Spine (driven by ribCount)
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.loopTrackW + 0.18, 0.14, 0.22, 0.018, 1, 2.5));
    for (let i = 0; i < L.ribCount; i++) {
        const t = 0.10 + (0.80 * i) / Math.max(1, L.ribCount - 1);
        const theta = t * Math.PI * 2;
        const pos = evalLoopPoint(t, 0, -(L.ribbonThick * 0.5 + 0.06));
        const rib = makeMesh(`loop_rib_bracket_${i + 1}`, ribGeo, i % 2 === 0 ? matSteelDark : matSteel);
        rib.position.set(pos[0], pos[1], pos[2]);
        rib.rotation.x = -theta;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Heavy A-Frame Support Pylons & Struts Anchored into Track Shoulders (zero floating)
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.28, 0.56, 0.024, 1, 2.4));
    const supportSpecs = [
        { tag: 'fl', t: 0.22, sgnX: -1, baseZ: 1.55 },
        { tag: 'fr', t: 0.78, sgnX: 1, baseZ: -1.55 },
        { tag: 'bl', t: 0.34, sgnX: -1, baseZ: 2.35 },
        { tag: 'br', t: 0.66, sgnX: 1, baseZ: -2.35 }
    ];
    for (const sp of supportSpecs) {
        const footX = sp.sgnX * (L.roadW * 0.5 + L.shoulderW * 0.48);
        const footY = shoulderH + 0.10;
        const footing = markNamedPart(makeMesh(`loop_footing_${sp.tag}`, footingGeo, matSteelDark));
        footing.position.set(footX, footY, sp.baseZ);
        animGroup.add(footing);

        const pTop = evalLoopPoint(sp.t, sp.sgnX * (L.loopTrackW * 0.36), -(L.ribbonThick * 0.5 + 0.05));
        const pTopInner = evalLoopPoint(sp.t, 0, spineOut);
        makeStrutBetween(`loop_pylon_main_${sp.tag}`, [footX, footY + 0.08, sp.baseZ], pTop, [0.11, 0.085], matSteel, {
            embed: 0.06, radialSeg: 8, parent: animGroup
        });
        makeStrutBetween(`loop_pylon_brace_${sp.tag}`, [footX, footY + 0.08, sp.baseZ], pTopInner, [0.075, 0.065], matSteelDark, {
            embed: 0.06, radialSeg: 8, parent: animGroup
        });
    }
    footingGeo.dispose();

    // Exit-side Checkered Finish Light Stanchions (+Z back_34 focal detail)
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 1.35, 0.16, 0.020, 1, 2.5));
    const beaconCapGeo = makeRoundedBox(0.22, 0.18, 0.22, 0.024, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.roadW * 0.5 + L.shoulderW * 0.45);
        const post = markNamedPart(makeMesh(`exit_stanchion_${tag}`, stanchionGeo, matSteelDark));
        post.position.set(sx, shoulderH + 0.64, 3.45);
        animGroup.add(post);

        const cap = makeMesh(`exit_beacon_${tag}`, beaconCapGeo, matGlow, false);
        cap.position.set(sx, shoulderH + 1.38, 3.45);
        animGroup.add(cap);
    }
    stanchionGeo.dispose();
    beaconCapGeo.dispose();

    // 5. Optional Overhead Timing Gantry & 512px Sponsor Signboard (hasGantry)
    if (hasGantry) {
        const gx = L.roadW * 0.5 + L.shoulderW * 0.45;
        const towerH = L.gantryH - shoulderH + 0.08;
        const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, towerH, 0.32, 0.026, 1, 2.5));
        const collarGeo = makeRoundedBox(0.44, 0.18, 0.44, 0.022, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tower = markNamedPart(makeMesh(`gantry_tower_${tag}`, towerGeo, matSteel));
            tower.position.set(sgn * gx, shoulderH + towerH * 0.5 - 0.04, L.gantryZ);
            animGroup.add(tower);

            const collar = makeMesh(`gantry_base_collar_${tag}`, collarGeo, matSteelDark);
            collar.position.set(sgn * gx, shoulderH + 0.06, L.gantryZ);
            animGroup.add(collar);
        }
        towerGeo.dispose();
        collarGeo.dispose();

        const beamW = gx * 2 + 0.42;
        const gantryBeam = markNamedPart(makeMesh(
            'gantry_header_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(beamW, 0.72, 0.36, 0.032, 1, 2.5)),
            matSteelDark
        ));
        gantryBeam.position.set(0, L.gantryH + 0.28, L.gantryZ);
        animGroup.add(gantryBeam);

        const signW = 3.2;
        const signH = 0.58;
        mountSurfaceDecal('decal_gantry_front', gantryBeam, matGantryDecal, [signW, signH], {
            face: '+z', surfaceOffset: 0.005, parent: animGroup
        });
        mountSurfaceDecal('decal_gantry_back', gantryBeam, matGantryDecal, [signW, signH], {
            face: '-z', surfaceOffset: 0.005, parent: animGroup
        });

        const lampGeo = makeRoundedBox(0.28, 0.14, 0.14, 0.018, 1, 2.5);
        for (const lx of [-1.75, 0, 1.75]) {
            const lamp = makeMesh(`gantry_start_lamp_${lx}`, lampGeo, matGlow, false);
            lamp.position.set(lx, L.gantryH - 0.12, L.gantryZ + 0.06);
            animGroup.add(lamp);
        }
        lampGeo.dispose();
    }

    // 6. Optional Lean Low-Poly Apex Tire-Barrier Stacks (hasTireBarriers, radialSeg=6, tubularSeg=10)
    if (hasTireBarriers) {
        const tireGeo = new THREE.TorusGeometry(L.rTire, L.rTireTube, 6, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const stackSpecs = [
            { x: -(L.roadW * 0.5 + 0.42), z: -1.05, layers: 2, tag: 'r1' },
            { x: -(L.roadW * 0.5 + 0.42), z: -0.42, layers: 3, tag: 'r2' },
            { x: -(L.roadW * 0.5 + 0.42), z: 0.22, layers: 2, tag: 'r3' },
            { x: (L.roadW * 0.5 + 0.42), z: -0.22, layers: 2, tag: 'l1' },
            { x: (L.roadW * 0.5 + 0.42), z: 0.42, layers: 3, tag: 'l2' },
            { x: (L.roadW * 0.5 + 0.42), z: 1.05, layers: 2, tag: 'l3' }
        ];
        for (const st of stackSpecs) {
            for (let ly = 0; ly < st.layers; ly++) {
                const matT = ly === st.layers - 1 && st.layers === 3 ? matKerbA : matTire;
                const tire = makeMesh(`tire_barrier_${st.tag}_${ly + 1}`, tireGeo, matT);
                tire.position.set(st.x, shoulderH + L.rTireTube * 0.88 + ly * (L.rTireTube * 1.72), st.z);
                animGroup.add(tire);
            }
        }
        tireGeo.dispose();
    }

    // 7. Standardized Modular Track Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([baseDeck], { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([loopRibbon, loopSpine], { name: 'col_stunt_loop_envelope', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}