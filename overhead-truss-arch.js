// Asset: overhead_truss_arch | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m Steel Overhead Truss Arch Bridge Span (static_diorama, gridSnap: 6.0, alignMode: locked)
// Double-chord parabolic steel arches, Warren cross-bracing, recessed drains, and clearance gantry sign.

export const meta = {
    id: 'overhead_truss_arch',
    name: 'Overhead Truss Arch',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'tiling_surface', 'overhead_clearance'],
    sceneTags: ['bridge', 'truss', 'arch', 'overhead', 'steel', 'civil_engineering', 'modular', 'road'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'steel_riveted', options: ['steel_riveted', 'vermilion_span', 'industrial_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.2 },
        bayCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasOverheadSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Riveted Steel Arch', values: { colorway: 'steel_riveted', accentColor: '', archHeight: 3.4, bayCount: 4, hasOverheadSign: true, nightMode: false } },
        compact_min: { label: 'Low-Profile 3-Bay', values: { colorway: 'steel_riveted', accentColor: '', archHeight: 2.8, bayCount: 3, hasOverheadSign: false, nightMode: false } },
        grand_max: { label: 'High Vermilion 6-Bay', values: { colorway: 'vermilion_span', accentColor: '', archHeight: 4.2, bayCount: 6, hasOverheadSign: true, nightMode: false } },
        night_or_state: { label: 'Night Iron Beacon Span', values: { colorway: 'industrial_iron', accentColor: '#FF9E2C', archHeight: 3.6, bayCount: 5, hasOverheadSign: true, nightMode: true } },
        alt_silhouette: { label: 'Open Vermilion Arch', values: { colorway: 'vermilion_span', accentColor: '#00E5FF', archHeight: 3.8, bayCount: 4, hasOverheadSign: false, nightMode: false } }
    },
    relatedAssets: ['suspension_bridge_tower', 'stone_viaduct_arch', 'highway_tunnel_portal', 'steel_girder_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steel_riveted', 'vermilion_span', 'industrial_iron'], 'steel_riveted');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.8, 4.2, 3.4);
    const bayCount = clampInt(options.bayCount, 3, 6, 4);
    const hasOverheadSign = options.hasOverheadSign !== undefined ? Boolean(options.hasOverheadSign) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, bayCount, hasOverheadSign, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        steel_riveted: { truss: '#586A7D', trim: '#3A4552', road: '#2E333B', curb: '#8B929E', stripe: '#F2C94C', hardware: '#B8C4D0', glow: '#FF9E2C' },
        vermilion_span: { truss: '#B84233', trim: '#4A2B29', road: '#2C313A', curb: '#9A948A', stripe: '#F5E6C8', hardware: '#C4CDD6', glow: '#FF9E2C' },
        industrial_iron: { truss: '#3D444E', trim: '#252A32', road: '#262B33', curb: '#767D88', stripe: '#E8A838', hardware: '#A9B6C4', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.steel_riveted;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 4.2,
        curbW: 0.72,
        girderH: 0.34,
        deckH: 0.16,
        deckTopY: 0.50,
        curbH: 0.20,
        curbTopY: 0.70,
        trussX: 2.50,
        archSpanHalf: 2.76,
        archRise: archHeight,
        innerDrop: 0.48,
        rOuterChord: 0.088,
        rInnerChord: 0.068,
        rPost: 0.052,
        rDiag: 0.040,
        rCross: 0.056,
        rWind: 0.032,
        bayCount,
        hasOverheadSign
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matRoad = makeMat('mat_bridge_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.89, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matCurb = makeMat('mat_bridge_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matTruss = makeMat('mat_bridge_truss', 'primary_surface', {
        color: pal.truss, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78, microTexture: true, microKind: 'metal'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.38, hdrMetalness: 0.72
    });
    const matHardware = makeMat('mat_bridge_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStripe = makeMat('mat_bridge_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.64, metalness: 0.02
    });
    const matBeacon = makeMat('mat_bridge_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const clearanceMeters = (L.curbTopY + L.archRise - L.innerDrop - 0.58 - L.deckTopY).toFixed(1);
    const matSignDecal = makeCanvasDecal('mat_clearance_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E8A838';
        ctx.fillRect(8, 8, w - 16, 22);
        ctx.fillRect(8, h - 30, w - 16, 22);
        ctx.fillStyle = '#1E242B';
        for (let sx = -24; sx < w + 24; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, 8); ctx.lineTo(sx + 18, 8);
            ctx.lineTo(sx + 6, 30); ctx.lineTo(sx - 12, 30);
            ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 30); ctx.lineTo(sx + 18, h - 30);
            ctx.lineTo(sx + 6, h - 8); ctx.lineTo(sx - 12, h - 8);
            ctx.closePath(); ctx.fill();
        }
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`CLEARANCE ${clearanceMeters}M`, w * 0.5, h * 0.44, w - 56);
        ctx.fillStyle = '#E8A838';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText(`TRUSS ARCH SPAN · ${bayCount} BAY`, w * 0.5, h * 0.69, w - 64);
    }, {
        width: 512, height: 256, roughness: 0.46, metalness: 0.10,
        transparent: false, nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steel_riveted;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_truss) matByName.mat_bridge_truss.color.set(p.truss);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_asphalt) matByName.mat_bridge_asphalt.color.set(p.road);
        if (matByName.mat_bridge_curb) matByName.mat_bridge_curb.color.set(p.curb);
        if (matByName.mat_bridge_stripe) matByName.mat_bridge_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_hardware) matByName.mat_bridge_hardware.color.set(p.hardware);
        if (matByName.mat_bridge_beacon) {
            matByName.mat_bridge_beacon.color.set(g);
            setDayEmissive(matByName.mat_bridge_beacon, g, 0.25);
            setNightEmissive(matByName.mat_bridge_beacon, g, 1.55);
        }
    });

    const evalOuterArchY = (z) => {
        const u = Math.max(-1, Math.min(1, z / L.archSpanHalf));
        return L.curbTopY + 0.08 + L.archRise * (1 - u * u);
    };
    const evalInnerArchY = (z) => {
        const u = Math.max(-1, Math.min(1, z / L.archSpanHalf));
        const crownDrop = L.innerDrop * (1 - u * u * 0.85);
        return Math.max(L.curbTopY + 0.08, evalOuterArchY(z) - crownDrop);
    };

    // --- 1. Under-Deck Structural Steel Girders & Roadway Deck ---
    const roadDeck = markNamedPart(makeMesh(
        'bridge_road_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matRoad
    ));
    roadDeck.position.set(0, L.girderH + L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    const underPlate = makeMesh(
        'bridge_subdeck_plate',
        makeRoundedBox(L.roadW + L.curbW * 1.88, 0.08, L.snap, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matTrim
    );
    underPlate.position.set(0, L.girderH - 0.03, 0);
    animGroup.add(underPlate);

    const mainGirderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, L.girderH - 0.04, L.snap, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const girder = markNamedPart(makeMesh(`bridge_girder_${tag}`, mainGirderGeo, matTruss));
        girder.position.set(sgn * (L.roadW * 0.5 + 0.14), (L.girderH - 0.04) * 0.5, 0);
        animGroup.add(girder);
    }
    mainGirderGeo.dispose();

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW + 0.12, 0.20, 0.18, 0.014, 1, smoothVal));
    for (const [ci, cz] of [-2.1, 0, 2.1].entries()) {
        const cb = makeMesh(`bridge_under_crossbeam_${ci + 1}`, crossBeamGeo, matTrim);
        cb.position.set(0, L.girderH * 0.48, cz);
        animGroup.add(cb);
    }
    crossBeamGeo.dispose();

    // Raised expansion joints & solid lane markings (>= 0.014m, zero polygonOffset)
    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.08, 0.016, 0.14, 0.004, 1, 2.6));
    for (const [ei, ez] of [-L.halfSnap + 0.12, L.halfSnap - 0.12].entries()) {
        const ej = markNamedPart(makeMesh(`bridge_expansion_joint_${ei + 1}`, expJointGeo, matHardware));
        ej.position.set(0, L.deckTopY + 0.007, ez);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const dashCount = 3;
    const dashLen = 1.12;
    const dashGeo = makeRoundedBox(0.14, 0.016, dashLen, 0.004, 1, 2.6);
    for (let i = 0; i < dashCount; i++) {
        const dz = -L.halfSnap + 0.5 + (i + 0.5) * ((L.snap - 1.0) / dashCount);
        const dash = makeMesh(`bridge_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.deckTopY + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    // --- 2. Curbs, Recessed Drains, Guardrails & Twin Overhead Truss Arches ---
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.48, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.09, L.snap, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    const railPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.44, 0.065, 0.009, 1, smoothVal));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.24, 0.42, 0.018, 1, smoothVal));
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.20, 0.24, 0.012, 1, smoothVal));
    const catEyeGeo = makeRoundedBox(0.075, 0.022, 0.075, 0.006, 1, 2.6);
    const tubeSeg = lodSeg(18, 10);
    const strutSeg = lodSeg(6, 5);

    const bayZ = [];
    for (let i = 0; i <= bayCount; i++) {
        bayZ.push(-L.archSpanHalf + (i / bayCount) * (L.archSpanHalf * 2));
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.roadW * 0.5 + L.curbW * 0.5);
        const curbMesh = markNamedPart(makeMesh(
            `bridge_curb_${tag}`,
            makeRoundedBox(L.curbW, L.deckH + L.curbH, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
            matCurb
        ));
        curbMesh.position.set(curbX, L.girderH + (L.deckH + L.curbH) * 0.5, 0);
        animGroup.add(curbMesh);

        const edgeLine = makeMesh(
            `bridge_edge_line_${tag}`,
            makeRoundedBox(0.09, 0.015, L.snap - 0.44, 0.003, 1, 2.6),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.20), L.deckTopY + 0.0075, 0);
        animGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`bridge_drain_${tag}`, drainGeo, matHardware));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckTopY - 0.018, sgn * 1.35);
        animGroup.add(drain);

        for (const [ri, rz] of [-1.8, 0, 1.8].entries()) {
            const ce = makeMesh(`bridge_cateye_${tag}_${ri + 1}`, catEyeGeo, matBeacon, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.07), L.deckTopY + 0.011, rz);
            animGroup.add(ce);
        }

        // Low steel safety guardrail along inner curb edge
        const railX = sgn * (L.roadW * 0.5 + 0.14);
        for (const [pi, pz] of [-2.2, 0, 2.2].entries()) {
            const rp = makeMesh(`bridge_rail_post_${tag}_${pi + 1}`, railPostGeo, matTrim);
            rp.position.set(railX, L.curbTopY + 0.20, pz);
            animGroup.add(rp);
        }
        const railBeam = markNamedPart(makeMesh(`bridge_guardrail_${tag}`, railGeo, matHardware));
        railBeam.position.set(railX - sgn * 0.036, L.curbTopY + 0.34, 0);
        animGroup.add(railBeam);

        // Lower horizontal steel tie-chord along curb top
        const tieX = sgn * L.trussX;
        const tieY = L.curbTopY + 0.075;
        const tieChord = markNamedPart(makeMesh(
            `truss_tie_chord_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.15, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] })),
            matTruss
        ));
        tieChord.position.set(tieX, tieY, 0);
        animGroup.add(tieChord);

        // Heavy abutment steel shoes at both arch springings
        for (const [si, sz] of [-L.archSpanHalf, L.archSpanHalf].entries()) {
            const shoe = markNamedPart(makeMesh(`truss_abutment_shoe_${tag}_${si + 1}`, shoeGeo, matTrim));
            shoe.position.set(tieX, L.curbTopY + 0.10, sz);
            animGroup.add(shoe);
        }

        // Curved upper & inner arch chords
        const outerPts = [];
        const innerPts = [];
        for (let k = 0; k <= 12; k++) {
            const t = k / 12;
            const z = -L.archSpanHalf + t * (L.archSpanHalf * 2);
            outerPts.push([tieX, evalOuterArchY(z), z]);
            innerPts.push([tieX, evalInnerArchY(z), z]);
        }
        const outerChordGeo = bakeConvexEdgeHighlight(makeTaperedTube(outerPts, L.rOuterChord, {
            profile: 'rect', tubularSeg: tubeSeg, radialSeg: 4, aspect: 1.12, normalHint: [1, 0, 0]
        }));
        const outerChord = markNamedPart(makeMesh(`truss_outer_arch_${tag}`, outerChordGeo, matTruss));
        animGroup.add(outerChord);

        const innerChordGeo = bakeConvexEdgeHighlight(makeTaperedTube(innerPts, L.rInnerChord, {
            profile: 'rect', tubularSeg: tubeSeg, radialSeg: 4, aspect: 1.05, normalHint: [1, 0, 0]
        }));
        const innerChord = markNamedPart(makeMesh(`truss_inner_arch_${tag}`, innerChordGeo, matTrim));
        animGroup.add(innerChord);

        // Vertical stanchions, gusset plates & Warren diagonal web struts
        for (let i = 1; i < bayCount; i++) {
            const z = bayZ[i];
            const yTop = evalOuterArchY(z);
            const yIn = evalInnerArchY(z);

            makeStrutBetween(`truss_vertical_${tag}_${i}`, [tieX, tieY, z], [tieX, yTop, z], L.rPost, matTruss, {
                embed: 0.03, radialSeg: strutSeg, parent: animGroup
            });

            const gTop = makeMesh(`truss_gusset_top_${tag}_${i}`, gussetGeo, matHardware);
            gTop.position.set(tieX, yTop - 0.02, z);
            animGroup.add(gTop);

            const gBot = makeMesh(`truss_gusset_bot_${tag}_${i}`, gussetGeo, matTrim);
            gBot.position.set(tieX, tieY + 0.02, z);
            animGroup.add(gBot);

            // Inner arch rib clamp collar
            if (yTop - yIn > 0.24) {
                const clampNode = makeMesh(`truss_inner_collar_${tag}_${i}`, gussetGeo, matHardware);
                clampNode.scale.set(0.86, 0.72, 0.82);
                clampNode.position.set(tieX, yIn, z);
                animGroup.add(clampNode);
            }
        }

        for (let i = 0; i < bayCount; i++) {
            const zA = bayZ[i];
            const zB = bayZ[i + 1];
            const yTopA = evalOuterArchY(zA);
            const yTopB = evalOuterArchY(zB);
            const yInA = evalInnerArchY(zA);
            const yInB = evalInnerArchY(zB);
            const xOff = sgn * 0.014;
            const flip = i % 2 === 0;

            // Main Warren diagonal between tie-chord and inner arch
            const p0 = flip ? [tieX + xOff, tieY + 0.04, zA] : [tieX + xOff, yInA, zA];
            const p1 = flip ? [tieX + xOff, yInB, zB] : [tieX + xOff, tieY + 0.04, zB];
            makeStrutBetween(`truss_diag_main_${tag}_${i + 1}`, p0, p1, L.rDiag, matTrim, {
                embed: 0.03, radialSeg: strutSeg, parent: animGroup
            });

            // Crown web diagonal between inner arch and outer arch
            if (yTopA - yInA > 0.16 || yTopB - yInB > 0.16) {
                const q0 = flip ? [tieX - xOff, yInA, zA] : [tieX - xOff, yTopA, zA];
                const q1 = flip ? [tieX - xOff, yTopB, zB] : [tieX - xOff, yInB, zB];
                makeStrutBetween(`truss_diag_crown_${tag}_${i + 1}`, q0, q1, L.rDiag * 0.82, matHardware, {
                    embed: 0.025, radialSeg: strutSeg, parent: animGroup
                });
            }
        }
    }
    drainGeo.dispose(); railGeo.dispose(); railPostGeo.dispose(); shoeGeo.dispose(); gussetGeo.dispose(); catEyeGeo.dispose();

    // Asymmetric civil-engineering electrical junction box + conduit on +X front abutment
    const jBox = markNamedPart(makeMesh(
        'bridge_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.34, 0.24, 0.014, 1, smoothVal)),
        matHardware
    ));
    jBox.position.set(L.trussX - 0.14, L.curbTopY + 0.38, 2.52);
    animGroup.add(jBox);
    makeStrutBetween('bridge_junction_conduit', [L.trussX - 0.14, L.curbTopY + 0.22, 2.52], [L.trussX - 0.14, L.curbTopY - 0.02, 2.52], 0.022, matTrim, {
        embed: 0.02, radialSeg: 6, parent: animGroup
    });

    // --- 3. Overhead Transverse Portal Beams & Top X-Wind Bracing ---
    const portalStations = [];
    const minPortalY = L.deckTopY + 2.45;
    for (let i = 1; i < bayCount; i++) {
        const z = bayZ[i];
        const yTop = evalOuterArchY(z);
        if (yTop >= minPortalY) {
            portalStations.push({ z, yTop, yIn: evalInnerArchY(z) });
        }
    }
    if (portalStations.length === 0) {
        portalStations.push({ z: 0, yTop: evalOuterArchY(0), yIn: evalInnerArchY(0) });
    }

    for (let pi = 0; pi < portalStations.length; pi++) {
        const st = portalStations[pi];
        const beamTop = markNamedPart(makeMesh(
            `overhead_portal_beam_${pi + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trussX * 2 + 0.12, 0.14, 0.16, 0.014, 1, smoothVal)),
            matTruss
        ));
        beamTop.position.set(0, st.yTop - 0.03, st.z);
        animGroup.add(beamTop);

        // Corner knee braces stiffening left & right arch portals
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `overhead_knee_brace_${pi + 1}_${tag}`,
                [sgn * L.trussX, st.yIn, st.z],
                [sgn * (L.trussX - 0.62), st.yTop - 0.03, st.z],
                L.rDiag * 0.9,
                matTrim,
                { embed: 0.03, radialSeg: strutSeg, parent: animGroup }
            );
        }

        // Top lateral X-wind bracing between consecutive overhead portal beams (offset in Y to prevent coplanar Z-fighting)
        if (pi < portalStations.length - 1) {
            const next = portalStations[pi + 1];
            const yA = st.yTop - 0.03;
            const yB = next.yTop - 0.03;
            makeStrutBetween(
                `overhead_wind_x1_${pi + 1}`,
                [-L.trussX + 0.08, yA + 0.018, st.z],
                [L.trussX - 0.08, yB + 0.018, next.z],
                L.rWind,
                matHardware,
                { embed: 0.03, radialSeg: strutSeg, parent: animGroup }
            );
            makeStrutBetween(
                `overhead_wind_x2_${pi + 1}`,
                [L.trussX - 0.08, yA - 0.018, st.z],
                [-L.trussX + 0.08, yB - 0.018, next.z],
                L.rWind,
                matHardware,
                { embed: 0.03, radialSeg: strutSeg, parent: animGroup }
            );
        }
    }

    // --- 4. Optional Overhead Clearance Gantry Sign & Navigation Beacons ---
    const crownY = evalOuterArchY(0);
    if (hasOverheadSign) {
        const signW = 2.10;
        const signH = 0.56;
        const signD = 0.12;
        const signY = crownY - L.innerDrop - 0.22;

        // Ensure central overhead beam exists for sign suspension
        const hasCenterPortal = portalStations.some((p) => Math.abs(p.z) < 0.05);
        if (!hasCenterPortal) {
            const centerBeam = markNamedPart(makeMesh(
                'overhead_sign_carrier_beam',
                bakeConvexEdgeHighlight(makeRoundedBox(L.trussX * 2 + 0.12, 0.13, 0.14, 0.012, 1, smoothVal)),
                matTruss
            ));
            centerBeam.position.set(0, crownY - 0.03, 0);
            animGroup.add(centerBeam);
        }

        const signFrame = markNamedPart(makeMesh(
            'overhead_clearance_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.016, 1, smoothVal)),
            matTrim
        ));
        signFrame.position.set(0, signY, 0);
        animGroup.add(signFrame);

        mountSurfaceDecal('overhead_sign_front_decal', signFrame, matSignDecal, [signW * 0.90, signH * 0.84], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        mountSurfaceDecal('overhead_sign_back_decal', signFrame, matSignDecal, [signW * 0.90, signH * 0.84], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Twin vertical suspension hangers & navigation beacon lamps
        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.065, 0], [0.072, 0.025], [0.055, 0.055], [0, 0.055]], lodSeg(10, 6));
        const beaconLensGeo = makeLatheProfile([[0, 0], [0.048, 0], [0.052, 0.045], [0.036, 0.082], [0, 0.095]], lodSeg(10, 6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hx = sgn * 0.72;
            makeStrutBetween(`overhead_sign_hanger_${tag}`, [hx, signY + signH * 0.45, 0], [hx, crownY - 0.02, 0], 0.028, matHardware, {
                embed: 0.03, radialSeg: 6, parent: animGroup
            });

            const bBase = makeMesh(`overhead_beacon_base_${tag}`, beaconBaseGeo, matTrim);
            bBase.position.set(hx, signY + signH * 0.5 - 0.008, 0);
            animGroup.add(bBase);

            const bLens = markNamedPart(makeMesh(`overhead_beacon_lens_${tag}`, beaconLensGeo, matBeacon, false));
            bLens.position.set(hx, signY + signH * 0.5 + 0.042, 0);
            animGroup.add(bLens);
        }
        beaconBaseGeo.dispose();
        beaconLensGeo.dispose();
    }

    // --- 5. Sockets & Analytical Colliders (Preserving Open Drive-Through Tunnel) ---
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('overhead_mount', animGroup, [0, crownY - 0.08, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0], halfExtents: [L.roadW * 0.5 + L.curbW, L.deckTopY * 0.5, L.halfSnap], layer: 'terrain'
    });
    const sideArchH = L.curbH + L.archRise;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_truss_arch_${tag}`, type: 'box', parentNode: animGroup,
            center: [sgn * (L.roadW * 0.5 + L.curbW * 0.5), L.deckTopY + sideArchH * 0.5, 0],
            halfExtents: [L.curbW * 0.5, sideArchH * 0.5, L.halfSnap], layer: 'architecture'
        });
    }
    addCollider({
        name: 'col_overhead_portal', type: 'box', parentNode: animGroup,
        center: [0, crownY - L.innerDrop * 0.45, 0],
        halfExtents: [L.roadW * 0.5, L.innerDrop * 0.55 + 0.12, 1.45], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}