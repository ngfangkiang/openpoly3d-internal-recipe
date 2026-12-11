// Asset: submersible_moonpool_dock | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Archetype: 16D_world_landmark (static_diorama) | Asymmetric Deep-Sea Moonpool Launch Facility
// Features: Open Moonpool Basin, Overhead Gantry & Spreader Hoist, Port Control & Comms Spire

export const meta = {
    id: 'submersible_moonpool_dock',
    name: 'Submersible Moonpool Dock',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'marine_dock'],
    sceneTags: ['landmark', 'port', 'dock', 'moonpool', 'submersible', 'gantry', 'industrial', 'maritime'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_industrial', options: ['naval_industrial', 'arctic_research', 'abyssal_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.05 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        hasUmbilicalSkid: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Naval Industrial Dock', values: { colorway: 'naval_industrial', accentColor: '', spireRatio: 1.0, hasFloodlights: true, hasUmbilicalSkid: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimalist Mooring Bay', values: { colorway: 'arctic_research', accentColor: '', spireRatio: 0.92, hasFloodlights: false, hasUmbilicalSkid: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Deep-Sea Flagship Dock', values: { colorway: 'abyssal_orange', accentColor: '', spireRatio: 1.15, hasFloodlights: true, hasUmbilicalSkid: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Operations Bay', values: { colorway: 'naval_industrial', accentColor: '#00E5FF', spireRatio: 1.05, hasFloodlights: true, hasUmbilicalSkid: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Quay Arctic Dock', values: { colorway: 'arctic_research', accentColor: '#FF9E2C', spireRatio: 0.95, hasFloodlights: true, hasUmbilicalSkid: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['deep_sea_research_submersible', 'harbor_gantry_crane', 'offshore_helipad_platform', 'maritime_navigation_buoy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_industrial', 'arctic_research', 'abyssal_orange'], 'naval_industrial');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.18, 1.0);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const hasUmbilicalSkid = options.hasUmbilicalSkid !== undefined ? Boolean(options.hasUmbilicalSkid) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasFloodlights, hasUmbilicalSkid, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_industrial: { concrete: '#7A828E', hull: '#465466', gantry: '#E0A12E', dark: '#2E343D', metal: '#B8C4D0', water: '#1D7C96', glow: '#00E5FF', beacon: '#FF5A36' },
        arctic_research: { concrete: '#CBD5DF', hull: '#2F6FD6', gantry: '#D9483B', dark: '#303945', metal: '#C6D2DC', water: '#2A95B8', glow: '#5CE6FF', beacon: '#FF9E2C' },
        abyssal_orange: { concrete: '#6C727A', hull: '#3B424C', gantry: '#E66A2C', dark: '#242930', metal: '#B0BAC4', water: '#16697A', glow: '#FF9E2C', beacon: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_industrial;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        baseW: 15.2 * S,
        baseD: 17.2 * S,
        baseH: 0.82 * S,
        dockW: 14.0 * S,
        dockD: 16.0 * S,
        dockH: 2.38 * S,
        poolW: 6.2 * S,
        poolD: 8.6 * S,
        gantryH: 10.6 * S * spireRatio,
        gantrySpanX: 11.2 * S,
        towerW: 3.6 * S,
        towerD: 4.6 * S,
        towerBaseH: 4.2 * S,
        cabinH: 3.6 * S,
        penthouseH: 2.4 * S,
        spireH: 13.4 * S * spireRatio,
        rBollard: 0.24 * S,
        rTank: 0.72 * S,
        rReel: 0.96 * S,
        rBeacon: 0.34 * S,
        rCable: 0.055 * S
    });

    const baseTopY = L.baseH;
    const deckTopY = baseTopY + L.dockH - 0.04 * S;
    const pierW = (L.dockW - L.poolW) * 0.5;
    const pierCenterX = L.poolW * 0.5 + pierW * 0.5;
    const apronD = (L.dockD - L.poolD) * 0.5;
    const apronCenterZ = L.poolD * 0.5 + apronD * 0.5;
    const gantryTopY = deckTopY + L.gantryH;
    const towerX = pierCenterX - 0.05 * S;
    const towerZ = -4.95 * S;

    const matConcrete = makeMat('mat_dock_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone' });
    const matHull = makeMat('mat_dock_hull', 'primary_surface', { color: pal.hull, roughness: 0.52, metalness: 0.22, microTexture: true, microKind: 'panel_lines' });
    const matGantry = makeMat('mat_dock_gantry', 'secondary_trim', { color: pal.gantry, roughness: 0.42, metalness: 0.18 });
    const matDark = makeMat('mat_dock_dark', 'stone_mineral', { color: pal.dark, roughness: 0.82, metalness: 0.14 });
    const matMetal = makeMat('mat_dock_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matRubber = makeMat('mat_dock_rubber', 'secondary_trim', { color: '#23272E', roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber' });
    const matGlass = makeMat('mat_dock_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.58, depthWrite: false });
    const matWater = makeMat('mat_dock_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.36 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10, nightEmissive: glowHex, nightEmissiveIntensity: 0.36, nightUseAccent: true
    });
    const matGlow = makeMat('mat_dock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_dock_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.45, nightEmissive: pal.beacon, nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_industrial;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_concrete) matByName.mat_dock_concrete.color.set(p.concrete);
        if (matByName.mat_dock_hull) matByName.mat_dock_hull.color.set(p.hull);
        if (matByName.mat_dock_gantry) matByName.mat_dock_gantry.color.set(p.gantry);
        if (matByName.mat_dock_dark) matByName.mat_dock_dark.color.set(p.dark);
        if (matByName.mat_dock_metal) matByName.mat_dock_metal.color.set(p.metal);
        if (matByName.mat_dock_water) {
            matByName.mat_dock_water.color.set(p.water);
            setDayEmissive(matByName.mat_dock_water, g, 0.10);
            setNightEmissive(matByName.mat_dock_water, g, 0.36);
        }
        if (matByName.mat_dock_glow) {
            matByName.mat_dock_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_glow, g, 0.32);
            setNightEmissive(matByName.mat_dock_glow, g, 1.65);
        }
        if (matByName.mat_dock_beacon) {
            matByName.mat_dock_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_dock_beacon, p.beacon, 0.45);
            setNightEmissive(matByName.mat_dock_beacon, p.beacon, 1.85);
        }
    });

    // 1. Caisson Foundation & Open Moonpool Quay Deck
    const basePlinth = markNamedPart(makeMesh('dock_caisson_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.14 * S, 2, 2.5), matDark));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(pierW, L.dockH, L.dockD, 0.14 * S, 2, 2.5));
    const pierL = markNamedPart(makeMesh('dock_pier_port', pierGeo, matConcrete));
    pierL.position.set(pierCenterX, baseTopY + L.dockH * 0.5 - 0.04 * S, 0);
    const pierR = markNamedPart(makeMesh('dock_pier_starboard', pierGeo, matConcrete));
    pierR.position.set(-pierCenterX, baseTopY + L.dockH * 0.5 - 0.04 * S, 0);
    animGroup.add(pierL, pierR);
    pierGeo.dispose();

    const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poolW + 0.08 * S, L.dockH - 0.06 * S, apronD - 0.06 * S, 0.12 * S, 2, 2.5));
    const apronFront = markNamedPart(makeMesh('dock_apron_front', apronGeo, matConcrete));
    apronFront.position.set(0, baseTopY + (L.dockH - 0.06 * S) * 0.5 - 0.04 * S, apronCenterZ - 0.02 * S);
    const quayRear = markNamedPart(makeMesh('dock_quay_rear', apronGeo, matConcrete));
    quayRear.position.set(0, baseTopY + (L.dockH - 0.06 * S) * 0.5 - 0.04 * S, -apronCenterZ + 0.02 * S);
    animGroup.add(apronFront, quayRear);
    apronGeo.dispose();

    // Moonpool Basin Interior, Water Surface, Coping Rim & Rubber Fenders
    const basinFloor = makeMesh('moonpool_basin_floor', makeRoundedBox(L.poolW + 0.12 * S, 0.24 * S, L.poolD + 0.12 * S, 0.04 * S, 1, 2.5), matDark);
    basinFloor.position.set(0, baseTopY + 0.10 * S, 0);
    const waterSurface = markNamedPart(makeMesh('water_surface', makeRoundedBox(L.poolW + 0.08 * S, 0.16 * S, L.poolD + 0.08 * S, 0.03 * S, 1, 2.5), matWater, false));
    waterSurface.position.set(0, baseTopY + 1.05 * S, 0);
    animGroup.add(basinFloor, waterSurface);

    const copingLongGeo = makeRoundedBox(0.38 * S, 0.18 * S, L.poolD + 0.68 * S, 0.04 * S, 1, 2.5);
    const copingEndGeo = makeRoundedBox(L.poolW - 0.06 * S, 0.14 * S, 0.36 * S, 0.04 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cLong = makeMesh(`moonpool_coping_${sx > 0 ? 'l' : 'r'}`, copingLongGeo, matGantry);
        cLong.position.set(sx * (L.poolW * 0.5 + 0.14 * S), deckTopY + 0.07 * S, 0);
        animGroup.add(cLong);
        const guideLight = makeMesh(`moonpool_guide_light_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.16 * S, L.poolD - 0.9 * S, 0.03 * S, 1, 2.5), matGlow, false);
        guideLight.position.set(sx * (L.poolW * 0.5 - 0.03 * S), baseTopY + 1.38 * S, 0);
        animGroup.add(guideLight);
    }
    for (const sz of [-1, 1]) {
        const cEnd = makeMesh(`moonpool_coping_${sz > 0 ? 'f' : 'b'}`, copingEndGeo, matGantry);
        cEnd.position.set(0, deckTopY + 0.05 * S, sz * (L.poolD * 0.5 + 0.14 * S));
        animGroup.add(cEnd);
    }
    copingLongGeo.dispose(); copingEndGeo.dispose();

    const fenderGeo = makeRoundedBox(0.28 * S, 0.85 * S, 0.62 * S, 0.09 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const [fi, fz] of [-2.8 * S, 0, 2.8 * S].entries()) {
            const fender = makeMesh(`moonpool_fender_${sx > 0 ? 'l' : 'r'}_${fi + 1}`, fenderGeo, matRubber);
            fender.position.set(sx * (L.poolW * 0.5 - 0.08 * S), deckTopY - 0.72 * S, fz);
            animGroup.add(fender);
        }
    }
    fenderGeo.dispose();

    // Front Entry Access Steps & Cast-Iron Mooring Bollards
    const step1 = makeMesh('dock_entry_step_lower', makeRoundedBox(4.2 * S, 0.92 * S, 1.35 * S, 0.08 * S, 1, 2.5), matConcrete);
    step1.position.set(0, baseTopY + 0.44 * S, L.dockD * 0.5 + 0.58 * S);
    const step2 = makeMesh('dock_entry_step_upper', makeRoundedBox(3.7 * S, 1.72 * S, 0.72 * S, 0.08 * S, 1, 2.5), matConcrete);
    step2.position.set(0, baseTopY + 0.84 * S, L.dockD * 0.5 + 0.24 * S);
    animGroup.add(step1, step2);

    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.45, 0], [L.rBollard * 1.45, 0.12 * S],
        [L.rBollard * 0.92, 0.18 * S], [L.rBollard * 0.86, 0.62 * S],
        [L.rBollard * 1.18, 0.68 * S], [L.rBollard * 1.18, 0.82 * S], [0, 0.86 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const [bi, bz] of [6.4 * S, 1.4 * S, -6.4 * S].entries()) {
            const bol = makeMesh(`dock_bollard_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, bollardGeo, matDark);
            bol.position.set(sx * (L.dockW * 0.5 - 0.78 * S), deckTopY - 0.03 * S, bz);
            animGroup.add(bol);
        }
    }
    bollardGeo.dispose();

    // 2. Overhead Moonpool Launch Gantry, Bridge & Submersible Hoist Spreader
    const colFootGeo = makeRoundedBox(1.18 * S, 0.58 * S, 1.18 * S, 0.08 * S, 1, 2.5);
    const colShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, L.gantryH, 0.76 * S, 0.09 * S, 2, 2.5, 0.84));
    const colPositions = [
        ['l_f', pierCenterX - 0.38 * S, 3.05 * S],
        ['l_b', pierCenterX - 0.38 * S, -1.65 * S],
        ['r_f', -(pierCenterX - 0.38 * S), 3.05 * S],
        ['r_b', -(pierCenterX - 0.38 * S), -1.65 * S]
    ];
    for (const [tag, cx, cz] of colPositions) {
        const foot = makeMesh(`gantry_foot_${tag}`, colFootGeo, matDark);
        foot.position.set(cx, deckTopY + 0.25 * S, cz);
        const col = markNamedPart(makeMesh(`gantry_column_${tag}`, colShaftGeo, matGantry));
        col.position.set(cx, deckTopY + L.gantryH * 0.5 - 0.06 * S, cz);
        animGroup.add(foot, col);
    }
    colFootGeo.dispose(); colShaftGeo.dispose();

    const colX = pierCenterX - 0.38 * S;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const px = sx * colX;
        makeStrutBetween(`gantry_brace_diag1_${sideTag}`, [px, deckTopY + 0.8 * S, 3.05 * S], [px, deckTopY + L.gantryH * 0.52, -1.65 * S], 0.16 * S, matDark, { embed: 0.06 * S, parent: animGroup });
        makeStrutBetween(`gantry_brace_diag2_${sideTag}`, [px, deckTopY + 0.8 * S, -1.65 * S], [px, deckTopY + L.gantryH * 0.52, 3.05 * S], 0.16 * S, matDark, { embed: 0.06 * S, parent: animGroup });
        makeStrutBetween(`gantry_side_tie_${sideTag}`, [px, deckTopY + L.gantryH * 0.52, 3.05 * S], [px, deckTopY + L.gantryH * 0.52, -1.65 * S], 0.22 * S, matHull, { embed: 0.08 * S, parent: animGroup });
    }

    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gantrySpanX, 1.38 * S, 0.86 * S, 0.10 * S, 2, 2.5));
    const girderF = markNamedPart(makeMesh('gantry_bridge_front', girderGeo, matGantry));
    girderF.position.set(0, gantryTopY + 0.45 * S, 2.95 * S);
    const girderB = markNamedPart(makeMesh('gantry_bridge_rear', girderGeo, matGantry));
    girderB.position.set(0, gantryTopY + 0.45 * S, -1.55 * S);
    animGroup.add(girderF, girderB);
    girderGeo.dispose();

    const endBeamGeo = makeRoundedBox(0.92 * S, 1.18 * S, 5.45 * S, 0.08 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const endBeam = makeMesh(`gantry_end_carriage_${sx > 0 ? 'l' : 'r'}`, endBeamGeo, matHull);
        endBeam.position.set(sx * colX, gantryTopY + 0.42 * S, 0.70 * S);
        animGroup.add(endBeam);
    }
    endBeamGeo.dispose();

    // 512px Marine Dock Signage Plaque on Front Gantry Fascia
    const matSign = makeCanvasDecal('mat_dock_signage', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.gantry;
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 + 4, 24);
            ctx2d.lineTo(i * 44 - 18, 24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(12, 32, w - 24, h - 44);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MOONPOOL BAY 04', w * 0.5, h * 0.54, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('DSRV LAUNCH & RECOVERY', w * 0.5, h * 0.80, w - 72);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('dock_gantry_sign_plaque', girderF, matSign, [4.6 * S, 1.12 * S], { face: '+z', surfaceOffset: 0.020 * S, parent: animGroup });

    // Overhead Winch Trolley, Twin Hoist Cables & Submersible Spreader Claw
    const trolleyBridge = markNamedPart(makeMesh('gantry_hoist_trolley', makeRoundedBox(2.8 * S, 0.92 * S, 5.1 * S, 0.10 * S, 2, 2.5), matHull));
    trolleyBridge.position.set(0, gantryTopY + 1.38 * S, 0.70 * S);
    const winchDrumGeo = makeLatheProfile([
        [0, -0.82 * S], [0.58 * S, -0.82 * S], [0.58 * S, -0.70 * S],
        [0.44 * S, -0.66 * S], [0.44 * S, 0.66 * S], [0.58 * S, 0.70 * S],
        [0.58 * S, 0.82 * S], [0, 0.82 * S]
    ], 14);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('gantry_winch_drum', winchDrumGeo, matMetal);
    winchDrum.position.set(0, gantryTopY + 1.10 * S, 0.70 * S);
    animGroup.add(trolleyBridge, winchDrum);
    winchDrumGeo.dispose();

    const spreaderY = deckTopY + 5.1 * S;
    const spreaderBeam = markNamedPart(makeMesh('hoist_spreader_beam', makeRoundedBox(3.4 * S, 0.52 * S, 1.35 * S, 0.08 * S, 2, 2.5), matGantry));
    spreaderBeam.position.set(0, spreaderY, 0.70 * S);
    animGroup.add(spreaderBeam);

    const clawGeo = makeRoundedBox(0.42 * S, 0.95 * S, 0.48 * S, 0.06 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`hoist_cable_${sx > 0 ? 'l' : 'r'}`, [sx * 0.95 * S, gantryTopY + 1.05 * S, 0.70 * S], [sx * 0.95 * S, spreaderY + 0.18 * S, 0.70 * S], L.rCable, matMetal, { embed: 0.05 * S, parent: animGroup });
        const claw = makeMesh(`hoist_latch_claw_${sx > 0 ? 'l' : 'r'}`, clawGeo, matDark);
        claw.position.set(sx * 1.28 * S, spreaderY - 0.58 * S, 0.70 * S);
        animGroup.add(claw);
    }
    clawGeo.dispose();

    // 3. Hero Asymmetry: Port-Side (+X) Control Tower, Recessed Vestibule & Hydrophone Comms Spire
    const towerBaseY = deckTopY + L.towerBaseH * 0.5 - 0.04 * S;
    const towerLower = markNamedPart(makeMesh('control_tower_base', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerBaseH, L.towerD, 0.12 * S, 2, 2.5)), matHull));
    towerLower.position.set(towerX, towerBaseY, towerZ);
    animGroup.add(towerLower);

    // Recessed Entry Vestibule (+Z facade of Control Tower, anti-BLIND_SEALED_DOOR)
    const entryVestibule = markNamedPart(makeMesh('tower_entry_vestibule', makeRecessedPanel(1.65 * S, 2.35 * S, 0.58 * S, 0.22 * S, 0.36 * S, 0.05 * S), matDark));
    entryVestibule.position.set(towerX, deckTopY + 1.18 * S, towerZ + L.towerD * 0.5 + 0.08 * S);
    const doorVisor = makeMesh('tower_entry_canopy', makeRoundedBox(2.05 * S, 0.22 * S, 0.92 * S, 0.05 * S, 1, 2.5), matGantry);
    doorVisor.position.set(towerX, deckTopY + 2.52 * S, towerZ + L.towerD * 0.5 + 0.32 * S);
    animGroup.add(entryVestibule, doorVisor);

    // Cantilevered Mid Observation Cabin + Support Knee-Braces
    const cabinBaseY = deckTopY + L.towerBaseH - 0.06 * S;
    const cabinW = L.towerW + 0.85 * S;
    const cabinD = L.towerD + 0.65 * S;
    const towerCabin = markNamedPart(makeMesh('control_tower_cabin', bakeConvexEdgeHighlight(makeRoundedBox(cabinW, L.cabinH, cabinD, 0.14 * S, 2, 2.5, 1.04)), matHull));
    towerCabin.position.set(towerX - 0.28 * S, cabinBaseY + L.cabinH * 0.5, towerZ + 0.12 * S);
    animGroup.add(towerCabin);

    for (const sz of [-1.45 * S, 1.55 * S]) {
        makeStrutBetween(`cabin_knee_brace_${sz > 0 ? 'f' : 'b'}`, [towerX - L.towerW * 0.45, cabinBaseY - 1.35 * S, towerZ + sz], [towerX - cabinW * 0.52, cabinBaseY + 0.15 * S, towerZ + sz], 0.15 * S, matDark, { embed: 0.06 * S, parent: animGroup });
    }

    // Recessed Control Cabin Viewport Bays (+Z Front & -X Moonpool-Facing)
    const winFront = makeMesh('cabin_viewport_front', makeRecessedPanel(cabinW - 0.85 * S, 1.45 * S, 0.34 * S, 0.18 * S, 0.20 * S, 0.04 * S), matDark);
    winFront.position.set(towerX - 0.28 * S, cabinBaseY + L.cabinH * 0.54, towerZ + 0.12 * S + cabinD * 0.5 + 0.04 * S);
    const glassFront = makeMesh('cabin_glass_front', makeRoundedBox(cabinW - 1.24 * S, 1.08 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlass, false);
    glassFront.position.set(towerX - 0.28 * S, cabinBaseY + L.cabinH * 0.54, towerZ + 0.12 * S + cabinD * 0.5 + 0.12 * S);
    const glowStripFront = makeMesh('cabin_console_glow_front', makeRoundedBox(cabinW - 1.48 * S, 0.22 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
    glowStripFront.position.set(towerX - 0.28 * S, cabinBaseY + L.cabinH * 0.38, towerZ + 0.12 * S + cabinD * 0.5 + 0.02 * S);

    const winPool = makeMesh('cabin_viewport_pool', makeRecessedPanel(0.34 * S, 1.45 * S, cabinD - 0.95 * S, 0.18 * S, 0.20 * S, 0.04 * S, { upAxis: '-x' }), matDark);
    winPool.position.set(towerX - 0.28 * S - cabinW * 0.5 - 0.04 * S, cabinBaseY + L.cabinH * 0.54, towerZ + 0.12 * S);
    const glassPool = makeMesh('cabin_glass_pool', makeRoundedBox(0.08 * S, 1.08 * S, cabinD - 1.32 * S, 0.02 * S, 1, 2.5), matGlass, false);
    glassPool.position.set(towerX - 0.28 * S - cabinW * 0.5 - 0.12 * S, cabinBaseY + L.cabinH * 0.54, towerZ + 0.12 * S);
    animGroup.add(winFront, glassFront, glowStripFront, winPool, glassPool);

    // Upper Radar Penthouse & Tapered Hydrophone Comms Spire (24–34m Landmark Crown)
    const penthouseBaseY = cabinBaseY + L.cabinH - 0.06 * S;
    const penthouse = markNamedPart(makeMesh('control_tower_penthouse', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW - 0.55 * S, L.penthouseH, L.towerD - 0.85 * S, 0.12 * S, 2, 2.5, 0.92)), matConcrete));
    penthouse.position.set(towerX - 0.15 * S, penthouseBaseY + L.penthouseH * 0.5, towerZ);
    const roofCornice = makeMesh('penthouse_roof_cornice', makeRoundedBox(L.towerW - 0.25 * S, 0.26 * S, L.towerD - 0.55 * S, 0.06 * S, 1, 2.5), matGantry);
    roofCornice.position.set(towerX - 0.15 * S, penthouseBaseY + L.penthouseH - 0.06 * S, towerZ);
    animGroup.add(penthouse, roofCornice);

    const spireBaseY = penthouseBaseY + L.penthouseH - 0.04 * S;
    const spireX = towerX - 0.15 * S;
    const spireMast = markNamedPart(makeMesh('comms_hydrophone_spire', bakeConvexEdgeHighlight(makeRoundedBox(1.25 * S, L.spireH, 1.25 * S, 0.12 * S, 2, 2.5, 0.28)), matMetal));
    spireMast.position.set(spireX, spireBaseY + L.spireH * 0.5, towerZ);
    animGroup.add(spireMast);

    const spireRibbonGeo = wrapRibbonOnSurface((y, t) => (0.72 * S) * (1 - 0.66 * t) + 0.06 * S, spireBaseY + 1.0 * S, spireBaseY + L.spireH - 1.2 * S, {
        turns: 2.0, samples: 28, thickness: 0.09 * S, width: 0.22 * S, embed: 0.02 * S
    });
    const spireRibbon = markNamedPart(makeMesh('comms_spire_helical_cable', spireRibbonGeo, matGantry));
    spireRibbon.position.set(spireX, 0, towerZ);
    animGroup.add(spireRibbon);
    spireRibbonGeo.dispose();

    const radarPod = makeMesh('comms_radar_radome', makeRoundedBox(1.35 * S, 0.88 * S, 0.96 * S, 0.18 * S, 2, 2.4), matConcrete);
    radarPod.position.set(spireX, spireBaseY + L.spireH * 0.42, towerZ + 0.65 * S);
    const crossBar1 = makeMesh('comms_antenna_bar_lower', makeRoundedBox(3.4 * S, 0.18 * S, 0.18 * S, 0.04 * S, 1, 2.5), matMetal);
    crossBar1.position.set(spireX, spireBaseY + L.spireH * 0.66, towerZ);
    const crossBar2 = makeMesh('comms_antenna_bar_upper', makeRoundedBox(2.2 * S, 0.16 * S, 0.16 * S, 0.04 * S, 1, 2.5), matMetal);
    crossBar2.position.set(spireX, spireBaseY + L.spireH * 0.84, towerZ);
    const beaconY = spireBaseY + L.spireH + L.rBeacon * 0.72;
    const aviationBeacon = markNamedPart(makeMesh('spire_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeacon, false));
    aviationBeacon.position.set(spireX, beaconY, towerZ);
    animGroup.add(radarPod, crossBar1, crossBar2, aviationBeacon);

    // Back-3/4 Rear Utility Exhaust Stacks (always present for rear silhouette depth)
    const stackGeo = makeLatheProfile([
        [0, 0], [0.32 * S, 0], [0.28 * S, 3.6 * S], [0.36 * S, 3.72 * S], [0.36 * S, 3.92 * S], [0, 3.95 * S]
    ], 12);
    for (const [si, sxOff] of [-0.65 * S, 0.65 * S].entries()) {
        const stack = makeMesh(`rear_exhaust_stack_${si + 1}`, stackGeo, matDark);
        stack.position.set(towerX + sxOff, deckTopY - 0.04 * S, towerZ - L.towerD * 0.5 - 0.42 * S);
        animGroup.add(stack);
    }
    stackGeo.dispose();

    // 4. Optional Starboard (-X) Ballast Tanks, Umbilical Cable Reel & Rear Generator Skid
    if (hasUmbilicalSkid) {
        const tankGeo = makeLatheProfile([
            [0, -1.85 * S], [L.rTank * 0.58, -1.78 * S], [L.rTank, -1.42 * S],
            [L.rTank, 1.42 * S], [L.rTank * 0.58, 1.78 * S], [0, 1.85 * S]
        ], 14);
        tankGeo.rotateX(Math.PI * 0.5);
        const chockGeo = makeRoundedBox(1.12 * S, 0.52 * S, 0.34 * S, 0.05 * S, 1, 2.5);
        for (const [ti, tx] of [-(pierCenterX - 0.75 * S), -(pierCenterX + 0.85 * S)].entries()) {
            const tank = markNamedPart(makeMesh(`starboard_ballast_tank_${ti + 1}`, tankGeo, matMetal));
            tank.position.set(tx, deckTopY + L.rTank + 0.24 * S, -4.45 * S);
            animGroup.add(tank);
            for (const cz of [-5.45 * S, -3.45 * S]) {
                const chock = makeMesh(`tank_cradle_${ti + 1}_${cz > -4.5 * S ? 'f' : 'b'}`, chockGeo, matDark);
                chock.position.set(tx, deckTopY + 0.22 * S, cz);
                animGroup.add(chock);
            }
        }
        tankGeo.dispose(); chockGeo.dispose();

        const reelGeo = makeLatheProfile([
            [0, -0.78 * S], [L.rReel, -0.78 * S], [L.rReel, -0.64 * S],
            [L.rReel * 0.74, -0.60 * S], [L.rReel * 0.74, 0.60 * S],
            [L.rReel, 0.64 * S], [L.rReel, 0.78 * S], [0, 0.78 * S]
        ], 14);
        reelGeo.rotateZ(Math.PI * 0.5);
        const umbilicalReel = markNamedPart(makeMesh('starboard_umbilical_reel', reelGeo, matGantry));
        umbilicalReel.position.set(-pierCenterX, deckTopY + L.rReel + 0.28 * S, 1.15 * S);
        const standGeo = makeRoundedBox(0.28 * S, 1.25 * S, 1.25 * S, 0.05 * S, 1, 2.5);
        for (const sx of [-0.90 * S, 0.90 * S]) {
            const stand = makeMesh(`umbilical_stand_${sx > 0 ? 'l' : 'r'}`, standGeo, matDark);
            stand.position.set(-pierCenterX + sx, deckTopY + 0.58 * S, 1.15 * S);
            animGroup.add(stand);
        }
        animGroup.add(umbilicalReel);
        reelGeo.dispose(); standGeo.dispose();

        const rearGen = markNamedPart(makeMesh('rear_generator_skid', makeRecessedPanel(3.6 * S, 1.85 * S, 1.65 * S, 0.22 * S, 0.26 * S, 0.05 * S, { upAxis: '-z' }), matHull));
        rearGen.position.set(-0.65 * S, deckTopY + 0.88 * S, -apronCenterZ - 0.15 * S);
        animGroup.add(rearGen);
    }

    // 5. Optional Corner Quay Floodlight Masts & Gantry Under-Lights
    if (hasFloodlights) {
        const mastGeo = makeRoundedBox(0.32 * S, 4.4 * S, 0.32 * S, 0.05 * S, 1, 2.5, 0.72);
        const headGeo = makeRoundedBox(0.76 * S, 0.42 * S, 0.48 * S, 0.06 * S, 1, 2.5);
        const lensGeo = makeRoundedBox(0.58 * S, 0.24 * S, 0.12 * S, 0.03 * S, 1, 2.5);
        for (const [fx, fz, tag] of [
            [0.86, 0.88, 'l_f'], [-0.86, 0.88, 'r_f'],
            [0.86, -0.88, 'l_b'], [-0.86, -0.88, 'r_b']
        ]) {
            const mast = makeMesh(`dock_flood_mast_${tag}`, mastGeo, matDark);
            placeOnPlinth(mast, fx > 0 ? pierL : pierR, { xRatio: fx > 0 ? 0.55 : -0.55, zRatio: fz, margin: 0.35 * S, embed: 0.06 * S });
            animGroup.add(mast);
            const head = makeMesh(`dock_flood_head_${tag}`, headGeo, matMetal);
            head.position.set(mast.position.x, mast.position.y + 2.24 * S, mast.position.z);
            const lens = makeMesh(`dock_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(mast.position.x - (fx > 0 ? 0.24 * S : -0.24 * S), mast.position.y + 2.18 * S, mast.position.z);
            animGroup.add(head, lens);
        }
        mastGeo.dispose(); headGeo.dispose(); lensGeo.dispose();

        const underPodGeo = makeRoundedBox(1.15 * S, 0.26 * S, 0.42 * S, 0.04 * S, 1, 2.5);
        for (const sz of [2.95 * S, -1.55 * S]) {
            const pod = makeMesh(`gantry_under_light_${sz > 0 ? 'f' : 'b'}`, underPodGeo, matGlow, false);
            pod.position.set(0, gantryTopY - 0.32 * S, sz);
            animGroup.add(pod);
        }
        underPodGeo.dispose();
    }

    // 6. Mandatory Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, baseTopY, L.dockD * 0.5 + 1.35 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addSocket('roof_mount', animGroup, [spireX, beaconY + 0.52 * S, towerZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('custom_dock_berth', animGroup, [0, baseTopY + 1.15 * S, 0.70 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([basePlinth, pierL, pierR, apronFront, quayRear], { name: 'col_dock_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([girderF, girderB, trolleyBridge], { name: 'col_gantry_bridge', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerLower, towerCabin, penthouse, spireMast], { name: 'col_control_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}