// Asset: burrito | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi loaded street burrito with open stuffed cross-section, crinkled foil wrap, taqueria seal decal, and optional wood serving platter with salsa ramekin, lime wedge, and chips.
// Rig: handheld_showcase (bottom-center / auto-bottom) | Socket: pickup_center

export const meta = {
    id: 'burrito',
    name: 'Loaded Street Burrito',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['burrito', 'mexican', 'food', 'wrap', 'street_food', 'pickup', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        fillingStyle: { type: 'select', group: 'style', default: 'carne_asada', options: ['carne_asada', 'pollo_verde', 'veggie_fiesta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        burritoLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasFoilWrap: { type: 'boolean', group: 'structure', default: true },
        hasGarnishTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Carne Asada Platter',
            values: { fillingStyle: 'carne_asada', accentColor: '', burritoLength: 1.0, hasFoilWrap: true, hasGarnishTray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Grab-and-Go Wrap',
            values: { fillingStyle: 'pollo_verde', accentColor: '', burritoLength: 0.80, hasFoilWrap: true, hasGarnishTray: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Super Fiesta Platter',
            values: { fillingStyle: 'carne_asada', accentColor: '', burritoLength: 1.25, hasFoilWrap: true, hasGarnishTray: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Market Spicy',
            values: { fillingStyle: 'carne_asada', accentColor: '#FF5E2B', burritoLength: 1.05, hasFoilWrap: true, hasGarnishTray: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unwrapped Veggie Fiesta',
            values: { fillingStyle: 'veggie_fiesta', accentColor: '#67C23A', burritoLength: 1.0, hasFoilWrap: false, hasGarnishTray: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['crunchy_beef_taco', 'loaded_nachos_tray', 'fresh_guacamole_bowl', 'iced_horchata_cup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile, lodSeg,
        makeGroup, makeMat, makeMesh, makeLoftSurface, makeLatheProfile, makeRoundedBox,
        makeSmoothBlob, makeBeveledExtrude, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const fillingStyle = pick(options.fillingStyle, ['carne_asada', 'pollo_verde', 'veggie_fiesta'], 'carne_asada');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const burritoLength = clamp(options.burritoLength, 0.80, 1.25, 1.0);
    const hasFoilWrap = options.hasFoilWrap !== undefined ? Boolean(options.hasFoilWrap) : true;
    const hasGarnishTray = options.hasGarnishTray !== undefined ? Boolean(options.hasGarnishTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ fillingStyle, accentColor, burritoLength, hasFoilWrap, hasGarnishTray, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        carne_asada: { tortilla: '#E8C899', protein: '#6D3822', salsa: '#D93829', cheese: '#F6B638', rice: '#F6E6C2', ramekin: '#C65336' },
        pollo_verde: { tortilla: '#ECD3A6', protein: '#C88D4B', salsa: '#68B030', cheese: '#FCE08B', rice: '#F5EFE0', ramekin: '#3B7D6A' },
        veggie_fiesta: { tortilla: '#DFB782', protein: '#9E3E2E', salsa: '#E84F2C', cheese: '#F7C143', rice: '#F3D27A', ramekin: '#D47B2C' }
    };
    const pal = PALETTES[fillingStyle] || PALETTES.carne_asada;
    const salsaHex = resolveHex(accentColor, pal.salsa);

    const burritoL = 0.34 * S * burritoLength;
    const boardW = Math.max(0.46 * S, burritoL + 0.14 * S);
    const boardH = hasGarnishTray ? 0.026 * S : 0;
    const rBurritoY = 0.056 * S;
    const rBurritoZ = 0.066 * S;

    const L = strictLayout({
        S,
        burritoL,
        halfL: burritoL * 0.5,
        rBurritoY,
        rBurritoZ,
        boardW,
        boardD: 0.34 * S,
        boardH,
        burritoX: hasGarnishTray ? -0.020 * S : 0,
        burritoZ: hasGarnishTray ? -0.048 * S : 0,
        burritoY: boardH + rBurritoY * 0.86 - (hasGarnishTray ? 0.004 * S : 0),
        burritoYaw: hasGarnishTray ? -0.14 : -0.10,
        rRamekin: 0.044 * S,
        ramekinH: 0.046 * S,
        ramekinX: -0.128 * S,
        ramekinZ: 0.095 * S,
        limeX: 0.015 * S,
        limeZ: 0.104 * S,
        rLime: 0.030 * S,
        chip1X: 0.118 * S,
        chip1Z: 0.098 * S,
        chip2X: 0.162 * S,
        chip2Z: 0.078 * S,
        centerY: boardH + rBurritoY
    });

    const matTortilla = makeMat('mat_burrito_tortilla', 'organic_skin', {
        color: pal.tortilla, roughness: 0.78, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.22,
        weathering: roleProfile.weatheringPreset
    });
    const matGrillChar = makeMat('mat_burrito_grill_char', 'secondary_trim', {
        color: '#6B4021', roughness: 0.86, metalness: 0.0, aoMode: 'warm'
    });
    const matFoil = makeMat('mat_burrito_foil', 'metal_hardware', {
        color: '#CDD6DF', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'cloth_fold', normalScale: 0.45
    });
    const matProtein = makeMat('mat_burrito_protein', 'organic_skin', {
        color: pal.protein, roughness: 0.36, metalness: 0.03, aoMode: 'warm'
    });
    const matCheese = makeMat('mat_burrito_cheese', 'organic_skin', {
        color: pal.cheese, roughness: 0.16, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.18, aoMode: 'warm'
    });
    const matGuac = makeMat('mat_burrito_guac', 'organic_skin', {
        color: '#73B842', roughness: 0.32, metalness: 0.02, aoMode: 'warm'
    });
    const matRice = makeMat('mat_burrito_rice', 'primary_surface', {
        color: pal.rice, roughness: 0.64, metalness: 0.0, aoMode: 'warm'
    });
    const matBeans = makeMat('mat_burrito_beans', 'secondary_trim', {
        color: '#2E2323', roughness: 0.24, metalness: 0.04
    });
    const matLettuce = makeMat('mat_burrito_lettuce', 'cloth_accent', {
        color: '#4CA844', roughness: 0.46, metalness: 0.0, aoMode: 'warm'
    });
    const matSalsa = makeMat('mat_burrito_salsa', 'emissive_core', {
        color: salsaHex, roughness: 0.12, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.12,
        emissive: salsaHex, emissiveIntensity: nightMode ? 0.72 : 0.0,
        dayEmissive: salsaHex, dayEmissiveIntensity: 0.0,
        nightEmissive: salsaHex, nightEmissiveIntensity: 0.72,
        nightUseAccent: true
    });
    const matBoard = makeMat('mat_serving_board', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.70, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_board_grommet', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRamekin = makeMat('mat_salsa_ramekin', 'stone_mineral', {
        color: pal.ramekin, roughness: 0.22, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.20
    });
    const matLimeRind = makeMat('mat_lime_rind', 'organic_skin', {
        color: '#3B9E35', roughness: 0.34, metalness: 0.02
    });
    const matLimePulp = makeMat('mat_lime_pulp', 'organic_skin', {
        color: '#C4EC5E', roughness: 0.16, metalness: 0.03
    });
    const matChip = makeMat('mat_tortilla_chip', 'primary_surface', {
        color: '#E5B454', roughness: 0.74, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.28
    });

    const matSticker = makeCanvasDecal('mat_taqueria_sticker', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF5E1';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D93829';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E89B2D';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.12, w * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#C93224';
        ctx.font = `bold ${Math.round(h * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EL SOL', cx, cy + h * 0.11, w * 0.70);
        ctx.fillStyle = '#2E6F40';
        ctx.font = `bold ${Math.round(h * 0.085)}px sans-serif`;
        ctx.fillText('HOT & FRESH', cx, cy + h * 0.27, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.62, metalness: 0.0, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.fillingStyle] || PALETTES.carne_asada;
        const sHex = rHex(applied.accentColor, p.salsa);
        if (matByName.mat_burrito_tortilla) matByName.mat_burrito_tortilla.color.set(p.tortilla);
        if (matByName.mat_burrito_protein) matByName.mat_burrito_protein.color.set(p.protein);
        if (matByName.mat_burrito_cheese) matByName.mat_burrito_cheese.color.set(p.cheese);
        if (matByName.mat_burrito_rice) matByName.mat_burrito_rice.color.set(p.rice);
        if (matByName.mat_salsa_ramekin) matByName.mat_salsa_ramekin.color.set(p.ramekin);
        if (matByName.mat_burrito_salsa) {
            matByName.mat_burrito_salsa.color.set(sHex);
            setDayEmissive(matByName.mat_burrito_salsa, sHex, 0.0);
            setNightEmissive(matByName.mat_burrito_salsa, sHex, 0.72);
        }
    });

    const makeWrapProfile = (ptsCount, crinkleAmp) => {
        const pts = [];
        for (let i = 0; i < ptsCount; i++) {
            const a = (i / ptsCount) * Math.PI * 2;
            const c = crinkleAmp ? 1 + crinkleAmp * Math.sin(a * 5 + 0.6) * Math.cos(a * 3) : 1;
            let u = Math.sin(a) * c;
            const v = Math.cos(a) * c;
            if (u < 0) u *= 0.84;
            pts.push([u, v]);
        }
        return pts;
    };

    const tortillaProfile = makeWrapProfile(lodSeg(18, 12), 0);
    const foilProfile = makeWrapProfile(lodSeg(18, 12), 0.045);

    const burritoGroup = makeGroup('burrito_assembly');
    burritoGroup.position.set(L.burritoX, L.burritoY, L.burritoZ);
    burritoGroup.rotation.y = L.burritoYaw;
    animGroup.add(burritoGroup);

    const bodyPath = [
        [-L.halfL, 0, 0],
        [-L.halfL * 0.72, 0, 0],
        [0, 0, 0],
        [L.halfL * 0.72, 0, 0],
        [L.halfL, 0, 0]
    ];
    const bodyStations = [
        { t: 0.00, profile: tortillaProfile, scaleX: L.rBurritoY * 0.24, scaleY: L.rBurritoZ * 0.26 },
        { t: 0.14, profile: tortillaProfile, scaleX: L.rBurritoY * 0.94, scaleY: L.rBurritoZ * 0.95 },
        { t: 0.50, profile: tortillaProfile, scaleX: L.rBurritoY * 1.04, scaleY: L.rBurritoZ * 1.04 },
        { t: 0.86, profile: tortillaProfile, scaleX: L.rBurritoY * 0.99, scaleY: L.rBurritoZ * 1.00 },
        { t: 1.00, profile: tortillaProfile, scaleX: L.rBurritoY * 1.02, scaleY: L.rBurritoZ * 1.03 }
    ];
    const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
        tubularSeg: lodSeg(20, 12),
        radialSeg: lodSeg(18, 12),
        normalHint: [0, 1, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    burritoGroup.add(markNamedPart(makeMesh('burrito_tortilla_body', bodyGeo, matTortilla)));
    bodyGeo.dispose();

    const rearTuckGeo = makeSmoothBlob(L.rBurritoY * 0.56, { scaleX: 0.65, scaleY: 0.95, scaleZ: 1.10, amp: 0.08, seed: 11 });
    const rearTuck = makeMesh('burrito_rear_fold_cap', rearTuckGeo, matTortilla);
    rearTuck.position.set(-L.halfL + 0.008 * S, 0.002 * S, 0);
    burritoGroup.add(rearTuck);
    rearTuckGeo.dispose();

    const seamPts = [];
    for (let i = 0; i <= 6; i++) {
        const f = i / 6;
        const sx = -L.halfL * 0.68 + f * (L.burritoL * 0.80);
        const sy = L.rBurritoY * (0.58 + 0.06 * Math.sin(f * Math.PI));
        const sz = -L.rBurritoZ * (0.82 + 0.04 * Math.sin(f * Math.PI));
        seamPts.push([sx, sy, sz]);
    }
    const seamGeo = makeTaperedTube(seamPts, [0.004 * S, 0.007 * S, 0.006 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    burritoGroup.add(makeMesh('burrito_tortilla_seam', seamGeo, matTortilla));
    seamGeo.dispose();

    const rimPts = [];
    const rimSegs = lodSeg(18, 12);
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        const ry = Math.sin(a) * L.rBurritoY * (Math.sin(a) < 0 ? 0.83 : 0.98);
        const rz = Math.cos(a) * L.rBurritoZ * 0.99;
        rimPts.push([L.halfL + 0.002 * S, ry, rz]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.0075 * S, rimSegs, 7, { closed: true, normalHint: [1, 0, 0] });
    burritoGroup.add(markNamedPart(makeMesh('burrito_tortilla_rim', rimGeo, matTortilla)));
    rimGeo.dispose();

    const grillXs = hasFoilWrap
        ? [L.halfL * 0.24, L.halfL * 0.48, L.halfL * 0.72]
        : [-L.halfL * 0.42, -L.halfL * 0.05, L.halfL * 0.32, L.halfL * 0.68];
    for (let gi = 0; gi < grillXs.length; gi++) {
        const gx0 = grillXs[gi];
        const gPts = [];
        for (let k = 0; k <= 6; k++) {
            const ang = -0.35 + (k / 6) * (Math.PI + 0.70);
            const gX = gx0 + (k - 3) * 0.0045 * S;
            const gY = Math.sin(ang) * L.rBurritoY * 1.025;
            const gZ = Math.cos(ang) * L.rBurritoZ * 1.025;
            if (gY > -L.rBurritoY * 0.15) gPts.push([gX, gY, gZ]);
        }
        const gGeo = makeTaperedTube(gPts, [0.0028 * S, 0.0042 * S, 0.0028 * S], 10, 5, { profile: 'strap', normalHint: [1, 0, 0] });
        burritoGroup.add(makeMesh(`burrito_grill_mark_${gi + 1}`, gGeo, matGrillChar));
        gGeo.dispose();
    }

    const fillBedGeo = makeSmoothBlob(L.rBurritoY * 0.88, { scaleX: 0.45, scaleY: 0.94, scaleZ: 1.08, amp: 0.09, seed: 21 });
    const fillBed = makeMesh('burrito_filling_bed', fillBedGeo, matBeans);
    fillBed.position.set(L.halfL - 0.002 * S, -0.002 * S, 0);
    burritoGroup.add(markNamedPart(fillBed));
    fillBedGeo.dispose();

    const riceSpecs = [
        [L.halfL + 0.012 * S, -0.018 * S, 0.022 * S, 0.024 * S, 31],
        [L.halfL + 0.014 * S, -0.022 * S, -0.016 * S, 0.022 * S, 32]
    ];
    for (let i = 0; i < riceSpecs.length; i++) {
        const [rx, ry, rz, rad, sd] = riceSpecs[i];
        const rGeo = makeSmoothBlob(rad, { scaleX: 0.72, scaleY: 0.86, scaleZ: 1.05, amp: 0.16, freq: 4.2, seed: sd });
        const rMesh = makeMesh(`burrito_rice_mound_${i + 1}`, rGeo, matRice);
        rMesh.position.set(rx, ry, rz);
        rMesh.rotation.set((rand() - 0.5) * 0.25, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.25);
        burritoGroup.add(rMesh);
        rGeo.dispose();
    }

    const proteinSpecs = [
        [L.halfL + 0.018 * S, 0.002 * S, -0.022 * S, 0.022 * S, 0.018 * S, 0.020 * S],
        [L.halfL + 0.020 * S, -0.005 * S, 0.006 * S, 0.024 * S, 0.019 * S, 0.022 * S],
        [L.halfL + 0.015 * S, 0.018 * S, -0.006 * S, 0.020 * S, 0.016 * S, 0.019 * S],
        [L.halfL + 0.016 * S, -0.016 * S, -0.030 * S, 0.019 * S, 0.015 * S, 0.018 * S]
    ];
    for (let i = 0; i < proteinSpecs.length; i++) {
        const [px, py, pz, pw, ph, pd] = proteinSpecs[i];
        const pGeo = makeRoundedBox(pw, ph, pd, 0.005 * S, 2, 2.2);
        const pMesh = makeMesh(`burrito_protein_chunk_${i + 1}`, pGeo, matProtein);
        pMesh.position.set(px, py, pz);
        pMesh.rotation.set((rand() - 0.5) * 0.45, (rand() - 0.5) * 0.45, (rand() - 0.5) * 0.45);
        burritoGroup.add(pMesh);
        pGeo.dispose();
    }

    const guacGeo = makeSmoothBlob(0.023 * S, { scaleX: 0.78, scaleY: 0.85, scaleZ: 1.12, amp: 0.14, freq: 3.4, seed: 44 });
    const guacMesh = makeMesh('burrito_guac_dollop', guacGeo, matGuac);
    guacMesh.position.set(L.halfL + 0.020 * S, 0.014 * S, 0.024 * S);
    burritoGroup.add(markNamedPart(guacMesh));
    guacGeo.dispose();

    const cheesePaths = [
        [
            [L.halfL + 0.016 * S, 0.028 * S, -0.012 * S],
            [L.halfL + 0.026 * S, 0.010 * S, 0.004 * S],
            [L.halfL + 0.024 * S, -0.014 * S, 0.016 * S]
        ],
        [
            [L.halfL + 0.014 * S, 0.022 * S, 0.014 * S],
            [L.halfL + 0.022 * S, 0.004 * S, 0.030 * S],
            [L.halfL + 0.016 * S, -0.012 * S, 0.036 * S]
        ]
    ];
    for (let i = 0; i < cheesePaths.length; i++) {
        const cGeo = makeTaperedTube(cheesePaths[i], [0.005 * S, 0.0075 * S, 0.004 * S], 10, 6, { profile: 'ribbon', aspect: 1.6, normalHint: [1, 0, 0] });
        burritoGroup.add(makeMesh(`burrito_cheese_melt_${i + 1}`, cGeo, matCheese));
        cGeo.dispose();
    }

    const lettuceSpecs = [
        [L.halfL + 0.014 * S, 0.036 * S, -0.024 * S, 0.036 * S, 0.026 * S, [0.3, 1.35, -0.45]],
        [L.halfL + 0.015 * S, 0.040 * S, 0.006 * S, 0.038 * S, 0.028 * S, [0.1, 1.55, -0.30]],
        [L.halfL + 0.013 * S, 0.030 * S, 0.034 * S, 0.034 * S, 0.024 * S, [-0.25, 1.75, -0.40]]
    ];
    for (let i = 0; i < lettuceSpecs.length; i++) {
        const [lx, ly, lz, lw, lh, lrot] = lettuceSpecs[i];
        const lGeo = makeCurvedPatch(lw, lh, 0.003 * S, 0.35, 0.25, { segX: 5, segY: 4, oval: 0.75 });
        const lMesh = makeMesh(`burrito_lettuce_leaf_${i + 1}`, lGeo, matLettuce);
        lMesh.position.set(lx, ly, lz);
        lMesh.rotation.set(lrot[0], lrot[1], lrot[2]);
        burritoGroup.add(lMesh);
        lGeo.dispose();
    }

    const beanGeo = makeSmoothBlob(0.0072 * S, { scaleX: 0.85, scaleY: 0.72, scaleZ: 1.25, amp: 0.05, seed: 51 });
    for (const [bi, bx, by, bz] of [
        [1, 0.018, -0.028, 0.002],
        [2, 0.016, -0.024, 0.032],
        [3, 0.017, -0.010, -0.034],
        [4, 0.019, -0.032, -0.014]
    ]) {
        const bMesh = makeMesh(`burrito_black_bean_${bi}`, beanGeo, matBeans);
        bMesh.position.set(L.halfL + bx * S, by * S, bz * S);
        bMesh.rotation.set(rand() * 2, rand() * 2, rand() * 2);
        burritoGroup.add(bMesh);
    }
    beanGeo.dispose();

    const tomGeo = makeRoundedBox(0.011 * S, 0.011 * S, 0.011 * S, 0.003 * S, 1, 2.2);
    for (const [ti, tx, ty, tz] of [
        [1, 0.024, 0.020, 0.010],
        [2, 0.022, -0.006, 0.034],
        [3, 0.021, 0.008, -0.028]
    ]) {
        const tMesh = makeMesh(`burrito_tomato_dice_${ti}`, tomGeo, matSalsa);
        tMesh.position.set(L.halfL + tx * S, ty * S, tz * S);
        tMesh.rotation.set(rand() * 1.4, rand() * 1.4, rand() * 1.4);
        burritoGroup.add(tMesh);
    }
    tomGeo.dispose();

    if (hasFoilWrap) {
        const foilEndX = L.halfL * 0.08;
        const foilPath = [
            [-L.halfL - 0.008 * S, 0, 0],
            [-L.halfL * 0.70, 0, 0],
            [-L.halfL * 0.25, 0, 0],
            [foilEndX, 0, 0]
        ];
        const foilStations = [
            { t: 0.00, profile: foilProfile, scaleX: L.rBurritoY * 0.34, scaleY: L.rBurritoZ * 0.36 },
            { t: 0.22, profile: foilProfile, scaleX: L.rBurritoY * 1.06 + 0.005 * S, scaleY: L.rBurritoZ * 1.06 + 0.005 * S },
            { t: 0.65, profile: foilProfile, scaleX: L.rBurritoY * 1.11 + 0.005 * S, scaleY: L.rBurritoZ * 1.11 + 0.005 * S },
            { t: 1.00, profile: foilProfile, scaleX: L.rBurritoY * 1.13 + 0.006 * S, scaleY: L.rBurritoZ * 1.13 + 0.006 * S }
        ];
        const foilGeo = makeLoftSurface(foilPath, foilStations, {
            tubularSeg: lodSeg(14, 10),
            radialSeg: lodSeg(18, 12),
            normalHint: [0, 1, 0],
            binormalHint: [0, 0, 1],
            smoothCapNormals: true
        });
        const foilMesh = makeMesh('burrito_foil_sleeve', foilGeo, matFoil);
        burritoGroup.add(markNamedPart(foilMesh));
        foilGeo.dispose();

        const cuffPts = [];
        for (let i = 0; i < rimSegs; i++) {
            const a = (i / rimSegs) * Math.PI * 2;
            const cy = Math.sin(a) * (L.rBurritoY * 1.12 + 0.005 * S) * (Math.sin(a) < 0 ? 0.84 : 1.0);
            const cz = Math.cos(a) * (L.rBurritoZ * 1.12 + 0.005 * S);
            cuffPts.push([foilEndX, cy, cz]);
        }
        const cuffGeo = bakeConvexEdgeHighlight(makeTaperedTube(cuffPts, 0.0075 * S, rimSegs, 7, { closed: true, normalHint: [1, 0, 0] }));
        burritoGroup.add(makeMesh('burrito_foil_cuff', cuffGeo, matFoil));
        cuffGeo.dispose();

        const crimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.rBurritoY * 0.72, L.rBurritoZ * 0.92, 0.004 * S, 1, 2.2));
        const crimpMesh = makeMesh('burrito_foil_tail_crimp', crimpGeo, matFoil);
        crimpMesh.position.set(-L.halfL - 0.008 * S, 0.003 * S, 0);
        crimpMesh.rotation.x = 0.14;
        burritoGroup.add(crimpMesh);
        crimpGeo.dispose();

        mountSurfaceDecal('burrito_taqueria_sticker', foilMesh, matSticker, [0.056 * S, 0.056 * S], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.005,
            conformToSurface: 'auto',
            offsetUV: [0.010 * S, 0.006 * S],
            parent: burritoGroup
        });
    }

    let trayGroup = null;
    if (hasGarnishTray) {
        trayGroup = makeGroup('garnish_platter_group');
        animGroup.add(trayGroup);

        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, 2, 2.35));
        const boardMesh = makeMesh('serving_board_base', boardGeo, matBoard);
        boardMesh.position.set(0, L.boardH * 0.5, 0);
        trayGroup.add(markNamedPart(boardMesh));
        boardGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.boardH * 0.82, 0.072 * S, 0.010 * S, 2, 2.3));
        const handleMesh = makeMesh('serving_board_handle', handleGeo, matBoard);
        handleMesh.position.set(-L.boardW * 0.5 - 0.032 * S, L.boardH * 0.45, 0);
        trayGroup.add(handleMesh);
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.009 * S, L.boardH * 0.04],
            [0.015 * S, L.boardH * 0.04],
            [0.015 * S, L.boardH * 0.90],
            [0.009 * S, L.boardH * 0.90]
        ], 14));
        const grommetMesh = makeMesh('serving_board_grommet', grommetGeo, matBrass);
        grommetMesh.position.set(-L.boardW * 0.5 - 0.048 * S, 0, 0);
        trayGroup.add(grommetMesh);
        grommetGeo.dispose();

        const ramGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.boardH - 0.003 * S],
            [L.rRamekin * 0.78, L.boardH - 0.003 * S],
            [L.rRamekin * 0.96, L.boardH + L.ramekinH * 0.45],
            [L.rRamekin * 1.04, L.boardH + L.ramekinH],
            [L.rRamekin * 0.86, L.boardH + L.ramekinH],
            [L.rRamekin * 0.82, L.boardH + L.ramekinH * 0.25],
            [0, L.boardH + L.ramekinH * 0.22]
        ], 18));
        const ramMesh = makeMesh('salsa_ramekin_cup', ramGeo, matRamekin);
        ramMesh.position.set(L.ramekinX, 0, L.ramekinZ);
        trayGroup.add(markNamedPart(ramMesh));
        ramGeo.dispose();

        const salsaY = L.boardH + L.ramekinH * 0.80;
        const salsaFillGeo = makeLatheProfile([
            [0, L.boardH + L.ramekinH * 0.24],
            [L.rRamekin * 0.80, L.boardH + L.ramekinH * 0.24],
            [L.rRamekin * 0.85, salsaY],
            [L.rRamekin * 0.45, salsaY + 0.003 * S],
            [0, salsaY + 0.004 * S]
        ], 16);
        const salsaFill = makeMesh('salsa_ramekin_fill', salsaFillGeo, matSalsa);
        salsaFill.position.set(L.ramekinX, 0, L.ramekinZ);
        trayGroup.add(markNamedPart(salsaFill));
        salsaFillGeo.dispose();

        const limePts = [];
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI + (i / 8) * Math.PI;
            limePts.push([Math.cos(a) * L.rLime, Math.sin(a) * L.rLime]);
        }
        const limeRindGeo = makeBeveledExtrude(limePts, 0.024 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
        const limeRind = makeMesh('garnish_lime_rind', limeRindGeo, matLimeRind);
        limeRind.position.set(L.limeX, L.boardH + L.rLime * 0.86, L.limeZ);
        limeRind.rotation.set(0.18, 0.42, 0.12);
        trayGroup.add(limeRind);
        limeRindGeo.dispose();

        const pulpPts = [];
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI + (i / 8) * Math.PI;
            pulpPts.push([Math.cos(a) * L.rLime * 0.82, Math.sin(a) * L.rLime * 0.82]);
        }
        const limePulpGeo = makeBeveledExtrude(pulpPts, 0.027 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
        const limePulp = makeMesh('garnish_lime_pulp', limePulpGeo, matLimePulp);
        limePulp.position.set(L.limeX, L.boardH + L.rLime * 0.88, L.limeZ);
        limePulp.rotation.set(0.18, 0.42, 0.12);
        trayGroup.add(limePulp);
        limePulpGeo.dispose();

        const chipPts = [
            [-0.028 * S, -0.022 * S],
            [0.028 * S, -0.022 * S],
            [0, 0.030 * S]
        ];
        const chipGeo = makeBeveledExtrude(chipPts, 0.0045 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 });
        const chip1 = makeMesh('tortilla_chip_1', chipGeo, matChip);
        chip1.position.set(L.chip1X, L.boardH + 0.002 * S, L.chip1Z);
        chip1.rotation.set(0.06, 0.35, -0.08);
        trayGroup.add(chip1);

        const chip2 = makeMesh('tortilla_chip_2', chipGeo, matChip);
        chip2.position.set(L.chip2X, L.boardH + 0.007 * S, L.chip2Z);
        chip2.rotation.set(-0.14, -0.78, 0.18);
        trayGroup.add(chip2);
        chipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(burritoGroup, { name: 'col_burrito_main', type: 'capsule', axis: 'x', parentNode: animGroup, layer: 'pickup' });
    if (trayGroup) {
        addAutoCollider(trayGroup, { name: 'col_serving_board', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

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