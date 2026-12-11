// Asset: shattered_stained_glass_floor | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.0m Top-Center Floor Tile

export const meta = {
    id: 'shattered_stained_glass_floor',
    name: 'Shattered Stained Glass Floor',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_floor', 'hazard_pit'],
    sceneTags: ['dungeon', 'cathedral', 'floor', 'stained_glass', 'shattered', 'modular', 'gothic', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_rose', options: ['cathedral_rose', 'emerald_sanctum', 'amber_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabDepth: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.38, step: 0.06 },
        shatterDensity: { type: 'select', group: 'structure', default: 'breached', options: ['cracked', 'breached', 'ruined'] },
        hasIronGrille: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Breached Rose Floor',
            values: { colorway: 'cathedral_rose', accentColor: '', slabDepth: 0.28, shatterDensity: 'breached', hasIronGrille: true, nightMode: false }
        },
        compact_min: {
            label: 'Cracked Shallow Tile',
            values: { colorway: 'cathedral_rose', accentColor: '', slabDepth: 0.20, shatterDensity: 'cracked', hasIronGrille: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Ruined Relic Pit',
            values: { colorway: 'amber_relic', accentColor: '', slabDepth: 0.38, shatterDensity: 'ruined', hasIronGrille: true, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Lit Crypt Floor',
            values: { colorway: 'cathedral_rose', accentColor: '#00E5FF', slabDepth: 0.32, shatterDensity: 'breached', hasIronGrille: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Shattered Emerald Sanctum',
            values: { colorway: 'emerald_sanctum', accentColor: '#FF9E2C', slabDepth: 0.26, shatterDensity: 'ruined', hasIronGrille: false, nightMode: false }
        }
    },
    relatedAssets: ['gothic_rose_window_wall', 'cracked_cathedral_pillar', 'iron_chandelier_brazier', 'fallen_stained_glass_debris'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeFaceted, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_rose', 'emerald_sanctum', 'amber_relic'], 'cathedral_rose');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabDepth = clamp(options.slabDepth, 0.20, 0.38, 0.28);
    const shatterDensity = pick(options.shatterDensity, ['cracked', 'breached', 'ruined'], 'breached');
    const hasIronGrille = options.hasIronGrille !== undefined ? Boolean(options.hasIronGrille) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabDepth, shatterDensity, hasIronGrille, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_rose: {
            stone: '#6D7582', trim: '#4B525E', subfloor: '#323740',
            iron: '#2F353F', brass: '#D4A24C',
            glassA: '#C93B4B', glassB: '#2F6FD6', glassC: '#F0B642',
            glow: '#FF9E2C'
        },
        emerald_sanctum: {
            stone: '#616E66', trim: '#434E47', subfloor: '#2A332E',
            iron: '#2E3439', brass: '#C79B4B',
            glassA: '#3B8C5A', glassB: '#38B6A8', glassC: '#D6B85A',
            glow: '#00E5FF'
        },
        amber_relic: {
            stone: '#9E8D78', trim: '#70604E', subfloor: '#3D342C',
            iron: '#383430', brass: '#DFAA46',
            glassA: '#D97B29', glassB: '#B83B48', glassC: '#EED068',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_rose;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileSpan: 2.0,
        slabH: slabDepth,
        borderW: 0.26,
        innerSpan: 1.48,
        rabbetW: 0.08,
        rabbetDropY: -0.024,
        glassY: -0.032,
        glassThick: 0.016,
        cameY: -0.028,
        cameThick: 0.026,
        grilleTopY: -0.068,
        grilleBotY: -0.080,
        rOuter: 0.68,
        rInner: 0.21,
        rCore: 0.14,
        rRosette: 0.075,
        subfloorTopY: -slabDepth + 0.062,
        smooth: roleProfile.smoothness || 2.4
    });

    const matStone = makeMat('mat_floor_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_floor_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matSubfloor = makeMat('mat_floor_subfloor', 'stone_mineral', {
        color: pal.subfloor, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matIron = makeMat('mat_floor_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_floor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matGlassA = makeMat('mat_stained_glass_a', 'glass_clear', {
        color: pal.glassA, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.78, side: THREE.FrontSide, depthWrite: false,
        dayEmissive: pal.glassA, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.glassA, nightEmissiveIntensity: 0.28
    });
    const matGlassB = makeMat('mat_stained_glass_b', 'glass_clear', {
        color: pal.glassB, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.78, side: THREE.FrontSide, depthWrite: false,
        dayEmissive: pal.glassB, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.glassB, nightEmissiveIntensity: 0.28
    });
    const matGlassC = makeMat('mat_stained_glass_c', 'glass_clear', {
        color: pal.glassC, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.80, side: THREE.FrontSide, depthWrite: false,
        dayEmissive: pal.glassC, dayEmissiveIntensity: 0.10,
        nightEmissive: pal.glassC, nightEmissiveIntensity: 0.34
    });
    const matGlow = makeMat('mat_sanctuary_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalMedallionMat = makeCanvasDecal('decal_sanctuary_rose', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#2B303A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.56, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.22, cy + Math.sin(ang) * r * 0.22);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx.stroke();

            const mid = ang + Math.PI / 8;
            ctx.fillStyle = i % 2 === 0 ? '#C93B4B' : '#2F6FD6';
            ctx.beginPath();
            ctx.arc(cx + Math.cos(mid) * r * 0.72, cy + Math.sin(mid) * r * 0.72, r * 0.08, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.strokeStyle = '#14171D';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.52, cy - r * 0.35);
        ctx.lineTo(cx - r * 0.08, cy + r * 0.04);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.16);
        ctx.stroke();
    }, { size: 512, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_rose;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_floor_stone) matByName.mat_floor_stone.color.set(p.stone);
        if (matByName.mat_floor_trim) matByName.mat_floor_trim.color.set(p.trim);
        if (matByName.mat_floor_subfloor) matByName.mat_floor_subfloor.color.set(p.subfloor);
        if (matByName.mat_floor_iron) matByName.mat_floor_iron.color.set(p.iron);
        if (matByName.mat_floor_brass) matByName.mat_floor_brass.color.set(p.brass);
        if (matByName.mat_stained_glass_a) {
            matByName.mat_stained_glass_a.color.set(p.glassA);
            setDayEmissive(matByName.mat_stained_glass_a, p.glassA, 0.08);
            setNightEmissive(matByName.mat_stained_glass_a, p.glassA, 0.28);
        }
        if (matByName.mat_stained_glass_b) {
            matByName.mat_stained_glass_b.color.set(p.glassB);
            setDayEmissive(matByName.mat_stained_glass_b, p.glassB, 0.08);
            setNightEmissive(matByName.mat_stained_glass_b, p.glassB, 0.28);
        }
        if (matByName.mat_stained_glass_c) {
            matByName.mat_stained_glass_c.color.set(p.glassC);
            setDayEmissive(matByName.mat_stained_glass_c, p.glassC, 0.10);
            setNightEmissive(matByName.mat_stained_glass_c, p.glassC, 0.34);
        }
        if (matByName.mat_sanctuary_glow) {
            matByName.mat_sanctuary_glow.color.set(g);
            setDayEmissive(matByName.mat_sanctuary_glow, g, 0.28);
            setNightEmissive(matByName.mat_sanctuary_glow, g, 1.55);
        }
    });

    // 1. Primary 2.000m x 2.000m Mating Stone Frame (flat X/Z outer faces, top at y = 0)
    const nsBorderGeo = makeRoundedBox(L.tileSpan, L.slabH, L.borderW, 0.010, {
        segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z']
    });
    for (const [tag, sgn] of [['n', -1], ['s', 1]]) {
        const b = markNamedPart(makeMesh(`floor_border_${tag}`, nsBorderGeo, matStone));
        b.position.set(0, -L.slabH * 0.5, sgn * (L.tileSpan * 0.5 - L.borderW * 0.5));
        animGroup.add(b);
    }
    nsBorderGeo.dispose();

    const ewBorderGeo = makeRoundedBox(L.borderW, L.slabH, L.innerSpan, 0.010, {
        segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z']
    });
    for (const [tag, sgn] of [['w', -1], ['e', 1]]) {
        const b = markNamedPart(makeMesh(`floor_border_${tag}`, ewBorderGeo, matStone));
        b.position.set(sgn * (L.tileSpan * 0.5 - L.borderW * 0.5), -L.slabH * 0.5, 0);
        animGroup.add(b);
    }
    ewBorderGeo.dispose();

    // Recessed inner stone rabbet ledges (inset below y = 0 to seat the stained glass frame)
    const rabbetH = L.slabH - 0.044;
    const rabbetCenterY = L.rabbetDropY - rabbetH * 0.5;
    const rabbetNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan - 0.008, rabbetH, L.rabbetW, 0.008, 1, L.smooth));
    for (const [tag, sgn] of [['n', -1], ['s', 1]]) {
        const r = makeMesh(`floor_rabbet_${tag}`, rabbetNSGeo, matTrim);
        r.position.set(0, rabbetCenterY, sgn * (L.innerSpan * 0.5 - L.rabbetW * 0.5 - 0.004));
        animGroup.add(r);
    }
    rabbetNSGeo.dispose();

    const rabbetEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rabbetW, rabbetH, L.innerSpan - L.rabbetW * 2 - 0.016, 0.008, 1, L.smooth));
    for (const [tag, sgn] of [['w', -1], ['e', 1]]) {
        const r = makeMesh(`floor_rabbet_${tag}`, rabbetEWGeo, matTrim);
        r.position.set(sgn * (L.innerSpan * 0.5 - L.rabbetW * 0.5 - 0.004), rabbetCenterY, 0);
        animGroup.add(r);
    }
    rabbetEWGeo.dispose();

    // Sub-floor crypt cavity bed & carved ribs
    const subBedH = 0.052;
    const subBed = markNamedPart(makeMesh(
        'crypt_subfloor_bed',
        makeRoundedBox(L.innerSpan - 0.012, subBedH, L.innerSpan - 0.012, 0.008, 1, L.smooth),
        matSubfloor
    ));
    subBed.position.set(0, L.subfloorTopY - subBedH * 0.5, 0);
    animGroup.add(subBed);

    const ribX = makeMesh('crypt_rib_x', makeRoundedBox(L.innerSpan - 0.16, 0.026, 0.09, 0.008, 1, L.smooth), matTrim);
    ribX.position.set(0, L.subfloorTopY + 0.008, 0);
    const ribZ = makeMesh('crypt_rib_z', makeRoundedBox(0.09, 0.022, L.innerSpan - 0.16, 0.008, 1, L.smooth), matTrim);
    ribZ.position.set(0, L.subfloorTopY + 0.006, 0);
    animGroup.add(ribX, ribZ);

    // Central sunken sanctuary medallion + decal + localized arcane core
    const plinthPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        plinthPts.push([Math.cos(a) * (L.rCore + 0.07), Math.sin(a) * (L.rCore + 0.07)]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, 0.036, 0.006, { axis: 'z', cornerRadius: 0.008 }));
    const sanctuaryPlinth = markNamedPart(makeMesh('sanctuary_core_plinth', plinthGeo, matTrim));
    sanctuaryPlinth.rotation.x = -Math.PI * 0.5;
    sanctuaryPlinth.position.set(0, L.subfloorTopY + 0.014, 0);
    animGroup.add(sanctuaryPlinth);
    plinthGeo.dispose();

    mountSurfaceDecal('decal_sanctuary_medallion', sanctuaryPlinth, decalMedallionMat, [L.rCore * 2.1, L.rCore * 2.1], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const coreCrystal = markNamedPart(makeMesh(
        'sanctuary_glow_core',
        makeFaceted(new THREE.OctahedronGeometry(0.068, 0)),
        matGlow,
        false
    ));
    coreCrystal.scale.set(1.0, 0.55, 1.0);
    coreCrystal.position.set(0, L.subfloorTopY + 0.048, 0);
    animGroup.add(coreCrystal);

    // 2. Gothic Wrought-Iron Rose Frame & Lead Caming
    const makeRingPts = (r, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const outerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeRingPts(L.rOuter, 16), L.cameThick, 0.005,
        { axis: 'z', holes: [makeRingPts(L.rOuter - 0.056, 16).reverse()] }
    ));
    const outerRing = markNamedPart(makeMesh('rose_outer_ring', outerRingGeo, matIron));
    outerRing.rotation.x = -Math.PI * 0.5;
    outerRing.position.set(0, L.cameY, 0);
    animGroup.add(outerRing);
    outerRingGeo.dispose();

    const innerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeRingPts(L.rInner, 12), L.cameThick + 0.004, 0.004,
        { axis: 'z', holes: [makeRingPts(L.rInner - 0.042, 12).reverse()] }
    ));
    const innerRing = markNamedPart(makeMesh('rose_inner_ring', innerRingGeo, matBrass));
    innerRing.rotation.x = -Math.PI * 0.5;
    innerRing.position.set(0, L.cameY + 0.002, 0);
    animGroup.add(innerRing);
    innerRingGeo.dispose();

    // 8 radial gothic lead came spokes (some snapped/bent in breached/ruined modes)
    const brokenSpokes = shatterDensity === 'ruined' ? [1, 3, 5, 6] : (shatterDensity === 'breached' ? [1, 5] : []);
    const spokeFullLen = L.rOuter - L.rInner - 0.02;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, L.cameThick, spokeFullLen, 0.005, 1, L.smooth));
    const spokeStubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, L.cameThick, spokeFullLen * 0.44, 0.005, 1, L.smooth));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const isBroken = brokenSpokes.includes(i);
        const rMid = isBroken ? (L.rOuter - 0.04 - spokeFullLen * 0.22) : ((L.rOuter + L.rInner) * 0.5);
        const spoke = makeMesh(`rose_came_spoke_${i + 1}`, isBroken ? spokeStubGeo : spokeGeo, matIron);
        spoke.position.set(Math.sin(ang) * rMid, L.cameY - (isBroken ? 0.012 : 0), Math.cos(ang) * rMid);
        spoke.rotation.set(isBroken ? 0.14 : 0, ang, isBroken ? (i % 2 === 0 ? 0.08 : -0.08) : 0);
        animGroup.add(spoke);
    }
    spokeGeo.dispose();
    spokeStubGeo.dispose();

    // 4 Corner diagonal iron tension straps anchoring outer ring to rabbet corners
    const strapGeo = makeRoundedBox(0.046, 0.018, 0.30, 0.004, 1, L.smooth);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const strap = makeMesh(`rose_corner_strap_${i + 1}`, strapGeo, matIron);
        strap.position.set(Math.sin(ang) * 0.77, L.cameY - 0.004, Math.cos(ang) * 0.77);
        strap.rotation.y = ang;
        animGroup.add(strap);
    }
    strapGeo.dispose();

    // 3. Stained Glass Sector Panes & Center Jewel
    const missingPanes = shatterDensity === 'ruined' ? [0, 1, 3, 5, 6] : (shatterDensity === 'breached' ? [1, 5, 6] : []);
    const tiltedPanes = shatterDensity === 'cracked' ? [1, 5] : (shatterDensity === 'breached' ? [0, 3] : [2, 7]);
    const glassMats = [matGlassA, matGlassB, matGlassC];

    const rPaneIn = L.rInner + 0.012;
    const rPaneOut = L.rOuter - 0.068;
    const halfArc = (Math.PI / 8) * 0.80;
    const panePts = [
        [Math.sin(-halfArc) * rPaneIn, Math.cos(-halfArc) * rPaneIn],
        [Math.sin(-halfArc) * rPaneOut, Math.cos(-halfArc) * rPaneOut],
        [0, rPaneOut + 0.018],
        [Math.sin(halfArc) * rPaneOut, Math.cos(halfArc) * rPaneOut],
        [Math.sin(halfArc) * rPaneIn, Math.cos(halfArc) * rPaneIn]
    ];
    const paneGeo = makeBeveledExtrude(panePts, L.glassThick, 0.003, { axis: 'z', cornerRadius: 0.004 });

    for (let i = 0; i < 8; i++) {
        if (missingPanes.includes(i)) continue;
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const isTilted = tiltedPanes.includes(i);
        const pane = markNamedPart(makeMesh(`stained_pane_${i + 1}`, paneGeo, glassMats[i % 3], false));
        pane.rotation.order = 'YXZ';
        pane.rotation.set(-Math.PI * 0.5 + (isTilted ? 0.09 : 0), ang, isTilted ? (i % 2 === 0 ? 0.06 : -0.05) : 0);
        pane.position.set(0, L.glassY - (isTilted ? 0.014 : 0), 0);
        animGroup.add(pane);
    }
    paneGeo.dispose();

    // Center stained glass medallion pane (intact only in 'cracked' state)
    if (shatterDensity === 'cracked') {
        const centerGlassGeo = makeBeveledExtrude(makeRingPts(L.rInner - 0.046, 12), L.glassThick, 0.003, { axis: 'z' });
        const centerGlass = markNamedPart(makeMesh('stained_pane_center', centerGlassGeo, matGlassC, false));
        centerGlass.rotation.x = -Math.PI * 0.5 + 0.04;
        centerGlass.position.set(0, L.glassY - 0.004, 0);
        animGroup.add(centerGlass);
        centerGlassGeo.dispose();
    }

    // 4. Optional Forged Iron Under-Support Grille & Corner Rosettes
    if (hasIronGrille) {
        const barXGeo = makeRoundedBox(L.innerSpan - 0.04, 0.016, 0.026, 0.004, 1, L.smooth);
        const barZGeo = makeRoundedBox(0.026, 0.016, L.innerSpan - 0.04, 0.004, 1, L.smooth);
        for (const [idx, off] of [[-0.44], [0.0], [0.44]].map((v, i) => [i + 1, v[0]])) {
            const bx = makeMesh(`iron_grille_x_${idx}`, barXGeo, matIron);
            bx.position.set(0, L.grilleTopY, off);
            const bz = makeMesh(`iron_grille_z_${idx}`, barZGeo, matIron);
            bz.position.set(off, L.grilleBotY, 0);
            animGroup.add(bx, bz);
        }
        barXGeo.dispose();
        barZGeo.dispose();

        const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeRingPts(L.rRosette, 8), 0.018, 0.004, { axis: 'z', cornerRadius: 0.006 }));
        const cornerCoords = [[-0.58, -0.58], [0.58, -0.58], [-0.58, 0.58], [0.58, 0.58]];
        for (let i = 0; i < cornerCoords.length; i++) {
            const ros = makeMesh(`grille_rosette_${i + 1}`, rosetteGeo, matBrass);
            ros.rotation.x = -Math.PI * 0.5;
            ros.position.set(cornerCoords[i][0], L.rabbetDropY - 0.002, cornerCoords[i][1]);
            animGroup.add(ros);
        }
        rosetteGeo.dispose();
    }

    // 5. Jagged Shattered Glass Shards & Fallen Stone Rubble
    const shardCount = shatterDensity === 'ruined' ? 14 : (shatterDensity === 'breached' ? 10 : 4);
    const shardShapes = [
        [[-0.08, -0.05], [0.10, -0.03], [0.03, 0.09]],
        [[-0.07, -0.06], [0.09, -0.04], [0.07, 0.06], [-0.04, 0.08]],
        [[-0.09, -0.03], [0.08, -0.07], [0.04, 0.07], [-0.06, 0.04]]
    ];
    const shardGeos = shardShapes.map((pts) => makeBeveledExtrude(pts, 0.012, 0.002, { axis: 'z' }));

    for (let i = 0; i < shardCount; i++) {
        const onRim = i < 3;
        const ang = (i * 2.39996) + rand() * 0.35;
        const rad = onRim ? (0.76 + rand() * 0.14) : (0.12 + rand() * 0.48);
        const sx = Math.cos(ang) * rad;
        const sz = Math.sin(ang) * rad;
        const sy = onRim ? 0.004 : (L.subfloorTopY + 0.010 + (i % 3) * 0.006);
        const shard = makeMesh(`glass_shard_${i + 1}`, shardGeos[i % shardGeos.length], glassMats[i % 3], false);
        shard.position.set(sx, sy, sz);
        shard.rotation.set(
            -Math.PI * 0.5 + (onRim ? 0.04 : (rand() - 0.5) * 0.42),
            rand() * Math.PI * 2,
            onRim ? 0.02 : (rand() - 0.5) * 0.35
        );
        const sc = 0.72 + rand() * 0.55;
        shard.scale.set(sc, sc, 1.0);
        animGroup.add(shard);
    }
    shardGeos.forEach((g) => g.dispose());

    if (shatterDensity !== 'cracked') {
        const rubbleCount = shatterDensity === 'ruined' ? 6 : 3;
        for (let i = 0; i < rubbleCount; i++) {
            const ang = (i * 1.95) + 0.4;
            const rad = 0.24 + (i % 3) * 0.15;
            const rGeo = makeFaceted(makeSmoothBlob(0.055 + (i % 2) * 0.022, {
                wSeg: 5, hSeg: 4, amp: 0.24, freq: 2.2, scaleY: 0.55, seed: 300 + i * 17
            }));
            const rubble = makeMesh(`pit_rubble_${i + 1}`, rGeo, i % 2 === 0 ? matStone : matTrim);
            rubble.position.set(Math.cos(ang) * rad, L.subfloorTopY + 0.018, Math.sin(ang) * rad);
            rubble.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI * 2, (rand() - 0.5) * 0.3);
            animGroup.add(rubble);
            rGeo.dispose();
        }
    }

    // 6. Tertiary Stone Corner Bosses, Brass Rivets & Asymmetric Ashlar Relief (strictly inset |x|,|z| <= 0.96m)
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.024, 0.18, 0.008, 1, L.smooth));
    const rivetGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.016, 6);
    const bossCoords = [[-0.86, -0.86], [0.86, -0.86], [-0.86, 0.86], [0.86, 0.86]];
    for (let i = 0; i < bossCoords.length; i++) {
        const [bx, bz] = bossCoords[i];
        const boss = makeMesh(`corner_stone_boss_${i + 1}`, bossGeo, matTrim);
        boss.position.set(bx, -0.004, bz);
        animGroup.add(boss);

        const rivet = makeMesh(`corner_brass_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(bx, 0.008, bz);
        animGroup.add(rivet);
    }
    bossGeo.dispose();
    rivetGeo.dispose();

    const ashlarSpecs = [
        [-0.36, -0.87, 0.34, 0.16, 0.012],
        [0.42, -0.87, 0.28, 0.16, 0.010],
        [-0.87, 0.32, 0.16, 0.32, 0.012],
        [0.87, -0.28, 0.16, 0.30, 0.010],
        [0.24, 0.87, 0.36, 0.16, 0.012]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, az, aw, ad, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, ad, 0.005, 1, L.smooth);
        const ashlar = makeMesh(`border_ashlar_${i + 1}`, aGeo, matTrim);
        ashlar.position.set(ax, ah * 0.5 - 0.004, az);
        ashlar.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(ashlar);
        aGeo.dispose();
    }

    // 7. Modular 2m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_floor_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}