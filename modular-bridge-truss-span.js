// Asset: modular_bridge_truss_span | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13, 6.0m grid-locked modular steel Warren truss bridge span)
// Rig: static_diorama | Sockets: entry_port, exit_port | Colliders: deck + side trusses + overhead portal

export const meta = {
    id: 'modular_bridge_truss_span',
    name: 'Modular Bridge Truss Span',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'modular_bridge_6m', 'tiling_surface'],
    sceneTags: ['bridge', 'truss', 'span', 'steel', 'modular', 'infrastructure', 'road'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'golden_gate_red', 'weathered_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trussHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.2, step: 0.2 },
        trussBays: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasOverheadBracing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Steel Warren Truss', values: { colorway: 'industrial_steel', accentColor: '', trussHeight: 2.4, trussBays: 3, hasOverheadBracing: true, nightMode: false } },
        compact_min: { label: 'Compact Pony Truss', values: { colorway: 'industrial_steel', accentColor: '', trussHeight: 1.8, trussBays: 2, hasOverheadBracing: false, nightMode: false } },
        grand_max: { label: 'Heavy Crimson Span', values: { colorway: 'golden_gate_red', accentColor: '', trussHeight: 3.2, trussBays: 4, hasOverheadBracing: true, nightMode: false } },
        night_or_state: { label: 'Night Iron Crossing', values: { colorway: 'weathered_iron', accentColor: '#FF9E2C', trussHeight: 2.6, trussBays: 3, hasOverheadBracing: true, nightMode: true } },
        alt_silhouette: { label: 'Open-Top 4-Bay Span', values: { colorway: 'golden_gate_red', accentColor: '#00E5FF', trussHeight: 2.2, trussBays: 4, hasOverheadBracing: false, nightMode: false } }
    },
    relatedAssets: ['modular_bridge_stone_pier', 'modular_bridge_approach_ramp', 'modular_highway_tunnel_portal', 'modular_railway_viaduct_span'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'golden_gate_red', 'weathered_iron'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trussHeight = clamp(options.trussHeight, 1.8, 3.2, 2.4);
    const trussBays = clampInt(options.trussBays, 2, 4, 3);
    const hasOverheadBracing = options.hasOverheadBracing !== undefined ? Boolean(options.hasOverheadBracing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trussHeight, trussBays, hasOverheadBracing, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_steel: {
            truss: '#4D6B82', steelDark: '#363E47', road: '#2E333B',
            concrete: '#8D949E', stripe: '#F2C94C', brass: '#D4A24C', glow: '#FF9E2C'
        },
        golden_gate_red: {
            truss: '#C04438', steelDark: '#3A3E46', road: '#2C3138',
            concrete: '#979EA6', stripe: '#F4F1E8', brass: '#D4A24C', glow: '#FF9E2C'
        },
        weathered_iron: {
            truss: '#4B525A', steelDark: '#2E333A', road: '#272C33',
            concrete: '#7D828A', stripe: '#E5B842', brass: '#B88D48', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 4.0,
        walkwayW: 0.68,
        subDeckH: 0.28,
        deckH: 0.22,
        deckTopY: 0.50,
        curbH: 0.18,
        walkwayTopY: 0.68,
        trussX: 2.48,
        trussH: trussHeight,
        chordW: 0.20,
        chordH: 0.22,
        botChordY: 0.77,
        topChordY: 0.68 + trussHeight,
        postW: 0.16,
        halfSpanZ: 2.86,
        bays: trussBays,
        hasOverhead: hasOverheadBracing,
        rStrut: 0.062,
        rBrace: 0.042,
        rRivet: 0.022,
        rBeacon: 0.068
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matAsphalt = makeMat('mat_bridge_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matConcrete = makeMat('mat_bridge_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStripe = makeMat('mat_bridge_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02
    });
    const matTruss = makeMat('mat_bridge_truss', 'primary_surface', {
        color: pal.truss, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.78, microTexture: true, microKind: 'metal'
    });
    const matSteelDark = makeMat('mat_bridge_steel_dark', 'metal_hardware', {
        color: pal.steelDark, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBeacon = makeMat('mat_bridge_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const clearanceMeters = (L.topChordY - L.deckTopY - L.chordH * 0.5).toFixed(1);
    const matSignDecal = makeCanvasDecal('mat_bridge_clearance_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2C94C';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2C94C';
        for (let sx = 18; sx < w - 18; sx += 38) {
            ctx.beginPath();
            ctx.moveTo(sx, 14);
            ctx.lineTo(sx + 18, 14);
            ctx.lineTo(sx + 8, 34);
            ctx.lineTo(sx - 10, 34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`CLEARANCE ${clearanceMeters}M`, w * 0.5, h * 0.54, w - 48);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MAX LOAD 40T · SPAN 6M', w * 0.5, h * 0.82, w - 48);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.12, transparent: false, polygonOffset: true });

    const matPlaqueDecal = makeCanvasDecal('mat_bridge_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B241B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 12;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2D388';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPAN 06', w * 0.5, h * 0.40, w - 40);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('MAX 40T', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 160, roughness: 0.34, metalness: 0.38, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_truss) matByName.mat_bridge_truss.color.set(p.truss);
        if (matByName.mat_bridge_steel_dark) matByName.mat_bridge_steel_dark.color.set(p.steelDark);
        if (matByName.mat_bridge_asphalt) matByName.mat_bridge_asphalt.color.set(p.road);
        if (matByName.mat_bridge_concrete) matByName.mat_bridge_concrete.color.set(p.concrete);
        if (matByName.mat_bridge_stripe) matByName.mat_bridge_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_beacon) {
            matByName.mat_bridge_beacon.color.set(g);
            setDayEmissive(matByName.mat_bridge_beacon, g, 0.25);
            setNightEmissive(matByName.mat_bridge_beacon, g, 1.50);
        }
    });

    const deckGroup = makeGroup('bridge_deck_assembly');
    animGroup.add(deckGroup);

    // 1. Underside Longitudinal Box Girders & Transverse Floor Beams (y = 0.00 -> 0.28)
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, L.subDeckH, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const girder = markNamedPart(makeMesh(`bridge_girder_${tag}`, girderGeo, matSteelDark));
        girder.position.set(sgn * (L.roadW * 0.5 + 0.16), L.subDeckH * 0.5, 0);
        deckGroup.add(girder);
    }
    girderGeo.dispose();

    const floorBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW + 0.04, 0.20, 0.18, 0.014, 1, smoothVal));
    const stationZs = [];
    for (let i = 0; i <= L.bays; i++) {
        const zStation = -L.halfSpanZ + (i / L.bays) * (L.halfSpanZ * 2);
        stationZs.push(zStation);
        const fBeam = makeMesh(`bridge_floor_beam_${i + 1}`, floorBeamGeo, matSteelDark);
        fBeam.position.set(0, 0.15, zStation);
        deckGroup.add(fBeam);
    }
    floorBeamGeo.dispose();

    for (let i = 0; i < L.bays; i++) {
        const zA = stationZs[i];
        const zB = stationZs[i + 1];
        const sgn = i % 2 === 0 ? 1 : -1;
        makeStrutBetween(
            `bridge_under_brace_${i + 1}`,
            [-sgn * (L.roadW * 0.5), 0.13, zA],
            [sgn * (L.roadW * 0.5), 0.13, zB],
            0.042, matSteelDark, { embed: 0.04, radialSeg: 6, parent: deckGroup }
        );
    }

    // 2. Main Roadway Asphalt Slab & Raised Concrete Walkways (Flush z = ±3.0m seams)
    const roadDeck = markNamedPart(makeMesh(
        'bridge_road_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matAsphalt
    ));
    roadDeck.position.set(0, L.subDeckH + L.deckH * 0.5, 0);
    deckGroup.add(roadDeck);

    // Steel Expansion Joint Strips near modular bridge ends
    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.06, 0.016, 0.14, 0.004, 1, 2.6));
    for (const [idx, zSign] of [-1, 1].entries()) {
        const exp = markNamedPart(makeMesh(`bridge_expansion_joint_${idx + 1}`, expJointGeo, matSteelDark));
        exp.position.set(0, L.deckTopY + 0.008, zSign * (L.halfSnap - 0.09));
        deckGroup.add(exp);
    }
    expJointGeo.dispose();

    // Solid Road Lane Dashes (>= 0.015m, no polygonOffset)
    const dashCount = 3;
    const dashGeo = makeRoundedBox(0.14, 0.016, 0.96, 0.004, 1, 2.8);
    for (let i = 0; i < dashCount; i++) {
        const dz = -1.80 + i * 1.80;
        const dash = makeMesh(`bridge_lane_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.deckTopY + 0.008, dz);
        deckGroup.add(dash);
    }
    dashGeo.dispose();

    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.44, 0.036, 0.034, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.08, 0.024, 0.08, 0.006, 1, 2.6);
    const grPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.54, 0.075, 0.010, 1, smoothVal));
    const grRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.13, L.snap, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swH = L.deckH + L.curbH;
        const sw = markNamedPart(makeMesh(
            `bridge_walkway_${tag}`,
            makeRoundedBox(L.walkwayW, swH, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matConcrete
        ));
        sw.position.set(sgn * (L.roadW * 0.5 + L.walkwayW * 0.5), L.subDeckH + swH * 0.5, 0);
        deckGroup.add(sw);

        const edgeLine = makeMesh(
            `bridge_edge_line_${tag}`,
            makeRoundedBox(0.09, 0.015, L.snap - 0.38, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.20), L.deckTopY + 0.0075, 0);
        deckGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`bridge_scupper_${tag}`, drainGeo, matSteelDark));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckTopY - 0.018, sgn * 1.15);
        deckGroup.add(drain);

        for (const [ci, cz] of [-2.0, 0, 2.0].entries()) {
            const ce = makeMesh(`bridge_cateye_${tag}_${ci + 1}`, catEyeGeo, matBeacon, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.07), L.deckTopY + 0.012, cz);
            deckGroup.add(ce);
        }

        // Inner crash guardrail along walkway curb
        const gx = sgn * (L.roadW * 0.5 + 0.13);
        for (let i = 0; i <= L.bays; i++) {
            const post = makeMesh(`bridge_guard_post_${tag}_${i + 1}`, grPostGeo, matSteelDark);
            post.position.set(gx, L.walkwayTopY + 0.25, stationZs[i]);
            deckGroup.add(post);
        }
        const rail = markNamedPart(makeMesh(`bridge_guard_rail_${tag}`, grRailGeo, matSteelDark));
        rail.position.set(gx - sgn * 0.045, L.walkwayTopY + 0.42, 0);
        deckGroup.add(rail);
    }
    drainGeo.dispose(); catEyeGeo.dispose(); grPostGeo.dispose(); grRailGeo.dispose();

    // 3. Left & Right Steel Warren Truss Side Frames
    const chordGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chordW, L.chordH, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const vPostH = L.topChordY - L.botChordY;
    const vPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, vPostH, L.postW, 0.014, 1, smoothVal));
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.22, -0.13], [0.22, -0.13], [0.15, 0.15], [-0.15, 0.15]
    ], 0.032, 0.008, { axis: 'x', cornerRadius: 0.02, bevelSegments: 2 }));
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.022, 6);
    rivetGeo.rotateZ(Math.PI * 0.5);
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.09, 0.16, 0.014, 1, smoothVal));
    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);

    const trussGroups = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tGrp = makeGroup(`bridge_truss_${tag}`);
        animGroup.add(tGrp);
        trussGroups.push({ tag, group: tGrp });

        const tx = sgn * L.trussX;
        const botChord = markNamedPart(makeMesh(`truss_bot_chord_${tag}`, chordGeo, matTruss));
        botChord.position.set(tx, L.botChordY, 0);
        tGrp.add(botChord);

        const topChord = markNamedPart(makeMesh(`truss_top_chord_${tag}`, chordGeo, matTruss));
        topChord.position.set(tx, L.topChordY, 0);
        tGrp.add(topChord);

        for (let i = 0; i <= L.bays; i++) {
            const zPos = stationZs[i];
            const vPost = makeMesh(`truss_post_${tag}_${i + 1}`, vPostGeo, matTruss);
            vPost.position.set(tx, (L.botChordY + L.topChordY) * 0.5, zPos);
            tGrp.add(vPost);

            // Outer gusset plates + brass rivets at bottom & top joints
            for (const [ji, jy] of [L.botChordY + 0.04, L.topChordY - 0.04].entries()) {
                const gxOut = tx + sgn * (L.chordW * 0.5 + 0.018);
                const gusset = makeMesh(`truss_gusset_${tag}_${i + 1}_${ji + 1}`, gussetGeo, matSteelDark);
                gusset.position.set(gxOut, jy, zPos);
                if (ji === 1) gusset.rotation.x = Math.PI;
                tGrp.add(gusset);

                for (const rzOff of [-0.08, 0.08]) {
                    const riv = makeMesh(`truss_rivet_${tag}_${i + 1}_${ji + 1}_${rzOff > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
                    riv.position.set(gxOut + sgn * 0.018, jy, zPos + rzOff);
                    tGrp.add(riv);
                }
            }

            if (!L.hasOverhead) {
                // Pony-truss outer knee-braces anchored from outer walkway edge to vertical post
                makeStrutBetween(
                    `truss_knee_brace_${tag}_${i + 1}`,
                    [sgn * (L.roadW * 0.5 + L.walkwayW - 0.06), L.walkwayTopY + 0.02, zPos],
                    [tx - sgn * 0.02, L.botChordY + vPostH * 0.42, zPos],
                    0.044, matSteelDark, { embed: 0.03, radialSeg: 6, parent: tGrp }
                );
            }
        }

        // Warren alternating diagonal web struts
        for (let i = 0; i < L.bays; i++) {
            const zA = stationZs[i];
            const zB = stationZs[i + 1];
            const riseForward = i % 2 === 0;
            const pStart = [tx, riseForward ? L.botChordY : L.topChordY, zA];
            const pEnd = [tx, riseForward ? L.topChordY : L.botChordY, zB];
            makeStrutBetween(`truss_diag_${tag}_${i + 1}`, pStart, pEnd, L.rStrut, matTruss, {
                embed: 0.045, radialSeg: 8, parent: tGrp
            });
        }

        // Navigation beacons at ends of top chord when open-top pony truss
        if (!L.hasOverhead) {
            for (const [bi, bz] of [-L.halfSpanZ, L.halfSpanZ].entries()) {
                const bBase = makeMesh(`truss_beacon_base_${tag}_${bi + 1}`, beaconBaseGeo, matBrass);
                bBase.position.set(tx, L.topChordY + L.chordH * 0.5 + 0.035, bz);
                tGrp.add(bBase);
                const bDome = makeMesh(`truss_beacon_light_${tag}_${bi + 1}`, beaconDomeGeo, matBeacon, false);
                bDome.position.set(tx, L.topChordY + L.chordH * 0.5 + 0.11, bz);
                tGrp.add(bDome);
            }
            const midZ = stationZs[Math.floor(L.bays * 0.5)];
            const plaquePlate = makeMesh(`truss_plaque_plate_${tag}`, makeRoundedBox(0.04, 0.24, 0.36, 0.008, 1, 2.5), matBrass);
            plaquePlate.position.set(tx + sgn * (L.postW * 0.5 + 0.022), (L.botChordY + L.topChordY) * 0.5, midZ);
            tGrp.add(plaquePlate);
            mountSurfaceDecal(`truss_plaque_decal_${tag}`, plaquePlate, matPlaqueDecal, [0.30, 0.19], {
                face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045
            });
        }
    }
    chordGeo.dispose(); vPostGeo.dispose(); gussetGeo.dispose(); rivetGeo.dispose();

    // 4. Overhead Portal Bracing, X-Struts, Clearance Signs & Corner Beacons
    let overheadGroup = null;
    if (L.hasOverhead) {
        overheadGroup = makeGroup('bridge_overhead_portal');
        animGroup.add(overheadGroup);

        const portalSpanW = L.trussX * 2 - L.chordW + 0.08;
        const portalBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(portalSpanW, 0.17, 0.15, 0.014, 1, smoothVal));
        const signHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.92, 0.56, 0.10, 0.014, 1, smoothVal));

        for (let i = 0; i <= L.bays; i++) {
            const zPos = stationZs[i];
            const pBeam = markNamedPart(makeMesh(`overhead_portal_beam_${i + 1}`, portalBeamGeo, matTruss));
            pBeam.position.set(0, L.topChordY, zPos);
            overheadGroup.add(pBeam);

            // Corner gusset knee-struts under portal beam
            for (const sgn of [-1, 1]) {
                makeStrutBetween(
                    `overhead_knee_${i + 1}_${sgn > 0 ? 'l' : 'r'}`,
                    [sgn * (L.trussX - 0.04), L.topChordY - 0.44, zPos],
                    [sgn * (L.trussX - 0.56), L.topChordY - 0.02, zPos],
                    0.042, matSteelDark, { embed: 0.035, radialSeg: 6, parent: overheadGroup }
                );
            }
        }
        portalBeamGeo.dispose();

        // Crossing roof X-braces offset vertically by 0.018m to prevent coplanar intersection
        for (let i = 0; i < L.bays; i++) {
            const zA = stationZs[i];
            const zB = stationZs[i + 1];
            makeStrutBetween(
                `overhead_xbrace_a_${i + 1}`,
                [-L.trussX + 0.06, L.topChordY + 0.012, zA],
                [L.trussX - 0.06, L.topChordY + 0.012, zB],
                L.rBrace, matSteelDark, { embed: 0.04, radialSeg: 6, parent: overheadGroup }
            );
            makeStrutBetween(
                `overhead_xbrace_b_${i + 1}`,
                [L.trussX - 0.06, L.topChordY - 0.012, zA],
                [-L.trussX + 0.06, L.topChordY - 0.012, zB],
                L.rBrace, matSteelDark, { embed: 0.04, radialSeg: 6, parent: overheadGroup }
            );
        }

        // Front (+Z) & Rear (-Z) Clearance Gantry Signs + 512px Decals
        for (const [si, zSign] of [1, -1].entries()) {
            const sTag = zSign > 0 ? 'front' : 'rear';
            const signHost = markNamedPart(makeMesh(`overhead_clearance_sign_${sTag}`, signHousingGeo, matSteelDark));
            signHost.position.set(0, L.topChordY, zSign * (L.halfSpanZ + 0.08));
            overheadGroup.add(signHost);
            mountSurfaceDecal(`overhead_clearance_decal_${sTag}`, signHost, matSignDecal, [1.82, 0.48], {
                face: zSign > 0 ? '+z' : '-z', surfaceOffset: 0.0045
            });

            // Corner navigation beacons on portal tops
            for (const sgn of [-1, 1]) {
                const cTag = sgn > 0 ? 'l' : 'r';
                const bBase = makeMesh(`portal_beacon_base_${sTag}_${cTag}`, beaconBaseGeo, matBrass);
                bBase.position.set(sgn * L.trussX, L.topChordY + L.chordH * 0.5 + 0.035, zSign * L.halfSpanZ);
                overheadGroup.add(bBase);
                const bDome = makeMesh(`portal_beacon_light_${sTag}_${cTag}`, beaconDomeGeo, matBeacon, false);
                bDome.position.set(sgn * L.trussX, L.topChordY + L.chordH * 0.5 + 0.11, zSign * L.halfSpanZ);
                overheadGroup.add(bDome);
            }
        }
        signHousingGeo.dispose();
    }
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    // 5. Modular Road Port Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(deckGroup, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    for (const item of trussGroups) {
        addAutoCollider(item.group, { name: `col_truss_${item.tag}`, type: 'box', parentNode: animGroup, layer: 'architecture' });
    }
    if (overheadGroup) {
        addAutoCollider(overheadGroup, { name: 'col_truss_overhead', type: 'box', parentNode: animGroup, layer: 'architecture' });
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