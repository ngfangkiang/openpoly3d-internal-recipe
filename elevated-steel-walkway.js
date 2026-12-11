// Asset: elevated_steel_walkway | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: #13 road_track_bridge | Rig: static_diorama | 6.0m Modular Elevated Steel Truss Walkway
export const meta = {
    id: 'elevated_steel_walkway',
    name: 'Elevated Steel Walkway',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'elevated_catwalk', 'pedestrian_overpass'],
    sceneTags: ['bridge', 'walkway', 'steel', 'catwalk', 'industrial', 'elevated', 'overpass', 'truss', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'hazard_yellow', 'cyber_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.6, max: 3.2, step: 0.4 },
        trussBays: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasOverheadGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Industrial Truss Span', values: { colorway: 'industrial_steel', accentColor: '', deckHeight: 2.4, trussBays: 3, hasOverheadGantry: true, nightMode: false } },
        compact_min: { label: 'Low Open Catwalk', values: { colorway: 'industrial_steel', accentColor: '', deckHeight: 1.6, trussBays: 2, hasOverheadGantry: false, nightMode: false } },
        grand_max: { label: 'High Hazard Overpass', values: { colorway: 'hazard_yellow', accentColor: '', deckHeight: 3.2, trussBays: 4, hasOverheadGantry: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Skywalk', values: { colorway: 'cyber_slate', accentColor: '#00E5FF', deckHeight: 2.4, trussBays: 4, hasOverheadGantry: true, nightMode: true } },
        alt_silhouette: { label: 'Open Hazard Walkway', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', deckHeight: 2.8, trussBays: 3, hasOverheadGantry: false, nightMode: false } }
    },
    relatedAssets: ['steel_walkway_stair_tower', 'industrial_pipe_bridge', 'pedestrian_skybridge_ramp', 'modular_truss_support_pier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'hazard_yellow', 'cyber_slate'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckHeight = clamp(options.deckHeight, 1.6, 3.2, 2.4);
    const trussBays = clampInt(options.trussBays, 2, 4, 3);
    const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckHeight, trussBays, hasOverheadGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_steel: {
            steel: '#687686',
            grating: '#3E4650',
            rail: '#E2A829',
            hardware: '#30363F',
            concrete: '#8A8F96',
            glow: '#FF9E2C'
        },
        hazard_yellow: {
            steel: '#49525E',
            grating: '#323842',
            rail: '#F2B705',
            hardware: '#262B33',
            concrete: '#929188',
            glow: '#FF9E2C'
        },
        cyber_slate: {
            steel: '#3C4656',
            grating: '#252B36',
            rail: '#5E728A',
            hardware: '#1E232C',
            concrete: '#5A616D',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        walkW: 2.36,
        girderW: 0.22,
        girderH: 0.34,
        flangeH: 0.055,
        deckY: deckHeight,
        deckH: 0.16,
        railH: 1.08,
        gantryH: 2.42,
        pierW: 0.28,
        pierD: 0.28,
        footW: 0.58,
        footH: 0.22,
        footD: 0.58,
        pierZ: 2.05,
        bays: trussBays,
        hasGantry: hasOverheadGantry,
        smooth: roleProfile.smoothness || 2.45
    });

    const matConcrete = makeMat('mat_walkway_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matGrating = makeMat('mat_walkway_grating', 'primary_surface', {
        color: pal.grating, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_walkway_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matRail = makeMat('mat_walkway_rail', 'secondary_trim', {
        color: pal.rail, roughness: 0.40, metalness: 0.26, hdrMetalness: 0.46
    });
    const matHardware = makeMat('mat_walkway_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLamp = makeMat('mat_walkway_lamp', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_walkway_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, h * 0.22);
        ctx.fillRect(0, h * 0.78, w, h * 0.22);
        ctx.fillStyle = '#1D2228';
        for (let i = -2; i < 12; i++) {
            const x0 = i * (w * 0.12);
            ctx.beginPath();
            ctx.moveTo(x0, 0);
            ctx.lineTo(x0 + w * 0.06, 0);
            ctx.lineTo(x0 + w * 0.02, h * 0.22);
            ctx.lineTo(x0 - w * 0.04, h * 0.22);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.78);
            ctx.lineTo(x0 + w * 0.06, h * 0.78);
            ctx.lineTo(x0 + w * 0.02, h);
            ctx.lineTo(x0 - w * 0.04, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WALKWAY B-04', w * 0.5, h * 0.43, w * 0.88);
        ctx.fillStyle = '#F2B705';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MAX LOAD 500 KG/M2 · 6.0M SPAN', w * 0.5, h * 0.63, w * 0.88);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_walkway_concrete) matByName.mat_walkway_concrete.color.set(p.concrete);
        if (matByName.mat_walkway_grating) matByName.mat_walkway_grating.color.set(p.grating);
        if (matByName.mat_walkway_steel) matByName.mat_walkway_steel.color.set(p.steel);
        if (matByName.mat_walkway_rail) matByName.mat_walkway_rail.color.set(p.rail);
        if (matByName.mat_walkway_hardware) matByName.mat_walkway_hardware.color.set(p.hardware);
        if (matByName.mat_walkway_lamp) {
            matByName.mat_walkway_lamp.color.set(g);
            setDayEmissive(matByName.mat_walkway_lamp, g, 0.25);
            setNightEmissive(matByName.mat_walkway_lamp, g, 1.45);
        }
    });

    const girderCenterX = L.walkW * 0.5 + L.girderW * 0.5 + 0.008;
    const girderBotY = L.deckY - L.girderH;
    const webH = L.girderH - L.flangeH * 2;
    const deckCenterY = L.deckY - L.deckH * 0.5;

    // 1. Primary 6.0m Steel Grating Deck & Recessed Grate Bays
    const deckSlab = markNamedPart(makeMesh(
        'walkway_deck_slab',
        makeRoundedBox(L.walkW, L.deckH, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matGrating
    ));
    deckSlab.position.set(0, deckCenterY, 0);
    animGroup.add(deckSlab);

    const bayLen = L.snap / L.bays;
    const grateGeo = makeRecessedPanel(L.walkW - 0.42, 0.044, bayLen - 0.26, 0.06, 0.028, 0.005, { upAxis: '+y' });
    for (let i = 0; i < L.bays; i++) {
        const bz = -L.halfSnap + (i + 0.5) * bayLen;
        const grate = makeMesh(`walkway_grate_bay_${i + 1}`, grateGeo, matHardware);
        grate.position.set(0, L.deckY - 0.014, bz);
        animGroup.add(grate);
    }
    grateGeo.dispose();

    const expJointGeo = makeRoundedBox(L.walkW - 0.08, 0.018, 0.14, 0.004, 1, L.smooth);
    for (const [idx, jz] of [-L.halfSnap + 0.09, 0, L.halfSnap - 0.09].entries()) {
        const joint = makeMesh(`walkway_expansion_joint_${idx + 1}`, expJointGeo, matSteel);
        joint.position.set(0, L.deckY + 0.009, jz);
        animGroup.add(joint);
    }
    expJointGeo.dispose();

    const edgeCurbGeo = makeRoundedBox(0.09, 0.018, L.snap, 0.004, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = makeMesh(`walkway_edge_curb_${tag}`, edgeCurbGeo, matRail);
        curb.position.set(sgn * (L.walkW * 0.5 - 0.075), L.deckY + 0.009, 0);
        animGroup.add(curb);
    }
    edgeCurbGeo.dispose();

    // 2. Longitudinal I-Beam Girders & Underside Transverse Floor Beams
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.girderW, L.flangeH, L.snap, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const webGeo = makeRoundedBox(0.08, webH, L.snap, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const stiffGeo = makeRoundedBox(L.girderW - 0.03, webH - 0.006, 0.045, 0.005, 1, L.smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * girderCenterX;

        const topFlange = markNamedPart(makeMesh(`girder_top_flange_${tag}`, flangeGeo, matSteel));
        topFlange.position.set(gx, L.deckY - L.flangeH * 0.5, 0);
        animGroup.add(topFlange);

        const botFlange = makeMesh(`girder_bot_flange_${tag}`, flangeGeo, matSteel);
        botFlange.position.set(gx, girderBotY + L.flangeH * 0.5, 0);
        animGroup.add(botFlange);

        const web = makeMesh(`girder_web_${tag}`, webGeo, matHardware);
        web.position.set(gx, girderBotY + L.flangeH + webH * 0.5, 0);
        animGroup.add(web);

        for (let i = 0; i <= L.bays; i++) {
            const sz = -2.72 + (i / L.bays) * 5.44;
            const stiff = makeMesh(`girder_stiffener_${tag}_${i + 1}`, stiffGeo, matSteel);
            stiff.position.set(gx, girderBotY + L.flangeH + webH * 0.5, sz);
            animGroup.add(stiff);
        }
    }
    flangeGeo.dispose();
    webGeo.dispose();
    stiffGeo.dispose();

    const floorBeamGeo = makeRoundedBox(L.walkW + 0.08, 0.14, 0.12, 0.008, 1, L.smooth);
    for (let i = 0; i <= L.bays; i++) {
        const fz = -2.72 + (i / L.bays) * 5.44;
        const fBeam = makeMesh(`underside_crossbeam_${i + 1}`, floorBeamGeo, matHardware);
        fBeam.position.set(0, L.deckY - L.deckH - 0.06, fz);
        animGroup.add(fBeam);
    }
    floorBeamGeo.dispose();

    // 3. Support Pier Bents, Concrete Footings, Anchor Bolts & X-Bracing
    const colH = Math.max(0.4, girderBotY - L.footH + 0.03);
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.024, 1, L.smooth));
    const basePlateGeo = makeRoundedBox(0.42, 0.045, 0.42, 0.008, 1, L.smooth);
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, colH, L.pierD, 0.018, 1, L.smooth));
    const boltGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.04, 6);
    const bentTieGeo = makeRoundedBox(girderCenterX * 2 - L.pierW + 0.06, 0.18, 0.16, 0.012, 1, L.smooth);

    for (const [bIdx, pz] of [-L.pierZ, L.pierZ].entries()) {
        const bTag = bIdx === 0 ? 'rear' : 'front';
        const tieY = Math.max(L.footH + 0.28, girderBotY - 0.16);
        const tie = markNamedPart(makeMesh(`pier_tie_beam_${bTag}`, bentTieGeo, matSteel));
        tie.position.set(0, tieY, pz);
        animGroup.add(tie);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * girderCenterX;

            const foot = markNamedPart(makeMesh(`pier_footing_${bTag}_${tag}`, footGeo, matConcrete));
            foot.position.set(px, L.footH * 0.5, pz);
            animGroup.add(foot);

            const bPlate = makeMesh(`pier_baseplate_${bTag}_${tag}`, basePlateGeo, matHardware);
            bPlate.position.set(px, L.footH + 0.012, pz);
            animGroup.add(bPlate);

            for (const bx of [-0.15, 0.15]) {
                for (const bz of [-0.15, 0.15]) {
                    const bolt = makeMesh(`pier_bolt_${bTag}_${tag}_${bx}_${bz}`, boltGeo, matSteel);
                    bolt.position.set(px + bx, L.footH + 0.042, pz + bz);
                    animGroup.add(bolt);
                }
            }

            const col = markNamedPart(makeMesh(`pier_column_${bTag}_${tag}`, colGeo, matSteel));
            col.position.set(px, L.footH + colH * 0.5, pz);
            animGroup.add(col);
        }

        const braceBotY = L.footH + 0.16;
        const braceTopY = tieY - 0.04;
        makeStrutBetween(
            `pier_xbrace_a_${bTag}`,
            [-girderCenterX + 0.06, braceBotY, pz - 0.032],
            [girderCenterX - 0.06, braceTopY, pz - 0.032],
            0.042, matHardware, { embed: 0.02, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `pier_xbrace_b_${bTag}`,
            [girderCenterX - 0.06, braceBotY, pz + 0.032],
            [-girderCenterX + 0.06, braceTopY, pz + 0.032],
            0.042, matHardware, { embed: 0.02, radialSeg: 8, parent: animGroup }
        );
    }
    footGeo.dispose();
    basePlateGeo.dispose();
    colGeo.dispose();
    boltGeo.dispose();
    bentTieGeo.dispose();

    // 4. Side Safety Truss, Stanchions, Kickplates, Handrails & Guide LEDs
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, L.railH + 0.04, 0.085, 0.012, 1, L.smooth));
    const gussetGeo = makeRoundedBox(0.14, 0.12, 0.14, 0.010, 1, L.smooth);
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.075, L.snap, 0.022, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const midRailGeo = makeRoundedBox(0.055, 0.055, L.snap, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const kickGeo = makeRoundedBox(0.036, 0.14, L.snap, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const lampHousingGeo = makeRoundedBox(0.042, 0.065, 0.34, 0.008, 1, L.smooth);
    const lampLensGeo = makeRoundedBox(0.024, 0.034, 0.28, 0.005, 1, L.smooth);

    const postZList = [];
    for (let i = 0; i <= L.bays; i++) {
        postZList.push(-2.72 + (i / L.bays) * 5.44);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * girderCenterX;

        const topRail = markNamedPart(makeMesh(`handrail_top_${tag}`, topRailGeo, matRail));
        topRail.position.set(rx, L.deckY + L.railH, 0);
        animGroup.add(topRail);

        const midRail = makeMesh(`handrail_mid_${tag}`, midRailGeo, matSteel);
        midRail.position.set(rx, L.deckY + L.railH * 0.54, 0);
        animGroup.add(midRail);

        const kick = makeMesh(`walkway_kickplate_${tag}`, kickGeo, matRail);
        kick.position.set(rx - sgn * 0.062, L.deckY + 0.085, 0);
        animGroup.add(kick);

        for (let i = 0; i < postZList.length; i++) {
            const pz = postZList[i];
            const post = makeMesh(`truss_stanchion_${tag}_${i + 1}`, postGeo, matSteel);
            post.position.set(rx, L.deckY + L.railH * 0.5 - 0.01, pz);
            animGroup.add(post);

            const gusset = makeMesh(`stanchion_gusset_${tag}_${i + 1}`, gussetGeo, matHardware);
            gusset.position.set(rx, L.deckY + 0.045, pz);
            animGroup.add(gusset);
        }

        for (let i = 0; i < L.bays; i++) {
            const z0 = postZList[i];
            const z1 = postZList[i + 1];
            const even = i % 2 === 0;
            const yBot = L.deckY + 0.12;
            const yTop = L.deckY + L.railH - 0.08;
            makeStrutBetween(
                `side_truss_diag_${tag}_${i + 1}`,
                [rx, even ? yBot : yTop, z0],
                [rx, even ? yTop : yBot, z1],
                0.032, matHardware, { embed: 0.018, radialSeg: 8, parent: animGroup }
            );

            const midZ = (z0 + z1) * 0.5;
            const lHouse = makeMesh(`step_lamp_housing_${tag}_${i + 1}`, lampHousingGeo, matHardware);
            lHouse.position.set(rx - sgn * 0.088, L.deckY + 0.10, midZ);
            animGroup.add(lHouse);

            const lLens = makeMesh(`step_lamp_lens_${tag}_${i + 1}`, lampLensGeo, matLamp, false);
            lLens.position.set(rx - sgn * 0.106, L.deckY + 0.10, midZ);
            animGroup.add(lLens);
        }
    }
    postGeo.dispose();
    gussetGeo.dispose();
    topRailGeo.dispose();
    midRailGeo.dispose();
    kickGeo.dispose();
    lampHousingGeo.dispose();
    lampLensGeo.dispose();

    // 5. Industrial Signage Plaques + 512px Canvas Decals
    const plaqueGeo = makeRoundedBox(0.038, 0.42, 0.88, 0.008, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plaque = markNamedPart(makeMesh(`walkway_sign_plaque_${tag}`, plaqueGeo, matHardware));
        plaque.position.set(sgn * (girderCenterX + L.girderW * 0.5 + 0.012), L.deckY + 0.58, 0);
        animGroup.add(plaque);
        mountSurfaceDecal(`walkway_sign_face_${tag}`, plaque, matSignDecal, [0.80, 0.36], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }
    plaqueGeo.dispose();

    // 6. Optional Overhead Gantry Portal Frames, Cable Tray & Downlights
    if (L.hasGantry) {
        const gantryTopY = L.deckY + L.gantryH;
        const uprightH = L.gantryH - L.railH + 0.08;
        const gPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, uprightH, 0.11, 0.014, 1, L.smooth));
        const gCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(girderCenterX * 2 + 0.14, 0.14, 0.14, 0.016, 1, L.smooth));
        const fixtureGeo = makeRoundedBox(0.46, 0.07, 0.16, 0.012, 1, L.smooth);
        const fixtureLensGeo = makeRoundedBox(0.38, 0.028, 0.11, 0.006, 1, L.smooth);

        for (const [gIdx, gz] of [-1.62, 1.62].entries()) {
            const gTag = gIdx === 0 ? 'rear' : 'front';
            const cross = markNamedPart(makeMesh(`gantry_arch_beam_${gTag}`, gCrossGeo, matSteel));
            cross.position.set(0, gantryTopY, gz);
            animGroup.add(cross);

            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const gx = sgn * girderCenterX;
                const up = makeMesh(`gantry_upright_${gTag}_${tag}`, gPostGeo, matSteel);
                up.position.set(gx, L.deckY + L.railH + uprightH * 0.5 - 0.04, gz);
                animGroup.add(up);

                makeStrutBetween(
                    `gantry_kneebrace_${gTag}_${tag}`,
                    [gx - sgn * 0.04, gantryTopY - 0.44, gz],
                    [gx - sgn * 0.46, gantryTopY - 0.04, gz],
                    0.036, matRail, { embed: 0.018, radialSeg: 8, parent: animGroup }
                );
            }

            const fix = markNamedPart(makeMesh(`gantry_downlight_${gTag}`, fixtureGeo, matHardware));
            fix.position.set(0, gantryTopY - 0.095, gz);
            animGroup.add(fix);

            const fLens = makeMesh(`gantry_downlight_lens_${gTag}`, fixtureLensGeo, matLamp, false);
            fLens.position.set(0, gantryTopY - 0.132, gz);
            animGroup.add(fLens);
        }

        const trayGeo = makeRoundedBox(0.24, 0.08, L.snap, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
        const cableTray = markNamedPart(makeMesh('gantry_cable_tray_r', trayGeo, matHardware));
        cableTray.position.set(-(girderCenterX - 0.34), gantryTopY + 0.10, 0);
        animGroup.add(cableTray);

        const conduitGeo = makeRoundedBox(0.075, 0.075, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
        const conduit = makeMesh('gantry_conduit_l', conduitGeo, matRail);
        conduit.position.set(girderCenterX - 0.24, gantryTopY + 0.095, 0);
        animGroup.add(conduit);

        gPostGeo.dispose();
        gCrossGeo.dispose();
        fixtureGeo.dispose();
        fixtureLensGeo.dispose();
        trayGeo.dispose();
        conduitGeo.dispose();
    }

    // 7. Modular Connection Ports & Walkable Architecture Colliders
    addSocket('entry_port', animGroup, [0, L.deckY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_walkway_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckY - L.girderH * 0.5, 0],
        halfExtents: [girderCenterX + L.girderW * 0.5, L.girderH * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_railing_l', type: 'box', parentNode: animGroup,
        center: [girderCenterX, L.deckY + L.railH * 0.5, 0],
        halfExtents: [0.09, L.railH * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_railing_r', type: 'box', parentNode: animGroup,
        center: [-girderCenterX, L.deckY + L.railH * 0.5, 0],
        halfExtents: [0.09, L.railH * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_rear', type: 'box', parentNode: animGroup,
        center: [0, girderBotY * 0.5, -L.pierZ],
        halfExtents: [girderCenterX + L.footW * 0.5, girderBotY * 0.5, L.footD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_front', type: 'box', parentNode: animGroup,
        center: [0, girderBotY * 0.5, L.pierZ],
        halfExtents: [girderCenterX + L.footW * 0.5, girderBotY * 0.5, L.footD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}