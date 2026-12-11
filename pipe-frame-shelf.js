// Asset: pipe_frame_shelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Industrial pipe-frame shelving unit with cast flanges, T-fittings, rear X-bracing, Edison pipe lamps, and curated shelf props.
// Rig: static_diorama | Pivot: bottom-center (bottom-only) | Archetype: ergonomic_furniture

export const meta = {
    id: 'pipe_frame_shelf',
    name: 'Pipe Frame Shelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_shelving', 'surface_placement', 'industrial_decor'],
    sceneTags: ['shelf', 'bookcase', 'pipe', 'industrial', 'loft', 'furniture', 'interior', 'wood', 'metal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'loft_iron_walnut', options: ['loft_iron_walnut', 'brass_oak_atelier', 'matte_slate_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.85, max: 1.55, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasBackBracing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Loft Iron & Walnut', values: { colorway: 'loft_iron_walnut', accentColor: '', widthSpan: 1.20, shelfTiers: 4, hasBackBracing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Tier Slate', values: { colorway: 'matte_slate_birch', accentColor: '', widthSpan: 0.85, shelfTiers: 3, hasBackBracing: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 5-Tier Atelier', values: { colorway: 'brass_oak_atelier', accentColor: '', widthSpan: 1.55, shelfTiers: 5, hasBackBracing: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Edison Night Loft', values: { colorway: 'loft_iron_walnut', accentColor: '#FF9E2C', widthSpan: 1.25, shelfTiers: 4, hasBackBracing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Low Credenza', values: { colorway: 'brass_oak_atelier', accentColor: '#00E5FF', widthSpan: 1.35, shelfTiers: 3, hasBackBracing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['industrial_work_desk', 'loft_pendant_lamp', 'vintage_leather_armchair', 'rolling_bar_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['loft_iron_walnut', 'brass_oak_atelier', 'matte_slate_birch'], 'loft_iron_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.85, 1.55, 1.20);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const hasBackBracing = options.hasBackBracing !== undefined ? Boolean(options.hasBackBracing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, hasBackBracing, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        loft_iron_walnut: {
            wood: '#855632', pipe: '#353B45', trim: '#D4A24C',
            crate: '#6A4E37', bookA: '#C93B4B', bookB: '#2F6FD6',
            pot: '#C87654', plant: '#3B8C5A', glow: '#FF9E2C'
        },
        brass_oak_atelier: {
            wood: '#A97A4B', pipe: '#4C433B', trim: '#E0B25A',
            crate: '#4F5A54', bookA: '#2E6F40', bookB: '#B84A39',
            pot: '#EFE5D5', plant: '#4A9652', glow: '#FFD27A'
        },
        matte_slate_birch: {
            wood: '#D6B992', pipe: '#434B57', trim: '#B8C4D0',
            crate: '#525B68', bookA: '#2F6FD6', bookB: '#E09638',
            pot: '#5C6773', plant: '#469A64', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.loft_iron_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierGapRaw = shelfTiers === 5 ? 0.34 : (shelfTiers === 4 ? 0.38 : 0.40);
    const baseYRaw = 0.16;
    const topYRaw = baseYRaw + (shelfTiers - 1) * tierGapRaw;
    const postH = (topYRaw + 0.14) * S;

    const L = strictLayout({
        S,
        shelfW: widthSpan * S,
        shelfD: 0.42 * S,
        plankThick: 0.042 * S,
        tierCount: shelfTiers,
        tierGap: tierGapRaw * S,
        baseY: baseYRaw * S,
        topY: topYRaw * S,
        postH,
        postInsetX: 0.075 * S,
        postInsetZ: 0.055 * S,
        rPipe: 0.017 * S,
        rCollar: 0.026 * S,
        rFlange: 0.048 * S,
        rRail: 0.013 * S,
        rBrace: 0.009 * S,
        flangeH: 0.026 * S,
        smoothness: Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.4))
    });

    const postX = L.shelfW * 0.5 - L.postInsetX;
    const postZ = L.shelfD * 0.5 - L.postInsetZ;
    const plankW = L.shelfW;
    const plankD = L.shelfD;
    const tierYs = [];
    for (let i = 0; i < L.tierCount; i++) {
        tierYs.push(L.baseY + i * L.tierGap);
    }

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matPipe = makeMat('mat_shelf_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_shelf_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCrate = makeMat('mat_shelf_crate', 'secondary_trim', {
        color: pal.crate, roughness: 0.84, metalness: 0.03, microKind: 'woven_basket'
    });
    const matBookA = makeMat('mat_shelf_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookB = makeMat('mat_shelf_book_b', 'secondary_trim', {
        color: pal.bookB, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
    });
    const matPages = makeMat('mat_shelf_pages', 'primary_surface', {
        color: '#F4ECDC', roughness: 0.86, metalness: 0.0
    });
    const matPot = makeMat('mat_shelf_pot', 'stone_mineral', {
        color: pal.pot, roughness: 0.52, metalness: 0.04
    });
    const matPlant = makeMat('mat_shelf_plant', 'cloth_accent', {
        color: pal.plant, roughness: 0.66, metalness: 0.02
    });
    const matGlass = makeMat('mat_shelf_glass', 'glass_clear', {
        color: '#DCEEFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_shelf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_shelf_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252A32';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8C478';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIPEWORKS // NO.04', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#A8B2BE';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('HEAVY DUTY MODULAR RACK', w * 0.5, h * 0.74, w - 56);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.32, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.loft_iron_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_pipe) matByName.mat_shelf_pipe.color.set(p.pipe);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.trim);
        if (matByName.mat_shelf_crate) matByName.mat_shelf_crate.color.set(p.crate);
        if (matByName.mat_shelf_book_a) matByName.mat_shelf_book_a.color.set(p.bookA);
        if (matByName.mat_shelf_book_b) matByName.mat_shelf_book_b.color.set(p.bookB);
        if (matByName.mat_shelf_pot) matByName.mat_shelf_pot.color.set(p.pot);
        if (matByName.mat_shelf_plant) matByName.mat_shelf_plant.color.set(p.plant);
        if (matByName.mat_shelf_glow) {
            matByName.mat_shelf_glow.color.set(g);
            setDayEmissive(matByName.mat_shelf_glow, g, 0.24);
            setNightEmissive(matByName.mat_shelf_glow, g, 1.65);
        }
    });

    // 1. Vertical Pipe Uprights, Cast Floor Flanges & Top Finial Caps
    const postGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rPipe, 0.008 * S],
        [L.rPipe, L.postH],
        [0, L.postH]
    ], 12);
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange, 0],
        [L.rFlange, L.flangeH * 0.45],
        [L.rFlange * 0.72, L.flangeH * 0.65],
        [L.rCollar, L.flangeH],
        [L.rCollar, L.flangeH + 0.022 * S],
        [0, L.flangeH + 0.022 * S]
    ], 12);
    const topCapGeo = makeLatheProfile([
        [0, 0],
        [L.rCollar * 1.04, 0],
        [L.rCollar * 1.04, 0.024 * S],
        [L.rPipe * 1.25, 0.036 * S],
        [L.rPipe * 0.7, 0.044 * S],
        [0, 0.046 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rCollar, -0.022 * S],
        [L.rCollar * 1.08, -0.012 * S],
        [L.rCollar * 1.08, 0.012 * S],
        [L.rCollar, 0.022 * S],
        [0, 0.022 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * postX;
            const pz = sz * postZ;
            const post = markNamedPart(makeMesh(`pipe_upright_${tag}`, postGeo, matPipe));
            post.position.set(px, 0, pz);
            const flange = markNamedPart(makeMesh(`pipe_flange_${tag}`, flangeGeo, matTrim));
            flange.position.set(px, 0, pz);
            const cap = makeMesh(`pipe_cap_${tag}`, topCapGeo, matTrim);
            cap.position.set(px, L.postH - 0.008 * S, pz);
            animGroup.add(post, flange, cap);
        }
    }

    // 2. Shelf Planks, Under-Shelf Support Pipe Rails, T-Collars & Rear Guard Rails
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.plankThick, plankD, 0.014 * S, 2, L.smoothness));
    const endBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.plankThick + 0.006 * S, plankD + 0.006 * S, 0.005 * S, 1, 2.5));
    const rearFlangeGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.034 * S, 0.012 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
    ], 10);

    for (let i = 0; i < L.tierCount; i++) {
        const yPlankCenter = tierYs[i];
        const yRail = yPlankCenter - L.plankThick * 0.5 - L.rRail * 0.72;
        const yGuard = yPlankCenter + L.plankThick * 0.5 + 0.048 * S;

        const plank = markNamedPart(makeMesh(`shelf_plank_${i + 1}`, plankGeo, matWood));
        plank.position.set(0, yPlankCenter, 0);
        animGroup.add(plank);

        if (i === 0 || i === L.tierCount - 1) {
            for (const sx of [-1, 1]) {
                const band = makeMesh(`shelf_edge_band_${i + 1}_${sx > 0 ? 'l' : 'r'}`, endBandGeo, matTrim);
                band.position.set(sx * (plankW * 0.5 - 0.006 * S), yPlankCenter, 0);
                animGroup.add(band);
            }
        }

        // Front & Rear Horizontal Pipe Beams supporting each plank
        makeStrutBetween(`pipe_rail_front_${i + 1}`, [-postX, yRail, postZ], [postX, yRail, postZ], L.rRail, matPipe, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });
        makeStrutBetween(`pipe_rail_rear_${i + 1}`, [-postX, yRail, -postZ], [postX, yRail, -postZ], L.rRail, matPipe, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });

        // Left & Right Side Pipe Stretchers
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`pipe_side_rung_${i + 1}_${sideTag}`, [sx * postX, yRail, -postZ], [sx * postX, yRail, postZ], L.rRail, matPipe, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });
            for (const sz of [-1, 1]) {
                const col = makeMesh(`pipe_collar_${i + 1}_${sideTag}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matTrim);
                col.position.set(sx * postX, yRail, sz * postZ);
                animGroup.add(col);
            }
        }

        // Rear Anti-Fall Guard Bar (ensures back 3/4 is always detailed even when X-bracing is off)
        makeStrutBetween(`pipe_guard_rear_${i + 1}`, [-postX, yGuard, -postZ], [postX, yGuard, -postZ], L.rBrace, matTrim, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });
    }

    // Top Side Tie-Bars & Rear Wall-Anchor Flange Brackets (Back 3/4 Structural Detail)
    const topTieY = L.postH - 0.028 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`pipe_top_tie_${tag}`, [sx * postX, topTieY, -postZ], [sx * postX, topTieY, postZ], L.rRail, matPipe, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });
        const wallAnchor = makeMesh(`rear_wall_bracket_${tag}`, rearFlangeGeo, matTrim);
        wallAnchor.rotation.x = -Math.PI * 0.5;
        wallAnchor.position.set(sx * postX, topTieY - 0.08 * S, -postZ - 0.036 * S);
        animGroup.add(wallAnchor);
        makeStrutBetween(`rear_wall_stem_${tag}`, [sx * postX, topTieY - 0.08 * S, -postZ], [sx * postX, topTieY - 0.08 * S, -postZ - 0.042 * S], L.rBrace * 1.15, matPipe, { parent: animGroup, embed: 0.008 * S, radialSeg: 8 });
    }

    // 3. Optional Rear X-Cross Tension Bracing & Arching Edison Pipe-Lamp Rail
    if (hasBackBracing) {
        const braceBotY = tierYs[0] - L.plankThick * 0.5 - L.rRail * 0.72;
        const braceTopY = tierYs[L.tierCount - 1] - L.plankThick * 0.5 - L.rRail * 0.72;
        const braceMidY = (braceBotY + braceTopY) * 0.5;
        const braceZ1 = -postZ - 0.010 * S;
        const braceZ2 = -postZ - 0.022 * S;

        markNamedPart(makeStrutBetween('rear_x_brace_a', [-postX, braceBotY, braceZ1], [postX, braceTopY, braceZ1], L.rBrace, matPipe, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }));
        markNamedPart(makeStrutBetween('rear_x_brace_b', [postX, braceBotY, braceZ2], [-postX, braceTopY, braceZ2], L.rBrace, matPipe, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }));

        const bossGeo = makeLatheProfile([
            [0, -0.018 * S], [0.042 * S, -0.018 * S], [0.048 * S, 0], [0.042 * S, 0.018 * S], [0, 0.018 * S]
        ], 12);
        const boss = markNamedPart(makeMesh('rear_x_center_boss', bossGeo, matTrim));
        boss.rotation.x = Math.PI * 0.5;
        boss.position.set(0, braceMidY, (braceZ1 + braceZ2) * 0.5);
        animGroup.add(boss);
        bossGeo.dispose();

        // Top Arching Edison Pipe-Lamp Rail
        const lampTopY = L.postH + 0.22 * S;
        const lampFwdZ = 0.06 * S;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const armPts = [
                [sx * postX, L.postH - 0.01 * S, -postZ],
                [sx * postX, lampTopY - 0.02 * S, -postZ],
                [sx * postX, lampTopY, -postZ * 0.25],
                [sx * postX, lampTopY, lampFwdZ]
            ];
            const armGeo = makeTaperedTube(armPts, L.rRail * 0.92, 16, 8);
            const arm = markNamedPart(makeMesh(`edison_lamp_arm_${tag}`, armGeo, matPipe));
            animGroup.add(arm);
        }
        makeStrutBetween('edison_lamp_crossbar', [-postX, lampTopY, lampFwdZ], [postX, lampTopY, lampFwdZ], L.rRail * 0.92, matPipe, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });

        const shadeGeo = makeLatheProfile([
            [0, 0.072 * S], [0.024 * S, 0.072 * S], [0.032 * S, 0.052 * S],
            [0.076 * S, 0.0], [0.068 * S, 0.0], [0.024 * S, 0.048 * S], [0, 0.048 * S]
        ], 12);
        const bulbGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0.008 * S], [0.028 * S, 0.028 * S],
            [0.026 * S, 0.052 * S], [0.014 * S, 0.066 * S], [0, 0.068 * S]
        ], 10);
        const filamentGeo = makeLatheProfile([
            [0, 0.016 * S], [0.011 * S, 0.024 * S], [0.011 * S, 0.046 * S], [0, 0.052 * S]
        ], 8);

        const lampXs = L.shelfW >= 1.35 * S ? [-L.shelfW * 0.28, 0, L.shelfW * 0.28] : [-L.shelfW * 0.22, L.shelfW * 0.22];
        for (let k = 0; k < lampXs.length; k++) {
            const lx = lampXs[k];
            const collar = makeMesh(`edison_lamp_collar_${k + 1}`, collarGeo, matTrim);
            collar.rotation.z = Math.PI * 0.5;
            collar.position.set(lx, lampTopY, lampFwdZ);
            const shade = markNamedPart(makeMesh(`edison_lamp_shade_${k + 1}`, shadeGeo, matPipe));
            shade.position.set(lx, lampTopY - 0.088 * S, lampFwdZ);
            const bulb = makeMesh(`edison_lamp_glass_${k + 1}`, bulbGeo, matGlass, false);
            bulb.position.set(lx, lampTopY - 0.118 * S, lampFwdZ);
            const fil = makeMesh(`edison_lamp_filament_${k + 1}`, filamentGeo, matGlow, false);
            fil.position.set(lx, lampTopY - 0.118 * S, lampFwdZ);
            animGroup.add(collar, shade, bulb, fil);
        }
        shadeGeo.dispose();
        bulbGeo.dispose();
        filamentGeo.dispose();
    }

    // 4. Front Brass Maker's Plaque (mounted cleanly via mountOnBounds + mountSurfaceDecal)
    const bottomPlank = animGroup.getObjectByName('shelf_plank_1');
    const plaqueW = Math.min(0.24 * S, L.shelfW * 0.26);
    const plaqueH = 0.032 * S;
    const plaqueFrame = markNamedPart(makeMesh('shelf_maker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.010 * S, 0.003 * S, 1, 2.5)), matTrim));
    mountOnBounds(plaqueFrame, bottomPlank, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('shelf_maker_plaque_face', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.78], {
        face: '+z', surfaceOffset: 0.0035 * S, conformToSurface: 'auto'
    });

    // 5. Curated Asymmetric Lifestyle Props (Woven Storage Crate, Book Stack, Ceramic Planter)
    const ySurf0 = tierYs[0] + L.plankThick * 0.5;
    const crateW = Math.min(0.36 * S, L.shelfW * 0.34);
    const crateH = Math.min(0.22 * S, L.tierGap * 0.62);
    const crateD = L.shelfD * 0.72;
    const crateX = -L.shelfW * 0.24;
    const crateMesh = markNamedPart(makeMesh('prop_storage_crate', makeRecessedPanel(crateW, crateH, crateD, 0.020 * S, crateH * 0.78, 0.006 * S, { upAxis: '+y' }), matCrate));
    crateMesh.position.set(crateX, ySurf0 + crateH * 0.5 - 0.004 * S, 0.01 * S);
    const crateHandle = makeMesh('prop_crate_handle', bakeConvexEdgeHighlight(makeRoundedBox(crateW * 0.34, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matTrim);
    crateHandle.position.set(crateX, ySurf0 + crateH * 0.68, crateD * 0.5 + 0.012 * S);
    animGroup.add(crateMesh, crateHandle);

    // Tier 2: Stylized Book Stack + Leaning Book (Right Side)
    const ySurf1 = tierYs[1] + L.plankThick * 0.5;
    const bookStartX = L.shelfW * 0.14;
    const bookSpecs = [
        { w: 0.036 * S, h: 0.21 * S, d: 0.16 * S, mat: matBookA, tilt: 0 },
        { w: 0.032 * S, h: 0.185 * S, d: 0.15 * S, mat: matBookB, tilt: 0 },
        { w: 0.040 * S, h: 0.225 * S, d: 0.165 * S, mat: matBookA, tilt: 0 },
        { w: 0.030 * S, h: 0.19 * S, d: 0.15 * S, mat: matBookB, tilt: 0.22 }
    ];
    let curBookX = bookStartX;
    for (let b = 0; b < bookSpecs.length; b++) {
        const bs = bookSpecs[b];
        const bx = curBookX + (bs.tilt > 0 ? 0.028 * S : 0);
        const bookCover = makeMesh(`prop_book_${b + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(bs.w, bs.h, bs.d, 0.005 * S, 1, 2.5)), bs.mat);
        bookCover.position.set(bx, ySurf1 + bs.h * 0.5 - 0.004 * S, -0.01 * S + (rand() - 0.5) * 0.012 * S);
        bookCover.rotation.z = -bs.tilt;
        const pages = makeMesh(`prop_book_pages_${b + 1}`, makeRoundedBox(bs.w * 0.72, bs.h * 0.92, bs.d * 0.94, 0.002 * S, 1, 2.5), matPages);
        pages.position.set(0, 0, 0.006 * S);
        bookCover.add(pages);
        animGroup.add(bookCover);
        curBookX += bs.w + 0.005 * S;
    }

    // Tier 3 (or Top Tier if 3-tier): Ceramic Planter Pot with Stylized Succulent Cluster (Left Side)
    const plantTierIdx = Math.min(2, L.tierCount - 1);
    const ySurfPlant = tierYs[plantTierIdx] + L.plankThick * 0.5;
    const potX = -L.shelfW * 0.22;
    const potGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.078 * S, 0.065 * S],
        [0.072 * S, 0.125 * S], [0.062 * S, 0.132 * S], [0, 0.118 * S]
    ], 12);
    const potMesh = markNamedPart(makeMesh('prop_ceramic_pot', potGeo, matPot));
    potMesh.position.set(potX, ySurfPlant - 0.004 * S, 0.015 * S);
    animGroup.add(potMesh);

    const leafOffsets = [
        [0, 0.155 * S, 0, 0.052 * S],
        [-0.038 * S, 0.142 * S, 0.022 * S, 0.042 * S],
        [0.036 * S, 0.145 * S, -0.018 * S, 0.040 * S]
    ];
    for (let f = 0; f < leafOffsets.length; f++) {
        const [ox, oy, oz, rad] = leafOffsets[f];
        const foliage = makeMesh(`prop_plant_cluster_${f + 1}`, makeSmoothBlob(rad, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.0, scaleY: 0.85, seed: 40 + f }), matPlant);
        foliage.position.set(potX + ox, ySurfPlant + oy, 0.015 * S + oz);
        animGroup.add(foliage);
    }

    // Top Shelf Right Accent: Brass Decorative Vessel
    const ySurfTop = tierYs[L.tierCount - 1] + L.plankThick * 0.5;
    const vesselGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.062 * S, 0.055 * S],
        [0.042 * S, 0.115 * S], [0.030 * S, 0.155 * S], [0.038 * S, 0.172 * S], [0, 0.168 * S]
    ], 12);
    const vessel = markNamedPart(makeMesh('prop_brass_vessel', vesselGeo, matTrim));
    vessel.position.set(L.shelfW * 0.25, ySurfTop - 0.004 * S, -0.02 * S);
    animGroup.add(vessel);

    // Dispose shared base geometries
    postGeo.dispose();
    flangeGeo.dispose();
    topCapGeo.dispose();
    collarGeo.dispose();
    plankGeo.dispose();
    endBandGeo.dispose();
    rearFlangeGeo.dispose();
    potGeo.dispose();
    vesselGeo.dispose();

    // 6. Standard Sockets & Analytical Collider
    const midIdx = Math.min(1, L.tierCount - 1);
    addSocket('tabletop_center', animGroup, [0, tierYs[midIdx] + L.plankThick * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('top_stack', animGroup, [0, ySurfTop, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    for (let i = 0; i < L.tierCount; i++) {
        const slotX = i === 0 ? L.shelfW * 0.22 : (i === 1 ? -L.shelfW * 0.18 : 0);
        addSocket(`shelf_slot_${i + 1}`, animGroup, [slotX, tierYs[i] + L.plankThick * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    }

    addAutoCollider(animGroup, { name: 'col_pipe_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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