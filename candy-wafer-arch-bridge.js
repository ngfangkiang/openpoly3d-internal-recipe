// Asset: candy_wafer_arch_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | 6.0m Modular Arched Candy Bridge
export const meta = {
    id: 'candy_wafer_arch_bridge',
    name: 'Candy Wafer Arch Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'tiling_surface'],
    sceneTags: ['bridge', 'candy', 'wafer', 'arch', 'fairytale', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_cream', options: ['strawberry_cream', 'mint_chocolate', 'caramel_gingerbread'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.75, step: 0.1 },
        tileCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 5, step: 1 },
        hasCandyRailings: { type: 'boolean', group: 'structure', default: true },
        hasOverheadArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Strawberry Wafer Span', values: { colorway: 'strawberry_cream', accentColor: '', archHeight: 1.35, tileCount: 4, hasCandyRailings: true, hasOverheadArch: true, nightMode: false } },
        compact_min: { label: 'Low Open Mint Span', values: { colorway: 'mint_chocolate', accentColor: '', archHeight: 0.95, tileCount: 2, hasCandyRailings: false, hasOverheadArch: false, nightMode: false } },
        grand_max: { label: 'Grand Gingerbread Arch', values: { colorway: 'caramel_gingerbread', accentColor: '', archHeight: 1.75, tileCount: 5, hasCandyRailings: true, hasOverheadArch: true, nightMode: false } },
        night_or_state: { label: 'Sugar Glow Night Span', values: { colorway: 'strawberry_cream', accentColor: '#FF5FA2', archHeight: 1.35, tileCount: 3, hasCandyRailings: true, hasOverheadArch: true, nightMode: true } },
        alt_silhouette: { label: 'Open-Sky Mint Bridge', values: { colorway: 'mint_chocolate', accentColor: '#00E5FF', archHeight: 1.25, tileCount: 4, hasCandyRailings: true, hasOverheadArch: false, nightMode: false } }
    },
    relatedAssets: ['peppermint_toll_gate', 'gingerbread_canal_lock', 'gumdrop_street_lamp', 'wafer_curved_viaduct'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_cream', 'mint_chocolate', 'caramel_gingerbread'], 'strawberry_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.95, 1.75, 1.35);
    const tileCount = clampInt(options.tileCount, 2, 5, 4);
    const hasCandyRailings = options.hasCandyRailings !== undefined ? Boolean(options.hasCandyRailings) : true;
    const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, tileCount, hasCandyRailings, hasOverheadArch, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_cream: {
            wafer: '#D69A5E', biscuitDark: '#8A5634', roadCocoa: '#5E3B2B',
            frosting: '#FFF5EA', candyPrimary: '#F26B94', candySecondary: '#58C4DC',
            brass: '#E2AC4C', glow: '#FF85B3', decalBg: '#FFF3E6', decalStripe: '#E64B7A'
        },
        mint_chocolate: {
            wafer: '#C8925C', biscuitDark: '#4D3226', roadCocoa: '#3C2720',
            frosting: '#E8FFF6', candyPrimary: '#47C9A2', candySecondary: '#F78DA7',
            brass: '#D8B15A', glow: '#4CFFE0', decalBg: '#E9FFF7', decalStripe: '#29A884'
        },
        caramel_gingerbread: {
            wafer: '#B8723A', biscuitDark: '#6E3F1E', roadCocoa: '#52301B',
            frosting: '#FFF3DC', candyPrimary: '#E34E42', candySecondary: '#4DA862',
            brass: '#D4A24C', glow: '#FFB347', decalBg: '#FFF0D4', decalStripe: '#D63D32'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        roadW: 3.76,
        curbW: 0.62,
        deckH: 0.24,
        curbH: 0.20,
        archH: archHeight,
        deckTopY: archHeight,
        curbTopY: archHeight + 0.20,
        archWallThick: 0.44,
        archSpanHalf: 1.92,
        archSpringY: Math.max(0.24, archHeight * 0.28),
        archRise: Math.max(0.42, archHeight - 0.24 - Math.max(0.24, archHeight * 0.28) - 0.14),
        rCanePost: 0.085,
        rArchTube: 0.14,
        rLantern: 0.12,
        rMacaron: 0.16,
        rLollipop: 0.26,
        smooth: Math.max(2.35, roleProfile.smoothness || 2.5)
    });

    const matWafer = makeMat('mat_candy_wafer', 'stone_mineral', {
        color: pal.wafer, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'cork', aoMode: 'warm'
    });
    const matRoad = makeMat('mat_candy_road', 'stone_mineral', {
        color: pal.roadCocoa, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoMode: 'warm'
    });
    const matBiscuitDark = makeMat('mat_candy_biscuit_dark', 'wood_natural', {
        color: pal.biscuitDark, roughness: 0.78, metalness: 0.03,
        microTexture: true, microKind: 'cork', aoMode: 'warm'
    });
    const matFrosting = makeMat('mat_candy_frosting', 'primary_surface', {
        color: pal.frosting, roughness: 0.50, metalness: 0.02, aoMode: 'warm'
    });
    const matCandyPrimary = makeMat('mat_candy_glaze_primary', 'cloth_accent', {
        color: pal.candyPrimary, roughness: 0.16, metalness: 0.08,
        clearcoat: 0.55, clearcoatRoughness: 0.14
    });
    const matCandySecondary = makeMat('mat_candy_glaze_secondary', 'secondary_trim', {
        color: pal.candySecondary, roughness: 0.18, metalness: 0.08,
        clearcoat: 0.50, clearcoatRoughness: 0.16
    });
    const matBrass = makeMat('mat_candy_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_candy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPeppermintDecal = makeCanvasDecal('mat_peppermint_medallion', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
        ctx.fillStyle = pal.decalBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.decalStripe;
        for (let i = 0; i < 6; i++) {
            const a0 = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.quadraticCurveTo(
                cx + Math.cos(a0 + 0.28) * r * 0.62,
                cy + Math.sin(a0 + 0.28) * r * 0.62,
                cx + Math.cos(a0) * r,
                cy + Math.sin(a0) * r
            );
            ctx.arc(cx, cy, r, a0, a0 + 0.44);
            ctx.quadraticCurveTo(
                cx + Math.cos(a0 + 0.66) * r * 0.56,
                cy + Math.sin(a0 + 0.66) * r * 0.56,
                cx, cy
            );
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.decalBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, roughness: 0.22, metalness: 0.06, clipCircle: true, polygonOffset: true });

    const matLaneDecal = makeCanvasDecal('mat_candy_lane_chevron', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.frosting;
        ctx.strokeStyle = pal.candyPrimary;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.12);
        ctx.lineTo(w * 0.86, h * 0.58);
        ctx.lineTo(w * 0.70, h * 0.72);
        ctx.lineTo(w * 0.50, h * 0.44);
        ctx.lineTo(w * 0.30, h * 0.72);
        ctx.lineTo(w * 0.14, h * 0.58);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = pal.candySecondary;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.78, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.42, metalness: 0.02, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_candy_wafer) matByName.mat_candy_wafer.color.set(p.wafer);
        if (matByName.mat_candy_road) matByName.mat_candy_road.color.set(p.roadCocoa);
        if (matByName.mat_candy_biscuit_dark) matByName.mat_candy_biscuit_dark.color.set(p.biscuitDark);
        if (matByName.mat_candy_frosting) matByName.mat_candy_frosting.color.set(p.frosting);
        if (matByName.mat_candy_glaze_primary) matByName.mat_candy_glaze_primary.color.set(p.candyPrimary);
        if (matByName.mat_candy_glaze_secondary) matByName.mat_candy_glaze_secondary.color.set(p.candySecondary);
        if (matByName.mat_candy_brass) matByName.mat_candy_brass.color.set(p.brass);
        if (matByName.mat_candy_glow) {
            matByName.mat_candy_glow.color.set(g);
            setDayEmissive(matByName.mat_candy_glow, g, 0.22);
            setNightEmissive(matByName.mat_candy_glow, g, 1.55);
        }
    });

    // 1. Primary Deck & Sub-Deck (6.000m flush Z seams with flatAxes: ['z'])
    const roadDeck = markNamedPart(makeMesh(
        'bridge_road_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matRoad
    ));
    roadDeck.position.set(0, L.deckTopY - L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    const subDeck = markNamedPart(makeMesh(
        'bridge_wafer_subdeck',
        makeRoundedBox(L.roadW + L.curbW * 1.92, 0.14, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matWafer
    ));
    subDeck.position.set(0, L.deckTopY - L.deckH - 0.055, 0);
    animGroup.add(subDeck);

    // Raised Solid Wafer Center Tiles (>= 0.012m, no polygonOffset)
    const tileLen = (L.snap / tileCount) * 0.56;
    const tileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.024, tileLen, 0.006, 1, L.smooth));
    for (let i = 0; i < tileCount; i++) {
        const tz = -L.snap * 0.5 + (i + 0.5) * (L.snap / tileCount);
        const tile = makeMesh(`bridge_wafer_tile_${i + 1}`, tileGeo, i % 2 === 0 ? matFrosting : matWafer);
        tile.position.set(0, L.deckTopY + 0.008, tz);
        animGroup.add(tile);
    }
    tileGeo.dispose();

    // Deck Welcome Chevrons (surface-mounted decals at entry & exit)
    mountSurfaceDecal('bridge_entry_chevron', roadDeck, matLaneDecal, [0.95, 0.72], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 2.25]
    });
    mountSurfaceDecal('bridge_exit_chevron', roadDeck, matLaneDecal, [0.95, 0.72], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -2.25]
    });

    // 2. Sculpted Twin Wafer Arch Spans + Grounded Abutment Piers
    const halfU = L.snap * 0.5 - 0.04;
    const archTopV = L.deckTopY - L.deckH + 0.04;
    const archPts = [[-halfU, 0], [-L.archSpanHalf, 0]];
    const archSegs = 14;
    for (let i = 0; i <= archSegs; i++) {
        const ang = Math.PI * (1 - i / archSegs);
        const u = Math.cos(ang) * L.archSpanHalf;
        const v = L.archSpringY + Math.sin(ang) * L.archRise;
        archPts.push([u, v]);
    }
    archPts.push([L.archSpanHalf, 0], [halfU, 0], [halfU, archTopV], [-halfU, archTopV]);
    const archWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.archWallThick, 0.022, {
        axis: 'x', bevelSegments: 2
    }));

    const vaultPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = Math.PI * (1 - i / 10);
        vaultPts.push([Math.cos(ang) * L.archSpanHalf, L.archSpringY + Math.sin(ang) * L.archRise]);
    }
    for (let i = 10; i >= 0; i--) {
        const ang = Math.PI * (1 - i / 10);
        vaultPts.push([Math.cos(ang) * (L.archSpanHalf + 0.14), L.archSpringY + Math.sin(ang) * (L.archRise + 0.14)]);
    }
    const vaultLinerGeo = makeBeveledExtrude(vaultPts, L.roadW + 0.12, 0.014, { axis: 'x', bevelSegments: 1 });
    const vaultLiner = markNamedPart(makeMesh('bridge_underpass_vault', vaultLinerGeo, matBiscuitDark));
    vaultLiner.position.set(0, 0, 0);
    animGroup.add(vaultLiner);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58, archTopV + 0.06, 1.06, 0.032, 2, L.smooth));
    const pierPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.16, 1.18, 0.028, 1, L.smooth));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.34, 0.38, 0.026, 2, L.smooth));
    const dripGeo = makeLatheProfile([
        [0, 0], [0.055, 0.025], [0.068, 0.09], [0.058, 0.17], [0, 0.19]
    ], 8);
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.48, 0.04, 0.032, 0.006, { upAxis: '+y' });
    const curbTrimGeo = makeRoundedBox(0.10, 0.018, L.snap - 0.02, 0.004, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const bollardBaseGeo = makeLatheProfile([
        [0, 0], [0.18, 0], [0.19, 0.08], [0.14, 0.14], [0.15, 0.24], [0.11, 0.28], [0, 0.28]
    ], 10);
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.14, 0], [0.12, 0.05], [0.05, 0.11], [0, 0.13]
    ], 10);
    const lanternCoreGeo = makeLatheProfile([
        [0, 0], [0.08, 0.02], [L.rLantern, 0.10], [L.rLantern * 0.92, 0.20], [0.05, 0.26], [0, 0.27]
    ], 10);

    const pierCollidersFront = [];
    const pierCollidersRear = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.roadW * 0.5 + L.curbW * 0.5);
        const wallX = sgn * (L.roadW * 0.5 + L.curbW - L.archWallThick * 0.5 - 0.04);

        const archWall = markNamedPart(makeMesh(`bridge_arch_spandrel_${tag}`, archWallGeo, matWafer));
        archWall.position.set(wallX, 0, 0);
        animGroup.add(archWall);

        // Side Spandrel Keystone + Peppermint Emblem
        const ksX = sgn * (L.roadW * 0.5 + L.curbW + 0.02);
        const ksY = Math.min(L.deckTopY - 0.26, L.archSpringY + L.archRise + 0.14);
        const keystone = markNamedPart(makeMesh(`bridge_arch_keystone_${tag}`, keystoneGeo, matFrosting));
        keystone.position.set(ksX, ksY, 0);
        animGroup.add(keystone);
        mountSurfaceDecal(`bridge_keystone_emblem_${tag}`, keystone, matPeppermintDecal, [0.24, 0.24], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
        });

        // Cushioned Frosting Sidewalk Curb (6.000m flush)
        const curbHFull = L.deckH + L.curbH;
        const curb = markNamedPart(makeMesh(
            `bridge_frosting_curb_${tag}`,
            makeRoundedBox(L.curbW, curbHFull, L.snap, 0.032, { segments: 2, smoothness: L.smooth, flatAxes: ['z'] }),
            matFrosting
        ));
        curb.position.set(curbX, L.curbTopY - curbHFull * 0.5, 0);
        animGroup.add(curb);

        // Raised Candy Edge Stripe
        const edgeStripe = makeMesh(`bridge_edge_stripe_${tag}`, curbTrimGeo, matCandyPrimary);
        edgeStripe.position.set(sgn * (L.roadW * 0.5 - 0.16), L.deckTopY + 0.008, 0);
        animGroup.add(edgeStripe);

        // Recessed Sugar-Grate Storm Drains (2 per side)
        for (const dz of [-1.45, 1.45]) {
            const drain = makeMesh(`bridge_sugar_drain_${tag}_${dz > 0 ? 'f' : 'r'}`, drainGeo, matBrass);
            drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckTopY - 0.015, dz);
            animGroup.add(drain);
        }

        // Frosting Drips Along Outer Eave
        for (let di = 0; di < 7; di++) {
            const dz = -2.4 + di * 0.80;
            const drip = makeMesh(`bridge_frosting_drip_${tag}_${di + 1}`, dripGeo, matFrosting);
            const dropScale = 0.78 + (di % 3) * 0.26;
            drip.scale.set(1, dropScale, 1);
            drip.position.set(sgn * (L.roadW * 0.5 + L.curbW - 0.02), L.deckTopY - L.deckH - 0.15 * dropScale, dz);
            animGroup.add(drip);
        }

        // Grounded Abutment Piers & Corner Gumdrop Lantern Bollards
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'r';
            const pz = zSgn * 2.40;
            const pier = markNamedPart(makeMesh(`bridge_pier_${tag}_${zTag}`, pierGeo, matBiscuitDark));
            pier.position.set(wallX, (archTopV + 0.06) * 0.5, pz);
            animGroup.add(pier);
            if (zSgn > 0) pierCollidersFront.push(pier); else pierCollidersRear.push(pier);

            const plinth = makeMesh(`bridge_pier_plinth_${tag}_${zTag}`, pierPlinthGeo, matWafer);
            plinth.position.set(wallX, 0.08, pz);
            animGroup.add(plinth);

            const bx = sgn * (L.roadW * 0.5 + L.curbW * 0.52);
            const bBase = markNamedPart(makeMesh(`bridge_bollard_base_${tag}_${zTag}`, bollardBaseGeo, matFrosting));
            bBase.position.set(bx, L.curbTopY - 0.02, pz);
            animGroup.add(bBase);

            const lCore = makeMesh(`bridge_bollard_lantern_${tag}_${zTag}`, lanternCoreGeo, matGlow, false);
            lCore.position.set(bx, L.curbTopY + 0.24, pz);
            animGroup.add(lCore);

            const lCap = makeMesh(`bridge_bollard_cap_${tag}_${zTag}`, lanternCapGeo, matBrass);
            lCap.position.set(bx, L.curbTopY + 0.49, pz);
            animGroup.add(lCap);
        }
    }
    archWallGeo.dispose(); pierGeo.dispose(); pierPlinthGeo.dispose(); keystoneGeo.dispose();
    dripGeo.dispose(); drainGeo.dispose(); curbTrimGeo.dispose();
    bollardBaseGeo.dispose(); lanternCapGeo.dispose(); lanternCoreGeo.dispose();

    // 3. Secondary Structure: Candy-Cane Balustrades & Macaron Balusters (hasCandyRailings)
    if (hasCandyRailings) {
        const canePts = [
            [0, -0.04, 0], [0, 0.34, 0], [0, 0.68, 0],
            [0, 0.84, 0.04], [0, 0.90, 0.14], [0, 0.84, 0.22], [0, 0.74, 0.23]
        ];
        const caneGeo = makeTaperedTube(canePts, L.rCanePost, 16, 8);
        const caneBandGeo = makeLatheProfile([
            [0, 0], [L.rCanePost * 1.18, 0], [L.rCanePost * 1.18, 0.10], [0, 0.10]
        ], 8);
        const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, L.snap, 0.026, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
        const midRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.08, L.snap, 0.020, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
        const macShellGeo = makeLatheProfile([
            [0, 0], [L.rMacaron * 0.85, 0], [L.rMacaron, 0.035], [L.rMacaron * 0.92, 0.075], [0, 0.085]
        ], 10);
        const macCreamGeo = makeLatheProfile([
            [0, 0], [L.rMacaron * 0.94, 0], [L.rMacaron * 0.94, 0.045], [0, 0.045]
        ], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.roadW * 0.5 + L.curbW * 0.54);

            const topRail = markNamedPart(makeMesh(`candy_railing_top_${tag}`, topRailGeo, matCandyPrimary));
            topRail.position.set(rx, L.curbTopY + 0.62, 0);
            animGroup.add(topRail);

            const midRail = makeMesh(`candy_railing_mid_${tag}`, midRailGeo, matFrosting);
            midRail.position.set(rx, L.curbTopY + 0.30, 0);
            animGroup.add(midRail);

            for (const [pi, pz] of [-1.65, 0, 1.65].entries()) {
                const post = markNamedPart(makeMesh(`candy_cane_post_${tag}_${pi + 1}`, caneGeo, matCandyPrimary));
                post.position.set(rx, L.curbTopY, pz);
                if (pz > 0) post.rotation.y = Math.PI;
                animGroup.add(post);

                for (const by of [0.16, 0.42]) {
                    const band = makeMesh(`candy_cane_band_${tag}_${pi + 1}_${by > 0.3 ? 't' : 'b'}`, caneBandGeo, matFrosting);
                    band.position.set(rx, L.curbTopY + by, pz);
                    animGroup.add(band);
                }
            }

            // Macaron Balusters Seated Between Cane Posts
            for (const [mi, mz] of [-0.82, 0.82].entries()) {
                const macBot = makeMesh(`macaron_bot_${tag}_${mi + 1}`, macShellGeo, matCandySecondary);
                macBot.position.set(rx, L.curbTopY - 0.01, mz);
                animGroup.add(macBot);

                const macMid = makeMesh(`macaron_cream_${tag}_${mi + 1}`, macCreamGeo, matFrosting);
                macMid.position.set(rx, L.curbTopY + 0.068, mz);
                animGroup.add(macMid);

                const macTop = makeMesh(`macaron_top_${tag}_${mi + 1}`, macShellGeo, matCandySecondary);
                macTop.position.set(rx, L.curbTopY + 0.11, mz);
                animGroup.add(macTop);
            }
        }
        caneGeo.dispose(); caneBandGeo.dispose(); topRailGeo.dispose(); midRailGeo.dispose();
        macShellGeo.dispose(); macCreamGeo.dispose();
    }

    // 4. Hero Overhead Peppermint Archway + Hanging Lanterns (hasOverheadArch)
    if (hasOverheadArch) {
        const archHalfX = L.roadW * 0.5 + L.curbW * 0.54;
        const archPeakY = L.curbTopY + 2.65;
        const archCurvePts = [];
        for (let i = 0; i <= 16; i++) {
            const t = i / 16;
            const ang = Math.PI * (1 - t);
            const ax = Math.cos(ang) * archHalfX;
            const ay = L.curbTopY + 0.18 + Math.sin(ang) * (archPeakY - L.curbTopY - 0.18);
            archCurvePts.push([ax, ay, 0]);
        }
        const heroArchGeo = makeTaperedTube(archCurvePts, L.rArchTube, 24, 10);
        const heroArch = markNamedPart(makeMesh('candy_overhead_arch', heroArchGeo, matCandyPrimary));
        animGroup.add(heroArch);

        // Striped Frosting Collar Rings Along Overhead Arch
        const ringGeo = makeLatheProfile([
            [0, -0.07], [L.rArchTube * 1.16, -0.07], [L.rArchTube * 1.20, 0], [L.rArchTube * 1.16, 0.07], [0, 0.07]
        ], 10);
        for (const frac of [0.16, 0.32, 0.68, 0.84]) {
            const ang = Math.PI * (1 - frac);
            const rx = Math.cos(ang) * archHalfX;
            const ry = L.curbTopY + 0.18 + Math.sin(ang) * (archPeakY - L.curbTopY - 0.18);
            const ring = makeMesh(`candy_arch_stripe_${Math.round(frac * 100)}`, ringGeo, matFrosting);
            ring.position.set(rx, ry, 0);
            ring.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(ring);
        }
        ringGeo.dispose();

        // Crown Peppermint Medallion Plaque (Front + Back 4-view polish)
        const crownPlaqueGeo = makeLatheProfile([
            [0, -0.09], [0.46, -0.09], [0.50, -0.04], [0.50, 0.04], [0.46, 0.09], [0, 0.09]
        ], 16);
        crownPlaqueGeo.rotateX(Math.PI * 0.5);
        const crownPlaque = markNamedPart(makeMesh('candy_arch_crown_medallion', crownPlaqueGeo, matBrass));
        crownPlaque.position.set(0, archPeakY + 0.08, 0);
        animGroup.add(crownPlaque);

        mountSurfaceDecal('candy_crown_peppermint_front', crownPlaque, matPeppermintDecal, [0.80, 0.80], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('candy_crown_peppermint_back', crownPlaque, matPeppermintDecal, [0.80, 0.80], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Arch Base Plinths + Hanging Sugar-Crystal Lanterns
        const archPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.36, 0.54, 0.036, 2, L.smooth));
        const hangRodGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.024, 0.34], [0, 0.34]], 6);
        const hangOrbGeo = makeLatheProfile([
            [0, 0], [0.07, 0.02], [0.13, 0.11], [0.12, 0.21], [0.05, 0.27], [0, 0.28]
        ], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const plinth = makeMesh(`candy_arch_plinth_${tag}`, archPlinthGeo, matFrosting);
            plinth.position.set(sgn * archHalfX, L.curbTopY + 0.16, 0);
            animGroup.add(plinth);

            const lx = sgn * (archHalfX * 0.58);
            const angL = Math.acos(lx / archHalfX);
            const ly = L.curbTopY + 0.18 + Math.sin(angL) * (archPeakY - L.curbTopY - 0.18);
            const rod = makeMesh(`candy_arch_lantern_rod_${tag}`, hangRodGeo, matBrass);
            rod.position.set(lx, ly - 0.36, 0);
            animGroup.add(rod);

            const orb = markNamedPart(makeMesh(`candy_arch_lantern_${tag}`, hangOrbGeo, matGlow, false));
            orb.position.set(lx, ly - 0.60, 0);
            animGroup.add(orb);
        }
        archPlinthGeo.dispose(); hangRodGeo.dispose(); hangOrbGeo.dispose();
    }

    // 5. Tertiary Accents: Asymmetric Hero Lollipop + Sprinkles Along Curbs
    const stickGeo = makeLatheProfile([[0, -0.04], [0.038, -0.04], [0.038, 0.92], [0, 0.92]], 8);
    const lolliDiscGeo = makeLatheProfile([
        [0, -0.055], [L.rLollipop * 0.92, -0.055], [L.rLollipop, 0], [L.rLollipop * 0.92, 0.055], [0, 0.055]
    ], 14);
    lolliDiscGeo.rotateX(Math.PI * 0.5);

    const lolliX = L.roadW * 0.5 + L.curbW * 0.52;
    const lolliZ = 1.98;
    const lolliStick = makeMesh('candy_hero_lollipop_stick', stickGeo, matFrosting);
    lolliStick.position.set(lolliX, L.curbTopY, lolliZ);
    animGroup.add(lolliStick);

    const lolliHead = markNamedPart(makeMesh('candy_hero_lollipop_head', lolliDiscGeo, matCandySecondary));
    lolliHead.position.set(lolliX, L.curbTopY + 0.92 + L.rLollipop * 0.85, lolliZ);
    lolliHead.rotation.y = -0.28;
    animGroup.add(lolliHead);
    mountSurfaceDecal('candy_lollipop_swirl_f', lolliHead, matPeppermintDecal, [L.rLollipop * 1.65, L.rLollipop * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('candy_lollipop_swirl_b', lolliHead, matPeppermintDecal, [L.rLollipop * 1.65, L.rLollipop * 1.65], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });
    stickGeo.dispose();

    // Scattered Sugar Sprinkles Embedded on Frosting Curbs
    const sprinkleGeo = makeRoundedBox(0.055, 0.026, 0.13, 0.010, 1, 2.4);
    const sprinkleMats = [matCandyPrimary, matCandySecondary, matBrass];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let si = 0; si < 8; si++) {
            const sz = -2.15 + si * 0.62 + (rand() - 0.5) * 0.14;
            const sx = sgn * (L.roadW * 0.5 + 0.14 + rand() * 0.18);
            const sp = makeMesh(`candy_sprinkle_${tag}_${si + 1}`, sprinkleGeo, sprinkleMats[(si + (sgn > 0 ? 0 : 1)) % 3]);
            sp.position.set(sx, L.curbTopY + 0.005, sz);
            sp.rotation.y = (rand() - 0.5) * Math.PI;
            animGroup.add(sp);
        }
    }
    sprinkleGeo.dispose();

    // 6. Modular Bridge Ports & Analytical Physics Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([roadDeck, subDeck], { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(pierCollidersFront, { name: 'col_bridge_piers_front', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierCollidersRear, { name: 'col_bridge_piers_rear', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}