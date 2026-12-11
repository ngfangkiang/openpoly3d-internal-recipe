// Asset: gingerbread_house | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Gingerbread Cottage with Flared Cookie Roof, Royal Icing Drips & Candy Garden

export const meta = {
    id: 'gingerbread_house',
    name: 'Gingerbread House',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'gingerbread', 'candy', 'fairytale', 'cottage', 'holiday', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_spice', options: ['classic_spice', 'peppermint_frost', 'cocoa_caramel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        roofPitch: { type: 'number', group: 'proportion', default: 1.95, min: 1.65, max: 2.25, step: 0.15 },
        hasCandyGarden: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Spice Cottage', values: { colorway: 'classic_spice', accentColor: '', footprintWidth: 4.4, roofPitch: 1.95, hasCandyGarden: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Biscuit Hut', values: { colorway: 'classic_spice', accentColor: '', footprintWidth: 3.8, roofPitch: 1.65, hasCandyGarden: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Frost Manor', values: { colorway: 'peppermint_frost', accentColor: '', footprintWidth: 5.0, roofPitch: 2.25, hasCandyGarden: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Candlelit Cocoa House', values: { colorway: 'cocoa_caramel', accentColor: '#FF9E2C', footprintWidth: 4.4, roofPitch: 2.10, hasCandyGarden: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Peppermint Lodge', values: { colorway: 'peppermint_frost', accentColor: '#FF3B6B', footprintWidth: 4.7, roofPitch: 1.80, hasCandyGarden: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['candy_cane_lamppost', 'lollipop_forest_tree', 'frosted_cupcake_gazebo', 'peppermint_garden_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_spice', 'peppermint_frost', 'cocoa_caramel'], 'classic_spice');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const roofPitch = clamp(options.roofPitch, 1.65, 2.25, 1.95);
    const hasCandyGarden = options.hasCandyGarden !== undefined ? Boolean(options.hasCandyGarden) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofPitch, hasCandyGarden, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_spice: { cookie: '#B9703C', frosting: '#FFF8F0', wafer: '#6E3C24', roof: '#98393E', candyRed: '#D93848', candyMint: '#3BB87E', plinth: '#EAF3FA', glow: '#FF9E2C' },
        peppermint_frost: { cookie: '#C88450', frosting: '#F2F9FF', wafer: '#5E3828', roof: '#367EA8', candyRed: '#E6467A', candyMint: '#44C8B4', plinth: '#E3F0FC', glow: '#FFB84D' },
        cocoa_caramel: { cookie: '#844C2A', frosting: '#FFF2E0', wafer: '#4A2616', roof: '#623124', candyRed: '#D84A38', candyMint: '#76B848', plinth: '#F0EBE2', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_spice;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH: 0.26 * S,
        plinthD: 4.85 * S,
        wallW: footprintWidth * S,
        wallH: 2.50 * S,
        wallD: 3.35 * S,
        wallTaper: 0.93,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 4.25 * S,
        pitchH: roofPitch * S,
        roofThick: 0.18 * S,
        roofSag: (roleProfile.roofSag || 0.10) * S,
        doorX: -0.32 * S,
        hasCandyGarden
    });

    const matCookie = makeMat('mat_gb_cookie', 'primary_surface', { color: pal.cookie, roughness: 0.84, metalness: 0.02, microKind: 'cork', weathering: 'subtle' });
    const matFrosting = makeMat('mat_gb_frosting', 'secondary_trim', { color: pal.frosting, roughness: 0.44, metalness: 0.02 });
    const matWafer = makeMat('mat_gb_wafer', 'wood_natural', { color: pal.wafer, roughness: 0.72, metalness: 0.03 });
    const matRoof = makeMat('mat_gb_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.04, microKind: 'roof_tiles' });
    const matCandyRed = makeMat('mat_gb_candy_red', 'cloth_accent', { color: pal.candyRed, roughness: 0.16, metalness: 0.08 });
    const matCandyMint = makeMat('mat_gb_candy_mint', 'cloth_accent', { color: pal.candyMint, roughness: 0.18, metalness: 0.06 });
    const matBrass = makeMat('mat_gb_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86 });
    const matPlinth = makeMat('mat_gb_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.02 });
    const matGlow = makeMat('mat_gb_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const crestMat = makeCanvasDecal('mat_gb_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.wafer;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.frosting;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx2d.fillStyle = i % 2 === 0 ? pal.candyRed : pal.candyMint;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5 + Math.cos(ang) * w * 0.29, h * 0.5 + Math.sin(ang) * w * 0.29, w * 0.055, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFE08A';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.12, clipCircle: true });

    const signMat = makeCanvasDecal('mat_gb_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frosting;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.candyRed;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx2d.fillStyle = pal.wafer;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.42, w * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.candyRed;
        ctx2d.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SWEETS', w * 0.5, h * 0.76, w * 0.76);
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_spice;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gb_cookie) matByName.mat_gb_cookie.color.set(p.cookie);
        if (matByName.mat_gb_frosting) matByName.mat_gb_frosting.color.set(p.frosting);
        if (matByName.mat_gb_wafer) matByName.mat_gb_wafer.color.set(p.wafer);
        if (matByName.mat_gb_roof) matByName.mat_gb_roof.color.set(p.roof);
        if (matByName.mat_gb_candy_red) matByName.mat_gb_candy_red.color.set(p.candyRed);
        if (matByName.mat_gb_candy_mint) matByName.mat_gb_candy_mint.color.set(p.candyMint);
        if (matByName.mat_gb_plinth) matByName.mat_gb_plinth.color.set(p.plinth);
        if (matByName.mat_gb_window_glow) {
            matByName.mat_gb_window_glow.color.set(g);
            setDayEmissive(matByName.mat_gb_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_gb_window_glow, g, 1.45);
        }
    });

    // Primary Massing: Frosted Snowcake Plinth & Tapered Gingerbread Walls
    const plinth = markNamedPart(makeMesh('gb_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('gb_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.45, L.wallTaper), matCookie));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const icingSkirt = makeMesh('gb_icing_skirt', makeRoundedBox(L.wallW + 0.14 * S, 0.36 * S, L.wallD + 0.14 * S, 0.07 * S, 2, 2.45), matFrosting);
    icingSkirt.position.set(0, wallBaseY + 0.18 * S, 0);
    animGroup.add(icingSkirt);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.04 * S, 0.24 * S, 0.04 * S, 2, 2.5));
    const postCapGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.1 });
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.wallW * 0.475);
            const pz = sz * (L.wallD * 0.475);
            const post = makeMesh(`gb_corner_post_${tag}`, postGeo, matWafer);
            post.position.set(px, wallBaseY + L.wallH * 0.5, pz);
            const cap = makeMesh(`gb_corner_icing_${tag}`, postCapGeo, matFrosting);
            cap.position.set(px, wallBaseY + 0.34 * S, pz);
            animGroup.add(post, cap);
        }
    }
    postGeo.dispose();
    postCapGeo.dispose();

    // Flared Cookie Roof, Gables, Snow Ridge & Icing Eave Drips
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('gb_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('gb_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.20 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matWafer);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const ridgePuffGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.45, scaleY: 0.68, scaleZ: 1.05 });
    const ridgeCount = 5;
    for (let i = 0; i < ridgeCount; i++) {
        const t = i / (ridgeCount - 1) - 0.5;
        const puff = makeMesh(`gb_ridge_icing_${i + 1}`, ridgePuffGeo, matFrosting);
        puff.position.set(t * (L.roofW - 0.35 * S), roofBaseY + L.pitchH + 0.16 * S, 0);
        animGroup.add(puff);
    }
    ridgePuffGeo.dispose();

    const dripGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 1.35, scaleZ: 0.85 });
    const eaveY = roofBaseY + evalFlaredRoofY(0, L.roofD * 0.49, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.04 * S;
    for (const sz of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
            const t = (i + 0.5) / 4 - 0.5;
            const drip = makeMesh(`gb_eave_drip_${sz > 0 ? 'f' : 'b'}_${i + 1}`, dripGeo, matFrosting);
            drip.position.set(t * (L.roofW - 0.42 * S), eaveY, sz * (L.roofD * 0.485));
            animGroup.add(drip);
        }
    }
    dripGeo.dispose();

    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.465, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const roseRingGeo = makeLatheProfile([[0, -0.05 * S], [0.28 * S, -0.05 * S], [0.30 * S, 0.04 * S], [0.20 * S, 0.05 * S], [0.20 * S, -0.02 * S], [0, -0.02 * S]], 16);
    const roseCoreGeo = makeLatheProfile([[0, -0.03 * S], [0.21 * S, -0.03 * S], [0.21 * S, 0.03 * S], [0, 0.03 * S]], 16);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const g = makeMesh(`gb_gable_${tag}`, gableGeo, matCookie);
        g.position.set(sgn * (L.wallW * 0.445), roofBaseY, 0);
        const rose = makeMesh(`gb_gable_rose_${tag}`, roseRingGeo, matFrosting);
        rose.position.set(sgn * (L.wallW * 0.445 + 0.11 * S), roofBaseY + L.pitchH * 0.42, 0);
        rose.rotation.z = -sgn * Math.PI * 0.5;
        const core = makeMesh(`gb_gable_glow_${tag}`, roseCoreGeo, matGlow, false);
        core.position.set(sgn * (L.wallW * 0.445 + 0.12 * S), roofBaseY + L.pitchH * 0.42, 0);
        core.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(g, rose, core);
    }
    gableGeo.dispose();
    roseRingGeo.dispose();
    roseCoreGeo.dispose();

    // Recessed Gingerbread Front Door, Porch Awning & Step
    const doorFrame = markNamedPart(makeMesh('gb_front_door', makeRecessedPanel(1.08 * S, 1.72 * S, 0.24 * S, 0.11 * S, 0.16 * S, 0.025 * S), matWafer));
    doorFrame.position.set(L.doorX, wallBaseY + 0.88 * S, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorKnob = makeMesh('gb_door_knob', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 8, amp: 0.04 }), matBrass);
    doorKnob.position.set(L.doorX + 0.28 * S, wallBaseY + 0.84 * S, L.wallD * 0.5 + 0.09 * S);
    animGroup.add(doorKnob);

    const porchAwning = makeMesh('gb_porch_awning', makeRoundedBox(1.56 * S, 0.14 * S, 0.78 * S, 0.04 * S, 2, 2.45), matFrosting);
    porchAwning.position.set(L.doorX, wallBaseY + 1.92 * S, L.wallD * 0.5 + 0.36 * S);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `gb_porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * 0.60 * S, wallBaseY + 1.40 * S, L.wallD * 0.5],
            [L.doorX + sgn * 0.60 * S, wallBaseY + 1.84 * S, L.wallD * 0.5 + 0.60 * S],
            0.048 * S, matWafer, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const doorStep = makeMesh('gb_door_step', makeRoundedBox(1.24 * S, 0.12 * S, 0.48 * S, 0.03 * S, 2, 2.5), matWafer);
    doorStep.position.set(L.doorX, L.plinthH + 0.04 * S, L.wallD * 0.5 + 0.26 * S);
    animGroup.add(doorStep);

    mountSurfaceDecal('gb_lintel_crest', doorFrame, crestMat, [0.42 * S, 0.42 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.56 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 4-Side Recessed Sugar-Glass Windows, Shutters & Rear Planter (4-View Polish)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.88 * S, 0.18 * S, 0.09 * S, 0.10 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.62 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.96 * S, 0.10 * S, 0.24 * S, 0.025 * S, 2, 2.5);
    const shutterGeo = makeRoundedBox(0.24 * S, 0.78 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    const winY = wallBaseY + 1.46 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winSpecs = [
        [1, 1.02 * S, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ, true],
        [2, 0, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ, true],
        [3, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX, false],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX, false]
    ];
    for (const [wi, wx, wz, ry, tilt, hasShutters] of winSpecs) {
        const wf = makeMesh(`gb_win_frame_${wi}`, winFrameGeo, matFrosting);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`gb_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`gb_win_sill_${wi}`, sillGeo, matFrosting);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);

        if (hasShutters) {
            for (const sgn of [-1, 1]) {
                const sh = makeMesh(`gb_win_shutter_${wi}_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matCandyMint);
                sh.position.set(
                    wx + Math.cos(ry) * (sgn * 0.56 * S) + Math.sin(ry) * 0.03 * S,
                    winY,
                    wz - Math.sin(ry) * (sgn * 0.56 * S) + Math.cos(ry) * 0.03 * S
                );
                sh.rotation.set(0, ry, 0);
                sh.rotateX(tilt);
                animGroup.add(sh);
            }
        }
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();
    shutterGeo.dispose();

    // Rear Window Candy Box (Back 3/4 Detail)
    const rearBox = makeMesh('gb_rear_planter', makeRoundedBox(1.10 * S, 0.24 * S, 0.28 * S, 0.04 * S, 2, 2.5), matWafer);
    rearBox.position.set(0, winY - 0.62 * S, -(L.wallD * 0.5 * taperAtWin + 0.12 * S));
    animGroup.add(rearBox);
    const rearDropGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
    for (const [ri, rx, mDrop] of [[1, -0.28 * S, matCandyRed], [2, 0.28 * S, matCandyMint]]) {
        const drop = makeMesh(`gb_rear_gumdrop_${ri}`, rearDropGeo, mDrop);
        drop.position.set(rx, winY - 0.46 * S, -(L.wallD * 0.5 * taperAtWin + 0.14 * S));
        animGroup.add(drop);
    }
    rearDropGeo.dispose();

    // Optional Candy Garden & Hero Asymmetric Chimney / Hanging Sign (Structure Knob)
    if (L.hasCandyGarden) {
        const chimX = L.wallW * 0.30;
        const chimZ = -L.wallD * 0.22;
        const chimH = L.wallH + L.pitchH + 0.34 * S;
        const chimney = markNamedPart(makeMesh('gb_chimney', makeRoundedBox(0.68 * S, chimH, 0.68 * S, 0.06 * S, 2, 2.5, 0.88), matWafer));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimIcing = makeMesh('gb_chimney_icing', makeRoundedBox(0.84 * S, 0.22 * S, 0.84 * S, 0.08 * S, 2, 2.45), matFrosting);
        chimIcing.position.set(chimX, wallBaseY + chimH + 0.02 * S, chimZ);
        animGroup.add(chimney, chimIcing);

        const puff1 = makeMesh('gb_smoke_puff_1', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.05 }), matFrosting);
        puff1.position.set(chimX + 0.06 * S, wallBaseY + chimH + 0.28 * S, chimZ);
        const puff2 = makeMesh('gb_smoke_puff_2', makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.88, scaleZ: 1.1 }), matFrosting);
        puff2.position.set(chimX + 0.22 * S, wallBaseY + chimH + 0.68 * S, chimZ - 0.08 * S);
        puff2.userData.allowFloat = true;
        animGroup.add(puff1, puff2);

        // Twin Candy Cane Porch Pillars (Clamped inside plinth)
        const canePts = [
            [0, 0, 0], [0, 0.55 * S, 0], [0, 1.15 * S, 0],
            [0, 1.48 * S, 0.08 * S], [0, 1.56 * S, 0.24 * S], [0, 1.38 * S, 0.32 * S]
        ];
        const caneGeo = makeTaperedTube(canePts, 0.075 * S, 16, 10, { profile: 'round', capEnds: true });
        const caneStripeGeo = makeLatheProfile([[0, -0.05 * S], [0.086 * S, -0.05 * S], [0.086 * S, 0.05 * S], [0, 0.05 * S]], 12);
        const caneZ = Math.min(L.plinthD * 0.5 - 0.42 * S, L.wallD * 0.5 + 0.54 * S);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = L.doorX + sgn * 0.72 * S;
            const cane = markNamedPart(makeMesh(`gb_candycane_${tag}`, caneGeo, matCandyRed));
            cane.position.set(cx, L.plinthH - 0.02 * S, caneZ);
            animGroup.add(cane);
            for (let si = 0; si < 3; si++) {
                const band = makeMesh(`gb_cane_band_${tag}_${si + 1}`, caneStripeGeo, matFrosting);
                band.position.set(cx, L.plinthH + (0.28 + si * 0.36) * S, caneZ);
                animGroup.add(band);
            }
        }
        caneGeo.dispose();
        caneStripeGeo.dispose();

        // Hanging Gingerbread Bakery Signboard with Twin Brass Chains
        const signX = L.wallW * 0.36;
        const signZ = L.wallD * 0.5 + 0.46 * S;
        makeStrutBetween('gb_sign_arm', [signX, wallBaseY + 2.16 * S, L.wallD * 0.5], [signX, wallBaseY + 2.16 * S, signZ + 0.36 * S], 0.032 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('gb_sign_board', makeRoundedBox(0.10 * S, 0.48 * S, 0.62 * S, 0.025 * S, 2, 2.5), matWafer));
        signBoard.position.set(signX, wallBaseY + 1.70 * S, signZ + 0.08 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(
                `gb_sign_chain_${dz > 0 ? 'f' : 'b'}`,
                [signX, wallBaseY + 2.16 * S, signZ + 0.08 * S + dz],
                [signX, wallBaseY + 1.92 * S, signZ + 0.08 * S + dz],
                0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
            );
        }
        mountSurfaceDecal('gb_sign_face_l', signBoard, signMat, [0.46 * S, 0.36 * S], { face: '+x', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('gb_sign_face_r', signBoard, signMat, [0.46 * S, 0.36 * S], { face: '-x', surfaceOffset: 0.008 * S, parent: animGroup });

        // Clamped Gumdrop Shrubs & Peppermint Stepping Stones
        const gumGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.05, scaleY: 1.15, scaleZ: 1.05 });
        const maxX = L.plinthW * 0.5 - 0.36 * S;
        const maxZ = L.plinthD * 0.5 - 0.36 * S;
        const gumSpecs = [
            [1, Math.min(maxX, 1.55 * S), Math.min(maxZ, L.wallD * 0.5 + 0.34 * S), matCandyMint],
            [2, Math.max(-maxX, -1.62 * S), Math.min(maxZ, L.wallD * 0.5 + 0.32 * S), matCandyRed],
            [3, Math.min(maxX, 1.85 * S), Math.min(maxZ, L.wallD * 0.5 + 0.08 * S), matCandyRed],
            [4, Math.max(-maxX, -1.85 * S), Math.max(-maxZ, -(L.wallD * 0.5 + 0.26 * S)), matCandyMint]
        ];
        for (const [gi, gx, gz, gMat] of gumSpecs) {
            const gum = makeMesh(`gb_gumdrop_${gi}`, gumGeo, gMat);
            gum.position.set(gx, L.plinthH + 0.16 * S, gz);
            gum.rotation.y = rand() * Math.PI * 2;
            animGroup.add(gum);
        }
        gumGeo.dispose();

        const mintStepGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.26 * S, 0.03 * S], [0.24 * S, 0.06 * S], [0, 0.06 * S]], 16);
        for (const [si, sx, sz] of [
            [1, L.doorX - 0.04 * S, Math.min(maxZ, L.wallD * 0.5 + 0.64 * S)],
            [2, L.doorX + 0.18 * S, Math.min(maxZ, L.wallD * 0.5 + 0.94 * S)]
        ]) {
            const st = makeMesh(`gb_peppermint_step_${si}`, mintStepGeo, si === 1 ? matCandyRed : matFrosting);
            st.position.set(sx, L.plinthH - 0.01 * S, sz);
            animGroup.add(st);
        }
        mintStepGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, L.wallD * 0.5 + 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.24 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [1.02 * S, winY - 0.39 * S, L.wallD * 0.5 * taperAtWin + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, wallMesh], { name: 'col_gb_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_gb_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}