// Asset: museum_display_plinth | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'museum_display_plinth',
    name: 'Museum Display Plinth',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.65,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['museum_vitrine', 'openable_vitrine', 'openable_drawer', 'artifact_display', 'surface_placement'],
    sceneTags: ['museum', 'gallery', 'plinth', 'pedestal', 'vitrine', 'display_case', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_mahogany', options: ['royal_mahogany', 'carrara_marble', 'obsidian_gallery'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthWidth: { type: 'number', group: 'proportion', default: 0.76, min: 0.60, max: 0.96, step: 0.06 },
        hasGlassVitrine: { type: 'boolean', group: 'structure', default: true },
        hasVelvetRiser: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Mahogany Vitrine',
            values: { colorway: 'royal_mahogany', accentColor: '', plinthWidth: 0.76, hasGlassVitrine: true, hasVelvetRiser: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Marble Pedestal',
            values: { colorway: 'carrara_marble', accentColor: '', plinthWidth: 0.60, hasGlassVitrine: false, hasVelvetRiser: true, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Open Vitrine',
            values: { colorway: 'obsidian_gallery', accentColor: '', plinthWidth: 0.96, hasGlassVitrine: true, hasVelvetRiser: true, openAmount: 0.75, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'After-Hours Spotlight',
            values: { colorway: 'royal_mahogany', accentColor: '#FF9E2C', plinthWidth: 0.82, hasGlassVitrine: true, hasVelvetRiser: true, openAmount: 0.25, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Gallery Plinth',
            values: { colorway: 'carrara_marble', accentColor: '#00E5FF', plinthWidth: 0.76, hasGlassVitrine: false, hasVelvetRiser: false, openAmount: 0.50, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['museum_velvet_stanchion', 'museum_gallery_bench', 'museum_framed_painting', 'museum_info_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_mahogany', 'carrara_marble', 'obsidian_gallery'], 'royal_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthWidth = clamp(options.plinthWidth, 0.60, 0.96, 0.76);
    const hasGlassVitrine = options.hasGlassVitrine !== undefined ? Boolean(options.hasGlassVitrine) : true;
    const hasVelvetRiser = options.hasVelvetRiser !== undefined ? Boolean(options.hasVelvetRiser) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway, accentColor, plinthWidth, hasGlassVitrine, hasVelvetRiser, openAmount, nightMode, scale: S
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        royal_mahogany: {
            body: '#6B3A26',
            trim: '#4D2819',
            stone: '#3A3E46',
            brass: '#D4A24C',
            velvet: '#7D1E2D',
            glow: '#FF9E2C',
            plaqueBg: '#2A1F16',
            plaqueInk: '#F3D58D',
            micro: 'wood'
        },
        carrara_marble: {
            body: '#E6E2DA',
            trim: '#C8C2B6',
            stone: '#525964',
            brass: '#CFA456',
            velvet: '#243B6B',
            glow: '#FFF2B2',
            plaqueBg: '#232830',
            plaqueInk: '#E8D298',
            micro: 'stone'
        },
        obsidian_gallery: {
            body: '#2E333B',
            trim: '#20242B',
            stone: '#1A1D23',
            brass: '#B8C4D0',
            velvet: '#1F564B',
            glow: '#00E5FF',
            plaqueBg: '#161A20',
            plaqueInk: '#D8E4F0',
            micro: 'metal'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pW = plinthWidth * S;
    const pD = plinthWidth * 0.92 * S;
    const pH = 1.02 * S;
    const footH = 0.082 * S;
    const brassSkirtH = 0.022 * S;
    const baseMoldH = 0.056 * S;
    const colBotY = footH + brassSkirtH + baseMoldH - 0.012 * S;
    const corniceH = 0.072 * S;
    const deckH = 0.038 * S;
    const colTopY = pH - corniceH - deckH;
    const colH = colTopY - colBotY;
    const drawerBayH = 0.195 * S;
    const bedThick = 0.012 * S;
    const riserLowerH = 0.054 * S;
    const riserUpperH = 0.044 * S;
    const displaySurfaceY = hasVelvetRiser
        ? pH + bedThick + riserLowerH + riserUpperH
        : pH + bedThick;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.35,
        plinthW: pW,
        plinthD: pD,
        plinthH: pH,
        footH,
        brassSkirtH,
        baseMoldH,
        colBotY,
        colTopY,
        colH,
        colMidY: (colBotY + colTopY) * 0.5,
        corniceH,
        deckH,
        pilasterW: 0.072 * S,
        panelThick: 0.044 * S,
        drawerBayH,
        drawerY: colBotY + drawerBayH * 0.5 + 0.024 * S,
        drawerW: pW - 0.19 * S,
        drawerH: 0.155 * S,
        drawerD: pD * 0.62,
        drawerStroke: 0.28 * S,
        bedThick,
        bedW: pW - 0.06 * S,
        bedD: pD - 0.06 * S,
        riserLowerH,
        riserUpperH,
        displaySurfaceY,
        vitrineW: pW - 0.036 * S,
        vitrineD: pD - 0.036 * S,
        vitrineH: 0.54 * S,
        lidHingeY: pH + 0.012 * S,
        lidHingeZ: -(pD - 0.036 * S) * 0.5,
        mullionW: 0.022 * S,
        rDial: 0.052 * S,
        rPost: 0.014 * S
    });

    const matBody = makeMat('mat_plinth_body', colorway === 'carrara_marble' ? 'stone_mineral' : 'wood_natural', {
        color: pal.body,
        roughness: 0.66,
        metalness: 0.03,
        microKind: pal.micro,
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_plinth_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.72,
        metalness: 0.03,
        microKind: pal.micro
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matBrass = makeMat('mat_plinth_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.88,
        metalness: 0.01,
        microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
        color: '#BCE4F7',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.25,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gallery_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.plaqueInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillText('EXHIBIT NO. 042', w * 0.5, h * 0.30, w - 72);
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('ROYAL ARCHIVE', w * 0.5, h * 0.54, w - 72);
        ctx.font = '22px Georgia, serif';
        ctx.fillText('CURATORIAL COLLECTION', w * 0.5, h * 0.77, w - 72);
    }, {
        width: 512,
        height: 256,
        roughness: 0.34,
        metalness: 0.38,
        transparent: true,
        alphaTest: 0.1
    });

    const matHygroDecal = makeCanvasDecal('mat_hygro_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#F7F1E1';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A3126';
        ctx.lineWidth = 8;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.74, cy + Math.sin(a) * r * 0.74);
            ctx.lineTo(cx + Math.cos(a) * r * 0.90, cy + Math.sin(a) * r * 0.90);
            ctx.lineWidth = i % 3 === 0 ? 6 : 3;
            ctx.stroke();
        }
        ctx.fillStyle = '#3A3126';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('48% RH', cx, cy + r * 0.38, r * 1.2);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256,
        height: 256,
        roughness: 0.22,
        metalness: 0.12,
        clipCircle: true,
        transparent: true,
        alphaTest: 0.1
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plinth_body) matByName.mat_plinth_body.color.set(p.body);
        if (matByName.mat_plinth_trim) matByName.mat_plinth_trim.color.set(p.trim);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_plinth_brass) matByName.mat_plinth_brass.color.set(p.brass);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_gallery_glow) {
            matByName.mat_gallery_glow.color.set(g);
            setDayEmissive(matByName.mat_gallery_glow, g, 0.22);
            setNightEmissive(matByName.mat_gallery_glow, g, 1.55);
        }
    });

    // 1. Stepped Plinth Base (non-coplanar stepped tiers)
    const stoneFoot = markNamedPart(makeMesh(
        'plinth_stone_foot',
        makeRoundedBox(L.plinthW + 0.11 * S, L.footH, L.plinthD + 0.11 * S, 0.014 * S, 2, L.smooth),
        matStone
    ));
    stoneFoot.position.set(0, L.footH * 0.5, 0);
    animGroup.add(stoneFoot);

    const brassSkirt = markNamedPart(makeMesh(
        'plinth_brass_skirt',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.072 * S, L.brassSkirtH, L.plinthD + 0.072 * S, 0.008 * S, 2, 2.4)),
        matBrass
    ));
    brassSkirt.position.set(0, L.footH + L.brassSkirtH * 0.5 - 0.006 * S, 0);
    animGroup.add(brassSkirt);

    const baseMolding = markNamedPart(makeMesh(
        'plinth_base_molding',
        makeRoundedBox(L.plinthW + 0.044 * S, L.baseMoldH, L.plinthD + 0.044 * S, 0.012 * S, 2, L.smooth, 0.94),
        matTrim
    ));
    baseMolding.position.set(0, L.footH + L.brassSkirtH + L.baseMoldH * 0.5 - 0.010 * S, 0);
    animGroup.add(baseMolding);

    // 2. Main Wainscoted Column Core + 4 Corner Pilasters
    const coreShaft = markNamedPart(makeMesh(
        'plinth_column_core',
        makeRoundedBox(L.plinthW - 0.096 * S, L.colH + 0.02 * S, L.plinthD - 0.096 * S, 0.010 * S, 2, L.smooth),
        matTrim
    ));
    coreShaft.position.set(0, L.colMidY, 0);
    animGroup.add(coreShaft);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.colH + 0.012 * S, L.pilasterW, 0.010 * S, 2, L.smooth));
    const capStudGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.010 * S], [0.016 * S, 0.020 * S], [0, 0.022 * S]], 10);
    const cornerX = L.plinthW * 0.5 - L.pilasterW * 0.5;
    const cornerZ = L.plinthD * 0.5 - L.pilasterW * 0.5;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pilaster = markNamedPart(makeMesh(`plinth_pilaster_${tag}`, pilasterGeo, matBody));
            pilaster.position.set(sx * cornerX, L.colMidY, sz * cornerZ);
            const capBand = makeMesh(`plinth_pilaster_band_${tag}`, makeRoundedBox(L.pilasterW + 0.012 * S, 0.020 * S, L.pilasterW + 0.012 * S, 0.005 * S, 1, 2.5), matBrass);
            capBand.position.set(sx * cornerX, L.colTopY - 0.036 * S, sz * cornerZ);
            animGroup.add(pilaster, capBand);
        }
    }
    pilasterGeo.dispose();

    // 3. Front (+Z) Upper Wainscoting Panel + Brass Curator Plaque + Lower Drawer Surround
    const frontSpanW = L.plinthW - L.pilasterW * 2 - 0.008 * S;
    const dividerY = L.colBotY + L.drawerBayH + 0.048 * S;
    const upperFrontH = L.colTopY - dividerY - 0.024 * S;
    const upperFrontY = (dividerY + L.colTopY) * 0.5;

    const frontUpperPanel = markNamedPart(makeMesh(
        'plinth_front_wainscot',
        makeRecessedPanel(frontSpanW, upperFrontH, L.panelThick, 0.036 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' }),
        matBody
    ));
    frontUpperPanel.position.set(0, upperFrontY, L.plinthD * 0.5 - L.panelThick * 0.5 - 0.008 * S);
    animGroup.add(frontUpperPanel);

    const frontDivider = makeMesh(
        'plinth_front_divider',
        bakeConvexEdgeHighlight(makeRoundedBox(frontSpanW + 0.012 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    frontDivider.position.set(0, dividerY, L.plinthD * 0.5 - 0.014 * S);
    animGroup.add(frontDivider);

    const plaqueW = Math.min(frontSpanW * 0.72, 0.34 * S);
    const plaqueH = plaqueW * 0.50;
    const plaqueFrame = markNamedPart(makeMesh(
        'plinth_curator_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.005 * S, 2, 2.4)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, frontUpperPanel, '+z', 0.002 * S, [0, 0.02 * S, 0], animGroup);
    mountSurfaceDecal('plinth_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.84], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const rx of [-1, 1]) {
        for (const ry of [-1, 1]) {
            const stud = makeMesh(`plaque_stud_${rx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            stud.position.set(rx * (plaqueW * 0.43), ry * (plaqueH * 0.40), 0.007 * S);
            plaqueFrame.add(stud);
        }
    }

    const drawerSurround = makeMesh(
        'plinth_drawer_surround',
        makeRecessedPanel(frontSpanW, L.drawerBayH + 0.024 * S, L.panelThick, 0.022 * S, 0.028 * S, 0.005 * S, { upAxis: '+z' }),
        matTrim
    );
    drawerSurround.position.set(0, L.drawerY, L.plinthD * 0.5 - L.panelThick * 0.5 - 0.008 * S);
    animGroup.add(drawerSurround);

    // 4. Prismatic Archive Drawer (Zeroed Rest Pose + Offset Group)
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_archive_pivot',
        animGroup,
        [0, L.drawerY, L.plinthD * 0.5 - 0.012 * S],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'plinth_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matTrim
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006 * S);
    const drawerFront = makeMesh(
        'plinth_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.016 * S, 0.022 * S, 0.007 * S, 2, 2.5)),
        matBody
    );
    drawerFront.position.set(0, 0, 0.004 * S);
    const drawerPullPlate = makeMesh(
        'plinth_drawer_pull_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    drawerPullPlate.position.set(0, 0.004 * S, 0.018 * S);
    const drawerHandle = makeMesh(
        'plinth_drawer_handle',
        makeTaperedTube(
            [[-0.038 * S, 0.004 * S, 0.022 * S], [-0.034 * S, -0.012 * S, 0.034 * S], [0.034 * S, -0.012 * S, 0.034 * S], [0.038 * S, 0.004 * S, 0.022 * S]],
            0.006 * S,
            10,
            8
        ),
        matBrass
    );
    const archiveBook = makeMesh(
        'drawer_archive_ledger',
        makeRoundedBox(L.drawerW * 0.52, 0.028 * S, L.drawerD * 0.44, 0.006 * S, 1, 2.4),
        matVelvet
    );
    archiveBook.position.set(-L.drawerW * 0.10, -L.drawerH * 0.24, -L.drawerD * 0.48);
    archiveBook.rotation.y = 0.08;
    const bookClasp = makeMesh(
        'drawer_ledger_clasp',
        makeRoundedBox(0.022 * S, 0.030 * S, 0.036 * S, 0.004 * S, 1, 2.4),
        matBrass
    );
    bookClasp.position.set(L.drawerW * 0.26, 0, 0);
    archiveBook.add(bookClasp);
    drawerOff.add(drawerBox, drawerFront, drawerPullPlate, drawerHandle, archiveBook);

    // 5. Left (+X) & Right (-X) Wainscoted Side Panels with Brass Medallions
    const sideSpanD = L.plinthD - L.pilasterW * 2 - 0.008 * S;
    const sidePanelH = L.colH - 0.032 * S;
    const medallionGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.062 * S, 0.008 * S], [0.044 * S, 0.016 * S], [0.018 * S, 0.022 * S], [0, 0.024 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(
            `plinth_side_wainscot_${tag}`,
            makeRecessedPanel(L.panelThick, sidePanelH, sideSpanD, 0.038 * S, 0.020 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matBody
        ));
        sidePanel.position.set(sgn * (L.plinthW * 0.5 - L.panelThick * 0.5 - 0.008 * S), L.colMidY, 0);
        const medallion = makeMesh(`plinth_side_medallion_${tag}`, medallionGeo, matBrass);
        medallion.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        medallion.position.set(sgn * (L.plinthW * 0.5 - 0.026 * S), L.colMidY + 0.06 * S, 0);
        animGroup.add(sidePanel, medallion);
    }
    medallionGeo.dispose();

    // 6. Rear (-Z) Curatorial Service Panel, Hygrometer Dial & Ventilation Louvers
    const rearPanel = markNamedPart(makeMesh(
        'plinth_rear_service_panel',
        makeRecessedPanel(frontSpanW, sidePanelH, L.panelThick, 0.038 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }),
        matBody
    ));
    rearPanel.position.set(0, L.colMidY, -(L.plinthD * 0.5 - L.panelThick * 0.5 - 0.008 * S));
    animGroup.add(rearPanel);

    const rearZ = -(L.plinthD * 0.5 - 0.024 * S);
    const hygroBezelGeo = makeLatheProfile([
        [0, 0], [L.rDial + 0.012 * S, 0], [L.rDial + 0.012 * S, 0.016 * S], [L.rDial, 0.020 * S], [0, 0.020 * S]
    ], 16);
    const hygroBezel = markNamedPart(makeMesh('plinth_rear_hygrometer', hygroBezelGeo, matBrass));
    hygroBezel.rotation.x = -Math.PI * 0.5;
    hygroBezel.position.set(0, L.colMidY + 0.14 * S, rearZ);
    animGroup.add(hygroBezel);
    mountSurfaceDecal('plinth_hygro_decal', hygroBezel, matHygroDecal, [L.rDial * 1.80, L.rDial * 1.80], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });
    hygroBezelGeo.dispose();

    const serviceHatch = makeMesh(
        'plinth_rear_access_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(frontSpanW * 0.58, 0.14 * S, 0.014 * S, 0.005 * S, 1, 2.5)),
        matTrim
    );
    serviceHatch.position.set(0, L.colMidY - 0.06 * S, rearZ - 0.004 * S);
    animGroup.add(serviceHatch);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(
            `plinth_rear_louver_${i + 1}`,
            makeRoundedBox(frontSpanW * 0.52, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4),
            matBrass
        );
        slat.position.set(0, L.colBotY + 0.07 * S + i * 0.028 * S, rearZ - 0.004 * S);
        slat.rotation.x = 0.25;
        animGroup.add(slat);
    }

    // 7. Upper Cornice, Brass Reveal & Display Deck
    const cornice = markNamedPart(makeMesh(
        'plinth_upper_cornice',
        makeRoundedBox(L.plinthW + 0.048 * S, L.corniceH, L.plinthD + 0.048 * S, 0.014 * S, 2, L.smooth, 1.07),
        matTrim
    ));
    cornice.position.set(0, L.colTopY + L.corniceH * 0.5 - 0.006 * S, 0);
    animGroup.add(cornice);

    const brassReveal = makeMesh(
        'plinth_deck_brass_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.072 * S, 0.018 * S, L.plinthD + 0.072 * S, 0.006 * S, 2, 2.4)),
        matBrass
    );
    brassReveal.position.set(0, L.plinthH - L.deckH - 0.004 * S, 0);
    animGroup.add(brassReveal);

    const topDeck = markNamedPart(makeMesh(
        'plinth_top_deck',
        makeRoundedBox(L.plinthW + 0.088 * S, L.deckH, L.plinthD + 0.088 * S, 0.012 * S, 2, L.smooth),
        matBody
    ));
    topDeck.position.set(0, L.plinthH - L.deckH * 0.5, 0);
    animGroup.add(topDeck);

    const velvetBed = markNamedPart(makeMesh(
        'plinth_velvet_bed',
        makeRoundedBox(L.bedW, L.bedThick, L.bedD, 0.005 * S, 1, 2.4),
        matVelvet
    ));
    velvetBed.position.set(0, L.plinthH + L.bedThick * 0.5 - 0.002 * S, 0);
    animGroup.add(velvetBed);

    // 8. Optional Stepped Velvet Artifact Riser
    if (hasVelvetRiser) {
        const riserBaseTrim = makeMesh(
            'riser_brass_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.58, 0.016 * S, L.plinthD * 0.58, 0.005 * S, 1, 2.4)),
            matBrass
        );
        riserBaseTrim.position.set(0, L.plinthH + L.bedThick + 0.004 * S, 0);
        const riserLower = markNamedPart(makeMesh(
            'riser_velvet_tier_1',
            makeRoundedBox(L.plinthW * 0.54, L.riserLowerH, L.plinthD * 0.54, 0.012 * S, 2, 2.2),
            matVelvet
        ));
        riserLower.position.set(0, L.plinthH + L.bedThick + L.riserLowerH * 0.5 - 0.002 * S, 0);
        const riserUpper = markNamedPart(makeMesh(
            'riser_velvet_tier_2',
            makeRoundedBox(L.plinthW * 0.40, L.riserUpperH, L.plinthD * 0.40, 0.012 * S, 2, 2.15),
            matVelvet
        ));
        riserUpper.position.set(0, L.plinthH + L.bedThick + L.riserLowerH + L.riserUpperH * 0.5 - 0.004 * S, 0);
        const captionStand = makeMesh(
            'riser_caption_easel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
            matBrass
        );
        captionStand.position.set(L.bedW * 0.28, L.plinthH + L.bedThick + 0.022 * S, L.bedD * 0.34);
        captionStand.rotation.set(-0.48, -0.22, 0);
        animGroup.add(riserBaseTrim, riserLower, riserUpper, captionStand);
    }

    // 9. Hinged Glass Vitrine Hood OR Open Gallery Stanchion Rail
    let topStackHost = animGroup;
    let topStackPos = [0, L.displaySurfaceY, 0];

    if (hasGlassVitrine) {
        const lidPivot = markNamedPart(mountPivotAtLocal(
            'lid_pivot',
            animGroup,
            [0, L.lidHingeY, L.lidHingeZ],
            {
                role: 'vitrine_lid',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: [-65, 0] },
                defaultOpenRatio: openAmount
            }
        ));
        const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (58 * Math.PI / 180), 0, 0] });

        const hingeGeo = makeLatheProfile([[0, -0.028 * S], [0.012 * S, -0.028 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]], 10);
        for (const sx of [-1, 1]) {
            const hinge = makeMesh(`vitrine_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
            hinge.rotation.z = Math.PI * 0.5;
            hinge.position.set(sx * (L.vitrineW * 0.30), L.lidHingeY, L.lidHingeZ - 0.006 * S);
            animGroup.add(hinge);
        }
        hingeGeo.dispose();

        const halfVW = L.vitrineW * 0.5;
        const mW = L.mullionW;
        const midZ = L.vitrineD * 0.5;

        // Bottom & Top Brass Perimeter Rails
        for (const [tierTag, yPos] of [['bot', mW * 0.5], ['top', L.vitrineH - mW * 0.5]]) {
            const railFront = makeMesh(`vitrine_rail_${tierTag}_f`, bakeConvexEdgeHighlight(makeRoundedBox(L.vitrineW, mW, mW, 0.005 * S, 1, 2.4)), matBrass);
            railFront.position.set(0, yPos, L.vitrineD - mW * 0.5);
            const railBack = makeMesh(`vitrine_rail_${tierTag}_b`, bakeConvexEdgeHighlight(makeRoundedBox(L.vitrineW, mW, mW, 0.005 * S, 1, 2.4)), matBrass);
            railBack.position.set(0, yPos, mW * 0.5);
            const railL = makeMesh(`vitrine_rail_${tierTag}_l`, bakeConvexEdgeHighlight(makeRoundedBox(mW, mW, L.vitrineD - mW * 2 + 0.006 * S, 0.005 * S, 1, 2.4)), matBrass);
            railL.position.set(halfVW - mW * 0.5, yPos, midZ);
            const railR = makeMesh(`vitrine_rail_${tierTag}_r`, bakeConvexEdgeHighlight(makeRoundedBox(mW, mW, L.vitrineD - mW * 2 + 0.006 * S, 0.005 * S, 1, 2.4)), matBrass);
            railR.position.set(-(halfVW - mW * 0.5), yPos, midZ);
            lidOff.add(railFront, railBack, railL, railR);
        }

        // 4 Corner Vertical Mullions + Top Brass Finials
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(mW, L.vitrineH - mW * 1.4, mW, 0.005 * S, 1, 2.4));
        for (const sx of [-1, 1]) {
            for (const [zTag, zPos] of [['b', mW * 0.5], ['f', L.vitrineD - mW * 0.5]]) {
                const mullion = makeMesh(`vitrine_mullion_${sx > 0 ? 'l' : 'r'}_${zTag}`, postGeo, matBrass);
                mullion.position.set(sx * (halfVW - mW * 0.5), L.vitrineH * 0.5, zPos);
                const finial = makeMesh(`vitrine_finial_${sx > 0 ? 'l' : 'r'}_${zTag}`, capStudGeo, matBrass);
                finial.position.set(sx * (halfVW - mW * 0.5), L.vitrineH - 0.002 * S, zPos);
                lidOff.add(mullion, finial);
            }
        }
        postGeo.dispose();

        // 5 Clear Glass Panes (FrontSide, depthWrite: false, zero castShadow)
        const glassThick = 0.008 * S;
        const paneW = L.vitrineW - mW * 1.6;
        const paneD = L.vitrineD - mW * 1.6;
        const paneH = L.vitrineH - mW * 1.6;
        const glassF = markNamedPart(makeMesh('vitrine_glass_front', makeRoundedBox(paneW, paneH, glassThick, 0.002 * S, 1, 2.6), matGlass, false));
        glassF.position.set(0, L.vitrineH * 0.5, L.vitrineD - mW * 0.5);
        const glassB = makeMesh('vitrine_glass_back', makeRoundedBox(paneW, paneH, glassThick, 0.002 * S, 1, 2.6), matGlass, false);
        glassB.position.set(0, L.vitrineH * 0.5, mW * 0.5);
        const glassL = makeMesh('vitrine_glass_left', makeRoundedBox(glassThick, paneH, paneD, 0.002 * S, 1, 2.6), matGlass, false);
        glassL.position.set(halfVW - mW * 0.5, L.vitrineH * 0.5, midZ);
        const glassR = makeMesh('vitrine_glass_right', makeRoundedBox(glassThick, paneH, paneD, 0.002 * S, 1, 2.6), matGlass, false);
        glassR.position.set(-(halfVW - mW * 0.5), L.vitrineH * 0.5, midZ);
        const glassTop = markNamedPart(makeMesh('vitrine_glass_top', makeRoundedBox(paneW, glassThick, paneD, 0.002 * S, 1, 2.6), matGlass, false));
        glassTop.position.set(0, L.vitrineH - mW * 0.5, midZ);
        lidOff.add(glassF, glassB, glassL, glassR, glassTop);

        // Front Security Clasp + Overhead Museum Downlight Bar
        const frontClasp = makeMesh(
            'vitrine_front_clasp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.4)),
            matBrass
        );
        frontClasp.position.set(0, mW * 0.5, L.vitrineD + 0.004 * S);
        const lightHousing = makeMesh(
            'vitrine_light_housing',
            makeRoundedBox(L.vitrineW * 0.62, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.5),
            matTrim
        );
        lightHousing.position.set(0, L.vitrineH - mW - 0.006 * S, L.vitrineD - mW - 0.016 * S);
        const lightLens = markNamedPart(makeMesh(
            'vitrine_light_emitter',
            makeRoundedBox(L.vitrineW * 0.54, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5),
            matGlow,
            false
        ));
        lightLens.position.set(0, L.vitrineH - mW - 0.015 * S, L.vitrineD - mW - 0.016 * S);
        lidOff.add(frontClasp, lightHousing, lightLens);

        topStackHost = lidOff;
        topStackPos = [0, L.vitrineH + 0.006 * S, midZ];

        addCollider({
            name: 'col_vitrine_hood',
            type: 'box',
            parentNode: lidOff,
            center: [0, L.vitrineH * 0.5, midZ],
            halfExtents: [L.vitrineW * 0.5, L.vitrineH * 0.5, L.vitrineD * 0.5],
            layer: 'prop'
        });
    } else {
        // Open Pedestal Brass Perimeter Gallery Stanchions + Velvet Swag Cords
        const postH = 0.135 * S;
        const px = L.bedW * 0.48;
        const pz = L.bedD * 0.48;
        const stanchionGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.022 * S, 0.014 * S], [L.rPost, 0.022 * S],
            [L.rPost * 0.85, postH - 0.026 * S], [0.018 * S, postH - 0.014 * S], [0.016 * S, postH], [0, postH + 0.004 * S]
        ], 10);
        const corners = [
            [-px, -pz, 'rb'],
            [px, -pz, 'lb'],
            [px, pz, 'lf'],
            [-px, pz, 'rf']
        ];
        for (const [cx, cz, tag] of corners) {
            const post = markNamedPart(makeMesh(`gallery_post_${tag}`, stanchionGeo, matBrass));
            post.position.set(cx, L.plinthH + 0.002 * S, cz);
            animGroup.add(post);
        }
        stanchionGeo.dispose();

        const cordY = L.plinthH + postH - 0.024 * S;
        for (let i = 0; i < 4; i++) {
            const a = corners[i];
            const b = corners[(i + 1) % 4];
            const sag = 0.028 * S;
            const cord = makeMesh(
                `gallery_cord_${i + 1}`,
                makeTaperedTube(
                    [
                        [a[0], cordY, a[1]],
                        [(a[0] * 0.7 + b[0] * 0.3), cordY - sag * 0.72, (a[1] * 0.7 + b[1] * 0.3)],
                        [(a[0] + b[0]) * 0.5, cordY - sag, (a[1] + b[1]) * 0.5],
                        [(a[0] * 0.3 + b[0] * 0.7), cordY - sag * 0.72, (a[1] * 0.3 + b[1] * 0.7)],
                        [b[0], cordY, b[1]]
                    ],
                    0.0075 * S,
                    10,
                    6
                ),
                matVelvet
            );
            animGroup.add(cord);
        }

        const uplightBezel = makeMesh(
            'deck_uplight_bezel',
            makeRoundedBox(L.bedW * 0.56, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5),
            matBrass
        );
        uplightBezel.position.set(0, L.plinthH + L.bedThick + 0.004 * S, L.bedD * 0.42);
        const uplightLens = markNamedPart(makeMesh(
            'deck_uplight_emitter',
            makeRoundedBox(L.bedW * 0.48, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5),
            matGlow,
            false
        ));
        uplightLens.position.set(0, L.plinthH + L.bedThick + 0.010 * S, L.bedD * 0.42);
        animGroup.add(uplightBezel, uplightLens);
    }

    capStudGeo.dispose();
    rivetGeo.dispose();

    // 10. Sockets & Primary Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.displaySurfaceY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', topStackHost, topStackPos, [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.46], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addCollider({
        name: 'col_plinth_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [(L.plinthW + 0.10 * S) * 0.5, L.plinthH * 0.5, (L.plinthD + 0.10 * S) * 0.5],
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