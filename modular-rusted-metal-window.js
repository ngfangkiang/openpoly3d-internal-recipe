// Asset: modular_rusted_metal_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Pivot: bottom-center (2.0m Grid-Locked)
// Twin outward-swinging rusted casement sashes, interior security grille, bulkhead lamp, and 3-tier industrial steel wall.

export const meta = {
    id: 'modular_rusted_metal_window',
    name: 'Modular Rusted Metal Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_window', 'tiling_wall'],
    sceneTags: ['industrial', 'rusted', 'metal', 'window', 'modular', 'wall', 'warehouse', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxidized_iron', options: ['oxidized_iron', 'corrugated_rust', 'weathered_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasSecurityGrille: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'drip_hood', options: ['drip_hood', 'vent_louver', 'flat_beam'] },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Oxidized Factory Window', values: { colorway: 'oxidized_iron', accentColor: '', wallHeight: 3.0, hasSecurityGrille: true, topTrimStyle: 'drip_hood', openAmount: 0.2, nightMode: false } },
        compact_min: { label: 'Low Sealed Bulkhead', values: { colorway: 'oxidized_iron', accentColor: '', wallHeight: 2.6, hasSecurityGrille: false, topTrimStyle: 'flat_beam', openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Vented Rust Bay', values: { colorway: 'corrugated_rust', accentColor: '', wallHeight: 3.4, hasSecurityGrille: true, topTrimStyle: 'vent_louver', openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Shift Bulkhead', values: { colorway: 'oxidized_iron', accentColor: '#FF9E2C', wallHeight: 3.0, hasSecurityGrille: true, topTrimStyle: 'vent_louver', openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Olive Canopy Casement', values: { colorway: 'weathered_olive', accentColor: '#FF6B35', wallHeight: 3.2, hasSecurityGrille: false, topTrimStyle: 'drip_hood', openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_rusted_metal_wall', 'modular_rusted_bulkhead_door', 'modular_rusted_pipe_wall', 'industrial_metal_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxidized_iron', 'corrugated_rust', 'weathered_olive'], 'oxidized_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasSecurityGrille = options.hasSecurityGrille !== undefined ? Boolean(options.hasSecurityGrille) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['drip_hood', 'vent_louver', 'flat_beam'], 'drip_hood');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasSecurityGrille, topTrimStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxidized_iron: { wall: '#565D66', rust: '#8B4A2B', rustDark: '#5E321D', iron: '#343A42', glass: '#7FA3AD', glow: '#FF9E2C', stencil: '#E6B84C' },
        corrugated_rust: { wall: '#7D4B34', rust: '#9E5631', rustDark: '#592E1A', iron: '#3A3533', glass: '#8CA49F', glow: '#FF8426', stencil: '#F2D06B' },
        weathered_olive: { wall: '#556151', rust: '#844C2E', rustDark: '#4D3222', iron: '#2F3633', glass: '#8BB0B8', glow: '#FF6B35', stencil: '#E2C978' }
    };
    const pal = PALETTES[colorway] || PALETTES.oxidized_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.36,
        corniceH: 0.18,
        winW: 1.16,
        winH: 1.24,
        winBotY: 1.00,
        winTopY: 2.24,
        jambThick: 0.055,
        sashDepth: 0.044,
        hasSecurityGrille,
        topTrimStyle
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matWall = makeMat('mat_win_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.78, metalness: 0.22, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matRust = makeMat('mat_win_rust', 'secondary_trim', {
        color: pal.rust, roughness: 0.88, metalness: 0.14, hdrMetalness: 0.34,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matRustDark = makeMat('mat_win_rust_dark', 'secondary_trim', {
        color: pal.rustDark, roughness: 0.86, metalness: 0.18, hdrMetalness: 0.40,
        microKind: 'metal', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_win_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_win_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.14, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_win_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_win_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.stencil;
        ctx.fillRect(24, 24, w - 48, 28);
        ctx.fillStyle = '#2B2623';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY-04 // OXIDE', w * 0.5, 38, w - 64);
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('CAUTION', w * 0.5, h * 0.62, w - 56);
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(28 + i * 36, h - 42, 20, 14);
        }
    }, { width: 256, height: 144, roughness: 0.82, metalness: 0.06, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxidized_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_win_wall) matByName.mat_win_wall.color.set(p.wall);
        if (matByName.mat_win_rust) matByName.mat_win_rust.color.set(p.rust);
        if (matByName.mat_win_rust_dark) matByName.mat_win_rust_dark.color.set(p.rustDark);
        if (matByName.mat_win_iron) matByName.mat_win_iron.color.set(p.iron);
        if (matByName.mat_win_glass) matByName.mat_win_glass.color.set(p.glass);
        if (matByName.mat_win_glow) {
            matByName.mat_win_glow.color.set(g);
            setDayEmissive(matByName.mat_win_glow, g, 0.22);
            setNightEmissive(matByName.mat_win_glow, g, 1.55);
        }
    });

    // --- 1. Primary 2.000m Grid-Locked Wall Structure (Flat X Mating Faces) ---
    const lowerWall = markNamedPart(makeMesh(
        'wall_lower_panel',
        makeRoundedBox(L.wallW, L.winBotY, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWall
    ));
    lowerWall.position.set(0, L.winBotY * 0.5, 0);
    animGroup.add(lowerWall);

    const dadoKick = markNamedPart(makeMesh(
        'wall_dado_kickplate',
        bakeConvexEdgeHighlight(makeRoundedBox(1.988, L.dadoH, L.wallD + 0.04, 0.012, 1, smooth)),
        matRustDark
    ));
    dadoKick.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoKick);

    const sidePierW = (L.wallW - L.winW) * 0.5;
    const pierGeo = makeRoundedBox(sidePierW, L.winH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.winH - 0.08, 0.026, 0.008, 1, smooth));
    const backFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.wallH - L.corniceH - L.dadoH - 0.06, 0.042, 0.008, 1, smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(pierX, L.winBotY + L.winH * 0.5, 0);
        animGroup.add(pier);

        const frontRib = makeMesh(`pier_stiffener_front_${tag}`, ribGeo, matRust);
        frontRib.position.set(sgn * 0.78, L.winBotY + L.winH * 0.5, L.wallD * 0.5 + 0.008);
        animGroup.add(frontRib);

        const backFlange = makeMesh(`wall_back_flange_${tag}`, backFlangeGeo, matRustDark);
        backFlange.position.set(sgn * 0.84, L.dadoH + (L.wallH - L.corniceH - L.dadoH) * 0.5, -L.wallD * 0.5 - 0.016);
        animGroup.add(backFlange);
    }
    pierGeo.dispose();
    ribGeo.dispose();
    backFlangeGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.winTopY;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header_panel',
        makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWall
    ));
    headerMesh.position.set(0, L.winTopY + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_top_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.044, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matRustDark
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    // Back-side horizontal structural girt beam for back_34 polish
    const backGirt = makeMesh(
        'wall_back_girt',
        bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.09, 0.044, 0.008, 1, smooth)),
        matRust
    );
    backGirt.position.set(0, L.winBotY - 0.18, -L.wallD * 0.5 - 0.016);
    animGroup.add(backGirt);

    // Rust patch plates on lower front & upper piers (asymmetric weathering storytelling)
    const patch1 = makeMesh('rust_patch_lower_r', makeRoundedBox(0.46, 0.24, 0.018, 0.006, 1, smooth), matRust);
    patch1.position.set(0.48, 0.62, L.wallD * 0.5 + 0.004);
    animGroup.add(patch1);

    const patch2 = makeMesh('rust_patch_header_l', makeRoundedBox(0.38, 0.16, 0.018, 0.006, 1, smooth), matRust);
    patch2.position.set(-0.56, L.winTopY + headerH * 0.52, L.wallD * 0.5 + 0.004);
    animGroup.add(patch2);

    // --- 2. Deep Recessed Steel Window Jamb & Sloped Sill ---
    const jambDepth = L.wallD + 0.032;
    const winInnerW = L.winW - L.jambThick * 2;
    const winInnerH = L.winH - L.jambThick * 2;

    const sillMesh = markNamedPart(makeMesh(
        'window_sill_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.12, L.jambThick + 0.018, L.wallD + 0.10, 0.010, 2, smooth)),
        matRust
    ));
    sillMesh.position.set(0, L.winBotY + L.jambThick * 0.5, 0.022);
    animGroup.add(sillMesh);

    const lintelJamb = markNamedPart(makeMesh(
        'window_jamb_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.08, L.jambThick + 0.012, jambDepth + 0.016, 0.010, 1, smooth)),
        matRustDark
    ));
    lintelJamb.position.set(0, L.winTopY - L.jambThick * 0.5, 0);
    animGroup.add(lintelJamb);

    const sideJambGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.jambThick, winInnerH + 0.012, jambDepth, 0.008, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = makeMesh(`window_jamb_${tag}`, sideJambGeo, matRustDark);
        jamb.position.set(sgn * (L.winW * 0.5 - L.jambThick * 0.5), L.winBotY + L.winH * 0.5, 0);
        animGroup.add(jamb);
    }
    sideJambGeo.dispose();

    // --- 3. Optional Interior Security Grille (Seated at z = -0.04, 100% Clear of Outward Sashes) ---
    if (L.hasSecurityGrille) {
        const rBar = 0.013;
        const vBarGeo = new THREE.CylinderGeometry(rBar, rBar, winInnerH + 0.04, 8);
        const barXs = [-0.36, -0.12, 0.12, 0.36];
        for (let i = 0; i < barXs.length; i++) {
            const vBar = makeMesh(`security_bar_v_${i + 1}`, vBarGeo, matIron);
            vBar.position.set(barXs[i], L.winBotY + L.winH * 0.5, -0.04);
            animGroup.add(vBar);
        }
        vBarGeo.dispose();

        const hBarGeo = new THREE.CylinderGeometry(rBar * 1.05, rBar * 1.05, winInnerW + 0.04, 8);
        hBarGeo.rotateZ(Math.PI * 0.5);
        for (let i = 0; i < 2; i++) {
            const hBar = makeMesh(`security_bar_h_${i + 1}`, hBarGeo, matIron);
            hBar.position.set(0, L.winBotY + L.jambThick + winInnerH * (i === 0 ? 0.34 : 0.68), -0.064);
            animGroup.add(hBar);
        }
        hBarGeo.dispose();
    }

    // --- 4. Twin Hinged Rusted Metal Casement Window Sashes (`door_l_pivot` & `door_r_pivot`) ---
    const sashBotY = L.winBotY + L.jambThick + 0.008;
    const sashH = winInnerH - 0.016;
    const leafW = (winInnerW - 0.022) * 0.5;
    const frameBar = 0.044;
    const sashFrontZ = L.wallD * 0.5 - 0.012;
    const maxYawRad = openAmount * 1.48;

    const rHinge = 0.015;
    const hingeKnuckleGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.088, 8);

    const buildCasementLeaf = (sideTag, sgn, pivotName, limitsY, openRotY) => {
        const pivotX = sgn * (winInnerW * 0.5 - 0.006);
        const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [pivotX, sashBotY, sashFrontZ], {
            role: 'window_sash_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `${sideTag}_sash_open_offset`, { rot: [0, openRotY, 0] });
        const dir = -sgn; // -X pivot extends +X; +X pivot extends -X
        const midX = dir * (leafW * 0.5);
        const midY = sashH * 0.5;

        // Top & bottom sash rails
        const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW, frameBar, L.sashDepth, 0.006, 1, smooth));
        const topRail = makeMesh(`sash_${sideTag}_rail_top`, hRailGeo, matRust);
        topRail.position.set(midX, sashH - frameBar * 0.5, 0);
        const botRail = makeMesh(`sash_${sideTag}_rail_bot`, hRailGeo, matRust);
        botRail.position.set(midX, frameBar * 0.5, 0);
        off.add(topRail, botRail);
        hRailGeo.dispose();

        // Outer & meeting stiles
        const stileH = sashH - frameBar * 2 + 0.008;
        const vStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameBar, stileH, L.sashDepth, 0.006, 1, smooth));
        const hingeStile = makeMesh(`sash_${sideTag}_stile_hinge`, vStileGeo, matRust);
        hingeStile.position.set(dir * (frameBar * 0.5), midY, 0);
        const meetStile = makeMesh(`sash_${sideTag}_stile_meet`, vStileGeo, matRust);
        meetStile.position.set(dir * (leafW - frameBar * 0.5), midY, 0);
        off.add(hingeStile, meetStile);
        vStileGeo.dispose();

        // Twin horizontal industrial muntin bars (dividing each casement into 3 stacked panes)
        const muntinW = leafW - frameBar * 2 + 0.012;
        const muntinGeo = makeRoundedBox(muntinW, 0.024, L.sashDepth * 0.72, 0.004, 1, smooth);
        for (let m = 0; m < 2; m++) {
            const muntin = makeMesh(`sash_${sideTag}_muntin_${m + 1}`, muntinGeo, matRustDark);
            muntin.position.set(midX, sashH * (m === 0 ? 0.35 : 0.67), 0);
            off.add(muntin);
        }
        muntinGeo.dispose();

        // Frosted grimy glass sheet seated inside the sash frame (stepped cleanly in Z)
        const glassMesh = markNamedPart(makeMesh(
            `sash_${sideTag}_glass`,
            makeRoundedBox(leafW - frameBar * 1.85, sashH - frameBar * 1.85, 0.010, 0.002, 1, 2.0),
            matGlass,
            false
        ));
        glassMesh.position.set(midX, midY, 0);
        off.add(glassMesh);

        // Twin forged iron hinge knuckles seated on the hinge axis
        for (let h = 0; h < 2; h++) {
            const knuckle = makeMesh(`sash_${sideTag}_hinge_${h + 1}`, hingeKnuckleGeo, matIron);
            knuckle.position.set(0, sashH * (h === 0 ? 0.20 : 0.80), 0.016);
            off.add(knuckle);
        }

        // Forged iron latch handle on the meeting stile
        const handleBase = makeMesh(`sash_${sideTag}_latch_plate`, makeRoundedBox(0.028, 0.11, 0.016, 0.004, 1, smooth), matIron);
        handleBase.position.set(dir * (leafW - frameBar * 0.55), midY - 0.04, L.sashDepth * 0.5 + 0.006);
        const handleGrip = makeMesh(`sash_${sideTag}_latch_grip`, makeRoundedBox(0.018, 0.075, 0.034, 0.005, 1, smooth), matIron);
        handleGrip.position.set(dir * (leafW - frameBar * 0.55), midY - 0.05, L.sashDepth * 0.5 + 0.024);
        off.add(handleBase, handleGrip);
    };

    buildCasementLeaf('l', -1, 'door_l_pivot', [-95, 0], -maxYawRad);
    buildCasementLeaf('r', 1, 'door_r_pivot', [0, 95], maxYawRad);
    hingeKnuckleGeo.dispose();

    // --- 5. Top Structural Trim Variants (`drip_hood` | `vent_louver` | `flat_beam`) ---
    const hoodBaseY = L.winTopY + 0.05;
    if (L.topTrimStyle === 'drip_hood') {
        const canopyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0.14], [0.24, 0.02], [0.24, -0.025], [0, 0.09]],
            L.winW + 0.18,
            0.008,
            { axis: 'x', cornerRadius: 0.006 }
        ));
        const canopy = markNamedPart(makeMesh('window_drip_hood', canopyGeo, matRust));
        canopy.position.set(0, hoodBaseY + 0.02, L.wallD * 0.5 - 0.01);
        animGroup.add(canopy);
        canopyGeo.dispose();

        const gussetGeo = makeBeveledExtrude([[0, 0.09], [0.18, 0.02], [0, -0.07]], 0.024, 0.004, { axis: 'x', cornerRadius: 0.004 });
        for (const sgn of [-1, 1]) {
            const gusset = makeMesh(`hood_gusset_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matIron);
            gusset.position.set(sgn * (L.winW * 0.5 + 0.03), hoodBaseY + 0.02, L.wallD * 0.5 - 0.01);
            animGroup.add(gusset);
        }
        gussetGeo.dispose();
    } else if (L.topTrimStyle === 'vent_louver') {
        const louverBox = markNamedPart(makeMesh(
            'header_vent_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(L.winW * 0.78, 0.24, 0.085, 0.010, 1, smooth)),
            matRustDark
        ));
        louverBox.position.set(0, L.winTopY + headerH * 0.52, L.wallD * 0.5 + 0.022);
        animGroup.add(louverBox);

        const slatGeo = makeRoundedBox(L.winW * 0.70, 0.022, 0.052, 0.004, 1, smooth);
        for (let s = 0; s < 3; s++) {
            const slat = makeMesh(`vent_louver_slat_${s + 1}`, slatGeo, matIron);
            slat.position.set(0, L.winTopY + headerH * 0.52 - 0.065 + s * 0.065, L.wallD * 0.5 + 0.056);
            slat.rotation.x = 0.42;
            animGroup.add(slat);
        }
        slatGeo.dispose();
    } else {
        const lintelBeam = markNamedPart(makeMesh(
            'header_flat_lintel_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.24, 0.12, 0.056, 0.008, 1, smooth)),
            matIron
        ));
        lintelBeam.position.set(0, hoodBaseY + 0.06, L.wallD * 0.5 + 0.016);
        animGroup.add(lintelBeam);
    }

    // --- 6. Asymmetric Bulkhead Warning Lamp (Localized Emissive Accent <= 10%) ---
    const lampX = 0.78;
    const lampY = L.winTopY - 0.14;
    const lampBase = markNamedPart(makeMesh('bulkhead_lamp_base', makeRoundedBox(0.11, 0.16, 0.065, 0.012, 1, smooth), matIron));
    lampBase.position.set(lampX, lampY, L.wallD * 0.5 + 0.02);
    const lampLens = markNamedPart(makeMesh('bulkhead_lamp_lens', makeRoundedBox(0.068, 0.10, 0.054, 0.022, 2, 2.4), matGlow, false));
    lampLens.position.set(lampX, lampY, L.wallD * 0.5 + 0.052);
    const lampCageGeo = new THREE.TorusGeometry(0.044, 0.007, 6, 12);
    const lampCage = makeMesh('bulkhead_lamp_cage', lampCageGeo, matIron);
    lampCage.position.set(lampX, lampY, L.wallD * 0.5 + 0.062);
    animGroup.add(lampBase, lampLens, lampCage);
    lampCageGeo.dispose();

    // --- 7. Chunky Industrial Rivet Bolts (Tertiary Detail) ---
    const rBolt = 0.014;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.018, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltCoords = [
        [-0.86, 0.24, L.wallD * 0.5 + 0.024], [-0.42, 0.24, L.wallD * 0.5 + 0.024],
        [0.42, 0.24, L.wallD * 0.5 + 0.024], [0.86, 0.24, L.wallD * 0.5 + 0.024],
        [-0.78, L.winBotY + 0.14, L.wallD * 0.5 + 0.024], [-0.78, L.winTopY - 0.14, L.wallD * 0.5 + 0.024],
        [0.78, L.winBotY + 0.14, L.wallD * 0.5 + 0.024], [-0.84, 0.24, -L.wallD * 0.5 - 0.024],
        [0.84, 0.24, -L.wallD * 0.5 - 0.024]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const bolt = makeMesh(`wall_rivet_${i + 1}`, boltGeo, matIron);
        bolt.position.set(boltCoords[i][0], boltCoords[i][1], boltCoords[i][2]);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // --- 8. Surface Stencil Decal on Unobstructed Lower Front Steel Panel ---
    mountSurfaceDecal('decal_caution_stencil', lowerWall, matStencil, [0.46, 0.26], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [-0.46, 0.16], conformToSurface: 'auto'
    });

    // --- 9. Modular 2m Snap Sockets & Architecture Collider ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY + L.jambThick + 0.01, L.wallD * 0.5 + 0.045], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}