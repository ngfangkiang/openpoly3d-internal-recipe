// Asset: arena_broken_pillar | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Sculpted fluted Greco-Roman arena column with diagonal shear fracture, fallen drum, and iron brazier.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'arena_broken_pillar',
    name: 'Arena Broken Pillar',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cover_obstacle', 'arena_landmark', 'night_brazier', 'equippable_sockets'],
    sceneTags: ['arena', 'pillar', 'column', 'ruin', 'broken', 'greco_roman', 'colosseum', 'stone', 'vinyl_chibi'],
    region: ['europe', 'mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_gold', options: ['travertine_gold', 'obsidian_crimson', 'weathered_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 2.6, min: 1.8, max: 3.6, step: 0.3 },
        hasFallenDrum: { type: 'boolean', group: 'structure', default: true },
        hasArenaBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Colosseum Travertine', values: { colorway: 'travertine_gold', accentColor: '', pillarHeight: 2.6, hasFallenDrum: true, hasArenaBrazier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Ruin Stump', values: { colorway: 'weathered_ivory', accentColor: '', pillarHeight: 1.8, hasFallenDrum: false, hasArenaBrazier: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Grand Column', values: { colorway: 'travertine_gold', accentColor: '', pillarHeight: 3.6, hasFallenDrum: true, hasArenaBrazier: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Torchlit Arena Night', values: { colorway: 'obsidian_crimson', accentColor: '#FF9E2C', pillarHeight: 2.9, hasFallenDrum: true, hasArenaBrazier: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fallen Ivory Relic', values: { colorway: 'weathered_ivory', accentColor: '#00E5FF', pillarHeight: 2.3, hasFallenDrum: true, hasArenaBrazier: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arena_gladiator_gate', 'arena_weapon_rack', 'greco_roman_brazier_stand', 'colosseum_broken_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeSubdividedSheet,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_gold', 'obsidian_crimson', 'weathered_ivory'], 'travertine_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 1.8, 3.6, 2.6);
    const hasFallenDrum = options.hasFallenDrum !== undefined ? Boolean(options.hasFallenDrum) : true;
    const hasArenaBrazier = options.hasArenaBrazier !== undefined ? Boolean(options.hasArenaBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, hasFallenDrum, hasArenaBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_gold: { stone: '#D8C7AE', plinth: '#A89882', sand: '#D7B98A', bronze: '#C99642', iron: '#3A4048', cloth: '#B8333E', moss: '#5C8A47', glow: '#FF9E2C' },
        obsidian_crimson: { stone: '#5A5F69', plinth: '#42464F', sand: '#9C8A74', bronze: '#B8833A', iron: '#2A2F36', cloth: '#9E2432', moss: '#476B46', glow: '#FF7828' },
        weathered_ivory: { stone: '#E4DFD3', plinth: '#B6B1A4', sand: '#CFC0A3', bronze: '#B09866', iron: '#454C54', cloth: '#2F649E', moss: '#56944A', glow: '#4CC9F0' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 2.55 * S,
        plinthH: 0.16 * S,
        plinthD: 2.30 * S,
        sandPadW: 2.38 * S,
        sandPadH: 0.05 * S,
        sandPadD: 2.12 * S,
        pillarX: -0.34 * S,
        pillarZ: -0.10 * S,
        pedestalW: 1.12 * S,
        pedestalH: 0.34 * S,
        pedestalCapW: 1.20 * S,
        pedestalCapH: 0.10 * S,
        atticH: 0.24 * S,
        rBase: 0.48 * S,
        rShaft: 0.39 * S,
        rShaftTop: 0.355 * S,
        shaftH: (pillarHeight - 0.78) * S,
        shaftBotY: (0.16 + 0.34 + 0.10 + 0.24 - 0.04) * S,
        shaftTopY: (0.16 + 0.34 + 0.10 + 0.24 - 0.04) * S + (pillarHeight - 0.78) * S,
        rFallenDrum: 0.34 * S,
        fallenDrumLen: 0.92 * S,
        fallenX: 0.62 * S,
        fallenZ: 0.36 * S,
        rBrazier: 0.19 * S,
        hasFallenDrum,
        hasArenaBrazier
    });

    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.87, metalness: 0.02, weathering: 'subtle'
    });
    const matPlinth = makeMat('mat_pillar_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matSand = makeMat('mat_pillar_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.92, metalness: 0.0, microKind: 'stone'
    });
    const matBronze = makeMat('mat_pillar_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_pillar_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCloth = makeMat('mat_pillar_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matMoss = makeMat('mat_pillar_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matEmber = makeMat('mat_pillar_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueMat = makeCanvasDecal('mat_arena_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plinth;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.strokeStyle = '#3B3026';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(38, 38, w - 76, h - 76);

        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.44);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(0, 0, w * 0.23, Math.PI * 0.18, Math.PI * 0.82);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(0, 0, w * 0.23, Math.PI * 1.18, Math.PI * 1.82);
        ctx2d.stroke();
        for (let i = 0; i < 10; i++) {
            const ang = (i / 10) * Math.PI * 2;
            const lx = Math.cos(ang) * w * 0.23;
            const ly = Math.sin(ang) * w * 0.23;
            ctx2d.fillStyle = pal.bronze;
            ctx2d.beginPath();
            ctx2d.ellipse(lx, ly, 16, 7, ang + 0.5, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.restore();

        ctx2d.fillStyle = '#2B241E';
        ctx2d.font = 'bold 84px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('XIV', w * 0.5, h * 0.46, w * 0.56);
        ctx2d.fillStyle = pal.bronze;
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.fillText('ARENA MAXIMA', w * 0.5, h * 0.79, w * 0.74);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_plinth) matByName.mat_pillar_plinth.color.set(p.plinth);
        if (matByName.mat_pillar_sand) matByName.mat_pillar_sand.color.set(p.sand);
        if (matByName.mat_pillar_bronze) matByName.mat_pillar_bronze.color.set(p.bronze);
        if (matByName.mat_pillar_iron) matByName.mat_pillar_iron.color.set(p.iron);
        if (matByName.mat_pillar_cloth) matByName.mat_pillar_cloth.color.set(p.cloth);
        if (matByName.mat_pillar_moss) matByName.mat_pillar_moss.color.set(p.moss);
        if (matByName.mat_pillar_ember) {
            matByName.mat_pillar_ember.color.set(g);
            setDayEmissive(matByName.mat_pillar_ember, g, 0.24);
            setNightEmissive(matByName.mat_pillar_ember, g, 1.65);
        }
    });

    // --- 1. Stepped Arena Plinth & Sand Floor ---
    const plinthBase = markNamedPart(makeMesh(
        'arena_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, roleProfile.smoothness || 2.4)),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const sandPad = makeMesh(
        'arena_sand_pad',
        makeRoundedBox(L.sandPadW, L.sandPadH, L.sandPadD, 0.03 * S, 2, 2.3),
        matSand
    );
    sandPad.position.set(0, L.plinthH + L.sandPadH * 0.5 - 0.012 * S, 0);
    animGroup.add(sandPad);

    const stoneSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.055 * S, 0.44 * S, 0.018 * S, 1, 2.5));
    for (const [idx, sx, sz, ry] of [
        [1, -0.78 * S, 0.68 * S, 0.06],
        [2, 0.14 * S, 0.72 * S, -0.05],
        [3, -0.82 * S, -0.68 * S, -0.04],
        [4, 0.68 * S, -0.64 * S, 0.08]
    ]) {
        const slab = makeMesh(`arena_flagstone_${idx}`, stoneSlabGeo, matPlinth);
        slab.position.set(sx, L.plinthH + 0.025 * S, sz);
        slab.rotation.y = ry;
        animGroup.add(slab);
    }
    stoneSlabGeo.dispose();

    // --- 2. Pedestal & Sculpted Attic Base ---
    const pedBaseY = L.plinthH + 0.015 * S;
    const pedLower = markNamedPart(makeMesh(
        'pillar_pedestal_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW + 0.12 * S, 0.10 * S, L.pedestalW + 0.12 * S, 0.03 * S, 2, 2.45)),
        matPlinth
    ));
    pedLower.position.set(L.pillarX, pedBaseY + 0.05 * S, L.pillarZ);
    animGroup.add(pedLower);

    const pedBody = markNamedPart(makeMesh(
        'pillar_pedestal_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalW, 0.035 * S, 2, 2.45, 0.95)),
        matStone
    ));
    pedBody.position.set(L.pillarX, pedBaseY + 0.08 * S + L.pedestalH * 0.5, L.pillarZ);
    animGroup.add(pedBody);

    const pedCap = makeMesh(
        'pillar_pedestal_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalCapW, L.pedestalCapH, L.pedestalCapW, 0.028 * S, 2, 2.45)),
        matPlinth
    );
    pedCap.position.set(L.pillarX, pedBaseY + 0.08 * S + L.pedestalH + L.pedestalCapH * 0.5 - 0.015 * S, L.pillarZ);
    animGroup.add(pedCap);

    // Pedestal front bronze-framed Arena Plaque
    const plaqueFrame = markNamedPart(makeMesh(
        'pillar_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.26 * S, 0.045 * S, 0.012 * S, 1, 2.5)),
        matBronze
    ));
    plaqueFrame.position.set(L.pillarX, pedBaseY + 0.08 * S + L.pedestalH * 0.5, L.pillarZ + L.pedestalW * 0.5 + 0.014 * S);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('pillar_arena_crest', plaqueFrame, plaqueMat, [0.48 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Attic Torus-Scotia-Torus Column Base (watertight lathe)
    const atticY = pedBaseY + 0.08 * S + L.pedestalH + L.pedestalCapH - 0.025 * S;
    const atticProfile = [
        [0, 0],
        [L.rBase * 1.08, 0],
        [L.rBase * 1.10, L.atticH * 0.18],
        [L.rBase * 1.03, L.atticH * 0.34],
        [L.rBase * 0.89, L.atticH * 0.52],
        [L.rBase * 0.99, L.atticH * 0.72],
        [L.rBase * 0.94, L.atticH * 0.88],
        [L.rShaft * 1.02, L.atticH],
        [0, L.atticH]
    ];
    const atticBase = markNamedPart(makeMesh(
        'pillar_attic_base',
        makeLatheProfile(atticProfile, lodSeg(24, 16)),
        matStone
    ));
    atticBase.position.set(L.pillarX, atticY, L.pillarZ);
    animGroup.add(atticBase);

    // --- 3. Standing Fluted Column Shaft (Stacked Drums + Flutes) ---
    const shaftY0 = atticY + L.atticH - 0.02 * S;
    const drum1H = L.shaftH * 0.44;
    const drum2H = L.shaftH * 0.38;
    const drum3H = L.shaftH * 0.22;

    const rD1Bot = L.rShaft;
    const rD1Top = L.rShaft * 0.965;
    const drum1Geo = makeLatheProfile([
        [0, 0],
        [rD1Bot * 0.98, 0],
        [rD1Bot, 0.02 * S],
        [rD1Top, drum1H - 0.02 * S],
        [rD1Top * 0.97, drum1H],
        [0, drum1H]
    ], lodSeg(22, 14));
    const drum1 = markNamedPart(makeMesh('pillar_drum_lower', drum1Geo, matStone));
    drum1.position.set(L.pillarX, shaftY0, L.pillarZ);
    animGroup.add(drum1);

    const rD2Top = L.rShaftTop;
    const drum2Geo = makeLatheProfile([
        [0, 0],
        [rD1Top * 0.97, 0],
        [rD1Top * 0.995, 0.02 * S],
        [rD2Top, drum2H - 0.02 * S],
        [rD2Top * 0.96, drum2H],
        [0, drum2H]
    ], lodSeg(22, 14));
    const drum2 = markNamedPart(makeMesh('pillar_drum_mid', drum2Geo, matStone));
    drum2.position.set(L.pillarX + 0.012 * S, shaftY0 + drum1H - 0.018 * S, L.pillarZ - 0.008 * S);
    drum2.rotation.set(0.012, 0.06, -0.015);
    animGroup.add(drum2);

    // 12 Carved Fluted Ribs around the shaft with staggered diagonal break heights
    const fluteCount = 12;
    const fluteBaseY = shaftY0 + 0.04 * S;
    for (let i = 0; i < fluteCount; i++) {
        const ang = (i / fluteCount) * Math.PI * 2;
        const dirX = Math.cos(ang);
        const dirZ = Math.sin(ang);
        // Diagonal shear plane: higher on back-left (-X, -Z), lower on front-right (+X, +Z)
        const shearBias = (-dirX * 0.55 - dirZ * 0.45) * 0.24 * S;
        const fH = Math.max(0.45 * S, L.shaftH * 0.88 + shearBias + (rand() - 0.5) * 0.08 * S);
        const fGeo = makeRoundedBox(0.068 * S, fH, 0.072 * S, 0.02 * S, 1, 2.35, 0.92);
        const flute = makeMesh(`pillar_flute_${i + 1}`, fGeo, matStone);
        const rPlace = L.rShaft * 0.935;
        flute.position.set(L.pillarX + dirX * rPlace, fluteBaseY + fH * 0.5, L.pillarZ + dirZ * rPlace);
        flute.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(flute);
    }

    // --- 4. Jagged Diagonal Fracture Crown ---
    const crownBaseY = shaftY0 + drum1H + drum2H - 0.045 * S;
    const fractureCore = markNamedPart(makeMesh(
        'pillar_fracture_core',
        bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rShaftTop * 0.92, {
            wSeg: 10, hSeg: 8, amp: 0.22, freq: 2.8, scaleX: 1.0, scaleY: 0.58, scaleZ: 0.98, seed: 17
        }))),
        matStone
    ));
    fractureCore.position.set(L.pillarX - 0.04 * S, crownBaseY + 0.06 * S, L.pillarZ - 0.03 * S);
    fractureCore.rotation.set(0.24, 0.35, -0.32);
    animGroup.add(fractureCore);

    const shardSpecs = [
        { dx: -0.15, dz: -0.13, w: 0.28, h: drum3H * 1.18, d: 0.26, rx: 0.14, ry: 0.32, rz: -0.12 },
        { dx: -0.18, dz: 0.10, w: 0.24, h: drum3H * 0.86, d: 0.24, rx: -0.16, ry: -0.40, rz: -0.18 },
        { dx: 0.08, dz: -0.16, w: 0.26, h: drum3H * 0.94, d: 0.22, rx: 0.18, ry: 0.55, rz: 0.10 },
        { dx: 0.12, dz: 0.10, w: 0.20, h: drum3H * 0.42, d: 0.20, rx: -0.22, ry: 0.18, rz: 0.24 }
    ];
    for (let i = 0; i < shardSpecs.length; i++) {
        const sp = shardSpecs[i];
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(sp.w * S, sp.h, sp.d * S, 0.035 * S, 1, 2.2, 0.62)));
        const shard = makeMesh(`pillar_fracture_shard_${i + 1}`, shardGeo, matStone);
        shard.position.set(L.pillarX + sp.dx * S, crownBaseY + sp.h * 0.36, L.pillarZ + sp.dz * S);
        shard.rotation.set(sp.rx, sp.ry, sp.rz);
        animGroup.add(shard);
    }

    // --- 5. Forged Bronze Reinforcement Bands & Chunky Rivets ---
    const bandHeights = [shaftY0 + drum1H - 0.04 * S, shaftY0 + drum1H * 0.36];
    const rivetGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.65 });
    for (let bi = 0; bi < bandHeights.length; bi++) {
        const by = bandHeights[bi];
        const rBand = (bi === 0 ? rD1Top : rD1Bot) + 0.036 * S;
        const pts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            pts.push([Math.cos(a) * rBand, 0, Math.sin(a) * rBand]);
        }
        const bandGeo = makeTaperedTube(pts, 0.034 * S, 24, 8, { closed: true, profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0] });
        const band = markNamedPart(makeMesh(`pillar_bronze_band_${bi + 1}`, bandGeo, matBronze));
        band.position.set(L.pillarX, by, L.pillarZ);
        if (bi === 0) band.rotation.z = -0.045;
        animGroup.add(band);

        for (let ri = 0; ri < 6; ri++) {
            const ra = (ri / 6) * Math.PI * 2 + 0.25;
            const riv = makeMesh(`pillar_band_${bi + 1}_rivet_${ri + 1}`, rivetGeo, matIron);
            riv.position.set(L.pillarX + Math.cos(ra) * (rBand + 0.022 * S), by, L.pillarZ + Math.sin(ra) * (rBand + 0.022 * S));
            riv.rotation.y = -ra + Math.PI * 0.5;
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // --- 6. Optional Fallen Fluted Drum, Cracked Capital & Rubble ---
    let fallenDrumMesh = null;
    if (L.hasFallenDrum) {
        const fDrumY = L.plinthH + L.sandPadH * 0.5 + L.rFallenDrum * 0.88;
        const fDrumGeo = makeLatheProfile([
            [0, -L.fallenDrumLen * 0.5],
            [L.rFallenDrum * 0.95, -L.fallenDrumLen * 0.5],
            [L.rFallenDrum, -L.fallenDrumLen * 0.45],
            [L.rFallenDrum * 0.97, L.fallenDrumLen * 0.44],
            [L.rFallenDrum * 0.88, L.fallenDrumLen * 0.5],
            [0, L.fallenDrumLen * 0.5]
        ], lodSeg(18, 12));
        fallenDrumMesh = markNamedPart(makeMesh('pillar_fallen_drum', fDrumGeo, matStone));
        fallenDrumMesh.position.set(L.fallenX, fDrumY, L.fallenZ);
        fallenDrumMesh.rotation.set(0.08, 0.52, Math.PI * 0.5);
        animGroup.add(fallenDrumMesh);

        // Chiseled fracture end-cap on the fallen drum
        const fCap = makeMesh(
            'pillar_fallen_fracture',
            bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rFallenDrum * 0.82, {
                wSeg: 8, hSeg: 6, amp: 0.24, freq: 2.6, scaleX: 0.92, scaleY: 0.52, scaleZ: 0.95, seed: 31
            }))),
            matStone
        );
        fCap.position.set(L.fallenX - Math.cos(0.52) * L.fallenDrumLen * 0.46, fDrumY + 0.02 * S, L.fallenZ + Math.sin(0.52) * L.fallenDrumLen * 0.46);
        fCap.rotation.set(0.3, 0.52, Math.PI * 0.5);
        animGroup.add(fCap);

        // Broken Doric Abacus / Capital chunk resting on back-right quadrant
        const capBlock = markNamedPart(makeMesh(
            'pillar_broken_capital',
            bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.68 * S, 0.24 * S, 0.62 * S, 0.03 * S, 2, 2.4, 0.84))),
            matStone
        ));
        capBlock.position.set(0.64 * S, L.plinthH + 0.14 * S, -0.58 * S);
        capBlock.rotation.set(0.14, -0.38, -0.18);
        animGroup.add(capBlock);

        // Scattered chiseled marble rubble chunks (clamped strictly inside plinth)
        const rubbleSpecs = [
            [0.14, 0.68, 0.16, 0.12, 0.14, 11],
            [0.88, -0.06, 0.14, 0.10, 0.12, 23],
            [-0.86, 0.44, 0.13, 0.09, 0.13, 37],
            [0.24, -0.78, 0.15, 0.11, 0.13, 49]
        ];
        for (let ri = 0; ri < rubbleSpecs.length; ri++) {
            const [rx, rz, rRad, rSy, rSz, rSeed] = rubbleSpecs[ri];
            const rock = makeMesh(
                `arena_rubble_${ri + 1}`,
                bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRad * S, {
                    wSeg: 7, hSeg: 6, amp: 0.24, freq: 2.5, scaleX: 1.15, scaleY: rSy / rRad, scaleZ: rSz / rRad, seed: rSeed
                }))),
                ri % 2 === 0 ? matStone : matPlinth
            );
            rock.position.set(rx * S, L.plinthH + rSy * 0.55 * S, rz * S);
            rock.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.3);
            animGroup.add(rock);
        }
    }

    // --- 7. Optional Wall-Mounted Arena Iron Brazier & Torn Cloth Pennant ---
    if (L.hasArenaBrazier) {
        const brY = Math.min(L.shaftTopY - 0.34 * S, shaftY0 + drum1H + 0.32 * S);
        const brX = L.pillarX + L.rShaft + 0.28 * S;
        const brZ = L.pillarZ + 0.16 * S;

        // Twin forged iron struts anchoring brazier to column shaft
        makeStrutBetween('brazier_arm_upper', [L.pillarX + L.rShaft * 0.82, brY + 0.02 * S, L.pillarZ + 0.08 * S], [brX, brY + 0.02 * S, brZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('brazier_arm_brace', [L.pillarX + L.rShaft * 0.82, brY - 0.32 * S, L.pillarZ + 0.08 * S], [brX - 0.04 * S, brY - 0.06 * S, brZ - 0.02 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.04 * S });

        const bowlGeo = makeLatheProfile([
            [0, -0.06 * S],
            [L.rBrazier * 0.45, -0.05 * S],
            [L.rBrazier * 0.85, 0.03 * S],
            [L.rBrazier * 1.05, 0.14 * S],
            [L.rBrazier * 0.92, 0.15 * S],
            [L.rBrazier * 0.72, 0.04 * S],
            [0, 0.02 * S]
        ], lodSeg(16, 12));
        const brazierBowl = markNamedPart(makeMesh('arena_brazier_bowl', bowlGeo, matIron));
        brazierBowl.position.set(brX, brY, brZ);
        animGroup.add(brazierBowl);

        // Glowing ember coals inside brazier (localized <= 10% accent)
        const emberMound = markNamedPart(makeMesh(
            'arena_brazier_embers',
            makeFaceted(makeSmoothBlob(L.rBrazier * 0.68, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.0, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.0, seed: 73 })),
            matEmber,
            false
        ));
        emberMound.position.set(brX, brY + 0.09 * S, brZ);
        animGroup.add(emberMound);

        // Torn Arena Banner Pennant hanging from an iron ring on the -X side
        const penY = shaftY0 + drum1H + 0.18 * S;
        const penX = L.pillarX - L.rShaft - 0.06 * S;
        const penBar = makeMesh('arena_banner_rod', makeRoundedBox(0.14 * S, 0.032 * S, 0.46 * S, 0.01 * S, 1, 2.5), matBronze);
        penBar.position.set(penX, penY, L.pillarZ);
        animGroup.add(penBar);
        makeStrutBetween('arena_banner_pin', [L.pillarX - L.rShaft * 0.75, penY, L.pillarZ], [penX, penY, L.pillarZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const pennantGeo = makeSubdividedSheet(0.38 * S, 0.68 * S, 0.016 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.55, curveZ: 0.05 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        });
        const pennant = markNamedPart(makeMesh('arena_torn_pennant', pennantGeo, matCloth));
        pennant.receiveShadow = false;
        pennant.position.set(penX - 0.03 * S, penY - 0.01 * S, L.pillarZ);
        pennant.rotation.y = -Math.PI * 0.5;
        animGroup.add(pennant);
    }

    // --- 8. Stylized Vinyl Moss & Tuft Accents ---
    const mossGeo = makeSmoothBlob(0.16 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.58, scaleZ: 1.15, seed: 5 });
    for (const [mi, mx, my, mz, mSc] of [
        [1, L.pillarX - L.pedestalW * 0.46, pedBaseY + 0.08 * S, L.pillarZ + L.pedestalW * 0.44, 1.05],
        [2, L.pillarX + L.pedestalW * 0.42, pedBaseY + 0.08 * S, L.pillarZ - L.pedestalW * 0.46, 0.90],
        [3, -0.96 * S, L.plinthH + 0.05 * S, -0.32 * S, 0.82]
    ]) {
        const moss = makeMesh(`arena_moss_tuft_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.scale.setScalar(mSc);
        moss.rotation.y = mi * 1.1;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // --- 9. Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.pillarX, L.shaftTopY + 0.06 * S, L.pillarZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.pillarX, shaftY0 + L.shaftH * 0.52, L.pillarZ + L.rShaft + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pillar_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pillar_shaft',
        type: 'box',
        parentNode: animGroup,
        center: [L.pillarX, pedBaseY + (L.shaftTopY - pedBaseY) * 0.5, L.pillarZ],
        halfExtents: [L.pedestalW * 0.5, (L.shaftTopY - pedBaseY) * 0.5, L.pedestalW * 0.5],
        layer: 'architecture'
    });
    if (fallenDrumMesh) {
        addAutoCollider(fallenDrumMesh, { name: 'col_fallen_drum', type: 'box', parentNode: animGroup, layer: 'architecture' });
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