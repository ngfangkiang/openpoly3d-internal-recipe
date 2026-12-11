// Asset: office_reception_counter | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Ergonomic two-tier office reception counter with visitor facade, recessed LED reveal,
// brass signage plaque, articulated receptionist workstation, and dual sliding drawers.

export const meta = {
    id: 'office_reception_counter',
    name: 'Office Reception Counter',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reception_counter', 'workstation_desk', 'openable_drawer', 'surface_placement'],
    sceneTags: ['reception', 'counter', 'desk', 'office', 'lobby', 'workstation', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_marble', options: ['oak_marble', 'walnut_obsidian', 'nordic_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.10, min: 1.70, max: 2.50, step: 0.15 },
        hasGlassShield: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak & Terrazzo Lobby', values: { colorway: 'oak_marble', accentColor: '', widthSpan: 2.10, hasGlassShield: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Desk', values: { colorway: 'nordic_frost', accentColor: '', widthSpan: 1.70, hasGlassShield: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Executive Wide Counter', values: { colorway: 'walnut_obsidian', accentColor: '', widthSpan: 2.50, hasGlassShield: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Concierge', values: { colorway: 'walnut_obsidian', accentColor: '#FF9E2C', widthSpan: 2.25, hasGlassShield: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Frost Counter', values: { colorway: 'nordic_frost', accentColor: '#00E5FF', widthSpan: 2.10, hasGlassShield: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_office_chair', 'lobby_waiting_sofa', 'standing_digital_kiosk', 'indoor_planter_divider'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_marble', 'walnut_obsidian', 'nordic_frost'], 'oak_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.70, 2.50, 2.10);
    const hasGlassShield = options.hasGlassShield !== undefined ? Boolean(options.hasGlassShield) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasGlassShield, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_marble: {
            wood: '#A9784B', woodDark: '#7C5330', stone: '#EAE4DA',
            frame: '#2E333B', trim: '#D4A24C', pad: '#3A4A46',
            screenBg: '#162230', glow: '#FF9E2C'
        },
        walnut_obsidian: {
            wood: '#634024', woodDark: '#472D18', stone: '#343A44',
            frame: '#22262E', trim: '#D4A24C', pad: '#4A3628',
            screenBg: '#141B24', glow: '#FFB347'
        },
        nordic_frost: {
            wood: '#D8BE98', woodDark: '#B3966E', stone: '#F2F4F7',
            frame: '#48505C', trim: '#B8C4D0', pad: '#2F6FD6',
            screenBg: '#182636', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
    const L = strictLayout({
        S,
        W: widthSpan * S,
        D: 0.88 * S,
        counterH: 1.08 * S,
        deskH: 0.75 * S,
        toeH: 0.08 * S,
        frontWallD: 0.14 * S,
        wingThick: 0.075 * S,
        counterThick: 0.058 * S,
        counterD: 0.34 * S,
        deskThick: 0.048 * S,
        pedW: 0.44 * S,
        pedD: 0.62 * S,
        drawerW: 0.38 * S,
        drawerH: 0.24 * S,
        drawerD: 0.50 * S,
        drawerStroke: 0.32 * S,
        plaqueW: 0.58 * S,
        plaqueH: 0.20 * S,
        shieldH: 0.34 * S
    });

    const matWood = makeMat('mat_counter_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_counter_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02
    });
    const matStone = makeMat('mat_counter_stone', 'primary_surface', {
        color: pal.stone, roughness: 0.38, metalness: 0.04, microKind: 'stone'
    });
    const matFrame = makeMat('mat_counter_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80
    });
    const matTrim = makeMat('mat_counter_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPad = makeMat('mat_desk_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_privacy_glass', 'glass_clear', {
        color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matPaper = makeMat('mat_brochure_paper', 'cloth_accent', {
        color: '#F5F2EB', roughness: 0.86, metalness: 0.0
    });
    const matGlow = makeMat('mat_counter_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('decal_reception_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#242933';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(42, h * 0.5 - 24, 14, 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RECEPTION', w * 0.53, h * 0.39, w * 0.72);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 26px sans-serif';
        ctx.fillText('VISITOR CHECK-IN  ·  LEVEL 01', w * 0.53, h * 0.70, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.35, transparent: false });

    const matScreenDecal = makeCanvasDecal('decal_checkin_ui', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#23354A';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(20, 14, 18, 18);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOBBY DESK OS  v4.2', 52, 24, w * 0.65);
        ctx.fillStyle = '#1E2D40';
        ctx.fillRect(20, 66, 210, 196);
        ctx.fillRect(246, 66, 246, 110);
        ctx.fillRect(246, 190, 246, 72);
        ctx.fillStyle = '#56A846';
        ctx.fillRect(36, 86, 12, 12);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('GUESTS ON SITE: 14', 58, 92, 160);
        ctx.fillStyle = '#9FB6CE';
        ctx.font = '16px sans-serif';
        ctx.fillText('• A. Tan  — Room 4B', 36, 130, 180);
        ctx.fillText('• M. Lim  — Studio 2', 36, 162, 180);
        ctx.fillText('• R. Devi — Lounge', 36, 194, 180);
        ctx.fillText('• K. Wong — Conf A', 36, 226, 180);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('BADGE PRINTER READY', 264, 96, 210);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(264, 124, 150, 14);
        ctx.fillStyle = '#3B8C5A';
        ctx.fillRect(264, 148, 190, 14);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('09:42 AM  ·  ONLINE', 264, 228, 210);
    }, {
        width: 512, height: 288, roughness: 0.16, metalness: 0.05, transparent: false,
        emissive: '#7CE4FF', emissiveIntensity: nightMode ? 0.85 : 0.30,
        dayEmissive: '#7CE4FF', dayEmissiveIntensity: 0.30,
        nightEmissive: '#7CE4FF', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_wood) matByName.mat_counter_wood.color.set(p.wood);
        if (matByName.mat_counter_wood_dark) matByName.mat_counter_wood_dark.color.set(p.woodDark);
        if (matByName.mat_counter_stone) matByName.mat_counter_stone.color.set(p.stone);
        if (matByName.mat_counter_frame) matByName.mat_counter_frame.color.set(p.frame);
        if (matByName.mat_counter_trim) matByName.mat_counter_trim.color.set(p.trim);
        if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.pad);
        if (matByName.mat_counter_led) {
            matByName.mat_counter_led.color.set(g);
            setDayEmissive(matByName.mat_counter_led, g, 0.22);
            setNightEmissive(matByName.mat_counter_led, g, 1.55);
        }
    });

    // 1. Recessed Floor Toe-Kick Plinth (Continuous Floor Contact)
    const plinthW = L.W - 0.08 * S;
    const plinthD = L.D - 0.08 * S;
    const plinth = markNamedPart(makeMesh(
        'counter_toe_plinth',
        makeRoundedBox(plinthW, L.toeH, plinthD, 0.010 * S, 2, smooth),
        matFrame
    ));
    plinth.position.set(0, L.toeH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTrim = makeMesh(
        'counter_plinth_brass_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(plinthW + 0.012 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5)),
        matTrim
    );
    plinthTrim.position.set(0, L.toeH - 0.012 * S, plinthD * 0.5 + 0.006 * S);
    animGroup.add(plinthTrim);

    // 2. Front Visitor Facade Carcass + Recessed Architectural Bay + Wood Slats
    const frontWallH = L.counterH - L.toeH - L.counterThick + 0.016 * S;
    const frontWallZ = L.D * 0.5 - L.frontWallD * 0.5;
    const frontWall = markNamedPart(makeMesh(
        'counter_front_wall',
        makeRoundedBox(L.W - L.wingThick * 1.6, frontWallH, L.frontWallD, 0.014 * S, 2, smooth),
        matWoodDark
    ));
    frontWall.position.set(0, L.toeH + frontWallH * 0.5 - 0.008 * S, frontWallZ);
    animGroup.add(frontWall);

    const centerBayW = L.plaqueW + 0.28 * S;
    const centerBayH = frontWallH - 0.14 * S;
    const frontCenterPanel = markNamedPart(makeMesh(
        'counter_front_recess_panel',
        makeRecessedPanel(centerBayW, centerBayH, 0.036 * S, 0.035 * S, 0.018 * S, 0.006 * S, { face: '+z' }),
        matStone
    ));
    frontCenterPanel.position.set(0, L.toeH + frontWallH * 0.5 - 0.01 * S, L.D * 0.5 + 0.012 * S);
    animGroup.add(frontCenterPanel);

    const sideBaySpan = (L.W - L.wingThick * 2 - centerBayW) * 0.5 - 0.06 * S;
    const slatCount = Math.max(4, Math.floor(sideBaySpan / (0.056 * S)));
    const slatH = frontWallH - 0.06 * S;
    const slatGeo = makeRoundedBox(0.028 * S, slatH, 0.026 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const startX = sgn * (centerBayW * 0.5 + 0.045 * S);
        const stepX = sideBaySpan / Math.max(1, slatCount);
        for (let i = 0; i < slatCount; i++) {
            const sx = startX + sgn * (i + 0.5) * stepX;
            const slat = makeMesh(`facade_slat_${sgn > 0 ? 'l' : 'r'}_${i}`, slatGeo, matWood);
            slat.position.set(sx, L.toeH + frontWallH * 0.5 - 0.008 * S, L.D * 0.5 + 0.008 * S);
            animGroup.add(slat);
        }
    }
    slatGeo.dispose();

    // 3. Brass Corporate Signage Plaque (Mounted Strictly Proud of Front Center Panel)
    const plaqueFrame = markNamedPart(makeMesh(
        'counter_sign_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.024 * S, 0.007 * S, 2, 2.5)),
        matTrim
    ));
    mountOnBounds(plaqueFrame, frontCenterPanel, '+z', -0.002 * S, [0, 0.06 * S, 0], animGroup);
    mountSurfaceDecal('decal_reception_sign', plaqueFrame, matSignDecal, [L.plaqueW * 0.90, L.plaqueH * 0.82], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 4. Left & Right Full-Height Architectural Wing Returns
    const wingH = L.counterH - L.toeH - L.counterThick + 0.016 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = markNamedPart(makeMesh(
            `counter_wing_${tag}`,
            makeRoundedBox(L.wingThick, wingH, L.D - 0.02 * S, 0.014 * S, 2, smooth),
            matWood
        ));
        wing.position.set(sgn * (L.W * 0.5 - L.wingThick * 0.5), L.toeH + wingH * 0.5 - 0.008 * S, 0);
        const wingAccent = makeMesh(
            `counter_wing_trim_${tag}`,
            makeRoundedBox(0.014 * S, wingH * 0.84, 0.028 * S, 0.004 * S, 1, 2.5),
            matTrim
        );
        wingAccent.position.set(sgn * (L.W * 0.5 + 0.004 * S), L.toeH + wingH * 0.5 - 0.008 * S, L.D * 0.24);
        animGroup.add(wing, wingAccent);
    }

    // 5. Cantilevered Upper Visitor Transaction Ledge + Under-Ledge LED Reveal
    const counterTopZ = L.D * 0.5 - L.counterD * 0.5 + 0.065 * S;
    const counterTop = markNamedPart(makeMesh(
        'counter_transaction_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.05 * S, L.counterThick, L.counterD, 0.018 * S, 2, smooth)),
        matStone
    ));
    counterTop.position.set(0, L.counterH - L.counterThick * 0.5, counterTopZ);
    animGroup.add(counterTop);

    const ledStrip = markNamedPart(makeMesh(
        'counter_under_led_strip',
        makeRoundedBox(L.W - 0.14 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.4),
        matGlow,
        false
    ));
    ledStrip.position.set(0, L.counterH - L.counterThick - 0.012 * S, L.D * 0.5 + 0.024 * S);
    animGroup.add(ledStrip);

    // 6. Inner Ergonomic Receptionist Work Desk (0.75m Height) + Cable Grommet & Rear Tray
    const deskInnerW = L.W - L.wingThick * 2 + 0.02 * S;
    const deskInnerD = L.D - L.frontWallD + 0.01 * S;
    const deskZ = -L.D * 0.5 + deskInnerD * 0.5;
    const deskTop = markNamedPart(makeMesh(
        'reception_work_desk',
        makeRoundedBox(deskInnerW, L.deskThick, deskInnerD, 0.012 * S, 2, smooth),
        matWood
    ));
    deskTop.position.set(0, L.deskH - L.deskThick * 0.5, deskZ);
    animGroup.add(deskTop);

    const rGrommet = 0.036 * S;
    const grommetGeo = makeLatheProfile([[0, 0], [rGrommet, 0], [rGrommet, 0.010 * S], [rGrommet * 0.65, 0.010 * S], [rGrommet * 0.65, 0.004 * S], [0, 0.004 * S]], 12);
    const grommet = makeMesh('desk_cable_grommet', grommetGeo, matFrame);
    grommet.position.set(0.24 * S, L.deskH - 0.002 * S, deskZ + deskInnerD * 0.24);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const cableTray = markNamedPart(makeMesh(
        'desk_under_cable_tray',
        makeRecessedPanel(deskInnerW * 0.42, 0.075 * S, 0.095 * S, 0.012 * S, 0.060 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    cableTray.position.set(0, L.deskH - L.deskThick - 0.055 * S, deskZ + deskInnerD * 0.26);
    animGroup.add(cableTray);

    const deskPad = makeMesh(
        'reception_desk_pad',
        makeRoundedBox(0.68 * S, 0.007 * S, 0.34 * S, 0.003 * S, 1, 2.5),
        matPad
    );
    deskPad.position.set(-0.04 * S, L.deskH + 0.0035 * S, deskZ - 0.12 * S);
    animGroup.add(deskPad);

    // 7. Right-Side (-X) Receptionist Storage Pedestal + Dual Prismatic-Slide Drawers
    const pedH = L.deskH - L.deskThick - L.toeH + 0.016 * S;
    const pedY = L.toeH + pedH * 0.5 - 0.008 * S;
    const pedX = -(L.W * 0.5 - L.wingThick - L.pedW * 0.5 - 0.01 * S);
    const pedZ = -L.D * 0.5 + L.pedD * 0.5 + 0.02 * S;

    const pedCarcass = markNamedPart(makeMesh(
        'pedestal_drawer_housing',
        makeRecessedPanel(L.pedW, pedH, L.pedD, 0.028 * S, L.pedD - 0.04 * S, 0.006 * S, { face: '-z' }),
        matWoodDark
    ));
    pedCarcass.position.set(pedX, pedY, pedZ);
    animGroup.add(pedCarcass);

    const drawerSpecs = [
        { key: 'drawer_top', yOff: 0.145 * S, openFactor: 1.0 },
        { key: 'drawer_bot', yOff: -0.145 * S, openFactor: 0.45 }
    ];
    let drawerTopOff = null;
    for (const dSpec of drawerSpecs) {
        const dPivot = markNamedPart(mountPivotAtLocal(`${dSpec.key}_pivot`, animGroup, [pedX, pedY + dSpec.yOff, -L.D * 0.5 + 0.03 * S], {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [-L.drawerStroke, 0] },
            defaultOpenRatio: openAmount * dSpec.openFactor
        }));
        const dOff = makeOffsetGroup(dPivot, `${dSpec.key}_offset`, { pos: [0, 0, -openAmount * dSpec.openFactor * L.drawerStroke] });
        if (dSpec.key === 'drawer_top') drawerTopOff = dOff;

        const dBox = makeMesh(
            `${dSpec.key}_box`,
            makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
            matWood
        );
        dBox.position.set(0, 0, L.drawerD * 0.5);
        const dFront = makeMesh(
            `${dSpec.key}_front`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.024 * S, L.drawerH + 0.022 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
            matWood
        );
        dFront.position.set(0, 0, -0.008 * S);
        const dPull = makeMesh(
            `${dSpec.key}_pull`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5)),
            matTrim
        );
        dPull.position.set(0, 0.04 * S, -0.026 * S);
        dOff.add(dBox, dFront, dPull);
    }

    // 8. Left-Side (+X) Open Recessed Storage Bay + Office Binders
    const shelfX = L.W * 0.5 - L.wingThick - L.pedW * 0.5 - 0.01 * S;
    const shelfCarcass = markNamedPart(makeMesh(
        'pedestal_shelf_bay',
        makeRecessedPanel(L.pedW, pedH, L.pedD, 0.028 * S, L.pedD - 0.05 * S, 0.006 * S, { face: '-z' }),
        matWoodDark
    ));
    shelfCarcass.position.set(shelfX, pedY, pedZ);
    const midShelf = makeMesh(
        'pedestal_mid_shelf',
        makeRoundedBox(L.pedW - 0.05 * S, 0.024 * S, L.pedD - 0.07 * S, 0.005 * S, 1, 2.5),
        matWood
    );
    midShelf.position.set(shelfX, pedY, pedZ + 0.015 * S);
    animGroup.add(shelfCarcass, midShelf);

    const binderColors = [matPad, matFrame, matTrim];
    for (let i = 0; i < 3; i++) {
        const binder = makeMesh(
            `office_binder_${i}`,
            makeRoundedBox(0.046 * S, 0.24 * S, 0.22 * S, 0.006 * S, 1, 2.4),
            binderColors[i]
        );
        binder.position.set(shelfX - 0.11 * S + i * 0.062 * S, pedY + 0.13 * S, pedZ - 0.04 * S);
        binder.rotation.z = (i === 2 ? -0.08 : 0.02 * (i - 1));
        animGroup.add(binder);
    }

    // 9. Articulated Receptionist Check-In Monitor + Keyboard + Mouse (Back 3/4 Hero Detail)
    const monBase = makeMesh(
        'monitor_stand_base',
        makeRoundedBox(0.18 * S, 0.016 * S, 0.15 * S, 0.006 * S, 2, 2.5),
        matFrame
    );
    monBase.position.set(-0.04 * S, L.deskH + 0.008 * S, deskZ + 0.16 * S);
    animGroup.add(monBase);

    makeStrutBetween(
        'monitor_stand_neck',
        [-0.04 * S, L.deskH + 0.012 * S, deskZ + 0.18 * S],
        [-0.04 * S, L.deskH + 0.24 * S, deskZ + 0.14 * S],
        0.018 * S,
        matFrame,
        { parent: animGroup, embed: 0.012 * S }
    );

    const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_swivel_pivot', animGroup, [-0.04 * S, L.deskH + 0.24 * S, deskZ + 0.13 * S], {
        role: 'monitor_swivel',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-35, 35] }
    }));
    const monW = 0.48 * S, monH = 0.29 * S, monD = 0.028 * S;
    const monitorBody = markNamedPart(makeMesh(
        'reception_monitor_body',
        bakeConvexEdgeHighlight(makeRoundedBox(monW, monH, monD, 0.009 * S, 2, 2.5)),
        matFrame
    ));
    monitorBody.position.set(0, 0.04 * S, -0.015 * S);
    monitorPivot.add(monitorBody);

    mountSurfaceDecal('decal_monitor_screen', monitorBody, matScreenDecal, [monW * 0.92, monH * 0.86], {
        face: '-z', surfaceOffset: 0.0045
    });

    const keyboard = makeMesh(
        'reception_keyboard',
        makeRoundedBox(0.34 * S, 0.014 * S, 0.12 * S, 0.005 * S, 1, 2.5),
        matFrame
    );
    keyboard.position.set(-0.08 * S, L.deskH + 0.014 * S, deskZ - 0.12 * S);
    const mouse = makeMesh(
        'reception_mouse',
        makeRoundedBox(0.062 * S, 0.022 * S, 0.10 * S, 0.012 * S, 2, 2.3),
        matFrame
    );
    mouse.position.set(0.18 * S, L.deskH + 0.016 * S, deskZ - 0.12 * S);
    animGroup.add(keyboard, mouse);

    // 10. Upper Counter Visitor Props: Brass Service Bell + Brochure Stand
    const rBell = 0.048 * S;
    const bellGeo = makeLatheProfile([
        [0, 0], [rBell, 0], [rBell, 0.010 * S],
        [rBell * 0.88, 0.018 * S], [rBell * 0.72, 0.042 * S],
        [rBell * 0.28, 0.058 * S], [0, 0.060 * S]
    ], 14);
    const serviceBell = markNamedPart(makeMesh('visitor_service_bell', bellGeo, matTrim));
    serviceBell.position.set(-L.W * 0.34, L.counterH - 0.003 * S, counterTopZ + 0.02 * S);
    const bellBtnGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.014 * S], [0, 0.016 * S]], 10);
    const bellBtn = makeMesh('visitor_bell_button', bellBtnGeo, matFrame);
    bellBtn.position.set(-L.W * 0.34, L.counterH + 0.056 * S, counterTopZ + 0.02 * S);
    animGroup.add(serviceBell, bellBtn);
    bellGeo.dispose();
    bellBtnGeo.dispose();

    const broX = L.W * 0.34;
    const brochureHolder = markNamedPart(makeMesh(
        'visitor_brochure_stand',
        makeRoundedBox(0.15 * S, 0.16 * S, 0.07 * S, 0.008 * S, 2, 2.5),
        matFrame
    ));
    brochureHolder.position.set(broX, L.counterH + 0.075 * S, counterTopZ - 0.02 * S);
    brochureHolder.rotation.x = -0.18;
    const brochureStack = makeMesh(
        'visitor_brochure_leaflets',
        makeRoundedBox(0.125 * S, 0.18 * S, 0.036 * S, 0.004 * S, 1, 2.4),
        matPaper
    );
    brochureStack.position.set(broX, L.counterH + 0.105 * S, counterTopZ - 0.012 * S);
    brochureStack.rotation.x = -0.18;
    animGroup.add(brochureHolder, brochureStack);

    // 11. Optional Visitor Glass Privacy Shield + Brushed Standoff Mounts
    if (hasGlassShield) {
        const shieldW = L.W * 0.56;
        const shieldZ = counterTopZ + 0.02 * S;
        const shieldY = L.counterH + L.shieldH * 0.5 + 0.028 * S;
        const glassPanel = markNamedPart(makeMesh(
            'visitor_glass_shield',
            makeRoundedBox(shieldW, L.shieldH, 0.012 * S, 0.004 * S, 1, 2.5),
            matGlass,
            false
        ));
        glassPanel.position.set(0, shieldY, shieldZ);
        const topRail = makeMesh(
            'visitor_shield_top_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(shieldW + 0.012 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
            matTrim
        );
        topRail.position.set(0, L.counterH + L.shieldH + 0.032 * S, shieldZ);
        animGroup.add(glassPanel, topRail);

        const rStandoff = 0.016 * S;
        const standoffGeo = makeLatheProfile([[0, 0], [rStandoff, 0], [rStandoff, 0.056 * S], [0, 0.056 * S]], 10);
        for (const sgn of [-1, 1]) {
            const postX = sgn * (shieldW * 0.38);
            const post = makeMesh(`visitor_shield_clamp_${sgn > 0 ? 'l' : 'r'}`, standoffGeo, matTrim);
            post.position.set(postX, L.counterH - 0.004 * S, shieldZ);
            animGroup.add(post);
        }
        standoffGeo.dispose();
    }

    // 12. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, deskZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.counterH, counterTopZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [-0.04 * S, L.deskH, deskZ + 0.16 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });
    if (drawerTopOff) {
        addSocket('interior_socket', drawerTopOff, [0, -0.02 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider([plinth, frontWall, deskTop, pedCarcass, shelfCarcass], {
        name: 'col_counter_main', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider(counterTop, {
        name: 'col_counter_ledge', type: 'box', parentNode: animGroup, layer: 'prop'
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