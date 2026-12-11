// Asset: siege_map_table | Pack: interior | OpenPoly3D V1.0 Recipe
// War-room oak & forged-iron tactical siege map table with recessed relief map,
// prismatic-slide battle-scroll drawer, miniature siege diorama, and corner lantern.

export const meta = {
    id: 'siege_map_table',
    name: 'Siege Map Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['war_table', 'tactical_map', 'openable_drawer', 'surface_placement'],
    sceneTags: ['table', 'siege', 'map', 'medieval', 'war_room', 'furniture', 'wood', 'iron', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironbound_oak', options: ['ironbound_oak', 'royal_walnut', 'obsidian_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.26, max: 1.86, step: 0.15 },
        tacticalKit: { type: 'select', group: 'structure', default: 'full_campaign', options: ['full_campaign', 'tokens_only', 'clear_map'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironbound Siege Council', values: { colorway: 'ironbound_oak', accentColor: '', widthSpan: 1.56, tacticalKit: 'full_campaign', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Tent Map Table', values: { colorway: 'royal_walnut', accentColor: '', widthSpan: 1.26, tacticalKit: 'tokens_only', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Citadel War Room', values: { colorway: 'obsidian_citadel', accentColor: '', widthSpan: 1.86, tacticalKit: 'full_campaign', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Siege Planning', values: { colorway: 'ironbound_oak', accentColor: '#FF9E2C', widthSpan: 1.56, tacticalKit: 'full_campaign', openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clear Cartographer Table', values: { colorway: 'royal_walnut', accentColor: '#00E5FF', widthSpan: 1.56, tacticalKit: 'clear_map', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['war_council_chair', 'medieval_scroll_rack', 'iron_brazier_stand', 'fortress_banner_standard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironbound_oak', 'royal_walnut', 'obsidian_citadel'], 'ironbound_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.26, 1.86, 1.56);
    const tacticalKit = pick(options.tacticalKit, ['full_campaign', 'tokens_only', 'clear_map'], 'full_campaign');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, tacticalKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironbound_oak: {
            wood: '#855832', woodDark: '#5A381D', iron: '#383F48', brass: '#D4A24C',
            parchment: '#E4CFA4', stone: '#7C848F', red: '#C93B4B', blue: '#2F6FD6', glow: '#FF9E2C'
        },
        royal_walnut: {
            wood: '#6E4326', woodDark: '#472916', iron: '#434A54', brass: '#DFB15B',
            parchment: '#EAD9B5', stone: '#8B9098', red: '#B83344', blue: '#2A5FB8', glow: '#FFB84D'
        },
        obsidian_citadel: {
            wood: '#4B4440', woodDark: '#302B29', iron: '#2A3038', brass: '#C79B52',
            parchment: '#D9C6A0', stone: '#68707C', red: '#D64550', blue: '#3B7DE0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironbound_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const hasTokens = tacticalKit !== 'clear_map';
    const hasLantern = tacticalKit === 'full_campaign';

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.78 * S,
        tableD: 0.96 * S,
        topThick: 0.088 * S,
        frameBorder: 0.085 * S,
        recessDepth: 0.028 * S,
        vellumH: 0.008 * S,
        mapW: (widthSpan - 0.186) * S,
        mapD: (0.96 - 0.186) * S,
        mapSurfaceY: (0.78 - 0.028 + 0.008) * S,
        apronH: 0.145 * S,
        apronY: (0.78 - 0.088 - 0.0725 + 0.008) * S,
        trestleX: (widthSpan * 0.5 - 0.23) * S,
        footH: 0.072 * S,
        footW: 0.115 * S,
        footD: 0.80 * S,
        colH: (0.78 - 0.088 - 0.072) * S,
        stretcherY: 0.21 * S,
        drawerW: Math.min(0.62, widthSpan * 0.42) * S,
        drawerH: 0.112 * S,
        drawerD: 0.54 * S,
        drawerStroke: 0.34 * S
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
    const matWoodDark = makeMat('mat_table_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
    const matIron = makeMat('mat_iron_frame', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matParchment = makeMat('mat_parchment', 'primary_surface', { color: pal.parchment, roughness: 0.84, metalness: 0.0, microKind: 'leather' });
    const matStone = makeMat('mat_stone_mini', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRed = makeMat('mat_faction_red', 'cloth_accent', { color: pal.red, roughness: 0.66, metalness: 0.02, microKind: 'cloth_fold' });
    const matBlue = makeMat('mat_faction_blue', 'cloth_accent', { color: pal.blue, roughness: 0.66, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFE8F7', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_flame_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMapDecal = makeCanvasDecal('mat_siege_map_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E5D1A8';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(110, 74, 38, 0.22)';
        ctx.lineWidth = 1.5;
        for (let gx = 48; gx < w; gx += 64) {
            ctx.beginPath(); ctx.moveTo(gx, 16); ctx.lineTo(gx, h - 16); ctx.stroke();
        }
        for (let gy = 48; gy < h; gy += 64) {
            ctx.beginPath(); ctx.moveTo(16, gy); ctx.lineTo(w - 16, gy); ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(130, 92, 52, 0.38)';
        ctx.lineWidth = 2;
        for (let r = 0; r < 3; r++) {
            ctx.beginPath();
            ctx.ellipse(w * 0.52, h * 0.38, 125 + r * 36, 72 + r * 24, -0.1, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.strokeStyle = '#5D8AA8';
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.06, h * 0.72);
        ctx.bezierCurveTo(w * 0.30, h * 0.58, w * 0.62, h * 0.82, w * 0.94, h * 0.52);
        ctx.stroke();
        ctx.strokeStyle = '#8FB7CE';
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.strokeStyle = '#4B3A2A';
        ctx.fillStyle = 'rgba(124, 132, 143, 0.35)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        const cx = w * 0.52, cy = h * 0.36;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? 64 : 46;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#B8333E';
        ctx.lineWidth = 4.5;
        ctx.setLineDash([10, 7]);
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.82);
        ctx.quadraticCurveTo(w * 0.32, h * 0.60, w * 0.44, h * 0.46);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.74, h * 0.84);
        ctx.quadraticCurveTo(w * 0.66, h * 0.62, w * 0.58, h * 0.48);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#2B5EA8';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 80, 0.25 * Math.PI, 0.78 * Math.PI);
        ctx.stroke();

        const rx = w * 0.14, ry = h * 0.22;
        ctx.strokeStyle = '#5A3A20';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(rx, ry, 28, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#8C5E30';
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(rx + Math.cos(a) * 26, ry + Math.sin(a) * 26);
            ctx.lineTo(rx + Math.cos(a + 0.4) * 8, ry + Math.sin(a + 0.4) * 8);
            ctx.lineTo(rx + Math.cos(a - 0.4) * 8, ry + Math.sin(a - 0.4) * 8);
            ctx.closePath();
            ctx.fill();
        }

        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 2;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        ctx.fillStyle = '#4B2E16';
        ctx.font = 'bold 20px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('CITADEL SIEGE PLAN', w * 0.50, h - 26, w * 0.60);
    }, { width: 512, height: 384, roughness: 0.82, metalness: 0.0, transparent: false });

    const matPlaqueDecal = makeCanvasDecal('mat_council_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#C99842';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3C14';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#2B1B0A';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WAR COUNCIL', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 96, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironbound_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_parchment) matByName.mat_parchment.color.set(p.parchment);
        if (matByName.mat_stone_mini) matByName.mat_stone_mini.color.set(p.stone);
        if (matByName.mat_faction_red) matByName.mat_faction_red.color.set(p.red);
        if (matByName.mat_faction_blue) matByName.mat_faction_blue.color.set(p.blue);
        if (matByName.mat_flame_glow) {
            matByName.mat_flame_glow.color.set(g);
            setDayEmissive(matByName.mat_flame_glow, g, 0.30);
            setNightEmissive(matByName.mat_flame_glow, g, 1.55);
        }
    });

    // ---- 1. Tabletop Recessed Tray & Tactical Map Bed ----
    const topTray = markNamedPart(makeMesh(
        'table_recessed_top',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.topThick, L.tableD, L.frameBorder, L.recessDepth, 0.012 * S, { upAxis: '+y' })),
        matWood
    ));
    topTray.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topTray);

    const mapBed = markNamedPart(makeMesh(
        'map_vellum_bed',
        makeRoundedBox(L.mapW, L.vellumH, L.mapD, 0.003 * S, 1, 2.5),
        matParchment
    ));
    mapBed.position.set(0, L.tableH - L.recessDepth + L.vellumH * 0.5 + 0.001 * S, 0);
    animGroup.add(mapBed);

    mountSurfaceDecal('siege_map_decal', mapBed, matMapDecal, [L.mapW * 0.96, L.mapD * 0.96], {
        face: '+y', surfaceOffset: 0.0045 * S
    });

    // Forged-iron corner L-brackets & chunky brass rivets around tabletop rim
    const rRivet = 0.011 * S;
    const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet * 1.15, 0.012 * S, 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const brkX = makeMesh(`corner_bracket_x_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.topThick + 0.012 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matIron);
            brkX.position.set(sx * (L.tableW * 0.5 - 0.072 * S), L.tableH - L.topThick * 0.5, sz * (L.tableD * 0.5 + 0.005 * S));
            const brkZ = makeMesh(`corner_bracket_z_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.topThick + 0.012 * S, 0.16 * S, 0.005 * S, 1, 2.5)), matIron);
            brkZ.position.set(sx * (L.tableW * 0.5 + 0.005 * S), L.tableH - L.topThick * 0.5, sz * (L.tableD * 0.5 - 0.072 * S));
            const capPlate = makeMesh(`corner_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.010 * S, 0.11 * S, 0.003 * S, 1, 2.5)), matIron);
            capPlate.position.set(sx * (L.tableW * 0.5 - 0.048 * S), L.tableH + 0.005 * S, sz * (L.tableD * 0.5 - 0.048 * S));
            const rivet = makeMesh(`corner_rivet_${tag}`, rivetGeo, matBrass);
            rivet.position.set(sx * (L.tableW * 0.5 - 0.048 * S), L.tableH + 0.012 * S, sz * (L.tableD * 0.5 - 0.048 * S));
            animGroup.add(brkX, brkZ, capPlate, rivet);
        }
    }
    rivetGeo.dispose();

    // ---- 2. Under-Table Apron Box & Rear Scroll Rack (Back 3/4 Polish) ----
    const apronBack = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(L.tableW - 0.16 * S, L.apronH, 0.044 * S, 0.026 * S, 0.018 * S, 0.006 * S),
        matWoodDark
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.tableD * 0.5 + 0.072 * S);
    animGroup.add(apronBack);

    const apronFrontL = makeMesh('table_apron_front_l', makeRoundedBox((L.tableW - L.drawerW) * 0.5 - 0.10 * S, L.apronH, 0.042 * S, 0.008 * S, 1, smoothVal), matWoodDark);
    const sideFrontW = (L.tableW - L.drawerW) * 0.5 - 0.10 * S;
    apronFrontL.position.set((L.drawerW * 0.5 + sideFrontW * 0.5 + 0.012 * S), L.apronY, L.tableD * 0.5 - 0.072 * S);
    const apronFrontR = makeMesh('table_apron_front_r', makeRoundedBox(sideFrontW, L.apronH, 0.042 * S, 0.008 * S, 1, smoothVal), matWoodDark);
    apronFrontR.position.set(-(L.drawerW * 0.5 + sideFrontW * 0.5 + 0.012 * S), L.apronY, L.tableD * 0.5 - 0.072 * S);
    animGroup.add(apronFrontL, apronFrontR);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`table_apron_side_${tag}`, makeRoundedBox(0.042 * S, L.apronH, L.tableD - 0.16 * S, 0.008 * S, 1, smoothVal), matWoodDark);
        sideApron.position.set(sgn * (L.tableW * 0.5 - 0.08 * S), L.apronY, 0);
        animGroup.add(sideApron);
    }

    // Front brass council plaque mounted cleanly in front of left-front apron
    const plaqueW = Math.min(0.24 * S, sideFrontW * 0.82);
    const plaqueH = 0.072 * S;
    const plaqueFrame = makeMesh('council_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.003 * S, 1, 2.5)), matBrass);
    mountOnBounds(plaqueFrame, apronFrontL, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('council_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.82], {
        face: '+z', surfaceOffset: 0.0045 * S
    });

    // Rear spare battle-scroll cradle on -Z apron
    const rScroll = 0.024 * S;
    const rearScrollGeo = makeLatheProfile([[0, -0.28 * S], [rScroll, -0.28 * S], [rScroll, 0.28 * S], [0, 0.28 * S]], 10);
    const rearBandGeo = makeLatheProfile([[0, -0.014 * S], [rScroll * 1.12, -0.014 * S], [rScroll * 1.12, 0.014 * S], [0, 0.014 * S]], 10);
    for (const sgn of [-1, 1]) {
        const cradleHook = makeMesh(`rear_scroll_hook_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.075 * S, 0.068 * S, 0.005 * S, 1, 2.5), matIron);
        cradleHook.position.set(sgn * 0.18 * S, L.apronY - 0.02 * S, -L.tableD * 0.5 + 0.032 * S);
        animGroup.add(cradleHook);
    }
    const rearScroll = markNamedPart(makeMesh('rear_spare_scroll', rearScrollGeo, matParchment));
    rearScroll.rotation.z = Math.PI * 0.5;
    rearScroll.position.set(0, L.apronY - 0.03 * S, -L.tableD * 0.5 + 0.014 * S);
    const rearBand = makeMesh('rear_scroll_tie', rearBandGeo, matRed);
    rearBand.rotation.z = Math.PI * 0.5;
    rearBand.position.set(0, L.apronY - 0.03 * S, -L.tableD * 0.5 + 0.014 * S);
    animGroup.add(rearScroll, rearBand);
    rearScrollGeo.dispose();
    rearBandGeo.dispose();

    // ---- 3. Heavy Medieval Trestle Base & Wedged Stretcher ----
    const colGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.052 * S, 0.05 * S], [0.038 * S, 0.12 * S],
        [0.044 * S, L.colH * 0.5], [0.036 * S, L.colH - 0.08 * S],
        [0.054 * S, L.colH], [0, L.colH]
    ], 10);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.050 * S, 0.036 * S], [0, 0.036 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.trestleX;

        const footBeam = markNamedPart(makeMesh(
            `trestle_foot_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.014 * S, 2, smoothVal)),
            matWoodDark
        ));
        footBeam.position.set(tx, L.footH * 0.5, 0);

        const bolster = makeMesh(
            `trestle_bolster_${tag}`,
            makeRoundedBox(L.footW * 0.92, 0.072 * S, L.footD * 0.96, 0.010 * S, 1, smoothVal),
            matWoodDark
        );
        bolster.position.set(tx, L.tableH - L.topThick - 0.028 * S, 0);
        animGroup.add(footBeam, bolster);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const cz = sz * (L.footD * 0.30);
            const col = markNamedPart(makeMesh(`trestle_col_${tag}_${zTag}`, colGeo, matWood));
            col.position.set(tx, L.footH - 0.014 * S, cz);
            const band = makeMesh(`trestle_band_${tag}_${zTag}`, collarGeo, matIron);
            band.position.set(tx, L.footH + L.colH * 0.48, cz);
            animGroup.add(col, band);
        }

        const crossTie = makeMesh(`trestle_crosstie_${tag}`, makeRoundedBox(0.068 * S, 0.082 * S, L.footD * 0.66, 0.010 * S, 1, smoothVal), matWoodDark);
        crossTie.position.set(tx, L.stretcherY, 0);
        animGroup.add(crossTie);

        makeStrutBetween(
            `trestle_brace_${tag}`,
            [tx, L.stretcherY + 0.02 * S, 0],
            [tx - sgn * 0.24 * S, L.tableH - L.topThick - 0.06 * S, 0],
            0.026 * S,
            matWoodDark,
            { parent: animGroup, embed: 0.02 * S }
        );

        const wedge = makeMesh(`stretcher_wedge_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.115 * S, 0.032 * S, 0.004 * S, 1, 2.5)), matIron);
        wedge.position.set(tx + sgn * 0.082 * S, L.stretcherY + 0.004 * S, 0);
        wedge.rotation.z = -sgn * 0.12;
        animGroup.add(wedge);
    }
    colGeo.dispose();
    collarGeo.dispose();

    const mainStretcher = markNamedPart(makeMesh(
        'trestle_main_stretcher',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trestleX * 2 + 0.22 * S, 0.072 * S, 0.084 * S, 0.012 * S, 2, smoothVal)),
        matWood
    ));
    mainStretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(mainStretcher);

    // ---- 4. Articulated Sliding Battle-Scroll Drawer (prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronY, L.tableD * 0.5 - 0.068 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'map_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'map_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.007 * S, 2, smoothVal)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.009 * S);

    const drawerPlate = makeMesh('map_drawer_escutcheon', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.012 * S, 0.003 * S, 1, 2.5)), matIron);
    drawerPlate.position.set(0, 0, 0.024 * S);

    const rPullRing = 0.022 * S;
    const pullRingGeo = new THREE.TorusGeometry(rPullRing, 0.0055 * S, 8, 14);
    const drawerPull = makeMesh('map_drawer_pull_ring', pullRingGeo, matBrass);
    drawerPull.position.set(0, -0.012 * S, 0.034 * S);
    drawerPull.rotation.x = 0.25;
    drawerOff.add(drawerBox, drawerFront, drawerPlate, drawerPull);
    pullRingGeo.dispose();

    // Rolled battle scrolls tucked inside the sliding drawer
    const inScrollGeo = makeLatheProfile([[0, -L.drawerW * 0.36], [0.022 * S, -L.drawerW * 0.36], [0.022 * S, L.drawerW * 0.36], [0, L.drawerW * 0.36]], 10);
    for (let i = 0; i < 2; i++) {
        const sMesh = makeMesh(`drawer_scroll_${i + 1}`, inScrollGeo, matParchment);
        sMesh.rotation.z = Math.PI * 0.5;
        sMesh.rotation.y = (i === 0 ? 0.04 : -0.05);
        sMesh.position.set(0, -0.018 * S, -0.14 * S - i * 0.095 * S);
        drawerOff.add(sMesh);
    }
    inScrollGeo.dispose();

    // ---- 5. Permanent Cartographer Hardware (Map Weights, Dividers, Dispatch) ----
    const weightGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.010 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const wMesh = makeMesh(`map_weight_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, weightGeo, matBrass);
            wMesh.position.set(sx * (L.mapW * 0.44), L.mapSurfaceY - 0.002 * S, sz * (L.mapD * 0.42));
            animGroup.add(wMesh);
        }
    }
    weightGeo.dispose();

    // Brass cartographer's dividers resting on right map margin
    const divX = L.mapW * 0.33, divZ = L.mapD * 0.14;
    const divPivotPos = [divX, L.mapSurfaceY + 0.008 * S, divZ - 0.08 * S];
    const divBoss = makeMesh('cartographer_dividers_boss', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 8), matBrass);
    divBoss.position.set(divPivotPos[0], divPivotPos[1], divPivotPos[2]);
    animGroup.add(divBoss);
    makeStrutBetween('dividers_leg_a', divPivotPos, [divX - 0.036 * S, L.mapSurfaceY + 0.004 * S, divZ + 0.07 * S], [0.005 * S, 0.0025 * S], matBrass, { parent: animGroup, embed: 0.004 * S });
    makeStrutBetween('dividers_leg_b', divPivotPos, [divX + 0.042 * S, L.mapSurfaceY + 0.004 * S, divZ + 0.065 * S], [0.005 * S, 0.0025 * S], matBrass, { parent: animGroup, embed: 0.004 * S });

    // Wax-sealed dispatch scroll near front-right
    const dispGeo = makeLatheProfile([[0, -0.10 * S], [0.018 * S, -0.10 * S], [0.018 * S, 0.10 * S], [0, 0.10 * S]], 10);
    const dispMesh = makeMesh('dispatch_scroll', dispGeo, matParchment);
    dispMesh.rotation.set(0, 0.42, Math.PI * 0.5);
    dispMesh.position.set(L.mapW * 0.28, L.mapSurfaceY + 0.015 * S, L.mapD * 0.30);
    const waxSeal = makeMesh('dispatch_wax_seal', new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.008 * S, 8), matRed);
    waxSeal.position.set(L.mapW * 0.28, L.mapSurfaceY + 0.032 * S, L.mapD * 0.30);
    animGroup.add(dispMesh, waxSeal);
    dispGeo.dispose();

    // ---- 6. Miniature Siege Diorama Tokens (tacticalKit !== 'clear_map') ----
    if (hasTokens) {
        const fortX = 0.04 * S, fortZ = -L.mapD * 0.12;
        const fortPlinth = markNamedPart(makeMesh('mini_fortress_plinth', makeRoundedBox(0.24 * S, 0.026 * S, 0.20 * S, 0.006 * S, 1, 2.5), matStone));
        fortPlinth.position.set(fortX, L.mapSurfaceY + 0.011 * S, fortZ);

        const fortKeep = makeMesh('mini_fortress_keep', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.095 * S, 0.006 * S, 1, 2.5)), matStone);
        fortKeep.position.set(fortX, L.mapSurfaceY + 0.068 * S, fortZ - 0.01 * S);
        animGroup.add(fortPlinth, fortKeep);

        const rTurret = 0.026 * S;
        const turretGeo = makeLatheProfile([[0, 0], [rTurret, 0], [rTurret * 0.92, 0.075 * S], [rTurret * 1.15, 0.078 * S], [0, 0.125 * S]], 10);
        for (const sx of [-1, 1]) {
            const tur = makeMesh(`mini_fortress_turret_${sx > 0 ? 'l' : 'r'}`, turretGeo, matStone);
            tur.position.set(fortX + sx * 0.088 * S, L.mapSurfaceY + 0.020 * S, fortZ + 0.055 * S);
            animGroup.add(tur);
        }
        turretGeo.dispose();

        const keepFlagPole = makeMesh('mini_keep_flagpole', new THREE.CylinderGeometry(0.003 * S, 0.0035 * S, 0.068 * S, 6), matBrass);
        keepFlagPole.position.set(fortX, L.mapSurfaceY + 0.145 * S, fortZ - 0.01 * S);
        const keepBanner = makeMesh('mini_keep_banner', makeRoundedBox(0.036 * S, 0.022 * S, 0.005 * S, 0.002 * S, 1, 2.5), matBlue);
        keepBanner.position.set(fortX + 0.018 * S, L.mapSurfaceY + 0.165 * S, fortZ - 0.01 * S);
        animGroup.add(keepFlagPole, keepBanner);

        // Miniature wooden Siege Tower
        const towerX = -L.mapW * 0.18, towerZ = L.mapD * 0.14;
        const siegeTower = markNamedPart(makeMesh('mini_siege_tower', bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.115 * S, 0.064 * S, 0.005 * S, 1, 2.5, 0.78)), matWood));
        siegeTower.position.set(towerX, L.mapSurfaceY + 0.055 * S, towerZ);
        siegeTower.rotation.y = 0.42;
        const towerRoof = makeMesh('mini_siege_tower_cap', makeRoundedBox(0.052 * S, 0.014 * S, 0.056 * S, 0.003 * S, 1, 2.5), matRed);
        towerRoof.position.set(towerX, L.mapSurfaceY + 0.115 * S, towerZ);
        towerRoof.rotation.y = 0.42;
        animGroup.add(siegeTower, towerRoof);

        // Miniature Battering Ram
        const ramX = L.mapW * 0.16, ramZ = L.mapD * 0.16;
        const ramHouse = makeMesh('mini_battering_ram', makeRoundedBox(0.044 * S, 0.036 * S, 0.082 * S, 0.006 * S, 1, 2.5, 0.65), matWoodDark);
        ramHouse.position.set(ramX, L.mapSurfaceY + 0.016 * S, ramZ);
        ramHouse.rotation.y = -0.45;
        animGroup.add(ramHouse);

        // Carved Faction Pawn Tokens (3 Red Attackers + 2 Blue Defenders)
        const tokenGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.020 * S, 0.012 * S], [0.011 * S, 0.032 * S],
            [0.016 * S, 0.048 * S], [0.012 * S, 0.062 * S], [0, 0.066 * S]
        ], 10);
        const redCoords = [
            [-L.mapW * 0.28, L.mapD * 0.22],
            [-L.mapW * 0.08, L.mapD * 0.28],
            [L.mapW * 0.08, L.mapD * 0.25]
        ];
        redCoords.forEach((pt, idx) => {
            const tok = makeMesh(`token_attacker_${idx + 1}`, tokenGeo, matRed);
            tok.position.set(pt[0], L.mapSurfaceY - 0.002 * S, pt[1]);
            tok.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI * 2, (rand() - 0.5) * 0.05);
            animGroup.add(tok);
        });
        const blueCoords = [
            [-L.mapW * 0.12, -L.mapD * 0.02],
            [L.mapW * 0.18, -L.mapD * 0.06]
        ];
        blueCoords.forEach((pt, idx) => {
            const tok = makeMesh(`token_defender_${idx + 1}`, tokenGeo, matBlue);
            tok.position.set(pt[0], L.mapSurfaceY - 0.002 * S, pt[1]);
            tok.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI * 2, (rand() - 0.5) * 0.05);
            animGroup.add(tok);
        });
        tokenGeo.dispose();
    }

    // ---- 7. Forged-Iron Battle Lantern & Brass Inkwell (full_campaign) ----
    if (hasLantern) {
        const lx = -L.tableW * 0.42, lz = -L.tableD * 0.39;
        const lanBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.064 * S, 0.022 * S], [0.050 * S, 0.036 * S], [0, 0.036 * S]], 8);
        const lanBase = markNamedPart(makeMesh('battle_lantern_base', lanBaseGeo, matIron));
        lanBase.position.set(lx, L.tableH - 0.004 * S, lz);

        const lanGlassGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.115 * S], [0, 0.115 * S]], 8);
        const lanGlass = makeMesh('battle_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lx, L.tableH + 0.030 * S, lz);

        const rFlame = 0.022 * S;
        const flameGeo = makeLatheProfile([[0, 0], [rFlame * 0.85, 0.018 * S], [rFlame, 0.042 * S], [rFlame * 0.5, 0.072 * S], [0, 0.088 * S]], 10);
        const lanFlame = markNamedPart(makeMesh('battle_lantern_flame', flameGeo, matFlame, false));
        lanFlame.position.set(lx, L.tableH + 0.042 * S, lz);

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.064 * S, 0], [0.056 * S, 0.026 * S], [0.032 * S, 0.052 * S],
            [0.024 * S, 0.076 * S], [0, 0.082 * S]
        ], 8);
        const lanCap = makeMesh('battle_lantern_cap', lanCapGeo, matIron);
        lanCap.position.set(lx, L.tableH + 0.142 * S, lz);

        const lanRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 8, 12);
        const lanRing = makeMesh('battle_lantern_ring', lanRingGeo, matBrass);
        lanRing.position.set(lx, L.tableH + 0.236 * S, lz);

        animGroup.add(lanBase, lanGlass, lanFlame, lanCap, lanRing);

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const px = lx + Math.cos(ang) * 0.052 * S;
            const pz = lz + Math.sin(ang) * 0.052 * S;
            makeStrutBetween(`lantern_cage_post_${i + 1}`, [px, L.tableH + 0.026 * S, pz], [px, L.tableH + 0.150 * S, pz], 0.0055 * S, matIron, { parent: animGroup, embed: 0.006 * S });
        }

        lanBaseGeo.dispose(); lanGlassGeo.dispose(); flameGeo.dispose(); lanCapGeo.dispose(); lanRingGeo.dispose();

        // Brass inkwell seated on front-right raised rim
        const ix = L.tableW * 0.42, iz = L.tableD * 0.38;
        const inkGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.032 * S], [0.015 * S, 0.044 * S], [0.019 * S, 0.050 * S], [0, 0.050 * S]], 10);
        const inkwell = makeMesh('brass_inkwell', inkGeo, matBrass);
        inkwell.position.set(ix, L.tableH - 0.003 * S, iz);
        animGroup.add(inkwell);
        inkGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.mapSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('lantern_corner', animGroup, [-L.tableW * 0.42, L.tableH, -L.tableD * 0.39], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_siege_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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