// Asset: modular_scifi_corridor_straight | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Seamless 2.000m locked straight sci-fi corridor module with octagonal bulkhead ribs, viewport/tech bays, and walkable colliders.

export const meta = {
    id: 'modular_scifi_corridor_straight',
    name: 'Modular Sci-Fi Corridor Straight',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_corridor', 'tiling_wall'],
    sceneTags: ['scifi', 'corridor', 'modular', 'hallway', 'spaceship', 'facility', 'clean'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_hull_slate', 'hazard_cargo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        corridorWidth: { type: 'number', group: 'proportion', default: 2.2, min: 2.0, max: 2.6, step: 0.2 },
        wallBayStyle: { type: 'select', group: 'structure', default: 'viewport', options: ['viewport', 'tech_bay', 'armored'] },
        hasOverheadPipes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Orbital Viewport Corridor', values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, corridorWidth: 2.2, wallBayStyle: 'viewport', hasOverheadPipes: true, nightMode: false } },
        compact_min: { label: 'Compact Armored Bulkhead', values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.6, corridorWidth: 2.0, wallBayStyle: 'armored', hasOverheadPipes: false, nightMode: false } },
        grand_max: { label: 'Wide Command Walkway', values: { colorway: 'deep_hull_slate', accentColor: '', wallHeight: 3.4, corridorWidth: 2.6, wallBayStyle: 'viewport', hasOverheadPipes: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Tech Bay', values: { colorway: 'deep_hull_slate', accentColor: '#00E5FF', wallHeight: 3.0, corridorWidth: 2.2, wallBayStyle: 'tech_bay', hasOverheadPipes: true, nightMode: true } },
        alt_silhouette: { label: 'Hazard Cargo Passage', values: { colorway: 'hazard_cargo', accentColor: '#FF9E2C', wallHeight: 3.2, corridorWidth: 2.4, wallBayStyle: 'tech_bay', hasOverheadPipes: false, nightMode: false } }
    },
    relatedAssets: [
        'modular_scifi_corridor_corner',
        'modular_scifi_corridor_t_junction',
        'modular_scifi_bulkhead_door',
        'modular_scifi_corridor_cross'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_hull_slate', 'hazard_cargo'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const corridorWidth = clamp(options.corridorWidth, 2.0, 2.6, 2.2);
    const wallBayStyle = pick(options.wallBayStyle, ['viewport', 'tech_bay', 'armored'], 'viewport');
    const hasOverheadPipes = options.hasOverheadPipes !== undefined ? Boolean(options.hasOverheadPipes) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, corridorWidth, wallBayStyle, hasOverheadPipes, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EC', trim: '#4A5462', metal: '#A8B5C4', pipe: '#C89B54', floor: '#5A6472', glow: '#00E5FF', stripe: '#38BDF8', sector: 'SEC-04 // DECK A' },
        deep_hull_slate: { hull: '#687484', trim: '#343C47', metal: '#98A6B8', pipe: '#B88948', floor: '#3E4652', glow: '#00E5FF', stripe: '#22D3EE', sector: 'SEC-09 // BRIDGE' },
        hazard_cargo: { hull: '#8D959E', trim: '#3C424B', metal: '#B4BCC6', pipe: '#D49A3A', floor: '#464C54', glow: '#FF9E2C', stripe: '#F59E0B', sector: 'BAY-12 // CARGO' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const floorH = 0.14;
    const ceilH = 0.18;
    const wallT = 0.18;
    const halfD = corridorWidth * 0.5;
    const innerHalfD = halfD - wallT;
    const ceilBotY = wallHeight - ceilH;
    const vpSillY = 0.96;
    const vpHeadY = Math.min(ceilBotY - 0.36, 2.18);
    const vpW = 1.24;

    const L = strictLayout({
        corridorLen: 2.0,
        wallH: wallHeight,
        corridorW: corridorWidth,
        halfD,
        wallT,
        innerHalfD,
        floorH,
        ceilH,
        ceilBotY,
        wallSpanH: ceilBotY - floorH,
        ribX: 0.86,
        ribDepth: 0.10,
        vpSillY,
        vpHeadY,
        vpW,
        vpHalfW: vpW * 0.5,
        vpH: vpHeadY - vpSillY,
        walkwayW: Math.max(0.84, innerHalfD * 1.18),
        rPipe: 0.036,
        rCollar: 0.048
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const matHull = makeMat('mat_corridor_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.72,
        metalness: 0.06,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_corridor_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.86,
        metalness: 0.04,
        microTexture: true,
        microKind: 'rubber',
        aoYRange: [0, L.wallH]
    });
    const matFloor = makeMat('mat_corridor_floor', 'secondary_trim', {
        color: pal.floor,
        roughness: 0.82,
        metalness: 0.08,
        microTexture: true,
        microKind: 'panel_lines',
        aoYRange: [0, L.floorH + 0.04]
    });
    const matMetal = makeMat('mat_corridor_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoYRange: [0, L.wallH]
    });
    const matPipe = makeMat('mat_corridor_pipe', 'metal_hardware', {
        color: pal.pipe,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_corridor_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_corridor_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalSignMat = makeCanvasDecal('mat_corridor_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(28, 30, 18, h - 60);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.sector, 64, h * 0.42, w - 96);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('PRESSURIZED // O2 99.8%', 64, h * 0.72, w - 96);
    }, {
        width: 512,
        height: 160,
        roughness: 0.42,
        metalness: 0.08,
        transparent: false,
        dayEmissive: '#0B1220',
        dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.35,
        nightUseAccent: true
    });

    const decalScreenMat = makeCanvasDecal('mat_corridor_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('DIAGNOSTICS OK', 28, 24, w - 56);
        for (let i = 0; i < 6; i++) {
            const bh = 28 + ((i * 23) % 72);
            ctx.fillStyle = i % 2 === 0 ? glowHex : '#38BDF8';
            ctx.fillRect(32 + i * 74, h - 34 - bh, 50, bh);
        }
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('HULL SEAL: NOMINAL', 28, 72, w - 56);
    }, {
        width: 512,
        height: 256,
        roughness: 0.16,
        metalness: 0.05,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_corridor_hull) matByName.mat_corridor_hull.color.set(p.hull);
        if (matByName.mat_corridor_trim) matByName.mat_corridor_trim.color.set(p.trim);
        if (matByName.mat_corridor_floor) matByName.mat_corridor_floor.color.set(p.floor);
        if (matByName.mat_corridor_metal) matByName.mat_corridor_metal.color.set(p.metal);
        if (matByName.mat_corridor_pipe) matByName.mat_corridor_pipe.color.set(p.pipe);
        if (matByName.mat_corridor_glow) {
            matByName.mat_corridor_glow.color.set(g);
            setDayEmissive(matByName.mat_corridor_glow, g, 0.45);
            setNightEmissive(matByName.mat_corridor_glow, g, 1.55);
        }
        if (matByName.mat_corridor_screen_decal) {
            setDayEmissive(matByName.mat_corridor_screen_decal, g, 0.35);
            setNightEmissive(matByName.mat_corridor_screen_decal, g, 1.15);
        }
    });

    // ---- 1. FLOOR DECK, GRATED WALKWAY & GUIDE STRIPS ----
    const floorSlab = markNamedPart(makeMesh(
        'corridor_floor_slab',
        makeRoundedBox(L.corridorLen, L.floorH, L.corridorW, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matFloor
    ));
    floorSlab.position.set(0, L.floorH * 0.5, 0);
    animGroup.add(floorSlab);

    const walkwayPlate = markNamedPart(makeMesh(
        'corridor_walkway_deck',
        makeRoundedBox(L.corridorLen - 0.02, 0.018, L.walkwayW, 0.006, { segments: 1, smoothness: smoothVal }),
        matTrim
    ));
    walkwayPlate.position.set(0, L.floorH + 0.005, 0);
    animGroup.add(walkwayPlate);

    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.016, L.walkwayW - 0.10, 0.004, 1, 2.6));
    for (let i = 0; i < 5; i++) {
        const tx = -0.68 + i * 0.34;
        const tread = makeMesh(`floor_tread_${i + 1}`, treadGeo, matMetal);
        tread.position.set(tx, L.floorH + 0.014, 0);
        animGroup.add(tread);
    }
    treadGeo.dispose();

    const stripGeo = makeRoundedBox(L.corridorLen - 0.16, 0.016, 0.036, 0.004, 1, 2.4);
    for (const sgnZ of [-1, 1]) {
        const tag = sgnZ > 0 ? 'f' : 'b';
        const guideStrip = markNamedPart(makeMesh(`floor_guide_strip_${tag}`, stripGeo, matGlow, false));
        guideStrip.position.set(0, L.floorH + 0.008, sgnZ * (L.walkwayW * 0.5 + 0.075));
        animGroup.add(guideStrip);
    }
    stripGeo.dispose();

    // ---- 2. SIDE WALLS (VIEWPORT / TECH BAY / ARMORED) ----
    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.corridorLen - 0.04, 0.24, 0.052, 0.010, 1, smoothVal));
    const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.corridorLen - 0.04, 0.28, 0.054, 0.012, 1, smoothVal));
    const haunchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.corridorLen - 0.04, 0.20, 0.12, 0.014, 1, smoothVal));
    const friezeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.88, 0.24, 0.032, 0.008, 1, smoothVal));

    for (const sgnZ of [-1, 1]) {
        const tag = sgnZ > 0 ? 'f' : 'b';
        const wallZ = sgnZ * (L.halfD - L.wallT * 0.5);
        const innerFaceZ = sgnZ * L.innerHalfD;
        const outerFaceZ = sgnZ * L.halfD;

        if (wallBayStyle === 'viewport') {
            const spandrelH = L.vpSillY - L.floorH;
            const spandrel = markNamedPart(makeMesh(
                `wall_spandrel_${tag}`,
                makeRoundedBox(L.corridorLen, spandrelH, L.wallT, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
                matHull
            ));
            spandrel.position.set(0, L.floorH + spandrelH * 0.5, wallZ);
            animGroup.add(spandrel);

            const transomH = L.ceilBotY - L.vpHeadY;
            const transom = markNamedPart(makeMesh(
                `wall_transom_${tag}`,
                makeRoundedBox(L.corridorLen, transomH, L.wallT, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
                matHull
            ));
            transom.position.set(0, L.vpHeadY + transomH * 0.5, wallZ);
            animGroup.add(transom);

            const pierW = (L.corridorLen - L.vpW) * 0.5;
            const pierGeo = makeRoundedBox(pierW, L.vpH, L.wallT, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
            for (const sgnX of [-1, 1]) {
                const xTag = sgnX > 0 ? 'l' : 'r';
                const pier = makeMesh(`wall_jamb_${tag}_${xTag}`, pierGeo, matHull);
                pier.position.set(sgnX * (L.corridorLen * 0.5 - pierW * 0.5), L.vpSillY + L.vpH * 0.5, wallZ);
                animGroup.add(pier);
            }
            pierGeo.dispose();

            const frameD = L.wallT + 0.056;
            const frameT = 0.058;
            const horizRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vpW + frameT * 2, frameT, frameD, 0.010, 1, smoothVal));
            const botRail = makeMesh(`vp_frame_bot_${tag}`, horizRailGeo, matTrim);
            botRail.position.set(0, L.vpSillY - frameT * 0.5 + 0.014, wallZ);
            const topRail = makeMesh(`vp_frame_top_${tag}`, horizRailGeo, matTrim);
            topRail.position.set(0, L.vpHeadY + frameT * 0.5 - 0.014, wallZ);
            animGroup.add(botRail, topRail);
            horizRailGeo.dispose();

            const vertRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameT, L.vpH - 0.028, frameD, 0.010, 1, smoothVal));
            for (const sgnX of [-1, 1]) {
                const xTag = sgnX > 0 ? 'l' : 'r';
                const vRail = makeMesh(`vp_frame_${tag}_${xTag}`, vertRailGeo, matTrim);
                vRail.position.set(sgnX * (L.vpHalfW + frameT * 0.5 - 0.014), L.vpSillY + L.vpH * 0.5, wallZ);
                animGroup.add(vRail);
            }
            vertRailGeo.dispose();

            const mullion = makeMesh(
                `vp_mullion_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.vpH - 0.02, 0.052, 0.008, 1, smoothVal)),
                matMetal
            );
            mullion.position.set(0, L.vpSillY + L.vpH * 0.5, wallZ);
            animGroup.add(mullion);

            const glassPane = markNamedPart(makeMesh(
                `vp_glass_${tag}`,
                new THREE.BoxGeometry(L.vpW - 0.02, L.vpH - 0.02, 0.018),
                matGlass,
                false
            ));
            glassPane.position.set(0, L.vpSillY + L.vpH * 0.5, wallZ);
            animGroup.add(glassPane);
        } else {
            const mainWall = markNamedPart(makeMesh(
                `wall_main_${tag}`,
                makeRoundedBox(L.corridorLen, L.wallSpanH, L.wallT, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
                matHull
            ));
            mainWall.position.set(0, L.floorH + L.wallSpanH * 0.5, wallZ);
            animGroup.add(mainWall);

            const bayH = Math.min(1.36, L.wallSpanH - 0.88);
            const bayY = L.floorH + 0.42 + bayH * 0.5;
            const bayD = 0.085;
            const inBay = markNamedPart(makeMesh(
                `wall_bay_in_${tag}`,
                makeRecessedPanel(1.34, bayH, bayD, 0.075, 0.055, 0.010, { face: sgnZ > 0 ? '-z' : '+z' }),
                matTrim
            ));
            inBay.position.set(0, bayY, innerFaceZ - sgnZ * (bayD * 0.5 - 0.012));
            animGroup.add(inBay);

            const outBay = markNamedPart(makeMesh(
                `wall_bay_out_${tag}`,
                makeRecessedPanel(1.34, bayH * 0.86, 0.070, 0.070, 0.045, 0.010, { face: sgnZ > 0 ? '+z' : '-z' }),
                matTrim
            ));
            outBay.position.set(0, bayY, outerFaceZ + sgnZ * (0.070 * 0.5 - 0.012));
            animGroup.add(outBay);

            if (wallBayStyle === 'tech_bay') {
                const screenBack = makeMesh(
                    `tech_screen_plate_${tag}`,
                    makeRoundedBox(0.84, 0.42, 0.024, 0.006, 1, smoothVal),
                    matMetal
                );
                screenBack.position.set(0, bayY + bayH * 0.16, innerFaceZ - sgnZ * 0.044);
                animGroup.add(screenBack);
                mountSurfaceDecal(`decal_tech_screen_${tag}`, screenBack, decalScreenMat, [0.76, 0.36], {
                    face: sgnZ > 0 ? '-z' : '+z',
                    surfaceOffset: 0.0045
                });

                const consoleShelf = makeMesh(
                    `tech_console_shelf_${tag}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(1.06, 0.08, 0.14, 0.012, 1, smoothVal)),
                    matMetal
                );
                consoleShelf.position.set(0, bayY - bayH * 0.32, innerFaceZ - sgnZ * 0.075);
                animGroup.add(consoleShelf);

                const ledBar = makeMesh(`tech_led_bar_${tag}`, makeRoundedBox(0.72, 0.024, 0.024, 0.005, 1, 2.4), matGlow, false);
                ledBar.position.set(0, bayY - bayH * 0.18, innerFaceZ - sgnZ * 0.045);
                animGroup.add(ledBar);
            } else {
                const armorBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.12, 0.14, 0.044, 0.010, 1, smoothVal));
                for (const [bi, byOff] of [[1, -0.24], [2, 0.24]]) {
                    const bar = makeMesh(`armor_rib_${tag}_${bi}`, armorBarGeo, matMetal);
                    bar.position.set(0, bayY + byOff, innerFaceZ - sgnZ * 0.046);
                    animGroup.add(bar);
                }
                armorBarGeo.dispose();
            }
        }

        const kickplate = markNamedPart(makeMesh(`wall_kickplate_${tag}`, kickGeo, matTrim));
        kickplate.position.set(0, L.floorH + 0.12, innerFaceZ - sgnZ * 0.016);
        animGroup.add(kickplate);

        const hullSkirt = makeMesh(`hull_skirt_${tag}`, skirtGeo, matTrim);
        hullSkirt.position.set(0, L.floorH + 0.14, outerFaceZ + sgnZ * 0.018);
        animGroup.add(hullSkirt);

        const haunch = makeMesh(`ceil_haunch_${tag}`, haunchGeo, matTrim);
        haunch.position.set(0, L.ceilBotY - 0.10, innerFaceZ - sgnZ * 0.052);
        animGroup.add(haunch);

        const frieze = makeMesh(`hull_frieze_${tag}`, friezeGeo, matMetal);
        frieze.position.set(0, L.ceilBotY - 0.16, outerFaceZ + sgnZ * 0.010);
        animGroup.add(frieze);
        mountSurfaceDecal(`decal_corridor_sign_${tag}`, frieze, decalSignMat, [0.76, 0.19], {
            face: sgnZ > 0 ? '+z' : '-z',
            surfaceOffset: 0.0045
        });
    }
    kickGeo.dispose();
    skirtGeo.dispose();
    haunchGeo.dispose();
    friezeGeo.dispose();

    // ---- 3. CEILING SLAB, RECESSED LIGHT TROUGH & EXTERIOR ROOF DETAILS ----
    const ceilingSlab = markNamedPart(makeMesh(
        'corridor_ceiling_slab',
        makeRoundedBox(L.corridorLen, L.ceilH, L.corridorW, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matHull
    ));
    ceilingSlab.position.set(0, L.wallH - L.ceilH * 0.5, 0);
    animGroup.add(ceilingSlab);

    const lightHousing = markNamedPart(makeMesh(
        'ceiling_light_housing',
        makeRecessedPanel(1.36, 0.068, 0.42, 0.055, 0.042, 0.008, { face: '-y' }),
        matTrim
    ));
    lightHousing.position.set(0, L.ceilBotY - 0.022, 0);
    animGroup.add(lightHousing);

    const ceilLightStrip = markNamedPart(makeMesh(
        'ceiling_light_strip',
        makeRoundedBox(1.18, 0.022, 0.18, 0.006, 1, 2.4),
        matGlow,
        false
    ));
    ceilLightStrip.position.set(0, L.ceilBotY - 0.036, 0);
    animGroup.add(ceilLightStrip);

    const roofSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.corridorLen - 0.06, 0.065, 0.14, 0.012, 1, smoothVal));
    for (const sgnZ of [-1, 1]) {
        const tag = sgnZ > 0 ? 'f' : 'b';
        const spine = makeMesh(`roof_spine_${tag}`, roofSpineGeo, matTrim);
        spine.position.set(0, L.wallH + 0.024, sgnZ * (L.halfD - 0.22));
        animGroup.add(spine);
    }
    roofSpineGeo.dispose();

    const roofLouverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.038, L.corridorW * 0.42, 0.008, 1, smoothVal));
    for (const sgnX of [-1, 1]) {
        const xTag = sgnX > 0 ? 'l' : 'r';
        const louver = makeMesh(`roof_louver_${xTag}`, roofLouverGeo, matMetal);
        louver.position.set(sgnX * 0.42, L.wallH + 0.012, 0);
        animGroup.add(louver);
    }
    roofLouverGeo.dispose();

    // ---- 4. STRUCTURAL OCTAGONAL BULKHEAD PORTAL RIBS (STRICTLY INSIDE x in [-0.996, +0.996]) ----
    const rOutZ = L.halfD + 0.034;
    const rInZ = L.innerHalfD - 0.075;
    const cOut = 0.24;
    const cIn = 0.28;
    const ptsOuter = [
        [-rOutZ + 0.06, 0.008],
        [rOutZ - 0.06, 0.008],
        [rOutZ, 0.068],
        [rOutZ, L.wallH + 0.034 - cOut],
        [rOutZ - cOut, L.wallH + 0.034],
        [-rOutZ + cOut, L.wallH + 0.034],
        [-rOutZ, L.wallH + 0.034 - cOut],
        [-rOutZ, 0.068]
    ];
    const ptsHole = [
        [-rInZ + 0.12, L.floorH + 0.014],
        [-rInZ, L.floorH + 0.134],
        [-rInZ, L.ceilBotY - 0.085 - cIn],
        [-rInZ + cIn, L.ceilBotY - 0.085],
        [rInZ - cIn, L.ceilBotY - 0.085],
        [rInZ, L.ceilBotY - 0.085 - cIn],
        [rInZ, L.floorH + 0.134],
        [rInZ - 0.12, L.floorH + 0.014]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ptsOuter, L.ribDepth, 0.012, {
        axis: 'x',
        cornerRadius: 0.016,
        holes: [ptsHole]
    }));
    for (const sgnX of [-1, 1]) {
        const xTag = sgnX > 0 ? 'l' : 'r';
        const rib = markNamedPart(makeMesh(`bulkhead_rib_${xTag}`, ribGeo, matMetal));
        rib.position.set(sgnX * L.ribX, 0, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // ---- 5. OPTIONAL OVERHEAD COOLANT PIPES & EXTERIOR ROOF VENT HOUSING ----
    if (hasOverheadPipes) {
        const pipeY = L.ceilBotY - 0.11;
        const pipeZOff = L.innerHalfD - 0.24;
        const pipeGeo = makeTaperedTube([[-0.96, pipeY, 0], [0.96, pipeY, 0]], L.rPipe, 6, 10, { capEnds: true });
        const collarGeo = new THREE.CylinderGeometry(L.rCollar, L.rCollar, 0.065, 10);
        collarGeo.rotateZ(Math.PI * 0.5);

        for (const sgnZ of [-1, 1]) {
            const tag = sgnZ > 0 ? 'f' : 'b';
            const pipe = markNamedPart(makeMesh(`overhead_pipe_${tag}`, pipeGeo, matPipe));
            pipe.position.set(0, 0, sgnZ * pipeZOff);
            animGroup.add(pipe);

            for (const [ci, cx] of [[1, -0.45], [2, 0.45]]) {
                const collar = makeMesh(`pipe_collar_${tag}_${ci}`, collarGeo, matTrim);
                collar.position.set(cx, pipeY, sgnZ * pipeZOff);
                animGroup.add(collar);
            }
        }
        pipeGeo.dispose();
        collarGeo.dispose();

        const roofVent = markNamedPart(makeMesh(
            'roof_vent_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.11, 0.64, 0.016, 1, smoothVal)),
            matTrim
        ));
        roofVent.position.set(0, L.wallH + 0.048, 0);
        animGroup.add(roofVent);
    }

    // ---- 6. SOCKETS & WALKABLE ANALYTICAL COLLIDERS ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, 1.5, -L.innerHalfD + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_corridor_floor',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.floorH * 0.5, 0],
        halfExtents: [L.corridorLen * 0.5, L.floorH * 0.5, L.halfD],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_corridor_ceiling',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH - L.ceilH * 0.5, 0],
        halfExtents: [L.corridorLen * 0.5, L.ceilH * 0.5, L.halfD],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_corridor_wall_front',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.floorH + L.wallSpanH * 0.5, L.halfD - L.wallT * 0.5],
        halfExtents: [L.corridorLen * 0.5, L.wallSpanH * 0.5, L.wallT * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_corridor_wall_back',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.floorH + L.wallSpanH * 0.5, -(L.halfD - L.wallT * 0.5)],
        halfExtents: [L.corridorLen * 0.5, L.wallSpanH * 0.5, L.wallT * 0.5],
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