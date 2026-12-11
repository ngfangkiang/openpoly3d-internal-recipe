// Asset: front_desk_counter | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'front_desk_counter',
    name: 'Front Desk Counter',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reception_counter', 'workstation_desk', 'openable_drawer', 'openable_door', 'surface_placement'],
    sceneTags: ['front_desk', 'reception', 'counter', 'furniture', 'office', 'lobby', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_marble', options: ['walnut_marble', 'oak_terrazzo', 'obsidian_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.90, min: 1.60, max: 2.30, step: 0.10 },
        counterSetup: { type: 'select', group: 'structure', default: 'full_reception', options: ['full_reception', 'terminal_only', 'minimal_lobby'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut & Marble Lobby', values: { colorway: 'walnut_marble', accentColor: '', widthSpan: 1.90, counterSetup: 'full_reception', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Desk', values: { colorway: 'oak_terrazzo', accentColor: '', widthSpan: 1.60, counterSetup: 'minimal_lobby', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Executive Open', values: { colorway: 'obsidian_brass', accentColor: '', widthSpan: 2.30, counterSetup: 'full_reception', openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Concierge', values: { colorway: 'obsidian_brass', accentColor: '#FF9E2C', widthSpan: 1.90, counterSetup: 'terminal_only', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Oak Concierge', values: { colorway: 'oak_terrazzo', accentColor: '#00E5FF', widthSpan: 2.10, counterSetup: 'terminal_only', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lobby_lounge_chair', 'modular_waiting_sofa', 'executive_office_chair', 'standing_sign_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_marble', 'oak_terrazzo', 'obsidian_brass'], 'walnut_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.30, 1.90);
    const counterSetup = pick(options.counterSetup, ['full_reception', 'terminal_only', 'minimal_lobby'], 'full_reception');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, counterSetup, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_marble: {
            wood: '#7A4F2B', woodDark: '#56361D', stone: '#EDE6DA', plinth: '#2E333B',
            trim: '#D4A24C', frame: '#3A414A', pad: '#2E4742', foliage: '#3B8C5A',
            pot: '#F2E8DC', glow: '#FF9E2C', signBg: '#232830', signFg: '#E6C27A'
        },
        oak_terrazzo: {
            wood: '#C89E6E', woodDark: '#9A7248', stone: '#F4F1EC', plinth: '#4A5260',
            trim: '#B8C4D0', frame: '#3E4652', pad: '#2F6FD6', foliage: '#4DA167',
            pot: '#D98E73', glow: '#FFF2A6', signBg: '#323A46', signFg: '#F4F1EC'
        },
        obsidian_brass: {
            wood: '#343A44', woodDark: '#23272F', stone: '#D8DCE2', plinth: '#1E2229',
            trim: '#D8A852', frame: '#282D36', pad: '#8E3540', foliage: '#2E6F40',
            pot: '#C8B89E', glow: '#00E5FF', signBg: '#191D24', signFg: '#E6C27A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTerminal = counterSetup === 'full_reception' || counterSetup === 'terminal_only';
    const hasGlassShield = counterSetup === 'full_reception';

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.75 * S,
        counterH: 1.08 * S,
        deskD: 0.78 * S,
        plinthH: 0.09 * S,
        wallThick: 0.065 * S,
        topThick: 0.048 * S,
        ledgeThick: 0.052 * S,
        ledgeD: 0.30 * S,
        ledgeZ: 0.78 * S * 0.5 - 0.11 * S,
        pedW: clamp(widthSpan * 0.26, 0.42, 0.54, 0.46) * S,
        pedD: 0.54 * S,
        drawerH: 0.145 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S,
        smooth: roleProfile.smoothness || 2.45,
        hasTerminal: hasTerminal ? 1 : 0,
        hasGlassShield: hasGlassShield ? 1 : 0
    });

    const matWood = makeMat('mat_counter_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_counter_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matStone = makeMat('mat_counter_stone', 'stone_mineral', { color: pal.stone, roughness: 0.34, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.28 });
    const matPlinth = makeMat('mat_counter_plinth', 'secondary_trim', { color: pal.plinth, roughness: 0.84, metalness: 0.04 });
    const matTrim = makeMat('mat_counter_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFrame = makeMat('mat_counter_frame', 'metal_hardware', { color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matPad = makeMat('mat_counter_pad', 'cloth_accent', { color: pal.pad, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matPot = makeMat('mat_counter_pot', 'primary_surface', { color: pal.pot, roughness: 0.46, metalness: 0.02 });
    const matFoliage = makeMat('mat_counter_foliage', 'organic_skin', { color: pal.foliage, roughness: 0.62, metalness: 0.02 });
    const matPaper = makeMat('mat_counter_paper', 'primary_surface', { color: '#F7F4EC', roughness: 0.86, metalness: 0.01 });
    const matGlass = makeMat('mat_counter_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_counter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_counter_sign', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.signFg;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.signFg;
        ctx.beginPath();
        ctx.arc(64, h * 0.5, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.signBg;
        ctx.beginPath();
        ctx.arc(64, h * 0.5, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.signFg;
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RECEPTION', w * 0.56, h * 0.52, w * 0.72);
    }, {
        width: 512, height: 192, roughness: 0.38, metalness: 0.15, transparent: false,
        dayEmissive: pal.signFg, dayEmissiveIntensity: 0.05,
        nightEmissive: pal.signFg, nightEmissiveIntensity: 0.35
    });

    const matScreenDecal = makeCanvasDecal('mat_counter_screen', (ctx, w, h) => {
        ctx.fillStyle = '#131A24';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1D2939';
        ctx.fillRect(0, 0, w, 52);
        ctx.fillStyle = glowHex;
        ctx.fillRect(18, 16, 110, 20);
        ctx.fillStyle = '#DCE6F2';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('CHECK-IN DESK', w - 20, 34, 220);
        for (let i = 0; i < 4; i++) {
            const ry = 76 + i * 54;
            ctx.fillStyle = i === 0 ? '#243447' : '#1B2532';
            ctx.fillRect(20, ry, w - 40, 40);
            ctx.fillStyle = i === 0 ? '#38BDF8' : '#56A846';
            ctx.fillRect(30, ry + 12, 16, 16);
            ctx.fillStyle = '#C8D4E2';
            ctx.fillRect(60, ry + 14, 180 + (i % 2) * 60, 12);
            ctx.fillStyle = '#7E8FA6';
            ctx.fillRect(w - 110, ry + 14, 74, 12);
        }
    }, {
        width: 512, height: 320, roughness: 0.14, metalness: 0.08, transparent: false,
        dayEmissive: '#6EC8FF', dayEmissiveIntensity: 0.30,
        nightEmissive: '#6EC8FF', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_wood) matByName.mat_counter_wood.color.set(p.wood);
        if (matByName.mat_counter_wood_dark) matByName.mat_counter_wood_dark.color.set(p.woodDark);
        if (matByName.mat_counter_stone) matByName.mat_counter_stone.color.set(p.stone);
        if (matByName.mat_counter_plinth) matByName.mat_counter_plinth.color.set(p.plinth);
        if (matByName.mat_counter_trim) matByName.mat_counter_trim.color.set(p.trim);
        if (matByName.mat_counter_frame) matByName.mat_counter_frame.color.set(p.frame);
        if (matByName.mat_counter_pad) matByName.mat_counter_pad.color.set(p.pad);
        if (matByName.mat_counter_pot) matByName.mat_counter_pot.color.set(p.pot);
        if (matByName.mat_counter_foliage) matByName.mat_counter_foliage.color.set(p.foliage);
        if (matByName.mat_counter_glow) {
            matByName.mat_counter_glow.color.set(g);
            setDayEmissive(matByName.mat_counter_glow, g, 0.22);
            setNightEmissive(matByName.mat_counter_glow, g, 1.55);
        }
    });

    const halfW = L.deskW * 0.5;
    const halfD = L.deskD * 0.5;
    const shellH = L.counterH - L.plinthH - L.ledgeThick;
    const shellCenterY = L.plinthH + shellH * 0.5;

    // 1. Recessed Toe-Kick Plinth & Localized Under-Counter LED Accent
    const plinthMesh = markNamedPart(makeMesh('counter_plinth_base', makeRoundedBox(L.deskW - 0.08 * S, L.plinthH, L.deskD - 0.08 * S, 0.012 * S, 2, L.smooth), matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, -0.015 * S);
    animGroup.add(plinthMesh);

    const underGlow = makeMesh('counter_underglow_strip', makeRoundedBox(L.deskW - 0.14 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5), matGlow, false);
    underGlow.position.set(0, L.plinthH + 0.006 * S, halfD - 0.045 * S);
    animGroup.add(underGlow);

    // 2. Front Wrap-Around Modesty Shell & Side Cheek Walls
    const frontCore = markNamedPart(makeMesh('counter_front_shell', makeRoundedBox(L.deskW - 0.012 * S, shellH + 0.012 * S, L.wallThick, 0.014 * S, 2, L.smooth), matWood));
    frontCore.position.set(0, shellCenterY, halfD - L.wallThick * 0.5);
    animGroup.add(frontCore);

    const frontKickTrim = makeMesh('counter_front_brass_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.008 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matTrim);
    frontKickTrim.position.set(0, L.plinthH + 0.018 * S, halfD + 0.004 * S);
    animGroup.add(frontKickTrim);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(`counter_side_wall_${tag}`, makeRoundedBox(L.wallThick, shellH + 0.012 * S, L.deskD - 0.02 * S, 0.014 * S, 2, L.smooth), matWood));
        sideWall.position.set(sgn * (halfW - L.wallThick * 0.5), shellCenterY, -0.006 * S);
        const sideTrim = makeMesh(`counter_side_trim_${tag}`, makeRoundedBox(0.014 * S, 0.022 * S, L.deskD - 0.08 * S, 0.005 * S, 1, 2.5), matTrim);
        sideTrim.position.set(sgn * (halfW + 0.004 * S), L.plinthH + 0.018 * S, -0.01 * S);
        animGroup.add(sideWall, sideTrim);
    }

    // 3. Front Visitor Facade: 3 Recessed Wainscoting Bays + Vertical Accent Slats + Reception Plaque
    const bayGap = 0.045 * S;
    const bayW = (L.deskW - 0.16 * S - bayGap * 2) / 3;
    const bayH = shellH - 0.14 * S;
    const bayDepth = 0.032 * S;
    let centerBayMesh = null;
    for (let i = -1; i <= 1; i++) {
        const bx = i * (bayW + bayGap);
        const bayMesh = markNamedPart(makeMesh(`counter_front_bay_${i + 2}`, makeRecessedPanel(bayW, bayH, bayDepth, 0.036 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }), matWoodDark));
        bayMesh.position.set(bx, shellCenterY + 0.01 * S, halfD + bayDepth * 0.5 - 0.006 * S);
        animGroup.add(bayMesh);
        if (i === 0) centerBayMesh = bayMesh;
    }

    for (const sx of [-1, 1]) {
        const dividerX = sx * (bayW * 0.5 + bayGap * 0.5);
        const slat = makeMesh(`counter_front_slat_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, bayH + 0.02 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matTrim);
        slat.position.set(dividerX, shellCenterY + 0.01 * S, halfD + 0.012 * S);
        animGroup.add(slat);
    }

    const plaqueW = Math.min(bayW * 0.86, 0.54 * S);
    const plaqueH = 0.19 * S;
    const plaqueFrame = markNamedPart(makeMesh('counter_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, 2.5)), matTrim));
    mountOnBounds(plaqueFrame, centerBayMesh, '+z', 0.002 * S, [0, 0.06 * S, 0], animGroup);
    mountSurfaceDecal('counter_front_sign_decal', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Raised Visitor Transaction Ledge (+Z) & Ergonomic Staff Worktop (-Z)
    const ledgeMesh = markNamedPart(makeMesh('counter_transaction_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.06 * S, L.ledgeThick, L.ledgeD, 0.016 * S, 2, L.smooth)), matStone));
    ledgeMesh.position.set(0, L.counterH - L.ledgeThick * 0.5, L.ledgeZ);
    animGroup.add(ledgeMesh);

    const ledgeUnderTrim = makeMesh('counter_ledge_trim', makeRoundedBox(L.deskW + 0.01 * S, 0.018 * S, L.ledgeD - 0.04 * S, 0.006 * S, 1, 2.5), matTrim);
    ledgeUnderTrim.position.set(0, L.counterH - L.ledgeThick - 0.006 * S, L.ledgeZ - 0.01 * S);
    animGroup.add(ledgeUnderTrim);

    const innerW = L.deskW - L.wallThick * 2 + 0.016 * S;
    const worktopD = L.deskD - L.wallThick - 0.01 * S;
    const worktopZ = -L.wallThick * 0.5;
    const worktopMesh = markNamedPart(makeMesh('desk_tabletop', makeRoundedBox(innerW, L.topThick, worktopD, 0.012 * S, 2, L.smooth), matWood));
    worktopMesh.position.set(0, L.deskH - L.topThick * 0.5, worktopZ);
    animGroup.add(worktopMesh);

    const grommetGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.012 * S], [0.022 * S, 0.012 * S], [0.022 * S, 0.004 * S], [0, 0.004 * S]], 12);
    const grommet = makeMesh('desk_cable_grommet', grommetGeo, matFrame);
    grommet.position.set(-0.22 * S, L.deskH - 0.004 * S, 0.14 * S);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const leatherPad = makeMesh('desk_leather_pad', makeRoundedBox(0.58 * S, 0.008 * S, 0.34 * S, 0.004 * S, 1, 2.6), matPad);
    leatherPad.position.set(0, L.deskH + 0.004 * S, -0.10 * S);
    animGroup.add(leatherPad);

    // Continuous Rear Knee-Space Structural Apron & Cable Tray (Zero Orphaned Legs)
    const kneeSpanW = innerW - L.pedW * 2 + 0.02 * S;
    const kneeApron = makeMesh('desk_knee_apron', makeRoundedBox(kneeSpanW, 0.095 * S, 0.036 * S, 0.008 * S, 1, 2.5), matWoodDark);
    kneeApron.position.set(0, L.deskH - L.topThick - 0.044 * S, 0.16 * S);
    const cableTray = markNamedPart(makeMesh('desk_rear_cable_tray', makeRecessedPanel(kneeSpanW * 0.82, 0.075 * S, 0.09 * S, 0.012 * S, 0.06 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
    cableTray.position.set(0, L.deskH - L.topThick - 0.095 * S, 0.11 * S);
    animGroup.add(kneeApron, cableTray);

    // 5. Left Pedestal (+X): Recessed Storage Cabinet + Outward-Swinging Rear Service Door (-Z)
    const pedH = L.deskH - L.topThick - L.plinthH + 0.012 * S;
    const pedCenterY = L.plinthH + pedH * 0.5 - 0.004 * S;
    const pedCenterZ = -halfD + L.pedD * 0.5 + 0.024 * S;
    const pedLX = halfW - L.wallThick - L.pedW * 0.5 + 0.006 * S;

    const pedLCarcass = markNamedPart(makeMesh('pedestal_cabinet_l', makeRecessedPanel(L.pedW, pedH, L.pedD, 0.034 * S, L.pedD - 0.055 * S, 0.008 * S, { upAxis: '-z' }), matWoodDark));
    pedLCarcass.position.set(pedLX, pedCenterY, pedCenterZ);
    animGroup.add(pedLCarcass);

    const pedLShelf = makeMesh('pedestal_l_inner_shelf', makeRoundedBox(L.pedW - 0.078 * S, 0.022 * S, L.pedD - 0.10 * S, 0.005 * S, 1, 2.5), matWood);
    pedLShelf.position.set(pedLX, pedCenterY, pedCenterZ + 0.02 * S);
    animGroup.add(pedLShelf);

    // Hinge on inner (+X) edge of left pedestal; leaf extends toward +X so +Y rotation swings strictly OUTWARD toward -Z
    const doorW = L.pedW - 0.036 * S;
    const doorH = pedH - 0.036 * S;
    const doorLHingeX = pedLX - doorW * 0.5;
    const doorZ = pedCenterZ - L.pedD * 0.5;
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorLHingeX, pedCenterY, doorZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.48, 0] });
    const doorLPanel = markNamedPart(makeMesh('pedestal_door_l', bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.024 * S, 0.008 * S, 2, 2.5)), matWood));
    doorLPanel.position.set(doorW * 0.5, 0, -0.014 * S);
    const doorLHandle = makeMesh('pedestal_door_l_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.13 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matTrim);
    doorLHandle.position.set(doorW - 0.048 * S, 0.04 * S, -0.032 * S);
    doorLOff.add(doorLPanel, doorLHandle);

    // 6. Right Pedestal (-X): Lower Storage Bay + Upper Sliding Staff Drawer (prismatic_slide toward -Z)
    const pedRX = -(halfW - L.wallThick - L.pedW * 0.5 + 0.006 * S);
    const lowerBayH = pedH - L.drawerH - 0.036 * S;
    const pedRLower = markNamedPart(makeMesh('pedestal_cabinet_r_lower', makeRecessedPanel(L.pedW, lowerBayH, L.pedD, 0.032 * S, L.pedD - 0.06 * S, 0.008 * S, { upAxis: '-z' }), matWoodDark));
    pedRLower.position.set(pedRX, L.plinthH + lowerBayH * 0.5 - 0.004 * S, pedCenterZ);
    animGroup.add(pedRLower);

    const drawerCenterY = L.deskH - L.topThick - L.drawerH * 0.5 - 0.014 * S;
    const drawerShell = makeMesh('pedestal_r_drawer_housing', makeRecessedPanel(L.pedW, L.drawerH + 0.032 * S, L.pedD, 0.022 * S, L.pedD - 0.045 * S, 0.006 * S, { upAxis: '-z' }), matWoodDark);
    drawerShell.position.set(pedRX, drawerCenterY, pedCenterZ);
    animGroup.add(drawerShell);

    const drawerW = L.pedW - 0.056 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [pedRX, drawerCenterY, doorZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('desk_drawer_box', makeRecessedPanel(drawerW, L.drawerH - 0.016 * S, L.drawerD, 0.018 * S, (L.drawerH - 0.016 * S) * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerDivider = makeMesh('desk_drawer_divider', makeRoundedBox(drawerW - 0.042 * S, L.drawerH * 0.48, 0.014 * S, 0.003 * S, 1, 2.5), matWoodDark);
    drawerDivider.position.set(0, -0.014 * S, L.drawerD * 0.36);
    const drawerFront = makeMesh('desk_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.024 * S, L.drawerH + 0.008 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, -0.014 * S);
    const drawerPull = makeMesh('desk_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matTrim);
    drawerPull.position.set(0, 0, -0.032 * S);
    drawerOff.add(drawerBox, drawerDivider, drawerFront, drawerPull);

    // 7. Always-On Asymmetric Lobby Focal Accents (Ceramic Succulent Planter + Brass Call Bell)
    const potX = halfW - 0.16 * S;
    const potZ = L.ledgeZ + 0.01 * S;
    const potGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.062 * S, 0.045 * S], [0.058 * S, 0.105 * S], [0.048 * S, 0.105 * S], [0.044 * S, 0.088 * S], [0, 0.088 * S]], 12);
    const potMesh = markNamedPart(makeMesh('counter_planter_pot', potGeo, matPot));
    potMesh.position.set(potX, L.counterH - 0.008 * S, potZ);
    animGroup.add(potMesh);
    potGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.3;
        const leaf = makeMesh(`counter_plant_leaf_${i + 1}`, makeRoundedBox(0.032 * S, 0.075 * S, 0.014 * S, 0.008 * S, 2, 2.2), matFoliage);
        leaf.position.set(potX + Math.cos(ang) * 0.024 * S, L.counterH + 0.108 * S, potZ + Math.sin(ang) * 0.024 * S);
        leaf.rotation.set(0.32 + (rand() - 0.5) * 0.12, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.12);
        animGroup.add(leaf);
    }

    const bellX = halfW - 0.36 * S;
    const bellZ = L.ledgeZ + 0.04 * S;
    const bellBaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.046 * S, 0.014 * S], [0, 0.014 * S]], 12);
    const bellDomeGeo = makeLatheProfile([[0, 0.010 * S], [0.042 * S, 0.010 * S], [0.038 * S, 0.038 * S], [0.020 * S, 0.056 * S], [0.008 * S, 0.062 * S], [0.008 * S, 0.072 * S], [0, 0.072 * S]], 14);
    const bellBase = makeMesh('counter_call_bell_base', bellBaseGeo, matFrame);
    bellBase.position.set(bellX, L.counterH - 0.006 * S, bellZ);
    const bellDome = markNamedPart(makeMesh('counter_call_bell_dome', bellDomeGeo, matTrim));
    bellDome.position.set(bellX, L.counterH - 0.006 * S, bellZ);
    animGroup.add(bellBase, bellDome);
    bellBaseGeo.dispose();
    bellDomeGeo.dispose();

    // 8. Structure Option A: Staff Reception Terminal (Monitor + Keyboard + Mouse)
    if (hasTerminal) {
        const monX = 0.04 * S;
        const monZ = 0.12 * S;
        const standBase = makeMesh('terminal_stand_base', makeRoundedBox(0.20 * S, 0.018 * S, 0.16 * S, 0.008 * S, 2, 2.5), matFrame);
        standBase.position.set(monX, L.deskH + 0.006 * S, monZ);
        animGroup.add(standBase);
        makeStrutBetween('terminal_stand_neck', [monX, L.deskH + 0.010 * S, monZ + 0.03 * S], [monX, L.deskH + 0.25 * S, monZ + 0.05 * S], 0.018 * S, matFrame, { parent: animGroup, embed: 0.012 * S });

        const monW = 0.48 * S;
        const monH = 0.29 * S;
        const monBody = markNamedPart(makeMesh('terminal_monitor_body', bakeConvexEdgeHighlight(makeRoundedBox(monW, monH, 0.028 * S, 0.010 * S, 2, 2.5)), matFrame));
        monBody.position.set(monX, L.deskH + 0.26 * S, monZ + 0.015 * S);
        monBody.rotation.x = 0.08;
        animGroup.add(monBody);

        mountSurfaceDecal('terminal_screen_decal', monBody, matScreenDecal, [monW * 0.90, monH * 0.86], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const keyboard = makeMesh('terminal_keyboard', makeRoundedBox(0.36 * S, 0.014 * S, 0.13 * S, 0.005 * S, 1, 2.5), matFrame);
        keyboard.position.set(monX - 0.03 * S, L.deskH + 0.012 * S, -0.09 * S);
        const mouse = makeMesh('terminal_mouse', makeRoundedBox(0.056 * S, 0.022 * S, 0.092 * S, 0.014 * S, 2, 2.3), matFrame);
        mouse.position.set(monX + 0.21 * S, L.deskH + 0.014 * S, -0.09 * S);
        animGroup.add(keyboard, mouse);
    }

    // 9. Structure Option B: Glass Privacy Shield & Visitor Brochure Holder
    if (hasGlassShield) {
        const shieldW = Math.min(L.deskW * 0.56, 1.08 * S);
        const shieldH = 0.38 * S;
        const shieldZ = L.ledgeZ - 0.04 * S;
        for (const sx of [-1, 1]) {
            const postX = sx * (shieldW * 0.5 - 0.10 * S);
            const clampBase = makeMesh(`shield_clamp_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.068 * S, 0.044 * S, 0.008 * S, 1, 2.5)), matTrim);
            clampBase.position.set(postX, L.counterH + 0.026 * S, shieldZ);
            animGroup.add(clampBase);
        }
        const glassPanel = markNamedPart(makeMesh('counter_glass_shield', makeRoundedBox(shieldW, shieldH, 0.012 * S, 0.006 * S, 2, 2.5), matGlass, false));
        glassPanel.position.set(0, L.counterH + shieldH * 0.5 + 0.016 * S, shieldZ);
        animGroup.add(glassPanel);

        const rackX = -(halfW - 0.22 * S);
        const rackZ = L.ledgeZ + 0.01 * S;
        const brochureRack = markNamedPart(makeMesh('counter_brochure_rack', makeRecessedPanel(0.16 * S, 0.18 * S, 0.09 * S, 0.014 * S, 0.062 * S, 0.005 * S, { upAxis: '+y' }), matWoodDark));
        brochureRack.position.set(rackX, L.counterH + 0.084 * S, rackZ);
        brochureRack.rotation.y = 0.22;
        const brochureA = makeMesh('counter_brochure_a', makeRoundedBox(0.11 * S, 0.19 * S, 0.012 * S, 0.003 * S, 1, 2.5), matPaper);
        brochureA.position.set(rackX - 0.006 * S, L.counterH + 0.12 * S, rackZ + 0.005 * S);
        brochureA.rotation.set(-0.18, 0.22, 0.04);
        const brochureB = makeMesh('counter_brochure_b', makeRoundedBox(0.105 * S, 0.175 * S, 0.012 * S, 0.003 * S, 1, 2.5), matPad);
        brochureB.position.set(rackX + 0.008 * S, L.counterH + 0.11 * S, rackZ - 0.014 * S);
        brochureB.rotation.set(-0.14, 0.26, -0.05);
        animGroup.add(brochureRack, brochureA, brochureB);
    }

    // 10. Sockets & Analytical Physics Collider
    addSocket('tabletop_center', animGroup, [0, L.deskH, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.counterH, L.ledgeZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_counter_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}