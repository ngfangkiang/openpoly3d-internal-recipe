// Asset: office_cubicle_panel | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Modular acoustic office cubicle partition with power raceway, frosted transom, and cantilevered accessory shelf.
export const meta = {
    id: 'office_cubicle_panel',
    name: 'Office Cubicle Panel',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['office_partition', 'acoustic_panel', 'modular_snap', 'workstation_divider'],
    sceneTags: ['cubicle', 'partition', 'office', 'panel', 'workstation', 'acoustic', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_fabric', options: ['slate_fabric', 'sage_acoustic', 'warm_oatmeal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.90, max: 1.60, step: 0.10 },
        hasGlassTop: { type: 'boolean', group: 'structure', default: true },
        hasShelfKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Slate Studio Partition', values: { colorway: 'slate_fabric', accentColor: '', widthSpan: 1.20, hasGlassTop: true, hasShelfKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Felt Divider', values: { colorway: 'warm_oatmeal', accentColor: '', widthSpan: 0.90, hasGlassTop: false, hasShelfKit: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Sage Workstation', values: { colorway: 'sage_acoustic', accentColor: '', widthSpan: 1.60, hasGlassTop: true, hasShelfKit: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Overtime Task Glow', values: { colorway: 'slate_fabric', accentColor: '#00E5FF', widthSpan: 1.30, hasGlassTop: true, hasShelfKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Glass-Top Clean Wall', values: { colorway: 'warm_oatmeal', accentColor: '#FF9E2C', widthSpan: 1.40, hasGlassTop: true, hasShelfKit: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_mesh_chair', 'dual_monitor_stand', 'rolling_file_pedestal', 'office_desk_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_fabric', 'sage_acoustic', 'warm_oatmeal'], 'slate_fabric');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.90, 1.60, 1.20);
    const hasGlassTop = options.hasGlassTop !== undefined ? Boolean(options.hasGlassTop) : true;
    const hasShelfKit = options.hasShelfKit !== undefined ? Boolean(options.hasShelfKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasGlassTop, hasShelfKit, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_fabric: { fabric: '#5C6B7D', frame: '#B8C4D0', trim: '#343B46', wood: '#B98C5A', accent: '#2F6FD6', cork: '#C69A6B', glow: '#00E5FF' },
        sage_acoustic: { fabric: '#6D8878', frame: '#C2CCD4', trim: '#363E3C', wood: '#D2B084', accent: '#3B8C5A', cork: '#C8A175', glow: '#76FFCC' },
        warm_oatmeal: { fabric: '#C9BEA9', frame: '#AEB8C2', trim: '#46413C', wood: '#8B5E38', accent: '#C93B4B', cork: '#B8895C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_fabric;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

    const panelW = widthSpan * S;
    const postW = 0.056 * S;
    const postD = 0.074 * S;
    const panelD = 0.062 * S;
    const footClearY = 0.042 * S;
    const racewayH = 0.155 * S;
    const bodyTopY = 1.28 * S;
    const capH = 0.036 * S;
    const midRailY = 0.74 * S;
    const innerW = panelW - postW * 2;
    const lowTileBotY = footClearY + racewayH;
    const lowTileH = midRailY - 0.018 * S - lowTileBotY;
    const upTileBotY = midRailY + 0.018 * S;
    const upTileH = bodyTopY - 0.010 * S - upTileBotY;
    const shelfTopY = 0.76 * S;

    const L = strictLayout({
        S, panelW, postW, postD, panelD, innerW,
        footClearY, footD: 0.48 * S, footW: 0.054 * S, footH: 0.032 * S,
        racewayH, bodyTopY, capH, midRailY,
        lowTileBotY, lowTileH, upTileBotY, upTileH,
        glassH: 0.28 * S,
        shelfW: Math.min(innerW - 0.10 * S, 0.86 * S),
        shelfD: 0.24 * S,
        shelfThick: 0.026 * S,
        shelfTopY,
        rGlide: 0.022 * S,
        rCup: 0.036 * S,
        rPen: 0.006 * S,
        hasGlassTop, hasShelfKit
    });

    const matFabric = makeMat('mat_cubicle_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFrame = makeMat('mat_cubicle_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matTrim = makeMat('mat_cubicle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.34, hdrMetalness: 0.62, microKind: 'rubber'
    });
    const matWood = makeMat('mat_cubicle_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matCork = makeMat('mat_cubicle_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.01, microKind: 'cork'
    });
    const matAccent = makeMat('mat_cubicle_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.44, metalness: 0.05
    });
    const matGlass = makeMat('mat_cubicle_glass', 'glass_clear', {
        color: '#A9DFF6', roughness: 0.14, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_cubicle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPinboardDecal = makeCanvasDecal('mat_cubicle_pinboard_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#C99E6E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(90, 58, 30, 0.22)';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);

        // Sprint calendar card
        ctx.save();
        ctx.translate(46, 34);
        ctx.rotate(-0.03);
        ctx.fillStyle = '#FFFDF7';
        ctx.fillRect(0, 0, 156, 178);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(0, 0, 156, 34);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('SPRINT Q4', 18, 24, 120);
        ctx.fillStyle = '#4A5568';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText('MON  TUE  WED', 16, 58, 124);
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                ctx.fillStyle = (r === 1 && c === 2) ? '#FF9E2C' : '#E2E8F0';
                ctx.fillRect(16 + c * 32, 70 + r * 24, 24, 16);
            }
        }
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath(); ctx.arc(78, 10, 8, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        // Sticky notes cluster
        const notes = [
            { x: 230, y: 38, rot: 0.04, bg: '#FFE066', title: 'SYNC 2PM', sub: 'Room 4B' },
            { x: 356, y: 44, rot: -0.05, bg: '#74E3B4', title: 'QA PASS', sub: 'v1.0 Build' },
            { x: 256, y: 146, rot: -0.03, bg: '#FF9E9E', title: 'SHIP IT!', sub: 'Checklist' }
        ];
        for (const n of notes) {
            ctx.save();
            ctx.translate(n.x, n.y);
            ctx.rotate(n.rot);
            ctx.fillStyle = 'rgba(0,0,0,0.12)';
            ctx.fillRect(4, 5, 106, 86);
            ctx.fillStyle = n.bg;
            ctx.fillRect(0, 0, 106, 86);
            ctx.fillStyle = '#2D3748';
            ctx.font = 'bold 15px sans-serif';
            ctx.fillText(n.title, 10, 34, 86);
            ctx.font = '13px sans-serif';
            ctx.fillText(n.sub, 10, 58, 86);
            ctx.fillStyle = '#2F6FD6';
            ctx.beginPath(); ctx.arc(53, 10, 6, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        }
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_fabric;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cubicle_fabric) matByName.mat_cubicle_fabric.color.set(p.fabric);
        if (matByName.mat_cubicle_frame) matByName.mat_cubicle_frame.color.set(p.frame);
        if (matByName.mat_cubicle_trim) matByName.mat_cubicle_trim.color.set(p.trim);
        if (matByName.mat_cubicle_wood) matByName.mat_cubicle_wood.color.set(p.wood);
        if (matByName.mat_cubicle_accent) matByName.mat_cubicle_accent.color.set(p.accent);
        if (matByName.mat_cubicle_cork) matByName.mat_cubicle_cork.color.set(p.cork);
        if (matByName.mat_cubicle_glow) {
            matByName.mat_cubicle_glow.color.set(g);
            setDayEmissive(matByName.mat_cubicle_glow, g, 0.22);
            setNightEmissive(matByName.mat_cubicle_glow, g, 1.45);
        }
    });

    const panelBodyGroup = makeGroup('cubicle_panel_body');
    const baseFeetGroup = makeGroup('cubicle_base_feet');
    animGroup.add(panelBodyGroup, baseFeetGroup);

    // 1. Stabilizer T-Feet & Leveling Glides (y = 0 contact)
    const glideGeo = makeLatheProfile([
        [0, 0], [L.rGlide, 0], [L.rGlide * 0.92, 0.010 * S],
        [L.rGlide * 0.55, 0.018 * S], [0, 0.018 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.panelW * 0.5 - L.postW * 0.5);
        const footBeam = markNamedPart(makeMesh(
            `cubicle_foot_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.010 * S, 2, smoothVal)),
            matTrim
        ));
        footBeam.position.set(px, 0.014 * S + L.footH * 0.5, 0);
        baseFeetGroup.add(footBeam);

        const riser = makeMesh(
            `cubicle_foot_riser_${sideTag}`,
            makeRoundedBox(L.footW * 0.86, 0.044 * S, L.postD + 0.026 * S, 0.008 * S, 2, smoothVal),
            matFrame
        );
        riser.position.set(px, 0.014 * S + L.footH + 0.012 * S, 0);
        baseFeetGroup.add(riser);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const glide = makeMesh(`cubicle_glide_${sideTag}_${zTag}`, glideGeo, matTrim);
            glide.position.set(px, 0, sz * (L.footD * 0.5 - 0.045 * S));
            baseFeetGroup.add(glide);
        }
    }
    glideGeo.dispose();

    // 2. Lower Electrical / Data Raceway Kickplate + Front & Rear Recessed Outlets
    const racewayCenterY = L.footClearY + L.racewayH * 0.5;
    const raceway = markNamedPart(makeMesh(
        'cubicle_raceway_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.020 * S, L.racewayH, L.panelD + 0.008 * S, 0.008 * S, 2, smoothVal)),
        matTrim
    ));
    raceway.position.set(0, racewayCenterY, 0);
    panelBodyGroup.add(raceway);

    const outletW = Math.min(0.24 * S, L.innerW * 0.32);
    const outletH = L.racewayH * 0.54;
    const outletD = 0.018 * S;
    for (const sz of [1, -1]) {
        const zTag = sz > 0 ? 'front' : 'rear';
        const outletPlate = makeMesh(
            `cubicle_outlet_${zTag}`,
            makeRecessedPanel(outletW, outletH, outletD, 0.014 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' }),
            matFrame
        );
        if (sz < 0) outletPlate.rotation.y = Math.PI;
        outletPlate.position.set(sz * (L.innerW * 0.22), racewayCenterY, sz * ((L.panelD + 0.008 * S) * 0.5 + 0.003 * S));
        panelBodyGroup.add(outletPlate);

        const ledDot = makeMesh(
            `cubicle_outlet_led_${zTag}`,
            makeRoundedBox(0.016 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5),
            matGlow,
            false
        );
        ledDot.position.set(
            sz * (L.innerW * 0.22) + sz * (outletW * 0.26),
            racewayCenterY,
            sz * ((L.panelD + 0.008 * S) * 0.5 + outletD * 0.5 + 0.002 * S)
        );
        panelBodyGroup.add(ledDot);
    }

    // 3. Perimeter Aluminum Posts, Snap Latches, Mid Divider Rail & Wood Top Cap
    const postH = L.bodyTopY - L.footClearY + 0.012 * S;
    const postCenterY = L.footClearY + postH * 0.5 - 0.006 * S;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.panelW * 0.5 - L.postW * 0.5);
        const post = markNamedPart(makeMesh(
            `cubicle_post_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.012 * S, 2, smoothVal)),
            matFrame
        ));
        post.position.set(px, postCenterY, 0);
        panelBodyGroup.add(post);

        const postCap = makeMesh(
            `cubicle_post_cap_${sideTag}`,
            makeRoundedBox(L.postW + 0.008 * S, 0.018 * S, L.postD + 0.008 * S, 0.006 * S, 2, smoothVal),
            matTrim
        );
        postCap.position.set(px, L.bodyTopY + 0.005 * S, 0);
        panelBodyGroup.add(postCap);

        const snapLatch = makeMesh(
            `cubicle_snap_latch_${sideTag}`,
            makeRoundedBox(0.014 * S, 0.14 * S, 0.026 * S, 0.004 * S, 1, 2.5),
            matTrim
        );
        snapLatch.position.set(sx * (L.panelW * 0.5 + 0.002 * S), L.midRailY, 0);
        panelBodyGroup.add(snapLatch);

        const slotRail = makeMesh(
            `cubicle_slot_rail_${sideTag}`,
            makeRoundedBox(0.014 * S, L.bodyTopY - L.lowTileBotY - 0.02 * S, L.panelD + 0.006 * S, 0.004 * S, 1, 2.5),
            matTrim
        );
        slotRail.position.set(sx * (L.innerW * 0.5 - 0.003 * S), (L.lowTileBotY + L.bodyTopY) * 0.5, 0);
        panelBodyGroup.add(slotRail);
    }

    const midRail = markNamedPart(makeMesh(
        'cubicle_mid_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016 * S, 0.036 * S, L.panelD + 0.012 * S, 0.007 * S, 2, smoothVal)),
        matFrame
    ));
    midRail.position.set(0, L.midRailY, 0);
    panelBodyGroup.add(midRail);

    const topCap = markNamedPart(makeMesh(
        'cubicle_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.016 * S, L.capH, L.postD + 0.014 * S, 0.011 * S, 2, smoothVal)),
        matWood
    ));
    topCap.position.set(0, L.bodyTopY + L.capH * 0.5 - 0.002 * S, 0);
    panelBodyGroup.add(topCap);

    // 4. Dual-Sided Acoustic Core, Front Tackboard + Corkboard Decal, and Rear Slatted Acoustic Back
    const coreH = L.bodyTopY - L.lowTileBotY + 0.012 * S;
    const coreSlab = makeMesh(
        'cubicle_core_slab',
        makeRoundedBox(L.innerW, coreH, L.panelD - 0.018 * S, 0.006 * S, 1, 2.6),
        matTrim
    );
    coreSlab.position.set(0, L.lowTileBotY + coreH * 0.5 - 0.004 * S, 0);
    panelBodyGroup.add(coreSlab);

    const tileW = L.innerW - 0.028 * S;
    const lowTileY = L.lowTileBotY + L.lowTileH * 0.5;
    for (const sz of [1, -1]) {
        const zTag = sz > 0 ? 'front' : 'rear';
        const lowTile = markNamedPart(makeMesh(
            `cubicle_tile_${zTag}_low`,
            makeRoundedBox(tileW, L.lowTileH - 0.010 * S, 0.020 * S, 0.009 * S, 2, 2.35),
            matFabric
        ));
        lowTile.position.set(0, lowTileY, sz * (L.panelD * 0.5 - 0.005 * S));
        panelBodyGroup.add(lowTile);
    }

    const upTileY = L.upTileBotY + L.upTileH * 0.5;
    const frontTackboard = markNamedPart(makeMesh(
        'cubicle_tackboard_front',
        makeRecessedPanel(tileW, L.upTileH - 0.012 * S, 0.028 * S, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
        matFabric
    ));
    frontTackboard.position.set(0, upTileY, L.panelD * 0.5 - 0.004 * S);
    panelBodyGroup.add(frontTackboard);

    // Corkboard insert seated cleanly inside the front tackboard recess + crisp pinboard decal
    const corkW = Math.min(tileW * 0.62, 0.64 * S);
    const corkH = Math.min((L.upTileH - 0.068 * S) * 0.78, 0.34 * S);
    const corkBoard = markNamedPart(makeMesh(
        'cubicle_cork_board',
        makeRoundedBox(corkW, corkH, 0.012 * S, 0.004 * S, 1, 2.5),
        matCork
    ));
    corkBoard.position.set(-tileW * 0.12, upTileY + 0.010 * S, L.panelD * 0.5 + 0.001 * S);
    panelBodyGroup.add(corkBoard);

    mountSurfaceDecal('cubicle_pinboard_notes', corkBoard, matPinboardDecal, [corkW * 0.94, corkH * 0.92], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: panelBodyGroup
    });

    // Rear upper acoustic panel + 3 vertical acoustic baffle ribs for Back 3/4 richness
    const rearUpperTile = markNamedPart(makeMesh(
        'cubicle_tile_rear_up',
        makeRoundedBox(tileW, L.upTileH - 0.012 * S, 0.020 * S, 0.009 * S, 2, 2.35),
        matFabric
    ));
    rearUpperTile.position.set(0, upTileY, -(L.panelD * 0.5 - 0.005 * S));
    panelBodyGroup.add(rearUpperTile);

    for (let i = 0; i < 3; i++) {
        const rx = (i - 1) * (tileW * 0.28);
        const rib = makeMesh(
            `cubicle_rear_rib_${i}`,
            makeRoundedBox(0.026 * S, L.upTileH - 0.044 * S, 0.014 * S, 0.005 * S, 1, 2.5),
            matWood
        );
        rib.position.set(rx, upTileY, -(L.panelD * 0.5 + 0.008 * S));
        panelBodyGroup.add(rib);
    }

    // 5. Optional Upper Frosted Glass Privacy Transom + Machined Clamps
    if (L.hasGlassTop) {
        const glassW = L.innerW - 0.030 * S;
        const glassBaseY = L.bodyTopY + L.capH;
        const glassPanel = markNamedPart(makeMesh(
            'cubicle_glass_transom',
            makeRoundedBox(glassW, L.glassH, 0.014 * S, 0.004 * S, 1, 2.6),
            matGlass,
            false
        ));
        glassPanel.position.set(0, glassBaseY + L.glassH * 0.5 - 0.006 * S, 0);
        panelBodyGroup.add(glassPanel);

        const glassTopTrim = makeMesh(
            'cubicle_glass_top_trim',
            makeRoundedBox(glassW + 0.008 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5),
            matFrame
        );
        glassTopTrim.position.set(0, glassBaseY + L.glassH - 0.004 * S, 0);
        panelBodyGroup.add(glassTopTrim);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const cx = sx * (glassW * 0.36);
            const clampMesh = markNamedPart(makeMesh(
                `cubicle_glass_clamp_${sideTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.036 * S, 0.008 * S, 2, smoothVal)),
                matFrame
            ));
            clampMesh.position.set(cx, glassBaseY + 0.024 * S, 0);
            panelBodyGroup.add(clampMesh);

            for (const sz of [1, -1]) {
                const bolt = makeMesh(
                    `cubicle_glass_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`,
                    makeRoundedBox(0.014 * S, 0.014 * S, 0.008 * S, 0.004 * S, 1, 2.4),
                    matTrim
                );
                bolt.position.set(cx, glassBaseY + 0.034 * S, sz * 0.020 * S);
                panelBodyGroup.add(bolt);
            }
        }
    }

    // 6. Optional Front Cantilevered Workstation Shelf, Under-Shelf LED Task Bar & Desk Organizer Props
    const shelfGroup = makeGroup('cubicle_shelf_kit');
    if (L.hasShelfKit) {
        animGroup.add(shelfGroup);
        const shelfZ = L.panelD * 0.5 + L.shelfD * 0.5 - 0.008 * S;
        const shelfDeck = markNamedPart(makeMesh(
            'cubicle_shelf_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfThick, L.shelfD, 0.009 * S, 2, smoothVal)),
            matWood
        ));
        shelfDeck.position.set(0, L.shelfTopY - L.shelfThick * 0.5, shelfZ);
        shelfGroup.add(shelfDeck);

        const shelfLip = makeMesh(
            'cubicle_shelf_back_lip',
            makeRoundedBox(L.shelfW - 0.012 * S, 0.030 * S, 0.016 * S, 0.005 * S, 1, 2.5),
            matFrame
        );
        shelfLip.position.set(0, L.shelfTopY + 0.010 * S, L.panelD * 0.5 + 0.006 * S);
        shelfGroup.add(shelfLip);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const bx = sx * (L.shelfW * 0.5 - 0.065 * S);
            const bracket = makeMesh(
                `cubicle_shelf_bracket_${sideTag}`,
                makeRoundedBox(0.024 * S, 0.14 * S, 0.028 * S, 0.006 * S, 1, 2.5),
                matTrim
            );
            bracket.position.set(bx, L.shelfTopY - 0.075 * S, L.panelD * 0.5 + 0.008 * S);
            shelfGroup.add(bracket);

            makeStrutBetween(
                `cubicle_shelf_strut_${sideTag}`,
                [bx, L.shelfTopY - 0.13 * S, L.panelD * 0.5 + 0.014 * S],
                [bx, L.shelfTopY - L.shelfThick + 0.004 * S, L.panelD * 0.5 + L.shelfD * 0.72],
                0.009 * S,
                matFrame,
                { parent: shelfGroup, embed: 0.012 * S }
            );
        }

        // Localized under-shelf LED task bar
        const ledW = L.shelfW * 0.64;
        const ledHousing = makeMesh(
            'cubicle_led_housing',
            makeRoundedBox(ledW + 0.020 * S, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.5),
            matTrim
        );
        ledHousing.position.set(0, L.shelfTopY - L.shelfThick - 0.006 * S, L.panelD * 0.5 + 0.044 * S);
        shelfGroup.add(ledHousing);

        const ledStrip = markNamedPart(makeMesh(
            'cubicle_led_strip',
            makeRoundedBox(ledW, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5),
            matGlow,
            false
        ));
        ledStrip.position.set(0, L.shelfTopY - L.shelfThick - 0.014 * S, L.panelD * 0.5 + 0.044 * S);
        shelfGroup.add(ledStrip);

        // Asymmetric desk organizer cup + 2 tilted pens on right (+X) and status nameplate on left (-X)
        const cupX = L.shelfW * 0.34;
        const cupZ = shelfZ - 0.012 * S;
        const cupGeo = makeLatheProfile([
            [0, 0], [L.rCup * 0.90, 0], [L.rCup, 0.014 * S],
            [L.rCup * 1.04, 0.095 * S], [L.rCup * 0.84, 0.095 * S],
            [L.rCup * 0.80, 0.016 * S], [0, 0.016 * S]
        ], 12);
        const penCup = markNamedPart(makeMesh('cubicle_pen_cup', cupGeo, matAccent));
        penCup.position.set(cupX, L.shelfTopY - 0.002 * S, cupZ);
        shelfGroup.add(penCup);
        cupGeo.dispose();

        const penGeo = makeLatheProfile([
            [0, 0], [L.rPen, 0.006 * S], [L.rPen, 0.125 * S], [0.001 * S, 0.145 * S], [0, 0.145 * S]
        ], 8);
        const pen1 = makeMesh('cubicle_pen_1', penGeo, matFrame);
        pen1.position.set(cupX - 0.008 * S, L.shelfTopY + 0.010 * S, cupZ - 0.004 * S);
        pen1.rotation.set(0.14 + (rand() - 0.5) * 0.06, 0, 0.18);
        const pen2 = makeMesh('cubicle_pen_2', penGeo, matTrim);
        pen2.position.set(cupX + 0.009 * S, L.shelfTopY + 0.010 * S, cupZ + 0.006 * S);
        pen2.rotation.set(-0.16, 0, -0.14 + (rand() - 0.5) * 0.06);
        shelfGroup.add(pen1, pen2);
        penGeo.dispose();

        const nameplate = makeMesh(
            'cubicle_desk_nameplate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.044 * S, 0.036 * S, 0.006 * S, 2, smoothVal)),
            matFrame
        );
        nameplate.position.set(-L.shelfW * 0.30, L.shelfTopY + 0.020 * S, shelfZ + 0.018 * S);
        nameplate.rotation.y = 0.12;
        shelfGroup.add(nameplate);
    }

    // 7. Standard Sockets & Analytical Colliders
    const shelfSocketZ = L.hasShelfKit ? (L.panelD * 0.5 + L.shelfD * 0.5) : (L.panelD * 0.5 + 0.04 * S);
    addSocket('tabletop_center', animGroup, [0, L.shelfTopY, shelfSocketZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0, upTileY, L.panelD * 0.5 + 0.015 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('snap_left', animGroup, [-L.panelW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [L.panelW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider(panelBodyGroup, { name: 'col_cubicle_panel', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(baseFeetGroup, { name: 'col_cubicle_feet', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (L.hasShelfKit) {
        addAutoCollider(shelfGroup, { name: 'col_cubicle_shelf', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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