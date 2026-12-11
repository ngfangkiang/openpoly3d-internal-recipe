// Asset: museum_glass_vitrine | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal Curator Museum Glass Vitrine: wainscoted mahogany plinth, hinged framed glass hood,
// telescopic brass stay, velvet stepped riser with gilded relic chalice, rear louver & archival drawer.

export const meta = {
    id: 'museum_glass_vitrine',
    name: 'Museum Glass Vitrine',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_vitrine', 'openable_glass_hood', 'openable_drawer', 'surface_placement'],
    sceneTags: ['museum', 'gallery', 'vitrine', 'display_case', 'glass', 'pedestal', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'obsidian_gold', 'limestone_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.96, min: 0.76, max: 1.24, step: 0.08 },
        hasCuratorSpots: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Mahogany Vitrine', values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 0.96, hasCuratorSpots: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Limestone Case', values: { colorway: 'limestone_bronze', accentColor: '', widthSpan: 0.76, hasCuratorSpots: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Obsidian Showcase', values: { colorway: 'obsidian_gold', accentColor: '', widthSpan: 1.24, hasCuratorSpots: true, openAmount: 0.6, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'After-Hours Gallery', values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', widthSpan: 1.04, hasCuratorSpots: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Obsidian Case', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', widthSpan: 1.12, hasCuratorSpots: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gallery_velvet_stanchion', 'museum_marble_pedestal', 'curator_info_kiosk', 'gilded_gallery_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, buildTelescopingPiston, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'obsidian_gold', 'limestone_bronze'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.76, 1.24, 0.96);
    const hasCuratorSpots = options.hasCuratorSpots !== undefined ? Boolean(options.hasCuratorSpots) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCuratorSpots, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
    const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

    const PALETTES = {
        mahogany_brass: { wood: '#6A3826', darkWood: '#4A2418', metal: '#D4A24C', iron: '#3A414A', velvet: '#8C2332', glass: '#B8E4FA', gem: '#C93B4B', glow: '#FF9E2C' },
        obsidian_gold: { wood: '#2B303A', darkWood: '#1D2129', metal: '#DFB158', iron: '#48505C', velvet: '#1F3A68', glass: '#AEDFF7', gem: '#00E5FF', glow: '#FFE08A' },
        limestone_bronze: { wood: '#CFC6B4', darkWood: '#9E9481', metal: '#A87C4F', iron: '#434850', velvet: '#2E5E4E', glass: '#C6EBF9', gem: '#3B8C5A', glow: '#FFF0B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        cabW: widthSpan * S,
        cabD: 0.68 * S,
        plinthH: 0.86 * S,
        footH: 0.042 * S,
        baseSkirtH: 0.072 * S,
        corniceH: 0.056 * S,
        bodyBotY: 0.092 * S,
        bodyTopY: 0.812 * S,
        bodyH: 0.720 * S,
        deckY: 0.860 * S,
        hoodW: (widthSpan - 0.06) * S,
        hoodD: 0.62 * S,
        hoodH: 0.78 * S,
        mullionW: 0.026 * S,
        railH: 0.026 * S,
        glassT: 0.008 * S,
        riser1H: 0.052 * S,
        riser2H: 0.048 * S,
        riserTopY: 0.972 * S,
        drawerW: (widthSpan - 0.22) * S,
        drawerH: 0.14 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.26 * S,
        drawerY: 0.25 * S,
        maxOpenRad: 56 * Math.PI / 180
    });

    const matWood = makeMat('mat_vitrine_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood', weathering: weatherMode
    });
    const matDarkWood = makeMat('mat_vitrine_trim_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.62, metalness: 0.04, microKind: 'wood', weathering: weatherMode
    });
    const matBrass = makeMat('mat_vitrine_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: 'none'
    });
    const matIron = makeMat('mat_vitrine_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
    });
    const matVelvet = makeMat('mat_vitrine_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.28, side: THREE.FrontSide, depthWrite: false,
        hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.06
    });
    const matGem = makeMat('mat_relic_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.18,
        emissive: pal.gem, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.gem, nightEmissiveIntensity: 0.55
    });
    const matSpotGlow = makeMat('mat_curator_spot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_vitrine_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F5DFAA';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROYAL ARCHIVE · IV', w * 0.5, h * 0.36, w - 76);
        ctx.fillStyle = '#D8C294';
        ctx.font = '24px Georgia, serif';
        ctx.fillText('Gilded Ceremonial Chalice', w * 0.5, h * 0.64, w - 76);
        ctx.font = '18px sans-serif';
        ctx.fillStyle = '#A8946E';
        ctx.fillText('CIRCA 1640 · GALLERY HALL B', w * 0.5, h * 0.82, w - 84);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.35, transparent: false });

    const matGaugeDecal = makeCanvasDecal('mat_vitrine_gauge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx.fillStyle = '#F6EFE0';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A3228';
        ctx.lineWidth = 6;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.70, cy + Math.sin(ang) * rad * 0.70);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.88, cy + Math.sin(ang) * rad * 0.88);
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.stroke();
        }
        ctx.strokeStyle = '#B83232';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.6) * rad * 0.64, cy + Math.sin(-0.6) * rad * 0.64);
        ctx.stroke();
        ctx.fillStyle = '#2B241E';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('RH 48%', cx, cy + rad * 0.48, rad * 1.2);
    }, { width: 256, height: 256, roughness: 0.22, metalness: 0.05, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vitrine_wood) matByName.mat_vitrine_wood.color.set(p.wood);
        if (matByName.mat_vitrine_trim_wood) matByName.mat_vitrine_trim_wood.color.set(p.darkWood);
        if (matByName.mat_vitrine_brass) matByName.mat_vitrine_brass.color.set(p.metal);
        if (matByName.mat_vitrine_iron) matByName.mat_vitrine_iron.color.set(p.iron);
        if (matByName.mat_vitrine_velvet) matByName.mat_vitrine_velvet.color.set(p.velvet);
        if (matByName.mat_vitrine_glass) matByName.mat_vitrine_glass.color.set(p.glass);
        if (matByName.mat_relic_gem) {
            matByName.mat_relic_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_relic_gem, p.gem, 0.12);
            setNightEmissive(matByName.mat_relic_gem, p.gem, 0.55);
        }
        if (matByName.mat_curator_spot_glow) {
            matByName.mat_curator_spot_glow.color.set(g);
            setDayEmissive(matByName.mat_curator_spot_glow, g, 0.24);
            setNightEmissive(matByName.mat_curator_spot_glow, g, 1.65);
        }
    });

    const plinthGroup = makeGroup('vitrine_plinth_group');
    animGroup.add(plinthGroup);

    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.012 * S],
        [0.018 * S, 0.024 * S], [0.028 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`vitrine_foot_${tag}`, footGeo, matBrass);
            foot.position.set(sx * (L.cabW * 0.5 - 0.045 * S), 0, sz * (L.cabD * 0.5 - 0.045 * S));
            plinthGroup.add(foot);
        }
    }
    footGeo.dispose();

    const baseSkirt = markNamedPart(makeMesh(
        'vitrine_base_skirt',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.064 * S, L.baseSkirtH, L.cabD + 0.064 * S, 0.014 * S, 2, smoothVal)),
        matDarkWood
    ));
    baseSkirt.position.set(0, L.footH + L.baseSkirtH * 0.5 - 0.008 * S, 0);
    plinthGroup.add(baseSkirt);

    const plinthBody = markNamedPart(makeMesh(
        'vitrine_plinth_body',
        makeRoundedBox(L.cabW, L.bodyH, L.cabD, 0.012 * S, 2, smoothVal),
        matWood
    ));
    plinthBody.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
    plinthGroup.add(plinthBody);

    const upperCornice = markNamedPart(makeMesh(
        'vitrine_upper_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.052 * S, L.corniceH, L.cabD + 0.052 * S, 0.014 * S, 2, smoothVal)),
        matDarkWood
    ));
    upperCornice.position.set(0, L.plinthH - L.corniceH * 0.5, 0);
    plinthGroup.add(upperCornice);

    const wainD = 0.030 * S;
    const wainRec = 0.015 * S;
    const wainCenterY = L.bodyBotY + L.bodyH * 0.5;
    const wainH = L.bodyH - 0.11 * S;

    const frontWainscot = markNamedPart(makeMesh(
        'vitrine_wainscot_front',
        makeRecessedPanel(L.cabW - 0.12 * S, wainH, wainD, 0.036 * S, wainRec, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    frontWainscot.position.set(0, wainCenterY, L.cabD * 0.5 + 0.006 * S);
    plinthGroup.add(frontWainscot);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWain = makeMesh(
            `vitrine_wainscot_${tag}`,
            makeRecessedPanel(wainD, wainH, L.cabD - 0.12 * S, 0.036 * S, wainRec, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        );
        sideWain.position.set(sgn * (L.cabW * 0.5 + 0.006 * S), wainCenterY, 0);
        plinthGroup.add(sideWain);
    }

    const plaqueW = Math.min(0.28 * S, (L.cabW - 0.24 * S) * 0.72);
    const plaqueH = 0.13 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'vitrine_brass_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.005 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.002 * S, [0, 0.11 * S, 0], plinthGroup);
    mountSurfaceDecal('vitrine_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.78], {
        face: '+z', surfaceOffset: 0.0045
    });

    const rearLouverW = L.cabW - 0.22 * S;
    const rearLouverH = 0.24 * S;
    const rearLouverY = L.bodyTopY - 0.19 * S;
    const rearLouver = markNamedPart(makeMesh(
        'vitrine_rear_louver_panel',
        makeRecessedPanel(rearLouverW, rearLouverH, 0.028 * S, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matDarkWood
    ));
    rearLouver.position.set(0, rearLouverY, -L.cabD * 0.5 - 0.006 * S);
    plinthGroup.add(rearLouver);

    for (let i = -1; i <= 1; i++) {
        const slat = makeMesh(
            `vitrine_rear_slat_${i + 2}`,
            makeRoundedBox(rearLouverW - 0.08 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matIron
        );
        slat.position.set(0, rearLouverY + i * 0.046 * S, -L.cabD * 0.5 - 0.014 * S);
        slat.rotation.x = 0.28;
        plinthGroup.add(slat);
    }

    const rGauge = 0.044 * S;
    const gaugeGeo = makeLatheProfile([
        [0, 0], [rGauge, 0], [rGauge, 0.016 * S], [rGauge * 0.88, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const gaugeBezel = makeMesh('vitrine_humidity_gauge', gaugeGeo, matBrass);
    gaugeBezel.rotation.x = -Math.PI * 0.5;
    gaugeBezel.position.set(L.cabW * 0.5 - 0.14 * S, L.bodyTopY - 0.055 * S, -L.cabD * 0.5 + 0.004 * S);
    plinthGroup.add(gaugeBezel);
    gaugeGeo.dispose();
    mountSurfaceDecal('vitrine_gauge_dial', gaugeBezel, matGaugeDecal, [rGauge * 1.62, rGauge * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const drawerCollar = makeMesh(
        'vitrine_rear_drawer_collar',
        makeRecessedPanel(L.drawerW + 0.04 * S, L.drawerH + 0.04 * S, 0.024 * S, 0.020 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matDarkWood
    );
    drawerCollar.position.set(0, L.drawerY, -L.cabD * 0.5 - 0.005 * S);
    plinthGroup.add(drawerCollar);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_archive_pivot', animGroup, [0, L.drawerY, -L.cabD * 0.5 - 0.008 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_archive_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'vitrine_archive_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'vitrine_archive_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh(
        'vitrine_archive_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
        matBrass
    );
    drawerPull.position.set(0, 0, -0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const velvetDeck = markNamedPart(makeMesh(
        'vitrine_velvet_deck',
        makeRoundedBox(L.hoodW - 0.036 * S, 0.020 * S, L.hoodD - 0.036 * S, 0.006 * S, 2, 2.4),
        matVelvet
    ));
    velvetDeck.position.set(0, L.deckY + 0.006 * S, 0);
    plinthGroup.add(velvetDeck);

    const riser1W = L.hoodW * 0.56;
    const riser1D = L.hoodD * 0.54;
    const riser1 = markNamedPart(makeMesh(
        'vitrine_velvet_riser_1',
        makeRoundedBox(riser1W, L.riser1H, riser1D, 0.008 * S, 2, 2.4),
        matVelvet
    ));
    riser1.position.set(0, L.deckY + 0.012 * S + L.riser1H * 0.5, 0);

    const riserTrim = makeMesh(
        'vitrine_riser_brass_trim',
        makeRoundedBox(riser1W + 0.016 * S, 0.014 * S, riser1D + 0.016 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    riserTrim.position.set(0, L.deckY + 0.019 * S, 0);

    const riser2W = riser1W * 0.68;
    const riser2D = riser1D * 0.68;
    const riser2 = makeMesh(
        'vitrine_velvet_riser_2',
        makeRoundedBox(riser2W, L.riser2H, riser2D, 0.008 * S, 2, 2.4),
        matVelvet
    );
    riser2.position.set(0, L.deckY + 0.012 * S + L.riser1H + L.riser2H * 0.5, 0);
    plinthGroup.add(riser1, riserTrim, riser2);

    const chaliceGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.072 * S, 0.016 * S], [0.038 * S, 0.044 * S],
        [0.018 * S, 0.088 * S], [0.032 * S, 0.132 * S], [0.019 * S, 0.168 * S],
        [0.072 * S, 0.228 * S], [0.094 * S, 0.305 * S], [0.102 * S, 0.352 * S],
        [0.086 * S, 0.352 * S], [0.074 * S, 0.258 * S], [0, 0.215 * S]
    ], 18);
    const relicChalice = markNamedPart(makeMesh('vitrine_relic_chalice', chaliceGeo, matBrass));
    relicChalice.position.set(0, L.riserTopY - 0.004 * S, 0);
    chaliceGeo.dispose();

    const gemRingGeo = makeLatheProfile([
        [0, 0.122 * S], [0.036 * S, 0.124 * S], [0.038 * S, 0.140 * S], [0, 0.142 * S]
    ], 14);
    const relicGemBand = makeMesh('vitrine_relic_gem_band', gemRingGeo, matGem);
    relicGemBand.position.set(0, L.riserTopY - 0.004 * S, 0);
    gemRingGeo.dispose();

    const specimenCard = makeMesh(
        'vitrine_specimen_card',
        makeRoundedBox(0.095 * S, 0.056 * S, 0.008 * S, 0.003 * S, 1, 2.5),
        matBrass
    );
    specimenCard.position.set(riser1W * 0.32, L.deckY + 0.012 * S + L.riser1H + 0.022 * S, riser1D * 0.30);
    specimenCard.rotation.set(-0.48, -0.22, 0.04);
    plinthGroup.add(relicChalice, relicGemBand, specimenCard);

    const hingeZ = -L.hoodD * 0.5;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckY, hingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-62, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.maxOpenRad, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeKnuckle = makeMesh(
            `vitrine_hinge_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.032 * S, 0.006 * S, 2, 2.4)),
            matBrass
        );
        hingeKnuckle.position.set(sgn * (L.hoodW * 0.5 - 0.12 * S), L.deckY + 0.002 * S, hingeZ - 0.006 * S);
        plinthGroup.add(hingeKnuckle);
    }

    const halfHW = L.hoodW * 0.5;
    const mW = L.mullionW;
    const rH = L.railH;
    const innerH = L.hoodH - rH * 2;
    const spanW = L.hoodW - mW * 2;
    const spanD = L.hoodD - mW * 2;

    for (const sx of [-1, 1]) {
        for (const sz of [0, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const post = markNamedPart(makeMesh(
                `vitrine_mullion_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(mW, L.hoodH, mW, 0.005 * S, 2, 2.5)),
                matBrass
            ));
            post.position.set(sx * (halfHW - mW * 0.5), L.hoodH * 0.5, sz === 0 ? mW * 0.5 : L.hoodD - mW * 0.5);
            lidOff.add(post);
        }
    }

    for (const [yPos, tierTag] of [[rH * 0.5, 'bot'], [L.hoodH - rH * 0.5, 'top']]) {
        const railF = makeMesh(`vitrine_rail_front_${tierTag}`, makeRoundedBox(spanW + 0.004 * S, rH, mW - 0.004 * S, 0.004 * S, 1, 2.5), matBrass);
        railF.position.set(0, yPos, L.hoodD - mW * 0.5);
        const railB = makeMesh(`vitrine_rail_back_${tierTag}`, makeRoundedBox(spanW + 0.004 * S, rH, mW - 0.004 * S, 0.004 * S, 1, 2.5), matBrass);
        railB.position.set(0, yPos, mW * 0.5);
        const railL = makeMesh(`vitrine_rail_left_${tierTag}`, makeRoundedBox(mW - 0.004 * S, rH, spanD + 0.004 * S, 0.004 * S, 1, 2.5), matBrass);
        railL.position.set(halfHW - mW * 0.5, yPos, L.hoodD * 0.5);
        const railR = makeMesh(`vitrine_rail_right_${tierTag}`, makeRoundedBox(mW - 0.004 * S, rH, spanD + 0.004 * S, 0.004 * S, 1, 2.5), matBrass);
        railR.position.set(-(halfHW - mW * 0.5), yPos, L.hoodD * 0.5);
        lidOff.add(railF, railB, railL, railR);
    }

    const frontClasp = makeMesh(
        'vitrine_front_lock_clasp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.042 * S, 0.018 * S, 0.005 * S, 2, 2.5)),
        matBrass
    );
    frontClasp.position.set(0, rH * 0.5, L.hoodD + 0.004 * S);
    lidOff.add(frontClasp);

    const glassFront = markNamedPart(makeMesh('vitrine_glass_front', makeRoundedBox(spanW + 0.004 * S, innerH + 0.004 * S, L.glassT, 0.002 * S, 1, 2.6), matGlass, false));
    glassFront.position.set(0, L.hoodH * 0.5, L.hoodD - mW * 0.5);
    const glassBack = makeMesh('vitrine_glass_back', makeRoundedBox(spanW + 0.004 * S, innerH + 0.004 * S, L.glassT, 0.002 * S, 1, 2.6), matGlass, false);
    glassBack.position.set(0, L.hoodH * 0.5, mW * 0.5);
    const glassLeft = makeMesh('vitrine_glass_left', makeRoundedBox(L.glassT, innerH + 0.004 * S, spanD + 0.004 * S, 0.002 * S, 1, 2.6), matGlass, false);
    glassLeft.position.set(halfHW - mW * 0.5, L.hoodH * 0.5, L.hoodD * 0.5);
    const glassRight = makeMesh('vitrine_glass_right', makeRoundedBox(L.glassT, innerH + 0.004 * S, spanD + 0.004 * S, 0.002 * S, 1, 2.6), matGlass, false);
    glassRight.position.set(-(halfHW - mW * 0.5), L.hoodH * 0.5, L.hoodD * 0.5);
    const glassTop = makeMesh('vitrine_glass_top', makeRoundedBox(spanW + 0.004 * S, L.glassT, spanD + 0.004 * S, 0.002 * S, 1, 2.6), matGlass, false);
    glassTop.position.set(0, L.hoodH - rH * 0.5, L.hoodD * 0.5);
    lidOff.add(glassFront, glassBack, glassLeft, glassRight, glassTop);

    buildTelescopingPiston(
        'vitrine_stay_l',
        animGroup, [halfHW - 0.036 * S, L.deckY + 0.012 * S, hingeZ + 0.14 * S],
        lidOff, [halfHW - 0.036 * S, 0.26 * S, 0.19 * S],
        [0.009 * S, 0.005 * S],
        { cylinder: matIron, rod: matBrass },
        { embed: 0.008 * S, maxStrokeRatio: 2.0 }
    );

    if (hasCuratorSpots) {
        const lightBar = markNamedPart(makeMesh(
            'vitrine_spot_rail',
            makeRoundedBox(spanW - 0.02 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5),
            matIron
        ));
        lightBar.position.set(0, L.hoodH - rH - 0.006 * S, L.hoodD - mW - 0.032 * S);
        lidOff.add(lightBar);

        const spotCanGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.022 * S, 0.048 * S], [0.018 * S, 0.056 * S], [0, 0.056 * S]
        ], 12);
        const rSpotLens = 0.016 * S;
        const spotLensGeo = new THREE.SphereGeometry(rSpotLens, 10, 8);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.hoodW * 0.26);
            const spotCan = makeMesh(`vitrine_spot_can_${tag}`, spotCanGeo, matBrass);
            spotCan.position.set(sx, L.hoodH - rH - 0.048 * S, L.hoodD - mW - 0.034 * S);
            spotCan.rotation.set(0.55, 0, sgn * 0.24);
            const spotLens = makeMesh(`vitrine_spot_lens_${tag}`, spotLensGeo, matSpotGlow, false);
            spotLens.position.set(sx - sgn * 0.010 * S, L.hoodH - rH - 0.052 * S, L.hoodD - mW - 0.052 * S);
            lidOff.add(spotCan, spotLens);
        }
        spotCanGeo.dispose();
        spotLensGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.012 * S, 0.014 * S],
            [0.020 * S, 0.034 * S], [0.010 * S, 0.054 * S], [0, 0.062 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            for (const sz of [0, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const finial = makeMesh(`vitrine_finial_${tag}`, finialGeo, matBrass);
                finial.position.set(sx * (halfHW - mW * 0.5), L.hoodH - 0.004 * S, sz === 0 ? mW * 0.5 : L.hoodD - mW * 0.5);
                lidOff.add(finial);
            }
        }
        finialGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.riserTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.deckY + 0.014 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', lidOff, [0, L.hoodH + 0.004 * S, L.hoodD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', drawerOff, [0, 0.01 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(plinthGroup, { name: 'col_vitrine_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidOff, { name: 'col_vitrine_hood', type: 'box', parentNode: lidOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}