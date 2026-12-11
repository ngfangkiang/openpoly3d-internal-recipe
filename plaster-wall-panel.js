// Asset: plaster_wall_panel | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular plaster wall panel with 3-tier dado-shaft-cornice architecture,
// switchable half-timber / arched niche / wainscoted structure, and optional forged-iron lantern sconce.

export const meta = {
    id: 'plaster_wall_panel',
    name: 'Plaster Wall Panel',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount_surface'],
    sceneTags: ['plaster', 'wall', 'panel', 'modular', 'timber', 'cottage', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cream', options: ['warm_cream', 'mediterranean_ochre', 'sage_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        timberStyle: { type: 'select', group: 'structure', default: 'half_timber', options: ['half_timber', 'wainscot_only', 'arched_niche'] },
        hasWallSconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Half-Timber Plaster', values: { colorway: 'warm_cream', accentColor: '', wallHeight: 3.0, timberStyle: 'half_timber', hasWallSconce: true, nightMode: false } },
        compact_min: { label: 'Low Wainscot Panel', values: { colorway: 'warm_cream', accentColor: '', wallHeight: 2.6, timberStyle: 'wainscot_only', hasWallSconce: false, nightMode: false } },
        grand_max: { label: 'Tall Ochre Alcove', values: { colorway: 'mediterranean_ochre', accentColor: '', wallHeight: 3.4, timberStyle: 'arched_niche', hasWallSconce: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Alcove', values: { colorway: 'warm_cream', accentColor: '#FF9E2C', wallHeight: 3.0, timberStyle: 'arched_niche', hasWallSconce: true, nightMode: true } },
        alt_silhouette: { label: 'Sage Cottage Timber', values: { colorway: 'sage_cottage', accentColor: '#FFD166', wallHeight: 3.2, timberStyle: 'half_timber', hasWallSconce: false, nightMode: false } }
    },
    relatedAssets: ['plaster_window_wall', 'plaster_doorway_wall', 'plaster_corner_pillar', 'timber_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cream', 'mediterranean_ochre', 'sage_cottage'], 'warm_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const timberStyle = pick(options.timberStyle, ['half_timber', 'wainscot_only', 'arched_niche'], 'half_timber');
    const hasWallSconce = options.hasWallSconce !== undefined ? Boolean(options.hasWallSconce) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, timberStyle, hasWallSconce, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_cream: { plaster: '#EFE5D4', patch: '#DFD2BC', wood: '#8B5E38', darkWood: '#634023', iron: '#383E47', brass: '#D4A24C', ceramic: '#C96F4B', glow: '#FF9E2C' },
        mediterranean_ochre: { plaster: '#E2BA82', patch: '#CFA368', wood: '#7A4F2C', darkWood: '#56351C', iron: '#353A42', brass: '#D9A74E', ceramic: '#3C7A89', glow: '#FF9E2C' },
        sage_cottage: { plaster: '#CBD6C4', patch: '#B5C4AD', wood: '#7E5A3B', darkWood: '#593D26', iron: '#3A414A', brass: '#CFA04C', ceramic: '#B85D43', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        trimW: 1.992,
        wallH: wallHeight,
        wallD: 0.30,
        plinthH: 0.16,
        dadoH: 0.92,
        corniceH: 0.24,
        shaftH: wallHeight - 0.92 - 0.24,
        pilasterX: 0.88,
        pilasterW: 0.12
    });

    const matPlaster = makeMat('mat_plaster_main', 'stone_mineral', {
        color: pal.plaster, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matPatch = makeMat('mat_plaster_patch', 'stone_mineral', {
        color: pal.patch, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_timber_main', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matDarkWood = makeMat('mat_timber_trim', 'wood_natural', {
        color: pal.darkWood, roughness: 0.72, metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_ceramic_vase', 'primary_surface', {
        color: pal.ceramic, roughness: 0.42, metalness: 0.05
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF4DC', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matFlame = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMotifDecal = makeCanvasDecal('mat_plaster_motif', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(110, 82, 54, 0.34)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.save();
            ctx.translate(w * 0.5, h * 0.5);
            ctx.rotate(ang);
            ctx.fillStyle = 'rgba(128, 94, 62, 0.26)';
            ctx.beginPath();
            ctx.ellipse(0, -w * 0.17, w * 0.045, w * 0.10, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = 'rgba(110, 82, 54, 0.38)';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.86, metalness: 0.02, transparent: true, alphaTest: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plaster_main) matByName.mat_plaster_main.color.set(p.plaster);
        if (matByName.mat_plaster_patch) matByName.mat_plaster_patch.color.set(p.patch);
        if (matByName.mat_timber_main) matByName.mat_timber_main.color.set(p.wood);
        if (matByName.mat_timber_trim) matByName.mat_timber_trim.color.set(p.darkWood);
        if (matByName.mat_ceramic_vase) matByName.mat_ceramic_vase.color.set(p.ceramic);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // Primary 2.000m flush mating plaster core (flat X ends for seamless tiling)
    const wallCore = markNamedPart(makeMesh(
        'wall_core_plaster',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matPlaster
    ));
    wallCore.position.set(0, L.wallH * 0.5, 0);
    animGroup.add(wallCore);

    // Tier 1: Baseboard plinth, wainscot dado backing, and chair rail (inset in X <= 0.996m)
    const plinth = markNamedPart(makeMesh(
        'wall_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trimW, L.plinthH, L.wallD + 0.056, 0.012, 1, 2.5)),
        matDarkWood
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dadoBandH = L.dadoH - L.plinthH - 0.055;
    const dadoBacking = markNamedPart(makeMesh(
        'wall_dado_backing',
        makeRoundedBox(L.trimW, dadoBandH, L.wallD + 0.026, 0.008, 1, 2.5),
        matWood
    ));
    dadoBacking.position.set(0, L.plinthH + dadoBandH * 0.5, 0);
    animGroup.add(dadoBacking);

    const chairRail = markNamedPart(makeMesh(
        'wall_chair_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trimW, 0.055, L.wallD + 0.062, 0.010, 1, 2.5)),
        matDarkWood
    ));
    chairRail.position.set(0, L.dadoH - 0.0275, 0);
    animGroup.add(chairRail);

    // Sculpted recessed wainscot panels on both front (+Z) and back (-Z) faces
    const wainscotGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.50, dadoBandH - 0.14, 0.026, 0.045, 0.014, 0.006));
    const wainscotX = [-0.58, 0, 0.58];
    const wainscotY = L.plinthH + dadoBandH * 0.5;
    for (let i = 0; i < wainscotX.length; i++) {
        const wFront = makeMesh(`wainscot_panel_f_${i + 1}`, wainscotGeo, matDarkWood);
        wFront.position.set(wainscotX[i], wainscotY, L.wallD * 0.5 + 0.016);
        animGroup.add(wFront);

        const wBack = makeMesh(`wainscot_panel_b_${i + 1}`, wainscotGeo, matDarkWood);
        wBack.position.set(wainscotX[i], wainscotY, -(L.wallD * 0.5 + 0.016));
        wBack.rotation.y = Math.PI;
        animGroup.add(wBack);
    }
    wainscotGeo.dispose();

    // Tier 3: Frieze, stepped crown cornice, dentils, and top-down timber cap
    const friezeH = 0.10;
    const crownH = L.corniceH - friezeH;
    const frieze = markNamedPart(makeMesh(
        'wall_frieze_band',
        makeRoundedBox(L.trimW, friezeH, L.wallD + 0.040, 0.008, 1, 2.5),
        matWood
    ));
    frieze.position.set(0, L.wallH - L.corniceH + friezeH * 0.5, 0);
    animGroup.add(frieze);

    const crownCap = markNamedPart(makeMesh(
        'wall_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trimW, crownH, L.wallD + 0.078, 0.012, 1, 2.5)),
        matDarkWood
    ));
    crownCap.position.set(0, L.wallH - crownH * 0.5, 0);
    animGroup.add(crownCap);

    const topPlate = makeMesh(
        'wall_top_plate_cap',
        makeRoundedBox(L.trimW - 0.04, 0.024, L.wallD - 0.06, 0.006, 1, 2.5),
        matWood
    );
    topPlate.position.set(0, L.wallH + 0.004, 0);
    animGroup.add(topPlate);

    const dentilGeo = makeRoundedBox(0.08, 0.046, 0.022, 0.005, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const dx = -0.72 + i * 0.36;
        const dFront = makeMesh(`cornice_dentil_f_${i + 1}`, dentilGeo, matDarkWood);
        dFront.position.set(dx, L.wallH - crownH - 0.026, L.wallD * 0.5 + 0.024);
        animGroup.add(dFront);

        const dBack = makeMesh(`cornice_dentil_b_${i + 1}`, dentilGeo, matDarkWood);
        dBack.position.set(dx, L.wallH - crownH - 0.026, -(L.wallD * 0.5 + 0.024));
        animGroup.add(dBack);
    }
    dentilGeo.dispose();

    // Vertical end pilasters framing the 2m bay (strictly inset inside |x| <= 0.94m)
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH, L.wallD + 0.048, 0.010, 1, 2.5));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.036, 0.052, L.wallD + 0.068, 0.008, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matWood));
        pil.position.set(sgn * L.pilasterX, L.dadoH + L.shaftH * 0.5, 0);
        animGroup.add(pil);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, pilCapGeo, matDarkWood);
        cap.position.set(sgn * L.pilasterX, L.dadoH + L.shaftH - 0.026, 0);
        animGroup.add(cap);
    }
    pilasterGeo.dispose();
    pilCapGeo.dispose();

    // Subtle deterministic troweled plaster relief patches (front & back, anti-tiling break-up)
    const patchSpecs = [
        [-0.56, L.dadoH + L.shaftH * 0.24, L.wallD * 0.5 + 0.003, 0.28, 0.16],
        [0.52, L.dadoH + L.shaftH * 0.82, L.wallD * 0.5 + 0.003, 0.24, 0.14],
        [-0.36, L.dadoH + L.shaftH * 0.68, -(L.wallD * 0.5 + 0.003), 0.30, 0.16],
        [0.44, L.dadoH + L.shaftH * 0.30, -(L.wallD * 0.5 + 0.003), 0.26, 0.15]
    ];
    for (let i = 0; i < patchSpecs.length; i++) {
        const [px, py, pz, pw, ph] = patchSpecs[i];
        const pGeo = makeRoundedBox(pw, ph, 0.012, 0.005, 1, 2.4);
        const patch = makeMesh(`plaster_relief_${i + 1}`, pGeo, matPatch);
        patch.position.set(px, py, pz);
        patch.rotation.z = (rand() - 0.5) * 0.08;
        animGroup.add(patch);
        pGeo.dispose();
    }

    // Tier 2: Structure-knob driven architectural shaft variations
    if (timberStyle === 'half_timber') {
        const midRailY = L.dadoH + L.shaftH * 0.52;
        const centerPost = markNamedPart(makeMesh(
            'timber_center_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.shaftH, L.wallD + 0.044, 0.009, 1, 2.5)),
            matWood
        ));
        centerPost.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
        animGroup.add(centerPost);

        const midRail = markNamedPart(makeMesh(
            'timber_mid_rail',
            makeRoundedBox(L.pilasterX * 2, 0.095, L.wallD + 0.032, 0.008, 1, 2.5),
            matWood
        ));
        midRail.position.set(0, midRailY, 0);
        animGroup.add(midRail);

        const dx = 0.76;
        const dy = (midRailY - 0.04) - (L.dadoH + 0.04);
        const braceLen = Math.hypot(dx, dy) + 0.06;
        const braceAng = Math.atan2(dy, dx);
        const braceGeo = makeRoundedBox(braceLen, 0.082, L.wallD + 0.020, 0.007, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const brace = markNamedPart(makeMesh(`timber_brace_${tag}`, braceGeo, matDarkWood));
            brace.position.set(sgn * 0.44, (L.dadoH + midRailY) * 0.5, 0);
            brace.rotation.z = sgn * braceAng;
            animGroup.add(brace);
        }
        braceGeo.dispose();

        // Forged iron corner tie brackets & chunky bolts on front face
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.065, 0.018, 0.004, 1, 2.6));
        const boltGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.016, 6);
        boltGeo.rotateX(Math.PI * 0.5);
        const bracketCoords = [
            [-L.pilasterX + 0.04, midRailY],
            [L.pilasterX - 0.04, midRailY],
            [-0.04, L.dadoH + L.shaftH - 0.08],
            [0.04, L.dadoH + 0.08]
        ];
        for (let i = 0; i < bracketCoords.length; i++) {
            const [bx, by] = bracketCoords[i];
            const br = makeMesh(`iron_bracket_${i + 1}`, bracketGeo, matIron);
            br.position.set(bx, by, L.wallD * 0.5 + 0.024);
            animGroup.add(br);

            const bolt = makeMesh(`iron_bolt_${i + 1}`, boltGeo, matBrass);
            bolt.position.set(bx, by, L.wallD * 0.5 + 0.034);
            animGroup.add(bolt);
        }
        bracketGeo.dispose();
        boltGeo.dispose();
    } else if (timberStyle === 'arched_niche') {
        const nicheH = Math.min(1.06, L.shaftH - 0.24);
        const nicheW = 0.74;
        const nicheY = L.dadoH + L.shaftH * 0.48;

        const nicheFrame = markNamedPart(makeMesh(
            'niche_frame',
            bakeConvexEdgeHighlight(makeRecessedPanel(nicheW, nicheH, 0.096, 0.072, 0.056, 0.010)),
            matPatch
        ));
        nicheFrame.position.set(0, nicheY, L.wallD * 0.5 + 0.036);
        animGroup.add(nicheFrame);

        const archPts = [
            [-0.41, 0.0], [-0.41, 0.10], [-0.30, 0.20], [-0.14, 0.25],
            [0.14, 0.25], [0.30, 0.20], [0.41, 0.10], [0.41, 0.0],
            [0.31, 0.0], [0.22, 0.12], [0.0, 0.16], [-0.22, 0.12], [-0.31, 0.0]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.072, 0.010, { axis: 'z', cornerRadius: 0.010 }));
        const archSurround = markNamedPart(makeMesh('niche_arch_surround', archGeo, matDarkWood));
        archSurround.position.set(0, nicheY + nicheH * 0.5 - 0.06, L.wallD * 0.5 + 0.052);
        animGroup.add(archSurround);
        archGeo.dispose();

        const keyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.065, 0.08], [0.065, 0.08], [0.045, -0.08], [-0.045, -0.08]], 0.086, 0.008, { axis: 'z', cornerRadius: 0.008 }));
        const keystone = makeMesh('niche_keystone', keyGeo, matWood);
        keystone.position.set(0, nicheY + nicheH * 0.5 + 0.13, L.wallD * 0.5 + 0.056);
        animGroup.add(keystone);
        keyGeo.dispose();

        const shelfTopY = nicheY - nicheH * 0.5 + 0.010;
        const shelf = markNamedPart(makeMesh(
            'niche_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(nicheW + 0.12, 0.056, 0.15, 0.010, 1, 2.5)),
            matDarkWood
        ));
        shelf.position.set(0, shelfTopY - 0.028, L.wallD * 0.5 + 0.062);
        animGroup.add(shelf);

        const corbelGeo = makeRoundedBox(0.064, 0.11, 0.10, 0.008, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const corbel = makeMesh(`niche_corbel_${sgn > 0 ? 'l' : 'r'}`, corbelGeo, matWood);
            corbel.position.set(sgn * 0.28, shelfTopY - 0.10, L.wallD * 0.5 + 0.042);
            animGroup.add(corbel);
        }
        corbelGeo.dispose();

        // Decorative ceramic pitcher seated cleanly onto the alcove shelf
        const vaseGeo = makeLatheProfile([
            [0, 0], [0.052, 0], [0.072, 0.045], [0.082, 0.11], [0.050, 0.175],
            [0.036, 0.205], [0.048, 0.235], [0.038, 0.242], [0, 0.242]
        ], 14);
        const vase = markNamedPart(makeMesh('niche_vase', vaseGeo, matCeramic));
        vase.position.set(-0.12, shelfTopY - 0.008, L.wallD * 0.5 + 0.076);
        animGroup.add(vase);
        vaseGeo.dispose();
    } else {
        // wainscot_only: clean classic picture rail and twin framed plaster panels
        const railY = L.wallH - L.corniceH - 0.26;
        const picRailF = markNamedPart(makeMesh('picture_rail_f', makeRoundedBox(L.pilasterX * 2 - 0.12, 0.044, 0.032, 0.006, 1, 2.5), matDarkWood));
        picRailF.position.set(0, railY, L.wallD * 0.5 + 0.010);
        animGroup.add(picRailF);

        const picRailB = makeMesh('picture_rail_b', makeRoundedBox(L.pilasterX * 2 - 0.12, 0.044, 0.032, 0.006, 1, 2.5), matDarkWood);
        picRailB.position.set(0, railY, -(L.wallD * 0.5 + 0.010));
        animGroup.add(picRailB);

        const frameH = Math.max(0.68, (railY - L.dadoH) - 0.22);
        const frameY = L.dadoH + (railY - L.dadoH) * 0.5;
        const frameGeo = makeRecessedPanel(0.64, frameH, 0.024, 0.042, 0.012, 0.005);
        for (const sgn of [-1, 1]) {
            const fPanel = makeMesh(`molding_frame_f_${sgn > 0 ? 'l' : 'r'}`, frameGeo, matPatch);
            fPanel.position.set(sgn * 0.40, frameY, L.wallD * 0.5 + 0.006);
            animGroup.add(fPanel);
        }
        frameGeo.dispose();
    }

    // Painted plaster medallion decal on unobstructed upper bay
    const decalX = timberStyle === 'arched_niche' ? -0.64 : -0.44;
    const decalYWorld = timberStyle === 'half_timber' ? (L.dadoH + L.shaftH * 0.76) : (L.dadoH + L.shaftH * 0.56);
    mountSurfaceDecal('plaster_motif_decal', wallCore, matMotifDecal, [0.34, 0.34], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045,
        offsetUV: [decalX, decalYWorld - L.wallH * 0.5], conformToSurface: 'auto'
    });

    // Optional forged-iron + warm glass wall lantern sconce (asymmetric hero accent)
    if (hasWallSconce) {
        const sconceX = timberStyle === 'arched_niche' ? 0.66 : 0.46;
        const sconceY = timberStyle === 'half_timber' ? (L.dadoH + L.shaftH * 0.74) : (L.dadoH + L.shaftH * 0.58);
        const frontZ = L.wallD * 0.5;

        const backplate = markNamedPart(makeMesh('sconce_backplate', bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.20, 0.028, 0.008, 1, 2.6)), matIron));
        backplate.position.set(sconceX, sconceY, frontZ + 0.005);
        animGroup.add(backplate);

        const armGeo = makeTaperedTube([[0, -0.02, 0], [0, -0.036, 0.075], [0, 0.018, 0.135], [0, 0.056, 0.155]], [0.012, 0.011, 0.010, 0.012], 12, 8);
        const arm = makeMesh('sconce_arm', armGeo, matIron);
        arm.position.set(sconceX, sconceY, frontZ + 0.010);
        animGroup.add(arm);
        armGeo.dispose();

        const cupGeo = makeLatheProfile([[0, 0], [0.030, 0], [0.048, 0.022], [0.042, 0.040], [0, 0.040]], 14);
        const cup = makeMesh('sconce_cup', cupGeo, matBrass);
        cup.position.set(sconceX, sconceY + 0.048, frontZ + 0.165);
        animGroup.add(cup);
        cupGeo.dispose();

        const glassGeo = makeLatheProfile([[0, 0], [0.036, 0.004], [0.056, 0.052], [0.052, 0.112], [0.036, 0.142], [0, 0.142]], 14);
        const glass = markNamedPart(makeMesh('sconce_glass', glassGeo, matGlass, false));
        glass.position.set(sconceX, sconceY + 0.084, frontZ + 0.165);
        animGroup.add(glass);
        glassGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0], [0.058, 0.006], [0.034, 0.038], [0.014, 0.056], [0, 0.064]], 14);
        const cap = makeMesh('sconce_cap', capGeo, matBrass);
        cap.position.set(sconceX, sconceY + 0.220, frontZ + 0.165);
        animGroup.add(cap);
        capGeo.dispose();

        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));
        const flame = makeMesh('sconce_flame', flameGeo, matFlame, false);
        flame.position.set(sconceX, sconceY + 0.144, frontZ + 0.165);
        animGroup.add(flame);
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.dadoH + 0.72, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}