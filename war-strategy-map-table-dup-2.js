// Asset: war_strategy_map_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted oak command map table with recessed 512px parchment battle map, sliding scroll drawer, brass lantern & tactical tokens.
// Ergonomic standing command height (0.82m), prismatic_slide drawer, full 4-view detail & night mode lantern illumination.

export const meta = {
    id: 'war_strategy_map_table',
    name: 'War Strategy Map Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'tactical_display'],
    sceneTags: ['war_table', 'strategy', 'map', 'table', 'medieval', 'furniture', 'command', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_citadel', 'gilded_empire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.75, min: 1.45, max: 2.05, step: 0.10 },
        hasTacticalPieces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Oak War Table',
            values: { colorway: 'royal_oak', accentColor: '', widthSpan: 1.75, hasTacticalPieces: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Table',
            values: { colorway: 'iron_citadel', accentColor: '', widthSpan: 1.45, hasTacticalPieces: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Imperial Command',
            values: { colorway: 'gilded_empire', accentColor: '', widthSpan: 2.05, hasTacticalPieces: true, openAmount: 0.85, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Midnight Siege Council',
            values: { colorway: 'royal_oak', accentColor: '#FF9E2C', widthSpan: 1.85, hasTacticalPieces: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cleared Map Survey',
            values: { colorway: 'gilded_empire', accentColor: '#00E5FF', widthSpan: 1.65, hasTacticalPieces: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['war_room_highback_chair', 'brass_cartographer_globe', 'medieval_scroll_cabinet', 'iron_banner_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeSmoothBlob, makeFaceted, makeCurvedPatch, makeDiamondBlade,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_citadel', 'gilded_empire'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.45, 2.05, 1.75);
    const hasTacticalPieces = options.hasTacticalPieces !== undefined ? Boolean(options.hasTacticalPieces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTacticalPieces, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const edgeSmooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const PALETTES = {
        royal_oak: {
            wood: '#855630', darkWood: '#5A381E', brass: '#D4A24C', iron: '#3A414A',
            parchment: '#E6D4AE', red: '#C93B4B', blue: '#2F6FD6', stone: '#7C8490', glow: '#FF9E2C'
        },
        iron_citadel: {
            wood: '#5E4B3C', darkWood: '#3C3028', brass: '#B8C4D0', iron: '#2C313A',
            parchment: '#DDD0B4', red: '#B8343E', blue: '#3A6B9F', stone: '#6E7580', glow: '#FF8A3D'
        },
        gilded_empire: {
            wood: '#7A3E2A', darkWood: '#4E261A', brass: '#E2B659', iron: '#36323A',
            parchment: '#EFE0BE', red: '#D13B47', blue: '#2B5EC2', stone: '#8B8F96', glow: '#FFD066'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.82 * S,
        tableD: 1.08 * S,
        rimH: 0.082 * S,
        rimBorder: 0.095 * S,
        recessDepth: 0.032 * S,
        apronH: 0.148 * S,
        legH: 0.742 * S,
        legInsetX: 0.145 * S,
        legInsetZ: 0.145 * S,
        stretcherY: 0.185 * S,
        drawerW: Math.min(0.62 * S, widthSpan * S * 0.42),
        drawerH: 0.118 * S,
        drawerD: 0.54 * S,
        drawerStroke: 0.34 * S,
        mapW: widthSpan * S - 0.215 * S,
        mapD: 1.08 * S - 0.215 * S,
        mapSlabH: 0.014 * S,
        mapTopY: 0.82 * S - 0.032 * S + 0.014 * S,
        apronY: 0.82 * S - 0.082 * S - 0.148 * S * 0.5 + 0.008 * S
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_table_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.03, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_table_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
    });
    const matParchment = makeMat('mat_map_parchment', 'primary_surface', {
        color: pal.parchment, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
    });
    const matRed = makeMat('mat_faction_red', 'cloth_accent', {
        color: pal.red, roughness: 0.50, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matBlue = makeMat('mat_faction_blue', 'cloth_accent', {
        color: pal.blue, roughness: 0.48, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matStone = makeMat('mat_mini_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matWax = makeMat('mat_candle_wax', 'organic_skin', {
        color: '#F5EBD4', roughness: 0.46, metalness: 0.02
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matMapDecal = makeCanvasDecal('mat_tactical_map_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E8D5AE';
        ctx.fillRect(0, 0, w, h);

        // Aged parchment edge vignette
        const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.25, w * 0.5, h * 0.5, w * 0.65);
        vig.addColorStop(0, 'rgba(255,248,230,0.0)');
        vig.addColorStop(1, 'rgba(120,82,42,0.38)');
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, w, h);

        // Cartography border frame
        ctx.strokeStyle = '#5B3E22';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        // Subtle tactical grid
        ctx.strokeStyle = 'rgba(91,62,34,0.20)';
        ctx.lineWidth = 1.5;
        for (let i = 1; i < 8; i++) {
            const gx = 24 + ((w - 48) * i) / 8;
            const gy = 24 + ((h - 48) * i) / 8;
            ctx.beginPath(); ctx.moveTo(gx, 24); ctx.lineTo(gx, h - 24); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(24, gy); ctx.lineTo(w - 24, gy); ctx.stroke();
        }

        // Coastal bay water tint (bottom-right)
        ctx.fillStyle = 'rgba(92,138,162,0.34)';
        ctx.beginPath();
        ctx.moveTo(w * 0.64, h - 26);
        ctx.quadraticCurveTo(w * 0.74, h * 0.72, w - 26, h * 0.62);
        ctx.lineTo(w - 26, h - 26);
        ctx.closePath();
        ctx.fill();

        // Winding river across theater
        ctx.strokeStyle = '#4B7D96';
        ctx.lineWidth = 12;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.18);
        ctx.bezierCurveTo(w * 0.36, h * 0.30, w * 0.42, h * 0.62, w * 0.72, h * 0.78);
        ctx.stroke();
        ctx.strokeStyle = '#7FB0C7';
        ctx.lineWidth = 5;
        ctx.stroke();

        // Topographic contour rings
        ctx.strokeStyle = 'rgba(105,74,42,0.45)';
        ctx.lineWidth = 2;
        for (const [cx, cy, r0] of [[w * 0.28, h * 0.34, 42], [w * 0.68, h * 0.30, 52], [w * 0.36, h * 0.70, 36]]) {
            for (let k = 0; k < 3; k++) {
                ctx.beginPath();
                ctx.ellipse(cx, cy, r0 - k * 10, (r0 - k * 10) * 0.72, 0.25, 0, Math.PI * 2);
                ctx.stroke();
            }
        }

        // Red flank advance arrow
        ctx.strokeStyle = '#B82E3B';
        ctx.lineWidth = 7;
        ctx.setLineDash([14, 8]);
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.66);
        ctx.quadraticCurveTo(w * 0.38, h * 0.56, w * 0.50, h * 0.48);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#B82E3B';
        ctx.beginPath();
        ctx.moveTo(w * 0.53, h * 0.46);
        ctx.lineTo(w * 0.46, h * 0.44);
        ctx.lineTo(w * 0.48, h * 0.52);
        ctx.closePath();
        ctx.fill();

        // Blue counter-thrust arrow
        ctx.strokeStyle = '#2657A8';
        ctx.lineWidth = 7;
        ctx.setLineDash([14, 8]);
        ctx.beginPath();
        ctx.moveTo(w * 0.80, h * 0.32);
        ctx.quadraticCurveTo(w * 0.68, h * 0.44, w * 0.58, h * 0.44);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#2657A8';
        ctx.beginPath();
        ctx.moveTo(w * 0.55, h * 0.44);
        ctx.lineTo(w * 0.61, h * 0.40);
        ctx.lineTo(w * 0.61, h * 0.48);
        ctx.closePath();
        ctx.fill();

        // Ornate compass rose (bottom-left)
        const crx = w * 0.16, cry = h * 0.80, cr = 34;
        ctx.strokeStyle = '#4B321B';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(crx, cry, cr, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#5B3E22';
        for (let a = 0; a < 4; a++) {
            const ang = (a * Math.PI) / 2;
            ctx.beginPath();
            ctx.moveTo(crx + Math.cos(ang) * cr, cry + Math.sin(ang) * cr);
            ctx.lineTo(crx + Math.cos(ang + 0.35) * 9, cry + Math.sin(ang + 0.35) * 9);
            ctx.lineTo(crx + Math.cos(ang - 0.35) * 9, cry + Math.sin(ang - 0.35) * 9);
            ctx.closePath();
            ctx.fill();
        }

        // Title cartouche
        ctx.fillStyle = 'rgba(232,213,174,0.92)';
        ctx.fillRect(w * 0.30, 32, w * 0.40, 32);
        ctx.strokeStyle = '#5B3E22';
        ctx.lineWidth = 2;
        ctx.strokeRect(w * 0.30, 32, w * 0.40, 32);
        ctx.fillStyle = '#3E2814';
        ctx.font = 'bold 18px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('THEATER OF OPERATIONS', w * 0.5, 49, w * 0.36);
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_dark_wood) matByName.mat_table_dark_wood.color.set(p.darkWood);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
        if (matByName.mat_map_parchment) matByName.mat_map_parchment.color.set(p.parchment);
        if (matByName.mat_faction_red) matByName.mat_faction_red.color.set(p.red);
        if (matByName.mat_faction_blue) matByName.mat_faction_blue.color.set(p.blue);
        if (matByName.mat_mini_stone) matByName.mat_mini_stone.color.set(p.stone);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.30);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // 1. Primary Recessed Tabletop Basin + Corner Brass Brackets
    const tabletop = markNamedPart(makeMesh(
        'war_table_top_frame',
        makeRecessedPanel(L.tableW, L.rimH, L.tableD, L.rimBorder, L.recessDepth, 0.012 * S, { upAxis: '+y' }),
        matWood
    ));
    tabletop.position.set(0, L.tableH - L.rimH * 0.5, 0);
    animGroup.add(tabletop);

    const underMolding = makeMesh(
        'war_table_under_molding',
        makeRoundedBox(L.tableW - 0.05 * S, 0.026 * S, L.tableD - 0.05 * S, 0.008 * S, 2, edgeSmooth),
        matDarkWood
    );
    underMolding.position.set(0, L.tableH - L.rimH - 0.006 * S, 0);
    animGroup.add(underMolding);

    const mapSlab = markNamedPart(makeMesh(
        'war_map_parchment_slab',
        makeRoundedBox(L.mapW, L.mapSlabH, L.mapD, 0.004 * S, 1, 2.5),
        matParchment
    ));
    mapSlab.position.set(0, L.mapTopY - L.mapSlabH * 0.5, 0);
    animGroup.add(mapSlab);

    mountSurfaceDecal('war_map_parchment_decal', mapSlab, matMapDecal, [L.mapW * 0.96, L.mapD * 0.96], {
        face: '+y', surfaceOffset: 0.0045 * S
    });

    // Chunky brass corner brackets + rivets on all 4 tabletop corners
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.rimH + 0.012 * S, 0.115 * S, 0.010 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.tableW * 0.5 - 0.048 * S);
            const bz = sz * (L.tableD * 0.5 - 0.048 * S);
            const brk = makeMesh(`table_corner_bracket_${tag}`, bracketGeo, matBrass);
            brk.position.set(bx, L.tableH - L.rimH * 0.5, bz);
            animGroup.add(brk);
            const riv = makeMesh(`table_corner_rivet_${tag}`, rivetGeo, matIron);
            riv.position.set(bx - sx * 0.018 * S, L.tableH + 0.008 * S, bz - sz * 0.018 * S);
            animGroup.add(riv);
        }
    }
    bracketGeo.dispose();

    // 2. Carved Aprons (Front split around drawer bay, Back wainscoting + scroll rack, Sides)
    const sideFrontW = (L.tableW - 0.24 * S - L.drawerW - 0.04 * S) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        if (sideFrontW > 0.08 * S) {
            const fPanel = makeMesh(
                `table_apron_front_${tag}`,
                makeRecessedPanel(sideFrontW, L.apronH, 0.042 * S, 0.022 * S, 0.014 * S, 0.005 * S),
                matWood
            );
            fPanel.position.set(sgn * (L.drawerW * 0.5 + 0.02 * S + sideFrontW * 0.5), L.apronY, L.tableD * 0.5 - 0.11 * S);
            animGroup.add(fPanel);
        }
        const sPanel = makeMesh(
            `table_apron_side_${tag}`,
            makeRecessedPanel(0.042 * S, L.apronH, L.tableD - 0.28 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        );
        sPanel.position.set(sgn * (L.tableW * 0.5 - 0.11 * S), L.apronY, 0);
        animGroup.add(sPanel);

        // Side brass ring pull
        const ringPull = makeMesh(`table_side_ring_${tag}`, new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 12), matBrass);
        ringPull.rotation.y = Math.PI * 0.5;
        ringPull.position.set(sgn * (L.tableW * 0.5 - 0.082 * S), L.apronY, 0);
        animGroup.add(ringPull);
    }

    // Rear apron wainscoting + rear scroll trough for rich back_34 view
    const backApron = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(L.tableW - 0.26 * S, L.apronH, 0.044 * S, 0.026 * S, 0.016 * S, 0.006 * S),
        matWood
    ));
    backApron.rotation.y = Math.PI;
    backApron.position.set(0, L.apronY, -L.tableD * 0.5 + 0.11 * S);
    animGroup.add(backApron);

    const rearRack = markNamedPart(makeMesh(
        'table_rear_scroll_rack',
        makeRecessedPanel(L.tableW * 0.52, 0.072 * S, 0.095 * S, 0.014 * S, 0.056 * S, 0.005 * S, { upAxis: '+y' }),
        matDarkWood
    ));
    rearRack.position.set(0, L.apronY - 0.036 * S, -L.tableD * 0.5 + 0.068 * S);
    animGroup.add(rearRack);

    const rearScrollGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, L.tableW * 0.44], [0, L.tableW * 0.44]], 10);
    const rearScroll = makeMesh('table_rear_stored_scroll', rearScrollGeo, matParchment);
    rearScroll.rotation.z = Math.PI * 0.5;
    rearScroll.position.set(L.tableW * 0.22, L.apronY - 0.014 * S, -L.tableD * 0.5 + 0.068 * S);
    const rearBand = makeMesh('table_rear_scroll_band', new THREE.TorusGeometry(0.025 * S, 0.005 * S, 6, 12), matRed);
    rearBand.rotation.y = Math.PI * 0.5;
    rearBand.position.set(0, L.apronY - 0.014 * S, -L.tableD * 0.5 + 0.068 * S);
    animGroup.add(rearScroll, rearBand);
    rearScrollGeo.dispose();

    // 3. Heavy Turned Baluster Legs, Plinth Feet, Brass Collars & Continuous H-Stretcher
    const legGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.05 * S], [0.040 * S, 0.08 * S],
        [0.034 * S, 0.22 * S], [0.052 * S, 0.36 * S], [0.044 * S, 0.50 * S],
        [0.036 * S, 0.58 * S], [0.056 * S, 0.64 * S], [0.056 * S, L.legH], [0, L.legH]
    ], 12);
    const sabotGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.055 * S], [0.045 * S, 0.075 * S], [0, 0.075 * S]], 12);
    const legX = L.tableW * 0.5 - L.legInsetX;
    const legZ = L.tableD * 0.5 - L.legInsetZ;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legX;
            const lz = sz * legZ;
            const leg = markNamedPart(makeMesh(`war_table_leg_${tag}`, legGeo, matDarkWood));
            leg.position.set(lx, 0, lz);
            const sabot = makeMesh(`war_table_sabot_${tag}`, sabotGeo, matBrass);
            sabot.position.set(lx, 0, lz);
            animGroup.add(leg, sabot);
        }
        // Side lower stretcher between front and rear legs
        makeStrutBetween(
            `war_table_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, L.stretcherY, -legZ],
            [sx * legX, L.stretcherY, legZ],
            0.028 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S }
        );
    }
    legGeo.dispose();
    sabotGeo.dispose();

    // Central longitudinal stretcher + under-shelf plank for extra map tubes
    const centerBeam = markNamedPart(makeMesh(
        'war_table_center_stretcher',
        makeRoundedBox(L.tableW - L.legInsetX * 2 + 0.04 * S, 0.054 * S, 0.095 * S, 0.010 * S, 2, edgeSmooth),
        matDarkWood
    ));
    centerBeam.position.set(0, L.stretcherY, 0);
    const lowerShelf = makeMesh(
        'war_table_lower_shelf',
        makeRoundedBox(L.tableW * 0.56, 0.024 * S, 0.32 * S, 0.008 * S, 2, edgeSmooth),
        matWood
    );
    lowerShelf.position.set(0, L.stretcherY + 0.036 * S, 0);
    animGroup.add(centerBeam, lowerShelf);

    // Extra rolled map tubes resting on the lower shelf
    const shelfTubeGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.030 * S, 0.42 * S], [0, 0.42 * S]], 10);
    for (const [idx, ox, oz, rotY] of [[1, -0.14 * S, -0.04 * S, 0.06], [2, -0.12 * S, 0.05 * S, -0.04]]) {
        const tube = makeMesh(`lower_shelf_scroll_${idx}`, shelfTubeGeo, matParchment);
        tube.rotation.set(0, rotY, Math.PI * 0.5);
        tube.position.set(ox + 0.21 * S, L.stretcherY + 0.074 * S, oz);
        animGroup.add(tube);
    }
    shelfTubeGeo.dispose();

    // 4. Articulated Front Scroll & Dispatch Drawer (prismatic_slide via makeOffsetGroup)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_scroll_pivot', animGroup, [0, L.apronY, L.tableD * 0.5 - 0.095 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'war_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'war_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.014 * S, 0.028 * S, 0.008 * S, 2, edgeSmooth)),
        matDarkWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);

    const drawerPlate = makeMesh(
        'war_drawer_escutcheon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    drawerPlate.position.set(0, 0, 0.026 * S);

    const drawerPull = makeMesh(
        'war_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, -0.004 * S, 0.040 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPlate, drawerPull);

    // Interior drawer contents (dispatches + brass spyglass)
    const innerScrollGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, L.drawerW * 0.74], [0, L.drawerW * 0.74]], 10);
    const innerScroll = makeMesh('drawer_dispatch_scroll', innerScrollGeo, matParchment);
    innerScroll.rotation.z = Math.PI * 0.5;
    innerScroll.position.set(L.drawerW * 0.37, -0.014 * S, -0.14 * S);
    const waxSeal = makeMesh('drawer_wax_seal', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.008 * S, 10), matRed);
    waxSeal.position.set(0, 0.008 * S, -0.14 * S);
    const spyglassGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.09 * S], [0.019 * S, 0.09 * S], [0.019 * S, 0.19 * S],
        [0.024 * S, 0.19 * S], [0.024 * S, 0.28 * S], [0, 0.28 * S]
    ], 10);
    const spyglass = makeMesh('drawer_brass_spyglass', spyglassGeo, matBrass);
    spyglass.rotation.set(0, 0.12, Math.PI * 0.5);
    spyglass.position.set(0.14 * S, -0.012 * S, -0.26 * S);
    drawerOff.add(innerScroll, waxSeal, spyglass);
    innerScrollGeo.dispose();
    spyglassGeo.dispose();

    // 5. Corner Brass Command Lantern (Back-Right) + Wax Candles (Back-Left) for Hero Asymmetry & Night Mode
    const lanX = -L.tableW * 0.42;
    const lanZ = -L.tableD * 0.36;
    const lanBaseY = L.tableH;
    const lanBaseGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.068 * S, 0.022 * S], [0.052 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const lanBase = markNamedPart(makeMesh('command_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(lanX, lanBaseY - 0.004 * S, lanZ);

    const lanGlassGeo = makeLatheProfile([
        [0.044 * S, 0.032 * S], [0.052 * S, 0.105 * S], [0.046 * S, 0.178 * S]
    ], 12);
    const lanGlass = makeMesh('command_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanBaseY, lanZ);

    const lanFlameGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0.018 * S], [0.012 * S, 0.045 * S], [0, 0.068 * S]
    ], 10);
    const lanFlame = makeMesh('command_lantern_flame', lanFlameGeo, matGlow, false);
    lanFlame.position.set(lanX, lanBaseY + 0.052 * S, lanZ);

    const lanCapGeo = makeLatheProfile([
        [0, 0.175 * S], [0.066 * S, 0.175 * S], [0.052 * S, 0.215 * S], [0.024 * S, 0.242 * S], [0, 0.252 * S]
    ], 12);
    const lanCap = makeMesh('command_lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(lanX, lanBaseY, lanZ);

    const lanRing = makeMesh('command_lantern_ring', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12), matBrass);
    lanRing.position.set(lanX, lanBaseY + 0.268 * S, lanZ);
    animGroup.add(lanBase, lanGlass, lanFlame, lanCap, lanRing);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const px = lanX + Math.cos(ang) * 0.054 * S;
        const pz = lanZ + Math.sin(ang) * 0.054 * S;
        makeStrutBetween(`command_lantern_strut_${i + 1}`, [px, lanBaseY + 0.025 * S, pz], [px, lanBaseY + 0.185 * S, pz], 0.005 * S, matIron, { parent: animGroup });
    }
    lanBaseGeo.dispose();
    lanGlassGeo.dispose();
    lanCapGeo.dispose();

    // Wax candle pair on brass saucer at rear-left corner
    const canX = L.tableW * 0.41;
    const canZ = -L.tableD * 0.36;
    const saucerGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.070 * S, 0.014 * S], [0.058 * S, 0.016 * S], [0, 0.010 * S]], 12);
    const saucer = makeMesh('candle_brass_saucer', saucerGeo, matBrass);
    saucer.position.set(canX, L.tableH - 0.003 * S, canZ);
    animGroup.add(saucer);
    saucerGeo.dispose();

    for (const [idx, ox, oz, ch] of [[1, -0.018 * S, -0.010 * S, 0.095 * S], [2, 0.020 * S, 0.014 * S, 0.062 * S]]) {
        const cGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.017 * S, ch], [0, ch]], 10);
        const candle = makeMesh(`table_wax_candle_${idx}`, cGeo, matWax);
        candle.position.set(canX + ox, L.tableH + 0.008 * S, canZ + oz);
        const wick = makeMesh(`table_candle_flame_${idx}`, lanFlameGeo, matGlow, false);
        wick.scale.setScalar(0.55);
        wick.position.set(canX + ox, L.tableH + 0.008 * S + ch, canZ + oz);
        animGroup.add(candle, wick);
        cGeo.dispose();
    }
    lanFlameGeo.dispose();

    // Front-left corner rolled campaign scroll & wax seal stamp (asymmetric balance)
    const cornerScrollGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.28 * S], [0, 0.28 * S]], 10);
    const cornerScroll = makeMesh('tabletop_corner_scroll', cornerScrollGeo, matParchment);
    cornerScroll.rotation.set(0, 0.42, Math.PI * 0.5);
    cornerScroll.position.set(L.tableW * 0.34, L.tableH + 0.022 * S, L.tableD * 0.36);
    animGroup.add(cornerScroll);
    cornerScrollGeo.dispose();

    // 6. Structure Knob: Tactical War Pieces, Miniature Citadel, Flags, Dividers & Map-Pinning Dagger
    if (hasTacticalPieces) {
        const mapY = L.mapTopY;

        // Miniature stone citadel keep on map center-rear
        const keepX = 0.06 * S, keepZ = -0.06 * S;
        const keepBody = markNamedPart(makeMesh(
            'mini_citadel_keep',
            bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.088 * S, 0.095 * S, 0.008 * S, 1, 2.5)),
            matStone
        ));
        keepBody.position.set(keepX, mapY + 0.040 * S, keepZ);
        keepBody.rotation.y = 0.14;
        animGroup.add(keepBody);

        const turretGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.020 * S, 0.085 * S], [0.026 * S, 0.095 * S], [0.026 * S, 0.112 * S], [0, 0.112 * S]
        ], 8);
        const roofGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0, 0.044 * S]], 8);
        for (const [idx, tx, tz] of [[1, -0.046 * S, -0.036 * S], [2, 0.046 * S, 0.036 * S]]) {
            const tur = makeMesh(`mini_citadel_turret_${idx}`, turretGeo, matStone);
            tur.position.set(keepX + tx, mapY - 0.004 * S, keepZ + tz);
            const roof = makeMesh(`mini_citadel_roof_${idx}`, roofGeo, matBlue);
            roof.position.set(keepX + tx, mapY + 0.106 * S, keepZ + tz);
            animGroup.add(tur, roof);
        }
        turretGeo.dispose();
        roofGeo.dispose();

        // Low-poly sculpted mountain ridge markers
        for (const [idx, mx, mz, sc] of [[1, -0.34 * S, -0.14 * S, 1.0], [2, 0.28 * S, -0.18 * S, 0.85]]) {
            const mGeo = makeFaceted(makeSmoothBlob(0.055 * S * sc, { wSeg: 7, hSeg: 5, amp: 0.22, scaleX: 1.35, scaleY: 0.95, scaleZ: 0.9, seed: 31 + idx * 7 }));
            const mtn = makeMesh(`mini_mountain_ridge_${idx}`, mGeo, matStone);
            mtn.position.set(mx, mapY + 0.022 * S * sc, mz);
            animGroup.add(mtn);
        }

        // Turned wooden/painted army pawn tokens (3 Red vs 3 Blue)
        const pawnGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.022 * S, 0.012 * S], [0.012 * S, 0.024 * S],
            [0.010 * S, 0.052 * S], [0.018 * S, 0.068 * S], [0.015 * S, 0.082 * S], [0, 0.088 * S]
        ], 10);

        const redCoords = [[-0.42 * S, 0.16 * S], [-0.26 * S, 0.10 * S], [-0.14 * S, 0.20 * S]];
        const blueCoords = [[0.34 * S, -0.02 * S], [0.22 * S, 0.08 * S], [0.42 * S, 0.14 * S]];

        redCoords.forEach(([px, pz], idx) => {
            const pawn = makeMesh(`tactical_pawn_red_${idx + 1}`, pawnGeo, matRed);
            pawn.position.set(px, mapY - 0.002 * S, pz);
            pawn.rotation.y = (rand() - 0.5) * 0.25;
            animGroup.add(pawn);
        });
        blueCoords.forEach(([px, pz], idx) => {
            const pawn = makeMesh(`tactical_pawn_blue_${idx + 1}`, pawnGeo, matBlue);
            pawn.position.set(px, mapY - 0.002 * S, pz);
            pawn.rotation.y = (rand() - 0.5) * 0.25;
            animGroup.add(pawn);
        });
        pawnGeo.dispose();

        // Tactical pin flags marking objectives
        const flagClothGeo = makeCurvedPatch(0.052 * S, 0.032 * S, 0.004 * S, 0.012 * S, 0.004 * S, { segX: 5, segY: 3 });
        const flagDefs = [
            { id: '1', x: -0.30 * S, z: 0.02 * S, mat: matRed, yaw: 0.35 },
            { id: '2', x: 0.18 * S, z: -0.04 * S, mat: matBlue, yaw: -0.45 },
            { id: '3', x: 0.02 * S, z: 0.18 * S, mat: matBrass, yaw: 0.15 }
        ];
        for (const f of flagDefs) {
            makeStrutBetween(`tactical_flag_pin_${f.id}`, [f.x, mapY - 0.006 * S, f.z], [f.x, mapY + 0.135 * S, f.z], 0.0035 * S, matBrass, { parent: animGroup });
            const pen = makeMesh(`tactical_flag_pennant_${f.id}`, flagClothGeo, f.mat);
            pen.position.set(f.x + Math.cos(f.yaw) * 0.026 * S, mapY + 0.115 * S, f.z - Math.sin(f.yaw) * 0.026 * S);
            pen.rotation.y = f.yaw;
            animGroup.add(pen);
        }
        flagClothGeo.dispose();

        // Brass navigator dividers resting on the map
        const divX = -0.04 * S, divZ = 0.27 * S;
        const divHinge = makeMesh('map_dividers_hinge', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.012 * S, 8), matBrass);
        divHinge.position.set(divX, mapY + 0.008 * S, divZ);
        animGroup.add(divHinge);
        makeStrutBetween('map_dividers_leg_l', [divX, mapY + 0.008 * S, divZ], [divX - 0.14 * S, mapY + 0.005 * S, divZ + 0.05 * S], [0.005 * S, 0.002 * S], matBrass, { parent: animGroup });
        makeStrutBetween('map_dividers_leg_r', [divX, mapY + 0.008 * S, divZ], [divX - 0.11 * S, mapY + 0.005 * S, divZ - 0.07 * S], [0.005 * S, 0.002 * S], matBrass, { parent: animGroup });

        // Commander's dagger stabbed into the front-right parchment corner
        const dagGroup = new THREE.Group();
        dagGroup.name = 'map_pinning_dagger_group';
        dagGroup.position.set(-L.mapW * 0.36, mapY - 0.006 * S, L.mapD * 0.30);
        dagGroup.rotation.set(-0.18, 0.35, 0.16);
        const dagBlade = makeMesh('dagger_blade', makeDiamondBlade(0.11 * S, 0.022 * S, 0.016 * S, 0.006 * S, 0.35), matIron);
        dagBlade.rotation.x = Math.PI;
        dagBlade.position.set(0, 0.095 * S, 0);
        const dagGuard = makeMesh('dagger_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.014 * S, 0.020 * S, 0.005 * S, 1, 2.5)), matBrass);
        dagGuard.position.set(0, 0.098 * S, 0);
        const dagGripGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.014 * S, 0.045 * S], [0.011 * S, 0.088 * S], [0.018 * S, 0.102 * S], [0, 0.110 * S]], 10);
        const dagGrip = makeMesh('dagger_grip', dagGripGeo, matDarkWood);
        dagGrip.position.set(0, 0.104 * S, 0);
        dagGroup.add(dagBlade, dagGuard, dagGrip);
        animGroup.add(dagGroup);
        dagGripGeo.dispose();
    }

    rivetGeo.dispose();

    // 7. Standard Hardware Sockets & Analytical Physics Collider
    addSocket('tabletop_center', animGroup, [0, L.mapTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_1', animGroup, [L.tableW * 0.36, L.tableH, L.tableD * 0.30], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_war_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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