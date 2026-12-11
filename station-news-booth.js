// Asset: station_news_booth | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Heritage vinyl-chibi railway station newsstand kiosk with articulated canopy shutter, sliding cash drawer, and rear staff door.

export const meta = {
    id: 'station_news_booth',
    name: 'Station News Booth',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_kiosk', 'openable_shutter', 'openable_drawer', 'night_signage', 'surface_placement'],
    sceneTags: ['newsstand', 'kiosk', 'station', 'retail', 'booth', 'newspaper', 'railway', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_emerald', options: ['metro_emerald', 'vintage_burgundy', 'cobalt_express'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.85, max: 2.55, step: 0.15 },
        hasNewsRacks: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.8, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Station Kiosk', values: { colorway: 'metro_emerald', accentColor: '', widthSpan: 2.20, hasNewsRacks: true, openAmount: 0.8, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Closed Express Stall', values: { colorway: 'cobalt_express', accentColor: '', widthSpan: 1.85, hasNewsRacks: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Platform Stand', values: { colorway: 'vintage_burgundy', accentColor: '', widthSpan: 2.55, hasNewsRacks: true, openAmount: 1.0, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Late Commuter Edition', values: { colorway: 'metro_emerald', accentColor: '#FF9E2C', widthSpan: 2.05, hasNewsRacks: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shuttered Burgundy Box', values: { colorway: 'vintage_burgundy', accentColor: '#00E5FF', widthSpan: 2.35, hasNewsRacks: false, openAmount: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['platform_ticket_vending_machine', 'station_bench_wooden', 'vintage_platform_clock_post', 'commuter_coffee_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_emerald', 'vintage_burgundy', 'cobalt_express'], 'metro_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.85, 2.55, 2.20);
    const hasNewsRacks = options.hasNewsRacks !== undefined ? Boolean(options.hasNewsRacks) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.8);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasNewsRacks, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_emerald: { body: '#235946', trim: '#D4A24C', roof: '#2E3640', wood: '#9C6B3F', awningA: '#C93B4B', awningB: '#FFF6E5', glow: '#FF9E2C' },
        vintage_burgundy: { body: '#7C2935', trim: '#D8AC56', roof: '#343842', wood: '#8C5B34', awningA: '#235946', awningB: '#FFF5E0', glow: '#FFBE42' },
        cobalt_express: { body: '#244B82', trim: '#C2CDD8', roof: '#2B313B', wood: '#A8794B', awningA: '#D96B27', awningB: '#F2F6FA', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boothW = widthSpan * S;
    const boothD = 1.42 * S;
    const plinthH = 0.14 * S;
    const counterH = 0.82 * S;
    const lowerH = counterH - plinthH;
    const winH = 1.06 * S;
    const winW = boothW - 0.36 * S;
    const roofBaseY = counterH + winH;

    const L = strictLayout({
        S, boothW, boothD, plinthH, counterH, lowerH, winW, winH, roofBaseY,
        plinthW: boothW + 0.18 * S, plinthD: boothD + 0.18 * S,
        counterThick: 0.065 * S, counterOverhang: 0.24 * S,
        shutterH: winH - 0.06 * S, shutterThick: 0.048 * S,
        drawerW: 0.44 * S, drawerH: 0.11 * S, drawerD: 0.42 * S, drawerStroke: 0.26 * S,
        doorW: 0.72 * S, doorH: 1.66 * S,
        roofH: 0.38 * S, crownH: 0.24 * S,
        rClock: 0.17 * S, rBulb: 0.055 * S
    });

    const smooth = roleProfile ? clamp(roleProfile.smoothness, 2.35, 2.6, 2.45) : 2.45;
    const matBody = makeMat('mat_booth_body', 'primary_surface', { color: pal.body, roughness: 0.46, metalness: 0.12, microKind: 'panel_lines' });
    const matPlinth = makeMat('mat_booth_plinth', 'stone_mineral', { color: '#58606B', roughness: 0.88, metalness: 0.02 });
    const matWood = makeMat('mat_booth_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matTrim = makeMat('mat_booth_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_booth_iron', 'metal_hardware', { color: pal.roof, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matInterior = makeMat('mat_booth_interior', 'primary_surface', { color: '#EFE6D5', roughness: 0.82, metalness: 0.02 });
    const matAwningA = makeMat('mat_booth_awning_a', 'cloth_accent', { color: pal.awningA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matAwningB = makeMat('mat_booth_awning_b', 'cloth_accent', { color: pal.awningB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matPaper = makeMat('mat_booth_paper', 'secondary_trim', { color: '#F5EFE2', roughness: 0.86, metalness: 0.02 });
    const matMagRed = makeMat('mat_booth_mag_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.42, metalness: 0.04 });
    const matMagBlue = makeMat('mat_booth_mag_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.42, metalness: 0.04 });
    const matMagGold = makeMat('mat_booth_mag_gold', 'secondary_trim', { color: '#E0A83B', roughness: 0.42, metalness: 0.04 });
    const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
        color: '#9AD8F5', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMarquee = makeCanvasDecal('mat_booth_marquee', (ctx, w, h) => {
        ctx.fillStyle = '#1D232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.awningA;
        ctx.fillRect(26, 26, 48, h - 52);
        ctx.fillRect(w - 74, 26, 48, h - 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STATION NEWS', w * 0.5, h * 0.48, w - 180);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('PRESS  ·  MAPS  ·  TICKETS', w * 0.5, h * 0.78, w - 180);
    }, {
        width: 512, height: 144, transparent: false, roughness: 0.24, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matClockFace = makeCanvasDecal('mat_booth_clock_face', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#FFF8E8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#252B33';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? r * 0.70 : r * 0.78;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.90, cy + Math.sin(ang) * r * 0.90);
            ctx.lineWidth = i % 3 === 0 ? 9 : 5;
            ctx.stroke();
        }
        ctx.strokeStyle = '#1D2228';
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * 0.46, cy - r * 0.24); ctx.stroke();
        ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - r * 0.18, cy - r * 0.62); ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.04,
        dayEmissive: '#FFF2C8', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFE4A0', nightEmissiveIntensity: 0.95
    });

    const matPoster = makeCanvasDecal('mat_booth_poster', (ctx, w, h) => {
        ctx.fillStyle = '#F7F1E3';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.body;
        ctx.fillRect(14, 14, w - 28, 66);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO MAP', w * 0.5, 48, w - 48);
        ctx.lineWidth = 12;
        ctx.strokeStyle = '#C93B4B';
        ctx.beginPath(); ctx.moveTo(42, 120); ctx.lineTo(w - 42, 240); ctx.stroke();
        ctx.strokeStyle = '#2F6FD6';
        ctx.beginPath(); ctx.moveTo(42, 280); ctx.lineTo(w * 0.55, 145); ctx.lineTo(w - 40, 145); ctx.stroke();
        ctx.strokeStyle = '#3B8C5A';
        ctx.beginPath(); ctx.moveTo(78, 330); ctx.lineTo(w - 58, 330); ctx.stroke();
        for (const [sx, sy] of [[42, 120], [w * 0.55, 145], [w - 42, 240], [160, 224], [w - 58, 330]]) {
            ctx.fillStyle = '#FFF8EC';
            ctx.beginPath(); ctx.arc(sx, sy, 10, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#252B33';
            ctx.lineWidth = 4;
            ctx.stroke();
        }
    }, { width: 256, height: 384, transparent: false, roughness: 0.36, metalness: 0.04 });

    const matPosScreen = makeCanvasDecal('mat_booth_pos_screen', (ctx, w, h) => {
        ctx.fillStyle = '#152026';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 38px monospace';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText('$4.50', w - 20, h * 0.48, w - 40);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.18, metalness: 0.05,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_body) matByName.mat_booth_body.color.set(p.body);
        if (matByName.mat_booth_trim) matByName.mat_booth_trim.color.set(p.trim);
        if (matByName.mat_booth_iron) matByName.mat_booth_iron.color.set(p.roof);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_awning_a) matByName.mat_booth_awning_a.color.set(p.awningA);
        if (matByName.mat_booth_awning_b) matByName.mat_booth_awning_b.color.set(p.awningB);
        if (matByName.mat_booth_glow) {
            matByName.mat_booth_glow.color.set(g);
            setDayEmissive(matByName.mat_booth_glow, g, 0.24);
            setNightEmissive(matByName.mat_booth_glow, g, 1.55);
        }
        if (matByName.mat_booth_marquee) {
            setDayEmissive(matByName.mat_booth_marquee, g, 0.18);
            setNightEmissive(matByName.mat_booth_marquee, g, 1.15);
        }
        if (matByName.mat_booth_clock_face) {
            setDayEmissive(matByName.mat_booth_clock_face, '#FFF2C8', 0.12);
            setNightEmissive(matByName.mat_booth_clock_face, '#FFE4A0', 0.95);
        }
    });

    // 1. Plinth & Lower Kiosk Shell
    const plinth = markNamedPart(makeMesh('booth_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, 2, smooth), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const lowerBody = markNamedPart(makeMesh('booth_lower_body', makeRoundedBox(L.boothW, L.lowerH, L.boothD, 0.04 * S, 2, smooth, 0.985), matBody));
    lowerBody.position.set(0, L.plinthH + L.lowerH * 0.5 - 0.01 * S, 0);
    animGroup.add(lowerBody);

    // Front recessed wainscot bays (left & right of kickplate)
    const wainW = L.boothW * 0.41;
    const wainH = L.lowerH * 0.66;
    const wainGeo = makeRecessedPanel(wainW, wainH, 0.06 * S, 0.045 * S, 0.032 * S, 0.008 * S);
    for (const sgn of [-1, 1]) {
        const wBay = makeMesh(`booth_wainscot_${sgn > 0 ? 'l' : 'r'}`, wainGeo, matBody);
        wBay.position.set(sgn * (L.boothW * 0.24), L.plinthH + L.lowerH * 0.46, L.boothD * 0.5 + 0.016 * S);
        animGroup.add(wBay);
    }
    wainGeo.dispose();

    const kickPlate = makeMesh('booth_front_kickplate', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW - 0.12 * S, 0.09 * S, 0.03 * S, 0.01 * S, 1, 2.5)), matTrim);
    kickPlate.position.set(0, L.plinthH + 0.055 * S, L.boothD * 0.5 + 0.018 * S);
    animGroup.add(kickPlate);

    // 2. Corner Pilasters & Hollow Upper Service Bay
    const pilW = 0.16 * S;
    const pilH = L.lowerH + L.winH + 0.02 * S;
    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilW, pilH, pilW, 0.026 * S, 2, 2.5));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilW + 0.04 * S, 0.08 * S, pilW + 0.04 * S, 0.016 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.boothW * 0.5 - pilW * 0.34);
            const pz = sz * (L.boothD * 0.5 - pilW * 0.34);
            const pil = markNamedPart(makeMesh(`booth_pilaster_${tag}`, pilGeo, matBody));
            pil.position.set(px, L.plinthH + pilH * 0.5 - 0.01 * S, pz);
            const cap = makeMesh(`booth_pilaster_cap_${tag}`, capGeo, matTrim);
            cap.position.set(px, L.roofBaseY - 0.03 * S, pz);
            animGroup.add(pil, cap);
        }
    }
    pilGeo.dispose(); capGeo.dispose();

    // True hollow upper cabin: solid back wall + twin side walls with glass windows + interior shelf back
    const backWallThick = 0.14 * S;
    const upperBackWall = markNamedPart(makeMesh('booth_upper_back_wall', makeRoundedBox(L.boothW - 0.06 * S, L.winH + 0.04 * S, backWallThick, 0.025 * S, 2, smooth), matBody));
    upperBackWall.position.set(0, L.counterH + L.winH * 0.5, -L.boothD * 0.5 + backWallThick * 0.5 + 0.01 * S);
    animGroup.add(upperBackWall);

    const interiorBack = makeMesh('booth_interior_back_panel', makeRoundedBox(L.boothW - 0.24 * S, L.winH - 0.04 * S, 0.04 * S, 0.01 * S, 1, 2.5), matInterior);
    interiorBack.position.set(0, L.counterH + L.winH * 0.5, -L.boothD * 0.5 + backWallThick + 0.025 * S);
    animGroup.add(interiorBack);

    const sideFrameD = L.boothD - 0.26 * S;
    const sideFrameGeo = makeRecessedPanel(0.11 * S, L.winH - 0.04 * S, sideFrameD, 0.09 * S, 0.05 * S, 0.014 * S, { upAxis: '+x' });
    const sideGlassGeo = makeRoundedBox(0.022 * S, L.winH - 0.22 * S, sideFrameD - 0.18 * S, 0.005 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sf = markNamedPart(makeMesh(`booth_side_window_frame_${tag}`, sideFrameGeo, matBody));
        sf.position.set(sgn * (L.boothW * 0.5 - 0.065 * S), L.counterH + L.winH * 0.5, 0);
        if (sgn < 0) sf.rotation.y = Math.PI;
        const sg = makeMesh(`booth_side_window_glass_${tag}`, sideGlassGeo, matGlass, false);
        sg.position.set(sgn * (L.boothW * 0.5 - 0.065 * S), L.counterH + L.winH * 0.5, 0);
        animGroup.add(sf, sg);
    }
    sideFrameGeo.dispose(); sideGlassGeo.dispose();

    // Interior shelves & colorful stock rows visible through service bay
    const shelfW = L.boothW - 0.34 * S;
    const shelfGeo = makeRoundedBox(shelfW, 0.032 * S, 0.24 * S, 0.008 * S, 1, 2.5);
    const intBookGeo = makeRoundedBox(0.11 * S, 0.18 * S, 0.04 * S, 0.008 * S, 1, 2.5);
    const magMats = [matMagRed, matMagBlue, matMagGold, matPaper];
    for (let si = 0; si < 2; si++) {
        const sy = L.counterH + (0.28 + si * 0.34) * S;
        const sh = makeMesh(`booth_interior_shelf_${si + 1}`, shelfGeo, matWood);
        sh.position.set(0, sy, -L.boothD * 0.5 + backWallThick + 0.16 * S);
        animGroup.add(sh);
        const cols = 5;
        for (let ci = 0; ci < cols; ci++) {
            const bx = -shelfW * 0.38 + (ci / (cols - 1)) * shelfW * 0.76;
            const bk = makeMesh(`booth_shelf_mag_${si + 1}_${ci + 1}`, intBookGeo, magMats[(si * 3 + ci) % magMats.length]);
            bk.position.set(bx, sy + 0.105 * S, -L.boothD * 0.5 + backWallThick + 0.18 * S);
            bk.rotation.set(-0.18, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06);
            animGroup.add(bk);
        }
    }
    shelfGeo.dispose(); intBookGeo.dispose();

    // 3. Customer Serving Counter Ledge + Corbel Brackets
    const counterW = L.boothW + 0.14 * S;
    const counterD = L.boothD + L.counterOverhang;
    const counterMesh = markNamedPart(makeMesh('booth_counter_ledge', bakeConvexEdgeHighlight(makeRoundedBox(counterW, L.counterThick, counterD, 0.02 * S, 2, 2.5)), matWood));
    counterMesh.position.set(0, L.counterH - L.counterThick * 0.5, L.counterOverhang * 0.5);
    animGroup.add(counterMesh);

    for (const sgn of [-1, 1]) {
        const bx = sgn * (L.boothW * 0.38);
        makeStrutBetween(`booth_counter_corbel_${sgn > 0 ? 'l' : 'r'}`, [bx, L.counterH - 0.24 * S, L.boothD * 0.5 - 0.02 * S], [bx, L.counterH - L.counterThick, L.boothD * 0.5 + L.counterOverhang - 0.06 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    // Countertop props: retro POS register + folded newspaper stack
    const posX = -L.boothW * 0.28;
    const posBase = markNamedPart(makeMesh('booth_cash_register', makeRoundedBox(0.26 * S, 0.14 * S, 0.22 * S, 0.02 * S, 2, 2.5), matIron));
    posBase.position.set(posX, L.counterH + 0.07 * S, 0.12 * S);
    const posHood = makeMesh('booth_pos_hood', makeRoundedBox(0.22 * S, 0.12 * S, 0.12 * S, 0.018 * S, 2, 2.5), matTrim);
    posHood.position.set(posX, L.counterH + 0.18 * S, 0.09 * S);
    animGroup.add(posBase, posHood);
    mountSurfaceDecal('booth_pos_screen_decal', posHood, matPosScreen, [0.16 * S, 0.075 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const paperStackGeo = makeRoundedBox(0.28 * S, 0.036 * S, 0.22 * S, 0.008 * S, 1, 2.5);
    for (let pi = 0; pi < 3; pi++) {
        const st = makeMesh(`booth_counter_news_stack_${pi + 1}`, paperStackGeo, pi === 2 ? matMagRed : matPaper);
        st.position.set(L.boothW * 0.24 + (rand() - 0.5) * 0.02 * S, L.counterH + (0.018 + pi * 0.036) * S, L.boothD * 0.5 + 0.04 * S);
        st.rotation.y = (rand() - 0.5) * 0.16;
        animGroup.add(st);
    }
    paperStackGeo.dispose();

    // 4. Sliding Cash Drawer (prismatic_slide) under front right counter
    const drawerX = L.boothW * 0.22;
    const drawerY = L.counterH - L.counterThick - L.drawerH * 0.5 - 0.015 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [drawerX, drawerY, L.boothD * 0.5 + 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.45
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, openAmount * 0.45 * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('booth_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.02 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('booth_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.02 * S, L.drawerH + 0.014 * S, 0.028 * S, 0.008 * S, 2, 2.5)), matBody);
    drawerFront.position.set(0, 0, 0.01 * S);
    const drawerPull = makeMesh('booth_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matTrim);
    drawerPull.position.set(0, 0, 0.032 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 5. Articulated Front Service Canopy Shutter (hinge_mechanism, swings outward/upward around -X)
    const shutterPivot = markNamedPart(mountPivotAtLocal('shutter_pivot', animGroup, [0, L.roofBaseY - 0.04 * S, L.boothD * 0.5 + 0.028 * S], {
        role: 'canopy_shutter', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const shutterOff = makeOffsetGroup(shutterPivot, 'shutter_open_offset', { rot: [-openAmount * 1.46, 0, 0] });
    const shutterFrame = markNamedPart(makeMesh('booth_shutter_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.06 * S, L.shutterH, L.shutterThick, 0.016 * S, 2, 2.5)), matIron));
    shutterFrame.position.set(0, -L.shutterH * 0.5, 0);
    shutterOff.add(shutterFrame);

    const stripeCount = 7;
    const stripeW = (L.winW - 0.02 * S) / stripeCount;
    const stripeGeo = makeRoundedBox(stripeW - 0.006 * S, L.shutterH - 0.06 * S, 0.018 * S, 0.006 * S, 1, 2.5);
    for (let si = 0; si < stripeCount; si++) {
        const sx = -L.winW * 0.5 + 0.01 * S + (si + 0.5) * stripeW;
        const stripe = makeMesh(`booth_shutter_stripe_${si + 1}`, stripeGeo, si % 2 === 0 ? matAwningA : matAwningB);
        stripe.position.set(sx, -L.shutterH * 0.5, L.shutterThick * 0.5 + 0.006 * S);
        shutterOff.add(stripe);
    }
    stripeGeo.dispose();

    const shutterBar = makeMesh('booth_shutter_handle', bakeConvexEdgeHighlight(makeRoundedBox(L.winW * 0.42, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.5)), matTrim);
    shutterBar.position.set(0, -L.shutterH + 0.04 * S, L.shutterThick * 0.5 + 0.024 * S);
    shutterOff.add(shutterBar);

    // 6. Stepped Station Mansard Roof, Illuminated Marquee & Interior Pendant Lamp
    const cornice = markNamedPart(makeMesh('booth_roof_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.24 * S, 0.14 * S, L.boothD + 0.26 * S, 0.03 * S, 2, 2.5)), matIron));
    cornice.position.set(0, L.roofBaseY + 0.06 * S, 0.02 * S);
    const roofCrown = markNamedPart(makeMesh('booth_roof_crown', makeRoundedBox(L.boothW + 0.04 * S, L.roofH, L.boothD + 0.06 * S, 0.05 * S, 2, 2.4, 0.78), matIron));
    roofCrown.position.set(0, L.roofBaseY + 0.12 * S + L.roofH * 0.5, 0.01 * S);
    const roofCap = makeMesh('booth_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW * 0.72, 0.09 * S, L.boothD * 0.70, 0.024 * S, 2, 2.5)), matTrim);
    roofCap.position.set(0, L.roofBaseY + 0.12 * S + L.roofH + 0.035 * S, 0.01 * S);
    const roofVent = makeMesh('booth_roof_ventilator', makeRoundedBox(L.boothW * 0.42, L.crownH * 0.62, L.boothD * 0.36, 0.022 * S, 2, 2.5), matBody);
    roofVent.position.set(0, L.roofBaseY + 0.12 * S + L.roofH + 0.08 * S + L.crownH * 0.28, 0.01 * S);
    const roofVentCap = makeMesh('booth_roof_vent_cap', makeRoundedBox(L.boothW * 0.48, 0.055 * S, L.boothD * 0.42, 0.018 * S, 2, 2.5), matIron);
    roofVentCap.position.set(0, L.roofBaseY + 0.12 * S + L.roofH + 0.08 * S + L.crownH * 0.62, 0.01 * S);
    animGroup.add(cornice, roofCrown, roofCap, roofVent, roofVentCap);

    // Front illuminated marquee header box
    const marqueeW = L.boothW * 0.84;
    const marqueeH = 0.26 * S;
    const marqueeBox = markNamedPart(makeMesh('booth_marquee_box', bakeConvexEdgeHighlight(makeRoundedBox(marqueeW, marqueeH, 0.14 * S, 0.022 * S, 2, 2.5)), matTrim));
    marqueeBox.position.set(0, L.roofBaseY + 0.24 * S, L.boothD * 0.5 + 0.09 * S);
    animGroup.add(marqueeBox);
    mountSurfaceDecal('booth_marquee_sign', marqueeBox, matMarquee, [marqueeW - 0.07 * S, marqueeH - 0.05 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // Interior hanging station pendant lamp
    const lampCordY = L.roofBaseY - 0.02 * S;
    makeStrutBetween('booth_lamp_rod', [0, lampCordY, 0.06 * S], [0, lampCordY - 0.18 * S, 0.06 * S], 0.012 * S, matTrim, { parent: animGroup, embed: 0.015 * S });
    const shadeGeo = makeLatheProfile([[0, 0.11 * S], [0.03 * S, 0.105 * S], [0.15 * S, 0], [0.135 * S, 0], [0.022 * S, 0.092 * S], [0, 0.092 * S]], 12);
    const lampShade = makeMesh('booth_interior_lamp_shade', shadeGeo, matBody);
    lampShade.position.set(0, lampCordY - 0.24 * S, 0.06 * S);
    const lampBulb = makeMesh('booth_interior_lamp_bulb', new THREE.SphereGeometry(L.rBulb, 10, 8), matGlow, false);
    lampBulb.position.set(0, lampCordY - 0.24 * S, 0.06 * S);
    animGroup.add(lampShade, lampBulb);
    shadeGeo.dispose();

    // 7. Asymmetric Hero Accents: Double-Sided Platform Clock (+X) & Metro Route Map Board (-X)
    const clockX = L.boothW * 0.5 + 0.26 * S;
    const clockY = L.roofBaseY - 0.14 * S;
    makeStrutBetween('booth_clock_arm_top', [L.boothW * 0.5 - 0.02 * S, clockY + 0.08 * S, 0.12 * S], [clockX - L.rClock * 0.8, clockY + 0.08 * S, 0.12 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('booth_clock_arm_brace', [L.boothW * 0.5 - 0.02 * S, clockY - 0.16 * S, 0.12 * S], [clockX - L.rClock * 0.7, clockY + 0.05 * S, 0.12 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const clockGeo = makeLatheProfile([[0, -0.05 * S], [L.rClock, -0.05 * S], [L.rClock + 0.015 * S, 0], [L.rClock, 0.05 * S], [0, 0.05 * S]], 16);
    clockGeo.rotateX(Math.PI * 0.5);
    const clockBody = markNamedPart(makeMesh('booth_platform_clock', clockGeo, matTrim));
    clockBody.position.set(clockX, clockY, 0.12 * S);
    animGroup.add(clockBody);
    clockGeo.dispose();
    const clockDia = L.rClock * 1.76;
    mountSurfaceDecal('booth_clock_dial_front', clockBody, matClockFace, [clockDia, clockDia], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });
    mountSurfaceDecal('booth_clock_dial_back', clockBody, matClockFace, [clockDia, clockDia], { face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    const posterFrame = markNamedPart(makeMesh('booth_metro_poster_frame', makeRoundedBox(0.05 * S, 0.62 * S, 0.44 * S, 0.012 * S, 2, 2.5), matIron));
    mountOnBounds(posterFrame, lowerBody, '-x', 0.008 * S, [0, 0.04 * S, 0], animGroup);
    mountSurfaceDecal('booth_metro_poster_art', posterFrame, matPoster, [0.36 * S, 0.54 * S], { face: '-x', surfaceOffset: 0.005 * S, parent: animGroup });

    // 8. Rear Staff Service Door (-Z face, outward-swinging +Y on +X hinge) + Rear Louvered Vent
    const doorX = L.boothW * 0.16;
    const doorRecess = markNamedPart(makeMesh('booth_rear_door_alcove', makeRecessedPanel(L.doorW + 0.12 * S, L.doorH + 0.08 * S, 0.22 * S, 0.06 * S, 0.18 * S, 0.015 * S), matIron));
    doorRecess.rotation.y = Math.PI;
    doorRecess.position.set(doorX, L.plinthH + (L.doorH + 0.08 * S) * 0.5 - 0.01 * S, -L.boothD * 0.5 + 0.06 * S);
    animGroup.add(doorRecess);

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorX + L.doorW * 0.5, L.plinthH + L.doorH * 0.5, -L.boothD * 0.5 - 0.04 * S], {
        role: 'rear_service_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: 0.0
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, 0, 0] });
    const doorPanel = makeMesh('booth_rear_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.045 * S, 0.014 * S, 2, 2.5)), matBody);
    doorPanel.position.set(-L.doorW * 0.5, 0, 0);
    const doorHandle = makeMesh('booth_rear_door_handle', makeRoundedBox(0.03 * S, 0.11 * S, 0.04 * S, 0.008 * S, 1, 2.5), matTrim);
    doorHandle.position.set(-L.doorW + 0.09 * S, -0.04 * S, -0.036 * S);
    doorOff.add(doorPanel, doorHandle);

    const ventBox = makeMesh('booth_rear_vent_grille', makeRecessedPanel(0.42 * S, 0.36 * S, 0.06 * S, 0.04 * S, 0.035 * S, 0.008 * S), matIron);
    ventBox.rotation.y = Math.PI;
    ventBox.position.set(-L.boothW * 0.26, L.counterH + 0.42 * S, -L.boothD * 0.5 - 0.015 * S);
    const elecBox = makeMesh('booth_rear_utility_box', makeRoundedBox(0.28 * S, 0.34 * S, 0.11 * S, 0.018 * S, 2, 2.5), matIron);
    elecBox.position.set(-L.boothW * 0.26, L.plinthH + 0.42 * S, -L.boothD * 0.5 - 0.045 * S);
    animGroup.add(ventBox, elecBox);

    // 9. Optional Tiered Newspaper & Magazine Display Racks (structure knob)
    if (hasNewsRacks) {
        const rackW = L.boothW * 0.72;
        const frontRack = markNamedPart(makeMesh('booth_front_news_rack', makeRecessedPanel(rackW, 0.34 * S, 0.22 * S, 0.026 * S, 0.16 * S, 0.012 * S, { upAxis: '+y' }), matIron));
        frontRack.position.set(0, L.plinthH + 0.24 * S, L.boothD * 0.5 + 0.12 * S);
        animGroup.add(frontRack);

        const paperGeo = makeRoundedBox(0.18 * S, 0.24 * S, 0.045 * S, 0.008 * S, 1, 2.5);
        const frontCols = Math.max(4, Math.floor(rackW / (0.24 * S)));
        for (let fi = 0; fi < frontCols; fi++) {
            const fx = -rackW * 0.38 + (fi / (frontCols - 1)) * rackW * 0.76;
            const paper = makeMesh(`booth_front_paper_${fi + 1}`, paperGeo, magMats[fi % magMats.length]);
            paper.position.set(fx, L.plinthH + 0.34 * S, L.boothD * 0.5 + 0.12 * S);
            paper.rotation.set(-0.22, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.05);
            animGroup.add(paper);
        }

        const sideRack = markNamedPart(makeMesh('booth_side_magazine_rack', makeRoundedBox(0.22 * S, 0.62 * S, L.boothD * 0.68, 0.02 * S, 2, 2.5, 0.86), matIron));
        sideRack.position.set(L.boothW * 0.5 + 0.11 * S, L.plinthH + 0.31 * S, 0);
        animGroup.add(sideRack);

        const sidePaperGeo = makeRoundedBox(0.045 * S, 0.22 * S, 0.17 * S, 0.008 * S, 1, 2.5);
        for (let tier = 0; tier < 2; tier++) {
            for (let si = 0; si < 3; si++) {
                const sz = (-0.28 + si * 0.28) * S;
                const sp = makeMesh(`booth_side_mag_${tier + 1}_${si + 1}`, sidePaperGeo, magMats[(tier * 2 + si) % magMats.length]);
                sp.position.set(L.boothW * 0.5 + (0.17 - tier * 0.04) * S, L.plinthH + (0.28 + tier * 0.26) * S, sz);
                sp.rotation.set((rand() - 0.5) * 0.06, 0, 0.24);
                animGroup.add(sp);
            }
        }
        paperGeo.dispose(); sidePaperGeo.dispose();
    }

    // 10. Sockets & Analytical Physics Collider
    addSocket('tabletop_center', animGroup, [0, L.counterH, L.boothD * 0.5 + L.counterOverhang * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.roofBaseY + 0.12 * S + L.roofH + 0.08 * S + L.crownH * 0.65, 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.boothW * 0.5 - 0.05 * S, L.counterH + 0.55 * S, L.boothD * 0.5 + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_station_news_booth', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}