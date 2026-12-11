// Asset: candy_bench | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Whimsical vinyl-chibi Candy Park Bench with wafer-frosting seat, peppermint cane frame, macaron pillow, optional lollipop lamp & frosting canopy.
export const meta = {
    id: 'candy_bench',
    name: 'Candy Park Bench',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'night_glow', 'surface_placement'],
    sceneTags: ['candy', 'bench', 'fairytale', 'park', 'seating', 'dessert', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_cream', options: ['strawberry_cream', 'mint_choco', 'blueberry_lemon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        benchWidth: { type: 'number', group: 'proportion', default: 1.60, min: 1.25, max: 1.95, step: 0.15 },
        hasLollipopLamp: { type: 'boolean', group: 'structure', default: true },
        hasFrostingCanopy: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Lollipop Bench', values: { colorway: 'strawberry_cream', accentColor: '', benchWidth: 1.60, hasLollipopLamp: true, hasFrostingCanopy: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mint Bench', values: { colorway: 'mint_choco', accentColor: '', benchWidth: 1.25, hasLollipopLamp: false, hasFrostingCanopy: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Frosting Pavilion', values: { colorway: 'strawberry_cream', accentColor: '', benchWidth: 1.95, hasLollipopLamp: true, hasFrostingCanopy: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Twilight Candy Glow', values: { colorway: 'blueberry_lemon', accentColor: '#FF6FB5', benchWidth: 1.60, hasLollipopLamp: true, hasFrostingCanopy: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mint Awning Bench', values: { colorway: 'mint_choco', accentColor: '#56F0C8', benchWidth: 1.75, hasLollipopLamp: false, hasFrostingCanopy: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['candy_lollipop_lamp', 'candy_gingerbread_house', 'candy_gumdrop_tree', 'candy_wafer_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFlaredRoof, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_cream', 'mint_choco', 'blueberry_lemon'], 'strawberry_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const benchWidth = clamp(options.benchWidth, 1.25, 1.95, 1.60);
    const hasLollipopLamp = options.hasLollipopLamp !== undefined ? Boolean(options.hasLollipopLamp) : true;
    const hasFrostingCanopy = options.hasFrostingCanopy !== undefined ? Boolean(options.hasFrostingCanopy) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, benchWidth, hasLollipopLamp, hasFrostingCanopy, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_cream: {
            wafer: '#D99E64', cocoa: '#5B3423', frosting: '#FF82B2', cream: '#FFF6EA',
            candyA: '#5CD6B8', candyB: '#FFD15C', brass: '#D8A44C', glow: '#FF7EB6'
        },
        mint_choco: {
            wafer: '#CFA06E', cocoa: '#472B1E', frosting: '#68D8B8', cream: '#F6FFF9',
            candyA: '#FF7EA8', candyB: '#FFE066', brass: '#D4A24C', glow: '#56F0C8'
        },
        blueberry_lemon: {
            wafer: '#DFB780', cocoa: '#4E374B', frosting: '#7593F5', cream: '#FFF9EC',
            candyA: '#FFE066', candyB: '#FF85A2', brass: '#D8A44C', glow: '#FFE066'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: benchWidth * S,
        seatY: 0.45 * S,
        seatD: 0.52 * S,
        seatBaseH: 0.065 * S,
        cushionH: 0.055 * S,
        backTilt: -0.17,
        backH: 0.46 * S,
        backD: 0.075 * S,
        backCenterY: 0.72 * S,
        backCenterZ: -0.24 * S,
        armY: 0.65 * S,
        legSpanX: (benchWidth * 0.5 - 0.14) * S,
        legFrontZ: 0.19 * S,
        legBackZ: -0.21 * S,
        rLegBase: 0.048 * S,
        rLegTop: 0.036 * S,
        rArm: 0.032 * S,
        rLolli: 0.17 * S,
        lampX: -(benchWidth * 0.5 + 0.16) * S,
        lampZ: -0.22 * S,
        lampH: 1.84 * S,
        canopyY: 2.02 * S,
        canopyW: (benchWidth + 0.42) * S,
        canopyD: 1.02 * S,
        canopyPitchH: 0.26 * S
    });

    const matWafer = makeMat('mat_candy_wafer', 'wood_natural', {
        color: pal.wafer, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket', weathering: 'none'
    });
    const matCocoa = makeMat('mat_candy_cocoa', 'wood_natural', {
        color: pal.cocoa, roughness: 0.68, metalness: 0.04, weathering: 'none'
    });
    const matFrosting = makeMat('mat_candy_frosting', 'primary_surface', {
        color: pal.frosting, roughness: 0.30, metalness: 0.04, clearcoat: 0.50, clearcoatRoughness: 0.22, weathering: 'none'
    });
    const matCream = makeMat('mat_candy_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.44, metalness: 0.02, weathering: 'none'
    });
    const matCandyA = makeMat('mat_candy_accent_a', 'cloth_accent', {
        color: pal.candyA, roughness: 0.24, metalness: 0.06, clearcoat: 0.55, clearcoatRoughness: 0.18, weathering: 'none'
    });
    const matCandyB = makeMat('mat_candy_accent_b', 'cloth_accent', {
        color: pal.candyB, roughness: 0.24, metalness: 0.06, clearcoat: 0.55, clearcoatRoughness: 0.18, weathering: 'none'
    });
    const matBrass = makeMat('mat_candy_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, weathering: 'none'
    });
    const matGlow = makeMat('mat_candy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_candy_wafer) matByName.mat_candy_wafer.color.set(p.wafer);
        if (matByName.mat_candy_cocoa) matByName.mat_candy_cocoa.color.set(p.cocoa);
        if (matByName.mat_candy_frosting) matByName.mat_candy_frosting.color.set(p.frosting);
        if (matByName.mat_candy_cream) matByName.mat_candy_cream.color.set(p.cream);
        if (matByName.mat_candy_accent_a) matByName.mat_candy_accent_a.color.set(p.candyA);
        if (matByName.mat_candy_accent_b) matByName.mat_candy_accent_b.color.set(p.candyB);
        if (matByName.mat_candy_glow) {
            matByName.mat_candy_glow.color.set(g);
            setDayEmissive(matByName.mat_candy_glow, g, 0.22);
            setNightEmissive(matByName.mat_candy_glow, g, 1.45);
        }
    });

    const smooth = roleProfile ? Math.min(2.55, Math.max(2.20, roleProfile.smoothness || 2.35)) : 2.35;
    const benchGroup = markNamedPart(makeGroup('candy_bench_body'));
    animGroup.add(benchGroup);

    // 1. Grounded Peppermint Legs, Foot Pads & Structural Stretchers
    const legH = L.seatY - L.seatBaseH * 0.5 + 0.015 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBase * 1.18, 0], [L.rLegBase * 1.18, 0.032 * S],
        [L.rLegBase * 0.85, 0.055 * S], [L.rLegTop * 0.92, legH * 0.45],
        [L.rLegTop * 1.12, legH * 0.72], [L.rLegTop, legH], [0, legH]
    ], 12);
    const footPadGeo = makeLatheProfile([
        [0, 0], [L.rLegBase * 1.38, 0], [L.rLegBase * 1.35, 0.024 * S],
        [L.rLegBase * 1.12, 0.038 * S], [0, 0.038 * S]
    ], 12);
    const ringGeo = makeLatheProfile([
        [0, 0], [L.rLegTop * 1.24, 0], [L.rLegTop * 1.28, 0.018 * S],
        [L.rLegTop * 1.24, 0.036 * S], [0, 0.036 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.legSpanX;
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lz = sz > 0 ? L.legFrontZ : L.legBackZ;
            const leg = markNamedPart(makeMesh(`bench_leg_${xTag}_${zTag}`, legGeo, matCream));
            leg.position.set(lx, 0, lz);
            const pad = makeMesh(`bench_foot_pad_${xTag}_${zTag}`, footPadGeo, matCocoa);
            pad.position.set(lx, 0, lz);
            const bandLow = makeMesh(`bench_leg_band_low_${xTag}_${zTag}`, ringGeo, matFrosting);
            bandLow.position.set(lx, legH * 0.30, lz);
            const bandHigh = makeMesh(`bench_leg_band_high_${xTag}_${zTag}`, ringGeo, matFrosting);
            bandHigh.position.set(lx, legH * 0.64, lz);
            benchGroup.add(leg, pad, bandLow, bandHigh);
        }
        // Side apron & lower stretcher connecting front and back legs
        makeStrutBetween(
            `bench_side_stretcher_${xTag}`,
            [lx, 0.14 * S, L.legBackZ], [lx, 0.14 * S, L.legFrontZ],
            0.022 * S, matCocoa, { parent: benchGroup, embed: 0.02 * S }
        );
        const sideApron = makeMesh(`bench_side_apron_${xTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.075 * S, L.seatD * 0.84, 0.016 * S, 2, smooth)), matCocoa);
        sideApron.position.set(lx, L.seatY - L.seatBaseH - 0.02 * S, (L.legFrontZ + L.legBackZ) * 0.5);
        benchGroup.add(sideApron);
    }
    legGeo.dispose(); footPadGeo.dispose(); ringGeo.dispose();

    // Full-span under-seat longitudinal stretchers & scalloped front apron
    makeStrutBetween('bench_cross_stretcher_rear', [-L.legSpanX, 0.14 * S, L.legBackZ], [L.legSpanX, 0.14 * S, L.legBackZ], 0.024 * S, matCocoa, { parent: benchGroup, embed: 0.02 * S });
    makeStrutBetween('bench_cross_stretcher_mid', [-L.legSpanX, 0.14 * S, 0], [L.legSpanX, 0.14 * S, 0], 0.020 * S, matBrass, { parent: benchGroup, embed: 0.02 * S });
    const frontApron = markNamedPart(makeMesh('bench_front_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.22 * S, 0.068 * S, 0.044 * S, 0.014 * S, 2, smooth)), matCocoa));
    frontApron.position.set(0, L.seatY - L.seatBaseH - 0.022 * S, L.legFrontZ - 0.01 * S);
    benchGroup.add(frontApron);

    // 2. Wafer-Biscuit Seat Base + Plump 3-Cushion Candy Seat + Frosting Drips
    const seatBase = markNamedPart(makeMesh('bench_seat_wafer', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.seatBaseH, L.seatD, 0.022 * S, 2, smooth, 0.98)), matWafer));
    seatBase.position.set(0, L.seatY - L.seatBaseH * 0.5, 0);
    benchGroup.add(seatBase);

    const cushionCount = 3;
    const cushionGap = 0.014 * S;
    const cushionW = (L.benchW - 0.09 * S - cushionGap * (cushionCount - 1)) / cushionCount;
    const cushionGeo = bakeConvexEdgeHighlight(makeRoundedBox(cushionW, L.cushionH, L.seatD - 0.05 * S, 0.024 * S, 3, 2.20));
    const seatTopY = L.seatY + L.cushionH - 0.008 * S;
    for (let i = 0; i < cushionCount; i++) {
        const cx = -((cushionCount - 1) * 0.5) * (cushionW + cushionGap) + i * (cushionW + cushionGap);
        const cushion = markNamedPart(makeMesh(`bench_seat_cushion_${i + 1}`, cushionGeo, i === 1 ? matCream : matFrosting));
        cushion.position.set(cx, L.seatY + L.cushionH * 0.5 - 0.008 * S, 0.006 * S);
        benchGroup.add(cushion);
    }
    cushionGeo.dispose();

    // Sculpted glossy frosting drips along front seat lip
    const dripCount = 7;
    const dripGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 1.35, scaleZ: 0.72, seed: 11 });
    for (let d = 0; d < dripCount; d++) {
        const t = d / (dripCount - 1);
        const dx = (t - 0.5) * (L.benchW - 0.24 * S);
        const dropScaleY = 0.78 + (d % 2 === 0 ? 0.34 : 0.08);
        const drip = makeMesh(`seat_frosting_drip_${d + 1}`, dripGeo, matFrosting);
        drip.position.set(dx, L.seatY - 0.018 * S, L.seatD * 0.5 - 0.012 * S);
        drip.scale.set(1.0, dropScaleY, 1.0);
        benchGroup.add(drip);
    }
    dripGeo.dispose();

    // 3. Sculpted Backrest Frame (Recessed Wafer + Frosting Panel + Rear Waffle Lattice + Crest Gumdrops)
    const backGroup = markNamedPart(makeGroup('bench_backrest_group'));
    backGroup.position.set(0, L.backCenterY, L.backCenterZ);
    backGroup.rotation.x = L.backTilt;
    benchGroup.add(backGroup);

    const backW = L.benchW - 0.10 * S;
    const backFrame = markNamedPart(makeMesh('bench_backrest_frame', makeRecessedPanel(backW, L.backH, L.backD, 0.058 * S, 0.026 * S, 0.014 * S, { upAxis: '+z' }), matWafer));
    backGroup.add(backFrame);

    const backFrostingInset = makeMesh('bench_backrest_frosting', makeRoundedBox(backW - 0.125 * S, L.backH - 0.125 * S, 0.024 * S, 0.010 * S, 2, 2.30), matCream);
    backFrostingInset.position.set(0, 0, 0.016 * S);
    backGroup.add(backFrostingInset);

    // 512px Candy Swirl Crest Medallion on front backrest center
    const medallionGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.125 * S, 0.012 * S], [0.112 * S, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const medallionDisc = markNamedPart(makeMesh('bench_back_medallion', medallionGeo, matBrass));
    medallionDisc.rotation.x = Math.PI * 0.5;
    medallionDisc.position.set(0, 0, 0.024 * S);
    backGroup.add(medallionDisc);
    medallionGeo.dispose();

    const swirlDecalMat = makeCanvasDecal('mat_candy_swirl_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cream;
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, maxR = w * 0.46;
        for (let i = 0; i < 6; i++) {
            const a0 = (i / 6) * Math.PI * 2;
            const a1 = a0 + Math.PI / 6;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            for (let s = 0; s <= 18; s++) {
                const frac = s / 18;
                const ang = a0 + frac * 1.45;
                ctx2d.lineTo(cx + Math.cos(ang) * maxR * frac, cy + Math.sin(ang) * maxR * frac);
            }
            for (let s = 18; s >= 0; s--) {
                const frac = s / 18;
                const ang = a1 + frac * 1.45;
                ctx2d.lineTo(cx + Math.cos(ang) * maxR * frac, cy + Math.sin(ang) * maxR * frac);
            }
            ctx2d.closePath();
            ctx2d.fillStyle = i % 2 === 0 ? pal.frosting : pal.candyA;
            ctx2d.fill();
        }
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx2d.fillStyle = pal.candyB;
        ctx2d.fill();
        ctx2d.lineWidth = w * 0.035;
        ctx2d.strokeStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, maxR, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.24, metalness: 0.08, clipCircle: true });

    mountSurfaceDecal('bench_crest_decal', backFrostingInset, swirlDecalMat, [0.195 * S, 0.195 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.028 * S, parent: backGroup
    });

    // Flanking glowing sugar-star buttons on backrest (localized emissive <= 10%)
    const starStudGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.040 * S, 0.012 * S], [0.026 * S, 0.022 * S], [0, 0.024 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const star = makeMesh(`bench_back_glow_stud_${sx > 0 ? 'l' : 'r'}`, starStudGeo, matGlow, false);
        star.rotation.x = Math.PI * 0.5;
        star.position.set(sx * (backW * 0.30), 0, 0.024 * S);
        backGroup.add(star);
    }
    starStudGeo.dispose();

    // Back 3/4 Polish: Chocolate Waffle Lattice & Brass Corner Bolts on -Z face
    const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(backW - 0.14 * S, 0.034 * S, 0.026 * S, 0.008 * S, 1, 2.5));
    for (const ry of [-L.backH * 0.24, L.backH * 0.24]) {
        const rail = makeMesh(`bench_rear_rail_${ry > 0 ? 'top' : 'bot'}`, rearRailGeo, matCocoa);
        rail.position.set(0, ry, -L.backD * 0.5 - 0.008 * S);
        backGroup.add(rail);
    }
    rearRailGeo.dispose();

    const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.backH - 0.10 * S, 0.022 * S, 0.008 * S, 1, 2.5));
    for (const rx of [-backW * 0.26, 0, backW * 0.26]) {
        const rib = makeMesh(`bench_rear_rib_${rx < 0 ? 'r' : rx > 0 ? 'l' : 'c'}`, rearRibGeo, matCocoa);
        rib.position.set(rx, 0, -L.backD * 0.5 - 0.006 * S);
        backGroup.add(rib);
    }
    rearRibGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`bench_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            bolt.position.set(sx * (backW * 0.42), sy * (L.backH * 0.38), -L.backD * 0.5 - 0.008 * S);
            backGroup.add(bolt);
        }
    }
    rivetGeo.dispose();

    // Top-Down Polish: Scalloped Frosting Crest & 5 Plump Gumdrop Finials on top of backrest
    const crestBar = makeMesh('bench_back_crest_icing', bakeConvexEdgeHighlight(makeRoundedBox(backW + 0.02 * S, 0.048 * S, L.backD + 0.022 * S, 0.020 * S, 2, 2.25)), matFrosting);
    crestBar.position.set(0, L.backH * 0.5 + 0.012 * S, 0);
    backGroup.add(crestBar);

    const gumGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.05, seed: 23 });
    for (let g = 0; g < 5; g++) {
        const gx = ((g / 4) - 0.5) * (backW - 0.20 * S);
        const gMat = g === 2 ? matCandyB : (g % 2 === 0 ? matCandyA : matCream);
        const gum = makeMesh(`bench_crest_gumdrop_${g + 1}`, gumGeo, gMat);
        gum.position.set(gx, L.backH * 0.5 + 0.048 * S, 0);
        gum.rotation.y = (rand() - 0.5) * 0.4;
        backGroup.add(gum);
    }
    gumGeo.dispose();

    // 4. Curved Candy-Cane Back Uprights & Scroll Armrests
    const knobGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.044 * S, 0.022 * S], [0.034 * S, 0.044 * S], [0, 0.048 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ux = sx * L.legSpanX;
        const uprightGeo = makeTaperedTube([
            [ux, L.seatY - 0.04 * S, L.legBackZ],
            [ux, L.seatY + 0.16 * S, L.legBackZ - 0.02 * S],
            [ux, L.backCenterY + L.backH * 0.34, L.backCenterZ - 0.06 * S]
        ], [0.034 * S, 0.032 * S, 0.028 * S], 12, 10);
        benchGroup.add(markNamedPart(makeMesh(`bench_back_upright_${tag}`, uprightGeo, matCream)));

        const armX = sx * (L.benchW * 0.5 - 0.06 * S);
        const armGeo = makeTaperedTube([
            [ux, L.seatY - 0.02 * S, L.legFrontZ],
            [armX, L.armY - 0.02 * S, L.legFrontZ + 0.03 * S],
            [armX, L.armY + 0.015 * S, 0.04 * S],
            [armX, L.armY - 0.01 * S, L.legBackZ + 0.02 * S],
            [ux, L.armY - 0.02 * S, L.legBackZ - 0.02 * S]
        ], [0.028 * S, L.rArm, L.rArm * 1.08, L.rArm, 0.026 * S], 16, 10);
        benchGroup.add(markNamedPart(makeMesh(`bench_armrest_${tag}`, armGeo, matFrosting)));

        const armKnob = makeMesh(`bench_arm_knob_${tag}`, knobGeo, matCream);
        armKnob.rotation.x = Math.PI * 0.5;
        armKnob.position.set(armX, L.armY - 0.015 * S, L.legFrontZ + 0.035 * S);
        benchGroup.add(armKnob);
    }
    knobGeo.dispose();

    // 5. Hero Asymmetry: Cozy Macaron Cushion & Wrapped Hard-Candy Pillow on Left Seat End
    const macX = L.benchW * 0.30;
    const macZ = -0.02 * S;
    const macGroup = markNamedPart(makeGroup('bench_macaron_pillow'));
    macGroup.position.set(macX, seatTopY - 0.008 * S, macZ);
    macGroup.rotation.set(-0.22, -0.32, 0.08);
    benchGroup.add(macGroup);

    const macShellGeo = makeLatheProfile([
        [0, 0], [0.125 * S, 0], [0.135 * S, 0.016 * S], [0.115 * S, 0.042 * S], [0.065 * S, 0.052 * S], [0, 0.054 * S]
    ], 16);
    const macBot = makeMesh('macaron_shell_bot', macShellGeo, matCandyA);
    macBot.rotation.x = Math.PI;
    macBot.position.y = 0.054 * S;
    const macCream = makeMesh('macaron_filling', makeLatheProfile([
        [0, 0], [0.122 * S, 0], [0.128 * S, 0.018 * S], [0.122 * S, 0.036 * S], [0, 0.036 * S]
    ], 16), matCream);
    macCream.position.y = 0.046 * S;
    const macTop = makeMesh('macaron_shell_top', macShellGeo, matCandyA);
    macTop.position.y = 0.076 * S;
    macGroup.add(macBot, macCream, macTop);
    macShellGeo.dispose();

    // 6. Optional Structure Knob 1: Asymmetric Hero Lollipop Streetlamp (Right Side)
    if (hasLollipopLamp) {
        const lampGroup = markNamedPart(makeGroup('candy_lollipop_lamp'));
        animGroup.add(lampGroup);

        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.135 * S, 0.045 * S], [0.105 * S, 0.085 * S],
            [0.062 * S, 0.13 * S], [0.048 * S, 0.16 * S], [0, 0.16 * S]
        ], 14);
        const lampBase = markNamedPart(makeMesh('lamp_plinth_base', lampBaseGeo, matCocoa));
        lampBase.position.set(L.lampX, 0, L.lampZ);
        lampGroup.add(lampBase);
        lampBaseGeo.dispose();

        const postGeo = makeTaperedTube([
            [L.lampX, 0.10 * S, L.lampZ],
            [L.lampX, L.lampH * 0.58, L.lampZ],
            [L.lampX, L.lampH * 0.86, L.lampZ + 0.03 * S],
            [L.lampX + 0.08 * S, L.lampH * 0.99, L.lampZ + 0.14 * S],
            [L.lampX + 0.18 * S, L.lampH * 0.95, L.lampZ + 0.24 * S]
        ], [0.042 * S, 0.036 * S, 0.032 * S, 0.028 * S, 0.022 * S], 18, 10);
        lampGroup.add(markNamedPart(makeMesh('lamp_candy_cane_post', postGeo, matCream)));

        // Peppermint collar rings along lamp post
        const postRingGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.046 * S, 0.026 * S], [0.044 * S, 0.052 * S], [0, 0.052 * S]
        ], 12);
        for (const frac of [0.24, 0.44, 0.64]) {
            const pr = makeMesh(`lamp_post_stripe_${Math.round(frac * 100)}`, postRingGeo, matFrosting);
            pr.position.set(L.lampX, L.lampH * frac, L.lampZ);
            lampGroup.add(pr);
        }
        postRingGeo.dispose();

        // Structural brass brace tying lamp post to bench right leg/upright
        makeStrutBetween('lamp_bench_brace', [L.lampX, L.seatY, L.lampZ], [-L.legSpanX, L.seatY, L.legBackZ], 0.018 * S, matBrass, { parent: lampGroup, embed: 0.02 * S });

        // Giant Glowing Lollipop Lantern Head
        const lx = L.lampX + 0.18 * S;
        const ly = L.lampH * 0.95 - L.rLolli - 0.02 * S;
        const lz = L.lampZ + 0.24 * S;
        const brassCapGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.034 * S, 0.045 * S], [0.020 * S, 0.065 * S], [0, 0.065 * S]
        ], 12);
        const capMesh = makeMesh('lamp_lolli_cap', brassCapGeo, matBrass);
        capMesh.position.set(lx, ly + L.rLolli - 0.015 * S, lz);
        lampGroup.add(capMesh);
        brassCapGeo.dispose();

        const lolliRingGeo = makeLatheProfile([
            [0, -0.046 * S], [L.rLolli * 0.88, -0.046 * S], [L.rLolli, -0.022 * S],
            [L.rLolli, 0.022 * S], [L.rLolli * 0.88, 0.046 * S], [0, 0.046 * S]
        ], 18);
        const lolliHead = markNamedPart(makeMesh('lamp_lollipop_head', lolliRingGeo, matGlow, false));
        lolliHead.rotation.x = Math.PI * 0.5;
        lolliHead.position.set(lx, ly, lz);
        lampGroup.add(lolliHead);
        lolliRingGeo.dispose();

        // Front & Back Swirl Decals on Lollipop Lantern
        mountSurfaceDecal('lamp_lolli_swirl_f', lolliHead, swirlDecalMat, [L.rLolli * 1.48, L.rLolli * 1.48], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: lampGroup
        });
        mountSurfaceDecal('lamp_lolli_swirl_b', lolliHead, swirlDecalMat, [L.rLolli * 1.48, L.rLolli * 1.48], {
            face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: lampGroup
        });

        addAutoCollider(lampGroup, { name: 'col_candy_lamp', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // 7. Optional Structure Knob 2: Scalloped Frosting Candy Canopy
    if (hasFrostingCanopy) {
        const canopyGroup = markNamedPart(makeGroup('candy_frosting_canopy'));
        animGroup.add(canopyGroup);

        const postGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.038 * S, L.canopyY], [0, L.canopyY]
        ], 12);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const px = sx * L.legSpanX;
            const pz = L.legBackZ - 0.05 * S;
            const post = markNamedPart(makeMesh(`canopy_post_${tag}`, postGeo, matCream));
            post.position.set(px, 0, pz);
            canopyGroup.add(post);

            makeStrutBetween(`canopy_brace_side_${tag}`, [px, L.canopyY - 0.34 * S, pz], [px, L.canopyY - 0.02 * S, pz + 0.34 * S], 0.018 * S, matBrass, { parent: canopyGroup, embed: 0.02 * S });
            makeStrutBetween(`canopy_brace_in_${tag}`, [px, L.canopyY - 0.32 * S, pz], [px - sx * 0.30 * S, L.canopyY - 0.02 * S, pz], 0.018 * S, matBrass, { parent: canopyGroup, embed: 0.02 * S });
        }
        postGeo.dispose();

        const roof = markNamedPart(makeMesh('canopy_wafer_roof', makeFlaredRoof(L.canopyW, L.canopyPitchH, L.canopyD, 0.075 * S, 0.04 * S, { ridgeAxis: 'x' }), matFrosting));
        roof.position.set(0, L.canopyY - 0.04 * S, 0.04 * S);
        canopyGroup.add(roof);

        const ridge = makeMesh('canopy_ridge_cream', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.05 * S, 0.065 * S, 0.085 * S, 0.024 * S, 2, 2.3)), matCream);
        ridge.position.set(0, L.canopyY + L.canopyPitchH - 0.02 * S, 0.04 * S);
        canopyGroup.add(ridge);

        const eaveDropGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.35, scaleY: 0.95, scaleZ: 0.85, seed: 41 });
        const eaveCount = 8;
        for (let e = 0; e < eaveCount; e++) {
            const ex = ((e / (eaveCount - 1)) - 0.5) * (L.canopyW - 0.16 * S);
            const drop = makeMesh(`canopy_eave_scallop_${e + 1}`, eaveDropGeo, e % 2 === 0 ? matCream : matCandyA);
            drop.position.set(ex, L.canopyY - 0.045 * S, 0.04 * S + L.canopyD * 0.48);
            canopyGroup.add(drop);
        }
        eaveDropGeo.dispose();

        addAutoCollider(canopyGroup, { name: 'col_candy_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    // 8. Standard Sockets & Main Physics Collider
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.22, seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.22, seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('front_entry', animGroup, [0, 0, L.seatD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('top_stack', animGroup, [0, seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(benchGroup, { name: 'col_candy_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}