// Asset: cyberpunk_bar_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// Role: Ergonomic Cyberpunk Pneumatic Bar Stool (Swivel + Lift + Backrest/Armrest Variants)

export const meta = {
    id: 'cyberpunk_bar_stool',
    name: 'Cyberpunk Bar Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'swivel_stool', 'pneumatic_lift', 'neon_accent'],
    sceneTags: ['cyberpunk', 'bar_stool', 'stool', 'seating', 'chair', 'neon', 'scifi', 'interior', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_obsidian', options: ['neon_obsidian', 'arasaka_crimson', 'synth_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.62, max: 0.80, step: 0.06 },
        backrestStyle: { type: 'select', group: 'structure', default: 'holo_low', options: ['holo_low', 'ribbed_high', 'backless'] },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Neon Obsidian Stool',
            values: { colorway: 'neon_obsidian', accentColor: '', seatHeight: 0.72, backrestStyle: 'holo_low', hasArmrests: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Counter Stool',
            values: { colorway: 'synth_chrome', accentColor: '', seatHeight: 0.62, backrestStyle: 'backless', hasArmrests: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Arasaka High-Back Stool',
            values: { colorway: 'arasaka_crimson', accentColor: '', seatHeight: 0.80, backrestStyle: 'ribbed_high', hasArmrests: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'After-Hours Neon Lounge',
            values: { colorway: 'neon_obsidian', accentColor: '#FF2A85', seatHeight: 0.74, backrestStyle: 'holo_low', hasArmrests: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Chrome Armless High-Back',
            values: { colorway: 'synth_chrome', accentColor: '#00E5FF', seatHeight: 0.68, backrestStyle: 'ribbed_high', hasArmrests: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cyberpunk_neon_bar_counter', 'cyberpunk_holo_jukebox', 'cyberpunk_booth_table', 'cyberpunk_ramen_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_obsidian', 'arasaka_crimson', 'synth_chrome'], 'neon_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.62, 0.80, 0.72);
    const backrestStyle = pick(options.backrestStyle, ['holo_low', 'ribbed_high', 'backless'], 'holo_low');
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, backrestStyle, hasArmrests, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        neon_obsidian: { armor: '#2B303A', leather: '#242934', darkMetal: '#38404E', chrome: '#B8C4D0', rubber: '#1F232B', glass: '#5EE8FF', neon: '#00E5FF' },
        arasaka_crimson: { armor: '#2A2C34', leather: '#8A2232', darkMetal: '#343842', chrome: '#C6CED8', rubber: '#1D1F26', glass: '#FF6A7A', neon: '#FF3B5C' },
        synth_chrome: { armor: '#B8C2CE', leather: '#333B4B', darkMetal: '#485262', chrome: '#DCE4EE', rubber: '#232832', glass: '#84D8FF', neon: '#A855F7' }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_obsidian;
    const neonHex = resolveHex(accentColor, pal.neon);

    const seatY = seatHeight * S;
    const colTopY = Math.max(0.36 * S, seatY - 0.24 * S);
    const pistonH = Math.max(0.11 * S, seatY - colTopY - 0.105 * S);

    const L = strictLayout({
        S,
        seatY,
        colTopY,
        pistonH,
        liftStroke: 0.12 * S,
        rBase: 0.245 * S,
        baseH: 0.068 * S,
        rCol: 0.044 * S,
        rPiston: 0.026 * S,
        footrestY: Math.max(0.22 * S, seatY * 0.37),
        rFootrest: 0.215 * S,
        chassisW: 0.24 * S,
        chassisH: 0.056 * S,
        chassisD: 0.24 * S,
        seatW: 0.42 * S,
        seatD: 0.40 * S,
        shellH: 0.052 * S,
        cushionH: 0.064 * S,
        seatTopRelY: 0.056 * S + 0.052 * S * 0.5 + 0.064 * S * 0.72,
        backH: backrestStyle === 'ribbed_high' ? 0.36 * S : 0.22 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matArmor = makeMat('mat_stool_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.62,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_stool_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matDarkMetal = makeMat('mat_stool_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matChrome = makeMat('mat_stool_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_stool_holo_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42,
        depthWrite: false, side: THREE.FrontSide
    });
    const matNeon = makeMat('mat_stool_neon', 'emissive_core', {
        color: neonHex, roughness: 0.16, metalness: 0.06,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.45,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_stool_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.strokeRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80);
        ctx.fillStyle = neonHex;
        ctx.fillRect(w * 0.11, h * 0.22, w * 0.12, h * 0.56);
        ctx.fillStyle = '#E8F2FF';
        ctx.font = `bold ${Math.round(h * 0.28)}px monospace`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('NC-09', w * 0.28, h * 0.40, w * 0.60);
        ctx.fillStyle = '#9BA8BC';
        ctx.font = `bold ${Math.round(h * 0.18)}px monospace`;
        ctx.fillText('HYDRO-BAR', w * 0.28, h * 0.68, w * 0.60);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.18,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.14,
        nightEmissive: neonHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_obsidian;
        const g = rHex(applied.accentColor, p.neon);
        if (matByName.mat_stool_armor) matByName.mat_stool_armor.color.set(p.armor);
        if (matByName.mat_stool_leather) matByName.mat_stool_leather.color.set(p.leather);
        if (matByName.mat_stool_dark_metal) matByName.mat_stool_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_stool_chrome) matByName.mat_stool_chrome.color.set(p.chrome);
        if (matByName.mat_stool_rubber) matByName.mat_stool_rubber.color.set(p.rubber);
        if (matByName.mat_stool_holo_glass) matByName.mat_stool_holo_glass.color.set(p.glass);
        if (matByName.mat_stool_neon) {
            matByName.mat_stool_neon.color.set(g);
            setDayEmissive(matByName.mat_stool_neon, g, 0.45);
            setNightEmissive(matByName.mat_stool_neon, g, 1.65);
        }
        if (matByName.mat_stool_badge_decal) {
            setDayEmissive(matByName.mat_stool_badge_decal, g, 0.14);
            setNightEmissive(matByName.mat_stool_badge_decal, g, 0.72);
        }
    });

    // 1. Weighted Cyber-Pedestal Base & Stabilizer Fins
    const rubberRingGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, 0.014 * S], [L.rBase - 0.012 * S, 0.022 * S], [0, 0.022 * S]
    ], 18);
    const rubberRing = markNamedPart(makeMesh('stool_base_rubber_ring', rubberRingGeo, matRubber));
    animGroup.add(rubberRing);
    rubberRingGeo.dispose();

    const basePlinthGeo = makeLatheProfile([
        [0, 0.016 * S], [L.rBase - 0.010 * S, 0.018 * S], [L.rBase - 0.014 * S, 0.036 * S],
        [L.rBase * 0.76, 0.044 * S], [L.rBase * 0.44, L.baseH], [L.rCol * 1.48, L.baseH + 0.012 * S],
        [0, L.baseH + 0.012 * S]
    ], 18);
    const basePlinth = markNamedPart(makeMesh('stool_base_plinth', bakeConvexEdgeHighlight(basePlinthGeo), matArmor));
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const baseNeonPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        baseNeonPts.push([Math.cos(a) * (L.rBase * 0.84), 0.036 * S, Math.sin(a) * (L.rBase * 0.84)]);
    }
    const baseNeonRing = makeMesh('stool_base_neon_ring', makeTaperedTube(baseNeonPts, 0.0055 * S, 24, 6, { closed: true }), matNeon, false);
    animGroup.add(baseNeonRing);

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.042 * S, 0.145 * S, 0.008 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0.006 * S, 0.014 * S], [0, 0.014 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const fin = makeMesh(`stool_base_fin_${i}`, finGeo, matDarkMetal);
        fin.position.set(Math.sin(ang) * (L.rBase * 0.56), 0.046 * S, Math.cos(ang) * (L.rBase * 0.56));
        fin.rotation.set(-0.22, ang, 0);
        const bolt = makeMesh(`stool_base_bolt_${i}`, boltGeo, matChrome);
        bolt.position.set(Math.sin(ang) * (L.rBase * 0.80), 0.032 * S, Math.cos(ang) * (L.rBase * 0.80));
        animGroup.add(fin, bolt);
    }
    finGeo.dispose();
    boltGeo.dispose();

    // 2. Outer Hydraulic Column & Rear Power Conduit
    const colOuterGeo = makeLatheProfile([
        [0, L.baseH - 0.01 * S], [L.rCol * 1.24, L.baseH - 0.01 * S], [L.rCol * 1.18, L.baseH + 0.032 * S],
        [L.rCol, L.baseH + 0.045 * S], [L.rCol, L.colTopY - 0.025 * S], [L.rCol * 1.12, L.colTopY - 0.015 * S],
        [L.rCol * 1.12, L.colTopY], [0, L.colTopY]
    ], 16);
    const colOuter = markNamedPart(makeMesh('stool_column_outer', colOuterGeo, matDarkMetal));
    animGroup.add(colOuter);
    colOuterGeo.dispose();

    const colCollarGeo = makeLatheProfile([
        [0, L.colTopY - 0.012 * S], [L.rCol * 1.20, L.colTopY - 0.012 * S],
        [L.rCol * 1.20, L.colTopY + 0.018 * S], [L.rPiston * 1.32, L.colTopY + 0.028 * S],
        [0, L.colTopY + 0.028 * S]
    ], 14);
    const colCollar = makeMesh('stool_column_collar', colCollarGeo, matChrome);
    animGroup.add(colCollar);
    colCollarGeo.dispose();

    const conduitPts = [
        [0, L.baseH + 0.01 * S, -L.rCol * 1.55],
        [0, L.baseH + 0.08 * S, -L.rCol * 1.42],
        [0, L.footrestY, -L.rCol * 1.36],
        [0, L.colTopY - 0.04 * S, -L.rCol * 1.38],
        [0, L.colTopY - 0.01 * S, -L.rCol * 0.85]
    ];
    const rearConduit = makeMesh('stool_rear_conduit', makeTaperedTube(conduitPts, 0.011 * S, 14, 8), matRubber);
    const rearPowerBox = makeMesh('stool_rear_power_box', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.042 * S, 0.008 * S, 2, 2.5)), matArmor);
    rearPowerBox.position.set(0, L.baseH + 0.065 * S, -L.rCol * 1.36);
    animGroup.add(rearConduit, rearPowerBox);

    // 3. Cantilevered Cyber-Footrest Ring & Anti-Slip Front Tread
    const footHubGeo = makeLatheProfile([
        [0, L.footrestY - 0.045 * S], [L.rCol * 1.32, L.footrestY - 0.045 * S],
        [L.rCol * 1.32, L.footrestY + 0.018 * S], [L.rCol * 1.12, L.footrestY + 0.026 * S],
        [0, L.footrestY + 0.026 * S]
    ], 14);
    const footHub = markNamedPart(makeMesh('stool_footrest_hub', footHubGeo, matArmor));
    animGroup.add(footHub);
    footHubGeo.dispose();

    const footRingPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        footRingPts.push([Math.cos(a) * L.rFootrest, L.footrestY, Math.sin(a) * L.rFootrest]);
    }
    const footRing = markNamedPart(makeMesh('stool_footrest_ring', makeTaperedTube(footRingPts, 0.014 * S, 28, 8, { closed: true }), matChrome));
    animGroup.add(footRing);

    for (let i = 0; i < 3; i++) {
        const a = (i * (Math.PI * 2 / 3)) + Math.PI / 6;
        const pA = [Math.cos(a) * (L.rCol * 1.15), L.footrestY - 0.028 * S, Math.sin(a) * (L.rCol * 1.15)];
        const pB = [Math.cos(a) * L.rFootrest, L.footrestY, Math.sin(a) * L.rFootrest];
        makeStrutBetween(`stool_footrest_strut_${i}`, pA, pB, [0.014 * S, 0.011 * S], matDarkMetal, { parent: animGroup, embed: 0.012 * S });
    }

    const footTread = markNamedPart(makeMesh('stool_footrest_tread', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.048 * S, 0.007 * S, 2, 2.5)), matRubber));
    footTread.position.set(0, L.footrestY + 0.008 * S, L.rFootrest);
    animGroup.add(footTread);

    // 4. Pneumatic Lift (Prismatic Slide) & Swivel Seat Assembly
    const seatLiftPivot = markNamedPart(mountPivotAtLocal('seat_lift_pivot', animGroup, [0, L.colTopY, 0], {
        role: 'pneumatic_lift',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.liftStroke] },
        defaultOpenRatio: 0
    }));

    const pistonGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rPiston, -0.06 * S], [L.rPiston, L.pistonH + 0.02 * S], [0, L.pistonH + 0.02 * S]
    ], 14);
    const pistonRod = markNamedPart(makeMesh('stool_piston_rod', pistonGeo, matChrome));
    seatLiftPivot.add(pistonRod);
    pistonGeo.dispose();

    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', seatLiftPivot, [0, L.pistonH, 0], {
        role: 'seat_swivel',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));

    const seatChassis = markNamedPart(makeMesh('stool_seat_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.012 * S, 2, L.smooth)), matDarkMetal));
    seatChassis.position.set(0, L.chassisH * 0.5, 0);
    seatSwivelPivot.add(seatChassis);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideVent = makeMesh(`stool_chassis_vent_${tag}`, makeRecessedPanel(0.018 * S, 0.036 * S, 0.14 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matArmor);
        sideVent.position.set(sgn * (L.chassisW * 0.5 + 0.004 * S), L.chassisH * 0.5, 0);
        seatSwivelPivot.add(sideVent);
    }

    // Pneumatic Height-Adjust Paddle Lever (Hinge Mechanism Contract)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', seatSwivelPivot, [-L.chassisW * 0.48, L.chassisH * 0.44, 0.03 * S], {
        role: 'height_lever',
        kind: 'rigid_pivot',
        axes: ['x'],
        limitsDeg: { x: [-28, 0] }
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0, 0, 0.12] });
    makeStrutBetween('stool_lever_shaft', [0.01 * S, 0, 0], [-0.115 * S, -0.012 * S, 0], 0.008 * S, matChrome, { parent: leverOff, embed: 0.008 * S });
    const leverPaddle = markNamedPart(makeMesh('stool_lever_paddle', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.044 * S, 0.006 * S, 2, 2.5)), matRubber));
    leverPaddle.position.set(-0.142 * S, -0.015 * S, 0);
    leverOff.add(leverPaddle);

    // 5. Armored Bucket Seat Shell & Sculpted Quilted Synth-Leather Cushion
    const shellY = L.chassisH + L.shellH * 0.42;
    const seatShell = markNamedPart(makeMesh('stool_seat_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.shellH, L.seatD, 0.022 * S, 3, L.smooth, 1.06)), matArmor));
    seatShell.position.set(0, shellY, 0.01 * S);
    seatSwivelPivot.add(seatShell);

    const cushionY = shellY + L.shellH * 0.36 + L.cushionH * 0.42;
    const seatCushion = markNamedPart(makeMesh('stool_seat_cushion', makeRoundedBox(L.seatW - 0.036 * S, L.cushionH, L.seatD - 0.036 * S, 0.026 * S, 3, 2.2), matLeather));
    seatCushion.position.set(0, cushionY, 0.012 * S);
    seatSwivelPivot.add(seatCushion);

    const ribGeo = makeRoundedBox(L.seatW - 0.11 * S, 0.018 * S, 0.072 * S, 0.008 * S, 2, 2.15);
    for (let i = 0; i < 3; i++) {
        const rz = (-0.095 + i * 0.098) * S;
        const rib = makeMesh(`stool_seat_rib_${i}`, ribGeo, matLeather);
        rib.position.set(0, cushionY + L.cushionH * 0.44, rz + 0.012 * S);
        seatSwivelPivot.add(rib);
    }
    ribGeo.dispose();

    const bolsterGeo = makeRoundedBox(0.056 * S, L.cushionH * 0.92, L.seatD - 0.055 * S, 0.018 * S, 2, 2.25);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`stool_seat_bolster_${tag}`, bolsterGeo, matArmor);
        bolster.position.set(sgn * (L.seatW * 0.44), cushionY + 0.006 * S, 0.008 * S);
        bolster.rotation.z = sgn * -0.14;
        seatSwivelPivot.add(bolster);

        const seatNeonPts = [
            [sgn * (L.seatW * 0.49), shellY + 0.012 * S, -L.seatD * 0.36],
            [sgn * (L.seatW * 0.505), shellY + 0.014 * S, 0.01 * S],
            [sgn * (L.seatW * 0.48), shellY + 0.010 * S, L.seatD * 0.36]
        ];
        const seatNeon = makeMesh(`stool_seat_neon_${tag}`, makeTaperedTube(seatNeonPts, 0.0055 * S, 12, 6), matNeon, false);
        seatSwivelPivot.add(seatNeon);
    }
    bolsterGeo.dispose();

    // 6. Backrest Variants (holo_low | ribbed_high | backless) + Back 3/4 Cyber-Plaque
    if (backrestStyle !== 'backless') {
        const backZ = -L.seatD * 0.47;
        const backMidY = cushionY + L.backH * 0.56;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const spinePts = [
                [sgn * 0.088 * S, L.chassisH * 0.48, -L.chassisD * 0.38],
                [sgn * 0.098 * S, shellY + 0.01 * S, backZ - 0.022 * S],
                [sgn * 0.105 * S, cushionY + L.backH * 0.42, backZ - 0.036 * S],
                [sgn * 0.102 * S, cushionY + L.backH * 0.86, backZ - 0.024 * S]
            ];
            const spine = markNamedPart(makeMesh(`stool_spine_strut_${tag}`, makeTaperedTube(spinePts, [0.018 * S, 0.016 * S, 0.014 * S, 0.012 * S], 14, 8), matDarkMetal));
            seatSwivelPivot.add(spine);
        }

        const backArmorW = L.seatW * 0.84;
        const backArmorH = backrestStyle === 'ribbed_high' ? L.backH * 0.78 : L.backH * 0.56;
        const backArmor = markNamedPart(makeMesh(
            'stool_back_armor',
            makeRecessedPanel(backArmorW, backArmorH, 0.034 * S, 0.026 * S, 0.014 * S, 0.007 * S, { upAxis: '-z' }),
            matArmor
        ));
        backArmor.position.set(0, backMidY, backZ - 0.018 * S);
        backArmor.rotation.x = -0.10;
        seatSwivelPivot.add(backArmor);

        const louverGeo = makeRoundedBox(backArmorW * 0.62, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.6);
        const louverCount = backrestStyle === 'ribbed_high' ? 4 : 2;
        for (let i = 0; i < louverCount; i++) {
            const ly = backMidY - backArmorH * 0.24 + i * 0.028 * S;
            const louver = makeMesh(`stool_back_louver_${i}`, louverGeo, matDarkMetal);
            louver.position.set(0, ly, backZ - 0.030 * S);
            louver.rotation.x = 0.25;
            seatSwivelPivot.add(louver);
        }
        louverGeo.dispose();

        const plaqueFrame = makeMesh('stool_back_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.072 * S, 0.012 * S, 0.004 * S, 1, 2.6)), matDarkMetal);
        mountOnBounds(plaqueFrame, backArmor, '-z', 0.002 * S, [0, backArmorH * 0.22, 0], seatSwivelPivot);
        mountSurfaceDecal('stool_back_badge_decal', plaqueFrame, matDecal, [0.128 * S, 0.058 * S], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: seatSwivelPivot
        });

        const backCushion = markNamedPart(makeMesh(
            'stool_back_cushion',
            makeCurvedPatch(backArmorW * 0.90, backArmorH * 0.86, 0.036 * S, -0.22, 0.04, { segX: 10, segY: 6, oval: 0.15 }),
            matLeather
        ));
        backCushion.position.set(0, backMidY + 0.004 * S, backZ + 0.006 * S);
        backCushion.rotation.x = -0.10;
        seatSwivelPivot.add(backCushion);

        if (backrestStyle === 'holo_low') {
            const holoArch = markNamedPart(makeMesh(
                'stool_back_holo_fin',
                makeRoundedBox(backArmorW * 0.96, 0.068 * S, 0.016 * S, 0.007 * S, 2, 2.5),
                matGlass, false
            ));
            holoArch.position.set(0, backMidY + backArmorH * 0.56, backZ - 0.012 * S);
            holoArch.rotation.x = -0.12;
            const holoNeonPts = [
                [-backArmorW * 0.45, backMidY + backArmorH * 0.88, backZ - 0.016 * S],
                [0, backMidY + backArmorH * 0.92, backZ - 0.022 * S],
                [backArmorW * 0.45, backMidY + backArmorH * 0.88, backZ - 0.016 * S]
            ];
            const holoNeon = makeMesh('stool_back_neon_rail', makeTaperedTube(holoNeonPts, 0.0055 * S, 12, 6), matNeon, false);
            seatSwivelPivot.add(holoArch, holoNeon);
        } else {
            const headBolster = markNamedPart(makeMesh(
                'stool_back_head_bolster',
                makeRoundedBox(backArmorW * 0.72, 0.072 * S, 0.052 * S, 0.022 * S, 2, 2.2),
                matLeather
            ));
            headBolster.position.set(0, backMidY + backArmorH * 0.52, backZ + 0.002 * S);
            headBolster.rotation.x = -0.06;
            const crestNeonPts = [
                [-backArmorW * 0.34, backMidY + backArmorH * 0.68, backZ - 0.022 * S],
                [0, backMidY + backArmorH * 0.72, backZ - 0.026 * S],
                [backArmorW * 0.34, backMidY + backArmorH * 0.68, backZ - 0.022 * S]
            ];
            const crestNeon = makeMesh('stool_back_neon_rail', makeTaperedTube(crestNeonPts, 0.0055 * S, 12, 6), matNeon, false);
            seatSwivelPivot.add(headBolster, crestNeon);
        }
    } else {
        const grabPts = [
            [-0.12 * S, shellY + 0.004 * S, -L.seatD * 0.44],
            [-0.10 * S, shellY + 0.014 * S, -L.seatD * 0.56],
            [0.10 * S, shellY + 0.014 * S, -L.seatD * 0.56],
            [0.12 * S, shellY + 0.004 * S, -L.seatD * 0.44]
        ];
        const grabBar = markNamedPart(makeMesh('stool_rear_grab_bar', makeTaperedTube(grabPts, 0.011 * S, 16, 8), matChrome));
        seatSwivelPivot.add(grabBar);

        const rearPlaque = makeMesh('stool_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.6)), matDarkMetal);
        mountOnBounds(rearPlaque, seatChassis, '-z', 0.002 * S, [0, 0, 0], seatSwivelPivot);
        mountSurfaceDecal('stool_rear_badge_decal', rearPlaque, matDecal, [0.114 * S, 0.034 * S], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: seatSwivelPivot
        });
    }

    // 7. Cantilevered Cyber-Armrests
    if (hasArmrests) {
        const armPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.028 * S, 0.24 * S, 0.010 * S, 2, 2.35));
        const armCapGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armX = sgn * (L.seatW * 0.5 + 0.032 * S);
            const armY = cushionY + 0.145 * S;
            const armPts = [
                [sgn * (L.chassisW * 0.44), L.chassisH * 0.52, -0.02 * S],
                [sgn * (L.seatW * 0.50), shellY + 0.02 * S, -0.04 * S],
                [armX, cushionY + 0.075 * S, -0.06 * S],
                [armX, armY - 0.01 * S, -0.04 * S]
            ];
            const armBracket = markNamedPart(makeMesh(`stool_arm_bracket_${tag}`, makeTaperedTube(armPts, [0.015 * S, 0.014 * S, 0.013 * S, 0.012 * S], 14, 8), matDarkMetal));
            const armPad = markNamedPart(makeMesh(`stool_arm_pad_${tag}`, armPadGeo, matRubber));
            armPad.position.set(armX, armY, 0.01 * S);

            const armCap = makeMesh(`stool_arm_cap_${tag}`, armCapGeo, matChrome);
            armCap.position.set(armX + sgn * 0.020 * S, armY - 0.006 * S, -0.04 * S);
            armCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;

            const armPip = makeMesh(`stool_arm_neon_${tag}`, makeRoundedBox(0.008 * S, 0.008 * S, 0.085 * S, 0.003 * S, 1, 2.5), matNeon, false);
            armPip.position.set(armX + sgn * 0.024 * S, armY, 0.04 * S);

            seatSwivelPivot.add(armBracket, armPad, armCap, armPip);
        }
        armPadGeo.dispose();
        armCapGeo.dispose();
    }

    // 8. Hardware Sockets & Analytical Colliders
    addSocket('seat_point', seatSwivelPivot, [0, L.seatTopRelY, 0.015 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', seatSwivelPivot, [0, L.seatTopRelY, 0.015 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([rubberRing, basePlinth, colOuter, footRing], {
        name: 'col_stool_base',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'prop'
    });
    addAutoCollider(seatSwivelPivot, {
        name: 'col_stool_seat',
        type: 'box',
        parentNode: seatSwivelPivot,
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}