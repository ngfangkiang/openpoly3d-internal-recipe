// Asset: space_corridor_tube | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.0m octagonal pressurized space station corridor tube with walk-through interior,
// flush flat-X mating ends, optional viewport glazing, and asymmetric dorsal conduit rig.

export const meta = {
    id: 'space_corridor_tube',
    name: 'Space Corridor Tube',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.4, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_corridor', 'tiling_wall'],
    sceneTags: ['space', 'scifi', 'corridor', 'tube', 'station', 'modular', 'cleanroom'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_slate', 'colony_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        tubeWidth: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        hasViewport: { type: 'boolean', group: 'structure', default: true },
        hasConduitRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Habitat Tube',
            values: { colorway: 'orbital_white', accentColor: '', tubeHeight: 3.0, tubeWidth: 2.8, hasViewport: true, hasConduitRig: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Service Duct',
            values: { colorway: 'industrial_slate', accentColor: '', tubeHeight: 2.6, tubeWidth: 2.4, hasViewport: false, hasConduitRig: false, nightMode: false }
        },
        grand_max: {
            label: 'Wide Observation Concourse',
            values: { colorway: 'orbital_white', accentColor: '', tubeHeight: 3.4, tubeWidth: 3.2, hasViewport: true, hasConduitRig: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Red-Alert Corridor',
            values: { colorway: 'industrial_slate', accentColor: '#FF4D4F', tubeHeight: 3.0, tubeWidth: 2.8, hasViewport: true, hasConduitRig: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Armored Colony Bulkhead',
            values: { colorway: 'colony_amber', accentColor: '#FF9E2C', tubeHeight: 3.2, tubeWidth: 2.8, hasViewport: false, hasConduitRig: true, nightMode: false }
        }
    },
    relatedAssets: ['space_corridor_junction', 'space_airlock_bulkhead', 'space_habitat_pod', 'space_cargo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_slate', 'colony_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeHeight = clamp(options.tubeHeight, 2.6, 3.4, 3.0);
    const tubeWidth = clamp(options.tubeWidth, 2.4, 3.2, 2.8);
    const hasViewport = options.hasViewport !== undefined ? Boolean(options.hasViewport) : true;
    const hasConduitRig = options.hasConduitRig !== undefined ? Boolean(options.hasConduitRig) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tubeHeight, tubeWidth, hasViewport, hasConduitRig, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE3EC', trim: '#46505E', metal: '#8F9CAA', accent: '#2F6FD6', glass: '#7CC6F2', glow: '#00E5FF' },
        industrial_slate: { hull: '#586270', trim: '#343B46', metal: '#9AA6B4', accent: '#D4A24C', glass: '#6FB4D8', glow: '#00E5FF' },
        colony_amber: { hull: '#C9BFA8', trim: '#4B4842', metal: '#7E8690', accent: '#D97B29', glass: '#8FD3F4', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chamfer = 0.50;
    const wallT = 0.16;
    const flatZ = tubeWidth - chamfer * 2;
    const sideH = tubeHeight - chamfer * 2;
    const winW = 1.08;
    const winH = Math.min(0.84, sideH - 0.56);
    const cy = tubeHeight * 0.5;
    const winCenterY = cy + 0.04;

    const L = strictLayout({
        tubeLen: 2.0,
        tubeH: tubeHeight,
        tubeW: tubeWidth,
        halfW: tubeWidth * 0.5,
        cy,
        wallT,
        chamfer,
        flatZ,
        sideH,
        diagLen: chamfer * Math.SQRT2 + 0.12,
        deckTopY: wallT + 0.055,
        winW,
        winH,
        winCenterY,
        winBotY: winCenterY - winH * 0.5,
        winTopY: winCenterY + winH * 0.5,
        ribX: 0.89,
        ribW: 0.14,
        ribProud: 0.062,
        smoothness: roleProfile.smoothness || 2.5,
        hasViewport,
        hasConduitRig
    });

    const matHull = makeMat('mat_tube_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.54,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.tubeH]
    });
    const matTrim = makeMat('mat_tube_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.78,
        metalness: 0.12,
        aoYRange: [0, L.tubeH]
    });
    const matMetal = makeMat('mat_tube_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoYRange: [0, L.tubeH]
    });
    const matAccent = makeMat('mat_tube_accent', 'secondary_trim', {
        color: pal.accent,
        roughness: 0.42,
        metalness: 0.16,
        aoYRange: [0, L.tubeH]
    });
    const matGlass = makeMat('mat_tube_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.36,
        depthWrite: false
    });
    const matGlow = makeMat('mat_tube_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecalRoof = makeCanvasDecal('mat_decal_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(30, 38, 48, 0.85)';
        ctx.fillRect(16, 20, w - 32, h - 40);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 28, w - 48, h - 56);
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(36 + i * 76, 38, 42, 16);
            ctx.fillRect(36 + i * 76, h - 54, 42, 16);
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HAB-04', w * 0.5, h * 0.43, w - 80);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('PRESSURIZED LINK', w * 0.5, h * 0.66, w - 80);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.10 });

    const matDecalBadge = makeCanvasDecal('mat_decal_wall_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(28, 34, 44, 0.88)';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(18, 18, w - 36, 28);
        ctx.fillStyle = '#1E242C';
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIRLOCK ZONE', w * 0.5, 33, w - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px monospace';
        ctx.fillText('04-A', w * 0.5, h * 0.55, w - 40);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(32, h - 42, w - 64, 14);
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tube_hull) matByName.mat_tube_hull.color.set(p.hull);
        if (matByName.mat_tube_trim) matByName.mat_tube_trim.color.set(p.trim);
        if (matByName.mat_tube_metal) matByName.mat_tube_metal.color.set(p.metal);
        if (matByName.mat_tube_accent) matByName.mat_tube_accent.color.set(p.accent);
        if (matByName.mat_tube_glass) matByName.mat_tube_glass.color.set(p.glass);
        if (matByName.mat_tube_glow) {
            matByName.mat_tube_glow.color.set(g);
            setDayEmissive(matByName.mat_tube_glow, g, 0.42);
            setNightEmissive(matByName.mat_tube_glow, g, 1.65);
        }
    });

    // --- PRIMARY: Octagonal Pressurized Corridor Hull (Flat X Mating Ends) ---
    const bottomHull = markNamedPart(makeMesh(
        'hull_bottom_slab',
        makeRoundedBox(L.tubeLen, L.wallT, L.flatZ + 0.08, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matHull
    ));
    bottomHull.position.set(0, L.wallT * 0.5, 0);
    animGroup.add(bottomHull);

    const topHull = markNamedPart(makeMesh(
        'hull_top_crown',
        makeRoundedBox(L.tubeLen, L.wallT, L.flatZ + 0.08, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matHull
    ));
    topHull.position.set(0, L.tubeH - L.wallT * 0.5, 0);
    animGroup.add(topHull);

    const cheekGeo = makeRoundedBox(L.tubeLen, L.diagLen, L.wallT - 0.012, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    for (const sgnZ of [-1, 1]) {
        const zTag = sgnZ > 0 ? 'front' : 'back';
        for (const sgnY of [-1, 1]) {
            const yTag = sgnY > 0 ? 'upper' : 'lower';
            const cheek = makeMesh(`hull_cheek_${yTag}_${zTag}`, cheekGeo, matHull);
            const zPos = sgnZ * (L.halfW - L.chamfer * 0.5 - L.wallT * 0.35);
            const yPos = sgnY < 0
                ? (L.chamfer * 0.5 + L.wallT * 0.35)
                : (L.tubeH - (L.chamfer * 0.5 + L.wallT * 0.35));
            cheek.position.set(0, yPos, zPos);
            cheek.rotation.x = sgnZ * (-sgnY) * Math.PI * 0.25;
            animGroup.add(cheek);
        }
    }
    cheekGeo.dispose();

    // Exterior Under-Keel Mounting Skids (Seated on y = 0, inset from X = +-1.0)
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.86, 0.14, 0.18, 0.016, 1, L.smoothness));
    for (const sgnZ of [-1, 1]) {
        const tag = sgnZ > 0 ? 'front' : 'back';
        const skid = makeMesh(`hull_keel_skid_${tag}`, skidGeo, matTrim);
        skid.position.set(0, 0.07, sgnZ * (L.flatZ * 0.5 + 0.05));
        animGroup.add(skid);
    }
    skidGeo.dispose();

    // Vertical Side Walls (Viewport Opening vs Armored Bulkhead Bay)
    const wallCenterZ = L.halfW - L.wallT * 0.5;
    let frontPierMesh = null;
    let backPierMesh = null;

    if (L.hasViewport) {
        const pierW = (L.tubeLen - L.winW) * 0.5;
        const pierGeo = makeRoundedBox(pierW, L.sideH, L.wallT, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
        const sillH = L.winBotY - L.chamfer;
        const lintelH = (L.tubeH - L.chamfer) - L.winTopY;
        const sillGeo = makeRoundedBox(L.winW, sillH, L.wallT, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
        const lintelGeo = makeRoundedBox(L.winW, lintelH, L.wallT, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
        const bezelHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.12, 0.068, L.wallT + 0.056, 0.014, 1, L.smoothness));
        const bezelVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.winH + 0.02, L.wallT + 0.056, 0.014, 1, L.smoothness));
        const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, L.winH, 0.058, 0.010, 1, L.smoothness));
        const glassGeo = makeRoundedBox(L.winW + 0.02, L.winH + 0.02, 0.024, 0.004, 1, 2.2);

        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'front' : 'back';
            const zWall = sgnZ * wallCenterZ;

            for (const sgnX of [-1, 1]) {
                const xTag = sgnX > 0 ? 'r' : 'l';
                const pier = makeMesh(`wall_pier_${zTag}_${xTag}`, pierGeo, matHull);
                pier.position.set(sgnX * (L.tubeLen * 0.5 - pierW * 0.5), L.cy, zWall);
                animGroup.add(pier);
                if (sgnZ > 0 && sgnX > 0) frontPierMesh = pier;
                if (sgnZ < 0 && sgnX < 0) backPierMesh = pier;
            }

            const sill = makeMesh(`wall_sill_${zTag}`, sillGeo, matHull);
            sill.position.set(0, L.chamfer + sillH * 0.5, zWall);
            animGroup.add(sill);

            const lintel = makeMesh(`wall_lintel_${zTag}`, lintelGeo, matHull);
            lintel.position.set(0, L.winTopY + lintelH * 0.5, zWall);
            animGroup.add(lintel);

            const bTop = makeMesh(`viewport_bezel_top_${zTag}`, bezelHorizGeo, matTrim);
            bTop.position.set(0, L.winTopY + 0.024, zWall);
            const bBot = makeMesh(`viewport_bezel_bot_${zTag}`, bezelHorizGeo, matTrim);
            bBot.position.set(0, L.winBotY - 0.024, zWall);
            const bL = makeMesh(`viewport_bezel_l_${zTag}`, bezelVertGeo, matTrim);
            bL.position.set(-(L.winW * 0.5 + 0.024), L.winCenterY, zWall);
            const bR = makeMesh(`viewport_bezel_r_${zTag}`, bezelVertGeo, matTrim);
            bR.position.set(L.winW * 0.5 + 0.024, L.winCenterY, zWall);

            const mullion = makeMesh(`viewport_mullion_${zTag}`, mullionGeo, matMetal);
            mullion.position.set(0, L.winCenterY, zWall);
            const glass = markNamedPart(makeMesh(`viewport_glass_${zTag}`, glassGeo, matGlass, false));
            glass.position.set(0, L.winCenterY, zWall);

            animGroup.add(bTop, bBot, bL, bR, mullion, glass);
        }
        pierGeo.dispose();
        sillGeo.dispose();
        lintelGeo.dispose();
        bezelHorizGeo.dispose();
        bezelVertGeo.dispose();
        mullionGeo.dispose();
        glassGeo.dispose();
    } else {
        const solidWallGeo = makeRoundedBox(L.tubeLen, L.sideH, L.wallT, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
        const extBayGeo = makeRecessedPanel(1.12, L.sideH * 0.56, 0.068, 0.08, 0.036, 0.010, { face: '+z' });
        const extBayBackGeo = makeRecessedPanel(1.12, L.sideH * 0.56, 0.068, 0.08, 0.036, 0.010, { face: '-z' });
        const intBayFrontGeo = makeRecessedPanel(1.12, L.sideH * 0.50, 0.056, 0.07, 0.030, 0.008, { face: '-z' });
        const intBayBackGeo = makeRecessedPanel(1.12, L.sideH * 0.50, 0.056, 0.07, 0.030, 0.008, { face: '+z' });

        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'front' : 'back';
            const wall = markNamedPart(makeMesh(`wall_armored_${zTag}`, solidWallGeo, matHull));
            wall.position.set(0, L.cy, sgnZ * wallCenterZ);
            animGroup.add(wall);
            if (sgnZ > 0) frontPierMesh = wall;
            else backPierMesh = wall;

            const extBay = makeMesh(`wall_armor_bay_${zTag}`, sgnZ > 0 ? extBayGeo : extBayBackGeo, matTrim);
            extBay.position.set(0, L.cy, sgnZ * (L.halfW + 0.022));
            animGroup.add(extBay);

            const intBay = makeMesh(`wall_interior_bay_${zTag}`, sgnZ > 0 ? intBayFrontGeo : intBayBackGeo, matTrim);
            intBay.position.set(0, L.cy + 0.04, sgnZ * (L.halfW - L.wallT - 0.020));
            animGroup.add(intBay);
        }
        solidWallGeo.dispose();
        extBayGeo.dispose();
        extBayBackGeo.dispose();
        intBayFrontGeo.dispose();
        intBayBackGeo.dispose();
    }

    // --- SECONDARY: Exterior Exoskeletal Pressure Ribs (Strictly Inboard |x| <= 0.96m) ---
    const ribTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribW, L.ribProud + 0.04, L.flatZ + 0.04, 0.014, 1, L.smoothness));
    const ribSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribW, L.sideH - 0.04, L.ribProud + 0.04, 0.014, 1, L.smoothness));
    const ribDiagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribW, L.diagLen - 0.06, L.ribProud + 0.03, 0.012, 1, L.smoothness));
    const ribFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribW + 0.02, 0.14, 0.22, 0.014, 1, L.smoothness));

    for (const sgnX of [-1, 1]) {
        const xTag = sgnX > 0 ? 'r' : 'l';
        const rx = sgnX * L.ribX;

        const rTop = markNamedPart(makeMesh(`exo_rib_top_${xTag}`, ribTopGeo, matMetal));
        rTop.position.set(rx, L.tubeH + L.ribProud * 0.5 - 0.01, 0);
        animGroup.add(rTop);

        for (const sgnZ of [-1, 1]) {
            const zTag = sgnZ > 0 ? 'front' : 'back';
            const rSide = makeMesh(`exo_rib_side_${xTag}_${zTag}`, ribSideGeo, matMetal);
            rSide.position.set(rx, L.cy, sgnZ * (L.halfW + L.ribProud * 0.5 - 0.01));
            animGroup.add(rSide);

            for (const sgnY of [-1, 1]) {
                const yTag = sgnY > 0 ? 'upper' : 'lower';
                const rDiag = makeMesh(`exo_rib_diag_${xTag}_${yTag}_${zTag}`, ribDiagGeo, matMetal);
                const zPos = sgnZ * (L.halfW - L.chamfer * 0.5 + L.ribProud * 0.36);
                const yPos = sgnY < 0
                    ? (L.chamfer * 0.5 - L.ribProud * 0.36)
                    : (L.tubeH - (L.chamfer * 0.5 - L.ribProud * 0.36));
                rDiag.position.set(rx, yPos, zPos);
                rDiag.rotation.x = sgnZ * (-sgnY) * Math.PI * 0.25;
                animGroup.add(rDiag);
            }

            const foot = makeMesh(`exo_rib_foot_${xTag}_${zTag}`, ribFootGeo, matAccent);
            foot.position.set(rx, 0.07, sgnZ * (L.flatZ * 0.5 + 0.08));
            animGroup.add(foot);
        }
    }
    ribTopGeo.dispose();
    ribSideGeo.dispose();
    ribDiagGeo.dispose();
    ribFootGeo.dispose();

    // Accent Stripe Bands Along Exterior Upper Shoulders
    const stripeGeo = makeRoundedBox(1.56, 0.056, 0.026, 0.006, 1, L.smoothness);
    for (const sgnZ of [-1, 1]) {
        const zTag = sgnZ > 0 ? 'front' : 'back';
        const stripe = makeMesh(`hull_accent_stripe_${zTag}`, stripeGeo, matAccent);
        stripe.position.set(0, L.tubeH - L.chamfer + 0.04, sgnZ * (L.halfW + 0.010));
        animGroup.add(stripe);
    }
    stripeGeo.dispose();

    // --- SECONDARY: Interior Walkable Deck, Guide Lights, Handrails & Overhead Lighting ---
    const deckW = L.flatZ - 0.22;
    const deckSlab = markNamedPart(makeMesh(
        'interior_deck_walkway',
        makeRoundedBox(L.tubeLen, 0.055, deckW, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    deckSlab.position.set(0, L.wallT + 0.0275, 0);
    animGroup.add(deckSlab);

    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.016, deckW - 0.14, 0.004, 1, 2.4));
    for (const [idx, tx] of [-0.72, -0.36, 0.0, 0.36, 0.72].entries()) {
        const tread = makeMesh(`deck_tread_rib_${idx + 1}`, treadGeo, matMetal);
        tread.position.set(tx, L.deckTopY + 0.006, 0);
        animGroup.add(tread);
    }
    treadGeo.dispose();

    const guideHouseGeo = makeRoundedBox(1.92, 0.036, 0.072, 0.008, 1, 2.4);
    const guideStripGeo = makeRoundedBox(1.88, 0.018, 0.034, 0.004, 1, 2.2);
    for (const sgnZ of [-1, 1]) {
        const zTag = sgnZ > 0 ? 'front' : 'back';
        const gz = sgnZ * (deckW * 0.5 + 0.052);
        const house = makeMesh(`floor_guide_housing_${zTag}`, guideHouseGeo, matTrim);
        house.position.set(0, L.wallT + 0.018, gz);
        const strip = makeMesh(`floor_guide_glow_${zTag}`, guideStripGeo, matGlow, false);
        strip.position.set(0, L.wallT + 0.036, gz);
        animGroup.add(house, strip);
    }
    guideHouseGeo.dispose();
    guideStripGeo.dispose();

    // Interior Safety Handrails + Brackets
    const railGeo = makeRoundedBox(1.68, 0.034, 0.034, 0.012, 1, 2.6);
    const railBracketGeo = makeRoundedBox(0.052, 0.046, 0.088, 0.008, 1, 2.4);
    const railInnerZ = L.halfW - L.wallT - 0.068;
    const railY = Math.min(0.96, L.winBotY - 0.08);
    for (const sgnZ of [-1, 1]) {
        const zTag = sgnZ > 0 ? 'front' : 'back';
        const rail = makeMesh(`interior_handrail_${zTag}`, railGeo, matMetal);
        rail.position.set(0, railY, sgnZ * railInnerZ);
        animGroup.add(rail);
        for (const sgnX of [-1, 1]) {
            const xTag = sgnX > 0 ? 'r' : 'l';
            const br = makeMesh(`handrail_bracket_${zTag}_${xTag}`, railBracketGeo, matTrim);
            br.position.set(sgnX * 0.66, railY, sgnZ * (L.halfW - L.wallT - 0.032));
            animGroup.add(br);
        }
    }
    railGeo.dispose();
    railBracketGeo.dispose();

    // Interior Ceiling Light Bar & Rib Arches
    const ceilHouse = markNamedPart(makeMesh(
        'ceiling_light_housing',
        makeRoundedBox(1.52, 0.048, 0.30, 0.010, 1, L.smoothness),
        matTrim
    ));
    ceilHouse.position.set(0, L.tubeH - L.wallT - 0.020, 0);
    animGroup.add(ceilHouse);

    const ceilLens = markNamedPart(makeMesh(
        'ceiling_light_lens',
        makeRoundedBox(1.42, 0.022, 0.16, 0.006, 1, 2.2),
        matGlow,
        false
    ));
    ceilLens.position.set(0, L.tubeH - L.wallT - 0.044, 0);
    animGroup.add(ceilLens);

    const intArchGeo = makeRoundedBox(0.085, 0.056, L.flatZ - 0.12, 0.010, 1, L.smoothness);
    for (const sgnX of [-1, 1]) {
        const xTag = sgnX > 0 ? 'r' : 'l';
        const arch = makeMesh(`interior_ceiling_rib_${xTag}`, intArchGeo, matMetal);
        arch.position.set(sgnX * 0.86, L.tubeH - L.wallT - 0.024, 0);
        animGroup.add(arch);
    }
    intArchGeo.dispose();

    // --- TERTIARY: Top-Down Dorsal Detail (Rails, Maintenance Hatch, Stencil Decal) ---
    const roofRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.62, 0.048, 0.072, 0.012, 1, L.smoothness));
    for (const sgnZ of [-1, 1]) {
        const zTag = sgnZ > 0 ? 'front' : 'back';
        const rRail = makeMesh(`dorsal_roof_rail_${zTag}`, roofRailGeo, matTrim);
        rRail.position.set(0, L.tubeH + 0.020, sgnZ * (L.flatZ * 0.34));
        animGroup.add(rRail);
    }
    roofRailGeo.dispose();

    const roofHatch = markNamedPart(makeMesh(
        'dorsal_maintenance_hatch',
        makeRecessedPanel(1.18, 0.052, Math.min(0.68, L.flatZ * 0.44), 0.065, 0.022, 0.010, { face: '+y' }),
        matTrim
    ));
    roofHatch.position.set(0, L.tubeH + 0.022, 0.06);
    animGroup.add(roofHatch);

    mountSurfaceDecal('decal_roof_id', roofHatch, matDecalRoof, [0.92, 0.44], {
        face: '+y',
        surfaceOffset: 0.005,
        insideRecess: true,
        recessDepth: 0.022,
        conformToSurface: 'auto'
    });

    if (frontPierMesh) {
        mountSurfaceDecal('decal_front_badge', frontPierMesh, matDecalBadge, [0.28, 0.28], {
            face: '+z',
            surfaceOffset: 0.005,
            offsetUV: [0, 0.14],
            conformToSurface: 'auto'
        });
    }
    if (backPierMesh) {
        mountSurfaceDecal('decal_back_badge', backPierMesh, matDecalBadge, [0.28, 0.28], {
            face: '-z',
            surfaceOffset: 0.005,
            offsetUV: [0, 0.14],
            conformToSurface: 'auto'
        });
    }

    // --- STRUCTURE KNOB: Optional Asymmetric Dorsal Conduit Rig & Pressure Canister ---
    if (L.hasConduitRig) {
        const rPipeMain = 0.046;
        const rPipeSub = 0.028;
        const pipeZMain = -(L.flatZ * 0.28);
        const pipeZSub = -(L.flatZ * 0.18);

        const mainPipeGeo = makeTaperedTube(
            [[-0.96, L.tubeH + 0.052, pipeZMain], [0, L.tubeH + 0.052, pipeZMain], [0.96, L.tubeH + 0.052, pipeZMain]],
            rPipeMain, 10, 10, { capEnds: true }
        );
        const mainPipe = markNamedPart(makeMesh('dorsal_conduit_main', mainPipeGeo, matMetal));
        animGroup.add(mainPipe);
        mainPipeGeo.dispose();

        const subPipeGeo = makeTaperedTube(
            [[-0.96, L.tubeH + 0.036, pipeZSub], [0, L.tubeH + 0.036, pipeZSub], [0.96, L.tubeH + 0.036, pipeZSub]],
            rPipeSub, 10, 8, { capEnds: true }
        );
        const subPipe = makeMesh('dorsal_conduit_sub', subPipeGeo, matAccent);
        animGroup.add(subPipe);
        subPipeGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.115, 0.28, 0.012, 1, L.smoothness));
        for (const [ci, cx] of [-0.58, 0.0, 0.58].entries()) {
            const clampMesh = makeMesh(`conduit_clamp_${ci + 1}`, clampGeo, matTrim);
            clampMesh.position.set(cx, L.tubeH + 0.048, (pipeZMain + pipeZSub) * 0.5);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        // Asymmetric Pressurized Coolant Tank on Front-Upper Shoulder (+Z)
        const rTank = 0.095;
        const tankProfile = [
            [0, -0.34], [rTank * 0.72, -0.33], [rTank, -0.27],
            [rTank, 0.27], [rTank * 0.72, 0.33], [0, 0.34]
        ];
        const tankGeo = makeLatheProfile(tankProfile, 14, null, 38);
        const tank = markNamedPart(makeMesh('exterior_coolant_tank', tankGeo, matAccent));
        const tankY = L.tubeH - L.chamfer * 0.42 + 0.075;
        const tankZ = L.halfW - L.chamfer * 0.42 + 0.075;
        tank.position.set(0.32, tankY, tankZ);
        tank.rotation.z = Math.PI * 0.5;
        animGroup.add(tank);
        tankGeo.dispose();

        const tankStrapGeo = makeRoundedBox(0.052, rTank * 2.15, rTank * 2.15, 0.014, 1, 2.6);
        for (const [si, sx] of [0.14, 0.50].entries()) {
            const strap = makeMesh(`coolant_tank_strap_${si + 1}`, tankStrapGeo, matTrim);
            strap.position.set(sx, tankY - 0.015, tankZ - 0.015);
            strap.rotation.x = -Math.PI * 0.25;
            animGroup.add(strap);
        }
        tankStrapGeo.dispose();

        // Interior Overhead Cable Bundle (Upper-Back Cove)
        const cableGeo = makeTaperedTube(
            [[-0.96, L.tubeH - L.wallT - 0.055, -(L.flatZ * 0.5 - 0.08)], [0.96, L.tubeH - L.wallT - 0.055, -(L.flatZ * 0.5 - 0.08)]],
            0.024, 8, 8, { capEnds: true }
        );
        const cable = makeMesh('interior_overhead_cable', cableGeo, matTrim);
        animGroup.add(cable);
        cableGeo.dispose();
    }

    // --- SOCKETS & WALK-THROUGH ANALYTICAL COLLIDERS ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('tile_center', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_tube_floor',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [1.0, L.deckTopY * 0.5, L.halfW],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tube_roof',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.tubeH - L.wallT * 0.5, 0],
        halfExtents: [1.0, L.wallT * 0.5, L.halfW],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tube_wall_front',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.cy, L.halfW - L.wallT * 0.5],
        halfExtents: [1.0, L.cy, L.wallT * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tube_wall_back',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.cy, -(L.halfW - L.wallT * 0.5)],
        halfExtents: [1.0, L.cy, L.wallT * 0.5],
        layer: 'architecture'
    });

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