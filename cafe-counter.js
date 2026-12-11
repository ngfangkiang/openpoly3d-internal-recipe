// Asset: cafe_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Artisan cafe counter with espresso bar, POS terminal, pastry display vitrine, and overhead menu gantry.
// Rig: hinge_mechanism (outward-swinging rear service doors + prismatic barista cash drawer).

export const meta = {
    id: 'cafe_counter',
    name: 'Artisan Cafe Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['service_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['cafe', 'counter', 'coffee', 'barista', 'retail', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_espresso', options: ['warm_espresso', 'mint_patisserie', 'slate_roastery'] },
        widthSpan: { type: 'number', group: 'proportion', default: 2.10, min: 1.70, max: 2.50, step: 0.20 },
        hasPastryCase: { type: 'boolean', group: 'structure', default: true },
        hasMenuCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Espresso Bar', values: { colorway: 'warm_espresso', widthSpan: 2.10, hasPastryCase: true, hasMenuCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Coffee Kiosk', values: { colorway: 'mint_patisserie', widthSpan: 1.70, hasPastryCase: false, hasMenuCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Roastery Bar', values: { colorway: 'slate_roastery', widthSpan: 2.50, hasPastryCase: true, hasMenuCanopy: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Cafe Glow', values: { colorway: 'warm_espresso', widthSpan: 2.30, hasPastryCase: true, hasMenuCanopy: true, openAmount: 0.3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Patisserie Counter', values: { colorway: 'mint_patisserie', widthSpan: 1.90, hasPastryCase: true, hasMenuCanopy: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cafe_bistro_table', 'espresso_bar_stool', 'artisan_coffee_grinder', 'cafe_chalkboard_easel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_espresso', 'mint_patisserie', 'slate_roastery'], 'warm_espresso');
    const widthSpan = clamp(options.widthSpan, 1.70, 2.50, 2.10);
    const hasPastryCase = options.hasPastryCase !== undefined ? Boolean(options.hasPastryCase) : true;
    const hasMenuCanopy = options.hasMenuCanopy !== undefined ? Boolean(options.hasMenuCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, hasPastryCase, hasMenuCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_espresso: {
            body: '#5C3A24', wood: '#9C6B3F', top: '#F5EFE6', brass: '#D4A24C',
            iron: '#2E333B', chrome: '#C6D0DA', ceramic: '#C93B4B', pastry: '#D99B4E',
            icing: '#FFF6E5', glow: '#FF9E2C', signBg: '#2B211B', signFg: '#F6E7CB'
        },
        mint_patisserie: {
            body: '#6CA898', wood: '#D2A679', top: '#FAF7F2', brass: '#D9AE5F',
            iron: '#3E4652', chrome: '#CED7E0', ceramic: '#E87A90', pastry: '#DFA252',
            icing: '#FFE3EC', glow: '#FFD27A', signBg: '#2F4842', signFg: '#FFF8EB'
        },
        slate_roastery: {
            body: '#3C434E', wood: '#7D5432', top: '#E8E4DC', brass: '#C99642',
            iron: '#22262D', chrome: '#BCC6D1', ceramic: '#2F6FD6', pastry: '#D49246',
            icing: '#F2E7D5', glow: '#FFAA44', signBg: '#1F2329', signFg: '#E9DFC9'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_espresso;
    const sm = roleProfile.smoothness || 2.4;

    const L = strictLayout({
        S,
        counterW: widthSpan * S,
        counterH: 0.84 * S,
        counterD: 0.76 * S,
        plinthH: 0.085 * S,
        topThick: 0.056 * S,
        bodyW: (widthSpan - 0.06) * S,
        bodyD: 0.66 * S,
        bodyH: (0.84 - 0.085 - 0.056) * S,
        drawerW: 0.44 * S,
        drawerH: 0.11 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.24 * S,
        pastryW: Math.min(0.68, widthSpan * 0.30) * S,
        pastryH: 0.36 * S,
        pastryD: 0.42 * S,
        canopyH: 0.88 * S,
        rFootRail: 0.017 * S,
        rCup: 0.036 * S,
        rGauge: 0.034 * S
    });

    const matBody = makeMat('mat_counter_body', 'primary_surface', { color: pal.body, roughness: 0.66, metalness: 0.02, microKind: 'wood' });
    const matWood = makeMat('mat_counter_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matTop = makeMat('mat_counter_top', 'stone_mineral', { color: pal.top, roughness: 0.34, metalness: 0.03 });
    const matBrass = makeMat('mat_counter_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_counter_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84 });
    const matChrome = makeMat('mat_counter_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matCeramic = makeMat('mat_counter_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.28, metalness: 0.04 });
    const matPastry = makeMat('mat_counter_pastry', 'secondary_trim', { color: pal.pastry, roughness: 0.80, metalness: 0.01, microKind: 'cork' });
    const matIcing = makeMat('mat_counter_icing', 'cloth_accent', { color: pal.icing, roughness: 0.46, metalness: 0.02 });
    const matGlass = makeMat('mat_counter_glass', 'glass_clear', {
        color: '#D8F1FA', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_counter_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const matSignDecal = makeCanvasDecal('mat_cafe_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.signFg;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 58px Georgia, serif';
        ctx.fillText('CAFE ARTISAN', w * 0.5, h * 0.42, w - 64);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('ESPRESSO  ·  BAKERY  ·  ROASTERY', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 224, roughness: 0.55, metalness: 0.04 });

    const matPosScreen = makeCanvasDecal('mat_pos_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#18222F';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#253549';
        ctx.fillRect(16, 16, w - 32, 54);
        ctx.fillStyle = '#6CE5E8';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORDER #108', 32, 43, 220);
        ctx.fillStyle = '#FFD27A';
        ctx.textAlign = 'right';
        ctx.fillText('$14.50', w - 32, 43, 160);
        const items = [['OAT LATTE', '$5.50'], ['CROISSANT', '$4.50'], ['MATCHA CUP', '$4.50']];
        ctx.font = '24px sans-serif';
        for (let i = 0; i < items.length; i++) {
            const ry = 108 + i * 52;
            ctx.fillStyle = '#223042';
            ctx.fillRect(20, ry - 20, w - 40, 40);
            ctx.fillStyle = '#E8F0F8';
            ctx.textAlign = 'left';
            ctx.fillText(items[i][0], 34, ry, 280);
            ctx.fillStyle = '#9ADBC8';
            ctx.textAlign = 'right';
            ctx.fillText(items[i][1], w - 34, ry, 120);
        }
        ctx.fillStyle = '#3B8C5A';
        ctx.fillRect(20, h - 66, w - 40, 46);
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('PAY · READY', w * 0.5, h - 43, w - 80);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.16, metalness: 0.05,
        dayEmissive: '#385C75', dayEmissiveIntensity: 0.25,
        nightEmissive: '#6CE5E8', nightEmissiveIntensity: 0.95
    });

    const matGaugeDecal = makeCanvasDecal('mat_espresso_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx.fillStyle = '#F7F1E3';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#3B8C5A';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, Math.PI * 1.15, Math.PI * 1.65);
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.55, cy - rad * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#2B2F36';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('9 BAR', cx, cy + rad * 0.52, rad * 1.1);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.04 });

    const matMenuDecal = makeCanvasDecal('mat_overhead_menu_decal', (ctx, w, h) => {
        ctx.fillStyle = '#23282E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6D6B8';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F4C97A';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 40px Georgia, serif';
        ctx.fillText('DAILY COFFEE MENU', w * 0.5, 52, w - 60);
        const rows = [
            ['ESPRESSO', '$3.50', 'CROISSANT', '$4.50'],
            ['FLAT WHITE', '$4.80', 'MUFFIN', '$4.00'],
            ['OAT LATTE', '$5.50', 'TIRAMISU', '$6.20']
        ];
        ctx.font = 'bold 24px sans-serif';
        for (let i = 0; i < rows.length; i++) {
            const ry = 108 + i * 44;
            ctx.fillStyle = '#F5EFE6';
            ctx.textAlign = 'left';
            ctx.fillText(rows[i][0], 34, ry, 165);
            ctx.fillStyle = '#F4C97A';
            ctx.textAlign = 'right';
            ctx.fillText(rows[i][1], 240, ry, 72);
            ctx.fillStyle = '#F5EFE6';
            ctx.textAlign = 'left';
            ctx.fillText(rows[i][2], 274, ry, 155);
            ctx.fillStyle = '#F4C97A';
            ctx.textAlign = 'right';
            ctx.fillText(rows[i][3], w - 34, ry, 72);
        }
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_espresso;
        if (matByName.mat_counter_body) matByName.mat_counter_body.color.set(p.body);
        if (matByName.mat_counter_wood) matByName.mat_counter_wood.color.set(p.wood);
        if (matByName.mat_counter_top) matByName.mat_counter_top.color.set(p.top);
        if (matByName.mat_counter_brass) matByName.mat_counter_brass.color.set(p.brass);
        if (matByName.mat_counter_iron) matByName.mat_counter_iron.color.set(p.iron);
        if (matByName.mat_counter_ceramic) matByName.mat_counter_ceramic.color.set(p.ceramic);
        if (matByName.mat_counter_icing) matByName.mat_counter_icing.color.set(p.icing);
        if (matByName.mat_counter_glow) {
            matByName.mat_counter_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_counter_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_counter_glow, p.glow, 1.55);
        }
    });

    // 1. Plinth, Main Carcass & Countertop
    const plinthMesh = markNamedPart(makeMesh('counter_plinth', makeRoundedBox(L.bodyW - 0.04 * S, L.plinthH, L.bodyD - 0.05 * S, 0.012 * S, 2, sm), matIron));
    plinthMesh.position.set(0, L.plinthH * 0.5, -0.01 * S);
    animGroup.add(plinthMesh);

    const bodyMidY = L.plinthH + L.bodyH * 0.5;
    const bodyCore = markNamedPart(makeMesh('counter_carcass_front', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD * 0.56, 0.014 * S, 2, sm), matBody));
    bodyCore.position.set(0, bodyMidY, L.bodyD * 0.22);
    animGroup.add(bodyCore);

    const topMesh = markNamedPart(makeMesh('counter_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.topThick, L.counterD, 0.018 * S, 2, sm)), matTop));
    topMesh.position.set(0, L.counterH - L.topThick * 0.5, 0.02 * S);
    animGroup.add(topMesh);

    const underLed = makeMesh('counter_under_led', makeRoundedBox(L.bodyW - 0.14 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
    underLed.position.set(0, L.counterH - L.topThick - 0.008 * S, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(underLed);

    // 2. Front Customer Facade (+Z): Corner Pilasters, Recessed Wainscoting, Front Plaque & Brass Footrest
    const pilasterW = 0.075 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = makeMesh(`counter_pilaster_${tag}`, makeRoundedBox(pilasterW, L.bodyH + 0.008 * S, L.bodyD + 0.018 * S, 0.012 * S, 2, sm), matWood);
        pilaster.position.set(sgn * (L.bodyW * 0.5 - pilasterW * 0.45), bodyMidY, 0);
        animGroup.add(pilaster);
    }

    const baySpanW = L.bodyW - pilasterW * 2.2;
    const panelW = (baySpanW - 0.06 * S) / 3;
    const panelH = L.bodyH - 0.07 * S;
    let centerWainscot = null;
    for (let i = -1; i <= 1; i++) {
        const px = i * (panelW + 0.024 * S);
        const wPanel = makeMesh(`counter_front_wainscot_${i + 2}`, makeRecessedPanel(panelW, panelH, 0.032 * S, 0.032 * S, 0.018 * S, 0.006 * S, { face: '+z' }), matBody);
        wPanel.position.set(px, bodyMidY, L.bodyD * 0.5 + 0.008 * S);
        animGroup.add(wPanel);
        if (i === 0) centerWainscot = wPanel;
    }

    const plaqueW = Math.min(panelW * 0.94, 0.56 * S);
    const plaqueH = plaqueW * 0.44;
    const plaqueFrame = markNamedPart(makeMesh('counter_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, sm)), matWood));
    mountOnBounds(plaqueFrame, centerWainscot, '+z', 0.002 * S, [0, 0.04 * S, 0], animGroup);
    mountSurfaceDecal('cafe_front_sign_decal', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.86], { face: '+z', surfaceOffset: 0.0045 });

    const railY = 0.14 * S;
    const railZ = L.bodyD * 0.5 + 0.11 * S;
    const railHalfW = L.bodyW * 0.44;
    makeStrutBetween('counter_footrest_rail', [-railHalfW, railY, railZ], [railHalfW, railY, railZ], L.rFootRail, matBrass, { parent: animGroup, embed: 0 });
    for (const bx of [-railHalfW * 0.92, 0, railHalfW * 0.92]) {
        const bTag = bx < -0.05 ? 'r' : bx > 0.05 ? 'l' : 'c';
        makeStrutBetween(`counter_footrest_bracket_${bTag}`, [bx, L.plinthH * 0.55, L.bodyD * 0.5 - 0.04 * S], [bx, railY, railZ], 0.011 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        const collarGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.016 * S], [0, 0.016 * S]], 10);
        const collar = makeMesh(`counter_footrest_collar_${bTag}`, collarGeo, matBrass);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(bx, L.plinthH * 0.55, L.bodyD * 0.5 - 0.03 * S);
        animGroup.add(collar);
        collarGeo.dispose();
    }

    // 3. Rear Barista Side (-Z): Recessed Storage Bays, Outward-Swinging Double Doors & Cash Drawer
    const rearCarcassD = L.bodyD * 0.44;
    const lowerBayH = L.bodyH - L.drawerH - 0.045 * S;
    const lowerBayY = L.plinthH + lowerBayH * 0.5;
    const lowerBayW = L.bodyW - pilasterW * 2.1;
    const rearCavity = markNamedPart(makeMesh('counter_rear_cavity', makeRecessedPanel(lowerBayW, lowerBayH, rearCarcassD, 0.036 * S, rearCarcassD - 0.04 * S, 0.008 * S, { face: '-z' }), matWood));
    rearCavity.position.set(0, lowerBayY, -L.bodyD * 0.5 + rearCarcassD * 0.5);
    animGroup.add(rearCavity);

    const interiorShelf = makeMesh('counter_interior_shelf', makeRoundedBox(lowerBayW - 0.08 * S, 0.022 * S, rearCarcassD - 0.08 * S, 0.006 * S, 1, 2.5), matWood);
    interiorShelf.position.set(0, lowerBayY, -L.bodyD * 0.5 + rearCarcassD * 0.5 + 0.02 * S);
    animGroup.add(interiorShelf);

    // Interior coffee bean bags visible when rear doors open
    for (const bx of [-lowerBayW * 0.24, lowerBayW * 0.24]) {
        const bag = makeMesh(`counter_bean_bag_${bx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.18 * S, 0.09 * S, 0.028 * S, 2, 2.2), matPastry);
        bag.position.set(bx, lowerBayY + 0.10 * S, -L.bodyD * 0.5 + rearCarcassD * 0.52);
        bag.rotation.y = bx > 0 ? 0.18 : -0.22;
        animGroup.add(bag);
    }

    const doorW = (lowerBayW - 0.09 * S) * 0.5;
    const doorH = lowerBayH - 0.05 * S;
    const doorZ = -L.bodyD * 0.5 - 0.008 * S;
    const doorHingeX = doorW + 0.008 * S;
    const doorSwingRad = openAmount * 1.45;

    // Left rear door (+X hinge, door extends -X, rotates -Y to swing OUTWARD toward -Z)
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, lowerBayY, doorZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -doorSwingRad, 0] });
    const doorLPanel = markNamedPart(makeMesh('counter_door_l', makeRecessedPanel(doorW, doorH, 0.026 * S, 0.026 * S, 0.012 * S, 0.005 * S, { face: '-z' }), matBody));
    doorLPanel.position.set(-doorW * 0.5, 0, -0.013 * S);
    const doorLHandle = makeMesh('counter_door_l_handle', makeRoundedBox(0.018 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    doorLHandle.position.set(-doorW + 0.045 * S, 0.04 * S, -0.032 * S);
    doorLOff.add(doorLPanel, doorLHandle);

    // Right rear door (-X hinge, door extends +X, rotates +Y to swing OUTWARD toward -Z)
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-doorHingeX, lowerBayY, doorZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, doorSwingRad, 0] });
    const doorRPanel = markNamedPart(makeMesh('counter_door_r', makeRecessedPanel(doorW, doorH, 0.026 * S, 0.026 * S, 0.012 * S, 0.005 * S, { face: '-z' }), matBody));
    doorRPanel.position.set(doorW * 0.5, 0, -0.013 * S);
    const doorRHandle = makeMesh('counter_door_r_handle', makeRoundedBox(0.018 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    doorRHandle.position.set(doorW - 0.045 * S, 0.04 * S, -0.032 * S);
    doorROff.add(doorRPanel, doorRHandle);

    // Upper Rear Apron + Prismatic Barista Cash Drawer (slides outward toward -Z)
    const drawerY = L.counterH - L.topThick - L.drawerH * 0.5 - 0.018 * S;
    const upperSideW = (lowerBayW - L.drawerW - 0.04 * S) * 0.5;
    for (const sgn of [-1, 1]) {
        const uBlock = makeMesh(`counter_rear_upper_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(upperSideW, L.drawerH + 0.024 * S, rearCarcassD, 0.008 * S, 1, 2.5), matBody);
        uBlock.position.set(sgn * (L.drawerW * 0.5 + upperSideW * 0.5 + 0.016 * S), drawerY, -L.bodyD * 0.5 + rearCarcassD * 0.5);
        animGroup.add(uBlock);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, drawerY, -L.bodyD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('counter_cash_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matIron));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFace = makeMesh('counter_cash_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.008 * S, 2, sm)), matWood);
    drawerFace.position.set(0, 0, -0.010 * S);
    const drawerPull = makeMesh('counter_cash_drawer_pull', makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
    drawerPull.position.set(0, 0, -0.028 * S);
    drawerOff.add(drawerBox, drawerFace, drawerPull);

    // 4. Countertop Equipment: Espresso Machine (+X), Burr Grinder, POS Terminal (Center)
    const upperNodes = [];
    const espX = L.counterW * 0.30;
    const espZ = -0.04 * S;
    const espW = 0.44 * S, espH = 0.36 * S, espD = 0.34 * S;

    const espBase = markNamedPart(makeMesh('espresso_machine_base', makeRecessedPanel(espW, 0.065 * S, espD, 0.024 * S, 0.032 * S, 0.006 * S, { upAxis: '+y' }), matChrome));
    espBase.position.set(espX, L.counterH + 0.030 * S, espZ);
    const espBody = markNamedPart(makeMesh('espresso_machine_body', bakeConvexEdgeHighlight(makeRoundedBox(espW, espH - 0.06 * S, espD * 0.68, 0.026 * S, 2, sm)), matCeramic));
    espBody.position.set(espX, L.counterH + 0.06 * S + (espH - 0.06 * S) * 0.5, espZ + espD * 0.14);
    const espHead = makeMesh('espresso_group_head', makeRoundedBox(espW * 0.86, 0.095 * S, espD * 0.36, 0.016 * S, 2, sm), matChrome);
    espHead.position.set(espX, L.counterH + espH - 0.08 * S, espZ - espD * 0.20);
    animGroup.add(espBase, espBody, espHead);
    upperNodes.push(espBase, espBody, espHead);

    // Portafilters & steam wand on barista (-Z) side
    for (const gx of [-0.09 * S, 0.09 * S]) {
        const pfGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.032 * S], [0, 0.032 * S]], 10);
        const pfCup = makeMesh(`espresso_portafilter_${gx > 0 ? 'l' : 'r'}`, pfGeo, matChrome);
        pfCup.position.set(espX + gx, L.counterH + espH - 0.155 * S, espZ - espD * 0.22);
        const pfHandle = makeMesh(`espresso_pf_handle_${gx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.022 * S, 0.11 * S, 0.008 * S, 1, 2.4), matWood);
        pfHandle.position.set(espX + gx, L.counterH + espH - 0.140 * S, espZ - espD * 0.36);
        animGroup.add(pfCup, pfHandle);
        pfGeo.dispose();
    }

    const steamGeo = makeTaperedTube([
        [espX - espW * 0.34, L.counterH + espH - 0.11 * S, espZ - espD * 0.22],
        [espX - espW * 0.38, L.counterH + espH - 0.18 * S, espZ - espD * 0.30],
        [espX - espW * 0.36, L.counterH + 0.12 * S, espZ - espD * 0.28]
    ], [0.008 * S, 0.007 * S, 0.006 * S], 10, 8);
    animGroup.add(makeMesh('espresso_steam_wand', steamGeo, matChrome));

    // Pressure gauge on front/side of espresso machine
    const gaugeGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.018 * S], [0, 0.018 * S]], 14);
    const gaugeMesh = makeMesh('espresso_pressure_gauge', gaugeGeo, matBrass);
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(espX, L.counterH + espH - 0.08 * S, espZ + espD * 0.48);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();
    mountSurfaceDecal('espresso_gauge_face', gaugeMesh, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], { face: '+z', shape: 'circle', surfaceOffset: 0.004 });

    // Top cup-warmer mugs
    const cupGeo = makeLatheProfile([[0, 0], [L.rCup * 0.80, 0], [L.rCup, 0.068 * S], [L.rCup * 0.82, 0.068 * S], [L.rCup * 0.72, 0.012 * S], [0, 0.012 * S]], 12);
    for (const cx of [-0.08 * S, 0.04 * S]) {
        const mug = makeMesh(`espresso_warmer_mug_${cx > 0 ? 'l' : 'r'}`, cupGeo, matIcing);
        mug.position.set(espX + cx, L.counterH + espH - 0.004 * S, espZ + 0.04 * S);
        animGroup.add(mug);
    }
    cupGeo.dispose();

    // Compact POS Terminal (center-left)
    const posX = hasPastryCase ? -0.04 * S : -L.counterW * 0.14;
    const posZ = 0.02 * S;
    const posBase = markNamedPart(makeMesh('pos_terminal_base', makeRoundedBox(0.16 * S, 0.024 * S, 0.14 * S, 0.008 * S, 2, sm), matIron));
    posBase.position.set(posX, L.counterH + 0.010 * S, posZ);
    animGroup.add(posBase);
    makeStrutBetween('pos_terminal_neck', [posX, L.counterH + 0.018 * S, posZ], [posX, L.counterH + 0.16 * S, posZ + 0.02 * S], 0.016 * S, matIron, { parent: animGroup, embed: 0.010 * S });
    const posScreen = markNamedPart(makeMesh('pos_terminal_screen', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.026 * S, 0.010 * S, 2, sm)), matIron));
    posScreen.position.set(posX, L.counterH + 0.19 * S, posZ + 0.01 * S);
    posScreen.rotation.x = 0.34;
    animGroup.add(posScreen);
    mountSurfaceDecal('pos_screen_ui', posScreen, matPosScreen, [0.21 * S, 0.135 * S], { face: '-z', surfaceOffset: 0.004 });
    upperNodes.push(posBase, posScreen);

    // 5. Optional Glass Pastry Display Case (-X side)
    if (hasPastryCase) {
        const pcX = -L.counterW * 0.28;
        const pcZ = 0.04 * S;
        const pcBase = markNamedPart(makeMesh('pastry_case_base', makeRoundedBox(L.pastryW, 0.055 * S, L.pastryD, 0.012 * S, 2, sm), matIron));
        pcBase.position.set(pcX, L.counterH + 0.024 * S, pcZ);
        const pcHood = markNamedPart(makeMesh('pastry_case_glass', makeRoundedBox(L.pastryW - 0.02 * S, L.pastryH, L.pastryD - 0.02 * S, 0.024 * S, 2, 2.4), matGlass, false));
        pcHood.position.set(pcX, L.counterH + 0.048 * S + L.pastryH * 0.5, pcZ);
        const pcCap = makeMesh('pastry_case_top_trim', makeRoundedBox(L.pastryW, 0.022 * S, L.pastryD * 0.45, 0.008 * S, 1, 2.5), matBrass);
        pcCap.position.set(pcX, L.counterH + 0.048 * S + L.pastryH + 0.006 * S, pcZ - L.pastryD * 0.22);
        const pcLed = makeMesh('pastry_case_led', makeRoundedBox(L.pastryW - 0.08 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4), matGlow, false);
        pcLed.position.set(pcX, L.counterH + 0.048 * S + L.pastryH - 0.014 * S, pcZ - L.pastryD * 0.12);
        animGroup.add(pcBase, pcHood, pcCap, pcLed);
        upperNodes.push(pcBase, pcHood, pcCap);

        // Interior stepped pastry trays & stylized pastries
        const tray1Y = L.counterH + 0.062 * S;
        const tray2Y = L.counterH + 0.19 * S;
        const tray1 = makeMesh('pastry_tray_lower', makeRoundedBox(L.pastryW - 0.08 * S, 0.014 * S, L.pastryD - 0.09 * S, 0.005 * S, 1, 2.5), matChrome);
        tray1.position.set(pcX, tray1Y, pcZ);
        const tray2 = makeMesh('pastry_tray_upper', makeRoundedBox(L.pastryW - 0.10 * S, 0.014 * S, L.pastryD * 0.48, 0.005 * S, 1, 2.5), matChrome);
        tray2.position.set(pcX, tray2Y, pcZ - L.pastryD * 0.12);
        animGroup.add(tray1, tray2);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`pastry_tray_post_${sx > 0 ? 'l' : 'r'}`, [pcX + sx * (L.pastryW * 0.34), tray1Y, pcZ - L.pastryD * 0.14], [pcX + sx * (L.pastryW * 0.34), tray2Y, pcZ - L.pastryD * 0.14], 0.008 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
        }

        // Croissants on lower tray
        for (const ox of [-0.12 * S, 0.10 * S]) {
            const cGeo = makeTaperedTube([
                [pcX + ox - 0.055 * S, tray1Y + 0.022 * S, pcZ + 0.05 * S],
                [pcX + ox, tray1Y + 0.036 * S, pcZ + 0.01 * S],
                [pcX + ox + 0.055 * S, tray1Y + 0.022 * S, pcZ + 0.05 * S]
            ], [0.014 * S, 0.030 * S, 0.014 * S], 10, 8);
            animGroup.add(makeMesh(`pastry_croissant_${ox > 0 ? 'l' : 'r'}`, cGeo, matPastry));
        }

        // Cupcakes on upper tray
        const cakeBaseGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.032 * S, 0.038 * S], [0, 0.038 * S]], 10);
        const cakeTopGeo = makeLatheProfile([[0, 0], [0.034 * S, 0.006 * S], [0.022 * S, 0.028 * S], [0, 0.038 * S]], 10);
        for (const ox of [-0.11 * S, 0.0, 0.11 * S]) {
            const tag = ox < -0.02 ? 'r' : ox > 0.02 ? 'l' : 'c';
            const cBase = makeMesh(`pastry_cupcake_base_${tag}`, cakeBaseGeo, matPastry);
            cBase.position.set(pcX + ox, tray2Y + 0.006 * S, pcZ - L.pastryD * 0.12);
            const cTop = makeMesh(`pastry_cupcake_icing_${tag}`, cakeTopGeo, matIcing);
            cTop.position.set(pcX + ox, tray2Y + 0.042 * S, pcZ - L.pastryD * 0.12);
            animGroup.add(cBase, cTop);
        }
        cakeBaseGeo.dispose();
        cakeTopGeo.dispose();
    }

    // 6. Optional Overhead Menu Gantry & Warm Pendant Lamps
    if (hasMenuCanopy) {
        const postX = L.counterW * 0.5 - 0.08 * S;
        const postZ = -L.counterD * 0.30;
        const beamY = L.counterH + L.canopyH;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const flange = makeMesh(`canopy_flange_${tag}`, makeRoundedBox(0.08 * S, 0.022 * S, 0.08 * S, 0.006 * S, 1, 2.5), matBrass);
            flange.position.set(sgn * postX, L.counterH + 0.008 * S, postZ);
            animGroup.add(flange);
            makeStrutBetween(`canopy_post_${tag}`, [sgn * postX, L.counterH + 0.01 * S, postZ], [sgn * postX, beamY, postZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.012 * S });
            makeStrutBetween(`canopy_arm_${tag}`, [sgn * postX, beamY, postZ], [sgn * postX, beamY, 0.14 * S], 0.016 * S, matIron, { parent: animGroup, embed: 0.012 * S });
        }
        makeStrutBetween('canopy_crossbar_rear', [-postX, beamY, postZ], [postX, beamY, postZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('canopy_crossbar_front', [-postX, beamY, 0.14 * S], [postX, beamY, 0.14 * S], 0.016 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

        const menuW = Math.min(L.counterW * 0.56, 1.18 * S);
        const menuH = 0.36 * S;
        const menuBoard = markNamedPart(makeMesh('canopy_menu_board', bakeConvexEdgeHighlight(makeRoundedBox(menuW, menuH, 0.032 * S, 0.010 * S, 2, sm)), matWood));
        menuBoard.position.set(0, beamY - 0.06 * S, postZ + 0.02 * S);
        animGroup.add(menuBoard);
        mountSurfaceDecal('canopy_menu_decal', menuBoard, matMenuDecal, [menuW * 0.92, menuH * 0.86], { face: '+z', surfaceOffset: 0.0045 });
        upperNodes.push(menuBoard);

        const shadeGeo = makeLatheProfile([[0, 0.095 * S], [0.026 * S, 0.095 * S], [0.088 * S, 0], [0.078 * S, 0], [0.020 * S, 0.084 * S], [0, 0.084 * S]], 12);
        const bulbGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
        for (const lx of [-L.counterW * 0.24, L.counterW * 0.24]) {
            const lTag = lx > 0 ? 'l' : 'r';
            makeStrutBetween(`pendant_cord_${lTag}`, [lx, beamY, 0.14 * S], [lx, beamY - 0.16 * S, 0.14 * S], 0.006 * S, matIron, { parent: animGroup, embed: 0.008 * S });
            const shade = makeMesh(`pendant_shade_${lTag}`, shadeGeo, matBrass);
            shade.position.set(lx, beamY - 0.24 * S, 0.14 * S);
            const bulb = makeMesh(`pendant_bulb_${lTag}`, bulbGeo, matGlow, false);
            bulb.position.set(lx, beamY - 0.22 * S, 0.14 * S);
            animGroup.add(shade, bulb);
        }
        shadeGeo.dispose();
        bulbGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.counterW * 0.10, L.counterH, 0.20 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinthMesh, bodyCore, topMesh], { name: 'col_counter_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(upperNodes, { name: 'col_counter_upper', type: 'box', parentNode: animGroup, layer: 'prop' });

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