// Asset: war_strategy_map_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic Furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Sculpted war-room command table with recessed 512px tactical map, sliding scroll drawer, brass compass, faction tokens, and gimbal lantern.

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
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'tactical_planning'],
    sceneTags: ['table', 'war_room', 'strategy', 'map', 'furniture', 'medieval', 'tactical', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_command', 'imperial_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 1.95, step: 0.15 },
        tacticalSetup: { type: 'select', group: 'structure', default: 'campaign', options: ['minimal', 'campaign', 'war_council'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Campaign Table', values: { colorway: 'royal_oak', accentColor: '', widthSpan: 1.65, tacticalSetup: 'campaign', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Outpost Map', values: { colorway: 'iron_command', accentColor: '', widthSpan: 1.35, tacticalSetup: 'minimal', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand War Council', values: { colorway: 'imperial_jade', accentColor: '', widthSpan: 1.95, tacticalSetup: 'war_council', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Siege Plan', values: { colorway: 'royal_oak', accentColor: '#FF9E2C', widthSpan: 1.65, tacticalSetup: 'war_council', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron Command Desk', values: { colorway: 'iron_command', accentColor: '#00E5FF', widthSpan: 1.80, tacticalSetup: 'minimal', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['war_room_banner_stand', 'commander_armchair', 'scroll_cabinet_rack', 'tactical_candle_candelabra'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_command', 'imperial_jade'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.35, 1.95, 1.65);
    const tacticalSetup = pick(options.tacticalSetup, ['minimal', 'campaign', 'war_council'], 'campaign');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, tacticalSetup, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: {
            wood: '#8A5B34', woodDark: '#5D3A1F', brass: '#D4A24C', iron: '#3A414A',
            parchment: '#EAD8B1', leather: '#5A3622', factionA: '#C93B4B', factionB: '#2F6FD6',
            stone: '#7A828E', glow: '#FF9E2C'
        },
        iron_command: {
            wood: '#5A4638', woodDark: '#362A23', brass: '#B8C4D0', iron: '#2A3038',
            parchment: '#DFD2B8', leather: '#3F2D24', factionA: '#D14836', factionB: '#3B8C5A',
            stone: '#656D78', glow: '#FF9E2C'
        },
        imperial_jade: {
            wood: '#4B3226', woodDark: '#2E1E17', brass: '#E2B659', iron: '#2F3A36',
            parchment: '#F0E2C4', leather: '#2E5E4E', factionA: '#C93B4B', factionB: '#2C8C68',
            stone: '#848C88', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCampaignProps = tacticalSetup !== 'minimal';
    const hasCouncilExtras = tacticalSetup === 'war_council';

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.78 * S,
        tableD: 1.02 * S,
        topThick: 0.068 * S,
        railBorder: 0.075 * S,
        basinDepth: 0.022 * S,
        mapBoardH: 0.014 * S,
        mapW: (widthSpan - 0.17) * S,
        mapD: 0.85 * S,
        mapSurfaceY: (0.78 - 0.022 + 0.014) * S,
        apronH: 0.145 * S,
        apronY: (0.78 - 0.068 - 0.145 * 0.5 + 0.008) * S,
        legH: (0.78 - 0.068 + 0.014) * S,
        legInsetX: (widthSpan * 0.5 - 0.105) * S,
        legInsetZ: (0.51 - 0.105) * S,
        stretcherY: 0.19 * S,
        drawerW: Math.min(0.56, widthSpan * 0.36) * S,
        drawerH: 0.112 * S,
        drawerD: 0.58 * S,
        drawerStroke: 0.34 * S,
        rCompass: 0.072 * S,
        rScroll: 0.026 * S,
        rLantern: 0.058 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_table_wood_dark', 'primary_surface', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_table_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85
    });
    const matParchment = makeMat('mat_table_parchment', 'secondary_trim', {
        color: pal.parchment, roughness: 0.84, metalness: 0.01, microKind: 'cloth'
    });
    const matLeather = makeMat('mat_table_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matFactionA = makeMat('mat_faction_a', 'cloth_accent', {
        color: pal.factionA, roughness: 0.44, metalness: 0.04
    });
    const matFactionB = makeMat('mat_faction_b', 'secondary_trim', {
        color: pal.factionB, roughness: 0.44, metalness: 0.04
    });
    const matStone = makeMat('mat_map_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DCEFF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_war_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalMapMat = makeCanvasDecal('decal_tactical_map', (ctx, w, h) => {
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.08, w * 0.5, h * 0.5, w * 0.65);
        grad.addColorStop(0, '#F3E5C3');
        grad.addColorStop(0.75, '#E4CFA1');
        grad.addColorStop(1, '#C9AF7B');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(110, 78, 45, 0.25)';
        ctx.lineWidth = 1.5;
        for (let i = 1; i < 8; i++) {
            const gx = (w / 8) * i;
            ctx.beginPath(); ctx.moveTo(gx, 18); ctx.lineTo(gx, h - 18); ctx.stroke();
        }
        for (let j = 1; j < 6; j++) {
            const gy = (h / 6) * j;
            ctx.beginPath(); ctx.moveTo(18, gy); ctx.lineTo(w - 18, gy); ctx.stroke();
        }

        ctx.strokeStyle = '#6E8EA3';
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.06, h * 0.78);
        ctx.bezierCurveTo(w * 0.28, h * 0.66, w * 0.38, h * 0.34, w * 0.56, h * 0.44);
        ctx.bezierCurveTo(w * 0.72, h * 0.52, w * 0.80, h * 0.22, w * 0.94, h * 0.18);
        ctx.stroke();

        ctx.strokeStyle = '#9BB8C9';
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.strokeStyle = 'rgba(116, 82, 46, 0.55)';
        ctx.lineWidth = 2;
        for (const [cx, cy, r] of [[w * 0.24, h * 0.30, 54], [w * 0.24, h * 0.30, 34], [w * 0.76, h * 0.68, 46], [w * 0.76, h * 0.68, 28]]) {
            ctx.beginPath();
            ctx.ellipse(cx, cy, r * 1.25, r * 0.85, 0.22, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.strokeStyle = '#6B4828';
        ctx.lineWidth = 3;
        for (const [mx, my] of [[w * 0.20, h * 0.28], [w * 0.26, h * 0.32], [w * 0.73, h * 0.65], [w * 0.79, h * 0.70]]) {
            ctx.beginPath();
            ctx.moveTo(mx - 14, my + 8); ctx.lineTo(mx, my - 10); ctx.lineTo(mx + 14, my + 8);
            ctx.stroke();
        }

        ctx.setLineDash([10, 7]);
        ctx.strokeStyle = '#B8333D';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.62);
        ctx.quadraticCurveTo(w * 0.36, h * 0.54, w * 0.48, h * 0.48);
        ctx.stroke();

        ctx.strokeStyle = '#2B5CA8';
        ctx.beginPath();
        ctx.moveTo(w * 0.82, h * 0.36);
        ctx.quadraticCurveTo(w * 0.66, h * 0.42, w * 0.56, h * 0.46);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#5C3D22';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 2;
        ctx.strokeRect(22, 22, w - 44, h - 44);

        ctx.fillStyle = '#4E331B';
        ctx.font = 'bold 20px serif';
        ctx.textAlign = 'left';
        ctx.fillText('NORTHERN FRONTIER', 36, 50, 220);
        ctx.font = 'bold 16px serif';
        ctx.textAlign = 'right';
        ctx.fillText('SECTOR IV', w - 36, h - 34, 150);
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.02, transparent: false });

    const decalCompassMat = makeCanvasDecal('decal_compass_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#F4E8CC';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#6E4C26';
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const len = i % 2 === 0 ? r * 0.72 : r * 0.48;
            ctx.fillStyle = i === 0 ? '#C93B4B' : '#3A414A';
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang - 0.18) * r * 0.16, cy + Math.sin(ang - 0.18) * r * 0.16);
            ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
            ctx.lineTo(cx + Math.cos(ang + 0.18) * r * 0.16, cy + Math.sin(ang + 0.18) * r * 0.16);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3E2814';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('N', cx, cy - r * 0.68, 36);
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.12, clipCircle: true });

    const decalPlateMat = makeCanvasDecal('decal_drawer_label', (ctx, w, h) => {
        ctx.fillStyle = '#C9963E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3E18';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2B1B0E';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.fillText('WAR CHARTS', w * 0.5, h * 0.62, w - 32);
    }, { width: 256, height: 96, roughness: 0.28, metalness: 0.50, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
        if (matByName.mat_table_parchment) matByName.mat_table_parchment.color.set(p.parchment);
        if (matByName.mat_table_leather) matByName.mat_table_leather.color.set(p.leather);
        if (matByName.mat_faction_a) matByName.mat_faction_a.color.set(p.factionA);
        if (matByName.mat_faction_b) matByName.mat_faction_b.color.set(p.factionB);
        if (matByName.mat_map_stone) matByName.mat_map_stone.color.set(p.stone);
        if (matByName.mat_war_glow) {
            matByName.mat_war_glow.color.set(g);
            setDayEmissive(matByName.mat_war_glow, g, 0.35);
            setNightEmissive(matByName.mat_war_glow, g, 1.65);
        }
    });

    // 1. Primary Tabletop Frame with Sunken Map Basin & 512px Parchment Map
    const tabletop = markNamedPart(makeMesh(
        'war_table_top_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.topThick, L.tableD, L.railBorder, L.basinDepth, 0.012 * S, { upAxis: '+y' })),
        matWood
    ));
    tabletop.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const mapBoard = markNamedPart(makeMesh(
        'war_map_board',
        makeRoundedBox(L.mapW, L.mapBoardH, L.mapD, 0.005 * S, 1, 2.6),
        matParchment
    ));
    mapBoard.position.set(0, L.mapSurfaceY - L.mapBoardH * 0.5, 0);
    animGroup.add(mapBoard);

    mountSurfaceDecal('war_map_decal', mapBoard, decalMapMat, [L.mapW * 0.96, L.mapD * 0.96], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Corner Forged Brass Reinforcements & Rivets
    const cornerArmLen = 0.14 * S;
    const cornerThick = 0.014 * S;
    const rivetGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.008 * S, 0.006 * S], [0, 0.009 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const plateX = makeMesh(
                `corner_bracket_x_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(cornerArmLen, L.topThick + 0.012 * S, cornerThick, 0.004 * S, 1, 2.5)),
                matBrass
            );
            plateX.position.set(sx * (L.tableW * 0.5 - cornerArmLen * 0.5 + 0.008 * S), L.tableH - L.topThick * 0.5, sz * (L.tableD * 0.5 + 0.004 * S));
            const plateZ = makeMesh(
                `corner_bracket_z_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(cornerThick, L.topThick + 0.012 * S, cornerArmLen, 0.004 * S, 1, 2.5)),
                matBrass
            );
            plateZ.position.set(sx * (L.tableW * 0.5 + 0.004 * S), L.tableH - L.topThick * 0.5, sz * (L.tableD * 0.5 - cornerArmLen * 0.5 + 0.008 * S));
            const rivet = makeMesh(`corner_rivet_${tag}`, rivetGeo, matIron);
            rivet.position.set(sx * (L.tableW * 0.5 - 0.036 * S), L.tableH + 0.001 * S, sz * (L.tableD * 0.5 - 0.036 * S));
            animGroup.add(plateX, plateZ, rivet);
        }
    }
    rivetGeo.dispose();

    // 2. Sculpted 4-Sided Aprons, Recessed Drawer Bay & Back-3/4 Scroll Rack
    const apronBack = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(L.tableW - 0.22 * S, L.apronH, 0.046 * S, 0.026 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    apronBack.position.set(0, L.apronY, -L.legInsetZ);
    animGroup.add(apronBack);

    const sideFrontW = (L.tableW - 0.22 * S - (L.drawerW + 0.024 * S)) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frontApronSide = makeMesh(
            `table_apron_front_${tag}`,
            makeRoundedBox(sideFrontW, L.apronH, 0.044 * S, 0.008 * S, 1, 2.5),
            matWoodDark
        );
        frontApronSide.position.set(sgn * (L.drawerW * 0.5 + 0.012 * S + sideFrontW * 0.5), L.apronY, L.legInsetZ);

        const sideApron = makeMesh(
            `table_apron_side_${tag}`,
            makeRecessedPanel(0.046 * S, L.apronH, L.tableD - 0.24 * S, 0.026 * S, 0.018 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sideApron.position.set(sgn * L.legInsetX, L.apronY, 0);

        const handleRing = makeMesh(`side_carry_ring_${tag}`, makeRoundedBox(0.016 * S, 0.055 * S, 0.08 * S, 0.005 * S, 1, 2.5), matBrass);
        handleRing.position.set(sgn * (L.legInsetX + 0.028 * S), L.apronY, 0);
        animGroup.add(frontApronSide, sideApron, handleRing);
    }

    const drawerSill = makeMesh(
        'drawer_bay_sill',
        makeRoundedBox(L.drawerW + 0.03 * S, 0.022 * S, L.drawerD + 0.04 * S, 0.006 * S, 1, 2.5),
        matWoodDark
    );
    drawerSill.position.set(0, L.apronY - L.apronH * 0.5 - 0.004 * S, L.legInsetZ - L.drawerD * 0.5 + 0.02 * S);
    animGroup.add(drawerSill);

    // Back-3/4 Brass Map Scroll Rack with 2 Rolled Parchment Scrolls
    const rearScrollGeo = makeLatheProfile([[0, 0], [L.rScroll, 0], [L.rScroll, 0.58 * S], [0, 0.58 * S]], 10);
    for (const [idx, yOff] of [[-0.028 * S], [0.028 * S]].map((v, i) => [i, v[0]])) {
        const scrollMesh = makeMesh(`rear_rack_scroll_${idx + 1}`, rearScrollGeo, matParchment);
        scrollMesh.rotation.z = -Math.PI * 0.5;
        scrollMesh.position.set(-0.29 * S, L.apronY + yOff, -L.legInsetZ - 0.052 * S);
        animGroup.add(scrollMesh);
    }
    rearScrollGeo.dispose();
    for (const sx of [-1, 1]) {
        const cradle = makeMesh(
            `rear_scroll_cradle_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.024 * S, 0.11 * S, 0.072 * S, 0.006 * S, 1, 2.5),
            matBrass
        );
        cradle.position.set(sx * 0.20 * S, L.apronY, -L.legInsetZ - 0.048 * S);
        animGroup.add(cradle);
    }

    // 3. Turned Pedestal Legs, Brass Ferrules, H-Stretchers & Lower Storage Shelf
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.042 * S, 0],
        [0.046 * S, 0.045 * S],
        [0.032 * S, 0.095 * S],
        [0.036 * S, L.stretcherY],
        [0.048 * S, L.stretcherY + 0.04 * S],
        [0.038 * S, L.legH * 0.58],
        [0.052 * S, L.legH * 0.72],
        [0.046 * S, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.045 * S, 0],
        [0.048 * S, 0.055 * S],
        [0.036 * S, 0.072 * S],
        [0, 0.072 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        const sideStretcher = makeMesh(
            `table_stretcher_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.044 * S, 0.048 * S, L.legInsetZ * 2 + 0.02 * S, 0.010 * S, 2, 2.5),
            matWoodDark
        );
        sideStretcher.position.set(sx * L.legInsetX, L.stretcherY, 0);
        animGroup.add(sideStretcher);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const centerBeam = markNamedPart(makeMesh(
        'table_center_stretcher',
        makeRoundedBox(L.legInsetX * 2 + 0.02 * S, 0.048 * S, 0.068 * S, 0.010 * S, 2, 2.5),
        matWoodDark
    ));
    centerBeam.position.set(0, L.stretcherY, 0);
    const lowerShelf = markNamedPart(makeMesh(
        'table_lower_map_shelf',
        makeRoundedBox(L.legInsetX * 1.65, 0.026 * S, 0.36 * S, 0.008 * S, 1, 2.5),
        matWood
    ));
    lowerShelf.position.set(0, L.stretcherY + 0.032 * S, 0);
    animGroup.add(centerBeam, lowerShelf);

    // 4. Articulated Sliding Chart Drawer (prismatic_slide + interior scrolls)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_chart_pivot', animGroup, [0, L.apronY, L.legInsetZ], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_chart_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'chart_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'chart_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);

    const labelPlate = makeMesh(
        'chart_drawer_label_plate',
        makeRoundedBox(0.13 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.6),
        matBrass
    );
    mountOnBounds(labelPlate, drawerFront, '+z', 0.002 * S, [0, 0.008 * S, 0], drawerOff);
    mountSurfaceDecal('chart_drawer_label_decal', labelPlate, decalPlateMat, [0.118 * S, 0.038 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    for (const sx of [-1, 1]) {
        const pull = makeMesh(
            `chart_drawer_pull_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
            matBrass
        );
        pull.position.set(sx * (L.drawerW * 0.34), 0, 0.030 * S);
        drawerOff.add(pull);
    }

    // Rolled Scrolls & Dispatch Pouch inside the Drawer Cavity
    const inScrollGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, L.drawerW * 0.78], [0, L.drawerW * 0.78]], 10);
    for (const [idx, zOff] of [-0.14 * S, -0.22 * S].entries()) {
        const sc = makeMesh(`drawer_scroll_${idx + 1}`, inScrollGeo, matParchment);
        sc.rotation.z = -Math.PI * 0.5;
        sc.position.set(-L.drawerW * 0.39, -0.016 * S, zOff);
        const band = makeMesh(`drawer_scroll_ribbon_${idx + 1}`, makeRoundedBox(0.018 * S, 0.048 * S, 0.048 * S, 0.006 * S, 1, 2.5), matFactionA);
        band.position.set(0, -0.016 * S, zOff);
        drawerOff.add(sc, band);
    }
    inScrollGeo.dispose();

    const dispatchPouch = makeMesh(
        'drawer_dispatch_pouch',
        makeRoundedBox(L.drawerW * 0.56, 0.024 * S, 0.16 * S, 0.008 * S, 2, 2.4),
        matLeather
    );
    dispatchPouch.position.set(0.03 * S, -0.026 * S, -0.38 * S);
    dispatchPouch.rotation.y = 0.06;
    drawerOff.add(drawerBox, drawerFront, dispatchPouch);

    // 5. 3D Relief Terrain & Brass Compass on the Map Surface
    const hill1 = makeMesh('map_relief_hill_nw', makeFaceted(makeRoundedBox(0.20 * S, 0.032 * S, 0.15 * S, 0.012 * S, 2, 2.2, 0.72)), matStone);
    hill1.position.set(-L.mapW * 0.26, L.mapSurfaceY + 0.012 * S, -L.mapD * 0.20);
    hill1.rotation.y = 0.28;
    const hill2 = makeMesh('map_relief_hill_se', makeFaceted(makeRoundedBox(0.16 * S, 0.026 * S, 0.13 * S, 0.010 * S, 2, 2.2, 0.75)), matStone);
    hill2.position.set(L.mapW * 0.26, L.mapSurfaceY + 0.009 * S, L.mapD * 0.18);
    hill2.rotation.y = -0.35;
    const keepBase = makeMesh('map_fortress_keep', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.068 * S, 0.006 * S, 1, 2.6, 0.88)), matStone);
    keepBase.position.set(0.02 * S, L.mapSurfaceY + 0.024 * S, -0.04 * S);
    animGroup.add(hill1, hill2, keepBase);

    const compassGeo = makeLatheProfile([
        [0, 0],
        [L.rCompass, 0],
        [L.rCompass * 1.04, 0.012 * S],
        [L.rCompass * 0.96, 0.024 * S],
        [0, 0.024 * S]
    ], 16);
    const compassMesh = markNamedPart(makeMesh('table_brass_compass', compassGeo, matBrass));
    compassMesh.position.set(L.mapW * 0.37, L.mapSurfaceY - 0.002 * S, L.mapD * 0.31);
    animGroup.add(compassMesh);
    compassGeo.dispose();

    const dialDiam = L.rCompass * 1.72;
    mountSurfaceDecal('table_compass_dial', compassMesh, decalCompassMat, [dialDiam, dialDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Brass Caliper Dividers resting on front-left map edge
    const calX = -L.mapW * 0.34, calZ = L.mapD * 0.30;
    const calHinge = makeMesh('brass_caliper_hinge', makeRoundedBox(0.024 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.5), matBrass);
    calHinge.position.set(calX, L.mapSurfaceY + 0.006 * S, calZ);
    animGroup.add(calHinge);
    makeStrutBetween('brass_caliper_leg_1', [calX, L.mapSurfaceY + 0.006 * S, calZ], [calX + 0.14 * S, L.mapSurfaceY + 0.004 * S, calZ - 0.05 * S], [0.006 * S, 0.0025 * S], matBrass, { parent: animGroup, embed: 0.004 * S });
    makeStrutBetween('brass_caliper_leg_2', [calX, L.mapSurfaceY + 0.006 * S, calZ], [calX + 0.13 * S, L.mapSurfaceY + 0.004 * S, calZ + 0.04 * S], [0.006 * S, 0.0025 * S], matBrass, { parent: animGroup, embed: 0.004 * S });

    // 6. Tactical Faction Pawns, Banners & Objective Pins
    const pawnGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.024 * S, 0.012 * S],
        [0.012 * S, 0.024 * S],
        [0.015 * S, 0.052 * S],
        [0.010 * S, 0.062 * S],
        [0.017 * S, 0.076 * S],
        [0.014 * S, 0.088 * S],
        [0, 0.092 * S]
    ], 10);

    const tokenList = [
        { x: -0.26, z: 0.12, mat: matFactionA, name: 'token_red_1' },
        { x: -0.18, z: 0.18, mat: matFactionA, name: 'token_red_2' },
        { x: 0.22, z: -0.14, mat: matFactionB, name: 'token_blue_1' },
        { x: 0.30, z: -0.06, mat: matFactionB, name: 'token_blue_2' }
    ];
    if (hasCampaignProps) {
        tokenList.push(
            { x: -0.32, z: 0.02, mat: matFactionA, name: 'token_red_3' },
            { x: -0.11, z: 0.08, mat: matFactionA, name: 'token_red_4' },
            { x: 0.14, z: -0.22, mat: matFactionB, name: 'token_blue_3' },
            { x: 0.26, z: -0.22, mat: matFactionB, name: 'token_blue_4' }
        );
    }
    if (hasCouncilExtras) {
        tokenList.push(
            { x: -0.22, z: -0.06, mat: matFactionA, name: 'token_red_5' },
            { x: 0.16, z: 0.06, mat: matFactionB, name: 'token_blue_5' }
        );
    }
    for (const tk of tokenList) {
        const mesh = makeMesh(tk.name, pawnGeo, tk.mat);
        mesh.position.set(tk.x * L.mapW, L.mapSurfaceY - 0.003 * S, tk.z * L.mapD);
        mesh.rotation.y = (rand() - 0.5) * 0.4;
        animGroup.add(mesh);
    }
    pawnGeo.dispose();

    // Command Battle Standards (Flags)
    const bannerSpecs = [
        { x: -0.22 * L.mapW, z: 0.04 * L.mapD, mat: matFactionA, tag: 'red', yaw: 0.35 },
        { x: 0.20 * L.mapW, z: -0.08 * L.mapD, mat: matFactionB, tag: 'blue', yaw: -0.45 }
    ];
    for (const bn of bannerSpecs) {
        const base = makeMesh(`banner_base_${bn.tag}`, makeRoundedBox(0.044 * S, 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.5), matBrass);
        base.position.set(bn.x, L.mapSurfaceY + 0.006 * S, bn.z);
        animGroup.add(base);
        makeStrutBetween(`banner_pole_${bn.tag}`, [bn.x, L.mapSurfaceY + 0.010 * S, bn.z], [bn.x, L.mapSurfaceY + 0.175 * S, bn.z], 0.004 * S, matBrass, { parent: animGroup });
        const flagCloth = makeMesh(
            `banner_cloth_${bn.tag}`,
            makeSubdividedSheet(0.088 * S, 0.048 * S, 0.004 * S, { segX: 4, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.008 * S, centered: true }),
            bn.mat
        );
        flagCloth.position.set(bn.x + Math.cos(bn.yaw) * 0.044 * S, L.mapSurfaceY + 0.145 * S, bn.z - Math.sin(bn.yaw) * 0.044 * S);
        flagCloth.rotation.y = bn.yaw;
        animGroup.add(flagCloth);
    }

    // Localized Tactical Objective Beacon Pins (glow softly in nightMode)
    const rPin = 0.012 * S;
    const pinHeadGeo = new THREE.SphereGeometry(rPin, 8, 6);
    for (const [idx, [px, pz]] of [[-0.08 * L.mapW, 0.02 * L.mapD], [0.09 * L.mapW, -0.09 * L.mapD]].entries()) {
        makeStrutBetween(`obj_pin_shaft_${idx + 1}`, [px, L.mapSurfaceY - 0.003 * S, pz], [px, L.mapSurfaceY + 0.055 * S, pz], 0.0025 * S, matBrass, { parent: animGroup });
        const head = makeMesh(`obj_pin_gem_${idx + 1}`, pinHeadGeo, matGlow, false);
        head.position.set(px, L.mapSurfaceY + 0.062 * S, pz);
        animGroup.add(head);
    }
    pinHeadGeo.dispose();

    // 7. Brass Command Lantern (campaign & war_council)
    if (hasCampaignProps) {
        const lanX = -L.tableW * 0.5 + 0.13 * S;
        const lanZ = -L.tableD * 0.5 + 0.13 * S;
        const lanY = L.tableH;

        const lanBaseGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 1.10, 0.028 * S],
            [L.rLantern * 0.92, 0.042 * S], [0, 0.042 * S]
        ], 12);
        const lanBase = markNamedPart(makeMesh('command_lantern_base', lanBaseGeo, matBrass));
        lanBase.position.set(lanX, lanY - 0.003 * S, lanZ);
        lanBaseGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [L.rLantern * 0.72, 0.036 * S], [L.rLantern * 0.88, 0.105 * S], [L.rLantern * 0.70, 0.175 * S]
        ], 12);
        const lanGlass = makeMesh('command_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanX, lanY, lanZ);
        lanGlassGeo.dispose();

        const lanHoodGeo = makeLatheProfile([
            [0, 0.168 * S], [L.rLantern * 1.15, 0.168 * S], [L.rLantern * 0.72, 0.215 * S],
            [L.rLantern * 0.36, 0.245 * S], [0, 0.258 * S]
        ], 12);
        const lanHood = makeMesh('command_lantern_hood', lanHoodGeo, matBrass);
        lanHood.position.set(lanX, lanY, lanZ);
        lanHoodGeo.dispose();

        const flameCore = makeMesh('command_lantern_flame', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        flameCore.scale.set(0.85, 1.35, 0.85);
        flameCore.position.set(lanX, lanY + 0.098 * S, lanZ);
        animGroup.add(lanBase, lanGlass, lanHood, flameCore);

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const cx = Math.cos(ang) * L.rLantern * 0.96;
            const cz = Math.sin(ang) * L.rLantern * 0.96;
            makeStrutBetween(
                `lantern_guard_${i + 1}`,
                [lanX + cx, lanY + 0.032 * S, lanZ + cz],
                [lanX + cx, lanY + 0.174 * S, lanZ + cz],
                0.0045 * S, matIron, { parent: animGroup }
            );
        }
    }

    // 8. War Council Extras: Leather War Ledgers & Brass Wax-Seal Candlestick
    if (hasCouncilExtras) {
        const bkX = L.tableW * 0.5 - 0.18 * S;
        const bkZ = -L.tableD * 0.5 + 0.14 * S;
        const ledger1 = makeMesh('war_ledger_bottom', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.034 * S, 0.16 * S, 0.006 * S, 1, 2.5)), matLeather);
        ledger1.position.set(bkX, L.tableH + 0.015 * S, bkZ);
        ledger1.rotation.y = -0.14;
        const ledger2 = makeMesh('war_ledger_top', bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.028 * S, 0.14 * S, 0.006 * S, 1, 2.5)), matFactionA);
        ledger2.position.set(bkX - 0.012 * S, L.tableH + 0.046 * S, bkZ + 0.008 * S);
        ledger2.rotation.y = 0.08;
        const clasp = makeMesh('war_ledger_clasp', makeRoundedBox(0.024 * S, 0.032 * S, 0.016 * S, 0.003 * S, 1, 2.6), matBrass);
        clasp.position.set(bkX - 0.012 * S, L.tableH + 0.046 * S, bkZ + 0.078 * S);

        const cX = L.tableW * 0.5 - 0.11 * S;
        const cZ = -L.tableD * 0.5 + 0.30 * S;
        const saucerGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.014 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]], 12);
        const saucer = makeMesh('council_candle_holder', saucerGeo, matBrass);
        saucer.position.set(cX, L.tableH - 0.002 * S, cZ);
        saucerGeo.dispose();

        const waxGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.095 * S], [0, 0.095 * S]], 10);
        const wax = makeMesh('council_candle_wax', waxGeo, matParchment);
        wax.position.set(cX, L.tableH + 0.014 * S, cZ);
        waxGeo.dispose();

        const cFlame = makeMesh('council_candle_flame', new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
        cFlame.scale.set(0.75, 1.5, 0.75);
        cFlame.position.set(cX, L.tableH + 0.122 * S, cZ);
        animGroup.add(ledger1, ledger2, clasp, saucer, wax, cFlame);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_1', animGroup, [-L.mapW * 0.32, L.mapSurfaceY, L.mapD * 0.20], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.mapW * 0.32, L.mapSurfaceY, -L.mapD * 0.16], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_war_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_war_table_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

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