// Asset: office_reception_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Modern two-tier office reception desk with fluted wood fascia, raised transaction counter,
// outward-opening receptionist drawers/cabinet, cable management, and optional monitor workstation.

export const meta = {
    id: 'office_reception_desk',
    name: 'Office Reception Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reception_counter', 'workstation_desk', 'openable_drawer', 'openable_door', 'surface_placement'],
    sceneTags: ['reception', 'desk', 'counter', 'office', 'lobby', 'workstation', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_ivory', options: ['walnut_ivory', 'nordic_oak', 'obsidian_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.80, max: 2.60, step: 0.20 },
        hasMonitorKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Lobby Hero', values: { colorway: 'walnut_ivory', accentColor: '', widthSpan: 2.20, hasMonitorKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Desk', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.80, hasMonitorKit: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Executive Open Suite', values: { colorway: 'obsidian_brass', accentColor: '', widthSpan: 2.60, hasMonitorKit: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Concierge', values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', widthSpan: 2.40, hasMonitorKit: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Front Desk', values: { colorway: 'nordic_oak', accentColor: '#FF9E2C', widthSpan: 2.00, hasMonitorKit: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_office_chair', 'office_waiting_sofa', 'lobby_directory_kiosk', 'potted_office_monstera'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_ivory', 'nordic_oak', 'obsidian_brass'], 'walnut_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.80, 2.60, 2.20);
    const hasMonitorKit = options.hasMonitorKit !== undefined ? Boolean(options.hasMonitorKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasMonitorKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_ivory: { wood: '#8A5B36', stone: '#EFEAE0', dark: '#2E343E', metal: '#D4A24C', leather: '#4B3A2C', glass: '#B5E2F5', plant: '#3E8E53', glow: '#FFAE42' },
        nordic_oak: { wood: '#CFA97A', stone: '#F4F2EC', dark: '#424A56', metal: '#B8C4D0', leather: '#3B5266', glass: '#CBEAF8', plant: '#4A9C5D', glow: '#FFE59E' },
        obsidian_brass: { wood: '#3F352E', stone: '#363C46', dark: '#1E222A', metal: '#D8A94E', leather: '#2B313B', glass: '#7FC8E8', plant: '#2E7D4A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskD = 0.86 * S;
    const frontWallD = 0.10 * S;
    const wingThick = 0.075 * S;
    const pedW = Math.min(0.46 * S, deskW * 0.23);
    const pedD = 0.56 * S;
    const plinthH = 0.085 * S;
    const deskH = 0.75 * S;
    const topThick = 0.045 * S;
    const surroundH = 1.02 * S;
    const counterH = 0.048 * S;
    const counterRiserH = 0.055 * S;
    const counterTopY = surroundH + counterRiserH + counterH;
    const frontFaceZ = deskD * 0.5;
    const frontWallCenterZ = frontFaceZ - frontWallD * 0.5;
    const frontWallInnerZ = frontFaceZ - frontWallD;
    const rearFaceZ = -deskD * 0.5;
    const workDepth = frontWallInnerZ - rearFaceZ;
    const workCenterZ = (frontWallInnerZ + rearFaceZ) * 0.5;
    const pedH = deskH - topThick - plinthH + 0.008 * S;
    const pedCenterY = plinthH + pedH * 0.5 - 0.004 * S;
    const pedCenterZ = rearFaceZ + pedD * 0.5 + 0.04 * S;
    const pedRightX = -(deskW * 0.5 - wingThick - pedW * 0.5 - 0.012 * S);
    const pedLeftX = deskW * 0.5 - wingThick - pedW * 0.5 - 0.012 * S;

    const L = strictLayout({
        S, deskW, deskD, frontWallD, wingThick, plinthH, deskH, topThick,
        surroundH, counterH, counterRiserH, counterTopY,
        counterW: deskW * 0.74, counterD: 0.34 * S, counterZ: frontFaceZ - 0.14 * S,
        frontFaceZ, frontWallCenterZ, frontWallInnerZ, rearFaceZ,
        workDepth, workCenterZ, workW: deskW - wingThick * 2 + 0.016 * S,
        pedW, pedD, pedH, pedCenterY, pedCenterZ, pedRightX, pedLeftX,
        drawerW: pedW - 0.044 * S, drawerH: 0.145 * S, drawerD: pedD - 0.05 * S,
        drawerStroke: 0.30 * S, trayW: 0.56 * S, trayD: 0.28 * S, trayStroke: 0.22 * S,
        doorW: pedW - 0.040 * S, doorH: pedH - 0.044 * S,
        slatCount: Math.max(9, Math.floor((deskW - 0.36 * S) / (0.11 * S))),
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_rec_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matStone = makeMat('mat_rec_stone', 'stone_mineral', { color: pal.stone, roughness: 0.42, metalness: 0.04 });
    const matDark = makeMat('mat_rec_dark', 'primary_surface', { color: pal.dark, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.80 });
    const matMetal = makeMat('mat_rec_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matLeather = makeMat('mat_rec_leather', 'secondary_trim', { color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matGlass = makeMat('mat_rec_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false });
    const matPlant = makeMat('mat_rec_plant', 'cloth_accent', { color: pal.plant, roughness: 0.78, metalness: 0.02 });
    const matGlow = makeMat('mat_rec_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_rec_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#242933';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(62, h * 0.5, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#242933';
        ctx.fillRect(54, h * 0.5 - 10, 16, 20);
        ctx.fillStyle = '#F6F2E8';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RECEPTION', 104, h * 0.42, w - 128);
        ctx.fillStyle = '#C7B89B';
        ctx.font = '600 20px sans-serif';
        ctx.fillText('VISITOR CHECK-IN  •  LOBBY', 106, h * 0.72, w - 130);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.15, transparent: false });

    const matScreenDecal = makeCanvasDecal('mat_rec_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#121B28';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1C2C42';
        ctx.fillRect(0, 0, w, 40);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOBBY DESK OS  //  ACTIVE', 18, 20, w - 36);
        for (let i = 0; i < 4; i++) {
            const ry = 58 + i * 48;
            ctx.fillStyle = i === 0 ? '#1F3A52' : '#182436';
            ctx.fillRect(18, ry, w * 0.58, 38);
            ctx.fillStyle = i === 0 ? '#5EF2D6' : '#C8D8E8';
            ctx.font = '600 16px sans-serif';
            ctx.fillText(['09:30  GUEST ARRIVAL', '10:15  DESIGN REVIEW', '11:00  COURIER DROP', '13:30  CLIENT TOUR'][i], 30, ry + 19, w * 0.52);
        }
        ctx.fillStyle = '#1A293D';
        ctx.fillRect(w * 0.65, 58, w * 0.31, 182);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.805, 130, 38, 0, Math.PI * 1.55);
        ctx.stroke();
        ctx.fillStyle = '#EEF6FF';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('14 IN', w * 0.805, 132, 70);
        ctx.fillStyle = '#8FAAC2';
        ctx.font = '600 14px sans-serif';
        ctx.fillText('BADGES ISSUED', w * 0.805, 204, 130);
    }, {
        width: 512, height: 288, roughness: 0.16, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.32,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matTabletDecal = makeCanvasDecal('mat_rec_tablet_decal', (ctx, w, h) => {
        ctx.fillStyle = '#182330';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(22, 24, w - 44, 6);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WELCOME', w * 0.5, 72, w - 36);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(44, 112, w - 88, 46);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('TAP TO SIGN IN', w * 0.5, 135, w - 100);
    }, {
        width: 256, height: 192, roughness: 0.16, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.80 : 0.25,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.80
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rec_wood) matByName.mat_rec_wood.color.set(p.wood);
        if (matByName.mat_rec_stone) matByName.mat_rec_stone.color.set(p.stone);
        if (matByName.mat_rec_dark) matByName.mat_rec_dark.color.set(p.dark);
        if (matByName.mat_rec_metal) matByName.mat_rec_metal.color.set(p.metal);
        if (matByName.mat_rec_leather) matByName.mat_rec_leather.color.set(p.leather);
        if (matByName.mat_rec_glass) matByName.mat_rec_glass.color.set(p.glass);
        if (matByName.mat_rec_plant) matByName.mat_rec_plant.color.set(p.plant);
        if (matByName.mat_rec_glow) {
            matByName.mat_rec_glow.color.set(g);
            setDayEmissive(matByName.mat_rec_glow, g, 0.28);
            setNightEmissive(matByName.mat_rec_glow, g, 1.45);
        }
        if (matByName.mat_rec_screen_decal) {
            setDayEmissive(matByName.mat_rec_screen_decal, '#FFFFFF', 0.32);
            setNightEmissive(matByName.mat_rec_screen_decal, '#FFFFFF', 0.95);
        }
        if (matByName.mat_rec_tablet_decal) {
            setDayEmissive(matByName.mat_rec_tablet_decal, '#FFFFFF', 0.25);
            setNightEmissive(matByName.mat_rec_tablet_decal, '#FFFFFF', 0.80);
        }
    });

    // ---- Primary Structure: Grounded Plinth, Front Fascia, Side Wings & Worktop ----
    const plinth = markNamedPart(makeMesh('desk_plinth_base', makeRoundedBox(L.deskW - 0.08 * S, L.plinthH, L.deskD - 0.09 * S, 0.012 * S, 2, L.smooth), matDark));
    plinth.position.set(0, L.plinthH * 0.5, -0.015 * S);
    animGroup.add(plinth);

    const toeKickLed = makeMesh('desk_toekick_led', makeRoundedBox(L.deskW - 0.22 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    toeKickLed.position.set(0, L.plinthH - 0.008 * S, L.frontFaceZ - 0.056 * S);
    animGroup.add(toeKickLed);

    const frontWallH = L.surroundH - L.plinthH + 0.008 * S;
    const frontWall = markNamedPart(makeMesh('desk_front_fascia', makeRecessedPanel(L.deskW, frontWallH, L.frontWallD, 0.085 * S, 0.032 * S, 0.010 * S, { face: '+z' }), matStone));
    frontWall.position.set(0, L.plinthH + frontWallH * 0.5 - 0.004 * S, L.frontWallCenterZ);
    animGroup.add(frontWall);

    const slatBayW = L.deskW - 0.26 * S;
    const slatH = frontWallH - 0.20 * S;
    const slatW = 0.036 * S;
    const slatD = 0.026 * S;
    const slatGeo = makeRoundedBox(slatW, slatH, slatD, 0.007 * S, 1, 2.4);
    for (let i = 0; i < L.slatCount; i++) {
        const t = L.slatCount > 1 ? i / (L.slatCount - 1) : 0.5;
        const sx = (t - 0.5) * (slatBayW - slatW);
        const slat = makeMesh(`desk_front_slat_${i + 1}`, slatGeo, matWood);
        slat.position.set(sx, L.plinthH + frontWallH * 0.5 - 0.004 * S, L.frontFaceZ - 0.022 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const brassTrimTop = makeMesh('desk_front_brass_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW - 0.04 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5)), matMetal);
    brassTrimTop.position.set(0, L.surroundH - 0.035 * S, L.frontFaceZ + 0.004 * S);
    animGroup.add(brassTrimTop);

    const plaqueW = Math.min(0.76 * S, L.deskW * 0.36);
    const plaqueH = 0.23 * S;
    const plaqueFrame = markNamedPart(makeMesh('desk_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.026 * S, 0.008 * S, 2, 2.5)), matMetal));
    mountOnBounds(plaqueFrame, frontWall, '+z', 0.004 * S, [0, 0.06 * S, 0], animGroup);
    mountSurfaceDecal('desk_front_plaque_decal', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = markNamedPart(makeMesh(`desk_side_wing_${tag}`, makeRoundedBox(L.wingThick, L.surroundH, L.deskD - 0.02 * S, 0.014 * S, 2, L.smooth), matWood));
        wing.position.set(sgn * (L.deskW * 0.5 - L.wingThick * 0.5), L.surroundH * 0.5, -0.006 * S);
        const sideAccent = makeMesh(`desk_side_inlay_${tag}`, makeRoundedBox(0.014 * S, L.surroundH - 0.16 * S, L.deskD * 0.56, 0.004 * S, 1, 2.5), matStone);
        sideAccent.position.set(sgn * (L.deskW * 0.5 + 0.002 * S), L.surroundH * 0.5 + 0.02 * S, 0.02 * S);
        animGroup.add(wing, sideAccent);
    }

    const worktop = markNamedPart(makeMesh('desk_worktop', makeRoundedBox(L.workW, L.topThick, L.workDepth + 0.02 * S, 0.012 * S, 2, L.smooth), matWood));
    worktop.position.set(0, L.deskH - L.topThick * 0.5, L.workCenterZ);
    animGroup.add(worktop);

    const modestyPanel = makeMesh('desk_rear_modesty', makeRecessedPanel(L.workW - L.pedW * 2 - 0.06 * S, L.deskH - L.topThick - L.plinthH - 0.08 * S, 0.032 * S, 0.026 * S, 0.014 * S, 0.005 * S, { face: '-z' }), matWood);
    modestyPanel.position.set(0, L.plinthH + (L.deskH - L.topThick - L.plinthH) * 0.5, L.frontWallInnerZ - 0.022 * S);
    const cableTray = markNamedPart(makeMesh('desk_cable_tray', makeRecessedPanel(L.workW * 0.44, 0.072 * S, 0.095 * S, 0.010 * S, 0.056 * S, 0.004 * S, { upAxis: '+y' }), matDark));
    cableTray.position.set(0, L.deskH - L.topThick - 0.078 * S, L.frontWallInnerZ - 0.095 * S);
    const rGrommet = 0.034 * S;
    const grommetGeo = makeLatheProfile([[0, 0], [rGrommet, 0], [rGrommet, 0.010 * S], [rGrommet * 0.72, 0.012 * S], [0, 0.012 * S]], 12);
    const grommet = makeMesh('desk_cable_grommet', grommetGeo, matMetal);
    grommet.position.set(-0.22 * S, L.deskH - 0.002 * S, L.frontWallInnerZ - 0.11 * S);
    animGroup.add(modestyPanel, cableTray, grommet);
    grommetGeo.dispose();

    // ---- Raised Visitor Transaction Counter & Cove Lighting ----
    const riserGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.014 * S, L.counterRiserH * 0.25], [0.014 * S, L.counterRiserH * 0.78], [0.022 * S, L.counterRiserH], [0, L.counterRiserH]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riser = makeMesh(`counter_riser_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, riserGeo, matMetal);
            riser.position.set(sx * (L.counterW * 0.40), L.surroundH - 0.006 * S, L.counterZ + sz * 0.065 * S);
            animGroup.add(riser);
        }
    }
    riserGeo.dispose();

    const transactionCounter = markNamedPart(makeMesh('desk_transaction_counter', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.014 * S, 2, L.smooth)), matStone));
    transactionCounter.position.set(0, L.counterTopY - L.counterH * 0.5, L.counterZ);
    const counterCoveLed = makeMesh('counter_cove_led', makeRoundedBox(L.counterW - 0.12 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
    counterCoveLed.position.set(0, L.counterTopY - L.counterH - 0.004 * S, L.counterZ + L.counterD * 0.34);
    const privacyGlass = makeMesh('counter_privacy_glass', makeRoundedBox(L.counterW * 0.56, 0.095 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlass, false);
    privacyGlass.position.set(0, L.counterTopY + 0.044 * S, L.counterZ - L.counterD * 0.44);
    const glassClampL = makeMesh('counter_glass_clamp_l', makeRoundedBox(0.032 * S, 0.034 * S, 0.026 * S, 0.005 * S, 1, 2.5), matMetal);
    glassClampL.position.set(L.counterW * 0.22, L.counterTopY + 0.012 * S, L.counterZ - L.counterD * 0.44);
    const glassClampR = makeMesh('counter_glass_clamp_r', makeRoundedBox(0.032 * S, 0.034 * S, 0.026 * S, 0.005 * S, 1, 2.5), matMetal);
    glassClampR.position.set(-L.counterW * 0.22, L.counterTopY + 0.012 * S, L.counterZ - L.counterD * 0.44);
    animGroup.add(transactionCounter, counterCoveLed, privacyGlass, glassClampL, glassClampR);

    // ---- Visitor Counter Props: Brass Bell, Check-In Tablet, Asymmetric Succulent Planter ----
    const rBell = 0.046 * S;
    const bellGeo = makeLatheProfile([[0, 0], [rBell, 0], [rBell, 0.012 * S], [rBell * 0.92, 0.024 * S], [rBell * 0.62, 0.046 * S], [rBell * 0.16, 0.056 * S], [rBell * 0.16, 0.068 * S], [rBell * 0.24, 0.072 * S], [0, 0.074 * S]], 14);
    const bellMesh = makeMesh('visitor_service_bell', bellGeo, matMetal);
    bellMesh.position.set(L.counterW * 0.34, L.counterTopY - 0.002 * S, L.counterZ + 0.02 * S);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const tabletStand = makeMesh('visitor_tablet_stand', makeRoundedBox(0.11 * S, 0.018 * S, 0.10 * S, 0.005 * S, 1, 2.5), matDark);
    tabletStand.position.set(-L.counterW * 0.31, L.counterTopY + 0.007 * S, L.counterZ + 0.01 * S);
    const tabletBody = makeMesh('visitor_tablet_body', makeRoundedBox(0.21 * S, 0.15 * S, 0.014 * S, 0.006 * S, 2, 2.5), matDark);
    tabletBody.position.set(-L.counterW * 0.31, L.counterTopY + 0.088 * S, L.counterZ + 0.006 * S);
    tabletBody.rotation.x = -0.34;
    animGroup.add(tabletStand, tabletBody);
    mountSurfaceDecal('visitor_tablet_decal', tabletBody, matTabletDecal, [0.186 * S, 0.126 * S], { face: '+z', surfaceOffset: 0.004 * S });

    const rPot = 0.068 * S;
    const potGeo = makeLatheProfile([[0, 0], [rPot * 0.74, 0], [rPot, 0.11 * S], [rPot * 0.88, 0.115 * S], [0, 0.115 * S]], 12);
    const potMesh = makeMesh('lobby_planter_pot', potGeo, matStone);
    potMesh.position.set(-(L.deskW * 0.5 - 0.14 * S), L.surroundH - 0.004 * S, L.frontWallCenterZ + 0.01 * S);
    const foliageMesh = makeMesh('lobby_planter_foliage', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.4, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 17 }), matPlant);
    foliageMesh.position.set(-(L.deskW * 0.5 - 0.14 * S), L.surroundH + 0.145 * S, L.frontWallCenterZ + 0.01 * S);
    animGroup.add(potMesh, foliageMesh);
    potGeo.dispose();

    // ---- Rear Right Pedestal (-X): Two Sliding Prismatic Drawers (Opening Toward -Z) ----
    const pedRightBox = markNamedPart(makeMesh('desk_pedestal_r', makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.022 * S, L.pedD * 0.86, 0.006 * S, { face: '-z' }), matWood));
    pedRightBox.position.set(L.pedRightX, L.pedCenterY, L.pedCenterZ);
    animGroup.add(pedRightBox);

    const drawerTopY = L.pedCenterY + L.pedH * 0.25;
    const drawerBotY = L.pedCenterY - L.pedH * 0.23;
    const drawerRearZ = L.pedCenterZ - L.pedD * 0.5 + 0.014 * S;

    const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [L.pedRightX, drawerTopY, drawerRearZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerTopOff = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const dTopBox = markNamedPart(makeMesh('drawer_top_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    dTopBox.position.set(0, 0, L.drawerD * 0.5);
    const dTopFront = makeMesh('drawer_top_front', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.016 * S, L.pedH * 0.44, 0.022 * S, 0.006 * S, 2, 2.5)), matWood);
    dTopFront.position.set(0, 0, -0.008 * S);
    const dTopPull = makeMesh('drawer_top_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matMetal);
    dTopPull.position.set(0, 0.03 * S, -0.025 * S);
    drawerTopOff.add(dTopBox, dTopFront, dTopPull);

    const drawerBotPivot = markNamedPart(mountPivotAtLocal('drawer_bot_pivot', animGroup, [L.pedRightX, drawerBotY, drawerRearZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount * 0.45
    }));
    const drawerBotOff = makeOffsetGroup(drawerBotPivot, 'drawer_bot_offset', { pos: [0, 0, -openAmount * 0.45 * L.drawerStroke] });
    const dBotBox = makeMesh('drawer_bot_box', makeRecessedPanel(L.drawerW, L.drawerH * 1.15, L.drawerD, 0.018 * S, L.drawerH * 0.88, 0.005 * S, { upAxis: '+y' }), matWood);
    dBotBox.position.set(0, 0, L.drawerD * 0.5);
    const dBotFront = makeMesh('drawer_bot_front', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.016 * S, L.pedH * 0.46, 0.022 * S, 0.006 * S, 2, 2.5)), matWood);
    dBotFront.position.set(0, 0, -0.008 * S);
    const dBotPull = makeMesh('drawer_bot_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matMetal);
    dBotPull.position.set(0, 0.04 * S, -0.025 * S);
    drawerBotOff.add(dBotBox, dBotFront, dBotPull);

    // ---- Rear Center Sliding Keyboard/Pen Tray (Opening Toward -Z) ----
    const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [0, L.deskH - L.topThick - 0.034 * S, L.rearFaceZ + 0.05 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.trayStroke, 0] }, defaultOpenRatio: openAmount * 0.65
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, -openAmount * 0.65 * L.trayStroke] });
    const trayMesh = makeMesh('desk_keyboard_tray', makeRecessedPanel(L.trayW, 0.034 * S, L.trayD, 0.016 * S, 0.020 * S, 0.004 * S, { upAxis: '+y' }), matDark);
    trayMesh.position.set(0, 0, L.trayD * 0.5);
    const trayLip = makeMesh('desk_keyboard_tray_lip', makeRoundedBox(0.14 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matMetal);
    trayLip.position.set(0, -0.002 * S, -0.008 * S);
    trayOff.add(trayMesh, trayLip);

    // ---- Rear Left Pedestal (+X): Recessed Storage Cabinet + Outward-Swinging Rear Door ----
    const pedLeftBox = markNamedPart(makeMesh('desk_pedestal_l', makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.022 * S, L.pedD * 0.86, 0.006 * S, { face: '-z' }), matWood));
    pedLeftBox.position.set(L.pedLeftX, L.pedCenterY, L.pedCenterZ);
    const pedLeftShelf = makeMesh('desk_pedestal_l_shelf', makeRoundedBox(L.pedW - 0.056 * S, 0.020 * S, L.pedD - 0.09 * S, 0.004 * S, 1, 2.5), matWood);
    pedLeftShelf.position.set(L.pedLeftX, L.pedCenterY, L.pedCenterZ + 0.02 * S);
    animGroup.add(pedLeftBox, pedLeftShelf);

    const doorHingeX = L.pedLeftX + L.doorW * 0.5;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.pedCenterY, drawerRearZ - 0.004 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.48, 0] });
    const doorPanel = makeMesh('desk_cabinet_door_l', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.022 * S, 0.006 * S, 2, 2.5)), matWood);
    doorPanel.position.set(-L.doorW * 0.5, 0, 0);
    const doorHandle = makeMesh('desk_cabinet_handle_l', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.13 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matMetal);
    doorHandle.position.set(-L.doorW + 0.042 * S, 0.08 * S, -0.020 * S);
    doorOff.add(doorPanel, doorHandle);

    // ---- Receptionist Desk Mat & Optional Workstation Monitor Kit (Facing -Z) ----
    const deskMat = makeMesh('worktop_leather_pad', makeRoundedBox(0.68 * S, 0.006 * S, 0.34 * S, 0.003 * S, 1, 2.5), matLeather);
    deskMat.position.set(0, L.deskH + 0.003 * S, L.workCenterZ - 0.06 * S);
    animGroup.add(deskMat);

    if (hasMonitorKit) {
        const monX = 0.02 * S;
        const monZ = L.frontWallInnerZ - 0.16 * S;
        const monBase = makeMesh('monitor_stand_base', makeRoundedBox(0.20 * S, 0.016 * S, 0.16 * S, 0.006 * S, 2, 2.5), matMetal);
        monBase.position.set(monX, L.deskH + 0.008 * S, monZ);
        animGroup.add(monBase);
        makeStrutBetween('monitor_stand_neck', [monX, L.deskH + 0.012 * S, monZ + 0.03 * S], [monX, L.deskH + 0.25 * S, monZ + 0.05 * S], 0.016 * S, matMetal, { parent: animGroup });
        const monBody = markNamedPart(makeMesh('reception_monitor_body', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.31 * S, 0.026 * S, 0.010 * S, 2, 2.5)), matDark));
        monBody.position.set(monX, L.deskH + 0.28 * S, monZ + 0.02 * S);
        monBody.rotation.x = 0.08;
        animGroup.add(monBody);
        mountSurfaceDecal('reception_monitor_screen', monBody, matScreenDecal, [0.50 * S, 0.275 * S], { face: '-z', surfaceOffset: 0.004 * S });

        const kb = makeMesh('reception_keyboard', makeRoundedBox(0.36 * S, 0.016 * S, 0.13 * S, 0.005 * S, 1, 2.5), matDark);
        kb.position.set(monX, L.deskH + 0.014 * S, L.workCenterZ - 0.07 * S);
        kb.rotation.x = 0.06;
        const mouse = makeMesh('reception_mouse', makeRoundedBox(0.062 * S, 0.028 * S, 0.102 * S, 0.014 * S, 2, 2.3), matDark);
        mouse.position.set(monX + 0.25 * S, L.deskH + 0.018 * S, L.workCenterZ - 0.08 * S);

        const phoneX = -L.deskW * 0.24;
        const phoneZ = L.workCenterZ + 0.06 * S;
        const phoneBase = makeMesh('reception_voip_base', makeRoundedBox(0.17 * S, 0.056 * S, 0.15 * S, 0.008 * S, 2, 2.5), matDark);
        phoneBase.position.set(phoneX, L.deskH + 0.028 * S, phoneZ);
        phoneBase.rotation.y = 0.22;
        const phoneHandset = makeMesh('reception_voip_handset', makeRoundedBox(0.044 * S, 0.032 * S, 0.165 * S, 0.012 * S, 2, 2.4), matDark);
        phoneHandset.position.set(phoneX - 0.046 * S, L.deskH + 0.062 * S, phoneZ + 0.008 * S);
        phoneHandset.rotation.set(0.24, 0.22, 0);
        animGroup.add(kb, mouse, phoneBase, phoneHandset);
    }

    // ---- Strongly-Bound Sockets & Analytical Collider ----
    addSocket('tabletop_center', animGroup, [0, L.deskH, L.workCenterZ], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.counterTopY, L.counterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [0.02 * S, L.deskH, L.frontWallInnerZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });
    addSocket('interior_socket', drawerTopOff, [0, -0.015 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_reception_desk', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}