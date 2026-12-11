// Asset: underwater_trench_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 6m modular deep-sea trench bridge with twin abutment footings, armored curbs, beveled pressure-rib arches, optional acrylic viewing dome, and bioluminescent guide beacons.

export const meta = {
    id: 'underwater_trench_bridge',
    name: 'Underwater Trench Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'bridge_span'],
    sceneTags: ['bridge', 'underwater', 'trench', 'abyssal', 'tunnel', 'modular', 'ocean', 'steel'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_steel', options: ['abyssal_steel', 'atlantean_brass', 'hadal_research'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.85, step: 0.25 },
        trussBays: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasPressureDome: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Abyssal Pressure Span', values: { colorway: 'abyssal_steel', accentColor: '', archHeight: 2.35, trussBays: 3, hasPressureDome: true, nightMode: false } },
        compact_min: { label: 'Low Open Catwalk', values: { colorway: 'abyssal_steel', accentColor: '', archHeight: 1.85, trussBays: 2, hasPressureDome: false, nightMode: false } },
        grand_max: { label: 'Atlantean Grand Dome', values: { colorway: 'atlantean_brass', accentColor: '', archHeight: 2.85, trussBays: 4, hasPressureDome: true, nightMode: false } },
        night_or_state: { label: 'Hadal Biolume Night', values: { colorway: 'hadal_research', accentColor: '#00E5FF', archHeight: 2.60, trussBays: 3, hasPressureDome: true, nightMode: true } },
        alt_silhouette: { label: 'Open 4-Bay Truss', values: { colorway: 'hadal_research', accentColor: '#FF9E2C', archHeight: 2.10, trussBays: 4, hasPressureDome: false, nightMode: false } }
    },
    relatedAssets: ['abyssal_submersible_dock', 'deep_sea_vent_pylon', 'coral_trench_gate', 'hadal_bathysphere_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_steel', 'atlantean_brass', 'hadal_research'], 'abyssal_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.85, 2.85, 2.35);
    const trussBays = clampInt(options.trussBays, 2, 4, 3);
    const hasPressureDome = options.hasPressureDome !== undefined ? Boolean(options.hasPressureDome) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, trussBays, hasPressureDome, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_steel: {
            deck: '#2B343E', curb: '#4A5866', stone: '#38444E', steel: '#7E90A0',
            brass: '#C9974A', stripe: '#E8B838', glass: '#7CE0F4', glow: '#00E5FF', coral: '#3D7A6E'
        },
        atlantean_brass: {
            deck: '#34404A', curb: '#5E6B68', stone: '#495452', steel: '#8B9A94',
            brass: '#D8A84E', stripe: '#F2D06B', glass: '#8AE8DC', glow: '#2CF5C8', coral: '#4E8F78'
        },
        hadal_research: {
            deck: '#262C36', curb: '#545E6C', stone: '#363E4A', steel: '#B2C0CC',
            brass: '#D97B29', stripe: '#F4A62A', glass: '#8FD3F4', glow: '#00E5FF', coral: '#3A6B78'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        roadW: 3.80,
        curbW: 0.84,
        footingH: 0.28,
        deckBotY: 0.40,
        deckH: 0.18,
        roadTopY: 0.58,
        curbBotY: 0.24,
        curbH: 0.52,
        curbTopY: 0.76,
        archH: archHeight,
        archRibDepth: 0.22,
        archRibThick: 0.18,
        trussBays,
        hasPressureDome,
        smoothness: clamp(roleProfile.smoothness, 2.25, 2.65, 2.45)
    });

    const matDeck = makeMat('mat_bridge_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCurb = makeMat('mat_bridge_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_bridge_footing', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bridge_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matStripe = makeMat('mat_bridge_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.58, metalness: 0.04
    });
    const matCoral = makeMat('mat_bridge_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.82, metalness: 0.02
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const deckStencilMat = makeCanvasDecal('decal_trench_deck', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(36, 42, w - 72, 10);
        ctx.fillRect(36, h - 52, w - 72, 10);
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TRENCH-07', w * 0.5, h * 0.42, w - 88);
        ctx.font = 'bold 34px monospace';
        ctx.fillText('DEPTH 4200M // SEALED', w * 0.5, h * 0.68, w - 88);
    }, { width: 512, height: 256, roughness: 0.66, metalness: 0.02, polygonOffset: true });

    const gaugeDialMat = makeCanvasDecal('decal_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#EAE6D8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2A313A';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * (r * 0.72), cy + Math.sin(ang) * (r * 0.72));
            ctx.lineTo(cx + Math.cos(ang) * (r * 0.90), cy + Math.sin(ang) * (r * 0.90));
            ctx.strokeStyle = i >= 6 ? '#C93B4B' : '#2A313A';
            ctx.lineWidth = 6;
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.55, cy - r * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#2A313A';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.54, r * 1.1);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.05, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_deck) matByName.mat_bridge_deck.color.set(p.deck);
        if (matByName.mat_bridge_curb) matByName.mat_bridge_curb.color.set(p.curb);
        if (matByName.mat_bridge_footing) matByName.mat_bridge_footing.color.set(p.stone);
        if (matByName.mat_bridge_steel) matByName.mat_bridge_steel.color.set(p.steel);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_stripe) matByName.mat_bridge_stripe.color.set(p.stripe);
        if (matByName.mat_bridge_coral) matByName.mat_bridge_coral.color.set(p.coral);
        if (matByName.mat_bridge_glass) matByName.mat_bridge_glass.color.set(p.glass);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.25);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.50);
        }
    });

    const deckGroup = makeGroup('bridge_deck_group');
    const curbGroupL = makeGroup('bridge_curb_l_group');
    const curbGroupR = makeGroup('bridge_curb_r_group');
    const archGroup = makeGroup('bridge_arch_group');
    animGroup.add(deckGroup, curbGroupL, curbGroupR, archGroup);

    // 1. Sub-deck keel girder and main 6m roadway deck (flush Z seams via flatAxes: ['z'])
    const keelBeam = markNamedPart(makeMesh(
        'bridge_keel_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(1.50, 0.28, L.snap, 0.025, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] })),
        matSteel
    ));
    keelBeam.position.set(0, L.deckBotY - 0.12, 0);
    deckGroup.add(keelBeam);

    const roadDeck = markNamedPart(makeMesh(
        'bridge_road_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matDeck
    ));
    roadDeck.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    deckGroup.add(roadDeck);

    mountSurfaceDecal('bridge_deck_stencil', roadDeck, deckStencilMat, [1.55, 0.78], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0], parent: deckGroup
    });

    // Expansion joint tooth plates near z = ±2.94m (strictly within ±3.0m)
    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.06, 0.016, 0.11, 0.004, 1, 2.6));
    for (const [idx, ez] of [-2.94, 2.94].entries()) {
        const ej = markNamedPart(makeMesh(`bridge_expansion_joint_${idx + 1}`, expJointGeo, matSteel));
        ej.position.set(0, L.roadTopY + 0.008, ez);
        deckGroup.add(ej);
    }
    expJointGeo.dispose();

    // Raised centerline dashes (>= 0.014m solid meshes, no polygonOffset)
    const dashCount = L.trussBays;
    const dashLen = (L.snap / dashCount) * 0.42;
    const dashGeo = makeRoundedBox(0.14, 0.016, dashLen, 0.004, 1, 2.6);
    for (let i = 0; i < dashCount; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * (L.snap / dashCount);
        if (Math.abs(dz) < 0.48) continue;
        const dash = makeMesh(`bridge_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.roadTopY + 0.008, dz);
        deckGroup.add(dash);
    }
    dashGeo.dispose();

    // 2. Twin seabed abutment footings, side curbs, conduits, storm drains, and guardrails
    const drainGeo = makeRecessedPanel(0.34, 0.048, 0.54, 0.04, 0.034, 0.006, { upAxis: '+y' });
    const railPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.62, 0.075, 0.010, 1, 2.5));
    const railBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.055, L.snap, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const conduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.12, L.snap, 0.025, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.16, 0.10, 0.012, 1, 2.5));
    const guideLensGeo = makeRoundedBox(0.08, 0.032, 0.22, 0.008, 1, 2.5);
    const rivetGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.032, 6);
    rivetGeo.rotateZ(Math.PI * 0.5);

    const curbCenterX = L.roadW * 0.5 + L.curbW * 0.5;
    const outerWallX = L.roadW * 0.5 + L.curbW;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cGroup = sgn > 0 ? curbGroupL : curbGroupR;

        // Grounded seabed trench footing (y = 0 to footingH)
        const footing = markNamedPart(makeMesh(
            `bridge_footing_${tag}`,
            makeRoundedBox(L.curbW + 0.28, L.footingH, L.snap, 0.025, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
            matStone
        ));
        footing.position.set(sgn * (curbCenterX + 0.08), L.footingH * 0.5, 0);
        cGroup.add(footing);

        // Armored curb & utility walkway
        const curb = markNamedPart(makeMesh(
            `bridge_curb_${tag}`,
            makeRoundedBox(L.curbW, L.curbH, L.snap, 0.020, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
            matCurb
        ));
        curb.position.set(sgn * curbCenterX, L.curbBotY + L.curbH * 0.5, 0);
        cGroup.add(curb);

        // Raised hazard edge strip along roadway gutter
        const edgeLine = makeMesh(
            `bridge_edge_line_${tag}`,
            makeRoundedBox(0.10, 0.015, L.snap - 0.04, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.18), L.roadTopY + 0.0075, 0);
        deckGroup.add(edgeLine);

        // Recessed ballast storm drain
        const drain = markNamedPart(makeMesh(`bridge_storm_drain_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.24), L.roadTopY - 0.016, sgn * 1.45);
        deckGroup.add(drain);

        // Under-deck diagonal support struts linking footing to keel girder
        for (const sz of [-2.1, 0, 2.1]) {
            makeStrutBetween(
                `bridge_under_strut_${tag}_${sz}`,
                [sgn * (curbCenterX - 0.16), L.footingH - 0.04, sz],
                [sgn * 0.68, L.deckBotY - 0.08, sz],
                0.055, matSteel, { embed: 0.04, radialSeg: 6, parent: cGroup }
            );
        }

        // External pressurized conduit pipe + brass clamps on outer flank
        const conduit = markNamedPart(makeMesh(`bridge_conduit_${tag}`, conduitGeo, matBrass));
        conduit.position.set(sgn * (outerWallX + 0.055), L.curbBotY + L.curbH * 0.52, 0);
        cGroup.add(conduit);

        for (const cz of [-2.2, -0.75, 0.75, 2.2]) {
            const clampMesh = makeMesh(`bridge_conduit_clamp_${tag}_${cz}`, clampGeo, matSteel);
            clampMesh.position.set(sgn * (outerWallX + 0.055), L.curbBotY + L.curbH * 0.52, cz);
            cGroup.add(clampMesh);
        }

        // Chunky industrial rivets along inner curb face
        for (const rz of [-2.4, -1.2, 0, 1.2, 2.4]) {
            const rv = makeMesh(`bridge_curb_rivet_${tag}_${rz}`, rivetGeo, matBrass);
            rv.position.set(sgn * (L.roadW * 0.5 - 0.01), L.curbTopY - 0.08, rz);
            cGroup.add(rv);
        }

        // Inner safety guardrail stanchions + twin rails
        const gx = sgn * (L.roadW * 0.5 + 0.12);
        for (const pz of [-2.4, -0.8, 0.8, 2.4]) {
            const post = makeMesh(`bridge_rail_post_${tag}_${pz}`, railPostGeo, matSteel);
            post.position.set(gx, L.curbTopY + 0.28, pz);
            cGroup.add(post);
        }
        const topRail = markNamedPart(makeMesh(`bridge_rail_top_${tag}`, railBarGeo, matSteel));
        topRail.position.set(gx, L.curbTopY + 0.56, 0);
        cGroup.add(topRail);

        const midRail = makeMesh(`bridge_rail_mid_${tag}`, railBarGeo, matBrass);
        midRail.position.set(gx, L.curbTopY + 0.30, 0);
        cGroup.add(midRail);

        // Bioluminescent curb guide strips
        for (const gz of [-2.0, 0, 2.0]) {
            const gl = makeMesh(`bridge_guide_lens_${tag}_${gz}`, guideLensGeo, matGlow, false);
            gl.position.set(sgn * (L.roadW * 0.5 + 0.02), L.curbTopY - 0.02, gz);
            cGroup.add(gl);
        }
    }
    drainGeo.dispose(); railPostGeo.dispose(); railBarGeo.dispose();
    conduitGeo.dispose(); clampGeo.dispose(); guideLensGeo.dispose(); rivetGeo.dispose();

    // 3. Asymmetric deep-sea mineral/coral encrustations on seabed footings (subtle organic detail)
    const coralSeeds = [
        { x: -outerWallX - 0.08, z: 1.85, r: 0.16, sy: 1.25 },
        { x: -outerWallX - 0.14, z: 1.62, r: 0.11, sy: 0.90 },
        { x: outerWallX + 0.09, z: -1.95, r: 0.15, sy: 1.15 },
        { x: outerWallX + 0.14, z: -2.18, r: 0.10, sy: 0.85 }
    ];
    for (const [ci, cs] of coralSeeds.entries()) {
        const blobGeo = makeSmoothBlob(cs.r, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.6, scaleY: cs.sy, seed: 41 + ci * 7 });
        const coral = makeMesh(`bridge_trench_coral_${ci + 1}`, blobGeo, matCoral);
        coral.position.set(cs.x, L.footingH * 0.52, cs.z);
        coral.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(coral);
    }

    // 4. Overhead Pressure-Rib Arches & Optional Acrylic Pressure Dome
    const bayStep = L.snap / L.trussBays;
    const archZs = [];
    for (let i = 0; i < L.trussBays; i++) {
        archZs.push(-L.snap * 0.5 + (i + 0.5) * bayStep);
    }

    const rArchHalfW = curbCenterX + 0.06;
    const rArchInnerW = rArchHalfW - L.archRibThick;
    const archBaseY = L.curbTopY - 0.06;

    if (L.hasPressureDome) {
        // Build sculpted U-arch pressure rib profile in XY plane (extruded along Z)
        const arcSegs = 12;
        const ribPts = [];
        for (let i = 0; i <= arcSegs; i++) {
            const ang = Math.PI * (i / arcSegs);
            ribPts.push([Math.cos(ang) * rArchHalfW, Math.sin(ang) * L.archH]);
        }
        for (let i = arcSegs; i >= 0; i--) {
            const ang = Math.PI * (i / arcSegs);
            ribPts.push([Math.cos(ang) * rArchInnerW, Math.sin(ang) * (L.archH - L.archRibThick)]);
        }
        const archRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, L.archRibDepth, 0.016, {
            axis: 'z', bevelSegments: 2, smoothBevel: true, creaseDeg: 35
        }));

        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archRibThick + 0.10, 0.16, L.archRibDepth + 0.10, 0.014, 1, 2.5));
        const lampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.12, 0.24, 0.016, 1, 2.5));
        const lampLensGeo = makeRoundedBox(0.24, 0.036, 0.16, 0.008, 1, 2.5);

        for (let i = 0; i < archZs.length; i++) {
            const az = archZs[i];
            const rib = markNamedPart(makeMesh(`bridge_pressure_arch_${i + 1}`, archRibGeo, matSteel));
            rib.position.set(0, archBaseY, az);
            archGroup.add(rib);

            // Base flange collars anchoring arch feet into curbs
            for (const sgn of [-1, 1]) {
                const footCollar = makeMesh(`bridge_arch_collar_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, collarGeo, matBrass);
                footCollar.position.set(sgn * (rArchHalfW - L.archRibThick * 0.5), L.curbTopY + 0.05, az);
                archGroup.add(footCollar);
            }

            // Crown floodlight pod hanging inside the arch apex
            const podY = archBaseY + L.archH - L.archRibThick - 0.04;
            const lampPod = markNamedPart(makeMesh(`bridge_crown_lamp_${i + 1}`, lampHousingGeo, matBrass));
            lampPod.position.set(0, podY, az);
            archGroup.add(lampPod);

            const lampLens = makeMesh(`bridge_crown_lens_${i + 1}`, lampLensGeo, matGlow, false);
            lampLens.position.set(0, podY - 0.055, az);
            archGroup.add(lampLens);
        }
        archRibGeo.dispose(); collarGeo.dispose(); lampHousingGeo.dispose(); lampLensGeo.dispose();

        // Longitudinal crown spine beam & twin haunch stringers (flush Z = 6.0m)
        const crownBeam = markNamedPart(makeMesh(
            'bridge_crown_spine',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.16, L.snap, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] })),
            matSteel
        ));
        crownBeam.position.set(0, archBaseY + L.archH - 0.06, 0);
        archGroup.add(crownBeam);

        const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, L.snap, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }));
        const haunchAng = Math.PI * 0.26;
        const hx = Math.cos(haunchAng) * (rArchHalfW - 0.06);
        const hy = archBaseY + Math.sin(haunchAng) * (L.archH - 0.06);
        for (const sgn of [-1, 1]) {
            const st = markNamedPart(makeMesh(`bridge_haunch_stringer_${sgn > 0 ? 'l' : 'r'}`, stringerGeo, matBrass));
            st.position.set(sgn * hx, hy, 0);
            archGroup.add(st);
        }
        stringerGeo.dispose();

        // Curved reinforced acrylic pressure-dome canopy inset cleanly inside arch ribs
        const glassOuterW = rArchInnerW - 0.025;
        const glassInnerW = glassOuterW - 0.032;
        const glassOuterH = L.archH - L.archRibThick - 0.025;
        const glassInnerH = glassOuterH - 0.032;
        const glassPts = [];
        for (let i = 0; i <= arcSegs; i++) {
            const ang = Math.PI * (i / arcSegs);
            glassPts.push([Math.cos(ang) * glassOuterW, Math.sin(ang) * glassOuterH]);
        }
        for (let i = arcSegs; i >= 0; i--) {
            const ang = Math.PI * (i / arcSegs);
            glassPts.push([Math.cos(ang) * glassInnerW, Math.sin(ang) * glassInnerH]);
        }
        const domeGlassGeo = makeBeveledExtrude(glassPts, L.snap - 0.02, 0.004, {
            axis: 'z', bevelSegments: 1, smoothBevel: true, creaseDeg: 45
        });
        const domeGlass = markNamedPart(makeMesh('bridge_pressure_dome_glass', domeGlassGeo, matGlass, false));
        domeGlass.position.set(0, archBaseY, 0);
        archGroup.add(domeGlass);

        // Twin external ballast pressure tanks + circular gauge dials on outer curb flanks
        const rTank = 0.22;
        const tankGeo = makeLatheProfile([
            [0, -0.58], [rTank * 0.65, -0.54], [rTank, -0.44],
            [rTank, 0.44], [rTank * 0.65, 0.54], [0, 0.58]
        ], 12);
        tankGeo.rotateX(Math.PI * 0.5);
        const gaugeHousingGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.05, 12);
        gaugeHousingGeo.rotateZ(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tank = markNamedPart(makeMesh(`bridge_ballast_tank_${tag}`, tankGeo, matSteel));
            tank.position.set(sgn * (outerWallX + 0.16), L.curbTopY + 0.18, sgn * 0.65);
            archGroup.add(tank);

            // Bracket struts anchoring tank to curb
            for (const bz of [-0.32, 0.32]) {
                makeStrutBetween(
                    `bridge_tank_bracket_${tag}_${bz}`,
                    [sgn * (outerWallX - 0.04), L.curbTopY + 0.04, sgn * 0.65 + bz],
                    [sgn * (outerWallX + 0.14), L.curbTopY + 0.18, sgn * 0.65 + bz],
                    0.036, matBrass, { embed: 0.03, radialSeg: 6, parent: archGroup }
                );
            }

            // Circular pressure gauge facing inward toward walkway
            const gauge = markNamedPart(makeMesh(`bridge_pressure_gauge_${tag}`, gaugeHousingGeo, matBrass));
            gauge.position.set(sgn * (L.roadW * 0.5 + 0.36), L.curbTopY + 0.48, -sgn * 1.10);
            archGroup.add(gauge);

            mountSurfaceDecal(`bridge_gauge_dial_${tag}`, gauge, gaugeDialMat, [0.18, 0.18], {
                face: sgn > 0 ? '-x' : '+x', shape: 'circle', surfaceOffset: 0.0045, parent: archGroup
            });
        }
        tankGeo.dispose(); gaugeHousingGeo.dispose();
    } else {
        // Open-air abyssal truss catwalk: vertical portal stanchions, knee braces, and beacon pylons
        const stanchionH = L.archH * 0.68;
        const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, stanchionH, 0.22, 0.018, 1, 2.5));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.10, 0.28, 0.014, 1, 2.5));
        const beaconLensGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.14, 10);

        for (let i = 0; i < archZs.length; i++) {
            const az = archZs[i];
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const px = sgn * (curbCenterX + 0.10);
                const post = markNamedPart(makeMesh(`bridge_truss_pylon_${i + 1}_${tag}`, stanchionGeo, matSteel));
                post.position.set(px, L.curbTopY + stanchionH * 0.5 - 0.04, az);
                archGroup.add(post);

                const cap = makeMesh(`bridge_pylon_cap_${i + 1}_${tag}`, capGeo, matBrass);
                cap.position.set(px, L.curbTopY + stanchionH - 0.02, az);
                archGroup.add(cap);

                const beacon = makeMesh(`bridge_pylon_beacon_${i + 1}_${tag}`, beaconLensGeo, matGlow, false);
                beacon.position.set(px, L.curbTopY + stanchionH + 0.08, az);
                archGroup.add(beacon);

                // Angled knee brace linking pylon to outer curb
                makeStrutBetween(
                    `bridge_knee_brace_${i + 1}_${tag}`,
                    [sgn * (curbCenterX - 0.18), L.curbTopY - 0.02, az],
                    [px, L.curbTopY + stanchionH * 0.58, az],
                    0.045, matBrass, { embed: 0.03, radialSeg: 6, parent: archGroup }
                );
            }
        }
        stanchionGeo.dispose(); capGeo.dispose(); beaconLensGeo.dispose();

        // Longitudinal top truss chord linking pylons flush along Z = 6.0m
        const topChordGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.12, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
        for (const sgn of [-1, 1]) {
            const chord = markNamedPart(makeMesh(`bridge_top_chord_${sgn > 0 ? 'l' : 'r'}`, topChordGeo, matSteel));
            chord.position.set(sgn * (curbCenterX + 0.10), L.curbTopY + stanchionH * 0.78, 0);
            archGroup.add(chord);
        }
        topChordGeo.dispose();
    }

    // Diagonal side cross-bracing struts between consecutive bay stations
    const braceTopY = L.hasPressureDome ? (archBaseY + L.archH * 0.55) : (L.curbTopY + L.archH * 0.48);
    const braceX = L.hasPressureDome ? (Math.cos(Math.PI * 0.22) * (rArchHalfW - 0.08)) : (curbCenterX + 0.10);
    for (let i = 0; i < archZs.length - 1; i++) {
        const zA = archZs[i];
        const zB = archZs[i + 1];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `bridge_diag_brace_${i + 1}_${tag}`,
                [sgn * (curbCenterX + 0.06), L.curbTopY + 0.06, zA],
                [sgn * braceX, braceTopY, zB],
                0.038, matSteel, { embed: 0.03, radialSeg: 6, parent: archGroup }
            );
        }
    }

    // 5. Standard Sockets & Analytical Colliders (open roadway corridor)
    addSocket('entry_port', animGroup, [0, L.roadTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.roadTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('beacon_mount', animGroup, [0, L.hasPressureDome ? (archBaseY + L.archH + 0.04) : (L.curbTopY + 0.02), 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(deckGroup, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(curbGroupL, { name: 'col_bridge_curb_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(curbGroupR, { name: 'col_bridge_curb_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}