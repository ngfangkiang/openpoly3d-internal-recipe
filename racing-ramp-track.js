// Asset: racing_ramp_track | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m Motorsport Launch Ramp Track with Apex Kerbs, Truss Supports, Tire Stacks & Launch Gantry

export const meta = {
    id: 'racing_ramp_track',
    name: 'Racing Ramp Track',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_8m', 'tiling_surface', 'jump_ramp'],
    sceneTags: ['racing', 'ramp', 'track', 'motorsport', 'jump', 'stunt', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_grand_prix', options: ['apex_grand_prix', 'neon_cyber_circuit', 'rally_tarmac'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.0, max: 2.2, step: 0.2 },
        chevronCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasLaunchGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Apex Grand Prix Ramp', values: { colorway: 'apex_grand_prix', accentColor: '', rampHeight: 1.6, chevronCount: 3, hasLaunchGantry: true, nightMode: false } },
        compact_min: { label: 'Low Rally Jump', values: { colorway: 'rally_tarmac', accentColor: '', rampHeight: 1.0, chevronCount: 2, hasLaunchGantry: false, nightMode: false } },
        grand_max: { label: 'Pro Stunt Mega Ramp', values: { colorway: 'apex_grand_prix', accentColor: '', rampHeight: 2.2, chevronCount: 4, hasLaunchGantry: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Launch', values: { colorway: 'neon_cyber_circuit', accentColor: '#00E5FF', rampHeight: 1.6, chevronCount: 4, hasLaunchGantry: true, nightMode: true } },
        alt_silhouette: { label: 'Open High Tarmac Ramp', values: { colorway: 'rally_tarmac', accentColor: '#FF9E2C', rampHeight: 2.0, chevronCount: 3, hasLaunchGantry: false, nightMode: false } }
    },
    relatedAssets: ['racing_straight_track', 'racing_banked_curve', 'racing_boost_pad_track', 'formula_apex_racer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_grand_prix', 'neon_cyber_circuit', 'rally_tarmac'], 'apex_grand_prix');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampHeight = clamp(options.rampHeight, 1.0, 2.2, 1.6);
    const chevronCount = clampInt(options.chevronCount, 2, 4, 3);
    const hasLaunchGantry = options.hasLaunchGantry !== undefined ? Boolean(options.hasLaunchGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rampHeight, chevronCount, hasLaunchGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_grand_prix: {
            asphalt: '#2E333B', concrete: '#7D8591', kerbA: '#D6383E', kerbB: '#F4F6F9',
            chevron: '#FFB81C', metal: '#B8C4D0', darkSteel: '#3A414A', tire: '#23272E', glow: '#FF9E2C'
        },
        neon_cyber_circuit: {
            asphalt: '#1C212B', concrete: '#363E4D', kerbA: '#00E5FF', kerbB: '#1E2633',
            chevron: '#FF3B6B', metal: '#788699', darkSteel: '#262D38', tire: '#1B1F26', glow: '#00E5FF'
        },
        rally_tarmac: {
            asphalt: '#3A3E45', concrete: '#8E887E', kerbA: '#E57A25', kerbB: '#EFE8DC',
            chevron: '#F2C94C', metal: '#9EA8B2', darkSteel: '#444B54', tire: '#282B30', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_grand_prix;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        baseH: 0.14,
        deckH: 0.22,
        slabThick: 0.20,
        rampH: rampHeight,
        zRampStart: -2.4,
        tSplit: 0.35,
        roadW: 5.2,
        kerbW: 0.36,
        barrierW: 0.26,
        bevel: 0.014,
        gantryZ: 1.55,
        gantryClearH: 3.1,
        rTireOuter: 0.22,
        rTireTube: 0.095,
        chevronCount,
        hasLaunchGantry
    });

    const rampRun = L.halfSnap - L.zRampStart;
    const quadA = L.rampH / (L.tSplit * (2 - L.tSplit));
    const evalRampY = (z) => {
        if (z <= L.zRampStart) return L.deckH;
        const t = Math.min(1, Math.max(0, (z - L.zRampStart) / rampRun));
        const h = t <= L.tSplit
            ? quadA * t * t
            : quadA * L.tSplit * (2 * t - L.tSplit);
        return L.deckH + h;
    };
    const evalRampSlope = (z) => {
        if (z <= L.zRampStart) return 0;
        const t = Math.min(1, Math.max(0, (z - L.zRampStart) / rampRun));
        return t <= L.tSplit ? (2 * quadA * t) / rampRun : (2 * quadA * L.tSplit) / rampRun;
    };
    const evalRampPitch = (z) => -Math.atan(evalRampSlope(z));
    const exitPitchRad = evalRampPitch(L.halfSnap);

    const matAsphalt = makeMat('mat_ramp_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_ramp_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.85, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matKerbA = makeMat('mat_ramp_kerb_a', 'primary_surface', {
        color: pal.kerbA, roughness: 0.48, metalness: 0.04
    });
    const matKerbB = makeMat('mat_ramp_kerb_b', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.50, metalness: 0.04
    });
    const matChevron = makeMat('mat_ramp_chevron', 'cloth_accent', {
        color: pal.chevron, roughness: 0.44, metalness: 0.06
    });
    const matMetal = makeMat('mat_ramp_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matDarkSteel = makeMat('mat_ramp_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matTire = makeMat('mat_ramp_tire', 'secondary_trim', {
        color: pal.tire, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_ramp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_gantry_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        const sq = 20;
        for (let x = 0; x < w; x += sq) {
            ctx.fillStyle = ((x / sq) % 2 === 0) ? '#F4F6F9' : '#1E232B';
            ctx.fillRect(x, 0, sq, 18);
            ctx.fillRect(x, h - 18, sq, 18);
        }
        ctx.fillStyle = pal.kerbA;
        ctx.fillRect(0, 18, w, 10);
        ctx.fillRect(0, h - 28, w, 10);
        ctx.fillStyle = '#FFB81C';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX JUMP ZONE', w * 0.5, h * 0.44, w - 48);
        ctx.fillStyle = '#F4F6F9';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('FULL THROTTLE  >>>  LAUNCH', w * 0.5, h * 0.74, w - 48);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.06, transparent: false });

    const markerDecalMat = makeCanvasDecal('mat_marker_board_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F4F6F9';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D6383E';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1E232B';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JUMP', w * 0.5, h * 0.38, w - 36);
        ctx.fillStyle = '#D6383E';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('>>>', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_grand_prix;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ramp_asphalt) matByName.mat_ramp_asphalt.color.set(p.asphalt);
        if (matByName.mat_ramp_concrete) matByName.mat_ramp_concrete.color.set(p.concrete);
        if (matByName.mat_ramp_kerb_a) matByName.mat_ramp_kerb_a.color.set(p.kerbA);
        if (matByName.mat_ramp_kerb_b) matByName.mat_ramp_kerb_b.color.set(p.kerbB);
        if (matByName.mat_ramp_chevron) matByName.mat_ramp_chevron.color.set(p.chevron);
        if (matByName.mat_ramp_metal) matByName.mat_ramp_metal.color.set(p.metal);
        if (matByName.mat_ramp_dark_steel) matByName.mat_ramp_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_ramp_tire) matByName.mat_ramp_tire.color.set(p.tire);
        if (matByName.mat_ramp_glow) {
            matByName.mat_ramp_glow.color.set(g);
            setDayEmissive(matByName.mat_ramp_glow, g, 0.25);
            setNightEmissive(matByName.mat_ramp_glow, g, 1.55);
        }
    });

    // 1. Concrete Foundation Plinth (strict 8.0m x 8.0m grid lock, flush z = ±4.0m)
    const basePlinth = markNamedPart(makeMesh(
        'ramp_base_plinth',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcrete
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    // 2. Sculpted Asphalt Launch Ramp Deck (C1 smooth transition -> linear launch lip)
    const deckSamples = 14;
    const zMin = -L.halfSnap + L.bevel;
    const zMax = L.halfSnap - L.bevel;
    const deckPts = [];
    for (let i = 0; i <= deckSamples; i++) {
        const z = zMin + (i / deckSamples) * (zMax - zMin);
        const yBot = Math.max(L.baseH - 0.04, evalRampY(z) - L.slabThick);
        deckPts.push([z, yBot]);
    }
    for (let i = deckSamples; i >= 0; i--) {
        const z = zMin + (i / deckSamples) * (zMax - zMin);
        deckPts.push([z, evalRampY(z)]);
    }
    const rampDeckGeo = makeBeveledExtrude(deckPts, L.roadW - L.bevel * 2, L.bevel, { axis: 'x', bevelSegments: 2 });
    const rampDeck = markNamedPart(makeMesh('ramp_asphalt_deck', rampDeckGeo, matAsphalt));
    animGroup.add(rampDeck);

    // Steel launch-lip edge cap at z = +4.0m
    const lipCap = markNamedPart(makeMesh(
        'ramp_launch_lip_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roadW + L.kerbW * 2, 0.06, 0.14, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['z'] })),
        matMetal
    ));
    lipCap.position.set(0, L.deckH + L.rampH - 0.025, L.halfSnap - 0.07);
    lipCap.rotation.x = exitPitchRad;
    animGroup.add(lipCap);

    // 3. Structural Steel Under-Ramp Support Frame & Rear Abutment (Back-3/4 Hero Detail)
    const pierXs = [-2.25, 0, 2.25];
    const pierZs = [0.6, 2.1, 3.65];
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.08, 0.32, 0.012, 1, 2.5));
    for (let iz = 0; iz < pierZs.length; iz++) {
        const pz = pierZs[iz];
        const topY = evalRampY(pz) - L.slabThick + 0.04;
        for (let ix = 0; ix < pierXs.length; ix++) {
            const px = pierXs[ix];
            const col = makeMesh(`ramp_support_pier_${iz}_${ix}`, makeStrutBetween(
                `pier_geo_${iz}_${ix}`, [px, L.baseH - 0.02, pz], [px, topY, pz], [0.095, 0.085], matDarkSteel, { embed: 0.02, radialSeg: 8 }
            ).geometry, matDarkSteel);
            animGroup.add(col);
            const pad = makeMesh(`ramp_pier_pad_${iz}_${ix}`, footPadGeo, matMetal);
            pad.position.set(px, L.baseH + 0.03, pz);
            animGroup.add(pad);
        }
        // Horizontal cross-beam tying the 3 piers together
        const beamY = Math.max(L.baseH + 0.25, topY - 0.14);
        makeStrutBetween(`ramp_crossbeam_${iz}`, [-2.25, beamY, pz], [2.25, beamY, pz], 0.065, matMetal, { embed: 0.04, radialSeg: 8, parent: animGroup });
    }
    footPadGeo.dispose();

    // Diagonal X-bracing on the exposed rear bay (z = 3.65) for crisp back-3/4 silhouette
    const rearTopY = evalRampY(3.65) - L.slabThick - 0.04;
    if (rearTopY > L.baseH + 0.45) {
        makeStrutBetween('ramp_rear_brace_l1', [-2.25, L.baseH + 0.12, 3.65], [0, rearTopY, 3.65], 0.042, matMetal, { embed: 0.03, radialSeg: 6, parent: animGroup });
        makeStrutBetween('ramp_rear_brace_l2', [0, L.baseH + 0.12, 3.65], [-2.25, rearTopY, 3.65], 0.042, matMetal, { embed: 0.03, radialSeg: 6, parent: animGroup });
        makeStrutBetween('ramp_rear_brace_r1', [0, L.baseH + 0.12, 3.65], [2.25, rearTopY, 3.65], 0.042, matMetal, { embed: 0.03, radialSeg: 6, parent: animGroup });
        makeStrutBetween('ramp_rear_brace_r2', [2.25, L.baseH + 0.12, 3.65], [0, rearTopY, 3.65], 0.042, matMetal, { embed: 0.03, radialSeg: 6, parent: animGroup });
    }
    // Longitudinal truss diagonals under the left/right edges
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * 2.25;
        makeStrutBetween(`ramp_side_diag_1_${tag}`, [px, L.baseH + 0.10, 0.6], [px, evalRampY(2.1) - L.slabThick, 2.1], 0.045, matDarkSteel, { embed: 0.03, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`ramp_side_diag_2_${tag}`, [px, L.baseH + 0.10, 2.1], [px, evalRampY(3.65) - L.slabThick, 3.65], 0.045, matDarkSteel, { embed: 0.03, radialSeg: 6, parent: animGroup });
    }

    // 4. Recessed Entry Storm Drains on Flat Apron
    const drainGeo = makeRecessedPanel(0.42, 0.055, 0.56, 0.045, 0.038, 0.006, { upAxis: '+y' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drain = markNamedPart(makeMesh(`ramp_entry_drain_${tag}`, drainGeo, matMetal));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.34), L.deckH - 0.018, -3.25);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // 5. Raised Solid Launch Chevrons (>= 0.016m thick, no polygonOffset)
    const chevWingGeo = makeRoundedBox(1.18, 0.018, 0.28, 0.005, 1, 2.6);
    for (let i = 0; i < L.chevronCount; i++) {
        const frac = (i + 0.55) / (L.chevronCount + 0.25);
        const cz = -1.6 + frac * 4.85;
        const cy = evalRampY(cz);
        const pitch = evalRampPitch(cz);
        const chevPivot = new THREE.Group();
        chevPivot.name = `ramp_chevron_grp_${i + 1}`;
        chevPivot.position.set(0, cy + 0.009, cz);
        chevPivot.rotation.x = pitch;
        animGroup.add(chevPivot);

        for (const sgn of [-1, 1]) {
            const wing = makeMesh(`ramp_chevron_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, chevWingGeo, matChevron);
            wing.position.set(sgn * 0.44, 0, -0.18);
            wing.rotation.y = sgn * -0.46;
            chevPivot.add(wing);
        }
    }
    chevWingGeo.dispose();

    // 6. Alternating Apex Kerbs, Sloped Concrete Side Barriers, Guardrails & LED Reflectors
    const kerbCount = 8;
    const kerbSegZ = L.snap / kerbCount;
    const kerbGeo = makeRoundedBox(L.kerbW, 0.14, kerbSegZ + 0.03, 0.014, 1, 2.5);
    const catEyeGeo = makeRoundedBox(0.10, 0.026, 0.16, 0.006, 1, 2.5);

    // Barrier side wall profile following ramp contour
    const barrierPts = [];
    for (let i = 0; i <= deckSamples; i++) {
        const z = zMin + (i / deckSamples) * (zMax - zMin);
        barrierPts.push([z, L.baseH - 0.03]);
    }
    for (let i = deckSamples; i >= 0; i--) {
        const z = zMin + (i / deckSamples) * (zMax - zMin);
        barrierPts.push([z, evalRampY(z) + 0.52]);
    }
    const barrierGeo = makeBeveledExtrude(barrierPts, L.barrierW - L.bevel * 2, L.bevel, { axis: 'x', bevelSegments: 2 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const kerbX = sgn * (L.roadW * 0.5 + L.kerbW * 0.5 - 0.01);
        for (let k = 0; k < kerbCount; k++) {
            const kz = -L.halfSnap + (k + 0.5) * kerbSegZ;
            const ky = evalRampY(kz);
            const kerb = makeMesh(`ramp_kerb_${tag}_${k + 1}`, kerbGeo, k % 2 === 0 ? matKerbA : matKerbB);
            kerb.position.set(kerbX, ky - 0.035, kz);
            kerb.rotation.x = evalRampPitch(kz);
            animGroup.add(kerb);
        }

        // Solid contoured barrier wall
        const barX = sgn * (L.roadW * 0.5 + L.kerbW + L.barrierW * 0.5 - 0.01);
        const barrier = markNamedPart(makeMesh(`ramp_barrier_wall_${tag}`, barrierGeo, matConcrete));
        barrier.position.set(barX, 0, 0);
        animGroup.add(barrier);

        // Brushed steel upper guardrail running along barrier crest
        const railX = barX - sgn * 0.02;
        const railStops = [-3.9, -2.4, -0.4, 1.8, 3.9];
        for (let r = 0; r < railStops.length - 1; r++) {
            const z0 = railStops[r];
            const z1 = railStops[r + 1];
            makeStrutBetween(
                `ramp_guardrail_top_${tag}_${r + 1}`,
                [railX, evalRampY(z0) + 0.72, z0],
                [railX, evalRampY(z1) + 0.72, z1],
                0.042, matMetal, { embed: 0.02, radialSeg: 8, parent: animGroup }
            );
        }
        for (let r = 0; r < railStops.length; r++) {
            const pz = railStops[r];
            const py = evalRampY(pz);
            makeStrutBetween(
                `ramp_rail_post_${tag}_${r + 1}`,
                [railX, py + 0.44, pz],
                [railX, py + 0.75, pz],
                0.034, matDarkSteel, { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
        }

        // Localized LED shoulder reflectors along the ramp
        for (const rz of [-3.2, -1.4, 0.4, 2.2, 3.6]) {
            const ry = evalRampY(rz);
            const ce = makeMesh(`ramp_led_marker_${tag}_${rz}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.14), ry + 0.014, rz);
            ce.rotation.x = evalRampPitch(rz);
            animGroup.add(ce);
        }
    }
    kerbGeo.dispose();
    catEyeGeo.dispose();

    // 7. Lean Low-Poly Tire Barrier Stacks (Outer Track Margins, radialSeg: 7, tubularSeg: 10)
    const tireGeo = new THREE.TorusGeometry(L.rTireOuter, L.rTireTube, 7, 10);
    tireGeo.rotateX(Math.PI * 0.5);
    const tireZs = [-2.9, -1.9, -0.9, 2.7, 3.45];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * 3.55;
        for (let i = 0; i < tireZs.length; i++) {
            const tz = tireZs[i];
            for (let tier = 0; tier < 2; tier++) {
                const tire = makeMesh(
                    `ramp_tire_${tag}_${i + 1}_${tier + 1}`,
                    tireGeo,
                    tier === 1 && i % 2 === 0 ? matKerbA : matTire
                );
                tire.position.set(tx, L.baseH + L.rTireTube * (1 + tier * 1.82) - 0.015, tz);
                animGroup.add(tire);
            }
        }
    }
    tireGeo.dispose();

    // 8. Asymmetric Trackside Jump-Marker Board (Right Shoulder Hero Accent)
    const markerZ = -1.65;
    const markerX = -3.45;
    makeStrutBetween('marker_post_a', [markerX, L.baseH - 0.02, markerZ - 0.22], [markerX, L.baseH + 1.48, markerZ - 0.22], 0.036, matDarkSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
    makeStrutBetween('marker_post_b', [markerX, L.baseH - 0.02, markerZ + 0.22], [markerX, L.baseH + 1.48, markerZ + 0.22], 0.036, matDarkSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
    const markerBoard = markNamedPart(makeMesh(
        'ramp_marker_board',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.76, 0.06, 0.012, 1, 2.5)),
        matDarkSteel
    ));
    markerBoard.position.set(markerX, L.baseH + 1.25, markerZ);
    markerBoard.rotation.y = 0.26;
    animGroup.add(markerBoard);
    mountSurfaceDecal('ramp_marker_decal_front', markerBoard, markerDecalMat, [0.68, 0.68], { face: '-z', surfaceOffset: 0.0045 });
    mountSurfaceDecal('ramp_marker_decal_back', markerBoard, markerDecalMat, [0.68, 0.68], { face: '+z', surfaceOffset: 0.0045 });

    // 9. Optional Overhead Motorsport Launch Gantry (`hasLaunchGantry` structure knob)
    if (L.hasLaunchGantry) {
        const gz = L.gantryZ;
        const gTopY = evalRampY(gz) + L.gantryClearH;
        const gSpanX = 3.55;
        const gDepth = 0.42;
        const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.12, 0.72, 0.016, 1, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gx = sgn * gSpanX;
            const plate = makeMesh(`gantry_baseplate_${tag}`, basePlateGeo, matDarkSteel);
            plate.position.set(gx, L.baseH + 0.05, gz);
            animGroup.add(plate);

            // Twin vertical lattice columns per side
            makeStrutBetween(`gantry_col_f_${tag}`, [gx, L.baseH + 0.04, gz - gDepth * 0.5], [gx, gTopY + 0.48, gz - gDepth * 0.5], 0.065, matMetal, { embed: 0.02, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`gantry_col_b_${tag}`, [gx, L.baseH + 0.04, gz + gDepth * 0.5], [gx, gTopY + 0.48, gz + gDepth * 0.5], 0.065, matMetal, { embed: 0.02, radialSeg: 8, parent: animGroup });

            // Lattice cross-braces up each tower
            const levels = 4;
            const stepY = (gTopY - L.baseH - 0.1) / levels;
            for (let lv = 0; lv < levels; lv++) {
                const y0 = L.baseH + 0.15 + lv * stepY;
                const y1 = y0 + stepY;
                const zA = lv % 2 === 0 ? gz - gDepth * 0.5 : gz + gDepth * 0.5;
                const zB = lv % 2 === 0 ? gz + gDepth * 0.5 : gz - gDepth * 0.5;
                makeStrutBetween(`gantry_brace_${tag}_${lv + 1}`, [gx, y0, zA], [gx, y1, zB], 0.028, matDarkSteel, { embed: 0.02, radialSeg: 6, parent: animGroup });
            }
        }
        basePlateGeo.dispose();

        // Overhead horizontal truss chords
        makeStrutBetween('gantry_chord_bot_f', [-gSpanX, gTopY, gz - gDepth * 0.5], [gSpanX, gTopY, gz - gDepth * 0.5], 0.055, matMetal, { embed: 0.04, radialSeg: 8, parent: animGroup });
        makeStrutBetween('gantry_chord_bot_b', [-gSpanX, gTopY, gz + gDepth * 0.5], [gSpanX, gTopY, gz + gDepth * 0.5], 0.055, matMetal, { embed: 0.04, radialSeg: 8, parent: animGroup });
        makeStrutBetween('gantry_chord_top_f', [-gSpanX, gTopY + 0.46, gz - gDepth * 0.5], [gSpanX, gTopY + 0.46, gz - gDepth * 0.5], 0.055, matMetal, { embed: 0.04, radialSeg: 8, parent: animGroup });
        makeStrutBetween('gantry_chord_top_b', [-gSpanX, gTopY + 0.46, gz + gDepth * 0.5], [gSpanX, gTopY + 0.46, gz + gDepth * 0.5], 0.055, matMetal, { embed: 0.04, radialSeg: 8, parent: animGroup });

        // Overhead 512px Motorsport Banner Sign Box (Double-sided for Front-3/4 & Back-3/4)
        const signBox = markNamedPart(makeMesh(
            'gantry_sign_board',
            bakeConvexEdgeHighlight(makeRoundedBox(5.2, 0.92, 0.16, 0.018, 1, 2.5)),
            matDarkSteel
        ));
        signBox.position.set(0, gTopY + 0.24, gz);
        animGroup.add(signBox);
        mountSurfaceDecal('gantry_sign_front', signBox, signDecalMat, [4.96, 0.80], { face: '-z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('gantry_sign_back', signBox, signDecalMat, [4.96, 0.80], { face: '+z', surfaceOffset: 0.0045 });

        // Twin Gantry Floodlight Housings + Localized Night Emissive Lenses
        const lampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.22, 0.26, 0.016, 1, 2.5));
        const lampLensGeo = makeRoundedBox(0.38, 0.14, 0.04, 0.008, 1, 2.5);
        for (const lx of [-1.85, 0, 1.85]) {
            const housing = makeMesh(`gantry_lamp_housing_${lx}`, lampBodyGeo, matDarkSteel);
            housing.position.set(lx, gTopY + 0.78, gz - 0.16);
            housing.rotation.x = 0.42;
            animGroup.add(housing);

            const lens = makeMesh(`gantry_lamp_lens_${lx}`, lampLensGeo, matGlow, false);
            lens.position.set(lx, gTopY + 0.72, gz - 0.27);
            lens.rotation.x = 0.42;
            animGroup.add(lens);
        }
        lampBodyGeo.dispose();
        lampLensGeo.dispose();
    }

    // 10. Modular Track Ports & Analytical OBB Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH + L.rampH, L.halfSnap], [exitPitchRad, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_ramp_base', type: 'box', parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0], halfExtents: [L.halfSnap, L.baseH * 0.5, L.halfSnap], layer: 'terrain'
    });
    const rampMidY = L.deckH + L.rampH * 0.5 - L.slabThick * 0.5;
    const rampChordLen = Math.hypot(rampRun, L.rampH);
    const rampAvgPitch = -Math.atan2(L.rampH, rampRun);
    addCollider({
        name: 'col_ramp_slope', type: 'box', parentNode: animGroup,
        center: [0, rampMidY, (L.zRampStart + L.halfSnap) * 0.5],
        rot: [rampAvgPitch, 0, 0],
        halfExtents: [L.roadW * 0.5 + L.kerbW, L.slabThick * 0.5, rampChordLen * 0.5],
        layer: 'terrain'
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_barrier_${sgn > 0 ? 'l' : 'r'}`, type: 'box', parentNode: animGroup,
            center: [sgn * (L.roadW * 0.5 + L.kerbW + L.barrierW * 0.5), (L.deckH + L.rampH * 0.5 + 0.52) * 0.5, 0],
            halfExtents: [L.barrierW * 0.5, (L.deckH + L.rampH * 0.5 + 0.52) * 0.5, L.halfSnap],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}