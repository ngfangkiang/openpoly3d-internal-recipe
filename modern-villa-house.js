// Asset: modern_villa_house | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Modern two-story cantilevered architectural villa miniature diorama with recessed glazing,
// cedar louver accents, rooftop solar terrace, reflection pool, and pergola.

export const meta = {
    id: 'modern_villa_house',
    name: 'Modern Architectural Villa House',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'modern', 'house', 'villa', 'architecture', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_cedar', options: ['nordic_cedar', 'monolith_slate', 'coastal_terracotta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasSecondFloor: { type: 'boolean', group: 'structure', default: true },
        hasPergolaAndPool: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Nordic Cedar Villa',
            values: { colorway: 'nordic_cedar', accentColor: '', footprintWidth: 5.6, hasSecondFloor: true, hasPergolaAndPool: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimalist Pavilion',
            values: { colorway: 'coastal_terracotta', accentColor: '', footprintWidth: 4.8, hasSecondFloor: false, hasPergolaAndPool: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Estate Villa',
            values: { colorway: 'nordic_cedar', accentColor: '', footprintWidth: 6.4, hasSecondFloor: true, hasPergolaAndPool: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Evening Illuminated Villa',
            values: { colorway: 'monolith_slate', accentColor: '#FF9E2C', footprintWidth: 6.0, hasSecondFloor: true, hasPergolaAndPool: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Courtyard Bungalow',
            values: { colorway: 'monolith_slate', accentColor: '#00E5FF', footprintWidth: 5.2, hasSecondFloor: false, hasPergolaAndPool: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['modern_patio_lounge_set', 'minimalist_street_lamp', 'stylized_compact_ev', 'ornamental_courtyard_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_cedar', 'monolith_slate', 'coastal_terracotta'], 'nordic_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.8, 6.4, 5.6);
    const hasSecondFloor = options.hasSecondFloor !== undefined ? Boolean(options.hasSecondFloor) : true;
    const hasPergolaAndPool = options.hasPergolaAndPool !== undefined ? Boolean(options.hasPergolaAndPool) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasSecondFloor, hasPergolaAndPool, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nordic_cedar: {
            stucco: '#F2ECE1', concrete: '#868E96', wood: '#B07846', steel: '#363D47',
            grass: '#56A846', water: '#36B8D4', solar: '#263850', glow: '#FF9E2C'
        },
        monolith_slate: {
            stucco: '#E2E6EC', concrete: '#68707C', wood: '#5E4028', steel: '#282E36',
            grass: '#4A9454', water: '#2EA8C8', solar: '#1E2C42', glow: '#00E5FF'
        },
        coastal_terracotta: {
            stucco: '#F4E4CE', concrete: '#B8A892', wood: '#9C6234', steel: '#4A423C',
            grass: '#64AE48', water: '#3CC4DC', solar: '#2B3A4E', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const extraRightW = hasPergolaAndPool ? 1.85 : 0.45;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + extraRightW + 1.1) * S,
        plinthH: 0.28 * S,
        plinthD: 5.5 * S,
        gfW: footprintWidth * S,
        gfH: 2.42 * S,
        gfD: 3.45 * S,
        gfX: hasPergolaAndPool ? -0.78 * S : -0.15 * S,
        gfZ: -0.25 * S,
        fasciaH: 0.22 * S,
        ufW: footprintWidth * 0.72 * S,
        ufH: 2.22 * S,
        ufD: 3.65 * S,
        patioW: 1.95 * S,
        patioD: 3.25 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStucco = makeMat('mat_house_stucco', 'primary_surface', { color: pal.stucco, roughness: 0.88, metalness: 0.02 });
    const matConcrete = makeMat('mat_house_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.86, metalness: 0.02 });
    const matWood = makeMat('mat_house_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matSteel = makeMat('mat_house_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGrass = makeMat('mat_house_grass', 'primary_surface', { color: pal.grass, roughness: 0.85, metalness: 0.02 });
    const matSolar = makeMat('mat_house_solar', 'secondary_trim', { color: pal.solar, roughness: 0.22, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines' });
    const matGlassClear = makeMat('mat_house_glass', 'glass_clear', {
        color: '#9AD8F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matWater = makeMat('mat_house_water', 'glass_clear', {
        color: pal.water, roughness: 0.08, metalness: 0.12,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.35 : 0.06,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.06, nightEmissive: pal.water, nightEmissiveIntensity: 0.35
    });
    const matGlow = makeMat('mat_house_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_house_stucco) matByName.mat_house_stucco.color.set(p.stucco);
        if (matByName.mat_house_concrete) matByName.mat_house_concrete.color.set(p.concrete);
        if (matByName.mat_house_wood) matByName.mat_house_wood.color.set(p.wood);
        if (matByName.mat_house_steel) matByName.mat_house_steel.color.set(p.steel);
        if (matByName.mat_house_grass) matByName.mat_house_grass.color.set(p.grass);
        if (matByName.mat_house_solar) matByName.mat_house_solar.color.set(p.solar);
        if (matByName.mat_house_water) {
            matByName.mat_house_water.color.set(p.water);
            setDayEmissive(matByName.mat_house_water, p.water, 0.06);
            setNightEmissive(matByName.mat_house_water, p.water, 0.35);
        }
        if (matByName.mat_house_window_glow) {
            matByName.mat_house_window_glow.color.set(g);
            setDayEmissive(matByName.mat_house_window_glow, g, 0.18);
            setNightEmissive(matByName.mat_house_window_glow, g, 1.40);
        }
    });

    const plinth = markNamedPart(makeMesh('house_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const lawnPad = makeMesh('house_lawn_pad', makeRoundedBox(L.plinthW - 0.24 * S, 0.08 * S, L.plinthD - 0.24 * S, 0.04 * S, 2, 2.5), matGrass);
    lawnPad.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(lawnPad);

    const groundY = L.plinthH + 0.04 * S;
    const gfBaseY = groundY - 0.02 * S;
    const gfBody = markNamedPart(makeMesh('house_ground_floor', makeRoundedBox(L.gfW, L.gfH, L.gfD, 0.06 * S, 2, L.smooth, 0.96), matStucco));
    gfBody.position.set(L.gfX, gfBaseY + L.gfH * 0.5, L.gfZ);
    animGroup.add(gfBody);

    const gfDado = makeMesh('house_ground_dado', makeRoundedBox(L.gfW + 0.08 * S, 0.26 * S, L.gfD + 0.08 * S, 0.04 * S, 2, 2.5), matConcrete);
    gfDado.position.set(L.gfX, gfBaseY + 0.13 * S, L.gfZ);
    animGroup.add(gfDado);

    const gfRoofY = gfBaseY + L.gfH;
    const gfFascia = markNamedPart(makeMesh('house_gf_roof_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.gfW + 0.44 * S, L.fasciaH, L.gfD + 0.48 * S, 0.04 * S, 2, 2.5)), matSteel));
    gfFascia.position.set(L.gfX, gfRoofY + L.fasciaH * 0.5 - 0.02 * S, L.gfZ + 0.06 * S);
    animGroup.add(gfFascia);

    const gfSoffit = makeMesh('house_gf_soffit', makeRoundedBox(L.gfW + 0.34 * S, 0.06 * S, L.gfD + 0.38 * S, 0.02 * S, 1, 2.5), matWood);
    gfSoffit.position.set(L.gfX, gfRoofY - 0.03 * S, L.gfZ + 0.06 * S);
    animGroup.add(gfSoffit);

    const frontWallZ = L.gfZ + L.gfD * 0.5;
    const rearWallZ = L.gfZ - L.gfD * 0.5;
    const leftWallX = L.gfX - L.gfW * 0.5;
    const rightWallX = L.gfX + L.gfW * 0.5;
    const doorX = L.gfX - L.gfW * 0.28;

    const entryAlcove = markNamedPart(makeMesh('house_entry_vestibule', makeRecessedPanel(1.32 * S, 2.02 * S, 0.32 * S, 0.12 * S, 0.24 * S, 0.02 * S), matConcrete));
    entryAlcove.position.set(doorX, gfBaseY + 1.01 * S, frontWallZ + 0.06 * S);
    animGroup.add(entryAlcove);

    const doorPanel = markNamedPart(makeMesh('house_entry_door', makeRoundedBox(0.96 * S, 1.84 * S, 0.08 * S, 0.02 * S, 1, 2.5), matWood));
    doorPanel.position.set(doorX, gfBaseY + 0.94 * S, frontWallZ + 0.01 * S);
    const doorHandle = makeMesh('house_entry_handle', makeRoundedBox(0.04 * S, 0.56 * S, 0.05 * S, 0.01 * S, 1, 2.6), matSteel);
    doorHandle.position.set(doorX + 0.34 * S, gfBaseY + 0.98 * S, frontWallZ + 0.07 * S);
    animGroup.add(doorPanel, doorHandle);

    const entryCanopy = makeMesh('house_entry_canopy', makeRoundedBox(1.65 * S, 0.10 * S, 0.72 * S, 0.025 * S, 2, 2.5), matSteel);
    entryCanopy.position.set(doorX, gfBaseY + 2.12 * S, frontWallZ + 0.36 * S);
    animGroup.add(entryCanopy);

    const louverGeo = makeRoundedBox(0.05 * S, 1.98 * S, 0.12 * S, 0.012 * S, 1, 2.5);
    for (let li = 0; li < 5; li++) {
        const luv = makeMesh(`house_cedar_louver_${li + 1}`, louverGeo, matWood);
        luv.position.set(doorX - 0.78 * S - li * 0.11 * S, gfBaseY + 1.02 * S, frontWallZ + 0.04 * S);
        animGroup.add(luv);
    }
    louverGeo.dispose();

    const plaqueMat = makeCanvasDecal('mat_house_address_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.wood;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#F5F2EB';
        ctx2d.font = 'bold 112px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('204', w * 0.5, h * 0.54, w - 80);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.25, dayEmissive: '#F5F2EB', dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('house_address_plaque', entryAlcove, plaqueMat, [0.44 * S, 0.22 * S], {
        face: '+z', offsetUV: [0, 0.88 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const stepGeo = makeRoundedBox(1.16 * S, 0.07 * S, 0.38 * S, 0.02 * S, 1, 2.5);
    for (let si = 0; si < 3; si++) {
        const stepZ = Math.min(L.plinthD * 0.5 - 0.28 * S, frontWallZ + 0.34 * S + si * 0.46 * S);
        const step = makeMesh(`house_walkway_step_${si + 1}`, stepGeo, matConcrete);
        step.position.set(doorX, groundY + 0.03 * S, stepZ);
        animGroup.add(step);
    }
    stepGeo.dispose();

    const livWinW = L.gfW * 0.46;
    const livWinX = L.gfX + L.gfW * 0.20;
    const gfFrontWin = markNamedPart(makeMesh('house_gf_living_window', makeRecessedPanel(livWinW, 1.88 * S, 0.24 * S, 0.09 * S, 0.15 * S, 0.02 * S), matSteel));
    gfFrontWin.position.set(livWinX, gfBaseY + 1.04 * S, frontWallZ + 0.03 * S);
    const gfFrontGlass = makeMesh('house_gf_living_glass', makeRoundedBox(livWinW - 0.20 * S, 1.68 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    gfFrontGlass.position.set(livWinX, gfBaseY + 1.04 * S, frontWallZ + 0.05 * S);
    const gfMullion = makeMesh('house_gf_living_mullion', makeRoundedBox(0.06 * S, 1.70 * S, 0.07 * S, 0.01 * S, 1, 2.5), matSteel);
    gfMullion.position.set(livWinX, gfBaseY + 1.04 * S, frontWallZ + 0.09 * S);
    animGroup.add(gfFrontWin, gfFrontGlass, gfMullion);

    const rearWinW = L.gfW * 0.52;
    const gfRearWin = makeMesh('house_gf_rear_window', makeRecessedPanel(rearWinW, 1.82 * S, 0.22 * S, 0.09 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matSteel);
    gfRearWin.position.set(L.gfX - 0.15 * S, gfBaseY + 1.02 * S, rearWallZ - 0.03 * S);
    const gfRearGlass = makeMesh('house_gf_rear_glass', makeRoundedBox(rearWinW - 0.20 * S, 1.62 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    gfRearGlass.position.set(L.gfX - 0.15 * S, gfBaseY + 1.02 * S, rearWallZ - 0.05 * S);
    const rearDeck = makeMesh('house_rear_patio_step', makeRoundedBox(rearWinW + 0.35 * S, 0.12 * S, 0.62 * S, 0.03 * S, 1, 2.5), matConcrete);
    rearDeck.position.set(L.gfX - 0.15 * S, groundY + 0.04 * S, rearWallZ - 0.34 * S);
    animGroup.add(gfRearWin, gfRearGlass, rearDeck);

    const hvacBody = makeMesh('house_rear_hvac_unit', makeRecessedPanel(0.68 * S, 0.54 * S, 0.34 * S, 0.06 * S, 0.08 * S, 0.02 * S, { upAxis: '-z' }), matConcrete);
    hvacBody.position.set(rightWallX - 0.62 * S, groundY + 0.28 * S, rearWallZ - 0.24 * S);
    const hvacGrille = makeMesh('house_rear_hvac_fan', new THREE.CylinderGeometry(0.18 * S, 0.18 * S, 0.04 * S, 12), matSteel);
    hvacGrille.rotation.x = Math.PI * 0.5;
    hvacGrille.position.set(rightWallX - 0.62 * S, groundY + 0.28 * S, rearWallZ - 0.38 * S);
    animGroup.add(hvacBody, hvacGrille);

    const leftWin = makeMesh('house_gf_left_window', makeRecessedPanel(0.22 * S, 1.72 * S, 0.88 * S, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '-x' }), matSteel);
    leftWin.position.set(leftWallX - 0.03 * S, gfBaseY + 1.18 * S, L.gfZ + 0.12 * S);
    const leftGlass = makeMesh('house_gf_left_glass', makeRoundedBox(0.04 * S, 1.54 * S, 0.70 * S, 0.01 * S, 1, 2.6), matGlow, false);
    leftGlass.position.set(leftWallX - 0.05 * S, gfBaseY + 1.18 * S, L.gfZ + 0.12 * S);
    const sconceBody = makeMesh('house_left_sconce', makeRoundedBox(0.10 * S, 0.28 * S, 0.12 * S, 0.02 * S, 1, 2.5), matSteel);
    sconceBody.position.set(leftWallX - 0.05 * S, gfBaseY + 1.48 * S, L.gfZ + 1.05 * S);
    const sconceLens = makeMesh('house_left_sconce_glow', makeRoundedBox(0.06 * S, 0.18 * S, 0.08 * S, 0.01 * S, 1, 2.5), matGlow, false);
    sconceLens.position.set(leftWallX - 0.09 * S, gfBaseY + 1.48 * S, L.gfZ + 1.05 * S);
    animGroup.add(leftWin, leftGlass, sconceBody, sconceLens);

    const rightWin = makeMesh('house_gf_right_window', makeRecessedPanel(0.22 * S, 1.58 * S, 1.65 * S, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '+x' }), matSteel);
    rightWin.position.set(rightWallX + 0.03 * S, gfBaseY + 1.12 * S, L.gfZ);
    const rightGlass = makeMesh('house_gf_right_glass', makeRoundedBox(0.04 * S, 1.40 * S, 1.46 * S, 0.01 * S, 1, 2.6), matGlow, false);
    rightGlass.position.set(rightWallX + 0.05 * S, gfBaseY + 1.12 * S, L.gfZ);
    animGroup.add(rightWin, rightGlass);

    let topRoofSurfaceY = gfRoofY + L.fasciaH;
    let roofSocketX = L.gfX;
    let roofSocketZ = L.gfZ;

    if (hasSecondFloor) {
        const ufX = L.gfX + L.gfW * 0.24;
        const ufZ = L.gfZ + 0.06 * S;
        const ufBaseY = gfRoofY + L.fasciaH - 0.03 * S;
        const ufBody = markNamedPart(makeMesh('house_upper_floor', makeRoundedBox(L.ufW, L.ufH, L.ufD, 0.06 * S, 2, L.smooth, 0.97), matStucco));
        ufBody.position.set(ufX, ufBaseY + L.ufH * 0.5, ufZ);
        animGroup.add(ufBody);

        const ufSoffit = makeMesh('house_uf_cantilever_soffit', makeRoundedBox(L.ufW + 0.06 * S, 0.10 * S, L.ufD + 0.06 * S, 0.02 * S, 1, 2.5), matWood);
        ufSoffit.position.set(ufX, ufBaseY + 0.02 * S, ufZ);
        animGroup.add(ufSoffit);

        const colX = Math.min(L.plinthW * 0.5 - 0.35 * S, ufX + L.ufW * 0.44);
        const colZ = ufZ + L.ufD * 0.40;
        const cantileverCol = markNamedPart(makeMesh('house_cantilever_column', makeRoundedBox(0.18 * S, ufBaseY - groundY + 0.10 * S, 0.18 * S, 0.03 * S, 1, 2.5), matSteel));
        cantileverCol.position.set(colX, groundY + (ufBaseY - groundY) * 0.5, colZ);
        animGroup.add(cantileverCol);

        const ufRoofY = ufBaseY + L.ufH;
        const ufFascia = markNamedPart(makeMesh('house_uf_roof_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.ufW + 0.46 * S, L.fasciaH, L.ufD + 0.48 * S, 0.04 * S, 2, 2.5)), matSteel));
        ufFascia.position.set(ufX, ufRoofY + L.fasciaH * 0.5 - 0.02 * S, ufZ);
        const ufGravel = makeMesh('house_uf_roof_gravel', makeRoundedBox(L.ufW + 0.10 * S, 0.06 * S, L.ufD + 0.10 * S, 0.02 * S, 1, 2.5), matConcrete);
        ufGravel.position.set(ufX, ufRoofY + L.fasciaH - 0.01 * S, ufZ);
        animGroup.add(ufFascia, ufGravel);

        const ufFrontWinW = L.ufW * 0.68;
        const ufFrontWin = makeMesh('house_uf_front_window', makeRecessedPanel(ufFrontWinW, 1.48 * S, 0.24 * S, 0.08 * S, 0.14 * S, 0.02 * S), matSteel);
        ufFrontWin.position.set(ufX + 0.10 * S, ufBaseY + 1.14 * S, ufZ + L.ufD * 0.5 + 0.03 * S);
        const ufFrontGlass = makeMesh('house_uf_front_glass', makeRoundedBox(ufFrontWinW - 0.18 * S, 1.30 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
        ufFrontGlass.position.set(ufX + 0.10 * S, ufBaseY + 1.14 * S, ufZ + L.ufD * 0.5 + 0.05 * S);
        const ufFrontMullion = makeMesh('house_uf_front_mullion', makeRoundedBox(0.06 * S, 1.32 * S, 0.07 * S, 0.01 * S, 1, 2.5), matSteel);
        ufFrontMullion.position.set(ufX + 0.10 * S, ufBaseY + 1.14 * S, ufZ + L.ufD * 0.5 + 0.09 * S);
        animGroup.add(ufFrontWin, ufFrontGlass, ufFrontMullion);

        const ufRearWin = makeMesh('house_uf_rear_window', makeRecessedPanel(L.ufW * 0.54, 1.32 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '-z' }), matSteel);
        ufRearWin.position.set(ufX, ufBaseY + 1.12 * S, ufZ - L.ufD * 0.5 - 0.03 * S);
        const ufRearGlass = makeMesh('house_uf_rear_glass', makeRoundedBox(L.ufW * 0.54 - 0.18 * S, 1.14 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
        ufRearGlass.position.set(ufX, ufBaseY + 1.12 * S, ufZ - L.ufD * 0.5 - 0.05 * S);
        animGroup.add(ufRearWin, ufRearGlass);

        const ufWoodBand = makeMesh('house_uf_cedar_band', makeRoundedBox(0.10 * S, 1.68 * S, 1.15 * S, 0.02 * S, 1, 2.5), matWood);
        ufWoodBand.position.set(ufX + L.ufW * 0.5 + 0.02 * S, ufBaseY + 1.12 * S, ufZ + 0.35 * S);
        animGroup.add(ufWoodBand);

        const terraceMinX = leftWallX - 0.08 * S;
        const terraceMaxX = ufX - L.ufW * 0.5 - 0.06 * S;
        const terraceW = Math.max(0.45 * S, terraceMaxX - terraceMinX);
        const terraceMidX = (terraceMinX + terraceMaxX) * 0.5;
        const terraceFrontZ = frontWallZ + 0.14 * S;
        const terraceRearZ = rearWallZ - 0.06 * S;
        const terraceMidZ = (terraceFrontZ + terraceRearZ) * 0.5;
        const terraceD = terraceFrontZ - terraceRearZ;
        const railY = gfRoofY + L.fasciaH + 0.44 * S;

        const glassFront = makeMesh('house_terrace_glass_f', makeRoundedBox(terraceW - 0.08 * S, 0.72 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlassClear, false);
        glassFront.position.set(terraceMidX, railY, terraceFrontZ);
        const railFront = makeMesh('house_terrace_rail_f', makeRoundedBox(terraceW + 0.04 * S, 0.06 * S, 0.07 * S, 0.015 * S, 1, 2.5), matSteel);
        railFront.position.set(terraceMidX, railY + 0.39 * S, terraceFrontZ);
        const glassLeft = makeMesh('house_terrace_glass_l', makeRoundedBox(0.04 * S, 0.72 * S, terraceD - 0.08 * S, 0.01 * S, 1, 2.5), matGlassClear, false);
        glassLeft.position.set(terraceMinX, railY, terraceMidZ);
        const railLeft = makeMesh('house_terrace_rail_l', makeRoundedBox(0.07 * S, 0.06 * S, terraceD + 0.04 * S, 0.015 * S, 1, 2.5), matSteel);
        railLeft.position.set(terraceMinX, railY + 0.39 * S, terraceMidZ);
        animGroup.add(glassFront, railFront, glassLeft, railLeft);

        const balPostGeo = makeRoundedBox(0.07 * S, 0.84 * S, 0.07 * S, 0.015 * S, 1, 2.5);
        for (const [pi, px, pz] of [
            [1, terraceMinX, terraceFrontZ],
            [2, terraceMaxX, terraceFrontZ],
            [3, terraceMinX, terraceRearZ]
        ]) {
            const bp = makeMesh(`house_terrace_post_${pi}`, balPostGeo, matSteel);
            bp.position.set(px, gfRoofY + L.fasciaH + 0.40 * S, pz);
            animGroup.add(bp);
        }
        balPostGeo.dispose();

        topRoofSurfaceY = ufRoofY + L.fasciaH;
        roofSocketX = ufX;
        roofSocketZ = ufZ;
        addAutoCollider(ufBody, { name: 'col_house_upper_floor', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    const solarFrameGeo = makeRoundedBox(1.18 * S, 0.06 * S, 0.74 * S, 0.015 * S, 1, 2.5);
    const solarCellGeo = makeRoundedBox(1.08 * S, 0.03 * S, 0.64 * S, 0.01 * S, 1, 2.5);
    for (const [si, sx] of [[1, roofSocketX - 0.72 * S], [2, roofSocketX + 0.68 * S]]) {
        const sf = makeMesh(`house_solar_frame_${si}`, solarFrameGeo, matSteel);
        sf.position.set(sx, topRoofSurfaceY + 0.16 * S, roofSocketZ - 0.65 * S);
        sf.rotation.x = 0.22;
        const sc = makeMesh(`house_solar_cell_${si}`, solarCellGeo, matSolar);
        sc.position.set(sx, topRoofSurfaceY + 0.19 * S, roofSocketZ - 0.64 * S);
        sc.rotation.x = 0.22;
        animGroup.add(sf, sc);
        makeStrutBetween(`house_solar_strut_${si}`, [sx, topRoofSurfaceY - 0.02 * S, roofSocketZ - 0.82 * S], [sx, topRoofSurfaceY + 0.20 * S, roofSocketZ - 0.82 * S], 0.028 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }
    solarFrameGeo.dispose(); solarCellGeo.dispose();

    const skylightFrame = makeMesh('house_roof_skylight_frame', makeRecessedPanel(1.12 * S, 0.20 * S, 0.82 * S, 0.10 * S, 0.10 * S, 0.02 * S, { upAxis: '+y' }), matSteel);
    skylightFrame.position.set(roofSocketX, topRoofSurfaceY + 0.08 * S, roofSocketZ + 0.58 * S);
    const skylightGlass = makeMesh('house_roof_skylight_glass', makeRoundedBox(0.92 * S, 0.05 * S, 0.62 * S, 0.01 * S, 1, 2.5), matGlow, false);
    skylightGlass.position.set(roofSocketX, topRoofSurfaceY + 0.14 * S, roofSocketZ + 0.58 * S);
    animGroup.add(skylightFrame, skylightGlass);

    if (hasPergolaAndPool) {
        const patioX = Math.min(L.plinthW * 0.5 - L.patioW * 0.5 - 0.22 * S, rightWallX + L.patioW * 0.5 - 0.02 * S);
        const patioDeck = markNamedPart(makeMesh('house_patio_deck', makeRoundedBox(L.patioW, 0.14 * S, L.patioD, 0.03 * S, 2, 2.5), matWood));
        patioDeck.position.set(patioX, groundY + 0.05 * S, L.gfZ + 0.18 * S);
        animGroup.add(patioDeck);

        const poolW = L.patioW * 0.78;
        const poolD = 1.48 * S;
        const poolZ = Math.min(L.plinthD * 0.5 - poolD * 0.5 - 0.26 * S, frontWallZ + 0.22 * S);
        const poolCoping = markNamedPart(makeMesh('house_reflection_pool_coping', makeRecessedPanel(poolW, 0.20 * S, poolD, 0.12 * S, 0.12 * S, 0.025 * S, { upAxis: '+y' }), matConcrete));
        poolCoping.position.set(patioX, groundY + 0.08 * S, poolZ);
        const poolWater = makeMesh('house_reflection_pool_water', makeRoundedBox(poolW - 0.24 * S, 0.05 * S, poolD - 0.24 * S, 0.01 * S, 1, 2.5), matWater, false);
        poolWater.position.set(patioX, groundY + 0.13 * S, poolZ);
        animGroup.add(poolCoping, poolWater);

        const pergTopY = gfBaseY + L.gfH - 0.12 * S;
        const pergOuterX = patioX + L.patioW * 0.44;
        const pergFrontZ = L.gfZ + 0.65 * S;
        const pergRearZ = L.gfZ - 1.15 * S;
        const pergPostGeo = makeRoundedBox(0.14 * S, pergTopY - groundY + 0.08 * S, 0.14 * S, 0.025 * S, 1, 2.5);
        for (const [pi, pz] of [[1, pergFrontZ], [2, pergRearZ]]) {
            const pp = makeMesh(`house_pergola_post_${pi}`, pergPostGeo, matWood);
            pp.position.set(pergOuterX, groundY + (pergTopY - groundY) * 0.5, pz);
            animGroup.add(pp);
        }
        pergPostGeo.dispose();

        const pergBeam = makeMesh('house_pergola_beam_outer', makeRoundedBox(0.16 * S, 0.18 * S, 2.02 * S, 0.025 * S, 1, 2.5), matWood);
        pergBeam.position.set(pergOuterX, pergTopY, (pergFrontZ + pergRearZ) * 0.5);
        animGroup.add(pergBeam);

        const slatLen = pergOuterX - rightWallX + 0.18 * S;
        const slatGeo = makeRoundedBox(slatLen, 0.12 * S, 0.09 * S, 0.02 * S, 1, 2.5);
        for (let si = 0; si < 5; si++) {
            const sz = pergRearZ + (si / 4) * (pergFrontZ - pergRearZ);
            const slat = makeMesh(`house_pergola_slat_${si + 1}`, slatGeo, matWood);
            slat.position.set((rightWallX + pergOuterX) * 0.5, pergTopY + 0.08 * S, sz);
            animGroup.add(slat);
        }
        slatGeo.dispose();
    }

    const planterX = Math.max(-L.plinthW * 0.5 + 0.62 * S, leftWallX + 0.15 * S);
    const planterZ = Math.min(L.plinthD * 0.5 - 0.58 * S, frontWallZ + 0.78 * S);
    const planterBox = makeMesh('house_courtyard_planter', makeRoundedBox(0.92 * S, 0.34 * S, 0.72 * S, 0.04 * S, 2, 2.5), matConcrete);
    planterBox.position.set(planterX, groundY + 0.16 * S, planterZ);
    animGroup.add(planterBox);

    const treeTrunk = makeMesh('house_courtyard_tree_trunk', new THREE.CylinderGeometry(0.06 * S, 0.10 * S, 1.15 * S, 8), matWood);
    treeTrunk.position.set(planterX, groundY + 0.82 * S, planterZ);
    animGroup.add(treeTrunk);

    const canopyGeo = makeSmoothBlob(0.38 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    for (const [ci, dx, dy, dz, sc] of [
        [1, 0, 1.48 * S, 0, 1.0],
        [2, -0.24 * S, 1.34 * S, 0.14 * S, 0.78],
        [3, 0.26 * S, 1.38 * S, -0.12 * S, 0.74]
    ]) {
        const puff = makeMesh(`house_tree_canopy_${ci}`, canopyGeo, matGrass);
        puff.position.set(planterX + dx, groundY + dy, planterZ + dz);
        puff.scale.setScalar(sc);
        animGroup.add(puff);
    }
    canopyGeo.dispose();

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.2, scaleY: 0.76, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, L.gfX + L.gfW * 0.34, Math.min(L.plinthD * 0.5 - 0.42 * S, frontWallZ + 0.42 * S)],
        [2, L.gfX - L.gfW * 0.36, Math.max(-L.plinthD * 0.5 + 0.42 * S, rearWallZ - 0.42 * S)]
    ]) {
        const bush = makeMesh(`house_garden_shrub_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, groundY + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    addSocket('front_entry', animGroup, [doorX, groundY, Math.min(L.plinthD * 0.5 - 0.15 * S, frontWallZ + 0.48 * S)], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [roofSocketX, topRoofSurfaceY + 0.04 * S, roofSocketZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [doorX + 0.72 * S, gfBaseY + 1.45 * S, frontWallZ + 0.04 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinth, { name: 'col_house_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(gfBody, { name: 'col_house_ground_floor', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}