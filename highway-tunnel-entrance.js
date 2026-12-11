// Asset: highway_tunnel_entrance | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | GridSnap: 6.0m (locked)
// Modular 6m highway tunnel portal with barrel vault, voussoir arch, jet fans, wing walls, and 512px clearance signage.

export const meta = {
    id: 'highway_tunnel_entrance',
    name: 'Highway Tunnel Entrance',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tunnel_portal', 'tiling_surface'],
    sceneTags: ['tunnel', 'bridge', 'highway', 'portal', 'arch', 'road', 'modular', 'civil'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_concrete', options: ['alpine_concrete', 'heritage_masonry', 'metro_cyber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.1, min: 2.7, max: 3.6, step: 0.15 },
        ribCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasJetFans: { type: 'boolean', group: 'structure', default: true },
        hasWingWalls: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Alpine Concrete Portal', values: { colorway: 'alpine_concrete', accentColor: '', archHeight: 3.1, ribCount: 3, hasJetFans: true, hasWingWalls: true, nightMode: false } },
        compact_min: { label: 'Low-Clearance Bore', values: { colorway: 'alpine_concrete', accentColor: '', archHeight: 2.7, ribCount: 2, hasJetFans: false, hasWingWalls: false, nightMode: false } },
        grand_max: { label: 'Grand Masonry Vault', values: { colorway: 'heritage_masonry', accentColor: '', archHeight: 3.6, ribCount: 4, hasJetFans: true, hasWingWalls: true, nightMode: false } },
        night_or_state: { label: 'Metro Cyber Night', values: { colorway: 'metro_cyber', accentColor: '#00E5FF', archHeight: 3.25, ribCount: 3, hasJetFans: true, hasWingWalls: true, nightMode: true } },
        alt_silhouette: { label: 'Heritage Wing Portal', values: { colorway: 'heritage_masonry', accentColor: '#FF9E2C', archHeight: 3.1, ribCount: 2, hasJetFans: false, hasWingWalls: true, nightMode: false } }
    },
    relatedAssets: ['highway_tunnel_interior_span', 'stone_viaduct_arch_bridge', 'highway_overpass_gantry', 'tunnel_ventilation_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_concrete', 'heritage_masonry', 'metro_cyber'], 'alpine_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.7, 3.6, 3.1);
    const ribCount = clampInt(options.ribCount, 2, 4, 3);
    const hasJetFans = options.hasJetFans !== undefined ? Boolean(options.hasJetFans) : true;
    const hasWingWalls = options.hasWingWalls !== undefined ? Boolean(options.hasWingWalls) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, ribCount, hasJetFans, hasWingWalls, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_concrete: {
            road: '#2E333B', curb: '#8B929E', stone: '#98A0AA', trim: '#6B737E',
            liner: '#DCE2E8', stripe: '#F2C94C', metal: '#B4C0CC', darkMetal: '#3A414A',
            signBg: '#1D5C3A', glow: '#FF9E2C', signal: '#2FE37A'
        },
        heritage_masonry: {
            road: '#343840', curb: '#8F877B', stone: '#8E8475', trim: '#6A6154',
            liner: '#D6CEC0', stripe: '#F0DCAC', metal: '#4B525C', darkMetal: '#2F343C',
            signBg: '#2A4365', glow: '#FF9E2C', signal: '#F6C945'
        },
        metro_cyber: {
            road: '#1E232C', curb: '#3E4754', stone: '#454F5E', trim: '#2A313C',
            liner: '#99A8BA', stripe: '#00E5FF', metal: '#7D8C9E', darkMetal: '#252B34',
            signBg: '#162844', glow: '#00E5FF', signal: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);
    const signalHex = resolveHex(accentColor, pal.signal);

    const snap = 6.0;
    const deckH = 0.20;
    const curbH = 0.22;
    const swH = deckH + curbH;
    const roadW = 4.40;
    const sidewalkW = 0.80;
    const boreHalfW = 2.24;
    const portalHalfW = 2.96;
    const barrelOuterHalfW = 2.86;
    const springY = swH + archHeight * 0.50;
    const archRy = archHeight * 0.50;
    const crownY = swH + archHeight;
    const portalTopY = crownY + 0.96;
    const barrelTopY = crownY + 0.54;
    const portalZ = 0.92;
    const portalThick = 0.58;
    const portalFrontZ = portalZ + portalThick * 0.5;
    const portalRearZ = portalZ - portalThick * 0.5;

    const L = strictLayout({
        snap, deckH, curbH, swH, roadW, sidewalkW, boreHalfW, portalHalfW, barrelOuterHalfW,
        archH: archHeight, springY, archRy, crownY, portalTopY, barrelTopY,
        portalZ, portalThick, portalFrontZ, portalRearZ,
        smooth: roleProfile.smoothness || 2.4
    });

    const matRoad = makeMat('mat_tunnel_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.89, metalness: 0.02, microKind: 'stone'
    });
    const matCurb = makeMat('mat_tunnel_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.85, metalness: 0.03, microKind: 'stone'
    });
    const matStone = makeMat('mat_tunnel_concrete', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tunnel_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'stone'
    });
    const matLiner = makeMat('mat_tunnel_liner', 'primary_surface', {
        color: pal.liner, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_tunnel_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.58, metalness: 0.02
    });
    const matMetal = makeMat('mat_tunnel_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_tunnel_iron', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matGlow = makeMat('mat_tunnel_lamp', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSignal = makeMat('mat_tunnel_signal', 'emissive_core', {
        color: signalHex, roughness: 0.12, metalness: 0.08,
        emissive: signalHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: signalHex, dayEmissiveIntensity: 0.35,
        nightEmissive: signalHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const clearanceMeters = (archHeight - 0.15).toFixed(1);
    const matSignDecal = makeCanvasDecal('mat_tunnel_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(24, 24, 108, h - 48);
        ctx.fillStyle = '#1A1F26';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAX', 78, h * 0.35, 96);
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText(`${clearanceMeters}m`, 78, h * 0.68, 96);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('NORTH PASS TUNNEL', 152, h * 0.36, w - 176);
        ctx.fillStyle = '#D9F0FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('HEADLIGHTS ON  ·  60 KM/H', 152, h * 0.72, w - 176);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.06, transparent: false, polygonOffset: true });

    const matChevronDecal = makeCanvasDecal('mat_tunnel_chevron_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 32, 0);
            ctx.lineTo(i + 32 - h, h);
            ctx.lineTo(i - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = 12;
        ctx.strokeRect(6, 6, w - 12, h - 12);
    }, { width: 192, height: 384, roughness: 0.38, metalness: 0.04, transparent: false, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_concrete;
        const g = rHex(applied.accentColor, p.glow);
        const sg = rHex(applied.accentColor, p.signal);
        if (matByName.mat_tunnel_asphalt) matByName.mat_tunnel_asphalt.color.set(p.road);
        if (matByName.mat_tunnel_curb) matByName.mat_tunnel_curb.color.set(p.curb);
        if (matByName.mat_tunnel_concrete) matByName.mat_tunnel_concrete.color.set(p.stone);
        if (matByName.mat_tunnel_trim) matByName.mat_tunnel_trim.color.set(p.trim);
        if (matByName.mat_tunnel_liner) matByName.mat_tunnel_liner.color.set(p.liner);
        if (matByName.mat_tunnel_stripe) matByName.mat_tunnel_stripe.color.set(p.stripe);
        if (matByName.mat_tunnel_steel) matByName.mat_tunnel_steel.color.set(p.metal);
        if (matByName.mat_tunnel_iron) matByName.mat_tunnel_iron.color.set(p.darkMetal);
        if (matByName.mat_tunnel_lamp) {
            matByName.mat_tunnel_lamp.color.set(g);
            setDayEmissive(matByName.mat_tunnel_lamp, g, 0.28);
            setNightEmissive(matByName.mat_tunnel_lamp, g, 1.55);
        }
        if (matByName.mat_tunnel_signal) {
            matByName.mat_tunnel_signal.color.set(sg);
            setDayEmissive(matByName.mat_tunnel_signal, sg, 0.35);
            setNightEmissive(matByName.mat_tunnel_signal, sg, 1.65);
        }
    });

    // ---- 1. Roadway Deck, Sidewalks, Markings, Drains & Expansion Joints ----
    const roadDeck = markNamedPart(makeMesh(
        'tunnel_road_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matRoad
    ));
    roadDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    const dashGeo = makeRoundedBox(0.14, 0.016, 0.92, 0.004, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const dz = -2.0 + i * 2.0;
        const dash = makeMesh(`tunnel_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.deckH + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.06, 0.016, 0.14, 0.003, 1, 2.6));
    for (const [idx, jz] of [1.42, -2.86].entries()) {
        const ej = makeMesh(`tunnel_expansion_joint_${idx + 1}`, expJointGeo, matDarkMetal);
        ej.position.set(0, L.deckH + 0.008, jz);
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    const drainGeo = makeRecessedPanel(0.34, 0.05, 0.48, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.08, 0.022, 0.08, 0.005, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sw = markNamedPart(makeMesh(
            `tunnel_sidewalk_${tag}`,
            makeRoundedBox(L.sidewalkW, L.swH, L.snap, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matCurb
        ));
        sw.position.set(sgn * (L.roadW * 0.5 + L.sidewalkW * 0.5), L.swH * 0.5, 0);
        animGroup.add(sw);

        const edgeLine = makeMesh(
            `tunnel_edge_line_${tag}`,
            makeRoundedBox(0.10, 0.015, L.snap - 0.04, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckH + 0.0075, 0);
        animGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`tunnel_storm_drain_${tag}`, drainGeo, matDarkMetal));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.24), L.deckH - 0.016, 2.15);
        animGroup.add(drain);

        for (const [ci, cz] of [-2.2, -0.6, 1.0, 2.35].entries()) {
            const ce = makeMesh(`tunnel_cateye_${tag}_${ci + 1}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.08), L.deckH + 0.011, cz);
            animGroup.add(ce);
        }
    }
    drainGeo.dispose();
    catEyeGeo.dispose();

    // ---- 2. Sculpted Arch Portal Headwall & Barrel Vault ----
    const archSegs = 16;
    const baseEmbedY = L.swH - 0.04;

    const headwallPts = [
        [-L.portalHalfW, baseEmbedY],
        [-L.portalHalfW, L.portalTopY],
        [L.portalHalfW, L.portalTopY],
        [L.portalHalfW, baseEmbedY],
        [L.boreHalfW, baseEmbedY],
        [L.boreHalfW, L.springY]
    ];
    for (let i = 1; i < archSegs; i++) {
        const a = (i / archSegs) * Math.PI;
        headwallPts.push([Math.cos(a) * L.boreHalfW, L.springY + Math.sin(a) * L.archRy]);
    }
    headwallPts.push([-L.boreHalfW, L.springY], [-L.boreHalfW, baseEmbedY]);

    const headwallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headwallPts, L.portalThick - 0.036, 0.018, {
        bevelDepth: 0.018, bevelSegments: 2, smoothBevel: true
    }));
    const headwallMesh = markNamedPart(makeMesh('tunnel_portal_headwall', headwallGeo, matStone));
    headwallMesh.position.set(0, 0, L.portalZ);
    animGroup.add(headwallMesh);

    // Barrel vault outer arch casing spanning flush to z = -3.00 and overlapping into headwall
    const barrelOuterRy = L.barrelTopY - L.springY;
    const barrelPts = [[-L.barrelOuterHalfW, baseEmbedY], [-L.barrelOuterHalfW, L.springY]];
    for (let i = archSegs - 1; i >= 1; i--) {
        const a = (i / archSegs) * Math.PI;
        barrelPts.push([Math.cos(a) * L.barrelOuterHalfW, L.springY + Math.sin(a) * barrelOuterRy]);
    }
    barrelPts.push([L.barrelOuterHalfW, L.springY], [L.barrelOuterHalfW, baseEmbedY]);
    barrelPts.push([L.boreHalfW, baseEmbedY], [L.boreHalfW, L.springY]);
    for (let i = 1; i < archSegs; i++) {
        const a = (i / archSegs) * Math.PI;
        barrelPts.push([Math.cos(a) * L.boreHalfW, L.springY + Math.sin(a) * L.archRy]);
    }
    barrelPts.push([-L.boreHalfW, L.springY], [-L.boreHalfW, baseEmbedY]);

    const barrelDepth = 3.66;
    const barrelBevel = 0.012;
    const barrelGeo = makeBeveledExtrude(barrelPts, barrelDepth, barrelBevel, {
        bevelDepth: barrelBevel, bevelSegments: 1, smoothBevel: false
    });
    const barrelMesh = markNamedPart(makeMesh('tunnel_barrel_vault', barrelGeo, matStone));
    barrelMesh.position.set(0, 0, -L.snap * 0.5 + (barrelDepth + barrelBevel * 2) * 0.5);
    animGroup.add(barrelMesh);

    // Interior glazed concrete wainscot liner along lower bore walls
    const linerH = L.springY - L.swH + 0.06;
    const linerLen = 3.62;
    const linerGeo = makeRoundedBox(0.06, linerH, linerLen, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const liner = markNamedPart(makeMesh(`tunnel_inner_liner_${tag}`, linerGeo, matLiner));
        liner.position.set(sgn * (L.boreHalfW - 0.015), L.swH + linerH * 0.5 - 0.02, -L.snap * 0.5 + linerLen * 0.5 + 0.01);
        animGroup.add(liner);
    }
    linerGeo.dispose();

    // ---- 3. Arch Voussoir Ring, Keystone & Upper Parapet Cornice ----
    const rRingOutX = L.boreHalfW + 0.34;
    const rRingOutY = L.archRy + 0.34;
    const rRingInX = L.boreHalfW - 0.02;
    const rRingInY = L.archRy - 0.02;
    const ringPts = [[-rRingOutX, L.springY - 0.04]];
    for (let i = archSegs; i >= 0; i--) {
        const a = (i / archSegs) * Math.PI;
        ringPts.push([Math.cos(a) * rRingOutX, L.springY + Math.sin(a) * rRingOutY]);
    }
    ringPts.push([rRingOutX, L.springY - 0.04], [rRingInX, L.springY - 0.04]);
    for (let i = 0; i <= archSegs; i++) {
        const a = (i / archSegs) * Math.PI;
        ringPts.push([Math.cos(a) * rRingInX, L.springY + Math.sin(a) * rRingInY]);
    }
    const voussoirGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringPts, 0.14, 0.016, {
        bevelDepth: 0.016, bevelSegments: 2, smoothBevel: true
    }));
    const voussoirMesh = markNamedPart(makeMesh('tunnel_arch_voussoir', voussoirGeo, matTrim));
    voussoirMesh.position.set(0, 0, L.portalFrontZ + 0.03);
    animGroup.add(voussoirMesh);

    const keystone = markNamedPart(makeMesh(
        'tunnel_arch_keystone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.52, 0.24, 0.022, { segments: 2, smoothness: L.smooth, taper: 1.24 })),
        matTrim
    ));
    keystone.position.set(0, L.crownY + 0.20, L.portalFrontZ + 0.07);
    animGroup.add(keystone);

    const cornice = markNamedPart(makeMesh(
        'tunnel_parapet_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.portalHalfW * 2 + 0.28, 0.24, L.portalThick + 0.22, 0.024, 2, L.smooth)),
        matTrim
    ));
    cornice.position.set(0, L.portalTopY + 0.10, L.portalZ + 0.02);
    animGroup.add(cornice);

    // Top parapet safety handrail
    const topRailY = L.portalTopY + 0.22;
    const pPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.64, 0.06, 0.008, 1, 2.6));
    for (let i = 0; i < 5; i++) {
        const px = -2.6 + i * 1.3;
        const post = makeMesh(`tunnel_parapet_post_${i + 1}`, pPostGeo, matMetal);
        post.position.set(px, topRailY + 0.30, L.portalZ + 0.28);
        animGroup.add(post);
    }
    pPostGeo.dispose();
    for (const [ri, ry] of [0.34, 0.58].entries()) {
        const bar = makeMesh(
            `tunnel_parapet_rail_${ri + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(5.40, 0.045, 0.045, 0.008, 1, 2.6)),
            matMetal
        );
        bar.position.set(0, topRailY + ry, L.portalZ + 0.28);
        animGroup.add(bar);
    }

    // ---- 4. Exterior Structural Barrel Ribs & Interior Ceiling Luminaires ----
    const ribOuterX = L.barrelOuterHalfW + 0.12;
    const ribOuterY = barrelOuterRy + 0.12;
    const ribInnerX = L.boreHalfW + 0.16;
    const ribInnerY = L.archRy + 0.16;
    const ribPts = [[-ribOuterX, baseEmbedY], [-ribOuterX, L.springY]];
    for (let i = archSegs - 1; i >= 1; i--) {
        const a = (i / archSegs) * Math.PI;
        ribPts.push([Math.cos(a) * ribOuterX, L.springY + Math.sin(a) * ribOuterY]);
    }
    ribPts.push([ribOuterX, L.springY], [ribOuterX, baseEmbedY], [ribInnerX, baseEmbedY], [ribInnerX, L.springY]);
    for (let i = 1; i < archSegs; i++) {
        const a = (i / archSegs) * Math.PI;
        ribPts.push([Math.cos(a) * ribInnerX, L.springY + Math.sin(a) * ribInnerY]);
    }
    ribPts.push([-ribInnerX, L.springY], [-ribInnerX, baseEmbedY]);

    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.20, 0.014, {
        bevelDepth: 0.014, bevelSegments: 1, smoothBevel: false
    }));
    const lampHousingGeo = makeRoundedBox(0.20, 0.08, 0.56, 0.012, 1, 2.6);
    const lampLensGeo = makeRoundedBox(0.14, 0.036, 0.48, 0.006, 1, 2.6);

    for (let i = 0; i < ribCount; i++) {
        const t = ribCount === 1 ? 0.5 : i / (ribCount - 1);
        const rz = -2.68 + t * 2.86;
        const rib = markNamedPart(makeMesh(`tunnel_barrel_rib_${i + 1}`, ribGeo, matTrim));
        rib.position.set(0, 0, rz);
        animGroup.add(rib);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * 0.72;
            const archAng = Math.acos(Math.min(0.95, Math.abs(lx) / L.boreHalfW));
            const ly = L.springY + Math.sin(archAng) * L.archRy - 0.05;
            const housing = makeMesh(`tunnel_lamp_housing_${i + 1}_${tag}`, lampHousingGeo, matDarkMetal);
            housing.position.set(lx, ly, rz);
            animGroup.add(housing);
            const lens = makeMesh(`tunnel_lamp_lens_${i + 1}_${tag}`, lampLensGeo, matGlow, false);
            lens.position.set(lx, ly - 0.04, rz);
            animGroup.add(lens);
        }
    }
    ribGeo.dispose();
    lampHousingGeo.dispose();
    lampLensGeo.dispose();

    // ---- 5. Overhead Highway Clearance Signboard, Chevrons & Lane Signals ----
    const signW = 2.44;
    const signH = 0.64;
    const signBoard = markNamedPart(makeMesh(
        'tunnel_clearance_sign',
        bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.09, 0.016, 1, 2.6)),
        matDarkMetal
    ));
    signBoard.position.set(0, L.portalTopY - 0.34, L.portalFrontZ + 0.06);
    animGroup.add(signBoard);
    mountSurfaceDecal('decal_tunnel_clearance', signBoard, matSignDecal, [signW - 0.12, signH - 0.10], {
        face: '+z', surfaceOffset: 0.005
    });

    const chevGeo = makeRoundedBox(0.42, 0.96, 0.06, 0.010, 1, 2.6);
    const sigBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.32, 0.24, 0.018, 1, 2.6));
    const sigLensGeo = makeRoundedBox(0.20, 0.20, 0.04, 0.012, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const chevPlate = markNamedPart(makeMesh(`tunnel_chevron_plate_${tag}`, chevGeo, matDarkMetal));
        chevPlate.position.set(sgn * (L.boreHalfW + 0.36), L.swH + 0.66, L.portalFrontZ + 0.03);
        animGroup.add(chevPlate);
        mountSurfaceDecal(`decal_chevron_${tag}`, chevPlate, matChevronDecal, [0.36, 0.88], {
            face: '+z', surfaceOffset: 0.005
        });

        const sx = sgn * 1.12;
        const sy = L.crownY + 0.24;
        const sigBox = markNamedPart(makeMesh(`tunnel_lane_signal_${tag}`, sigBoxGeo, matDarkMetal));
        sigBox.position.set(sx, sy, L.portalFrontZ + 0.12);
        animGroup.add(sigBox);
        const sigLens = makeMesh(`tunnel_signal_lens_${tag}`, sigLensGeo, matSignal, false);
        sigLens.position.set(sx, sy, L.portalFrontZ + 0.24);
        animGroup.add(sigLens);
    }
    chevGeo.dispose();
    sigBoxGeo.dispose();
    sigLensGeo.dispose();

    // ---- 6. Optional Twin Jet Ventilation Fans & Rooftop Exhaust Louvers ----
    if (hasJetFans) {
        const rFan = 0.24;
        const fanShroudGeo = makeLatheProfile([
            [rFan - 0.03, -0.52], [rFan + 0.03, -0.52], [rFan + 0.04, -0.44],
            [rFan + 0.04, 0.44], [rFan + 0.03, 0.52], [rFan - 0.03, 0.52],
            [rFan - 0.04, 0.44], [rFan - 0.04, -0.44], [rFan - 0.03, -0.52]
        ], 12);
        const fanHubGeo = makeLatheProfile([
            [0, -0.30], [0.08, -0.22], [0.09, 0.18], [0.04, 0.28], [0, 0.30]
        ], 10);
        const louverGeo = makeRecessedPanel(0.76, 0.36, 0.92, 0.08, 0.16, 0.014, { upAxis: '+y' });
        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.86, 0.10, 1.02, 0.016, 1, 2.6));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fx = sgn * 0.88;
            const fy = L.crownY - 0.44;
            const fz = -0.68;

            const shroud = markNamedPart(makeMesh(`tunnel_jet_fan_${tag}`, fanShroudGeo, matMetal));
            shroud.rotation.x = Math.PI * 0.5;
            shroud.position.set(fx, fy, fz);
            animGroup.add(shroud);

            const hub = makeMesh(`tunnel_jet_fan_hub_${tag}`, fanHubGeo, matDarkMetal);
            hub.rotation.x = Math.PI * 0.5;
            hub.position.set(fx, fy, fz);
            animGroup.add(hub);

            const archAng = Math.acos(Math.min(0.95, Math.abs(fx) / L.boreHalfW));
            const ceilY = L.springY + Math.sin(archAng) * L.archRy;
            makeStrutBetween(
                `tunnel_fan_hanger_${tag}_1`, [fx, fy + rFan - 0.02, fz - 0.24], [fx, ceilY + 0.04, fz - 0.24],
                0.032, matDarkMetal, { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `tunnel_fan_hanger_${tag}_2`, [fx, fy + rFan - 0.02, fz + 0.24], [fx, ceilY + 0.04, fz + 0.24],
                0.032, matDarkMetal, { embed: 0.02, radialSeg: 6, parent: animGroup }
            );

            // Rooftop exhaust louver stack (top-down & back-3/4 focal detail)
            const vx = sgn * 0.82;
            const ventAng = Math.acos(Math.min(0.95, Math.abs(vx) / L.barrelOuterHalfW));
            const vy = L.springY + Math.sin(ventAng) * barrelOuterRy;
            const louver = markNamedPart(makeMesh(`tunnel_roof_vent_${tag}`, louverGeo, matDarkMetal));
            louver.position.set(vx, vy + 0.10, -1.45);
            animGroup.add(louver);
            const hood = makeMesh(`tunnel_roof_vent_hood_${tag}`, hoodGeo, matMetal);
            hood.position.set(vx, vy + 0.34, -1.45);
            animGroup.add(hood);
        }
        fanShroudGeo.dispose();
        fanHubGeo.dispose();
        louverGeo.dispose();
        hoodGeo.dispose();
    }

    // ---- 7. Optional Flared Retaining Wing Walls & Approach Guardrails ----
    if (hasWingWalls) {
        const wingPts = [
            [L.portalFrontZ - 0.12, baseEmbedY],
            [L.portalFrontZ - 0.12, L.springY + 0.44],
            [2.94, L.swH + 0.62],
            [2.94, baseEmbedY]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.36, 0.016, {
            axis: 'x', bevelDepth: 0.016, bevelSegments: 2, smoothBevel: true
        }));
        const gPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.56, 0.07, 0.008, 1, 2.6));
        const gBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.14, 1.82, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = markNamedPart(makeMesh(`tunnel_wing_wall_${tag}`, wingGeo, matStone));
            wing.position.set(sgn * (L.portalHalfW - 0.22), 0, 0);
            animGroup.add(wing);

            const gx = sgn * (L.roadW * 0.5 + 0.16);
            for (const [pi, pz] of [1.45, 2.15, 2.82].entries()) {
                const post = makeMesh(`tunnel_approach_post_${tag}_${pi + 1}`, gPostGeo, matMetal);
                post.position.set(gx, L.swH + 0.26, pz);
                animGroup.add(post);
            }
            const beam = markNamedPart(makeMesh(`tunnel_approach_guardrail_${tag}`, gBeamGeo, matMetal));
            beam.position.set(gx - sgn * 0.035, L.swH + 0.44, 2.09);
            animGroup.add(beam);
        }
        wingGeo.dispose();
        gPostGeo.dispose();
        gBeamGeo.dispose();
    }

    // ---- 8. Modular Road Sockets & Analytical Colliders ----
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(roadDeck, { name: 'col_tunnel_road_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_tunnel_pier_l', type: 'box', parentNode: animGroup,
        center: [(L.boreHalfW + L.portalHalfW) * 0.5, L.portalTopY * 0.5, -0.88],
        halfExtents: [(L.portalHalfW - L.boreHalfW) * 0.5, L.portalTopY * 0.5, 2.12],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tunnel_pier_r', type: 'box', parentNode: animGroup,
        center: [-(L.boreHalfW + L.portalHalfW) * 0.5, L.portalTopY * 0.5, -0.88],
        halfExtents: [(L.portalHalfW - L.boreHalfW) * 0.5, L.portalTopY * 0.5, 2.12],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tunnel_crown', type: 'box', parentNode: animGroup,
        center: [0, (L.crownY + L.portalTopY) * 0.5, -0.88],
        halfExtents: [L.portalHalfW, (L.portalTopY - L.crownY) * 0.5, 2.12],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}