// Asset: cafe_service_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Artisan cafe service counter with recessed rear cabinet, sliding cash drawer, espresso station, pastry vitrine & menu canopy.

export const meta = {
    id: 'cafe_service_counter',
    name: 'Cafe Service Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['service_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement', 'food_display'],
    sceneTags: ['cafe', 'coffee', 'counter', 'bakery', 'retail', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'artisan_walnut', options: ['artisan_walnut', 'mint_patisserie', 'espresso_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.10, step: 0.15 },
        counterSetup: { type: 'select', group: 'structure', default: 'full_barista', options: ['full_barista', 'pastry_only', 'minimal_counter'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Artisan Barista Counter',
            values: { colorway: 'artisan_walnut', accentColor: '', widthSpan: 1.80, counterSetup: 'full_barista', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Espresso Bar',
            values: { colorway: 'mint_patisserie', accentColor: '', widthSpan: 1.50, counterSetup: 'minimal_counter', openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Open Bakery Bar',
            values: { colorway: 'espresso_slate', accentColor: '', widthSpan: 2.10, counterSetup: 'full_barista', openAmount: 0.75, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Patisserie Glow',
            values: { colorway: 'artisan_walnut', accentColor: '#FF9E2C', widthSpan: 1.80, counterSetup: 'pastry_only', openAmount: 0.50, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mint Patisserie Showcase',
            values: { colorway: 'mint_patisserie', accentColor: '#00E5FF', widthSpan: 1.95, counterSetup: 'pastry_only', openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cafe_bistro_table', 'espresso_grinder_station', 'patisserie_display_stand', 'hanging_cafe_menu_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['artisan_walnut', 'mint_patisserie', 'espresso_slate'], 'artisan_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.10, 1.80);
    const counterSetup = pick(options.counterSetup, ['full_barista', 'pastry_only', 'minimal_counter'], 'full_barista');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, counterSetup, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const hasPastryCase = counterSetup !== 'minimal_counter';
    const hasMenuCanopy = counterSetup === 'full_barista';

    const PALETTES = {
        artisan_walnut: {
            wood: '#855630', woodDark: '#5B391E', top: '#F5EFE6', trim: '#D4A24C',
            iron: '#323842', ceramic: '#C93B4B', frost: '#FF8A80', glow: '#FF9E2C', signBg: '#2B241E'
        },
        mint_patisserie: {
            wood: '#6EA89E', woodDark: '#4D7D75', top: '#FFFDF8', trim: '#DFB668',
            iron: '#3E4752', ceramic: '#F2C14E', frost: '#F48FB1', glow: '#FFE082', signBg: '#27403D'
        },
        espresso_slate: {
            wood: '#454C58', woodDark: '#2C313A', top: '#E8E3DC', trim: '#C6CED8',
            iron: '#20242B', ceramic: '#2F6FD6', frost: '#80CBC4', glow: '#00E5FF', signBg: '#1D222A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const counterW = widthSpan * S;
    const counterD = 0.78 * S;
    const worktopH = 0.84 * S;
    const topThick = 0.056 * S;
    const plinthH = 0.095 * S;
    const bodyH = worktopH - topThick - plinthH + 0.008 * S;
    const bodyW = counterW - 0.04 * S;
    const bodyD = counterD - 0.06 * S;
    const cavityDepth = bodyD * 0.44;
    const drawerH = 0.125 * S;
    const drawerW = Math.min(0.46 * S, bodyW * 0.30);
    const drawerD = cavityDepth - 0.04 * S;
    const drawerStroke = 0.24 * S;
    const doorAreaH = bodyH - drawerH - 0.11 * S;
    const doorW = (bodyW - 0.14 * S) * 0.5;
    const pastryW = Math.min(0.76 * S, counterW * 0.44);
    const pastryH = 0.46 * S;
    const pastryD = 0.52 * S;
    const canopyPostH = 0.96 * S;

    const L = strictLayout({
        S, counterW, counterD, worktopH, topThick, plinthH, bodyH, bodyW, bodyD,
        cavityDepth, drawerH, drawerW, drawerD, drawerStroke, doorAreaH, doorW,
        pastryW, pastryH, pastryD, canopyPostH,
        bodyCenterY: plinthH + bodyH * 0.5 - 0.004 * S,
        frontFaceZ: bodyD * 0.5,
        rearFaceZ: -bodyD * 0.5,
        hasPastryCase, hasMenuCanopy
    });

    const matWood = makeMat('mat_cafe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_cafe_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matTop = makeMat('mat_cafe_marble', 'stone_mineral', {
        color: pal.top, roughness: 0.34, metalness: 0.04, surfaceFinish: 'satin'
    });
    const matBrass = makeMat('mat_cafe_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_cafe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_cafe_steel', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCeramic = makeMat('mat_cafe_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.22, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matCupWhite = makeMat('mat_cafe_cup', 'primary_surface', {
        color: '#FFF8EE', roughness: 0.24, metalness: 0.04, surfaceFinish: 'glossy'
    });
    const matPastry = makeMat('mat_cafe_pastry', 'organic_skin', {
        color: '#D9944A', roughness: 0.80, metalness: 0.0
    });
    const matFrosting = makeMat('mat_cafe_frosting', 'cloth_accent', {
        color: pal.frost, roughness: 0.52, metalness: 0.02
    });
    const matGlass = makeMat('mat_cafe_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cafe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_cafe_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('ROAST & CRUMB', w * 0.5, h * 0.48, w - 56);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ARTISAN COFFEE  •  FRESH PASTRIES', w * 0.5, h * 0.78, w - 64);
    }, { width: 512, height: 224, roughness: 0.65, metalness: 0.05, transparent: false });

    const matMenuDecal = makeCanvasDecal('mat_cafe_menu_decal', (ctx, w, h) => {
        ctx.fillStyle = '#23282E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8DFD0';
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFE082';
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('DAILY BREW & BAKERY MENU', w * 0.5, 52, w - 40);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('ESPRESSO 3.5   LATTE 4.8   MATCHA 5.2', w * 0.5, 106, w - 40);
        ctx.fillStyle = '#D7E8DF';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('CROISSANT 3.8  BERRY TART 4.5  MUFFIN 3.2', w * 0.5, 148, w - 40);
    }, { width: 512, height: 180, roughness: 0.78, metalness: 0.02, transparent: false });

    const matPosDecal = makeCanvasDecal('mat_cafe_pos_decal', (ctx, w, h) => {
        ctx.fillStyle = '#19222C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#283848';
        ctx.fillRect(16, 16, w - 32, 48);
        ctx.fillStyle = '#80DEEA';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('ORDER #042', 28, 49, w - 60);
        const colors = ['#E57373', '#FFB74D', '#81C784', '#64B5F6'];
        for (let i = 0; i < 4; i++) {
            const gx = 20 + (i % 2) * 116;
            const gy = 82 + Math.floor(i / 2) * 76;
            ctx.fillStyle = colors[i];
            ctx.fillRect(gx, gy, 104, 64);
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('TOTAL $12.60', 24, h - 22, w - 48);
    }, {
        width: 256, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
        dayEmissive: '#3C6E80', dayEmissiveIntensity: 0.25,
        nightEmissive: '#7FD8F5', nightEmissiveIntensity: 0.95
    });

    const matGaugeDecal = makeCanvasDecal('mat_cafe_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx.fillStyle = '#FFF9EE';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B3038';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, -Math.PI * 0.35, Math.PI * 0.15);
        ctx.stroke();
        ctx.strokeStyle = '#22262E';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.55, cy - rad * 0.35);
        ctx.stroke();
        ctx.fillStyle = '#22262E';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.18, metalness: 0.04, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cafe_wood) matByName.mat_cafe_wood.color.set(p.wood);
        if (matByName.mat_cafe_wood_dark) matByName.mat_cafe_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cafe_marble) matByName.mat_cafe_marble.color.set(p.top);
        if (matByName.mat_cafe_brass) matByName.mat_cafe_brass.color.set(p.trim);
        if (matByName.mat_cafe_iron) matByName.mat_cafe_iron.color.set(p.iron);
        if (matByName.mat_cafe_ceramic) matByName.mat_cafe_ceramic.color.set(p.ceramic);
        if (matByName.mat_cafe_frosting) matByName.mat_cafe_frosting.color.set(p.frost);
        if (matByName.mat_cafe_glow) {
            matByName.mat_cafe_glow.color.set(g);
            setDayEmissive(matByName.mat_cafe_glow, g, 0.22);
            setNightEmissive(matByName.mat_cafe_glow, g, 1.55);
        }
    });

    // 1. Kickplate Plinth & Main Recessed Cabinet Body (-Z open barista storage bay)
    const plinth = markNamedPart(makeMesh('counter_plinth', makeRoundedBox(L.bodyW - 0.04 * S, L.plinthH, L.bodyD - 0.06 * S, 0.012 * S, 2, 2.5), matIron));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const bodyShell = markNamedPart(makeMesh('counter_cabinet_body', makeRecessedPanel(
        L.bodyW, L.bodyH, L.bodyD, 0.048 * S, L.cavityDepth, 0.010 * S, { upAxis: '-z' }
    ), matWood));
    bodyShell.position.set(0, L.bodyCenterY, 0);
    animGroup.add(bodyShell);

    // Interior shelf & divider inside rear -Z cavity
    const innerShelf = makeMesh('counter_inner_shelf', makeRoundedBox(L.bodyW - 0.11 * S, 0.028 * S, L.cavityDepth - 0.04 * S, 0.006 * S, 1, 2.5), matWoodDark);
    innerShelf.position.set(0, L.plinthH + L.doorAreaH * 0.52, L.rearFaceZ + L.cavityDepth * 0.5 + 0.01 * S);
    const innerDivider = makeMesh('counter_inner_divider', makeRoundedBox(0.030 * S, L.bodyH - 0.10 * S, L.cavityDepth - 0.04 * S, 0.006 * S, 1, 2.5), matWoodDark);
    innerDivider.position.set(0, L.bodyCenterY, L.rearFaceZ + L.cavityDepth * 0.5 + 0.01 * S);
    const drawerShelf = makeMesh('counter_drawer_shelf', makeRoundedBox(L.bodyW - 0.11 * S, 0.026 * S, L.cavityDepth - 0.04 * S, 0.006 * S, 1, 2.5), matWoodDark);
    drawerShelf.position.set(0, L.plinthH + L.doorAreaH + 0.045 * S, L.rearFaceZ + L.cavityDepth * 0.5 + 0.01 * S);
    animGroup.add(innerShelf, innerDivider, drawerShelf);

    // Stocked coffee bean canisters & spare cups inside rear cavity
    const canGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.048 * S, 0.13 * S], [0.042 * S, 0.145 * S], [0, 0.145 * S]], 10);
    for (let i = 0; i < 3; i++) {
        const can = makeMesh(`storage_canister_${i + 1}`, canGeo, i === 1 ? matCeramic : matBrass);
        can.position.set(-L.bodyW * 0.28 + i * 0.11 * S, L.plinthH + L.doorAreaH * 0.52 + 0.014 * S, L.rearFaceZ + L.cavityDepth * 0.55);
        animGroup.add(can);
    }
    canGeo.dispose();

    // 2. Front Customer Wainscoting Bays (+Z) & Mounted Cafe Sign Plaque
    const bayCount = 3;
    const bayGap = 0.036 * S;
    const bayW = (L.bodyW - 0.10 * S - bayGap * (bayCount - 1)) / bayCount;
    const bayH = L.bodyH - 0.09 * S;
    const bayD = 0.032 * S;
    let centerBayMesh = null;
    for (let i = 0; i < bayCount; i++) {
        const bx = (i - 1) * (bayW + bayGap);
        const bay = makeMesh(`front_wainscot_bay_${i + 1}`, makeRecessedPanel(bayW, bayH, bayD, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matWoodDark);
        bay.position.set(bx, L.bodyCenterY, L.frontFaceZ + bayD * 0.5 + 0.006 * S);
        animGroup.add(bay);
        if (i === 1) centerBayMesh = bay;
    }

    const plaqueW = bayW * 0.88;
    const plaqueH = bayH * 0.42;
    const plaqueFrame = markNamedPart(makeMesh('cafe_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.008 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, centerBayMesh, '+z', 0.002 * S, [0, 0.04 * S, 0], animGroup);
    mountSurfaceDecal('cafe_front_plaque_decal', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    // Customer Brass Footrail (+Z lower front)
    const railY = 0.145 * S;
    const railZ = L.frontFaceZ + 0.115 * S;
    const railSpanX = L.bodyW * 0.43;
    const footRail = markNamedPart(makeMesh('customer_footrail', makeTaperedTube(
        [[-railSpanX, railY, railZ], [0, railY, railZ], [railSpanX, railY, railZ]], 0.018 * S, 12, 10
    ), matBrass));
    animGroup.add(footRail);
    for (const [idx, bx] of [-railSpanX + 0.08 * S, 0, railSpanX - 0.08 * S].entries()) {
        makeStrutBetween(`footrail_bracket_${idx + 1}`, [bx, railY, L.frontFaceZ - 0.015 * S], [bx, railY, railZ], 0.013 * S, matIron, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween(`footrail_post_${idx + 1}`, [bx, 0.0, railZ], [bx, railY, railZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.010 * S });
    }

    // 3. Marble Worktop & Raised Customer Pass-Over Ledge
    const countertop = markNamedPart(makeMesh('counter_worktop', bakeConvexEdgeHighlight(makeRoundedBox(
        L.counterW + 0.06 * S, L.topThick, L.counterD + 0.06 * S, 0.020 * S, 2, 2.5
    )), matTop));
    countertop.position.set(0, L.worktopH - L.topThick * 0.5, 0);
    animGroup.add(countertop);

    const trimBand = makeMesh('counter_brass_trim', makeRoundedBox(L.bodyW + 0.02 * S, 0.024 * S, L.bodyD + 0.02 * S, 0.006 * S, 1, 2.5), matBrass);
    trimBand.position.set(0, L.worktopH - L.topThick - 0.010 * S, 0);
    animGroup.add(trimBand);

    const ledgeW = L.counterW * 0.46;
    const ledgeH = 0.095 * S;
    const ledgeRiser = makeMesh('transaction_ledge_riser', makeRoundedBox(ledgeW - 0.04 * S, ledgeH, 0.036 * S, 0.008 * S, 1, 2.5), matWoodDark);
    ledgeRiser.position.set(-L.counterW * 0.24, L.worktopH + ledgeH * 0.5 - 0.006 * S, L.counterD * 0.34);
    const ledgeTop = markNamedPart(makeMesh('transaction_ledge_top', makeRoundedBox(ledgeW, 0.032 * S, 0.20 * S, 0.010 * S, 2, 2.5), matTop));
    ledgeTop.position.set(-L.counterW * 0.24, L.worktopH + ledgeH + 0.008 * S, L.counterD * 0.34);
    animGroup.add(ledgeRiser, ledgeTop);

    // 4. Rear Articulated Service Doors (-Z, swing OUTWARD toward -Z) & Sliding Cash Drawer
    const doorCenterY = L.plinthH + L.doorAreaH * 0.5 + 0.018 * S;
    const doorHingeX = L.doorW + 0.022 * S;
    const doorSwingRad = openAmount * (95 * Math.PI / 180);

    // Left rear door (hinged at +X, panel extends -X; negative Y rotation swings free edge outward toward -Z)
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, doorCenterY, L.rearFaceZ - 0.006 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -doorSwingRad, 0] });
    const doorLPanel = makeMesh('rear_door_l_panel', makeRecessedPanel(L.doorW - 0.012 * S, L.doorAreaH - 0.016 * S, 0.026 * S, 0.030 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }), matWood);
    doorLPanel.position.set(-L.doorW * 0.5, 0, -0.010 * S);
    const doorLHandle = makeMesh('rear_door_l_handle', makeRoundedBox(0.018 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass);
    doorLHandle.position.set(-L.doorW + 0.055 * S, 0.06 * S, -0.028 * S);
    doorLOff.add(doorLPanel, doorLHandle);

    // Right rear door (hinged at -X, panel extends +X; positive Y rotation swings free edge outward toward -Z)
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-doorHingeX, doorCenterY, L.rearFaceZ - 0.006 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, doorSwingRad, 0] });
    const doorRPanel = makeMesh('rear_door_r_panel', makeRecessedPanel(L.doorW - 0.012 * S, L.doorAreaH - 0.016 * S, 0.026 * S, 0.030 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }), matWood);
    doorRPanel.position.set(L.doorW * 0.5, 0, -0.010 * S);
    const doorRHandle = makeMesh('rear_door_r_handle', makeRoundedBox(0.018 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass);
    doorRHandle.position.set(L.doorW - 0.055 * S, 0.06 * S, -0.028 * S);
    doorROff.add(doorRPanel, doorRHandle);

    // Barista Cash Till Drawer (prismatic slide outward toward -Z)
    const drawerX = -L.bodyW * 0.25;
    const drawerY = L.plinthH + L.doorAreaH + 0.058 * S + L.drawerH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [drawerX, drawerY, L.rearFaceZ - 0.004 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('cash_drawer_box', makeRecessedPanel(
        L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }
    ), matIron));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('cash_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWoodDark);
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('cash_drawer_pull', makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    drawerPull.position.set(0, 0, -0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 5. Countertop Hero Equipment: Espresso Machine, POS Terminal & Tip Jar
    const espX = -L.counterW * 0.06;
    const espZ = -0.10 * S;
    const espW = 0.44 * S, espH = 0.34 * S, espD = 0.34 * S;
    const espBody = markNamedPart(makeMesh('espresso_machine_body', bakeConvexEdgeHighlight(makeRoundedBox(espW, espH, espD, 0.024 * S, 2, 2.4)), matCeramic));
    espBody.position.set(espX, L.worktopH + espH * 0.5 - 0.006 * S, espZ);
    const espFrontHood = makeMesh('espresso_machine_hood', makeRoundedBox(espW - 0.04 * S, 0.11 * S, 0.14 * S, 0.016 * S, 2, 2.4), matSteel);
    espFrontHood.position.set(espX, L.worktopH + espH - 0.075 * S, espZ + espD * 0.45);
    const espDripTray = makeMesh('espresso_drip_tray', makeRecessedPanel(espW - 0.03 * S, 0.045 * S, 0.16 * S, 0.016 * S, 0.028 * S, 0.006 * S, { upAxis: '+y' }), matSteel);
    espDripTray.position.set(espX, L.worktopH + 0.022 * S, espZ + espD * 0.48);
    const espPowerLed = makeMesh('espresso_power_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
    espPowerLed.position.set(espX - espW * 0.36, L.worktopH + espH * 0.72, espZ + espD * 0.50);
    animGroup.add(espBody, espFrontHood, espDripTray, espPowerLed);

    // Circular Pressure Gauge on Espresso Front Hood
    const rGauge = 0.034 * S;
    const gaugeGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.016 * S], [0, 0.016 * S]], 14);
    const gaugeBezel = makeMesh('espresso_pressure_gauge', gaugeGeo, matBrass);
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(espX + espW * 0.24, L.worktopH + espH - 0.075 * S, espZ + espD * 0.45 + 0.072 * S);
    animGroup.add(gaugeBezel);
    mountSurfaceDecal('espresso_gauge_dial', gaugeBezel, matGaugeDecal, [rGauge * 1.76, rGauge * 1.76], { face: '+z', shape: 'circle', surfaceOffset: 0.004 });
    gaugeGeo.dispose();

    // Twin Group Heads & Portafilter Handles + Steam Wand
    const grpGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.034 * S, 0.045 * S], [0, 0.045 * S]], 10);
    const handleGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.016 * S, 0.105 * S], [0, 0.112 * S]], 10);
    for (const sgn of [-1, 1]) {
        const gx = espX + sgn * 0.095 * S;
        const grp = makeMesh(`espresso_group_${sgn > 0 ? 'l' : 'r'}`, grpGeo, matSteel);
        grp.position.set(gx, L.worktopH + espH - 0.165 * S, espZ + espD * 0.56);
        const hdl = makeMesh(`espresso_portafilter_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matIron);
        hdl.rotation.x = Math.PI * 0.5;
        hdl.rotation.z = sgn * 0.18;
        hdl.position.set(gx, L.worktopH + espH - 0.150 * S, espZ + espD * 0.61);
        animGroup.add(grp, hdl);
    }
    const steamWand = makeMesh('espresso_steam_wand', makeTaperedTube([
        [espX - espW * 0.34, L.worktopH + espH - 0.11 * S, espZ + espD * 0.52],
        [espX - espW * 0.42, L.worktopH + espH - 0.18 * S, espZ + espD * 0.60],
        [espX - espW * 0.39, L.worktopH + espH - 0.25 * S, espZ + espD * 0.56]
    ], 0.008 * S, 10, 8), matSteel);
    animGroup.add(steamWand);
    grpGeo.dispose();
    handleGeo.dispose();

    // Ceramic Latte Cups on Espresso Warmer Deck
    const cupGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.036 * S, 0.058 * S], [0.030 * S, 0.058 * S], [0.022 * S, 0.012 * S], [0, 0.012 * S]], 10);
    for (let i = 0; i < 3; i++) {
        const cup = makeMesh(`warmer_cup_${i + 1}`, cupGeo, matCupWhite);
        cup.position.set(espX - 0.11 * S + i * 0.105 * S, L.worktopH + espH - 0.008 * S, espZ - 0.02 * S + (rand() - 0.5) * 0.03 * S);
        cup.rotation.y = (rand() - 0.5) * 0.5;
        animGroup.add(cup);
    }
    cupGeo.dispose();

    // POS Touch Terminal & Glass Tip Jar (-X right zone)
    const posX = -L.counterW * 0.36;
    const posZ = -0.06 * S;
    const posBase = makeMesh('pos_stand_base', makeRoundedBox(0.16 * S, 0.026 * S, 0.15 * S, 0.008 * S, 2, 2.5), matIron);
    posBase.position.set(posX, L.worktopH + 0.010 * S, posZ);
    makeStrutBetween('pos_stand_neck', [posX, L.worktopH + 0.015 * S, posZ - 0.02 * S], [posX, L.worktopH + 0.16 * S, posZ - 0.03 * S], 0.018 * S, matIron, { parent: animGroup });
    const posScreen = markNamedPart(makeMesh('pos_touch_screen', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.024 * S, 0.010 * S, 2, 2.5)), matIron));
    posScreen.position.set(posX, L.worktopH + 0.19 * S, posZ - 0.01 * S);
    posScreen.rotation.set(-0.34, Math.PI, 0);
    animGroup.add(posBase, posScreen);
    mountSurfaceDecal('pos_screen_ui', posScreen, matPosDecal, [0.21 * S, 0.15 * S], { face: '+z', surfaceOffset: 0.004 });

    const tipX = -L.counterW * 0.36;
    const tipZ = L.counterD * 0.34;
    const jarGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.050 * S, 0.025 * S], [0.050 * S, 0.115 * S], [0.038 * S, 0.135 * S], [0, 0.135 * S]], 12);
    const tipJar = makeMesh('counter_tip_jar', jarGeo, matGlass, false);
    tipJar.position.set(tipX, L.worktopH + ledgeH + 0.020 * S, tipZ);
    const tipCoins = makeMesh('tip_jar_coins', makeRoundedBox(0.056 * S, 0.032 * S, 0.056 * S, 0.014 * S, 2, 2.2), matBrass);
    tipCoins.position.set(tipX, L.worktopH + ledgeH + 0.038 * S, tipZ);
    animGroup.add(tipJar, tipCoins);
    jarGeo.dispose();

    // 6. Structure Variant: Glass Pastry Display Vitrine (+X left zone)
    let pastryColliderRoot = null;
    if (L.hasPastryCase) {
        const px = L.counterW * 0.27;
        const pz = 0.02 * S;
        const pBase = markNamedPart(makeMesh('pastry_case_base', makeRoundedBox(L.pastryW, 0.044 * S, L.pastryD, 0.012 * S, 2, 2.5), matBrass));
        pBase.position.set(px, L.worktopH + 0.018 * S, pz);
        const pRoof = makeMesh('pastry_case_roof', makeRoundedBox(L.pastryW - 0.02 * S, 0.032 * S, L.pastryD * 0.66, 0.010 * S, 2, 2.5), matBrass);
        pRoof.position.set(px, L.worktopH + L.pastryH - 0.010 * S, pz - L.pastryD * 0.14);
        const pLedStrip = makeMesh('pastry_case_led', makeRoundedBox(L.pastryW - 0.10 * S, 0.014 * S, 0.028 * S, 0.005 * S, 1, 2.5), matGlow, false);
        pLedStrip.position.set(px, L.worktopH + L.pastryH - 0.030 * S, pz - L.pastryD * 0.12);
        animGroup.add(pBase, pRoof, pLedStrip);
        pastryColliderRoot = pBase;

        // Corner Brass Frame Struts & Shelving
        for (const sx of [-1, 1]) {
            const xPost = px + sx * (L.pastryW * 0.5 - 0.022 * S);
            makeStrutBetween(`pastry_post_rear_${sx > 0 ? 'l' : 'r'}`, [xPost, L.worktopH + 0.02 * S, pz - L.pastryD * 0.45], [xPost, L.worktopH + L.pastryH - 0.01 * S, pz - L.pastryD * 0.45], 0.011 * S, matBrass, { parent: animGroup });
            makeStrutBetween(`pastry_post_front_${sx > 0 ? 'l' : 'r'}`, [xPost, L.worktopH + 0.02 * S, pz + L.pastryD * 0.45], [xPost, L.worktopH + L.pastryH - 0.01 * S, pz + L.pastryD * 0.18], 0.011 * S, matBrass, { parent: animGroup });
        }
        const midShelfY = L.worktopH + L.pastryH * 0.50;
        const midShelf = makeMesh('pastry_mid_shelf', makeRoundedBox(L.pastryW - 0.08 * S, 0.016 * S, L.pastryD * 0.68, 0.005 * S, 1, 2.5), matTop);
        midShelf.position.set(px, midShelfY, pz - 0.03 * S);
        animGroup.add(midShelf);

        // Front Slanted Glass & Side Glass Panels (FrontSide, depthWrite: false)
        const frontGlass = makeMesh('pastry_front_glass', makeRoundedBox(L.pastryW - 0.05 * S, L.pastryH * 1.02, 0.010 * S, 0.003 * S, 1, 2.5), matGlass, false);
        frontGlass.position.set(px, L.worktopH + L.pastryH * 0.50, pz + L.pastryD * 0.315);
        frontGlass.rotation.x = -0.30;
        animGroup.add(frontGlass);
        for (const sx of [-1, 1]) {
            const sGlass = makeMesh(`pastry_side_glass_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, L.pastryH - 0.06 * S, L.pastryD * 0.80, 0.003 * S, 1, 2.5), matGlass, false);
            sGlass.position.set(px + sx * (L.pastryW * 0.5 - 0.024 * S), L.worktopH + L.pastryH * 0.50, pz - 0.02 * S);
            animGroup.add(sGlass);
        }

        // Assorted Artisan Pastries: Croissants (lower tray) & Cupcakes + Berry Tart (upper shelf)
        const trayY = L.worktopH + 0.042 * S;
        const croisGeo = makeTaperedTube([
            [-0.055 * S, 0, 0.022 * S], [-0.028 * S, 0.012 * S, -0.008 * S],
            [0, 0.018 * S, -0.016 * S], [0.028 * S, 0.012 * S, -0.008 * S], [0.055 * S, 0, 0.022 * S]
        ], [0.010 * S, 0.024 * S, 0.030 * S, 0.024 * S, 0.010 * S], 12, 8);
        for (let i = 0; i < 3; i++) {
            const cr = makeMesh(`pastry_croissant_${i + 1}`, croisGeo, matPastry);
            cr.position.set(px - L.pastryW * 0.26 + i * (L.pastryW * 0.26), trayY + 0.018 * S, pz + 0.04 * S);
            cr.rotation.y = (rand() - 0.5) * 0.35;
            animGroup.add(cr);
        }
        croisGeo.dispose();

        const cupBaseGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.036 * S, 0.040 * S], [0, 0.040 * S]], 10);
        const frostGeo = makeLatheProfile([[0, 0], [0.040 * S, 0.005 * S], [0.030 * S, 0.032 * S], [0.012 * S, 0.050 * S], [0, 0.056 * S]], 10);
        for (let i = 0; i < 3; i++) {
            const cx = px - L.pastryW * 0.26 + i * (L.pastryW * 0.24);
            const cb = makeMesh(`pastry_cupcake_base_${i + 1}`, cupBaseGeo, matPastry);
            cb.position.set(cx, midShelfY + 0.008 * S, pz - 0.02 * S);
            const cf = makeMesh(`pastry_cupcake_icing_${i + 1}`, frostGeo, i === 1 ? matCupWhite : matFrosting);
            cf.position.set(cx, midShelfY + 0.044 * S, pz - 0.02 * S);
            animGroup.add(cb, cf);
        }
        cupBaseGeo.dispose();
        frostGeo.dispose();
    }

    // 7. Structure Variant: Overhead Brass Menu Canopy & Hanging Pendant Lamps
    let canopyColliderRoot = null;
    if (L.hasMenuCanopy) {
        const postX = L.counterW * 0.46;
        const postZ = 0.04 * S;
        const headerY = L.worktopH + L.canopyPostH;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`canopy_post_${tag}`, [sx * postX, L.worktopH - 0.01 * S, postZ], [sx * postX, headerY, postZ], 0.022 * S, matIron, { parent: animGroup });
            const flange = makeMesh(`canopy_flange_${tag}`, makeRoundedBox(0.085 * S, 0.024 * S, 0.085 * S, 0.008 * S, 1, 2.5), matBrass);
            flange.position.set(sx * postX, L.worktopH + 0.010 * S, postZ);
            animGroup.add(flange);
        }
        const headerW = L.counterW * 0.96;
        const headerH = 0.28 * S;
        const headerBoard = markNamedPart(makeMesh('canopy_menu_board', bakeConvexEdgeHighlight(makeRoundedBox(headerW, headerH, 0.056 * S, 0.014 * S, 2, 2.5)), matWoodDark));
        headerBoard.position.set(0, headerY + headerH * 0.35, postZ);
        const headerCap = makeMesh('canopy_menu_cap', makeRoundedBox(headerW + 0.04 * S, 0.032 * S, 0.082 * S, 0.010 * S, 2, 2.5), matBrass);
        headerCap.position.set(0, headerY + headerH * 0.85 + 0.012 * S, postZ);
        animGroup.add(headerBoard, headerCap);
        mountSurfaceDecal('canopy_menu_decal', headerBoard, matMenuDecal, [headerW * 0.90, headerH * 0.80], { face: '+z', surfaceOffset: 0.0045 });
        canopyColliderRoot = headerBoard;

        const shadeGeo = makeLatheProfile([[0, 0.085 * S], [0.024 * S, 0.085 * S], [0.072 * S, 0.012 * S], [0.078 * S, 0], [0.068 * S, 0], [0.018 * S, 0.075 * S], [0, 0.075 * S]], 12);
        for (let i = 0; i < 3; i++) {
            const lx = (i - 1) * (headerW * 0.28);
            const dropY = headerY - 0.14 * S;
            makeStrutBetween(`pendant_cord_${i + 1}`, [lx, headerY - 0.01 * S, postZ], [lx, dropY + 0.06 * S, postZ], 0.007 * S, matIron, { parent: animGroup });
            const shade = makeMesh(`pendant_shade_${i + 1}`, shadeGeo, matBrass);
            shade.position.set(lx, dropY, postZ);
            const bulb = makeMesh(`pendant_bulb_${i + 1}`, new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
            bulb.position.set(lx, dropY + 0.014 * S, postZ);
            animGroup.add(shade, bulb);
        }
        shadeGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.worktopH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [-L.counterW * 0.14, L.worktopH + ledgeH + 0.024 * S, L.counterD * 0.34], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.50], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('shelf_slot_1', animGroup, [L.bodyW * 0.24, L.plinthH + L.doorAreaH * 0.54, L.rearFaceZ + L.cavityDepth * 0.50], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('shelf_slot_2', animGroup, [-L.bodyW * 0.24, L.plinthH + 0.03 * S, L.rearFaceZ + L.cavityDepth * 0.50], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, bodyShell, countertop], { name: 'col_counter_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (pastryColliderRoot) {
        addAutoCollider([pastryColliderRoot], { name: 'col_pastry_case', type: 'box', parentNode: animGroup, pad: 0.02 * S, layer: 'prop' });
    }
    if (canopyColliderRoot) {
        addAutoCollider([canopyColliderRoot], { name: 'col_menu_canopy', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}