// Asset: prison_officer_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Role: Heavy-duty corrections officer workstation desk with dual prismatic file drawers, CCTV console, intercom, and guard lamp.
// Rig: hinge_mechanism (drawer_top_pivot, drawer_bottom_pivot) | Align: bottom-only | Shading: hybrid

export const meta = {
    id: 'prison_officer_desk',
    name: 'Prison Officer Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.98, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'security_terminal', 'surface_placement'],
    sceneTags: ['desk', 'prison', 'officer', 'warden', 'security', 'workstation', 'steel', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'corrections_steel', options: ['corrections_steel', 'warden_walnut', 'precinct_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.70, step: 0.10 },
        securityTier: { type: 'select', group: 'structure', default: 'full_console', options: ['full_console', 'lamp_only', 'bare_duty'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Corrections Steel Desk', values: { colorway: 'corrections_steel', accentColor: '', widthSpan: 1.45, securityTier: 'full_console', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Duty Desk', values: { colorway: 'precinct_olive', accentColor: '', widthSpan: 1.20, securityTier: 'bare_duty', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Warden Command Desk', values: { colorway: 'warden_walnut', accentColor: '', widthSpan: 1.70, securityTier: 'full_console', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Watch Shift', values: { colorway: 'corrections_steel', accentColor: '#FF9E2C', widthSpan: 1.50, securityTier: 'full_console', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Precinct Lamp', values: { colorway: 'warden_walnut', accentColor: '#00E5FF', widthSpan: 1.40, securityTier: 'lamp_only', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['prison_guard_chair', 'security_key_cabinet', 'cellblock_cctv_console', 'prison_filing_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['corrections_steel', 'warden_walnut', 'precinct_olive'], 'corrections_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.70, 1.45);
    const securityTier = pick(options.securityTier, ['full_console', 'lamp_only', 'bare_duty'], 'full_console');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, securityTier, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        corrections_steel: {
            top: '#6B727D', steel: '#3C4652', chrome: '#B8C4D0', brass: '#D4A24C',
            rubber: '#262B32', shade: '#2D5A4A', dossier: '#C93B4B', glow: '#FF9E2C', screen: '#00E5FF'
        },
        warden_walnut: {
            top: '#7B502E', steel: '#333840', chrome: '#C2CDD8', brass: '#D8A648',
            rubber: '#2B3038', shade: '#25523B', dossier: '#B8423A', glow: '#FFB347', screen: '#42E8B8'
        },
        precinct_olive: {
            top: '#8A7E66', steel: '#465245', chrome: '#B2BCC6', brass: '#CFA04A',
            rubber: '#282C28', shade: '#3A453B', dossier: '#C95B3B', glow: '#FFAA33', screen: '#5CE68A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.corrections_steel;
    const glowHex = resolveHex(accentColor, pal.glow);
    const screenHex = resolveHex(accentColor, pal.screen);

    const hasConsole = securityTier === 'full_console';
    const hasLamp = securityTier === 'full_console' || securityTier === 'lamp_only';

    const deskW = widthSpan * S;
    const deskH = 0.76 * S;
    const deskD = 0.76 * S;
    const topThick = 0.052 * S;
    const footH = 0.045 * S;
    const pedW = 0.44 * S;
    const pedD = deskD - 0.10 * S;
    const pedH = deskH - topThick - footH + 0.012 * S;
    const pedX = deskW * 0.5 - pedW * 0.5 - 0.05 * S;
    const pedCenterY = footH + pedH * 0.5;
    const legX = -deskW * 0.5 + 0.08 * S;
    const legZ = deskD * 0.5 - 0.09 * S;

    const L = strictLayout({
        S, deskW, deskH, deskD, topThick, footH,
        pedW, pedD, pedH, pedX, pedCenterY,
        legX, legZ, legH: deskH - topThick + 0.015 * S,
        apronH: 0.095 * S,
        drawerW: pedW - 0.064 * S,
        drawerD: pedD * 0.80,
        drawerTopH: 0.165 * S,
        drawerBotH: 0.285 * S,
        drawerStroke: 0.32 * S,
        rLegFoot: 0.024 * S,
        rLegTop: 0.028 * S,
        rMug: 0.038 * S,
        hasConsole,
        hasLamp
    });

    const smooth = clamp(roleProfile?.smoothness, 2.2, 2.65, 2.45);
    const matTop = makeMat('mat_desk_top', 'primary_surface', {
        color: pal.top, roughness: 0.66, metalness: 0.04, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_desk_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.74, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matChrome = makeMat('mat_desk_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_desk_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_desk_rubber', 'cloth_accent', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matShade = makeMat('mat_desk_shade', 'secondary_trim', {
        color: pal.shade, roughness: 0.34, metalness: 0.22, hdrMetalness: 0.45
    });
    const matPaper = makeMat('mat_desk_paper', 'wood_natural', {
        color: '#EDE7D9', roughness: 0.84, metalness: 0.01
    });
    const matDossier = makeMat('mat_desk_dossier', 'cloth_accent', {
        color: pal.dossier, roughness: 0.78, metalness: 0.02
    });
    const matGlass = makeMat('mat_desk_glass', 'glass_clear', {
        color: '#9ADCF5', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAlert = makeMat('mat_desk_alert', 'emissive_core', {
        color: '#E63946', roughness: 0.18, metalness: 0.06,
        emissive: '#E63946', emissiveIntensity: nightMode ? 1.15 : 0.20,
        dayEmissive: '#E63946', dayEmissiveIntensity: 0.20,
        nightEmissive: '#E63946', nightEmissiveIntensity: 1.15
    });

    const matDecalCctv = makeCanvasDecal('mat_decal_cctv', (ctx, w, h) => {
        ctx.fillStyle = '#0B161C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E4A5A';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 8);
        ctx.lineTo(w * 0.5, h - 8);
        ctx.moveTo(8, h * 0.5);
        ctx.lineTo(w - 8, h * 0.5);
        ctx.stroke();

        const cams = [
            { x: 16, y: 16, label: 'CAM 01 · BLOCK B', status: 'LOCKED' },
            { x: w * 0.5 + 8, y: 16, label: 'CAM 02 · YARD N', status: 'CLEAR' },
            { x: 16, y: h * 0.5 + 8, label: 'CAM 03 · GATE 04', status: 'SECURE' },
            { x: w * 0.5 + 8, y: h * 0.5 + 8, label: 'CAM 04 · CORRIDOR', status: 'PATROL' }
        ];
        for (const c of cams) {
            ctx.fillStyle = '#10242E';
            ctx.fillRect(c.x, c.y, w * 0.5 - 24, h * 0.5 - 24);
            ctx.strokeStyle = 'rgba(0, 229, 255, 0.22)';
            ctx.lineWidth = 2;
            for (let b = 0; b < 5; b++) {
                const bx = c.x + 22 + b * 40;
                ctx.beginPath();
                ctx.moveTo(bx, c.y + 42);
                ctx.lineTo(bx, c.y + h * 0.5 - 52);
                ctx.stroke();
            }
            ctx.fillStyle = '#00E5FF';
            ctx.font = 'bold 20px monospace';
            ctx.fillText(c.label, c.x + 12, c.y + 30, w * 0.5 - 48);
            ctx.fillStyle = '#5CE68A';
            ctx.font = 'bold 16px monospace';
            ctx.fillText(c.status, c.x + 12, c.y + h * 0.5 - 34, w * 0.5 - 48);
        }
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.22, metalness: 0.05,
        dayEmissive: screenHex, dayEmissiveIntensity: 0.30,
        nightEmissive: screenHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matDecalPlaque = makeCanvasDecal('mat_decal_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#D4A24C';
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('DUTY OFFICER', w * 0.5, h * 0.46, w - 44);
        ctx.fillStyle = '#DCE3EC';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('CELL BLOCK B · SEC-04', w * 0.5, h * 0.78, w - 44);
    }, { width: 512, height: 128, transparent: true, alphaTest: 0.35, roughness: 0.34, metalness: 0.38 });

    const matDecalRoster = makeCanvasDecal('mat_decal_roster', (ctx, w, h) => {
        ctx.fillStyle = '#F2ECE0';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2A3340';
        ctx.fillRect(14, 16, w - 28, 30);
        ctx.fillStyle = '#F2ECE0';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('SHIFT LOG · B-WING', 24, 37, w - 48);
        ctx.fillStyle = '#525964';
        for (let i = 0; i < 7; i++) {
            ctx.fillRect(18, 62 + i * 24, w - 64, 6);
            ctx.fillStyle = i % 2 === 0 ? '#3B8C5A' : '#C93B4B';
            ctx.fillRect(w - 36, 59 + i * 24, 14, 12);
            ctx.fillStyle = '#525964';
        }
    }, { width: 256, height: 256, transparent: true, alphaTest: 0.35, roughness: 0.85, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.corrections_steel;
        const g = rHex(applied.accentColor, p.glow);
        const scr = rHex(applied.accentColor, p.screen);
        if (matByName.mat_desk_top) matByName.mat_desk_top.color.set(p.top);
        if (matByName.mat_desk_steel) matByName.mat_desk_steel.color.set(p.steel);
        if (matByName.mat_desk_chrome) matByName.mat_desk_chrome.color.set(p.chrome);
        if (matByName.mat_desk_brass) matByName.mat_desk_brass.color.set(p.brass);
        if (matByName.mat_desk_rubber) matByName.mat_desk_rubber.color.set(p.rubber);
        if (matByName.mat_desk_shade) matByName.mat_desk_shade.color.set(p.shade);
        if (matByName.mat_desk_dossier) matByName.mat_desk_dossier.color.set(p.dossier);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.25);
            setNightEmissive(matByName.mat_desk_glow, g, 1.55);
        }
        if (matByName.mat_decal_cctv) {
            setDayEmissive(matByName.mat_decal_cctv, scr, 0.30);
            setNightEmissive(matByName.mat_decal_cctv, scr, 1.25);
        }
    });

    // ---- 1. Tabletop & Protective Steel Bumper Trim ----
    const topMesh = markNamedPart(makeMesh(
        'desk_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.014 * S, 2, smooth)),
        matTop
    ));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const edgeBand = makeMesh(
        'desk_top_steel_band',
        makeRoundedBox(L.deskW + 0.010 * S, L.topThick * 0.56, L.deskD + 0.010 * S, 0.010 * S, 2, 2.55),
        matSteel
    );
    edgeBand.position.set(0, L.deskH - L.topThick * 0.58, 0);
    animGroup.add(edgeBand);

    const blotter = markNamedPart(makeMesh(
        'desk_rubber_blotter',
        makeRoundedBox(L.deskW * 0.44, 0.008 * S, L.deskD * 0.46, 0.004 * S, 1, 2.6),
        matRubber
    ));
    blotter.position.set(-L.deskW * 0.12, L.deskH + 0.004 * S, 0.09 * S);
    animGroup.add(blotter);

    // ---- 2. Left Steel Leg Frame, Stretcher & Front Apron (Continuous Structural Support) ----
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegFoot, 0], [L.rLegFoot, 0.035 * S],
        [L.rLegTop * 0.92, 0.045 * S], [L.rLegTop, L.legH], [0, L.legH]
    ], 10);
    const footPadGeo = makeLatheProfile([
        [0, 0], [L.rLegFoot * 1.12, 0], [L.rLegFoot * 1.08, 0.028 * S], [0, 0.028 * S]
    ], 10);

    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const lz = sz * L.legZ;
        const leg = markNamedPart(makeMesh(`desk_leg_l_${zTag}`, legGeo, matSteel));
        leg.position.set(L.legX, 0, lz);
        const foot = makeMesh(`desk_foot_l_${zTag}`, footPadGeo, matRubber);
        foot.position.set(L.legX, 0, lz);
        animGroup.add(leg, foot);
    }

    const leftApron = makeMesh(
        'desk_apron_side_l',
        makeRoundedBox(0.036 * S, L.apronH, L.legZ * 2 + 0.02 * S, 0.008 * S, 1, 2.55),
        matSteel
    );
    leftApron.position.set(L.legX, L.deskH - L.topThick - L.apronH * 0.5 + 0.008 * S, 0);
    animGroup.add(leftApron);

    makeStrutBetween(
        'desk_stretcher_side_l',
        [L.legX, 0.16 * S, -L.legZ],
        [L.legX, 0.16 * S, L.legZ],
        0.017 * S,
        matChrome,
        { parent: animGroup, embed: 0.016 * S }
    );

    const kneeSpanW = (L.pedX - L.pedW * 0.5) - L.legX + 0.04 * S;
    const kneeCenterX = (L.legX + (L.pedX - L.pedW * 0.5)) * 0.5;
    const frontApron = makeMesh(
        'desk_apron_front_beam',
        makeRoundedBox(kneeSpanW, L.apronH * 0.78, 0.038 * S, 0.007 * S, 1, 2.55),
        matSteel
    );
    frontApron.position.set(kneeCenterX, L.deskH - L.topThick - L.apronH * 0.39 + 0.008 * S, L.legZ - 0.01 * S);
    animGroup.add(frontApron);

    // ---- 3. Rear Modesty Panel, Cable Trough & Conduit (Back-3/4 Polish) ----
    const modestyH = L.deskH - L.topThick - 0.15 * S;
    const modestyPanel = markNamedPart(makeMesh(
        'desk_modesty_back',
        makeRecessedPanel(kneeSpanW + 0.02 * S, modestyH, 0.042 * S, 0.032 * S, 0.020 * S, 0.006 * S, { face: '-z' }),
        matSteel
    ));
    modestyPanel.position.set(kneeCenterX, 0.16 * S + modestyH * 0.5, -L.legZ + 0.01 * S);
    animGroup.add(modestyPanel);

    const cableTray = markNamedPart(makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(kneeSpanW * 0.72, 0.075 * S, 0.095 * S, 0.012 * S, 0.060 * S, 0.005 * S, { upAxis: '+y' }),
        matRubber
    ));
    cableTray.position.set(kneeCenterX, L.deskH - L.topThick - 0.12 * S, -L.legZ - 0.045 * S);
    animGroup.add(cableTray);

    const rearJunction = makeMesh(
        'desk_rear_junction_box',
        makeRoundedBox(0.14 * S, 0.11 * S, 0.045 * S, 0.008 * S, 1, 2.55),
        matSteel
    );
    rearJunction.position.set(L.pedX, L.pedCenterY + 0.06 * S, -L.pedD * 0.5 - 0.018 * S);
    animGroup.add(rearJunction);

    makeStrutBetween(
        'desk_rear_conduit_pipe',
        [L.pedX - 0.04 * S, L.pedCenterY + 0.06 * S, -L.pedD * 0.5 - 0.028 * S],
        [kneeCenterX + kneeSpanW * 0.30, L.deskH - L.topThick - 0.12 * S, -L.legZ - 0.042 * S],
        0.011 * S,
        matChrome,
        { parent: animGroup, embed: 0.012 * S }
    );

    // ---- 4. Right Steel Pedestal Cabinet (True Recessed Cavity) + Leveling Feet ----
    const pedHousing = markNamedPart(makeMesh(
        'desk_pedestal_housing',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.026 * S, L.pedD * 0.86, 0.008 * S, { face: '+z' }),
        matSteel
    ));
    pedHousing.position.set(L.pedX, L.pedCenterY, 0);
    animGroup.add(pedHousing);

    const pedFootGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.024 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pFoot = makeMesh(`desk_ped_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, pedFootGeo, matRubber);
            pFoot.position.set(L.pedX + sx * (L.pedW * 0.5 - 0.055 * S), 0, sz * (L.pedD * 0.5 - 0.065 * S));
            animGroup.add(pFoot);
        }
    }
    legGeo.dispose();
    footPadGeo.dispose();
    pedFootGeo.dispose();

    // ---- 5. Articulated Top Lockable Drawer (Prismatic Slide) + Interior Props ----
    const topDrawerY = L.pedCenterY + L.pedH * 0.26;
    const drawerTopPivot = markNamedPart(mountPivotAtLocal(
        'drawer_top_pivot',
        animGroup,
        [L.pedX, topDrawerY, L.pedD * 0.5],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerTopOff = makeOffsetGroup(drawerTopPivot, 'drawer_top_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const topDrawerBox = markNamedPart(makeMesh(
        'desk_drawer_top_box',
        makeRecessedPanel(L.drawerW, L.drawerTopH, L.drawerD, 0.018 * S, L.drawerTopH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matSteel
    ));
    topDrawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const topDrawerFront = makeMesh(
        'desk_drawer_top_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.026 * S, L.drawerTopH + 0.016 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matSteel
    );
    topDrawerFront.position.set(0, 0, 0.010 * S);

    const topDrawerPull = makeMesh(
        'desk_drawer_top_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.6)),
        matChrome
    );
    topDrawerPull.position.set(0, 0.012 * S, 0.028 * S);

    const topLockGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.014 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const topLock = makeMesh('desk_drawer_top_lock', topLockGeo, matBrass);
    topLock.rotation.x = Math.PI * 0.5;
    topLock.position.set(L.drawerW * 0.36, 0.036 * S, 0.018 * S);

    const topLabelFrame = makeMesh('desk_drawer_top_label', makeRoundedBox(0.085 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.6), matBrass);
    topLabelFrame.position.set(0, -0.032 * S, 0.024 * S);

    const innerDossier = makeMesh('drawer_inmate_dossier', makeRoundedBox(0.24 * S, 0.018 * S, 0.32 * S, 0.004 * S, 1, 2.6), matDossier);
    innerDossier.position.set(-0.02 * S, -L.drawerTopH * 0.24, -L.drawerD * 0.44);
    innerDossier.rotation.y = 0.05;

    const keyRing = makeMesh('drawer_master_keyring', new THREE.TorusGeometry(0.024 * S, 0.0045 * S, 6, 12), matBrass);
    keyRing.rotation.x = Math.PI * 0.5;
    keyRing.position.set(0.09 * S, -L.drawerTopH * 0.25, -L.drawerD * 0.20);

    const masterKey = makeMesh('drawer_master_key', makeRoundedBox(0.052 * S, 0.006 * S, 0.014 * S, 0.002 * S, 1, 2.6), matBrass);
    masterKey.position.set(0.11 * S, -L.drawerTopH * 0.25, -L.drawerD * 0.16);
    masterKey.rotation.y = -0.35;

    drawerTopOff.add(topDrawerBox, topDrawerFront, topDrawerPull, topLock, topLabelFrame, innerDossier, keyRing, masterKey);
    topLockGeo.dispose();

    // ---- 6. Articulated Bottom File Drawer (Prismatic Slide) ----
    const botDrawerY = L.pedCenterY - L.pedH * 0.18;
    const drawerBotPivot = markNamedPart(mountPivotAtLocal(
        'drawer_bottom_pivot',
        animGroup,
        [L.pedX, botDrawerY, L.pedD * 0.5],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke * 0.85] }, defaultOpenRatio: openAmount * 0.35
        }
    ));
    const drawerBotOff = makeOffsetGroup(drawerBotPivot, 'drawer_bottom_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke * 0.35] });

    const botDrawerBox = markNamedPart(makeMesh(
        'desk_drawer_bot_box',
        makeRecessedPanel(L.drawerW, L.drawerBotH, L.drawerD, 0.018 * S, L.drawerBotH * 0.80, 0.005 * S, { upAxis: '+y' }),
        matSteel
    ));
    botDrawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const botDrawerFront = makeMesh(
        'desk_drawer_bot_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.026 * S, L.drawerBotH + 0.016 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matSteel
    );
    botDrawerFront.position.set(0, 0, 0.010 * S);

    const botDrawerPull = makeMesh(
        'desk_drawer_bot_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.6)),
        matChrome
    );
    botDrawerPull.position.set(0, 0.055 * S, 0.028 * S);

    const botLabelFrame = makeMesh('desk_drawer_bot_label', makeRoundedBox(0.085 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.6), matBrass);
    botLabelFrame.position.set(0, 0.005 * S, 0.024 * S);

    for (let f = 0; f < 3; f++) {
        const folder = makeMesh(`drawer_file_divider_${f + 1}`, makeRoundedBox(L.drawerW * 0.82, L.drawerBotH * 0.62, 0.014 * S, 0.003 * S, 1, 2.6), f === 1 ? matDossier : matPaper);
        folder.position.set(0, -0.01 * S, -L.drawerD * (0.24 + f * 0.22));
        drawerBotOff.add(folder);
    }
    drawerBotOff.add(botDrawerBox, botDrawerFront, botDrawerPull, botLabelFrame);

    // ---- 7. Front Duty Officer Nameplate & Tabletop Props ----
    const plaqueHost = markNamedPart(makeMesh(
        'desk_officer_nameplate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.062 * S, 0.044 * S, 0.006 * S, 2, 2.55)),
        matBrass
    ));
    plaqueHost.position.set(-L.deskW * 0.30, L.deskH + 0.028 * S, L.deskD * 0.35);
    plaqueHost.rotation.y = 0.14;
    animGroup.add(plaqueHost);
    mountSurfaceDecal('decal_officer_plaque', plaqueHost, matDecalPlaque, [0.215 * S, 0.050 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: plaqueHost
    });

    const clipboard = markNamedPart(makeMesh(
        'desk_duty_clipboard',
        makeRoundedBox(0.21 * S, 0.010 * S, 0.28 * S, 0.004 * S, 1, 2.6),
        matSteel
    ));
    clipboard.position.set(-L.deskW * 0.16, L.deskH + 0.012 * S, 0.09 * S);
    clipboard.rotation.y = -0.08 + (rand() - 0.5) * 0.06;
    animGroup.add(clipboard);

    const clipClamp = makeMesh('desk_clipboard_clip', makeRoundedBox(0.082 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.6), matBrass);
    clipClamp.position.set(0, 0.009 * S, -0.115 * S);
    clipboard.add(clipClamp);
    mountSurfaceDecal('decal_shift_roster', clipboard, matDecalRoster, [0.185 * S, 0.23 * S], {
        face: '+y', surfaceOffset: 0.004 * S, offsetUV: [0, -0.012 * S], parent: clipboard
    });

    const mugX = L.deskW * 0.14;
    const mugZ = 0.14 * S;
    const coaster = makeMesh('desk_mug_coaster', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.046 * S, 0.007 * S], [0, 0.007 * S]], 12), matRubber);
    coaster.position.set(mugX, L.deskH, mugZ);
    const mugBody = markNamedPart(makeMesh(
        'desk_coffee_mug',
        makeLatheProfile([
            [0, 0], [L.rMug * 0.92, 0], [L.rMug, 0.012 * S],
            [L.rMug, 0.095 * S], [L.rMug * 0.84, 0.095 * S],
            [L.rMug * 0.82, 0.018 * S], [0, 0.018 * S]
        ], 14),
        matPaper
    ));
    mugBody.position.set(mugX, L.deskH + 0.006 * S, mugZ);
    const mugHandle = makeMesh(
        'desk_mug_handle',
        makeTaperedTube([
            [L.rMug * 0.85, 0.075 * S, 0],
            [L.rMug * 1.48, 0.070 * S, 0],
            [L.rMug * 1.48, 0.028 * S, 0],
            [L.rMug * 0.85, 0.022 * S, 0]
        ], 0.0065 * S, 10, 6),
        matPaper
    );
    mugHandle.position.set(mugX, L.deskH + 0.006 * S, mugZ);
    animGroup.add(coaster, mugBody, mugHandle);

    // ---- 8. Security Console: CCTV Monitor, Cell Intercom & VHF Radio Dock ----
    if (L.hasConsole) {
        const monX = -L.deskW * 0.25;
        const monZ = -L.deskD * 0.24;
        const monGroup = new THREE.Group();
        monGroup.name = 'desk_cctv_assembly';
        monGroup.position.set(monX, L.deskH, monZ);
        monGroup.rotation.y = 0.24;
        animGroup.add(monGroup);

        const monBase = makeMesh('cctv_stand_base', makeRoundedBox(0.18 * S, 0.018 * S, 0.16 * S, 0.007 * S, 2, 2.55), matSteel);
        monBase.position.set(0, 0.009 * S, 0);
        monGroup.add(monBase);

        makeStrutBetween('cctv_stand_post', [0, 0.014 * S, -0.03 * S], [0, 0.23 * S, -0.04 * S], 0.016 * S, matChrome, { parent: monGroup, embed: 0.012 * S });

        const monBezel = markNamedPart(makeMesh(
            'cctv_monitor_bezel',
            makeRecessedPanel(0.42 * S, 0.28 * S, 0.065 * S, 0.024 * S, 0.016 * S, 0.007 * S, { face: '+z' }),
            matSteel
        ));
        monBezel.position.set(0, 0.26 * S, 0.005 * S);
        monBezel.rotation.x = -0.06;
        monGroup.add(monBezel);

        const monScreenBack = makeMesh('cctv_screen_panel', makeRoundedBox(0.365 * S, 0.225 * S, 0.010 * S, 0.002 * S, 1, 2.6), matRubber, false);
        monScreenBack.position.set(0, 0, 0.014 * S);
        monBezel.add(monScreenBack);
        mountSurfaceDecal('decal_cctv_feed', monScreenBack, matDecalCctv, [0.355 * S, 0.215 * S], {
            face: '+z', surfaceOffset: 0.004 * S, parent: monScreenBack
        });

        const monGlass = makeMesh('cctv_screen_glass', makeRoundedBox(0.368 * S, 0.228 * S, 0.004 * S, 0.002 * S, 1, 2.6), matGlass, false);
        monGlass.position.set(0, 0, 0.028 * S);
        monBezel.add(monGlass);

        const monRearVent = makeMesh('cctv_rear_vent', makeRoundedBox(0.24 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.55), matRubber);
        monRearVent.position.set(0, 0, -0.036 * S);
        monBezel.add(monRearVent);

        const monLed = makeMesh('cctv_power_led', makeRoundedBox(0.016 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.6), matGlow, false);
        monLed.position.set(0.16 * S, -0.122 * S, 0.032 * S);
        monBezel.add(monLed);

        // Cell-Block Intercom & Override Control Box
        const icX = 0.08 * S;
        const icZ = -L.deskD * 0.23;
        const icBody = markNamedPart(makeMesh(
            'desk_intercom_console',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.068 * S, 0.15 * S, 0.010 * S, 2, 2.5)),
            matSteel
        ));
        icBody.position.set(icX, L.deskH + 0.032 * S, icZ);
        animGroup.add(icBody);

        const icGrille = makeMesh('intercom_speaker_grille', makeRoundedBox(0.09 * S, 0.008 * S, 0.095 * S, 0.003 * S, 1, 2.6), matRubber);
        icGrille.position.set(-0.048 * S, 0.034 * S, 0.008 * S);
        icBody.add(icGrille);

        const icOverrideBtn = makeMesh('intercom_lockdown_btn', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.016 * S], [0, 0.016 * S]], 10), matAlert, false);
        icOverrideBtn.position.set(0.062 * S, 0.033 * S, 0.022 * S);
        icBody.add(icOverrideBtn);

        const icStatusBar = makeMesh('intercom_status_led', makeRoundedBox(0.065 * S, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.6), matGlow, false);
        icStatusBar.position.set(0.052 * S, 0.035 * S, -0.035 * S);
        icBody.add(icStatusBar);

        makeStrutBetween(
            'intercom_mic_stalk',
            [icX + 0.075 * S, L.deskH + 0.062 * S, icZ - 0.045 * S],
            [icX + 0.045 * S, L.deskH + 0.185 * S, icZ + 0.045 * S],
            0.0055 * S,
            matChrome,
            { parent: animGroup, embed: 0.010 * S }
        );
        const micHead = makeMesh('intercom_mic_capsule', new THREE.SphereGeometry(0.016 * S, 8, 6), matRubber);
        micHead.position.set(icX + 0.042 * S, L.deskH + 0.190 * S, icZ + 0.052 * S);
        animGroup.add(micHead);

        // VHF Security Radio & Charger Dock
        const radX = L.deskW * 0.35;
        const radZ = 0.08 * S;
        const dock = markNamedPart(makeMesh(
            'desk_radio_dock',
            makeRecessedPanel(0.095 * S, 0.048 * S, 0.082 * S, 0.012 * S, 0.032 * S, 0.005 * S, { upAxis: '+y' }),
            matRubber
        ));
        dock.position.set(radX, L.deskH + 0.024 * S, radZ);
        dock.rotation.y = -0.22;
        animGroup.add(dock);

        const radioBody = makeMesh('desk_vhf_radio', makeRoundedBox(0.062 * S, 0.135 * S, 0.038 * S, 0.008 * S, 2, 2.55), matSteel);
        radioBody.position.set(0, 0.058 * S, 0);
        const radioAnt = makeMesh('desk_vhf_antenna', makeLatheProfile([[0, 0], [0.006 * S, 0], [0.003 * S, 0.13 * S], [0, 0.13 * S]], 8), matRubber);
        radioAnt.position.set(-0.016 * S, 0.120 * S, 0);
        const radioLed = makeMesh('desk_radio_charge_led', makeRoundedBox(0.014 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.6), matAlert, false);
        radioLed.position.set(0.024 * S, -0.006 * S, 0.040 * S);
        dock.add(radioBody, radioAnt, radioLed);
    }

    // ---- 9. Industrial Guard Desk Lamp ----
    if (L.hasLamp) {
        const lx = L.deskW * 0.36;
        const lz = -L.deskD * 0.24;
        const lampBase = markNamedPart(makeMesh(
            'desk_lamp_base',
            makeLatheProfile([[0, 0], [0.082 * S, 0], [0.076 * S, 0.024 * S], [0.026 * S, 0.038 * S], [0, 0.038 * S]], 14),
            matSteel
        ));
        lampBase.position.set(lx, L.deskH, lz);
        animGroup.add(lampBase);

        makeStrutBetween('desk_lamp_arm_low', [lx, L.deskH + 0.032 * S, lz], [lx + 0.04 * S, L.deskH + 0.24 * S, lz - 0.04 * S], 0.0095 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('desk_lamp_arm_up', [lx + 0.04 * S, L.deskH + 0.24 * S, lz - 0.04 * S], [lx - 0.07 * S, L.deskH + 0.36 * S, lz + 0.08 * S], 0.0085 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

        const lampJoint = makeMesh('desk_lamp_elbow', new THREE.SphereGeometry(0.018 * S, 8, 6), matBrass);
        lampJoint.position.set(lx + 0.04 * S, L.deskH + 0.24 * S, lz - 0.04 * S);
        animGroup.add(lampJoint);

        const shadeGeo = makeLatheProfile([
            [0, 0.095 * S], [0.028 * S, 0.095 * S], [0.086 * S, 0],
            [0.076 * S, 0], [0.022 * S, 0.082 * S], [0, 0.082 * S]
        ], 14);
        const shade = markNamedPart(makeMesh('desk_lamp_shade', shadeGeo, matShade));
        shade.position.set(lx - 0.08 * S, L.deskH + 0.29 * S, lz + 0.09 * S);
        shade.rotation.set(0.30, 0, 0.24);
        const bulb = makeMesh('desk_lamp_bulb', new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
        bulb.position.set(lx - 0.085 * S, L.deskH + 0.31 * S, lz + 0.095 * S);
        animGroup.add(shade, bulb);
        shadeGeo.dispose();
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [-L.deskW * 0.08, L.deskH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerTopOff, [0, -0.02 * S, -L.drawerD * 0.44], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [-L.deskW * 0.25, L.deskH, -L.deskD * 0.24], [0, 0.24, 0], { accepts: ['prop_small'] });
    addSocket('cup_slot', animGroup, [L.deskW * 0.14, L.deskH, 0.14 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(topMesh, { name: 'col_desk_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedHousing, { name: 'col_desk_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_desk_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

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