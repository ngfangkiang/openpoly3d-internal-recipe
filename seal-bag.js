// Asset: seal_bag | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Resealable stand-up food pouch with articulated zipper slider, recessed viewing window, and freshness valve.

export const meta = {
    id: 'seal_bag',
    name: 'Resealable Stand-Up Seal Bag',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'resealable_pouch', 'food_storage'],
    sceneTags: ['seal_bag', 'pouch', 'ziplock', 'food', 'packaging', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matcha_kraft', options: ['matcha_kraft', 'berry_foil', 'roast_espresso', 'frost_clear'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.68, min: 0.35, max: 0.90, step: 0.05 },
        zipSlide: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasFreshValveAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Matcha Kraft Pouch',
            values: { colorway: 'matcha_kraft', accentColor: '', fillRatio: 0.68, zipSlide: 0.0, hasFreshValveAndTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Snack Pack',
            values: { colorway: 'frost_clear', accentColor: '', fillRatio: 0.40, zipSlide: 0.2, hasFreshValveAndTag: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Family Roast Bag',
            values: { colorway: 'roast_espresso', accentColor: '', fillRatio: 0.90, zipSlide: 0.0, hasFreshValveAndTag: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Freshness LED Active',
            values: { colorway: 'berry_foil', accentColor: '#00E5FF', fillRatio: 0.75, zipSlide: 0.6, hasFreshValveAndTag: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Espresso Refill',
            values: { colorway: 'roast_espresso', accentColor: '#FF9E2C', fillRatio: 0.55, zipSlide: 0.8, hasFreshValveAndTag: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['artisan_coffee_tin', 'bento_lunch_box', 'vacuum_food_jar', 'grocery_tote_bag'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matcha_kraft', 'berry_foil', 'roast_espresso', 'frost_clear'], 'matcha_kraft');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.90, 0.68);
    const zipSlide = clamp(options.zipSlide, 0.0, 1.0, 0.0);
    const hasFreshValveAndTag = options.hasFreshValveAndTag !== undefined ? Boolean(options.hasFreshValveAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fillRatio, zipSlide, hasFreshValveAndTag, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        matcha_kraft: {
            pouch: '#C8A57B',
            trim: '#3B7A57',
            hardware: '#D4A24C',
            content: '#56A846',
            labelBg: '#FFF6E5',
            labelInk: '#2E4A36',
            seal: '#C93B4B',
            emissive: '#38E59B',
            title: 'MATCHA SEAL',
            sub: 'AIRTIGHT GRADE A'
        },
        berry_foil: {
            pouch: '#B8405E',
            trim: '#F2C1D1',
            hardware: '#E2C890',
            content: '#6D2E46',
            labelBg: '#FFF5F7',
            labelInk: '#6B1F35',
            seal: '#D4A24C',
            emissive: '#00E5FF',
            title: 'BERRY POUCH',
            sub: 'VACUUM LOCKED'
        },
        roast_espresso: {
            pouch: '#3A322D',
            trim: '#B8763E',
            hardware: '#D4A24C',
            content: '#6E4726',
            labelBg: '#F4E8D6',
            labelInk: '#2E221B',
            seal: '#C93B4B',
            emissive: '#FF9E2C',
            title: 'ROAST BEANS',
            sub: 'VALVE SEALED'
        },
        frost_clear: {
            pouch: '#DCE8F2',
            trim: '#2F6FD6',
            hardware: '#B8C4D0',
            content: '#E2B45C',
            labelBg: '#FFFFFF',
            labelInk: '#1E3A5F',
            seal: '#2F6FD6',
            emissive: '#00E5FF',
            title: 'FRESH LOCK',
            sub: 'ZIP-SEAL BAG'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.matcha_kraft;
    const ledHex = resolveHex(accentColor, pal.emissive);

    const puff = 0.72 + fillRatio * 0.45;
    const L = strictLayout({
        S,
        halfW: 0.135 * S,
        halfD: 0.068 * S * puff,
        bodyH: 0.340 * S,
        headerH: hasFreshValveAndTag ? 0.072 * S : 0.044 * S,
        gussetH: 0.022 * S,
        seamW: 0.015 * S,
        seamD: 0.010 * S,
        zipY: 0.336 * S,
        zipTravel: 0.105 * S,
        winW: 0.165 * S,
        winH: 0.118 * S,
        winD: 0.024 * S,
        winY: 0.125 * S,
        labelW: 0.160 * S,
        labelH: 0.076 * S,
        labelY: 0.258 * S,
        rValve: 0.022 * S,
        rSeal: 0.024 * S,
        hasFreshValveAndTag
    });

    const matPouch = makeMat('mat_bag_pouch', 'primary_surface', {
        color: pal.pouch,
        roughness: colorway === 'frost_clear' ? 0.46 : 0.76,
        metalness: colorway === 'berry_foil' ? 0.24 : 0.04,
        microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_bag_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.42,
        metalness: 0.16,
        microKind: 'leather'
    });
    const matHardware = makeMat('mat_bag_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matContent = makeMat('mat_bag_content', 'organic_skin', {
        color: pal.content,
        roughness: 0.62,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matSeal = makeMat('mat_bag_seal', 'cloth_accent', {
        color: pal.seal,
        roughness: 0.36,
        metalness: 0.14
    });
    const matKraft = makeMat('mat_bag_kraft', 'wood_natural', {
        color: '#D8BC94',
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cork'
    });
    const matGlass = makeMat('mat_bag_window_glass', 'glass_clear', {
        color: '#E6F7FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matEmissive = makeMat('mat_bag_fresh_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.16,
        metalness: 0.08,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const frontDecalMat = makeCanvasDecal('mat_bag_front_label', (ctx, w, h) => {
        ctx.fillStyle = pal.labelBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(28, 28, w - 56, 56);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.title, w * 0.5, 56, w - 76);
        ctx.fillStyle = pal.labelInk;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText(pal.sub, w * 0.5, 134, w - 72);
        ctx.font = '600 20px sans-serif';
        ctx.fillText('RESEALABLE ZIP LOCK  •  NET 250G', w * 0.5, 186, w - 72);
        ctx.fillStyle = pal.seal;
        ctx.fillRect(w * 0.22, 212, w * 0.56, 12);
    }, { width: 512, height: 256, roughness: 0.65, metalness: 0.02, transparent: false });

    const backDecalMat = makeCanvasDecal('mat_bag_back_label', (ctx, w, h) => {
        ctx.fillStyle = pal.labelBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.labelInk;
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = pal.labelInk;
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('NUTRITION & SEAL GUIDE', 36, 58, w - 72);
        ctx.fillRect(36, 72, w - 72, 5);
        ctx.font = '600 20px sans-serif';
        ctx.fillText('1. PRESS TRACK FIRMLY TO LOCK', 36, 108, w - 72);
        ctx.fillText('2. SLIDE CLASP ACROSS TOP RIM', 36, 138, w - 72);
        ctx.fillText('3. STORE COOL & DRY  •  100% FRESH', 36, 168, w - 72);
        let bx = 46;
        for (let i = 0; i < 28; i++) {
            const bw = (i % 3 === 0) ? 10 : (i % 2 === 0 ? 6 : 4);
            ctx.fillRect(bx, 196, bw, 46);
            bx += bw + 6;
            if (bx > w - 52) break;
        }
    }, { width: 512, height: 256, roughness: 0.68, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matcha_kraft;
        const glow = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_bag_pouch) matByName.mat_bag_pouch.color.set(p.pouch);
        if (matByName.mat_bag_trim) matByName.mat_bag_trim.color.set(p.trim);
        if (matByName.mat_bag_hardware) matByName.mat_bag_hardware.color.set(p.hardware);
        if (matByName.mat_bag_content) matByName.mat_bag_content.color.set(p.content);
        if (matByName.mat_bag_seal) matByName.mat_bag_seal.color.set(p.seal);
        if (matByName.mat_bag_fresh_led) {
            matByName.mat_bag_fresh_led.color.set(glow);
            setDayEmissive(matByName.mat_bag_fresh_led, glow, 0.22);
            setNightEmissive(matByName.mat_bag_fresh_led, glow, 1.35);
        }
    });

    const makeSuperEllipse = (rx, rz, segs = 20, power = 2.6) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const ca = Math.cos(a), sa = Math.sin(a);
            const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / power) * rx;
            const sz = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / power) * rz;
            pts.push([sx, sz]);
        }
        return pts;
    };

    const profileNodes = [
        { t: 0.00, y: L.gussetH * 0.45, rx: L.halfW * 0.88, rz: L.halfD * 0.92 },
        { t: 0.22, y: L.bodyH * 0.24, rx: L.halfW * 0.98, rz: L.halfD * 1.04 },
        { t: 0.52, y: L.bodyH * 0.54, rx: L.halfW * 0.96, rz: L.halfD * 0.88 },
        { t: 0.80, y: L.bodyH * 0.82, rx: L.halfW * 0.94, rz: L.halfD * 0.44 },
        { t: 1.00, y: L.bodyH, rx: L.halfW * 0.93, rz: 0.011 * S }
    ];

    const evalPouchHalfD = (yVal) => {
        for (let i = 0; i < profileNodes.length - 1; i++) {
            const a = profileNodes[i], b = profileNodes[i + 1];
            if (yVal <= b.y || i === profileNodes.length - 2) {
                const f = Math.max(0, Math.min(1, (yVal - a.y) / Math.max(1e-5, b.y - a.y)));
                return a.rz + (b.rz - a.rz) * f;
            }
        }
        return 0.011 * S;
    };

    const pathPts = profileNodes.map((n) => [0, n.y, 0]);
    const stations = profileNodes.map((n) => ({
        t: n.t,
        profile: makeSuperEllipse(n.rx, n.rz, 20, 2.5),
        scale: 1
    }));

    const pouchGeo = makeLoftSurface(pathPts, stations, {
        tubularSeg: 18,
        radialSeg: 20,
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    const pouchMesh = markNamedPart(makeMesh('pouch_body_loft', pouchGeo, matPouch));
    animGroup.add(pouchMesh);
    pouchGeo.dispose();

    const gussetGeo = makeRoundedBox(L.halfW * 1.84, L.gussetH, L.halfD * 1.92, 0.008 * S, 2, 2.4);
    const gussetMesh = markNamedPart(makeMesh('pouch_bottom_gusset', gussetGeo, matTrim));
    gussetMesh.position.set(0, L.gussetH * 0.5, 0);
    animGroup.add(gussetMesh);
    gussetGeo.dispose();

    const gussetRimGeo = makeRoundedBox(L.halfW * 1.92, 0.009 * S, L.halfD * 1.72, 0.003 * S, 1, 2.2);
    const gussetRim = makeMesh('pouch_gusset_seam_rim', gussetRimGeo, matPouch);
    gussetRim.position.set(0, L.gussetH + 0.003 * S, 0);
    animGroup.add(gussetRim);
    gussetRimGeo.dispose();

    const seamGeo = makeRoundedBox(L.seamW, L.bodyH + L.headerH - 0.016 * S, L.seamD, 0.003 * S, 1, 2.2);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const seam = markNamedPart(makeMesh(`pouch_side_seam_${tag}`, seamGeo, matTrim));
        seam.position.set(sgn * (L.halfW * 0.94 + L.seamW * 0.25), (L.bodyH + L.headerH) * 0.5 + 0.004 * S, 0);
        animGroup.add(seam);
    }
    seamGeo.dispose();

    const crimpGeo = makeRoundedBox(L.seamW * 0.72, 0.005 * S, L.seamD + 0.005 * S, 0.0015 * S, 1, 2.0);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        for (let i = 0; i < 4; i++) {
            const rib = makeMesh(`pouch_crimp_${tag}_${i + 1}`, crimpGeo, matHardware);
            rib.position.set(sgn * (L.halfW * 0.94 + L.seamW * 0.28), 0.075 * S + i * 0.072 * S, 0);
            animGroup.add(rib);
        }
    }
    crimpGeo.dispose();

    const headerGeo = makeRoundedBox(L.halfW * 1.94, L.headerH, 0.016 * S, 0.004 * S, 1, 2.3);
    const headerMesh = markNamedPart(makeMesh('pouch_top_header', headerGeo, matPouch));
    headerMesh.position.set(0, L.bodyH + L.headerH * 0.5 - 0.006 * S, 0);
    animGroup.add(headerMesh);
    headerGeo.dispose();

    const notchGeo = makeRoundedBox(0.014 * S, 0.009 * S, 0.022 * S, 0.002 * S, 1, 2.0);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const notch = makeMesh(`pouch_tear_notch_${tag}`, notchGeo, matSeal);
        notch.position.set(sgn * (L.halfW * 0.97), L.bodyH + L.headerH * 0.56, 0);
        animGroup.add(notch);
    }
    notchGeo.dispose();

    const trackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 1.88, 0.015 * S, 0.026 * S, 0.004 * S, 1, 2.2));
    const trackMesh = markNamedPart(makeMesh('pouch_zipper_track', trackGeo, matTrim));
    trackMesh.position.set(0, L.zipY, 0);
    animGroup.add(trackMesh);
    trackGeo.dispose();

    const railGeo = makeRoundedBox(L.halfW * 1.84, 0.005 * S, 0.032 * S, 0.002 * S, 1, 2.0);
    for (const [rIdx, ryOff] of [[1, 0.004 * S], [2, -0.004 * S]]) {
        const rail = makeMesh(`pouch_zipper_rail_${rIdx}`, railGeo, matHardware);
        rail.position.set(0, L.zipY + ryOff, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const zipperSliderPivot = mountPivotAtLocal('zipper_slider_pivot', animGroup, [0, L.zipY, 0], {
        role: 'zipper_slide',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [-L.zipTravel, L.zipTravel] },
        defaultOpenRatio: 0
    });
    const slideX = -L.zipTravel + zipSlide * (L.zipTravel * 2);
    const zipperSliderOffset = makeOffsetGroup(zipperSliderPivot, 'zipper_slider_offset', { rot: [0, 0, 0], pos: [slideX, 0, 0] });

    const sliderBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.028 * S, 0.040 * S, 0.006 * S, 2, 2.3));
    zipperSliderOffset.add(markNamedPart(makeMesh('zipper_slider_body', sliderBodyGeo, matHardware)));
    sliderBodyGeo.dispose();

    const sliderTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.2));
    const sliderTab = makeMesh('zipper_slider_tab', sliderTabGeo, matSeal);
    sliderTab.position.set(0, 0.014 * S, 0.014 * S);
    sliderTab.rotation.x = 0.25;
    zipperSliderOffset.add(sliderTab);
    sliderTabGeo.dispose();

    const winSurfaceZ = evalPouchHalfD(L.winY);
    const winFrameGeo = makeRecessedPanel(L.winW, L.winH, L.winD, 0.013 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
    const winFrame = markNamedPart(makeMesh('pouch_window_frame', winFrameGeo, matTrim));
    winFrame.position.set(0, L.winY, winSurfaceZ - 0.004 * S);
    winFrame.rotation.x = -0.05;
    animGroup.add(winFrame);
    winFrameGeo.dispose();

    const winGlassGeo = makeRoundedBox(L.winW - 0.024 * S, L.winH - 0.024 * S, 0.004 * S, 0.0015 * S, 1, 2.0);
    const winGlass = markNamedPart(makeMesh('pouch_window_glass', winGlassGeo, matGlass, false));
    winGlass.position.set(0, L.winY, winSurfaceZ + L.winD * 0.5 - 0.007 * S);
    winGlass.rotation.x = -0.05;
    animGroup.add(winGlass);
    winGlassGeo.dispose();

    const contentCount = Math.max(4, Math.min(7, Math.round(3 + fillRatio * 4.5)));
    for (let i = 0; i < contentCount; i++) {
        const col = (i % 3) - 1;
        const row = Math.floor(i / 3);
        const rBlob = (0.017 + (i % 2) * 0.003) * S;
        const blobGeo = makeSmoothBlob(rBlob, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: 1.25, scaleY: 0.88, scaleZ: 0.72, seed: 31 + i * 17 });
        const blobMesh = makeMesh(`pouch_content_${i + 1}`, blobGeo, matContent);
        const cx = col * 0.036 * S + (rand() - 0.5) * 0.010 * S;
        const cy = L.winY - L.winH * 0.24 + row * 0.030 * S + (rand() - 0.5) * 0.006 * S;
        const cz = winSurfaceZ - 0.003 * S;
        blobMesh.position.set(cx, cy, cz);
        blobMesh.rotation.set((rand() - 0.5) * 0.14, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.22);
        animGroup.add(blobMesh);
        blobGeo.dispose();
    }

    const frontLabelZ = evalPouchHalfD(L.labelY);
    const frontPlaqueGeo = makeRoundedBox(L.labelW, L.labelH, 0.014 * S, 0.003 * S, 1, 2.2);
    const frontPlaque = markNamedPart(makeMesh('pouch_front_label_plaque', frontPlaqueGeo, matKraft));
    frontPlaque.position.set(0, L.labelY, frontLabelZ - 0.001 * S);
    frontPlaque.rotation.x = -0.22;
    animGroup.add(frontPlaque);
    frontPlaqueGeo.dispose();
    mountSurfaceDecal('pouch_front_label_decal', frontPlaque, frontDecalMat, [L.labelW * 0.94, L.labelH * 0.92], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto'
    });

    const backLabelY = 0.165 * S;
    const backLabelZ = -evalPouchHalfD(backLabelY);
    const backPlaqueGeo = makeRoundedBox(L.labelW * 0.96, L.labelH * 1.12, 0.014 * S, 0.003 * S, 1, 2.2);
    const backPlaque = markNamedPart(makeMesh('pouch_back_label_plaque', backPlaqueGeo, matKraft));
    backPlaque.position.set(0, backLabelY, backLabelZ + 0.001 * S);
    backPlaque.rotation.x = 0.14;
    animGroup.add(backPlaque);
    backPlaqueGeo.dispose();
    mountSurfaceDecal('pouch_back_label_decal', backPlaque, backDecalMat, [L.labelW * 0.90, L.labelH * 1.04], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto'
    });

    if (hasFreshValveAndTag) {
        const hangRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.010 * S, -0.012 * S], [0.018 * S, -0.012 * S], [0.018 * S, 0.012 * S], [0.010 * S, 0.012 * S]
        ], 14));
        const hangRing = markNamedPart(makeMesh('pouch_hang_grommet', hangRingGeo, matHardware));
        hangRing.rotation.x = Math.PI * 0.5;
        hangRing.position.set(0, L.bodyH + L.headerH * 0.64, 0);
        animGroup.add(hangRing);
        hangRingGeo.dispose();

        const stripGeo = makeRoundedBox(L.halfW * 1.92, 0.006 * S, 0.022 * S, 0.002 * S, 1, 2.0);
        const tearStrip = makeMesh('pouch_tear_perf_strip', stripGeo, matTrim);
        tearStrip.position.set(0, L.bodyH + L.headerH * 0.34, 0);
        animGroup.add(tearStrip);
        stripGeo.dispose();

        const sealY = 0.285 * S;
        const sealZ = evalPouchHalfD(sealY) + 0.004 * S;
        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rSeal, 0], [L.rSeal * 0.96, 0.009 * S], [L.rSeal * 0.72, 0.012 * S], [0, 0.012 * S]
        ], 16));
        const waxSeal = markNamedPart(makeMesh('pouch_security_wax_seal', sealGeo, matSeal));
        waxSeal.rotation.set(Math.PI * 0.5 - 0.22, 0, 0.08);
        waxSeal.position.set(L.halfW * 0.62, sealY, sealZ);
        animGroup.add(waxSeal);
        sealGeo.dispose();

        const ledDotGeo = makeLatheProfile([
            [0, 0], [L.rSeal * 0.42, 0], [L.rSeal * 0.36, 0.005 * S], [0, 0.005 * S]
        ], 12);
        const ledDot = markNamedPart(makeMesh('pouch_freshness_led', ledDotGeo, matEmissive, false));
        ledDot.rotation.set(Math.PI * 0.5 - 0.22, 0, 0.08);
        ledDot.position.set(L.halfW * 0.62, sealY + 0.002 * S, sealZ + 0.011 * S);
        animGroup.add(ledDot);
        ledDotGeo.dispose();

        const valveY = 0.268 * S;
        const valveZ = -evalPouchHalfD(valveY) - 0.003 * S;
        const valveRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rValve, 0], [L.rValve, 0.009 * S], [L.rValve * 0.68, 0.011 * S], [0, 0.008 * S]
        ], 16));
        const backValve = markNamedPart(makeMesh('pouch_degassing_valve', valveRingGeo, matHardware));
        backValve.rotation.x = -Math.PI * 0.5 + 0.22;
        backValve.position.set(0, valveY, valveZ);
        animGroup.add(backValve);
        valveRingGeo.dispose();

        const valveLedGeo = makeLatheProfile([
            [0, 0], [L.rValve * 0.35, 0], [L.rValve * 0.35, 0.004 * S], [0, 0.004 * S]
        ], 10);
        const valveLed = makeMesh('pouch_valve_indicator', valveLedGeo, matEmissive, false);
        valveLed.rotation.x = -Math.PI * 0.5 + 0.22;
        valveLed.position.set(0, valveY + 0.001 * S, valveZ - 0.009 * S);
        animGroup.add(valveLed);
        valveLedGeo.dispose();

        const cordPts = [
            [-L.halfW * 0.90, L.bodyH + L.headerH * 0.56, 0],
            [-L.halfW * 1.12, L.bodyH + L.headerH * 0.42, 0.006 * S],
            [-L.halfW * 1.18, L.bodyH * 0.86, 0.004 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0035 * S, 10, 6);
        animGroup.add(makeMesh('pouch_tag_cord', cordGeo, matTrim));
        cordGeo.dispose();

        const hangTagGeo = makeRoundedBox(0.044 * S, 0.068 * S, 0.008 * S, 0.0025 * S, 1, 2.2);
        const hangTag = markNamedPart(makeMesh('pouch_kraft_hang_tag', hangTagGeo, matKraft));
        hangTag.position.set(-L.halfW * 1.18, L.bodyH * 0.76, 0.004 * S);
        hangTag.rotation.set(0.04, 0.18, -0.06);
        animGroup.add(hangTag);
        hangTagGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_seal_bag_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}