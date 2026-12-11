// Asset: museum_box_office | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal curator museum ticket counter with brass-framed glass partition, deal tray,
// sliding rear cash/ticket drawer, outward-swinging curator cabinet door, POS terminal & brochure rack.

export const meta = {
    id: 'museum_box_office',
    name: 'Museum Box Office',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ticket_counter', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['museum', 'box_office', 'ticket_booth', 'gallery', 'reception', 'furniture', 'brass', 'mahogany', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_mahogany', options: ['royal_mahogany', 'marble_neoclassic', 'modern_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.85, min: 1.50, max: 2.20, step: 0.15 },
        hasGlassPartition: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Royal Mahogany Box Office',
            values: { colorway: 'royal_mahogany', accentColor: '', widthSpan: 1.85, hasGlassPartition: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Reception',
            values: { colorway: 'marble_neoclassic', accentColor: '', widthSpan: 1.50, hasGlassPartition: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Gallery Ticket Booth',
            values: { colorway: 'royal_mahogany', accentColor: '#FF9E2C', widthSpan: 2.20, hasGlassPartition: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Gala Admission',
            values: { colorway: 'modern_slate', accentColor: '#00E5FF', widthSpan: 1.95, hasGlassPartition: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Neoclassic Open Desk',
            values: { colorway: 'marble_neoclassic', accentColor: '#FF9E2C', widthSpan: 1.75, hasGlassPartition: false, openAmount: 0.2, nightMode: false, scale: 1.04 }
        }
    },
    relatedAssets: ['museum_vitrine_case', 'velvet_rope_stanchion', 'gallery_bench_marble', 'museum_info_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_mahogany', 'marble_neoclassic', 'modern_slate'], 'royal_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.20, 1.85);
    const hasGlassPartition = options.hasGlassPartition !== undefined ? Boolean(options.hasGlassPartition) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasGlassPartition, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_mahogany: {
            wood: '#6B3A26', woodDark: '#472416', marble: '#EAE2D3', brass: '#D4A24C',
            darkMetal: '#2D323A', velvet: '#8E2434', leather: '#2E473B', paper: '#F6EEDF',
            brochureA: '#2F6FD6', brochureB: '#C93B4B', glow: '#FF9E2C', screenAccent: '#FFD166'
        },
        marble_neoclassic: {
            wood: '#C8B9A3', woodDark: '#8F8271', marble: '#F3EFE6', brass: '#CFA14F',
            darkMetal: '#3A414A', velvet: '#274E8F', leather: '#5A3A22', paper: '#FFF8EC',
            brochureA: '#3B8C5A', brochureB: '#D4A24C', glow: '#FFF0A8', screenAccent: '#8FD3F4'
        },
        modern_slate: {
            wood: '#3C434F', woodDark: '#262B34', marble: '#D5DCE4', brass: '#C2CDD8',
            darkMetal: '#1E232A', velvet: '#B83244', leather: '#2C3848', paper: '#EEF4FA',
            brochureA: '#00B4D8', brochureB: '#FF9E2C', glow: '#00E5FF', screenAccent: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const W = widthSpan * S;
    const D = 0.88 * S;
    const pedW = clamp(widthSpan * 0.25, 0.38, 0.50, 0.44) * S;
    const L = strictLayout({
        S,
        W,
        D,
        halfW: W * 0.5,
        halfD: D * 0.5,
        plinthH: 0.10 * S,
        deskH: 0.80 * S,
        topThick: 0.048 * S,
        counterH: 1.04 * S,
        ledgeThick: 0.052 * S,
        ledgeD: 0.34 * S,
        frontWallD: 0.14 * S,
        pedW,
        pedH: (0.80 - 0.10 - 0.048) * S,
        pedD: D - 0.14 * S,
        drawerW: pedW - 0.052 * S,
        drawerH: 0.135 * S,
        drawerD: D - 0.20 * S,
        drawerStroke: 0.32 * S,
        partitionTopY: 1.98 * S,
        pedimentH: 0.19 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_box_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_box_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matMarble = makeMat('mat_box_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.34, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matBrass = makeMat('mat_box_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_box_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84
    });
    const matVelvet = makeMat('mat_box_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_box_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'leather'
    });
    const matPaper = makeMat('mat_box_paper', 'secondary_trim', {
        color: pal.paper, roughness: 0.86, metalness: 0.0
    });
    const matBrochureA = makeMat('mat_box_brochure_a', 'cloth_accent', {
        color: pal.brochureA, roughness: 0.82, metalness: 0.0
    });
    const matBrochureB = makeMat('mat_box_brochure_b', 'cloth_accent', {
        color: pal.brochureB, roughness: 0.82, metalness: 0.0
    });
    const matGlass = makeMat('mat_box_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.28, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_box_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_box_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#241B14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E2B866';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F5DCA0';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MUSEUM BOX OFFICE', w * 0.5, h * 0.34, w - 64);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.22, h * 0.52, w * 0.56, 3);
        ctx.fillStyle = '#EFE6D5';
        ctx.font = '600 26px sans-serif';
        ctx.fillText('ADMISSION  ·  AUDIO GUIDES', w * 0.5, h * 0.70, w - 68);
        ctx.fillStyle = '#C9A86A';
        ctx.font = '500 20px sans-serif';
        ctx.fillText('OPEN DAILY  09:00 – 18:00', w * 0.5, h * 0.84, w - 72);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.42, transparent: false });

    const matHeaderSign = makeCanvasDecal('mat_box_header_sign', (ctx, w, h) => {
        ctx.fillStyle = '#1E1A18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E4BA67';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF3D1';
        ctx.font = 'bold 64px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TICKETS  ·  ADMISSION', w * 0.5, h * 0.52, w - 56);
    }, {
        width: 512, height: 128, roughness: 0.24, metalness: 0.08, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matPosScreen = makeCanvasDecal('mat_box_pos_screen', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#223044';
        ctx.fillRect(0, 0, w, 58);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('GALLERY POS  ·  GATE A', 22, 30, w - 44);
        const cards = [
            { x: 24, y: 80, label: 'ADULT $18', col: '#2F6FD6' },
            { x: 266, y: 80, label: 'STUDENT $10', col: '#3B8C5A' },
            { x: 24, y: 170, label: 'AUDIO GUIDE', col: '#C78A2E' },
            { x: 266, y: 170, label: 'PRINT PASS', col: '#C93B4B' }
        ];
        for (const c of cards) {
            ctx.fillStyle = c.col;
            ctx.fillRect(c.x, c.y, 222, 72);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 24px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(c.label, c.x + 111, c.y + 38, 204);
        }
        ctx.fillStyle = '#1E2936';
        ctx.fillRect(24, 258, w - 48, 42);
        ctx.fillStyle = '#7CE0FF';
        ctx.font = '600 22px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('VISITORS TODAY: 1,284   OK', 38, 280, w - 76);
    }, {
        width: 512, height: 320, roughness: 0.16, metalness: 0.08, transparent: false,
        emissive: pal.screenAccent, emissiveIntensity: nightMode ? 0.95 : 0.30,
        dayEmissive: pal.screenAccent, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.screenAccent, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
        if (matByName.mat_box_wood_dark) matByName.mat_box_wood_dark.color.set(p.woodDark);
        if (matByName.mat_box_marble) matByName.mat_box_marble.color.set(p.marble);
        if (matByName.mat_box_brass) matByName.mat_box_brass.color.set(p.brass);
        if (matByName.mat_box_dark_metal) matByName.mat_box_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_box_velvet) matByName.mat_box_velvet.color.set(p.velvet);
        if (matByName.mat_box_leather) matByName.mat_box_leather.color.set(p.leather);
        if (matByName.mat_box_paper) matByName.mat_box_paper.color.set(p.paper);
        if (matByName.mat_box_brochure_a) matByName.mat_box_brochure_a.color.set(p.brochureA);
        if (matByName.mat_box_brochure_b) matByName.mat_box_brochure_b.color.set(p.brochureB);
        if (matByName.mat_box_glow) {
            matByName.mat_box_glow.color.set(g);
            setDayEmissive(matByName.mat_box_glow, g, 0.24);
            setNightEmissive(matByName.mat_box_glow, g, 1.45);
        }
        if (matByName.mat_box_header_sign) {
            setDayEmissive(matByName.mat_box_header_sign, g, 0.22);
            setNightEmissive(matByName.mat_box_header_sign, g, 1.25);
        }
        if (matByName.mat_box_pos_screen) {
            const sc = rHex(applied.accentColor, p.screenAccent);
            setDayEmissive(matByName.mat_box_pos_screen, sc, 0.30);
            setNightEmissive(matByName.mat_box_pos_screen, sc, 0.95);
        }
    });

    const baseGroup = makeGroup('box_office_base_group');
    animGroup.add(baseGroup);

    // 1. Stepped Plinth & Brass Scuff Kickplate
    const plinth = markNamedPart(makeMesh('box_office_plinth', makeRoundedBox(L.W + 0.04 * S, L.plinthH, L.D + 0.04 * S, 0.014 * S, 2, L.smooth), matWoodDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const kickplate = makeMesh('box_office_kickplate_front', bakeConvexEdgeHighlight(makeRoundedBox(L.W - 0.04 * S, L.plinthH * 0.64, 0.016 * S, 0.004 * S, 1, 2.5)), matBrass);
    kickplate.position.set(0, L.plinthH * 0.38, L.halfD + 0.022 * S);
    baseGroup.add(kickplate);

    // 2. Front Wainscoted Fascia Wall (+Z)
    const frontWallH = L.counterH - L.ledgeThick - L.plinthH + 0.02 * S;
    const frontCore = markNamedPart(makeMesh('box_office_front_wall', makeRoundedBox(L.W, frontWallH, L.frontWallD, 0.014 * S, 2, L.smooth), matWood));
    frontCore.position.set(0, L.plinthH + frontWallH * 0.5 - 0.01 * S, L.halfD - L.frontWallD * 0.5);
    baseGroup.add(frontCore);

    const bayCount = 3;
    const bayGap = 0.055 * S;
    const bayW = (L.W - bayGap * (bayCount + 1)) / bayCount;
    const bayH = frontWallH - 0.14 * S;
    const bayY = L.plinthH + frontWallH * 0.5;
    let centerBayMesh = null;
    for (let i = 0; i < bayCount; i++) {
        const bx = -L.halfW + bayGap + bayW * 0.5 + i * (bayW + bayGap);
        const bay = makeMesh(`front_wainscot_bay_${i + 1}`, makeRecessedPanel(bayW, bayH, 0.036 * S, 0.042 * S, 0.016 * S, 0.006 * S), matWoodDark);
        bay.position.set(bx, bayY, L.halfD + 0.008 * S);
        baseGroup.add(bay);
        if (i === 1) centerBayMesh = bay;
    }

    // Front Engraved Brass Plaque (mounted cleanly proud of center wainscot bay)
    const plaqueW = Math.min(bayW * 0.90, 0.54 * S);
    const plaqueH = 0.25 * S;
    const plaqueFrame = markNamedPart(makeMesh('front_admission_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.006 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, centerBayMesh, '+z', 0.002 * S, [0, 0.08 * S, 0], baseGroup);
    mountSurfaceDecal('front_admission_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    // Corner brass pilasters on front facade
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trimPost = makeMesh(`front_corner_trim_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, frontWallH - 0.02 * S, 0.034 * S, 0.008 * S, 2, 2.5)), matWoodDark);
        trimPost.position.set(sgn * (L.halfW - 0.028 * S), bayY, L.halfD + 0.006 * S);
        const capRing = makeMesh(`front_corner_cap_${tag}`, makeRoundedBox(0.056 * S, 0.032 * S, 0.046 * S, 0.006 * S, 1, 2.5), matBrass);
        capRing.position.set(sgn * (L.halfW - 0.028 * S), L.counterH - L.ledgeThick - 0.018 * S, L.halfD + 0.008 * S);
        baseGroup.add(trimPost, capRing);
    }

    // 3. Left (+X) Hollow Curator Cabinet Pedestal & Outward-Swinging Rear Door (-Z)
    const pedCenterY = L.plinthH + L.pedH * 0.5;
    const pedCenterZ = -L.halfD + L.pedD * 0.5;
    const leftPedX = L.halfW - L.pedW * 0.5;
    const leftCabinet = markNamedPart(makeMesh('curator_cabinet_body', makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.034 * S, L.pedD - 0.055 * S, 0.008 * S, { upAxis: '-z' }), matWood));
    leftCabinet.position.set(leftPedX, pedCenterY, pedCenterZ);
    baseGroup.add(leftCabinet);

    const cabShelf = makeMesh('curator_cabinet_shelf', makeRoundedBox(L.pedW - 0.072 * S, 0.024 * S, L.pedD - 0.10 * S, 0.005 * S, 1, 2.5), matWoodDark);
    cabShelf.position.set(leftPedX, L.plinthH + L.pedH * 0.48, pedCenterZ + 0.018 * S);
    baseGroup.add(cabShelf);

    for (let m = 0; m < 2; m++) {
        const mapStack = makeMesh(`cabinet_map_stack_${m + 1}`, makeRoundedBox(0.20 * S, 0.026 * S, 0.24 * S, 0.004 * S, 1, 2.5), m === 0 ? matPaper : matBrochureA);
        mapStack.position.set(leftPedX + (m === 0 ? -0.02 : 0.01) * S, L.plinthH + L.pedH * 0.48 + 0.024 * S + m * 0.026 * S, pedCenterZ + 0.02 * S);
        mapStack.rotation.y = (rand() - 0.5) * 0.12;
        baseGroup.add(mapStack);
    }

    // Outward-swinging rear door on +X hinge (+Y opens outward toward -Z)
    const doorHingeX = L.halfW - 0.018 * S;
    const doorW = L.pedW - 0.036 * S;
    const doorH = L.pedH - 0.032 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', baseGroup, [doorHingeX, pedCenterY, -L.halfD + 0.016 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.48, 0] });
    const doorLeaf = markNamedPart(makeMesh('curator_cabinet_door', makeRecessedPanel(doorW, doorH, 0.028 * S, 0.034 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matWoodDark));
    doorLeaf.position.set(-doorW * 0.5, 0, -0.012 * S);
    const doorKnobGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.010 * S, 0.014 * S], [0.018 * S, 0.024 * S], [0.014 * S, 0.034 * S], [0, 0.036 * S]], 10);
    const doorKnob = makeMesh('curator_cabinet_knob', doorKnobGeo, matBrass);
    doorKnob.rotation.x = -Math.PI * 0.5;
    doorKnob.position.set(-doorW + 0.055 * S, 0.04 * S, -0.024 * S);
    doorOff.add(doorLeaf, doorKnob);
    doorKnobGeo.dispose();

    // 4. Right (-X) Drawer Pedestal & Prismatic Sliding Cash/Ticket Drawer (-Z)
    const rightPedX = -L.halfW + L.pedW * 0.5;
    const lowerPedH = L.pedH - L.drawerH - 0.036 * S;
    const rightLowerPed = markNamedPart(makeMesh('drawer_pedestal_lower', makeRecessedPanel(L.pedW, lowerPedH, L.pedD, 0.034 * S, 0.020 * S, 0.008 * S, { upAxis: '-z' }), matWood));
    rightLowerPed.position.set(rightPedX, L.plinthH + lowerPedH * 0.5, pedCenterZ);
    baseGroup.add(rightLowerPed);

    // Side rails enclosing the upper drawer bay
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`drawer_bay_wall_${sgn > 0 ? 'in' : 'out'}`, makeRoundedBox(0.024 * S, L.drawerH + 0.036 * S, L.pedD, 0.005 * S, 1, 2.5), matWood);
        rail.position.set(rightPedX + sgn * (L.pedW * 0.5 - 0.012 * S), L.plinthH + lowerPedH + (L.drawerH + 0.036 * S) * 0.5, pedCenterZ);
        baseGroup.add(rail);
    }

    const drawerY = L.plinthH + lowerPedH + L.drawerH * 0.5 + 0.016 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', baseGroup, [rightPedX, drawerY, -L.halfD + 0.018 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('cash_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFace = makeMesh('cash_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.006 * S, 2, 2.5)), matWood);
    drawerFace.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('cash_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, -0.026 * S);
    drawerOff.add(drawerBox, drawerFace, drawerPull);

    // Ticket rolls & cash divider inside the upward-opening drawer
    const divider = makeMesh('cash_drawer_divider', makeRoundedBox(L.drawerW - 0.044 * S, L.drawerH * 0.52, 0.014 * S, 0.003 * S, 1, 2.5), matWood);
    divider.position.set(0, -0.008 * S, L.drawerD * 0.45);
    drawerOff.add(divider);
    const rollGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.056 * S], [0, 0.056 * S]], 12);
    for (let r = 0; r < 2; r++) {
        const roll = makeMesh(`ticket_roll_${r + 1}`, rollGeo, r === 0 ? matBrochureB : matBrochureA);
        roll.rotation.z = Math.PI * 0.5;
        roll.position.set(-0.04 * S + r * 0.11 * S, -0.006 * S, L.drawerD * 0.24);
        drawerOff.add(roll);
    }
    rollGeo.dispose();

    // 5. Outer Side Wainscoting & Raised Side Wing Walls (+X / -X)
    const wingH = L.counterH - L.ledgeThick - L.deskH + 0.016 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`side_wainscot_${tag}`, makeRecessedPanel(0.032 * S, L.pedH - 0.06 * S, L.D - 0.12 * S, 0.038 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWoodDark);
        sidePanel.position.set(sgn * (L.halfW + 0.004 * S), pedCenterY, 0);
        const sideWing = makeMesh(`counter_side_wing_${tag}`, makeRoundedBox(0.064 * S, wingH, L.ledgeD - 0.04 * S, 0.008 * S, 2, L.smooth), matWood);
        sideWing.position.set(sgn * (L.halfW - 0.032 * S), L.deskH + wingH * 0.5 - 0.008 * S, L.halfD - L.ledgeD * 0.5 + 0.02 * S);
        baseGroup.add(sidePanel, sideWing);
    }

    // 6. Staff Desk Worktop (y = 0.80m) & Under-Desk Cable Management Tray
    const staffWorktop = markNamedPart(makeMesh('staff_desk_worktop', makeRoundedBox(L.W - 0.03 * S, L.topThick, L.D - 0.10 * S, 0.014 * S, 2, L.smooth), matWood));
    staffWorktop.position.set(0, L.deskH - L.topThick * 0.5, -0.04 * S);
    baseGroup.add(staffWorktop);

    const kneeSpanW = L.W - L.pedW * 2 - 0.04 * S;
    const cableTray = makeMesh('rear_cable_channel', makeRecessedPanel(kneeSpanW * 0.86, 0.075 * S, 0.095 * S, 0.012 * S, 0.060 * S, 0.004 * S, { upAxis: '+y' }), matDarkMetal);
    cableTray.position.set(0, L.deskH - L.topThick - 0.06 * S, L.halfD - L.frontWallD - 0.06 * S);
    baseGroup.add(cableTray);

    // 7. Raised Visitor Marble Counter Ledge, Recessed Brass Deal Tray & Call Bell
    const marbleLedge = markNamedPart(makeMesh('visitor_marble_counter', bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.08 * S, L.ledgeThick, L.ledgeD, 0.016 * S, 2, 2.5)), matMarble));
    marbleLedge.position.set(0, L.counterH - L.ledgeThick * 0.5, L.halfD - L.ledgeD * 0.5 + 0.04 * S);
    baseGroup.add(marbleLedge);

    const trayZ = L.halfD - L.ledgeD * 0.5 + 0.04 * S;
    const dealTray = markNamedPart(makeMesh('brass_deal_tray', makeRecessedPanel(0.38 * S, 0.024 * S, 0.21 * S, 0.028 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }), matBrass));
    dealTray.position.set(0, L.counterH + 0.004 * S, trayZ);
    const trayVelvet = makeMesh('deal_tray_velvet', makeRoundedBox(0.31 * S, 0.008 * S, 0.145 * S, 0.003 * S, 1, 2.5), matVelvet);
    trayVelvet.position.set(0, L.counterH + 0.008 * S, trayZ);
    const dealTicket = makeMesh('deal_tray_ticket', makeRoundedBox(0.11 * S, 0.004 * S, 0.055 * S, 0.0015 * S, 1, 2.5), matPaper);
    dealTicket.position.set(0.03 * S, L.counterH + 0.014 * S, trayZ + 0.01 * S);
    dealTicket.rotation.y = 0.24;
    baseGroup.add(dealTray, trayVelvet, dealTicket);

    // Sculpted brass call bell on visitor counter (-X)
    const bellX = -L.halfW + 0.22 * S;
    const bellGeo = makeLatheProfile([
        [0, 0], [0.054 * S, 0], [0.056 * S, 0.010 * S], [0.048 * S, 0.014 * S],
        [0.045 * S, 0.034 * S], [0.032 * S, 0.050 * S], [0.014 * S, 0.056 * S],
        [0.010 * S, 0.066 * S], [0.016 * S, 0.072 * S], [0, 0.074 * S]
    ], 14);
    const callBell = markNamedPart(makeMesh('visitor_service_bell', bellGeo, matBrass));
    callBell.position.set(bellX, L.counterH - 0.004 * S, trayZ + 0.03 * S);
    baseGroup.add(callBell);
    bellGeo.dispose();

    // 8. Staff Workstation Props (Blotter, POS Monitor, Ticket Printer, Banker's Lamp)
    const blotter = makeMesh('staff_leather_blotter', makeRoundedBox(L.W * 0.34, 0.008 * S, 0.32 * S, 0.004 * S, 1, 2.6), matLeather);
    blotter.position.set(-0.04 * S, L.deskH + 0.004 * S, -0.14 * S);
    baseGroup.add(blotter);

    // POS Ticketing Monitor (angled toward staff -Z)
    const posX = L.halfW - L.pedW * 0.62;
    const posZ = -0.10 * S;
    const posStand = makeMesh('pos_monitor_base', makeRoundedBox(0.16 * S, 0.022 * S, 0.14 * S, 0.008 * S, 2, 2.5), matDarkMetal);
    posStand.position.set(posX, L.deskH + 0.011 * S, posZ);
    baseGroup.add(posStand);
    makeStrutBetween('pos_monitor_neck', [posX, L.deskH + 0.018 * S, posZ], [posX, L.deskH + 0.16 * S, posZ + 0.02 * S], 0.016 * S, matBrass, { parent: baseGroup });
    const posHousing = markNamedPart(makeMesh('pos_monitor_housing', makeRoundedBox(0.34 * S, 0.23 * S, 0.036 * S, 0.012 * S, 2, 2.5), matDarkMetal));
    posHousing.position.set(posX, L.deskH + 0.21 * S, posZ + 0.02 * S);
    posHousing.rotation.set(0.24, -0.22, 0);
    baseGroup.add(posHousing);
    mountSurfaceDecal('pos_monitor_screen', posHousing, matPosScreen, [0.30 * S, 0.19 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    // Thermal Ticket Printer (-X staff side)
    const printX = -L.halfW + L.pedW * 0.56;
    const printZ = -0.08 * S;
    const printerBody = markNamedPart(makeMesh('ticket_printer_body', makeRoundedBox(0.16 * S, 0.115 * S, 0.18 * S, 0.014 * S, 2, 2.5), matDarkMetal));
    printerBody.position.set(printX, L.deskH + 0.056 * S, printZ);
    const printerTrim = makeMesh('ticket_printer_trim', makeRoundedBox(0.14 * S, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.5), matBrass);
    printerTrim.position.set(printX, L.deskH + 0.112 * S, printZ - 0.04 * S);
    const printerTicket = makeMesh('ticket_printer_stub', makeRoundedBox(0.085 * S, 0.065 * S, 0.005 * S, 0.0015 * S, 1, 2.5), matPaper);
    printerTicket.position.set(printX, L.deskH + 0.14 * S, printZ - 0.04 * S);
    printerTicket.rotation.x = -0.28;
    baseGroup.add(printerBody, printerTrim, printerTicket);

    // Classic Museum Banker's Lamp on Staff Desk
    const lampX = -L.halfW + 0.16 * S;
    const lampZ = -0.26 * S;
    const lampBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.064 * S, 0.018 * S], [0.036 * S, 0.032 * S], [0, 0.034 * S]], 12);
    const lampBase = makeMesh('staff_lamp_base', lampBaseGeo, matBrass);
    lampBase.position.set(lampX, L.deskH - 0.002 * S, lampZ);
    baseGroup.add(lampBase);
    lampBaseGeo.dispose();
    makeStrutBetween('staff_lamp_stem', [lampX, L.deskH + 0.024 * S, lampZ], [lampX + 0.02 * S, L.deskH + 0.28 * S, lampZ + 0.02 * S], 0.010 * S, matBrass, { parent: baseGroup });
    const lampShade = markNamedPart(makeMesh('staff_lamp_shade', makeRoundedBox(0.17 * S, 0.072 * S, 0.105 * S, 0.024 * S, 2, 2.3), matLeather));
    lampShade.position.set(lampX + 0.04 * S, L.deskH + 0.285 * S, lampZ + 0.04 * S);
    lampShade.rotation.set(0.22, 0.35, -0.14);
    const lampBulb = makeMesh('staff_lamp_bulb', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
    lampBulb.position.set(lampX + 0.04 * S, L.deskH + 0.258 * S, lampZ + 0.04 * S);
    baseGroup.add(lampShade, lampBulb);

    // 9. Macro Asymmetric Accent: Side-Mounted Museum Brochure & Map Rack (+X)
    const rackX = L.halfW + 0.038 * S;
    const rackY = L.plinthH + L.pedH * 0.62;
    const rackBack = markNamedPart(makeMesh('side_brochure_rack', makeRecessedPanel(0.068 * S, 0.36 * S, 0.34 * S, 0.022 * S, 0.044 * S, 0.006 * S, { upAxis: '+x' }), matWoodDark));
    rackBack.position.set(rackX, rackY, 0.06 * S);
    const rackBar = makeMesh('side_brochure_bar', makeRoundedBox(0.016 * S, 0.020 * S, 0.32 * S, 0.004 * S, 1, 2.5), matBrass);
    rackBar.position.set(rackX + 0.034 * S, rackY - 0.02 * S, 0.06 * S);
    baseGroup.add(rackBack, rackBar);

    const leafletMats = [matPaper, matBrochureA, matBrochureB];
    for (let f = 0; f < 3; f++) {
        const leaflet = makeMesh(`gallery_brochure_${f + 1}`, makeRoundedBox(0.010 * S, 0.21 * S, 0.088 * S, 0.002 * S, 1, 2.5), leafletMats[f]);
        leaflet.position.set(rackX + 0.012 * S, rackY + 0.05 * S, -0.04 * S + f * 0.10 * S);
        leaflet.rotation.set((rand() - 0.5) * 0.08, 0, -0.10);
        baseGroup.add(leaflet);
    }

    // 10. Optional Upper Brass-Framed Glass Ticket Partition & Illuminated Pediment
    let partitionGroup = null;
    if (hasGlassPartition) {
        partitionGroup = makeGroup('glass_partition_group');
        animGroup.add(partitionGroup);

        const partZ = trayZ - 0.01 * S;
        const postH = L.partitionTopY - L.counterH;
        const postBaseGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.042 * S, 0.024 * S], [0.030 * S, 0.044 * S],
            [0.026 * S, postH - 0.044 * S], [0.034 * S, postH - 0.020 * S], [0.044 * S, postH], [0, postH]
        ], 12);

        const outerPostX = L.halfW - 0.045 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`partition_pilaster_${tag}`, postBaseGeo, matBrass));
            post.position.set(sgn * outerPostX, L.counterH - 0.008 * S, partZ);
            partitionGroup.add(post);
        }
        postBaseGeo.dispose();

        const innerPostX = L.W * 0.22;
        for (const sgn of [-1, 1]) {
            const mullion = makeMesh(`partition_mullion_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, postH, 0.034 * S, 0.006 * S, 1, 2.5)), matBrass);
            mullion.position.set(sgn * innerPostX, L.counterH + postH * 0.5 - 0.006 * S, partZ);
            partitionGroup.add(mullion);
        }

        // Bottom pass-through arch transom & top frame rail
        const passGapH = 0.13 * S;
        const botRailSideW = outerPostX - innerPostX - 0.02 * S;
        for (const sgn of [-1, 1]) {
            const botRail = makeMesh(`partition_sill_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(botRailSideW, 0.032 * S, 0.036 * S, 0.005 * S, 1, 2.5), matBrass);
            botRail.position.set(sgn * (innerPostX + botRailSideW * 0.5), L.counterH + 0.016 * S, partZ);
            partitionGroup.add(botRail);
        }
        const centerPassRail = makeMesh('partition_pass_header', makeRoundedBox(innerPostX * 2 - 0.02 * S, 0.028 * S, 0.034 * S, 0.005 * S, 1, 2.5), matBrass);
        centerPassRail.position.set(0, L.counterH + passGapH, partZ);
        const topRail = makeMesh('partition_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(outerPostX * 2 + 0.06 * S, 0.044 * S, 0.052 * S, 0.008 * S, 2, 2.5)), matBrass);
        topRail.position.set(0, L.partitionTopY - 0.012 * S, partZ);
        partitionGroup.add(centerPassRail, topRail);

        // 3 Clear Glass Panes (FrontSide, zero Z-fighting with mullions)
        const centerGlassH = postH - passGapH - 0.036 * S;
        const centerGlass = markNamedPart(makeMesh('partition_glass_center', makeRoundedBox(innerPostX * 2 - 0.036 * S, centerGlassH, 0.012 * S, 0.003 * S, 1, 2.5), matGlass, false));
        centerGlass.position.set(0, L.counterH + passGapH + centerGlassH * 0.5 + 0.010 * S, partZ);
        partitionGroup.add(centerGlass);

        const sideGlassH = postH - 0.054 * S;
        for (const sgn of [-1, 1]) {
            const sideGlass = makeMesh(`partition_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(botRailSideW - 0.016 * S, sideGlassH, 0.012 * S, 0.003 * S, 1, 2.5), matGlass, false);
            sideGlass.position.set(sgn * (innerPostX + botRailSideW * 0.5), L.counterH + 0.024 * S + sideGlassH * 0.5, partZ);
            partitionGroup.add(sideGlass);
        }

        // Acoustic Brass Talk-Through Grille on Center Glass
        const grilleY = L.counterH + 0.48 * S;
        const rGrille = 0.072 * S;
        const grilleGeo = makeLatheProfile([
            [0, -0.012 * S], [rGrille, -0.012 * S], [rGrille, 0.012 * S],
            [rGrille * 0.72, 0.018 * S], [0, 0.018 * S]
        ], 16);
        const grille = markNamedPart(makeMesh('acoustic_talk_grille', grilleGeo, matBrass));
        grille.rotation.x = Math.PI * 0.5;
        grille.position.set(0, grilleY, partZ);
        partitionGroup.add(grille);
        grilleGeo.dispose();

        // Illuminated "TICKETS · ADMISSION" Pediment Header & Gallery Spotlights
        const friezeW = L.W + 0.06 * S;
        const friezeH = L.pedimentH;
        const friezeY = L.partitionTopY + friezeH * 0.5 + 0.006 * S;
        const headerBox = markNamedPart(makeMesh('header_sign_frieze', makeRecessedPanel(friezeW, friezeH, 0.13 * S, 0.028 * S, 0.022 * S, 0.008 * S), matWoodDark));
        headerBox.position.set(0, friezeY, partZ);
        partitionGroup.add(headerBox);

        mountSurfaceDecal('header_tickets_decal', headerBox, matHeaderSign, [friezeW - 0.08 * S, friezeH - 0.065 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: partitionGroup
        });

        const cornice = makeMesh('header_crown_cornice', bakeConvexEdgeHighlight(makeRoundedBox(friezeW + 0.08 * S, 0.044 * S, 0.18 * S, 0.010 * S, 2, 2.5)), matWood);
        cornice.position.set(0, L.partitionTopY + friezeH + 0.024 * S, partZ);
        partitionGroup.add(cornice);

        // Classical Beveled Pediment Crest
        const crestPts = [
            [-friezeW * 0.28, 0], [friezeW * 0.28, 0],
            [friezeW * 0.16, 0.095 * S], [0, 0.125 * S], [-friezeW * 0.16, 0.095 * S]
        ];
        const crest = markNamedPart(makeMesh('header_pediment_crest', makeBeveledExtrude(crestPts, 0.085 * S, 0.012 * S, { cornerRadius: 0.015 * S, bevelSegments: 2 }), matBrass));
        crest.position.set(0, L.partitionTopY + friezeH + 0.040 * S, partZ);
        partitionGroup.add(crest);

        // Twin Warm Gallery Picture-Lamps illuminating the Sign & Counter
        for (const sgn of [-1, 1]) {
            const lx = sgn * (L.W * 0.28);
            const ly = L.partitionTopY + friezeH + 0.028 * S;
            makeStrutBetween(`header_lamp_arm_${sgn > 0 ? 'l' : 'r'}`, [lx, ly, partZ + 0.06 * S], [lx, ly + 0.02 * S, partZ + 0.22 * S], 0.008 * S, matBrass, { parent: partitionGroup });
            const hood = makeMesh(`header_lamp_hood_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.036 * S, 0.062 * S, 0.010 * S, 2, 2.4), matBrass);
            hood.position.set(lx, ly + 0.016 * S, partZ + 0.23 * S);
            hood.rotation.x = 0.28;
            const bulb = makeMesh(`header_lamp_bulb_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.5), matGlow, false);
            bulb.position.set(lx, ly + 0.002 * S, partZ + 0.225 * S);
            partitionGroup.add(hood, bulb);
        }
    }

    // Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, -0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.counterH, trayZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [leftPedX, L.plinthH + L.pedH * 0.50, pedCenterZ + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_box_office_counter', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (partitionGroup) {
        addAutoCollider(partitionGroup, { name: 'col_box_office_partition', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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