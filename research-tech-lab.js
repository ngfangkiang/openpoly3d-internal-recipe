// Asset: research_tech_lab | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi RTS Research Tech Lab with recessed airlock, cryo-reactor annex, glowing core_pivot & 360-deg rooftop rotor_pivot radar.
// Rig: rotary_mechanism | Align: bottom-only | 5-tier PBR roughness ladder & 4-view detail.

export const meta = {
    id: 'research_tech_lab',
    name: 'Research Tech Lab',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'rotary_radar', 'equippable_sockets'],
    sceneTags: ['building', 'tech_lab', 'research', 'scifi', 'rts_base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_slate', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasReactorAnnex: { type: 'boolean', group: 'structure', default: true },
        hasRadarArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Tech Lab', values: { colorway: 'orbital_white', accentColor: '', footprintWidth: 4.6, hasReactorAnnex: true, hasRadarArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Outpost Lab', values: { colorway: 'orbital_white', accentColor: '', footprintWidth: 4.0, hasReactorAnnex: false, hasRadarArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Research Hub', values: { colorway: 'tactical_slate', accentColor: '', footprintWidth: 5.2, hasReactorAnnex: true, hasRadarArray: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Reactor', values: { colorway: 'tactical_slate', accentColor: '#00E5FF', footprintWidth: 4.6, hasReactorAnnex: true, hasRadarArray: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Comms Lab', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', footprintWidth: 4.9, hasReactorAnnex: false, hasRadarArray: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_plasma_turret', 'rts_solar_generator', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'hazard_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const hasReactorAnnex = options.hasReactorAnnex !== undefined ? Boolean(options.hasReactorAnnex) : true;
    const hasRadarArray = options.hasRadarArray !== undefined ? Boolean(options.hasRadarArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasReactorAnnex, hasRadarArray, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E6ECF2', trim: '#3A4352', accentBand: '#2F6FD6', metal: '#B4C0CC', stone: '#707884', glow: '#00E5FF', beacon: '#FF9E2C' },
        tactical_slate: { hull: '#5F6A7A', trim: '#2E3440', accentBand: '#3B8C5A', metal: '#A6B4C2', stone: '#5A626E', glow: '#00E5FF', beacon: '#FF9E2C' },
        hazard_amber: { hull: '#EAE1D0', trim: '#383F48', accentBand: '#D88A28', metal: '#B8C2CC', stone: '#6C737E', glow: '#FF9E2C', beacon: '#FF5252' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.05) * S,
        plinthH: 0.28 * S,
        plinthD: 4.55 * S,
        wallW: footprintWidth * S,
        wallH: 2.58 * S,
        wallD: 3.45 * S,
        wallTaper: 0.92,
        wallBaseY: 0.25 * S,
        roofCapH: 0.26 * S,
        roofTopY: 3.05 * S,
        doorX: -0.92 * S,
        winX: 0.82 * S,
        radarX: footprintWidth * 0.22 * S,
        radarZ: -0.48 * S,
        radarPivotY: 3.62 * S,
        reactorX: -(footprintWidth * 0.5 + 0.68) * S,
        reactorZ: -0.16 * S,
        rReactor: 0.72 * S,
        rDish: 0.78 * S,
        rCore: 0.30 * S,
        hasReactorAnnex: hasReactorAnnex ? 1 : 0,
        hasRadarArray: hasRadarArray ? 1 : 0
    });

    const matPlinth = makeMat('mat_lab_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_lab_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_lab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.14, microKind: 'carbon_weave'
    });
    const matBand = makeMat('mat_lab_band', 'cloth_accent', {
        color: pal.accentBand, roughness: 0.48, metalness: 0.10
    });
    const matMetal = makeMat('mat_lab_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_lab_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_lab_rubber', 'secondary_trim', {
        color: '#2A3038', roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_lab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_lab_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.16, metalness: 0.06,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.24,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45
    });

    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lab_hull) matByName.mat_lab_hull.color.set(p.hull);
        if (matByName.mat_lab_trim) matByName.mat_lab_trim.color.set(p.trim);
        if (matByName.mat_lab_band) matByName.mat_lab_band.color.set(p.accentBand);
        if (matByName.mat_lab_plinth) matByName.mat_lab_plinth.color.set(p.stone);
        if (matByName.mat_lab_glow) {
            matByName.mat_lab_glow.color.set(g);
            setDayEmissive(matByName.mat_lab_glow, g, 0.28);
            setNightEmissive(matByName.mat_lab_glow, g, 1.55);
        }
        if (matByName.mat_lab_beacon) {
            matByName.mat_lab_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_lab_beacon, p.beacon, 0.24);
            setNightEmissive(matByName.mat_lab_beacon, p.beacon, 1.45);
        }
    });

    // 1. Stepped Miniature Foundation Plinth (zero coplanar overlap)
    const plinthBase = markNamedPart(makeMesh('lab_plinth_base', makeRoundedBox(L.plinthW, 0.16 * S, L.plinthD, 0.06 * S, 2, 2.45), matPlinth));
    plinthBase.position.set(0, 0.08 * S, 0);
    const plinthDeck = markNamedPart(makeMesh('lab_plinth_deck', makeRoundedBox(L.plinthW - 0.22 * S, 0.14 * S, L.plinthD - 0.22 * S, 0.05 * S, 2, 2.5), matTrim));
    plinthDeck.position.set(0, 0.21 * S, 0);
    animGroup.add(plinthBase, plinthDeck);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.32 * S, 0.04 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`plinth_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matBand);
            b.position.set(sx * (L.plinthW * 0.5 - 0.24 * S), 0.14 * S, sz * (L.plinthD * 0.5 - 0.24 * S));
            animGroup.add(b);
        }
    }
    bumperGeo.dispose();

    // 2. Main Cleanroom Research Hull & Buttress Architecture
    const mainHull = markNamedPart(makeMesh('lab_main_hull', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.14 * S, 2, 2.45, L.wallTaper), matHull));
    mainHull.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(mainHull);

    const lowerSkirt = makeMesh('lab_lower_skirt', makeRoundedBox(L.wallW + 0.14 * S, 0.46 * S, L.wallD + 0.14 * S, 0.08 * S, 2, 2.5, 0.97), matTrim);
    lowerSkirt.position.set(0, L.wallBaseY + 0.23 * S, 0);
    const accentStripe = makeMesh('lab_accent_belt', makeRoundedBox(L.wallW * 0.96 + 0.06 * S, 0.20 * S, L.wallD * 0.96 + 0.06 * S, 0.04 * S, 2, 2.5), matBand);
    accentStripe.position.set(0, L.wallBaseY + L.wallH * 0.74, 0);
    animGroup.add(lowerSkirt, accentStripe);

    const roofCapW = L.wallW * L.wallTaper + 0.18 * S;
    const roofCapD = L.wallD * L.wallTaper + 0.18 * S;
    const roofCap = markNamedPart(makeMesh('lab_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(roofCapW, L.roofCapH, roofCapD, 0.07 * S, 2, 2.45, 0.94)), matTrim));
    roofCap.position.set(0, L.roofTopY - L.roofCapH * 0.5, 0);
    const roofInsetDeck = makeMesh('lab_roof_deck', makeRoundedBox(roofCapW - 0.34 * S, 0.08 * S, roofCapD - 0.34 * S, 0.03 * S, 2, 2.5), matHull);
    roofInsetDeck.position.set(0, L.roofTopY + 0.02 * S, 0);
    animGroup.add(roofCap, roofInsetDeck);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.wallH + 0.08 * S, 0.32 * S, 0.05 * S, 2, 2.45, 0.86));
    const buttressCapGeo = makeRoundedBox(0.24 * S, 0.10 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.wallW * 0.47);
            const bz = sz * (L.wallD * 0.47);
            const py = makeMesh(`lab_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matMetal);
            py.position.set(bx, L.wallBaseY + L.wallH * 0.5, bz);
            const bc = makeMesh(`lab_buttress_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressCapGeo, matBrass);
            bc.position.set(bx * 0.97, L.wallBaseY + L.wallH + 0.07 * S, bz * 0.97);
            animGroup.add(py, bc);
        }
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    // 3. Front Airlock Portal & Observation Bay (+Z Hero Facade)
    const wallFrontZ = L.wallD * 0.5;
    const airlock = markNamedPart(makeMesh('lab_airlock_portal', makeRecessedPanel(1.24 * S, 1.80 * S, 0.30 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTrim));
    airlock.position.set(L.doorX, L.wallBaseY + 0.90 * S, wallFrontZ + 0.08 * S);
    const doorLeaf = makeMesh('lab_airlock_door', makeRoundedBox(0.94 * S, 1.52 * S, 0.06 * S, 0.02 * S, 1, 2.5), matMetal);
    doorLeaf.position.set(L.doorX, L.wallBaseY + 0.86 * S, wallFrontZ + 0.07 * S);
    const doorSeam = makeMesh('lab_airlock_seam', makeRoundedBox(0.06 * S, 1.46 * S, 0.04 * S, 0.01 * S, 1, 2.5), matTrim);
    doorSeam.position.set(L.doorX, L.wallBaseY + 0.86 * S, wallFrontZ + 0.11 * S);
    const doorGlow = makeMesh('lab_airlock_status', makeRoundedBox(0.76 * S, 0.08 * S, 0.04 * S, 0.015 * S, 1, 2.5), matGlow, false);
    doorGlow.position.set(L.doorX, L.wallBaseY + 1.66 * S, wallFrontZ + 0.18 * S);
    const doorStep = makeMesh('lab_airlock_step', makeRoundedBox(1.36 * S, 0.10 * S, 0.36 * S, 0.02 * S, 1, 2.5), matMetal);
    doorStep.position.set(L.doorX, L.plinthH + 0.03 * S, wallFrontZ + 0.24 * S);
    animGroup.add(airlock, doorLeaf, doorSeam, doorGlow, doorStep);

    const canopy = markNamedPart(makeMesh('lab_airlock_canopy', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.22 * S, 0.68 * S, 0.04 * S, 2, 2.45)), matHull));
    canopy.position.set(L.doorX, L.wallBaseY + 1.94 * S, wallFrontZ + 0.28 * S);
    animGroup.add(canopy);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `canopy_strut_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * 0.60 * S, L.wallBaseY + 1.42 * S, wallFrontZ + 0.04 * S],
            [L.doorX + sgn * 0.60 * S, L.wallBaseY + 1.88 * S, wallFrontZ + 0.54 * S],
            0.038 * S, matMetal, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const fasciaDecalMat = makeCanvasDecal('mat_lab_fascia_sign', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#1E2530', primaryColor: glowHex, accentColor: pal.accentBand });
        ctx2d.fillStyle = 'rgba(18, 24, 34, 0.78)';
        ctx2d.fillRect(w * 0.08, h * 0.20, w * 0.84, h * 0.60);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.08, h * 0.20, w * 0.84, h * 0.60);
        ctx2d.fillStyle = '#F2F7FC';
        ctx2d.font = 'bold 68px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TECH LAB 04', w * 0.5, h * 0.52, w * 0.76);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.12, emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.14, dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });
    mountSurfaceDecal('lab_canopy_sign_decal', canopy, fasciaDecalMat, [1.28 * S, 0.17 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Front Observation Window Bay (+X side)
    const winBotU = 0.84 / 2.58;
    const wallZAtWin = wallFrontZ * (1 - (1 - L.wallTaper) * winBotU);
    const winBay = markNamedPart(makeMesh('lab_obs_window_bay', makeRecessedPanel(1.48 * S, 1.06 * S, 0.26 * S, 0.10 * S, 0.16 * S, 0.02 * S), matTrim));
    winBay.position.set(L.winX, L.wallBaseY + 1.38 * S, wallZAtWin + 0.06 * S);
    const winBack = makeMesh('lab_obs_interior_back', makeRoundedBox(1.22 * S, 0.82 * S, 0.03 * S, 0.01 * S, 1, 2.5), matRubber);
    winBack.position.set(L.winX, L.wallBaseY + 1.38 * S, wallZAtWin + 0.05 * S);
    const winHolo = makeMesh('lab_obs_holo_display', makeRoundedBox(0.96 * S, 0.42 * S, 0.03 * S, 0.01 * S, 1, 2.5), matGlow, false);
    winHolo.position.set(L.winX, L.wallBaseY + 1.40 * S, wallZAtWin + 0.09 * S);
    const winGlass = makeMesh('lab_obs_window_glass', makeRoundedBox(1.24 * S, 0.84 * S, 0.025 * S, 0.01 * S, 1, 2.5), matGlass, false);
    winGlass.position.set(L.winX, L.wallBaseY + 1.38 * S, wallZAtWin + 0.15 * S);
    const winMullion = makeMesh('lab_obs_window_mullion', makeRoundedBox(0.06 * S, 0.88 * S, 0.04 * S, 0.01 * S, 1, 2.5), matMetal);
    winMullion.position.set(L.winX, L.wallBaseY + 1.38 * S, wallZAtWin + 0.18 * S);
    animGroup.add(winBay, winBack, winHolo, winGlass, winMullion);

    // 4. Rear Heat Exchanger & Service Hatch (-Z Back 3/4 Polish)
    const rearWallZ = -(wallFrontZ * (1 - (1 - L.wallTaper) * 0.26));
    const heatBank = markNamedPart(makeMesh('lab_rear_heat_exchanger', makeRecessedPanel(1.78 * S, 1.34 * S, 0.26 * S, 0.11 * S, 0.16 * S, 0.02 * S, { upAxis: '-z' }), matTrim));
    heatBank.position.set(-0.48 * S, L.wallBaseY + 1.34 * S, rearWallZ - 0.06 * S);
    animGroup.add(heatBank);

    const louverGeo = makeRoundedBox(1.48 * S, 0.14 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const lv = makeMesh(`lab_rear_louver_${i + 1}`, louverGeo, matMetal);
        lv.position.set(-0.48 * S, L.wallBaseY + (0.98 + i * 0.36) * S, rearWallZ - 0.12 * S);
        lv.rotation.x = 0.22;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    const rearHatch = makeMesh('lab_rear_service_hatch', makeRecessedPanel(0.84 * S, 1.02 * S, 0.22 * S, 0.08 * S, 0.10 * S, 0.018 * S, { upAxis: '-z' }), matMetal);
    rearHatch.position.set(1.06 * S, L.wallBaseY + 1.18 * S, rearWallZ - 0.05 * S);
    animGroup.add(rearHatch);

    const hazardDecalMat = makeCanvasDecal('mat_lab_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262C36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A024';
        for (let x = -h; x < w + h; x += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 28, 0); ctx2d.lineTo(x - 16, h * 0.24); ctx2d.lineTo(x - 44, h * 0.24);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('COOLANT', w * 0.5, h * 0.54, w * 0.82);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('AUX-02', w * 0.5, h * 0.78, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('lab_rear_hatch_decal', rearHatch, hazardDecalMat, [0.56 * S, 0.68 * S], { face: '-z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup });

    // 5. Left Flank (+X) Industrial Coolant / Power Manifold (port_a & port_b)
    const wallLeftX = L.wallW * 0.5 * (1 - (1 - L.wallTaper) * 0.35);
    const manifoldBox = markNamedPart(makeMesh('lab_side_manifold', makeRoundedBox(0.32 * S, 1.18 * S, 1.48 * S, 0.05 * S, 2, 2.45), matTrim));
    manifoldBox.position.set(wallLeftX + 0.08 * S, L.wallBaseY + 0.94 * S, -0.08 * S);
    animGroup.add(manifoldBox);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.07 * S], [0.12 * S, 0.09 * S],
        [0.12 * S, 0.22 * S], [0.17 * S, 0.24 * S], [0.17 * S, 0.29 * S], [0, 0.29 * S]
    ], lodSeg(14, 10));
    const portOffsetsZ = [0.34 * S, -0.50 * S];
    for (let pi = 0; pi < portOffsetsZ.length; pi++) {
        const pz = portOffsetsZ[pi];
        const portMesh = makeMesh(`lab_pipe_flange_${pi === 0 ? 'a' : 'b'}`, flangeGeo, matBrass);
        portMesh.position.set(wallLeftX + 0.18 * S, L.wallBaseY + 0.88 * S, pz);
        portMesh.rotation.z = -Math.PI * 0.5;
        animGroup.add(portMesh);
        const riser = makeMesh(`lab_manifold_riser_${pi === 0 ? 'a' : 'b'}`, makeTaperedTube([
            [wallLeftX + 0.12 * S, L.wallBaseY + 1.46 * S, pz],
            [wallLeftX + 0.12 * S, L.roofTopY - 0.32 * S, pz],
            [wallLeftX - 0.16 * S, L.roofTopY - 0.18 * S, pz]
        ], 0.065 * S, lodSeg(10, 6), lodSeg(10, 8)), matMetal);
        animGroup.add(riser);
    }
    flangeGeo.dispose();

    // 6. Energy Core Pivot (Asymmetric -X Cryo-Reactor Annex OR Compact Dorsal Containment Bay)
    let corePivot;
    if (hasReactorAnnex) {
        const annexPadGeo = makeLatheProfile([
            [0, 0], [L.rReactor + 0.26 * S, 0], [L.rReactor + 0.24 * S, L.plinthH - 0.015 * S], [0, L.plinthH - 0.015 * S]
        ], lodSeg(16, 12));
        const annexPad = makeMesh('lab_reactor_pad', annexPadGeo, matPlinth);
        annexPad.position.set(L.reactorX, 0, L.reactorZ);
        animGroup.add(annexPad);

        const reactorBaseGeo = makeLatheProfile([
            [0, 0], [L.rReactor + 0.08 * S, 0], [L.rReactor + 0.06 * S, 0.34 * S],
            [L.rReactor - 0.02 * S, 0.42 * S], [L.rReactor - 0.02 * S, 0.96 * S],
            [L.rReactor + 0.06 * S, 1.04 * S], [L.rReactor + 0.04 * S, 1.16 * S], [0, 1.16 * S]
        ], lodSeg(16, 12));
        const reactorBase = markNamedPart(makeMesh('lab_cryo_reactor_base', reactorBaseGeo, matTrim));
        reactorBase.position.set(L.reactorX, L.plinthH - 0.04 * S, L.reactorZ);
        animGroup.add(reactorBase);

        const domeGeo = makeLatheProfile([
            [0, 0], [L.rReactor - 0.10 * S, 0], [L.rReactor - 0.10 * S, 0.56 * S],
            [L.rReactor - 0.18 * S, 0.86 * S], [L.rReactor * 0.45, 1.04 * S], [0, 1.10 * S]
        ], lodSeg(16, 12));
        const reactorDome = markNamedPart(makeMesh('lab_cryo_reactor_dome', domeGeo, matGlass, false));
        reactorDome.position.set(L.reactorX, L.plinthH + 1.08 * S, L.reactorZ);
        animGroup.add(reactorDome);

        const topCapGeo = makeLatheProfile([
            [0, 0], [L.rReactor * 0.48, 0], [L.rReactor * 0.52, 0.09 * S], [L.rReactor * 0.30, 0.18 * S], [0, 0.20 * S]
        ], lodSeg(14, 10));
        const reactorCap = makeMesh('lab_cryo_reactor_cap', topCapGeo, matBrass);
        reactorCap.position.set(L.reactorX, L.plinthH + 2.12 * S, L.reactorZ);
        animGroup.add(reactorCap);

        const ribGeo = makeRoundedBox(0.10 * S, 1.14 * S, 0.12 * S, 0.02 * S, 1, 2.5);
        for (let r = 0; r < 4; r++) {
            const ang = (r * Math.PI * 0.5) + Math.PI * 0.25;
            const rib = makeMesh(`lab_reactor_rib_${r + 1}`, ribGeo, matMetal);
            rib.position.set(L.reactorX + Math.cos(ang) * (L.rReactor - 0.05 * S), L.plinthH + 1.56 * S, L.reactorZ + Math.sin(ang) * (L.rReactor - 0.05 * S));
            rib.rotation.y = -ang;
            animGroup.add(rib);
        }
        ribGeo.dispose();

        for (const dz of [-0.24 * S, 0.24 * S]) {
            const conduit = makeMesh(`lab_reactor_conduit_${dz > 0 ? 'f' : 'b'}`, makeTaperedTube([
                [L.reactorX + 0.28 * S, L.plinthH + 1.88 * S, L.reactorZ + dz],
                [L.reactorX + 0.54 * S, L.plinthH + 2.02 * S, L.reactorZ + dz],
                [-(L.wallW * 0.44), L.plinthH + 1.92 * S, L.reactorZ + dz]
            ], 0.075 * S, lodSeg(10, 6), lodSeg(10, 8)), matMetal);
            animGroup.add(conduit);
        }

        corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.reactorX, L.plinthH + 1.56 * S, L.reactorZ], {
            role: 'energy_core', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [-0.04 * S, 0.04 * S] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
        });
        const coreGeo = makeLatheProfile([
            [0, -0.34 * S], [L.rCore, -0.10 * S], [L.rCore, 0.10 * S], [0, 0.34 * S]
        ], lodSeg(12, 8));
        const coreMesh = markNamedPart(makeMesh('lab_energy_core', coreGeo, matGlow, false));
        corePivot.add(coreMesh);
    } else {
        const skylightFrame = markNamedPart(makeMesh('lab_dorsal_core_housing', makeRoundedBox(1.06 * S, 0.22 * S, 1.06 * S, 0.05 * S, 2, 2.45), matMetal));
        skylightFrame.position.set(-L.wallW * 0.22, L.roofTopY + 0.09 * S, 0.24 * S);
        const skylightDome = makeMesh('lab_dorsal_core_glass', makeLatheProfile([
            [0, 0], [0.40 * S, 0], [0.36 * S, 0.20 * S], [0.18 * S, 0.30 * S], [0, 0.33 * S]
        ], lodSeg(14, 10)), matGlass, false);
        skylightDome.position.set(-L.wallW * 0.22, L.roofTopY + 0.18 * S, 0.24 * S);
        animGroup.add(skylightFrame, skylightDome);

        corePivot = mountPivotAtLocal('core_pivot', animGroup, [-L.wallW * 0.22, L.roofTopY + 0.28 * S, 0.24 * S], {
            role: 'energy_core', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [-0.03 * S, 0.03 * S] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.8 }
        });
        const coreMesh = markNamedPart(makeMesh('lab_energy_core', makeLatheProfile([
            [0, -0.14 * S], [0.20 * S, 0], [0, 0.14 * S]
        ], lodSeg(12, 8)), matGlow, false));
        corePivot.add(coreMesh);
    }

    // 7. Rooftop Static HVAC, Skylight & Aviation Beacon (strictly below radarPivotY - 0.12*S)
    const hvac1 = makeMesh('lab_roof_hvac_1', makeRecessedPanel(0.92 * S, 0.32 * S, 0.68 * S, 0.08 * S, 0.08 * S, 0.02 * S, { upAxis: '+y' }), matMetal);
    hvac1.position.set(-L.wallW * 0.24, L.roofTopY + 0.16 * S, -0.78 * S);
    const hvac2 = makeMesh('lab_roof_hvac_2', makeRoundedBox(0.76 * S, 0.24 * S, 0.56 * S, 0.04 * S, 2, 2.5), matTrim);
    hvac2.position.set(L.wallW * 0.20, L.roofTopY + 0.12 * S, 0.72 * S);
    const beaconBase = makeMesh('lab_beacon_mast', makeRoundedBox(0.14 * S, 0.24 * S, 0.14 * S, 0.03 * S, 1, 2.5), matMetal);
    beaconBase.position.set(L.wallW * 0.36, L.roofTopY + 0.12 * S, 1.02 * S);
    const beaconBulb = markNamedPart(makeMesh('lab_roof_beacon', makeLatheProfile([
        [0, 0], [0.075 * S, 0.02 * S], [0.075 * S, 0.12 * S], [0, 0.16 * S]
    ], lodSeg(12, 8)), matBeacon, false));
    beaconBulb.position.set(L.wallW * 0.36, L.roofTopY + 0.22 * S, 1.02 * S);
    animGroup.add(hvac1, hvac2, beaconBase, beaconBulb);

    // 8. Rooftop 360-Deg Rotary Radar Assembly (rotor_pivot)
    const radarPedGeo = makeLatheProfile([
        [0, 0], [0.56 * S, 0], [0.52 * S, 0.16 * S], [0.38 * S, 0.24 * S],
        [0.36 * S, 0.48 * S], [0.42 * S, 0.56 * S], [0, 0.56 * S]
    ], lodSeg(14, 10));
    const radarPedestal = markNamedPart(makeMesh('lab_radar_pedestal', radarPedGeo, matTrim));
    radarPedestal.position.set(L.radarX, L.roofTopY - 0.02 * S, L.radarZ);
    animGroup.add(radarPedestal);

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [L.radarX, L.radarPivotY, L.radarZ], {
        role: 'radar_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });

    const radarHub = markNamedPart(makeMesh('lab_radar_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.32 * S, 0.46 * S, 0.06 * S, 2, 2.45)), matHull));
    radarHub.position.set(0, 0.14 * S, 0);
    const hubRing = makeMesh('lab_radar_slew_ring', makeLatheProfile([
        [0, 0], [0.32 * S, 0], [0.32 * S, 0.08 * S], [0, 0.08 * S]
    ], lodSeg(14, 10)), matBrass);
    hubRing.position.set(0, -0.02 * S, 0);
    rotorPivot.add(radarHub, hubRing);

    if (hasRadarArray) {
        const dishTiltGroup = makeOffsetGroup(rotorPivot, 'radar_dish_offset', [-0.46, 0, 0], [0, 0.48 * S, 0.04 * S]);
        const dishGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0.02 * S], [0.54 * S, 0.12 * S], [L.rDish, 0.30 * S],
            [L.rDish + 0.04 * S, 0.34 * S], [L.rDish - 0.04 * S, 0.36 * S],
            [0.50 * S, 0.18 * S], [0.18 * S, 0.09 * S], [0, 0.08 * S]
        ], lodSeg(18, 12));
        const dishMesh = markNamedPart(makeMesh('lab_radar_dish', dishGeo, matHull));
        dishMesh.rotation.x = Math.PI * 0.5;
        const dishTrim = makeMesh('lab_radar_dish_collar', makeLatheProfile([
            [0, -0.10 * S], [0.22 * S, -0.10 * S], [0.20 * S, 0.04 * S], [0, 0.04 * S]
        ], lodSeg(12, 8)), matTrim);
        dishTrim.rotation.x = Math.PI * 0.5;
        const feedMast = makeMesh('lab_radar_feed_mast', makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.032 * S, 0.50 * S], [0.075 * S, 0.54 * S], [0, 0.60 * S]
        ], lodSeg(10, 8)), matBrass);
        feedMast.rotation.x = Math.PI * 0.5;
        const feedTip = makeMesh('lab_radar_emitter_tip', makeLatheProfile([
            [0, 0], [0.06 * S, 0.03 * S], [0, 0.09 * S]
        ], lodSeg(10, 8)), matGlow, false);
        feedTip.position.set(0, 0, 0.58 * S);
        feedTip.rotation.x = Math.PI * 0.5;
        dishTiltGroup.add(dishMesh, dishTrim, feedMast, feedTip);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `radar_yoke_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.22 * S, 0.22 * S, 0],
                [sgn * 0.22 * S, 0.46 * S, 0.02 * S],
                0.042 * S, matMetal, { parent: rotorPivot, embed: 0.03 * S }
            );
        }
        const counterweight = makeMesh('lab_radar_counterweight', makeRoundedBox(0.36 * S, 0.22 * S, 0.26 * S, 0.04 * S, 2, 2.45), matBand);
        counterweight.position.set(0, 0.28 * S, -0.26 * S);
        rotorPivot.add(counterweight);
    } else {
        const scannerCap = markNamedPart(makeMesh('lab_scanner_dome', makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.26 * S, 0.16 * S], [0.16 * S, 0.26 * S], [0, 0.28 * S]
        ], lodSeg(14, 10)), matBand));
        scannerCap.position.set(0, 0.28 * S, 0);
        const scannerEye = makeMesh('lab_scanner_lens', makeRoundedBox(0.24 * S, 0.10 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
        scannerEye.position.set(0, 0.36 * S, 0.24 * S);
        rotorPivot.add(scannerCap, scannerEye);
    }

    // 9. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, wallFrontZ + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [-L.wallW * 0.20, L.roofTopY + 0.08 * S, 0.30 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [wallLeftX + 0.47 * S, L.wallBaseY + 0.88 * S, portOffsetsZ[0]], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [wallLeftX + 0.47 * S, L.wallBaseY + 0.88 * S, portOffsetsZ[1]], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, plinthDeck], { name: 'col_lab_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([mainHull, roofCap, airlock, manifoldBox], { name: 'col_lab_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotorPivot, { name: 'col_lab_radar', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}