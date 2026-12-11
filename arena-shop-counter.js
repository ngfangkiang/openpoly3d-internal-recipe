// Asset: arena_shop_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Style: vinyl_chibi
// Features: Vitrine showcase lid, sliding clerk cash drawer, outward rear service doors, optional Arena Marquee arch

export const meta = {
    id: 'arena_shop_counter',
    name: 'Arena Shop Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_counter', 'openable_drawer', 'openable_cabinet', 'display_vitrine', 'surface_placement'],
    sceneTags: ['arena', 'shop', 'counter', 'retail', 'merchant', 'furniture', 'display', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arena_gold', options: ['arena_gold', 'cyber_cobalt', 'crimson_colosseum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.05, min: 1.70, max: 2.40, step: 0.15 },
        hasMarqueeSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arena Gold Armory Counter', values: { colorway: 'arena_gold', accentColor: '', widthSpan: 2.05, hasMarqueeSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Kiosk Counter', values: { colorway: 'cyber_cobalt', accentColor: '', widthSpan: 1.70, hasMarqueeSign: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Colosseum Counter', values: { colorway: 'crimson_colosseum', accentColor: '', widthSpan: 2.40, hasMarqueeSign: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Tournament Shop', values: { colorway: 'arena_gold', accentColor: '#00E5FF', widthSpan: 2.20, hasMarqueeSign: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Cobalt Counter', values: { colorway: 'cyber_cobalt', accentColor: '#FF9E2C', widthSpan: 2.05, hasMarqueeSign: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arena_weapon_rack', 'arena_potion_display_stand', 'arena_ticket_kiosk', 'arena_trophy_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        mountOnBounds, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arena_gold', 'cyber_cobalt', 'crimson_colosseum'], 'arena_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.70, 2.40, 2.05);
    const hasMarqueeSign = options.hasMarqueeSign !== undefined ? Boolean(options.hasMarqueeSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasMarqueeSign, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arena_gold: {
            body: '#323A48', wood: '#9C6B3F', stone: '#525964', pad: '#3B2C42',
            brass: '#D4A24C', steel: '#3A414A', glow: '#FF9E2C', bannerBg: '#232834'
        },
        cyber_cobalt: {
            body: '#2A3F5F', wood: '#7D5A3C', stone: '#46505E', pad: '#1E2D45',
            brass: '#B8C4D0', steel: '#2E3540', glow: '#00E5FF', bannerBg: '#162236'
        },
        crimson_colosseum: {
            body: '#6E2630', wood: '#8A5630', stone: '#5A5552', pad: '#3D1E24',
            brass: '#E0AE52', steel: '#34363C', glow: '#FF3B6B', bannerBg: '#3A141B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arena_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const counterW = widthSpan * S;
    const counterH = 0.82 * S;
    const counterD = 0.78 * S;
    const plinthH = 0.10 * S;
    const topThick = 0.06 * S;
    const bodyH = counterH - plinthH - topThick;
    const bodyW = counterW - 0.06 * S;
    const bodyD = counterD - 0.08 * S;
    const vitrineW = counterW * 0.40;
    const vitrineD = counterD * 0.60;
    const vitrineH = 0.27 * S;

    const L = strictLayout({
        S, counterW, counterH, counterD, plinthH, topThick,
        bodyW, bodyH, bodyD,
        bodyCenterY: plinthH + bodyH * 0.5,
        vitrineW, vitrineD, vitrineH,
        vitrineX: -counterW * 0.25,
        vitrineZ: 0.02 * S,
        posX: counterW * 0.28,
        posZ: -0.02 * S,
        drawerW: 0.36 * S,
        drawerH: 0.082 * S,
        drawerD: 0.32 * S,
        drawerStroke: 0.24 * S,
        doorBayW: bodyW * 0.72,
        doorBayH: bodyH - 0.14 * S,
        marqueeY: counterH + 1.04 * S,
        marqueeW: counterW * 0.90,
        marqueeH: 0.28 * S,
        marqueeD: 0.13 * S,
        hasMarqueeSign
    });

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
    const bevSeg = clamp(roleProfile.bevelSegments, 2, 3, 2);

    const matBody = makeMat('mat_counter_body', 'primary_surface', { color: pal.body, roughness: 0.64, metalness: 0.06, microKind: 'panel_lines' });
    const matWood = makeMat('mat_counter_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matStone = makeMat('mat_counter_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matPad = makeMat('mat_counter_pad', 'secondary_trim', { color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matBrass = makeMat('mat_counter_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_counter_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlass = makeMat('mat_counter_glass', 'glass_clear', {
        color: '#9BE0FF', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_counter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matPotion = makeMat('mat_arena_potion', 'emissive_core', {
        color: '#FF3B6B', roughness: 0.12, metalness: 0.05,
        emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.30 : 0.35,
        dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.30
    });

    const matPlaqueDecal = makeCanvasDecal('mat_front_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 42);
        ctx.lineTo(w * 0.5 + 22, 62);
        ctx.lineTo(w * 0.5, 86);
        ctx.lineTo(w * 0.5 - 22, 62);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 50px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARENA SHOP', w * 0.5, h * 0.54, w - 64);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('GEAR  •  POTIONS  •  TOKENS', w * 0.5, h * 0.78, w - 64);
    }, {
        width: 512, height: 256, roughness: 0.34, metalness: 0.08,
        emissive: true, dayEmissiveIntensity: 0.12, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matPosDecal = makeCanvasDecal('mat_pos_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#121926';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1D2B42';
        ctx.fillRect(16, 16, w - 32, 58);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARENA POS v2.4', 32, 45, w - 120);
        ctx.fillStyle = '#56A846';
        ctx.beginPath();
        ctx.arc(w - 46, 45, 11, 0, Math.PI * 2);
        ctx.fill();
        const rows = [
            ['HP ELIXIR x2', '120 G'],
            ['SHIELD CHARM', '250 G'],
            ['VIP ARENA PASS', '400 G']
        ];
        ctx.font = 'bold 24px monospace';
        rows.forEach((row, i) => {
            const ry = 114 + i * 52;
            ctx.fillStyle = '#192436';
            ctx.fillRect(20, ry - 20, w - 40, 40);
            ctx.fillStyle = '#E8F0FA';
            ctx.textAlign = 'left';
            ctx.fillText(row[0], 34, ry, w * 0.58);
            ctx.fillStyle = '#FFD166';
            ctx.textAlign = 'right';
            ctx.fillText(row[1], w - 34, ry, w * 0.28);
        });
        ctx.fillStyle = glowHex;
        ctx.fillRect(20, h - 78, w - 40, 56);
        ctx.fillStyle = '#0D131D';
        ctx.font = 'bold 32px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('TOTAL: 770 GOLD', w * 0.5, h - 50, w - 64);
    }, {
        width: 512, height: 384, roughness: 0.16, metalness: 0.05, transparent: false,
        emissive: true, dayEmissiveIntensity: 0.35, nightEmissiveIntensity: 1.05
    });

    const matMarqueeDecal = makeCanvasDecal('mat_marquee_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 12;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.fillRect(24, 24, w - 48, 8);
        ctx.fillRect(24, h - 32, w - 48, 8);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARENA ARMORY', w * 0.5, h * 0.46, w - 80);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('OFFICIAL CHAMPION OUTFITTER', w * 0.5, h * 0.74, w - 80);
    }, {
        width: 512, height: 192, roughness: 0.28, metalness: 0.08,
        emissive: true, dayEmissiveIntensity: 0.18, nightEmissiveIntensity: 0.90, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arena_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_body) matByName.mat_counter_body.color.set(p.body);
        if (matByName.mat_counter_wood) matByName.mat_counter_wood.color.set(p.wood);
        if (matByName.mat_counter_stone) matByName.mat_counter_stone.color.set(p.stone);
        if (matByName.mat_counter_pad) matByName.mat_counter_pad.color.set(p.pad);
        if (matByName.mat_counter_brass) matByName.mat_counter_brass.color.set(p.brass);
        if (matByName.mat_counter_steel) matByName.mat_counter_steel.color.set(p.steel);
        if (matByName.mat_counter_glow) {
            matByName.mat_counter_glow.color.set(g);
            setDayEmissive(matByName.mat_counter_glow, g, 0.30);
            setNightEmissive(matByName.mat_counter_glow, g, 1.45);
        }
    });

    // 1. Primary Massing: Heavy Stone Plinth + Hollow-Back Counter Carcass + Butcher-Block Tabletop
    const plinth = markNamedPart(makeMesh('counter_plinth', makeRoundedBox(L.bodyW + 0.02 * S, L.plinthH, L.bodyD + 0.02 * S, 0.014 * S, bevSeg, smooth), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const carcass = markNamedPart(makeMesh('counter_carcass', makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.075 * S, L.bodyD * 0.62, 0.012 * S, { upAxis: '-z' }), matBody));
    carcass.position.set(0, L.bodyCenterY, 0);
    animGroup.add(carcass);

    const tabletop = markNamedPart(makeMesh('counter_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.topThick, L.counterD, 0.018 * S, bevSeg, smooth)), matWood));
    tabletop.position.set(0, L.counterH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    // Corner armored bumper guards & brass rivets
    const guardH = L.bodyH - 0.04 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const guard = makeMesh(`counter_corner_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, guardH, 0.056 * S, 0.012 * S, 2, smooth)), matSteel);
            guard.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.012 * S));
            animGroup.add(guard);
            const cap = makeMesh(`counter_corner_cap_${tag}`, makeRoundedBox(0.064 * S, 0.024 * S, 0.064 * S, 0.006 * S, 1, 2.5), matBrass);
            cap.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.plinthH + 0.02 * S, sz * (L.bodyD * 0.5 - 0.012 * S));
            animGroup.add(cap);
        }
    }

    // 2. Front Facade (+Z): 3 Wainscoting Bays, Front Arena Sign Plaque, Under-Lip Neon Trim & Brass Footrail
    const bayGap = 0.036 * S;
    const bayW = (L.bodyW - 0.18 * S - bayGap * 2) / 3;
    const bayH = L.bodyH - 0.12 * S;
    const frontZ = L.bodyD * 0.5 + 0.014 * S;
    let centerBayMesh = null;
    for (let i = 0; i < 3; i++) {
        const bx = (i - 1) * (bayW + bayGap);
        const bay = makeMesh(`front_wainscot_${i}`, makeRecessedPanel(bayW, bayH, 0.036 * S, 0.026 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }), matBody);
        bay.position.set(bx, L.bodyCenterY, frontZ);
        animGroup.add(bay);
        if (i === 1) centerBayMesh = bay;
    }

    const plaqueW = bayW * 1.18;
    const plaqueH = bayH * 0.62;
    const plaqueFrame = markNamedPart(makeMesh('front_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.028 * S, 0.008 * S, 2, smooth)), matBrass));
    mountOnBounds(plaqueFrame, centerBayMesh, '+z', 0.002 * S, [0, 0.02 * S, 0], animGroup);
    mountSurfaceDecal('front_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.86], { face: '+z', surfaceOffset: 0.0045 });

    const neonStrip = makeMesh('front_underlip_neon', makeRoundedBox(L.bodyW - 0.16 * S, 0.016 * S, 0.016 * S, 0.006 * S, 1, 2.5), matGlow, false);
    neonStrip.position.set(0, L.counterH - L.topThick - 0.018 * S, L.bodyD * 0.5 + 0.022 * S);
    animGroup.add(neonStrip);

    const railY = 0.13 * S;
    const railZ = L.bodyD * 0.5 + 0.11 * S;
    const railHalfW = L.bodyW * 0.42;
    makeStrutBetween('front_footrail_bar', [-railHalfW, railY, railZ], [railHalfW, railY, railZ], 0.016 * S, matBrass, { parent: animGroup, embed: 0.0 });
    for (const rx of [-railHalfW * 0.88, 0, railHalfW * 0.88]) {
        makeStrutBetween(`footrail_bracket_${rx < 0 ? 'r' : rx > 0 ? 'l' : 'c'}`, [rx, railY, L.bodyD * 0.5 - 0.01 * S], [rx, railY, railZ], 0.011 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween(`footrail_post_${rx < 0 ? 'r' : rx > 0 ? 'l' : 'c'}`, [rx, 0.01 * S, railZ], [rx, railY, railZ], 0.011 * S, matSteel, { parent: animGroup, embed: 0.010 * S });
    }

    // 3. Rear Service Side (-Z): Interior Shelf, Supply Crates & Outward-Swinging Twin Cabinet Doors
    const shelfY = L.plinthH + L.bodyH * 0.44;
    const rearShelf = makeMesh('rear_interior_shelf', makeRoundedBox(L.bodyW - 0.16 * S, 0.026 * S, L.bodyD * 0.56, 0.006 * S, 1, 2.5), matWood);
    rearShelf.position.set(0, shelfY, -L.bodyD * 0.18);
    animGroup.add(rearShelf);

    const crateA = makeMesh('rear_supply_crate_a', makeRoundedBox(0.24 * S, 0.15 * S, 0.22 * S, 0.010 * S, 1, 2.5), matWood);
    crateA.position.set(-L.bodyW * 0.22, shelfY + 0.088 * S, -L.bodyD * 0.16);
    crateA.rotation.y = (rand() - 0.5) * 0.14;
    const crateB = makeMesh('rear_supply_crate_b', makeRoundedBox(0.20 * S, 0.13 * S, 0.18 * S, 0.010 * S, 1, 2.5), matPad);
    crateB.position.set(L.bodyW * 0.18, L.plinthH + 0.135 * S, -L.bodyD * 0.16);
    crateB.rotation.y = (rand() - 0.5) * 0.14;
    animGroup.add(crateA, crateB);

    // Outward-swinging rear doors on -Z face (hinge at -X opens +Y toward -Z; hinge at +X opens -Y toward -Z)
    const doorW = (L.bodyW - 0.17 * S) * 0.5;
    const doorH = L.bodyH - 0.16 * S;
    const doorZ = -L.bodyD * 0.5 - 0.014 * S;
    const doorHingeX = doorW + 0.004 * S;
    const maxDoorRad = (105 * Math.PI) / 180;

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-doorHingeX, L.bodyCenterY, doorZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * maxDoorRad, 0] });
    const doorRLeaf = makeMesh('rear_door_r_leaf', makeRecessedPanel(doorW - 0.008 * S, doorH, 0.028 * S, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matBody);
    doorRLeaf.position.set(doorW * 0.5, 0, 0);
    const doorRHandle = makeMesh('rear_door_r_handle', makeRoundedBox(0.020 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass);
    doorRHandle.position.set(doorW - 0.042 * S, 0.04 * S, -0.022 * S);
    doorROff.add(doorRLeaf, doorRHandle);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.bodyCenterY, doorZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * maxDoorRad, 0] });
    const doorLLeaf = makeMesh('rear_door_l_leaf', makeRecessedPanel(doorW - 0.008 * S, doorH, 0.028 * S, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matBody);
    doorLLeaf.position.set(-doorW * 0.5, 0, 0);
    const doorLHandle = makeMesh('rear_door_l_handle', makeRoundedBox(0.020 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass);
    doorLHandle.position.set(-doorW + 0.042 * S, 0.04 * S, -0.022 * S);
    doorLOff.add(doorLLeaf, doorLHandle);

    // 4. Left-Side Glass Showcase Vitrine + Hinged Access Lid + Arena Wares
    const vitTrayH = 0.044 * S;
    const vitTray = markNamedPart(makeMesh('vitrine_base_tray', makeRecessedPanel(L.vitrineW, vitTrayH, L.vitrineD, 0.028 * S, 0.028 * S, 0.006 * S, { upAxis: '+y' }), matSteel));
    vitTray.position.set(L.vitrineX, L.counterH + vitTrayH * 0.5 - 0.006 * S, L.vitrineZ);
    animGroup.add(vitTray);

    const vitFloorY = L.counterH + 0.012 * S;
    const velvetRiser = makeMesh('vitrine_velvet_riser', makeRoundedBox(L.vitrineW - 0.08 * S, 0.036 * S, L.vitrineD - 0.08 * S, 0.010 * S, 2, smooth), matPad);
    velvetRiser.position.set(L.vitrineX, vitFloorY + 0.018 * S, L.vitrineZ);
    animGroup.add(velvetRiser);

    const riserTopY = vitFloorY + 0.036 * S;
    // Arena Potion Flask inside vitrine
    const flaskGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.048 * S, 0.035 * S], [0.044 * S, 0.075 * S],
        [0.018 * S, 0.105 * S], [0.022 * S, 0.132 * S], [0.016 * S, 0.136 * S], [0, 0.136 * S]
    ], 12);
    const flaskMesh = makeMesh('vitrine_potion_flask', flaskGeo, matPotion, false);
    flaskMesh.position.set(L.vitrineX - L.vitrineW * 0.24, riserTopY - 0.004 * S, L.vitrineZ + 0.02 * S);
    const corkMesh = makeMesh('vitrine_potion_cork', makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.4), matWood);
    corkMesh.position.set(L.vitrineX - L.vitrineW * 0.24, riserTopY + 0.138 * S, L.vitrineZ + 0.02 * S);
    animGroup.add(flaskMesh, corkMesh);
    flaskGeo.dispose();

    // Arena Champion Mini-Trophy inside vitrine
    const trophyGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.036 * S, 0.018 * S], [0.014 * S, 0.042 * S],
        [0.016 * S, 0.078 * S], [0.052 * S, 0.115 * S], [0.058 * S, 0.168 * S],
        [0.046 * S, 0.172 * S], [0.040 * S, 0.125 * S], [0, 0.115 * S]
    ], 14);
    const trophyMesh = makeMesh('vitrine_mini_trophy', trophyGeo, matBrass);
    trophyMesh.position.set(L.vitrineX + 0.02 * S, riserTopY - 0.004 * S, L.vitrineZ - 0.02 * S);
    animGroup.add(trophyMesh);
    trophyGeo.dispose();

    // Token / Coin Stacks inside vitrine
    const coinGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.045 * S], [0, 0.045 * S]], 10);
    for (let c = 0; c < 3; c++) {
        const stack = makeMesh(`vitrine_token_stack_${c}`, coinGeo, matBrass);
        stack.position.set(L.vitrineX + L.vitrineW * 0.24 + (c - 1) * 0.032 * S, riserTopY - 0.004 * S, L.vitrineZ + (c === 1 ? -0.04 * S : 0.04 * S));
        stack.scale.y = 0.75 + c * 0.28;
        animGroup.add(stack);
    }
    coinGeo.dispose();

    // Fixed vitrine corner frames + glass walls
    const vitBaseY = L.counterH + vitTrayH - 0.006 * S;
    const vitTopY = vitBaseY + L.vitrineH;
    const vx0 = L.vitrineX - L.vitrineW * 0.5 + 0.014 * S;
    const vx1 = L.vitrineX + L.vitrineW * 0.5 - 0.014 * S;
    const vz0 = L.vitrineZ - L.vitrineD * 0.5 + 0.014 * S;
    const vz1 = L.vitrineZ + L.vitrineD * 0.5 - 0.014 * S;
    for (const [ix, px] of [vx0, vx1].entries()) {
        for (const [iz, pz] of [vz0, vz1].entries()) {
            makeStrutBetween(`vitrine_post_${ix}_${iz}`, [px, vitBaseY - 0.008 * S, pz], [px, vitTopY, pz], 0.011 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
        }
    }
    const glassFront = makeMesh('vitrine_glass_front', makeRoundedBox(L.vitrineW - 0.036 * S, L.vitrineH - 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false);
    glassFront.position.set(L.vitrineX, vitBaseY + L.vitrineH * 0.5, vz1);
    const glassLeft = makeMesh('vitrine_glass_l', makeRoundedBox(0.008 * S, L.vitrineH - 0.016 * S, L.vitrineD - 0.036 * S, 0.002 * S, 1, 2.5), matGlass, false);
    glassLeft.position.set(vx1, vitBaseY + L.vitrineH * 0.5, L.vitrineZ);
    const glassRight = makeMesh('vitrine_glass_r', makeRoundedBox(0.008 * S, L.vitrineH - 0.016 * S, L.vitrineD - 0.036 * S, 0.002 * S, 1, 2.5), matGlass, false);
    glassRight.position.set(vx0, vitBaseY + L.vitrineH * 0.5, L.vitrineZ);
    animGroup.add(glassFront, glassLeft, glassRight);

    // Hinged vitrine top access lid (hinged at rear -Z rim, opens upward -X with 70 deg cap)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.vitrineX, vitTopY, vz0], {
        role: 'vitrine_lid', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-70, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (62 * Math.PI / 180), 0, 0] });
    const lidFrame = makeMesh('vitrine_lid_frame', makeRecessedPanel(L.vitrineW, 0.022 * S, L.vitrineD, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }), matBrass);
    lidFrame.position.set(0, 0.011 * S, L.vitrineD * 0.5 - 0.014 * S);
    const lidGlass = makeMesh('vitrine_lid_glass', makeRoundedBox(L.vitrineW - 0.056 * S, 0.008 * S, L.vitrineD - 0.056 * S, 0.002 * S, 1, 2.5), matGlass, false);
    lidGlass.position.set(0, 0.012 * S, L.vitrineD * 0.5 - 0.014 * S);
    const lidHandle = makeMesh('vitrine_lid_handle', makeRoundedBox(0.09 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.5), matSteel);
    lidHandle.position.set(0, 0.024 * S, L.vitrineD - 0.032 * S);
    lidOff.add(lidFrame, lidGlass, lidHandle);

    // 5. Right-Side Arena POS Register & Sliding Cash Drawer (-Z clerk slide)
    const posHousing = markNamedPart(makeMesh('pos_register_base', makeRecessedPanel(L.drawerW + 0.04 * S, L.drawerH + 0.028 * S, L.drawerD + 0.04 * S, 0.020 * S, L.drawerD * 0.85, 0.008 * S, { upAxis: '-z' }), matSteel));
    posHousing.position.set(L.posX, L.counterH + (L.drawerH + 0.028 * S) * 0.5 - 0.006 * S, L.posZ);
    animGroup.add(posHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_register_pivot', animGroup, [L.posX, L.counterH + L.drawerH * 0.5 + 0.006 * S, L.posZ - L.drawerD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('pos_drawer_box', makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH - 0.008 * S, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matBody));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFace = makeMesh('pos_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.008 * S, L.drawerH + 0.004 * S, 0.020 * S, 0.006 * S, 2, smooth)), matSteel);
    drawerFace.position.set(0, 0, -0.006 * S);
    const drawerPull = makeMesh('pos_drawer_pull', makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBrass);
    drawerPull.position.set(0, 0, -0.022 * S);
    drawerOff.add(drawerBox, drawerFace, drawerPull);

    const posBaseTopY = L.counterH + L.drawerH + 0.022 * S;
    const posStand = makeMesh('pos_monitor_stand', makeRoundedBox(0.08 * S, 0.14 * S, 0.07 * S, 0.010 * S, 1, 2.5), matSteel);
    posStand.position.set(L.posX, posBaseTopY + 0.065 * S, L.posZ + 0.02 * S);
    animGroup.add(posStand);

    const posScreenGroup = makeGroup('pos_screen_tilt');
    posScreenGroup.position.set(L.posX, posBaseTopY + 0.19 * S, L.posZ + 0.01 * S);
    posScreenGroup.rotation.x = 0.28;
    const posMonitor = markNamedPart(makeMesh('pos_monitor_body', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.23 * S, 0.044 * S, 0.014 * S, bevSeg, smooth)), matSteel));
    posScreenGroup.add(posMonitor);
    mountSurfaceDecal('pos_screen_decal', posMonitor, matPosDecal, [0.27 * S, 0.18 * S], { face: '-z', surfaceOffset: 0.0045 });
    const posBackBadge = makeMesh('pos_customer_badge', makeRoundedBox(0.18 * S, 0.055 * S, 0.018 * S, 0.006 * S, 1, 2.5), matBrass);
    posBackBadge.position.set(0, 0.02 * S, 0.026 * S);
    const posGlowBar = makeMesh('pos_customer_led', makeRoundedBox(0.14 * S, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.5), matGlow, false);
    posGlowBar.position.set(0, -0.04 * S, 0.025 * S);
    posScreenGroup.add(posBackBadge, posGlowBar);
    animGroup.add(posScreenGroup);

    // Card / Arena Badge Reader next to register
    const reader = makeMesh('pos_card_reader', makeRoundedBox(0.085 * S, 0.036 * S, 0.12 * S, 0.010 * S, 1, 2.5), matSteel);
    reader.position.set(L.posX - L.drawerW * 0.62, L.counterH + 0.014 * S, L.posZ + 0.10 * S);
    reader.rotation.y = 0.18;
    const readerLed = makeMesh('pos_reader_led', makeRoundedBox(0.042 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
    readerLed.position.set(L.posX - L.drawerW * 0.62, L.counterH + 0.034 * S, L.posZ + 0.08 * S);
    readerLed.rotation.y = 0.18;
    animGroup.add(reader, readerLed);

    // 6. Center Transaction Zone: Leather Pad + Asymmetric Brass Service Bell
    const txMat = makeMesh('counter_tx_mat', makeRoundedBox(0.32 * S, 0.008 * S, 0.24 * S, 0.004 * S, 1, 2.5), matPad);
    txMat.position.set(0.04 * S, L.counterH + 0.004 * S, 0.14 * S);
    animGroup.add(txMat);

    const bellGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.042 * S, 0.012 * S], [0.038 * S, 0.036 * S],
        [0.020 * S, 0.054 * S], [0.009 * S, 0.058 * S], [0.012 * S, 0.068 * S], [0, 0.070 * S]
    ], 12);
    const serviceBell = makeMesh('counter_service_bell', bellGeo, matBrass);
    serviceBell.position.set(0.16 * S, L.counterH - 0.002 * S, 0.24 * S);
    animGroup.add(serviceBell);
    bellGeo.dispose();

    // 7. Structure Knob: Overhead Arena Marquee Sign Arch + Downlights
    const marqueeNodes = [];
    if (L.hasMarqueeSign) {
        const postX = L.counterW * 0.5 - 0.085 * S;
        const postZ = -L.counterD * 0.5 + 0.11 * S;
        const postH = L.marqueeY - L.counterH + 0.04 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`marquee_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, postH, 0.068 * S, 0.014 * S, 2, smooth)), matSteel));
            post.position.set(sgn * postX, L.counterH + postH * 0.5 - 0.02 * S, postZ);
            const collar = makeMesh(`marquee_collar_${tag}`, makeRoundedBox(0.096 * S, 0.042 * S, 0.096 * S, 0.010 * S, 1, 2.5), matBrass);
            collar.position.set(sgn * postX, L.counterH + 0.018 * S, postZ);
            animGroup.add(post, collar);
            marqueeNodes.push(post);
            makeStrutBetween(`marquee_brace_${tag}`, [sgn * postX, L.marqueeY - 0.30 * S, postZ], [sgn * (postX - 0.24 * S), L.marqueeY - 0.06 * S, postZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }

        const signBox = markNamedPart(makeMesh('marquee_sign_box', bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.020 * S, bevSeg, smooth)), matBody));
        signBox.position.set(0, L.marqueeY, postZ + 0.04 * S);
        animGroup.add(signBox);
        marqueeNodes.push(signBox);
        mountSurfaceDecal('marquee_sign_decal', signBox, matMarqueeDecal, [L.marqueeW * 0.90, L.marqueeH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

        const signRearPanel = makeMesh('marquee_rear_panel', makeRecessedPanel(L.marqueeW * 0.82, L.marqueeH * 0.70, 0.024 * S, 0.020 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matSteel);
        signRearPanel.position.set(0, L.marqueeY, postZ + 0.04 * S - L.marqueeD * 0.5 - 0.004 * S);
        const signCrest = makeMesh('marquee_top_crest', makeRoundedBox(L.marqueeW * 0.42, 0.036 * S, 0.06 * S, 0.010 * S, 1, 2.5), matBrass);
        signCrest.position.set(0, L.marqueeY + L.marqueeH * 0.5 + 0.014 * S, postZ + 0.04 * S);
        animGroup.add(signRearPanel, signCrest);

        const shadeGeo = makeLatheProfile([[0, 0.06 * S], [0.024 * S, 0.06 * S], [0.056 * S, 0], [0.048 * S, 0], [0.018 * S, 0.054 * S], [0, 0.054 * S]], 10);
        for (const sgn of [-1, 1]) {
            const lx = sgn * L.marqueeW * 0.28;
            const lz = postZ + 0.16 * S;
            makeStrutBetween(`marquee_lamp_arm_${sgn > 0 ? 'l' : 'r'}`, [lx, L.marqueeY - 0.04 * S, postZ + 0.08 * S], [lx, L.marqueeY - 0.09 * S, lz], 0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
            const shade = makeMesh(`marquee_lamp_shade_${sgn > 0 ? 'l' : 'r'}`, shadeGeo, matSteel);
            shade.position.set(lx, L.marqueeY - 0.14 * S, lz);
            const bulb = makeMesh(`marquee_lamp_bulb_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
            bulb.position.set(lx, L.marqueeY - 0.132 * S, lz);
            animGroup.add(shade, bulb);
        }
        shadeGeo.dispose();
    }

    // 8. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0.04 * S, L.counterH, 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, shelfY + 0.014 * S, -L.bodyD * 0.16], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', lidOff, [0, 0.024 * S, L.vitrineD * 0.5 - 0.014 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_counter_main', type: 'box', parentNode: animGroup,
        center: [0, L.counterH * 0.5, 0],
        halfExtents: [L.counterW * 0.5, L.counterH * 0.5, L.counterD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_vitrine_hood', type: 'box', parentNode: animGroup,
        center: [L.vitrineX, L.counterH + L.vitrineH * 0.5, L.vitrineZ],
        halfExtents: [L.vitrineW * 0.5, L.vitrineH * 0.5, L.vitrineD * 0.5],
        layer: 'prop'
    });
    if (L.hasMarqueeSign && marqueeNodes.length > 0) {
        addAutoCollider(marqueeNodes, { name: 'col_marquee_arch', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}