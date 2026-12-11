// Asset: gym_reception_desk | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'gym_reception_desk',
    name: 'Gym Reception Desk',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'reception_counter', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['gym', 'fitness', 'reception', 'desk', 'counter', 'furniture', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_oak', options: ['iron_oak', 'volt_carbon', 'nordic_wellness'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.45, max: 2.20, step: 0.15 },
        hasCheckinTerminal: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron & Oak Front Desk', values: { colorway: 'iron_oak', accentColor: '', widthSpan: 1.80, hasCheckinTerminal: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Check-In', values: { colorway: 'nordic_wellness', accentColor: '', widthSpan: 1.45, hasCheckinTerminal: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Pro Athletic Hub Open', values: { colorway: 'volt_carbon', accentColor: '', widthSpan: 2.20, hasCheckinTerminal: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: '24-Hour Night Shift', values: { colorway: 'volt_carbon', accentColor: '#00E5FF', widthSpan: 1.95, hasCheckinTerminal: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Wellness Counter', values: { colorway: 'nordic_wellness', accentColor: '#FF9E2C', widthSpan: 1.65, hasCheckinTerminal: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gym_dumbbell_rack', 'gym_treadmill_pro', 'gym_locker_bank', 'gym_water_cooler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_oak', 'volt_carbon', 'nordic_wellness'], 'iron_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.45, 2.20, 1.80);
    const hasCheckinTerminal = options.hasCheckinTerminal !== undefined ? Boolean(options.hasCheckinTerminal) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCheckinTerminal, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_oak: { body: '#363C46', wood: '#9C6B3F', counter: '#D9DCE2', metal: '#B8C4D0', rubber: '#262A32', cloth: '#3B8C5A', glow: '#FF9E2C', bottle: '#2F6FD6' },
        volt_carbon: { body: '#262B34', wood: '#4A5260', counter: '#323844', metal: '#C4CFD9', rubber: '#1C2026', cloth: '#C93B4B', glow: '#A8FF3E', bottle: '#FF6B35' },
        nordic_wellness: { body: '#E6E2D8', wood: '#C8A273', counter: '#F4F1EA', metal: '#D4A24C', rubber: '#4E565E', cloth: '#4F8A7B', glow: '#00E5FF', bottle: '#56A846' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
    const bevSeg = roleProfile.bevelSegments || 2;
    const weath = roleProfile.weatheringPreset || 'subtle';

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskD: 0.78 * S,
        deskH: 0.76 * S,
        counterH: 1.06 * S,
        plinthH: 0.08 * S,
        topThick: 0.052 * S,
        counterThick: 0.048 * S,
        counterD: 0.30 * S,
        sideThick: 0.054 * S,
        frontWallD: 0.082 * S,
        pedW: 0.44 * S,
        pedD: 0.50 * S,
        bayW: 0.38 * S,
        bayH: 0.56 * S,
        bayD: 0.46 * S,
        drawerW: 0.36 * S,
        drawerH: 0.135 * S,
        drawerD: 0.46 * S,
        drawerStroke: 0.30 * S,
        plaqueW: Math.min(0.68, widthSpan * 0.38) * S,
        plaqueH: 0.24 * S
    });

    const matBody = makeMat('mat_desk_body', 'primary_surface', { color: pal.body, roughness: 0.52, metalness: 0.08, weathering: weath });
    const matWood = makeMat('mat_desk_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: weath });
    const matCounter = makeMat('mat_desk_counter', 'stone_mineral', { color: pal.counter, roughness: 0.38, metalness: 0.04, weathering: 'none' });
    const matMetal = makeMat('mat_desk_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_desk_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matCloth = makeMat('mat_desk_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matBottle = makeMat('mat_shaker_bottle', 'glass_clear', { color: pal.bottle, roughness: 0.14, metalness: 0.10 });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBrandDecal = makeCanvasDecal('mat_brand_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = glowHex;
        ctx.fillRect(42, h * 0.5 - 24, 16, 48);
        ctx.fillRect(62, h * 0.5 - 34, 14, 68);
        ctx.fillRect(76, h * 0.5 - 7, 46, 14);
        ctx.fillRect(122, h * 0.5 - 34, 14, 68);
        ctx.fillRect(140, h * 0.5 - 24, 16, 48);
        ctx.fillStyle = '#F4F7FB';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX GYM', 176, h * 0.39, w - 208);
        ctx.fillStyle = '#A8B4C4';
        ctx.font = '600 24px sans-serif';
        ctx.fillText('MEMBER CHECK-IN', 178, h * 0.69, w - 210);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.12, transparent: false });

    const matNfcDecal = makeCanvasDecal('mat_nfc_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181D25';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        for (const r of [34, 60, 86]) {
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.56, r, -Math.PI * 0.78, -Math.PI * 0.22);
            ctx.stroke();
        }
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAP PASS', w * 0.5, h * 0.80, w - 32);
    }, { width: 256, height: 256, roughness: 0.20, metalness: 0.08, transparent: false });

    const matScreenDecal = makeCanvasDecal('mat_terminal_screen', (ctx, w, h) => {
        ctx.fillStyle = '#101824';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1B283A';
        ctx.fillRect(18, 18, w - 36, 48);
        ctx.fillStyle = glowHex;
        ctx.fillRect(28, 30, 12, 24);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX FRONT DESK · LIVE', 52, 43, w - 84);
        const cards = [
            { x: 24, label: 'ACTIVE', val: '84', col: '#56A846' },
            { x: 182, label: 'CLASSES', val: '06', col: '#00E5FF' },
            { x: 340, label: 'LOCKERS', val: '19', col: '#FF9E2C' }
        ];
        for (const c of cards) {
            ctx.fillStyle = '#1A2433';
            ctx.fillRect(c.x, 86, 144, 112);
            ctx.fillStyle = c.col;
            ctx.fillRect(c.x, 86, 144, 8);
            ctx.fillStyle = '#9FB0C4';
            ctx.font = '600 18px sans-serif';
            ctx.fillText(c.label, c.x + 14, 118, 116);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 44px sans-serif';
            ctx.fillText(c.val, c.x + 14, 166, 116);
        }
        ctx.fillStyle = '#1D2A3B';
        ctx.fillRect(24, 216, w - 48, 82);
        ctx.fillStyle = '#7CE8A0';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('CHECK-IN OK · MEMBER #4092', 40, 258, w - 80);
    }, {
        width: 512, height: 320, roughness: 0.12, metalness: 0.05, transparent: false,
        emissive: '#4A7FA8', emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: '#4A7FA8', dayEmissiveIntensity: 0.25,
        nightEmissive: '#78C8FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_body) matByName.mat_desk_body.color.set(p.body);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_counter) matByName.mat_desk_counter.color.set(p.counter);
        if (matByName.mat_desk_metal) matByName.mat_desk_metal.color.set(p.metal);
        if (matByName.mat_desk_rubber) matByName.mat_desk_rubber.color.set(p.rubber);
        if (matByName.mat_desk_cloth) matByName.mat_desk_cloth.color.set(p.cloth);
        if (matByName.mat_shaker_bottle) matByName.mat_shaker_bottle.color.set(p.bottle);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.30);
            setNightEmissive(matByName.mat_desk_glow, g, 1.55);
        }
        if (matByName.mat_terminal_screen) {
            setDayEmissive(matByName.mat_terminal_screen, '#4A7FA8', 0.25);
            setNightEmissive(matByName.mat_terminal_screen, '#78C8FF', 0.95);
        }
    });

    // 1. Floor Kick-Plate Plinth & Localized Under-Counter Glow Strip
    const plinth = markNamedPart(makeMesh('desk_plinth_base', makeRoundedBox(L.deskW - 0.10 * S, L.plinthH, L.deskD - 0.10 * S, 0.012 * S, bevSeg, smooth), matRubber));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    const ledStrip = markNamedPart(makeMesh('desk_led_strip_front', makeRoundedBox(L.deskW - 0.18 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5), matGlow, false));
    ledStrip.position.set(0, L.plinthH - 0.008 * S, L.deskD * 0.5 - 0.044 * S);
    animGroup.add(plinth, ledStrip);

    // 2. Stepped Architectural Side Cheeks (Zero-Seam Beveled Extrude along X)
    const halfD = L.deskD * 0.5;
    const counterRearZ = halfD - L.counterD + 0.03 * S;
    const frontWallZ = halfD - L.frontWallD * 0.5 - 0.016 * S;
    const sidePts = [
        [-halfD, L.plinthH - 0.012 * S],
        [halfD - 0.01 * S, L.plinthH - 0.012 * S],
        [halfD - 0.01 * S, L.counterH - L.counterThick + 0.010 * S],
        [counterRearZ, L.counterH - L.counterThick + 0.010 * S],
        [counterRearZ - 0.06 * S, L.deskH - L.topThick + 0.010 * S],
        [-halfD, L.deskH - L.topThick + 0.010 * S]
    ];
    const sideGeo = makeBeveledExtrude(sidePts, L.sideThick, 0.009 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`desk_side_cheek_${tag}`, sideGeo, matBody));
        cheek.position.set(sgn * (L.deskW * 0.5 - L.sideThick * 0.5), 0, 0);
        animGroup.add(cheek);
    }
    sideGeo.dispose();

    // 3. Front Recessed Facade & Vertical Oak Slats (+Z Member Side)
    const frontH = L.counterH - L.counterThick - L.plinthH + 0.016 * S;
    const frontY = L.plinthH + frontH * 0.5 - 0.008 * S;
    const frontBody = markNamedPart(makeMesh('desk_front_facade', makeRecessedPanel(L.deskW - L.sideThick * 2 + 0.016 * S, frontH, L.frontWallD, 0.048 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' }), matBody));
    frontBody.position.set(0, frontY, frontWallZ);
    animGroup.add(frontBody);

    const slatBayW = L.deskW - L.sideThick * 2 - 0.11 * S;
    const slatCount = Math.max(9, Math.round(slatBayW / (0.075 * S)));
    const slatPitch = slatBayW / slatCount;
    const slatGeo = makeRoundedBox(slatPitch * 0.58, frontH - 0.105 * S, 0.020 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < slatCount; i++) {
        const sx = -slatBayW * 0.5 + (i + 0.5) * slatPitch;
        const slat = makeMesh(`front_wood_slat_${i}`, slatGeo, matWood);
        slat.position.set(sx, frontY, frontWallZ + L.frontWallD * 0.5 - 0.016 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // 4. Front Gym Brand Plaque (Mounted Proud of Facade via mountOnBounds + mountSurfaceDecal)
    const plaqueFrame = markNamedPart(makeMesh('desk_brand_plaque', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.022 * S, 0.008 * S, bevSeg, smooth)), matMetal));
    mountOnBounds(plaqueFrame, frontBody, '+z', 0.002 * S, [0, 0.05 * S, 0], animGroup);
    mountSurfaceDecal('desk_brand_decal', plaqueFrame, matBrandDecal, [L.plaqueW * 0.90, L.plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.012 * S], [0, 0.014 * S]], 8);
    for (const bx of [-1, 1]) {
        for (const by of [-1, 1]) {
            const bolt = makeMesh(`plaque_bolt_${bx > 0 ? 'l' : 'r'}_${by > 0 ? 't' : 'b'}`, boltGeo, matMetal);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(bx * (L.plaqueW * 0.44), by * (L.plaqueH * 0.38), 0.008 * S);
            plaqueFrame.add(bolt);
        }
    }
    boltGeo.dispose();

    // 5. Lower Workstation Top & Upper Reception Transaction Counter
    const workTop = markNamedPart(makeMesh('desk_work_surface', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW - L.sideThick * 2 + 0.024 * S, L.topThick, L.deskD - 0.06 * S, 0.014 * S, bevSeg, smooth)), matWood));
    workTop.position.set(0, L.deskH - L.topThick * 0.5, -0.02 * S);

    const counterZ = halfD - L.counterD * 0.5 + 0.022 * S;
    const counterTop = markNamedPart(makeMesh('desk_transaction_top', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.04 * S, L.counterThick, L.counterD, 0.016 * S, bevSeg, smooth)), matCounter));
    counterTop.position.set(0, L.counterH - L.counterThick * 0.5, counterZ);
    animGroup.add(workTop, counterTop);

    for (const sgn of [-1, 1]) {
        const rx = sgn * (L.deskW * 0.28);
        makeStrutBetween(`counter_riser_${sgn > 0 ? 'l' : 'r'}`, [rx, L.deskH - 0.01 * S, counterRearZ - 0.03 * S], [rx, L.counterH - L.counterThick + 0.01 * S, counterRearZ + 0.05 * S], 0.016 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
    }

    // 6. Asymmetric Countertop Props: NFC Member Scanner (+X) & Towel/Shaker Tray (-X)
    const nfcX = L.deskW * 0.34;
    const nfcBase = markNamedPart(makeMesh('nfc_scanner_base', makeRoundedBox(0.14 * S, 0.038 * S, 0.16 * S, 0.012 * S, 2, 2.5), matRubber));
    nfcBase.position.set(nfcX, L.counterH + 0.018 * S, counterZ);
    nfcBase.rotation.x = 0.22;
    const nfcRing = makeMesh('nfc_scanner_ring', makeRoundedBox(0.118 * S, 0.008 * S, 0.138 * S, 0.004 * S, 1, 2.5), matGlow, false);
    nfcRing.position.set(0, 0.019 * S, 0);
    nfcBase.add(nfcRing);
    animGroup.add(nfcBase);
    mountSurfaceDecal('nfc_scanner_decal', nfcBase, matNfcDecal, [0.105 * S, 0.125 * S], { face: '+y', surfaceOffset: 0.009 });

    const trayX = -L.deskW * 0.34;
    const towelTray = markNamedPart(makeMesh('counter_towel_tray', makeRecessedPanel(0.32 * S, 0.028 * S, 0.20 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }), matBody));
    towelTray.position.set(trayX, L.counterH + 0.012 * S, counterZ);
    animGroup.add(towelTray);

    const rTowel = 0.036 * S;
    const towelGeo = makeLatheProfile([[0, 0], [rTowel, 0], [rTowel * 1.03, 0.08 * S], [rTowel, 0.16 * S], [0, 0.16 * S]], 12);
    for (let i = 0; i < 2; i++) {
        const towel = makeMesh(`gym_towel_roll_${i + 1}`, towelGeo, matCloth);
        towel.rotation.x = Math.PI * 0.5;
        towel.position.set(trayX - 0.085 * S + i * 0.076 * S, L.counterH + 0.018 * S + rTowel, counterZ - 0.08 * S);
        animGroup.add(towel);
    }
    towelGeo.dispose();

    const shakerGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.039 * S, 0.155 * S], [0.042 * S, 0.165 * S],
        [0.042 * S, 0.195 * S], [0.024 * S, 0.205 * S], [0, 0.205 * S]
    ], 12);
    const shaker = markNamedPart(makeMesh('gym_shaker_bottle', shakerGeo, matBottle));
    shaker.position.set(trayX + 0.095 * S, L.counterH + 0.014 * S, counterZ + 0.01 * S);
    const shakerLid = makeMesh('gym_shaker_cap', makeRoundedBox(0.044 * S, 0.022 * S, 0.056 * S, 0.006 * S, 1, 2.4), matRubber);
    shakerLid.position.set(trayX + 0.095 * S, L.counterH + 0.214 * S, counterZ + 0.01 * S);
    animGroup.add(shaker, shakerLid);
    shakerGeo.dispose();

    // 7. Rear Staff Side (-Z): Left Recessed Cabinet + Outward-Swinging Door, Right Pedestal + Prismatic Drawer, Center Cable Tray
    const pedX = L.deskW * 0.5 - L.sideThick - L.pedW * 0.5 - 0.008 * S;
    const pedZ = -halfD + L.pedD * 0.5 + 0.03 * S;
    const cabY = L.plinthH + L.bayH * 0.5 - 0.006 * S;

    const rearCab = markNamedPart(makeMesh('rear_cabinet_carcass', makeRecessedPanel(L.bayW + 0.04 * S, L.bayH, L.bayD, 0.026 * S, L.bayD * 0.82, 0.006 * S, { upAxis: '-z' }), matBody));
    rearCab.position.set(pedX, cabY, pedZ);
    const cabShelf = makeMesh('rear_cabinet_shelf', makeRoundedBox(L.bayW - 0.012 * S, 0.022 * S, L.bayD * 0.72, 0.005 * S, 1, 2.4), matWood);
    cabShelf.position.set(pedX, cabY, pedZ + 0.02 * S);
    const cabTowel = makeMesh('rear_cabinet_towel_stack', makeRoundedBox(L.bayW * 0.62, 0.09 * S, L.bayD * 0.48, 0.020 * S, 2, 2.3), matCloth);
    cabTowel.position.set(pedX, cabY + 0.052 * S, pedZ + 0.02 * S);
    animGroup.add(rearCab, cabShelf, cabTowel);

    const doorHingeX = pedX + (L.bayW + 0.02 * S) * 0.5;
    const doorZ = pedZ - L.bayD * 0.5 - 0.010 * S;
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, cabY, doorZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * (95 * Math.PI / 180), 0] });
    const doorLeafW = L.bayW + 0.024 * S;
    const doorLeaf = markNamedPart(makeMesh('rear_cabinet_door', bakeConvexEdgeHighlight(makeRoundedBox(doorLeafW, L.bayH - 0.016 * S, 0.024 * S, 0.007 * S, bevSeg, smooth)), matWood));
    doorLeaf.position.set(-doorLeafW * 0.5, 0, -0.006 * S);
    const doorHandle = makeMesh('rear_cabinet_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.14 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matMetal);
    doorHandle.position.set(-doorLeafW + 0.042 * S, 0.06 * S, -0.024 * S);
    doorLOff.add(doorLeaf, doorHandle);

    const lowerPedH = L.bayH - L.drawerH - 0.028 * S;
    const lowerPedR = markNamedPart(makeMesh('rear_pedestal_r', makeRecessedPanel(L.bayW + 0.04 * S, lowerPedH, L.bayD, 0.028 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' }), matBody));
    lowerPedR.position.set(-pedX, L.plinthH + lowerPedH * 0.5 - 0.006 * S, pedZ);
    const drawerShellR = makeMesh('rear_drawer_housing_r', makeRoundedBox(L.bayW + 0.04 * S, L.drawerH + 0.036 * S, L.bayD, 0.008 * S, 1, 2.5), matBody);
    drawerShellR.position.set(-pedX, L.plinthH + lowerPedH + L.drawerH * 0.5 + 0.012 * S, pedZ + 0.01 * S);
    animGroup.add(lowerPedR, drawerShellR);

    const drawerY = L.plinthH + lowerPedH + L.drawerH * 0.5 + 0.010 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [-pedX, drawerY, doorZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('desk_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH - 0.012 * S, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('desk_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.028 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, bevSeg, smooth)), matWood);
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('desk_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matMetal);
    drawerPull.position.set(0, 0, -0.026 * S);
    const keycardStack = makeMesh('drawer_keycards', makeRoundedBox(0.085 * S, 0.024 * S, 0.056 * S, 0.004 * S, 1, 2.4), matCounter);
    keycardStack.position.set(0.05 * S, -0.024 * S, L.drawerD * 0.36);
    drawerOff.add(drawerBox, drawerFront, drawerPull, keycardStack);

    const kneeW = Math.max(0.42 * S, L.deskW - L.sideThick * 2 - L.pedW * 2 - 0.08 * S);
    const cableTray = markNamedPart(makeMesh('desk_rear_cable_tray', makeRecessedPanel(kneeW * 0.86, 0.085 * S, 0.11 * S, 0.014 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' }), matRubber));
    cableTray.position.set(0, L.deskH - L.topThick - 0.095 * S, frontWallZ - 0.095 * S);
    const grommetGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.010 * S], [0.022 * S, 0.010 * S], [0.022 * S, 0.004 * S], [0, 0.004 * S]], 12);
    const grommet = makeMesh('desk_cable_grommet', grommetGeo, matRubber);
    grommet.position.set(-kneeW * 0.28, L.deskH, 0.06 * S);
    animGroup.add(cableTray, grommet);
    grommetGeo.dispose();

    // 8. Structure Toggle: Staff Check-In Terminal & Desk Mat
    if (hasCheckinTerminal) {
        const tx = 0.04 * S, tz = 0.03 * S;
        const deskMat = makeMesh('desk_staff_mat', makeRoundedBox(0.54 * S, 0.007 * S, 0.28 * S, 0.004 * S, 1, 2.5), matRubber);
        deskMat.position.set(tx, L.deskH + 0.0035 * S, -0.17 * S);
        const keyboard = makeMesh('terminal_keyboard', makeRoundedBox(0.32 * S, 0.018 * S, 0.12 * S, 0.006 * S, 1, 2.4), matBody);
        keyboard.position.set(tx - 0.04 * S, L.deskH + 0.015 * S, -0.17 * S);
        keyboard.rotation.x = -0.08;
        const mouse = makeMesh('terminal_mouse', makeRoundedBox(0.062 * S, 0.024 * S, 0.098 * S, 0.012 * S, 2, 2.3), matBody);
        mouse.position.set(tx + 0.18 * S, L.deskH + 0.016 * S, -0.17 * S);

        const termBase = markNamedPart(makeMesh('terminal_stand_base', makeRoundedBox(0.18 * S, 0.020 * S, 0.15 * S, 0.008 * S, 2, 2.5), matMetal));
        termBase.position.set(tx, L.deskH + 0.010 * S, tz);
        makeStrutBetween('terminal_stand_neck', [tx, L.deskH + 0.015 * S, tz + 0.02 * S], [tx, L.deskH + 0.23 * S, tz - 0.02 * S], 0.018 * S, matMetal, { parent: animGroup });

        const monW = 0.44 * S, monH = 0.28 * S;
        const monBezel = markNamedPart(makeMesh('terminal_monitor_bezel', bakeConvexEdgeHighlight(makeRoundedBox(monW, monH, 0.034 * S, 0.012 * S, bevSeg, smooth)), matRubber));
        monBezel.position.set(tx, L.deskH + 0.28 * S, tz - 0.03 * S);
        monBezel.rotation.x = 0.14;
        animGroup.add(deskMat, keyboard, mouse, termBase, monBezel);
        mountSurfaceDecal('terminal_screen_decal', monBezel, matScreenDecal, [monW * 0.90, monH * 0.86], { face: '-z', surfaceOffset: 0.0045 });
    }

    // 9. Standard Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, -0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.counterH, counterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [0.04 * S, L.deskH, 0.03 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, workTop, rearCab, lowerPedR], { name: 'col_desk_lower', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([frontBody, counterTop], { name: 'col_desk_counter', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}