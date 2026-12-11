// Asset: ocean_cargo_ship | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'ocean_cargo_ship',
    name: 'Ocean Cargo Ship',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_carrier', 'animated_radar', 'articulated_crane'],
    sceneTags: ['ship', 'cargo_ship', 'container_ship', 'maritime', 'port', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'maritime_red', options: ['maritime_red', 'nordic_navy', 'emerald_freight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 8.4, min: 7.2, max: 9.6, step: 0.6 },
        containerTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasDeckCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Maritime Red Feeder', values: { colorway: 'maritime_red', accentColor: '', hullLength: 8.4, containerTiers: 2, hasDeckCrane: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Coastal', values: { colorway: 'nordic_navy', accentColor: '', hullLength: 7.2, containerTiers: 1, hasDeckCrane: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Panamax Load', values: { colorway: 'maritime_red', accentColor: '', hullLength: 9.6, containerTiers: 3, hasDeckCrane: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harbor Run', values: { colorway: 'nordic_navy', accentColor: '#FF9E2C', hullLength: 8.4, containerTiers: 2, hasDeckCrane: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Emerald Geared Freighter', values: { colorway: 'emerald_freight', accentColor: '#00E5FF', hullLength: 9.0, containerTiers: 1, hasDeckCrane: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_gantry_crane', 'shipping_container_stack', 'harbor_tugboat', 'port_lighthouse_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeStrutBetween, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['maritime_red', 'nordic_navy', 'emerald_freight'], 'maritime_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 7.2, 9.6, 8.4);
    const containerTiers = clampInt(options.containerTiers, 1, 3, 2);
    const hasDeckCrane = options.hasDeckCrane !== undefined ? Boolean(options.hasDeckCrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, containerTiers, hasDeckCrane, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        maritime_red: { hull: '#26384B', lowerHull: '#9E312D', superstr: '#EEF3F7', deck: '#47545E', trim: '#2B313A', funnel: '#C93B4B', crane: '#E09F3E', glow: '#FF9E2C' },
        nordic_navy: { hull: '#1E2D40', lowerHull: '#7F2B2A', superstr: '#F2F6FA', deck: '#4C5663', trim: '#232830', funnel: '#2F6FD6', crane: '#D4A24C', glow: '#00E5FF' },
        emerald_freight: { hull: '#234C43', lowerHull: '#9B3A2E', superstr: '#F3F1E8', deck: '#4B5754', trim: '#252C2B', funnel: '#D4A24C', crane: '#D95B26', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.maritime_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beamW: 2.58 * S,
        halfW: 1.29 * S,
        draftY: 0.58 * S,
        deckY: 1.44 * S,
        focsleY: 1.76 * S,
        bulwarkH: 0.24 * S,
        bridgeZ: -hullLength * 0.29 * S,
        bridgeW: 2.18 * S,
        bridgeD: 1.46 * S,
        bridgeBaseY: 1.44 * S,
        bridgeTopY: 3.16 * S,
        wheelhouseH: 0.68 * S,
        rProp: 0.26 * S,
        rPedestal: 0.20 * S,
        rFunnel: 0.24 * S,
        rMast: 0.055 * S,
        rBollard: 0.052 * S,
        craneZ: 0.42 * S,
        craneX: 0.58 * S,
        contW: 0.66 * S,
        contH: 0.56 * S,
        contL: 1.48 * S,
        containerTiers,
        hasDeckCrane
    });

    const hullRough = clamp(roleProfile.roughnessLadder?.armorOrPaint, 0.28, 0.48, 0.38);
    const matHull = makeMat('mat_ship_hull', 'primary_surface', { color: pal.hull, roughness: hullRough, metalness: 0.14, hdrClearcoat: 0.35, microKind: 'panel_lines' });
    const matLowerHull = makeMat('mat_ship_lower_hull', 'primary_surface', { color: pal.lowerHull, roughness: 0.48, metalness: 0.08, microKind: 'panel_lines' });
    const matSuper = makeMat('mat_ship_superstructure', 'primary_surface', { color: pal.superstr, roughness: 0.36, metalness: 0.08, microKind: 'panel_lines' });
    const matDeck = makeMat('mat_ship_deck', 'secondary_trim', { color: pal.deck, roughness: 0.86, metalness: 0.04, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_ship_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.18 });
    const matSteel = makeMat('mat_ship_steel', 'metal_hardware', { color: '#B4C0CC', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_ship_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matFunnel = makeMat('mat_ship_funnel', 'cloth_accent', { color: pal.funnel, roughness: 0.40, metalness: 0.10 });
    const matCrane = makeMat('mat_ship_crane', 'cloth_accent', { color: pal.crane, roughness: 0.38, metalness: 0.16 });
    const matLifeboat = makeMat('mat_ship_lifeboat', 'cloth_accent', { color: '#E85D2A', roughness: 0.34, metalness: 0.06 });
    const matGlass = makeMat('mat_ship_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });

    const matContA = makeMat('mat_container_orange', 'primary_surface', { color: '#D95B26', roughness: 0.50, metalness: 0.14, microKind: 'panel_lines' });
    const matContB = makeMat('mat_container_blue', 'primary_surface', { color: '#2B6CB0', roughness: 0.50, metalness: 0.14, microKind: 'panel_lines' });
    const matContC = makeMat('mat_container_teal', 'primary_surface', { color: '#2A8C82', roughness: 0.50, metalness: 0.14, microKind: 'panel_lines' });
    const matContD = makeMat('mat_container_ochre', 'primary_surface', { color: '#C89232', roughness: 0.50, metalness: 0.14, microKind: 'panel_lines' });
    const containerMats = [matContA, matContB, matContC, matContD];

    const matCabinGlow = makeMat('mat_ship_cabin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_ship_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.16, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.35, nightEmissive: '#FF3344', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_ship_nav_green', 'emissive_core', {
        color: '#22E57A', roughness: 0.16, metalness: 0.05,
        emissive: '#22E57A', emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: '#22E57A', dayEmissiveIntensity: 0.35, nightEmissive: '#22E57A', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matMastLight = makeMat('mat_ship_mast_light', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.14, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.7 : 0.3,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.3, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.7, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('mat_ship_hull_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MV HORIZON', w * 0.5, h * 0.38, w * 0.88);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.14, h * 0.62, w * 0.72, 10);
        ctx.fillStyle = '#CBD6E2';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('IMO 984210 · MY', w * 0.5, h * 0.82, w * 0.86);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.05 });

    const matSternDecal = makeCanvasDecal('mat_ship_stern_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 56px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MV HORIZON', w * 0.5, h * 0.36, w * 0.90);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('PORT KLANG', w * 0.5, h * 0.74, w * 0.86);
    }, { width: 512, height: 160, roughness: 0.44, metalness: 0.04 });

    const matFunnelCrest = makeCanvasDecal('mat_ship_funnel_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            bgColor: '#1E2A38', primaryColor: '#EEF5FB', accentColor: '#D4A24C', transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12, clipCircle: true });

    const matHelmScreen = makeCanvasDecal('mat_ship_helm_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.52, h * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.52, h * 0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.52);
        ctx.lineTo(w * 0.30 + h * 0.28, h * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('HDG 042°', w * 0.56, h * 0.34, w * 0.40);
        ctx.fillStyle = '#7CE8FF';
        ctx.fillText('SPD 18.4 KT', w * 0.56, h * 0.58, w * 0.40);
        ctx.fillStyle = '#56E39F';
        ctx.fillText('SYS NORMAL', w * 0.56, h * 0.80, w * 0.40);
    }, { width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05, emissive: '#00E5FF', emissiveIntensity: 0.35, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.maritime_red;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ship_hull) matByName.mat_ship_hull.color.set(p.hull);
        if (matByName.mat_ship_lower_hull) matByName.mat_ship_lower_hull.color.set(p.lowerHull);
        if (matByName.mat_ship_superstructure) matByName.mat_ship_superstructure.color.set(p.superstr);
        if (matByName.mat_ship_deck) matByName.mat_ship_deck.color.set(p.deck);
        if (matByName.mat_ship_funnel) matByName.mat_ship_funnel.color.set(p.funnel);
        if (matByName.mat_ship_crane) matByName.mat_ship_crane.color.set(p.crane);
        if (matByName.mat_ship_cabin_glow) {
            matByName.mat_ship_cabin_glow.color.set(gx);
            setDayEmissive(matByName.mat_ship_cabin_glow, gx, 0.12);
            setNightEmissive(matByName.mat_ship_cabin_glow, gx, 1.45);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    function makeHullSection(halfW, keelW, yBot, yTop, bilgeH) {
        return [
            [0, yBot],
            [keelW, yBot + 0.02 * S],
            [halfW * 0.92, yBot + bilgeH],
            [halfW, yTop - 0.08 * S],
            [halfW * 1.02, yTop],
            [0, yTop],
            [-halfW * 1.02, yTop],
            [-halfW, yTop - 0.08 * S],
            [-halfW * 0.92, yBot + bilgeH],
            [-keelW, yBot + 0.02 * S]
        ];
    }

    const lowerHullPath = [
        [0, 0, -L.halfL * 0.90],
        [0, 0, -L.halfL * 0.56],
        [0, 0, 0],
        [0, 0, L.halfL * 0.58],
        [0, 0, L.halfL * 0.88],
        [0, 0, L.halfL * 0.99]
    ];
    const lowerHullStations = [
        { t: 0.0, profile: makeHullSection(L.halfW * 0.68, L.halfW * 0.34, 0.18 * S, L.draftY + 0.02 * S, 0.18 * S) },
        { t: 0.22, profile: makeHullSection(L.halfW * 0.96, L.halfW * 0.72, 0.0, L.draftY + 0.02 * S, 0.24 * S) },
        { t: 0.50, profile: makeHullSection(L.halfW * 0.99, L.halfW * 0.78, 0.0, L.draftY + 0.02 * S, 0.24 * S) },
        { t: 0.78, profile: makeHullSection(L.halfW * 0.88, L.halfW * 0.58, 0.02 * S, L.draftY + 0.02 * S, 0.24 * S) },
        { t: 0.93, profile: makeHullSection(L.halfW * 0.38, L.halfW * 0.14, 0.08 * S, L.draftY + 0.02 * S, 0.22 * S) },
        { t: 1.0, profile: makeHullSection(0.06 * S, 0.02 * S, 0.16 * S, L.draftY + 0.02 * S, 0.14 * S) }
    ];
    const lowerHullGeo = makeLoftSurface(lowerHullPath, lowerHullStations, {
        tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const lowerHullMesh = markNamedPart(makeMesh('hull_lower_red', lowerHullGeo, matLowerHull));
    chassisPivot.add(lowerHullMesh);
    lowerHullGeo.dispose();

    const bulbGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.06 * S], [0.22 * S, 0.22 * S], [0.18 * S, 0.44 * S], [0.09 * S, 0.56 * S], [0, 0.60 * S]
    ], 12);
    bulbGeo.rotateX(Math.PI * 0.5);
    const bulbMesh = makeMesh('bow_bulb', bulbGeo, matLowerHull);
    bulbMesh.position.set(0, 0.24 * S, L.halfL * 0.84);
    chassisPivot.add(bulbMesh);
    bulbGeo.dispose();

    const upperHullPath = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.62],
        [0, 0, 0],
        [0, 0, L.halfL * 0.56],
        [0, 0, L.halfL * 0.84],
        [0, 0, L.halfL * 1.04]
    ];
    const upperHullStations = [
        { t: 0.0, profile: makeHullSection(L.halfW * 0.84, L.halfW * 0.66, L.draftY, L.deckY, 0.22 * S) },
        { t: 0.22, profile: makeHullSection(L.halfW, L.halfW * 0.94, L.draftY, L.deckY, 0.24 * S) },
        { t: 0.50, profile: makeHullSection(L.halfW, L.halfW * 0.96, L.draftY, L.deckY, 0.24 * S) },
        { t: 0.76, profile: makeHullSection(L.halfW * 0.92, L.halfW * 0.82, L.draftY, L.deckY + 0.04 * S, 0.24 * S) },
        { t: 0.90, profile: makeHullSection(L.halfW * 0.56, L.halfW * 0.34, L.draftY, L.focsleY, 0.24 * S) },
        { t: 1.0, profile: makeHullSection(0.08 * S, 0.03 * S, L.draftY + 0.06 * S, L.focsleY + 0.06 * S, 0.20 * S) }
    ];
    const upperHullGeo = makeLoftSurface(upperHullPath, upperHullStations, {
        tubularSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const upperHullMesh = markNamedPart(makeMesh('hull_upper_freeboard', upperHullGeo, matHull));
    chassisPivot.add(upperHullMesh);
    upperHullGeo.dispose();

    const mainDeck = markNamedPart(makeMesh('main_cargo_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.90, 0.08 * S, L.hullLen * 0.76, 0.02 * S, 2, 2.5)), matDeck));
    mainDeck.position.set(0, L.deckY + 0.012 * S, -L.halfL * 0.14);
    chassisPivot.add(mainDeck);

    const focsleDeck = markNamedPart(makeMesh('forecastle_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.64, 0.30 * S, L.hullLen * 0.17, 0.04 * S, 2, 2.4)), matDeck));
    focsleDeck.position.set(0, L.deckY + 0.15 * S, L.halfL * 0.72);
    chassisPivot.add(focsleDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bulwark = makeMesh(`bulwark_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, L.bulwarkH, L.hullLen * 0.74, 0.018 * S, 2, 2.4)), matSuper);
        bulwark.position.set(sgn * (L.halfW - 0.055 * S), L.deckY + L.bulwarkH * 0.5 - 0.01 * S, -L.halfL * 0.12);
        const rubRail = makeMesh(`hull_rub_rail_${tag}`, makeRoundedBox(0.07 * S, 0.075 * S, L.hullLen * 0.72, 0.016 * S, 1, 2.6), matTrim);
        rubRail.position.set(sgn * (L.halfW + 0.008 * S), L.deckY - 0.10 * S, -L.halfL * 0.08);
        const anchorPocket = makeMesh(`anchor_pocket_${tag}`, makeRecessedPanel(0.08 * S, 0.24 * S, 0.32 * S, 0.03 * S, 0.045 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        anchorPocket.position.set(sgn * (L.halfW * 0.64), L.deckY - 0.16 * S, L.halfL * 0.78);
        const anchorFluke = makeMesh(`bow_anchor_${tag}`, makeRoundedBox(0.05 * S, 0.18 * S, 0.16 * S, 0.012 * S, 1, 2.5), matSteel);
        anchorFluke.position.set(sgn * (L.halfW * 0.66), L.deckY - 0.18 * S, L.halfL * 0.78);
        chassisPivot.add(bulwark, rubRail, anchorPocket, anchorFluke);

        mountSurfaceDecal(`hull_name_decal_${tag}`, upperHullMesh, matHullDecal, [1.55 * S, 0.44 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, offsetUV: [sgn * 1.15 * S, 0.12 * S], conformToSurface: 'auto', parent: chassisPivot
        });
    }

    mountSurfaceDecal('stern_name_decal', upperHullMesh, matSternDecal, [1.28 * S, 0.36 * S], {
        face: '-z', surfaceOffset: 0.006 * S, offsetUV: [0, 0.10 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    const windlassDrumGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.01 * S], [0.11 * S, 0.38 * S], [0, 0.39 * S]], 10);
    windlassDrumGeo.rotateZ(Math.PI * 0.5);
    const windlassMesh = makeMesh('bow_anchor_windlass', windlassDrumGeo, matTrim);
    windlassMesh.position.set(0.195 * S, L.focsleY + 0.08 * S, L.halfL * 0.72);
    const bowMastPost = makeStrutBetween('bow_jackstaff', [0, L.focsleY - 0.02 * S, L.halfL * 0.86], [0, L.focsleY + 0.62 * S, L.halfL * 0.90], [0.032 * S, 0.018 * S], matSuper, { embed: 0.02 * S, parent: chassisPivot });
    const bowLight = makeMesh('bow_masthead_light', makeRoundedBox(0.07 * S, 0.07 * S, 0.07 * S, 0.02 * S, 1, 2.5), matMastLight, false);
    bowLight.position.set(0, L.focsleY + 0.63 * S, L.halfL * 0.90);
    chassisPivot.add(windlassMesh, bowLight);
    windlassDrumGeo.dispose();

    const bollardGeo = makeLatheProfile([[0, 0], [L.rBollard * 1.25, 0], [L.rBollard * 0.95, 0.04 * S], [L.rBollard, 0.15 * S], [L.rBollard * 1.32, 0.18 * S], [0, 0.19 * S]], 8);
    for (const [bx, by, bz, bTag] of [
        [0.42 * S, L.focsleY - 0.02 * S, L.halfL * 0.74, 'fl'],
        [-0.42 * S, L.focsleY - 0.02 * S, L.halfL * 0.74, 'fr'],
        [0.74 * S, L.deckY + 0.03 * S, -L.halfL * 0.90, 'rl'],
        [-0.74 * S, L.deckY + 0.03 * S, -L.halfL * 0.90, 'rr']
    ]) {
        const bollard = makeMesh(`mooring_bollard_${bTag}`, bollardGeo, matTrim);
        bollard.position.set(bx, by, bz);
        chassisPivot.add(bollard);
    }
    bollardGeo.dispose();

    const skegPts = [[-0.08 * S, 0.02 * S], [0.72 * S, 0.02 * S], [0.72 * S, 0.44 * S], [0.06 * S, 0.44 * S]];
    const skegGeo = makeBeveledExtrude(skegPts, 0.14 * S, 0.02 * S, { axis: 'x', bevelSegments: 2 });
    const skegMesh = makeMesh('stern_keel_skeg', skegGeo, matLowerHull);
    skegMesh.position.set(0, 0.04 * S, -L.halfL * 0.80);
    chassisPivot.add(skegMesh);
    skegGeo.dispose();

    const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', chassisPivot, [0, 0.28 * S, -L.halfL * 0.84], {
        role: 'rotor_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 110, spinAxis: 'z' }
    }));
    const propHubGeo = makeLatheProfile([[0, 0], [0.08 * S, 0.01 * S], [0.075 * S, 0.16 * S], [0.03 * S, 0.24 * S], [0, 0.26 * S]], 10);
    propHubGeo.rotateX(-Math.PI * 0.5);
    const propHub = makeMesh('propeller_hub', propHubGeo, matBrass);
    propHub.position.set(0, 0, 0.06 * S);
    propPivot.add(propHub);
    propHubGeo.dispose();

    const bladePts = [[0, 0.02 * S], [0.065 * S, 0.08 * S], [0.092 * S, 0.21 * S], [0.042 * S, L.rProp], [-0.038 * S, L.rProp * 0.94], [-0.062 * S, 0.14 * S]];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 });
    for (let b = 0; b < 4; b++) {
        const blade = makeMesh(`propeller_blade_${b + 1}`, bladeGeo, matBrass);
        blade.rotation.z = (b * Math.PI) * 0.5;
        blade.rotation.y = 0.36;
        propPivot.add(blade);
    }
    bladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, 0.32 * S, -L.halfL * 0.93], {
        role: 'rudder_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    makeStrutBetween('rudder_stock', [0, 0.12 * S, 0], [0, 0.42 * S, 0], 0.045 * S, matSteel, { embed: 0.02 * S, parent: rudderPivot });
    const rudderPts = [[-0.22 * S, -0.24 * S], [0.06 * S, -0.22 * S], [0.06 * S, 0.22 * S], [-0.20 * S, 0.24 * S]];
    const rudderGeo = makeBeveledExtrude(rudderPts, 0.065 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 });
    const rudderBlade = makeMesh('rudder_blade', rudderGeo, matLowerHull);
    rudderPivot.add(rudderBlade);
    rudderGeo.dispose();

    const tier1H = 0.62 * S;
    const tier2H = 0.58 * S;
    const tier3H = 0.52 * S;
    const tier1 = markNamedPart(makeMesh('bridge_tier_1', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, tier1H, L.bridgeD, 0.04 * S, 2, 2.4)), matSuper));
    tier1.position.set(0, L.bridgeBaseY + tier1H * 0.5 - 0.01 * S, L.bridgeZ);
    const tier2 = markNamedPart(makeMesh('bridge_tier_2', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.90, tier2H, L.bridgeD * 0.88, 0.036 * S, 2, 2.4)), matSuper));
    tier2.position.set(0, L.bridgeBaseY + tier1H + tier2H * 0.5 - 0.02 * S, L.bridgeZ - 0.04 * S);
    const tier3 = markNamedPart(makeMesh('bridge_tier_3', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.80, tier3H, L.bridgeD * 0.78, 0.032 * S, 2, 2.4)), matSuper));
    tier3.position.set(0, L.bridgeBaseY + tier1H + tier2H + tier3H * 0.5 - 0.03 * S, L.bridgeZ - 0.07 * S);
    chassisPivot.add(tier1, tier2, tier3);

    for (let t = 0; t < 3; t++) {
        const yRow = L.bridgeBaseY + 0.30 * S + t * 0.56 * S;
        const zFwd = L.bridgeZ + (L.bridgeD * (0.5 - t * 0.06)) - 0.02 * S;
        const zAft = L.bridgeZ - (L.bridgeD * (0.5 - t * 0.04)) + 0.01 * S;
        const rowW = L.bridgeW * (0.78 - t * 0.10);
        const winCount = 4 - Math.floor(t * 0.5);
        for (let i = 0; i < winCount; i++) {
            const wx = (i - (winCount - 1) * 0.5) * (rowW / winCount);
            const wf = makeMesh(`cabin_win_f_${t}_${i}`, makeRecessedPanel(0.24 * S, 0.18 * S, 0.05 * S, 0.024 * S, 0.028 * S, 0.006 * S), matTrim);
            wf.position.set(wx, yRow, zFwd);
            const wg = makeMesh(`cabin_glow_f_${t}_${i}`, makeRoundedBox(0.18 * S, 0.12 * S, 0.02 * S, 0.006 * S, 1, 2.6), matCabinGlow, false);
            wg.position.set(wx, yRow, zFwd + 0.008 * S);
            chassisPivot.add(wf, wg);
        }
        const aftBand = makeMesh(`cabin_win_aft_${t}`, makeRecessedPanel(rowW * 0.72, 0.16 * S, 0.05 * S, 0.024 * S, 0.026 * S, 0.006 * S), matTrim);
        aftBand.rotation.y = Math.PI;
        aftBand.position.set(0, yRow, zAft - 0.05 * S);
        const aftGlow = makeMesh(`cabin_glow_aft_${t}`, makeRoundedBox(rowW * 0.64, 0.10 * S, 0.02 * S, 0.006 * S, 1, 2.6), matCabinGlow, false);
        aftGlow.position.set(0, yRow, zAft - 0.058 * S);
        chassisPivot.add(aftBand, aftGlow);
    }

    const whFloorY = L.bridgeTopY - 0.04 * S;
    const whRoofY = whFloorY + L.wheelhouseH;
    const whW = L.bridgeW * 0.84;
    const whD = L.bridgeD * 0.62;
    const whZ = L.bridgeZ + 0.04 * S;

    const bridgeWings = markNamedPart(makeMesh('bridge_wings_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 1.06, 0.11 * S, whD * 0.68, 0.024 * S, 2, 2.5)), matSuper));
    bridgeWings.position.set(0, whFloorY, whZ + 0.06 * S);
    const whBackWall = makeMesh('wheelhouse_back_wall', bakeConvexEdgeHighlight(makeRoundedBox(whW * 0.94, L.wheelhouseH, 0.12 * S, 0.02 * S, 2, 2.4)), matSuper);
    whBackWall.position.set(0, whFloorY + L.wheelhouseH * 0.5, whZ - whD * 0.44);
    const whRoof = markNamedPart(makeMesh('wheelhouse_roof', bakeConvexEdgeHighlight(makeRoundedBox(whW * 1.08, 0.10 * S, whD * 1.12, 0.026 * S, 2, 2.4)), matSuper));
    whRoof.position.set(0, whRoofY + 0.03 * S, whZ + 0.04 * S);
    chassisPivot.add(bridgeWings, whBackWall, whRoof);

    for (const px of [-whW * 0.44, -whW * 0.16, whW * 0.16, whW * 0.44]) {
        makeStrutBetween(`wh_front_pillar_${px > 0 ? 'l' : 'r'}_${Math.abs(Math.round(px * 100))}`,
            [px, whFloorY + 0.02 * S, whZ + whD * 0.44],
            [px, whRoofY, whZ + whD * 0.50],
            0.028 * S, matTrim, { embed: 0.02 * S, parent: chassisPivot });
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`wh_side_pillar_${tag}`,
            [sgn * whW * 0.44, whFloorY + 0.02 * S, whZ - 0.02 * S],
            [sgn * whW * 0.44, whRoofY, whZ - 0.02 * S],
            0.028 * S, matTrim, { embed: 0.02 * S, parent: chassisPivot });
        const sideGlass = makeMesh(`wh_side_glass_${tag}`, makeRoundedBox(0.022 * S, L.wheelhouseH * 0.78, whD * 0.80, 0.005 * S, 1, 2.6), matGlass, false);
        sideGlass.position.set(sgn * whW * 0.44, whFloorY + L.wheelhouseH * 0.52, whZ + 0.04 * S);
        sideGlass.userData.aoOccluder = false;
        const wingRail = makeMesh(`bridge_wing_rail_${tag}`, makeRoundedBox(0.42 * S, 0.16 * S, 0.06 * S, 0.012 * S, 1, 2.6), matSuper);
        wingRail.position.set(sgn * (L.halfW * 0.90), whFloorY + 0.12 * S, whZ + whD * 0.36);
        const navLamp = makeMesh(`nav_sidelight_${tag}`, makeRoundedBox(0.09 * S, 0.09 * S, 0.09 * S, 0.022 * S, 1, 2.5), sgn > 0 ? matNavRed : matNavGreen, false);
        navLamp.position.set(sgn * (L.beamW * 0.52), whFloorY + 0.18 * S, whZ + whD * 0.34);
        chassisPivot.add(sideGlass, wingRail, navLamp);

        const boatY = L.bridgeBaseY + tier1H + 0.24 * S;
        const boatX = sgn * (L.bridgeW * 0.48 + 0.14 * S);
        makeStrutBetween(`davit_f_${tag}`, [sgn * L.bridgeW * 0.44, boatY - 0.12 * S, L.bridgeZ + 0.24 * S], [boatX, boatY + 0.08 * S, L.bridgeZ + 0.24 * S], 0.026 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`davit_a_${tag}`, [sgn * L.bridgeW * 0.44, boatY - 0.12 * S, L.bridgeZ - 0.24 * S], [boatX, boatY + 0.08 * S, L.bridgeZ - 0.24 * S], 0.026 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
        const lifeboat = makeMesh(`lifeboat_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.72 * S, 0.075 * S, 2, 2.3)), matLifeboat);
        lifeboat.position.set(boatX, boatY, L.bridgeZ);
        chassisPivot.add(lifeboat);
    }

    const frontGlass = makeMesh('wh_front_glass', makeRoundedBox(whW * 0.88, L.wheelhouseH * 0.78, 0.024 * S, 0.006 * S, 1, 2.6), matGlass, false);
    frontGlass.position.set(0, whFloorY + L.wheelhouseH * 0.52, whZ + whD * 0.47);
    frontGlass.rotation.x = -0.10;
    frontGlass.userData.aoOccluder = false;
    chassisPivot.add(frontGlass);

    const helmConsole = makeMesh('bridge_helm_console', makeRecessedPanel(whW * 0.62, 0.26 * S, 0.22 * S, 0.024 * S, 0.03 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    helmConsole.position.set(0, whFloorY + 0.18 * S, whZ + whD * 0.26);
    const captainChair = makeMesh('bridge_captain_chair', makeRoundedBox(0.26 * S, 0.34 * S, 0.24 * S, 0.04 * S, 2, 2.4), matTrim);
    captainChair.position.set(0, whFloorY + 0.22 * S, whZ - 0.04 * S);
    chassisPivot.add(helmConsole, captainChair);
    mountSurfaceDecal('bridge_helm_screen', helmConsole, matHelmScreen, [0.42 * S, 0.14 * S], {
        face: '+y', surfaceOffset: 0.006 * S, parent: chassisPivot
    });

    const funnelBaseY = whFloorY + 0.10 * S;
    const funnelZ = L.bridgeZ - L.bridgeD * 0.38;
    const funnelPts = [[-0.24 * S, 0], [0.28 * S, 0], [0.16 * S, 1.02 * S], [-0.32 * S, 0.94 * S]];
    const funnelGeo = makeBeveledExtrude(funnelPts, 0.52 * S, 0.05 * S, { axis: 'x', bevelSegments: 2 });
    const funnelMesh = markNamedPart(makeMesh('exhaust_funnel', funnelGeo, matFunnel));
    funnelMesh.position.set(0, funnelBaseY, funnelZ);
    const funnelCap = makeMesh('exhaust_funnel_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 0.52 * S, 0.03 * S, 2, 2.4)), matTrim);
    funnelCap.position.set(0, funnelBaseY + 0.96 * S, funnelZ - 0.08 * S);
    chassisPivot.add(funnelMesh, funnelCap);
    funnelGeo.dispose();

    const pipeGeo = makeLatheProfile([[0, 0], [0.065 * S, 0.01 * S], [0.065 * S, 0.24 * S], [0.048 * S, 0.24 * S], [0, 0.20 * S]], 10);
    for (const sgn of [-1, 1]) {
        const uptake = makeMesh(`exhaust_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matSteel);
        uptake.position.set(sgn * 0.12 * S, funnelBaseY + 0.98 * S, funnelZ - 0.08 * S);
        chassisPivot.add(uptake);
        mountSurfaceDecal(`funnel_crest_${sgn > 0 ? 'l' : 'r'}`, funnelMesh, matFunnelCrest, [0.34 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0, 0.04 * S], parent: chassisPivot
        });
    }
    pipeGeo.dispose();

    const mastBaseY = whRoofY + 0.06 * S;
    const mastTopY = mastBaseY + 1.06 * S;
    const mastZ = whZ + 0.04 * S;
    makeStrutBetween('radar_mast_trunk', [0, mastBaseY - 0.02 * S, mastZ], [0, mastTopY, mastZ - 0.08 * S], [L.rMast, L.rMast * 0.55], matSuper, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('radar_mast_crossbar', [-0.46 * S, mastBaseY + 0.58 * S, mastZ - 0.04 * S], [0.46 * S, mastBaseY + 0.58 * S, mastZ - 0.04 * S], 0.022 * S, matSuper, { embed: 0.02 * S, parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`radar_mast_stay_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.42 * S, mastBaseY - 0.02 * S, mastZ - 0.12 * S], [0, mastBaseY + 0.72 * S, mastZ - 0.06 * S], 0.016 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
    }
    const mastLamp = makeMesh('mast_top_light', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.024 * S, 1, 2.5), matMastLight, false);
    mastLamp.position.set(0, mastTopY + 0.04 * S, mastZ - 0.08 * S);
    chassisPivot.add(mastLamp);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, mastBaseY + 0.82 * S, mastZ - 0.06 * S], {
        role: 'radar_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarPed = makeMesh('radar_pedestal', makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.02 * S, 1, 2.5), matSuper);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.065 * S, 0.095 * S, 0.018 * S, 2, 2.5)), matSuper);
    radarBar.position.set(0, 0.075 * S, 0);
    radarPivot.add(radarPed, radarBar);

    const aftBayZ = -0.52 * S;
    const fwdBayZ = hasDeckCrane ? 1.72 * S : 1.12 * S;
    const bayZs = [aftBayZ, fwdBayZ];
    const colXs = [-L.contW - 0.06 * S, 0, L.contW + 0.06 * S];

    for (const [bayIdx, bz] of bayZs.entries()) {
        const hatch = makeMesh(`cargo_hatch_${bayIdx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.80, 0.14 * S, L.contL + 0.16 * S, 0.024 * S, 2, 2.4)), matTrim);
        hatch.position.set(0, L.deckY + 0.10 * S, bz);
        chassisPivot.add(hatch);

        for (let tier = 0; tier < L.containerTiers; tier++) {
            const cy = L.deckY + 0.17 * S + L.contH * 0.5 + tier * (L.contH + 0.012 * S);
            for (const [colIdx, cx] of colXs.entries()) {
                if (tier === 2 && bayIdx === 1 && colIdx === 1) continue;
                const matC = containerMats[(bayIdx * 3 + tier * 2 + colIdx) % containerMats.length];
                const cont = makeMesh(`container_b${bayIdx + 1}_t${tier + 1}_c${colIdx + 1}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(L.contW, L.contH, L.contL, 0.022 * S, 2, 2.6)), matC);
                cont.position.set(cx, cy, bz);
                chassisPivot.add(cont);

                const rib = makeMesh(`container_lock_b${bayIdx + 1}_t${tier + 1}_c${colIdx + 1}`,
                    makeRoundedBox(L.contW + 0.014 * S, 0.048 * S, L.contL + 0.014 * S, 0.008 * S, 1, 2.6), matTrim);
                rib.position.set(cx, cy - L.contH * 0.5 + 0.028 * S, bz);
                chassisPivot.add(rib);
            }
        }
    }

    let craneBoomPivot = null;
    if (L.hasDeckCrane) {
        const pedBaseY = L.deckY + 0.04 * S;
        const pedH = 1.42 * S;
        const pedTopY = pedBaseY + pedH;
        const pedGeo = makeLatheProfile([
            [0, 0], [L.rPedestal * 1.45, 0], [L.rPedestal * 1.25, 0.18 * S],
            [L.rPedestal * 0.95, pedH - 0.12 * S], [L.rPedestal * 1.12, pedH], [0, pedH]
        ], 12);
        const pedMesh = markNamedPart(makeMesh('deck_crane_pedestal', pedGeo, matCrane));
        pedMesh.position.set(L.craneX, pedBaseY, L.craneZ);
        chassisPivot.add(pedMesh);
        pedGeo.dispose();

        const craneTurretPivot = markNamedPart(mountPivotAtLocal('crane_turret_pivot', chassisPivot, [L.craneX, pedTopY, L.craneZ], {
            role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));
        const turretOffset = makeOffsetGroup(craneTurretPivot, 'crane_turret_offset', { rot: [0, -0.35, 0] });

        const craneHouse = makeMesh('crane_machinery_house', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.44 * S, 0.62 * S, 0.036 * S, 2, 2.4)), matCrane);
        craneHouse.position.set(0, 0.24 * S, -0.06 * S);
        const craneCab = makeMesh('crane_operator_cab', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.34 * S, 0.026 * S, 2, 2.4)), matTrim);
        craneCab.position.set(0.32 * S, 0.24 * S, 0.08 * S);
        const craneCabGlass = makeMesh('crane_cab_glass', makeRoundedBox(0.18 * S, 0.20 * S, 0.26 * S, 0.01 * S, 1, 2.6), matGlass, false);
        craneCabGlass.position.set(0.35 * S, 0.27 * S, 0.14 * S);
        turretOffset.add(craneHouse, craneCab, craneCabGlass);

        craneBoomPivot = markNamedPart(mountPivotAtLocal('crane_boom_pivot', turretOffset, [0, 0.26 * S, 0.22 * S], {
            role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 12] }
        }));
        const boomOffset = makeOffsetGroup(craneBoomPivot, 'crane_boom_offset', { rot: [-0.52, 0, 0] });
        const boomLen = 2.35 * S;
        const boomMain = makeMesh('crane_boom_spar', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, boomLen, 0.026 * S, 2, 2.4)), matCrane);
        boomMain.position.set(0, 0, boomLen * 0.5);
        const boomTipSheave = makeMesh('crane_tip_sheave', makeRoundedBox(0.24 * S, 0.24 * S, 0.22 * S, 0.04 * S, 2, 2.4), matTrim);
        boomTipSheave.position.set(0, -0.02 * S, boomLen);
        const hookCable = makeStrutBetween('crane_hook_cable', [0, -0.06 * S, boomLen], [0, -0.68 * S, boomLen * 0.88], 0.014 * S, matSteel, { embed: 0.02 * S, parent: boomOffset });
        const hookBlock = makeMesh('crane_hook_block', makeRoundedBox(0.16 * S, 0.18 * S, 0.14 * S, 0.024 * S, 2, 2.4), matTrim);
        hookBlock.position.set(0, -0.74 * S, boomLen * 0.87);
        boomOffset.add(boomMain, boomTipSheave, hookBlock);

        buildTelescopingPiston(
            'crane_luff_piston',
            turretOffset, [0, 0.44 * S, -0.04 * S],
            boomOffset, [0, 0.10 * S, boomLen * 0.44],
            [0.044 * S, 0.026 * S],
            { cylinder: matTrim, rod: matSteel },
            { maxStrokeRatio: 2.1 }
        );

        addSocket('claw_tip', boomOffset, [0, -0.84 * S, boomLen * 0.87], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
        addCollider({
            name: 'col_crane_boom', type: 'box', parentNode: boomOffset,
            center: [0, 0, boomLen * 0.5], halfExtents: [0.16 * S, 0.16 * S, boomLen * 0.52], layer: 'vehicle'
        });
    }

    addSocket('driver_seat', chassisPivot, [0, whFloorY + 0.18 * S, whZ - 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('vfx_exhaust', chassisPivot, [0, funnelBaseY + 1.24 * S, funnelZ - 0.08 * S], [0, 0, 0], { accepts: ['vfx_trail'] });
    addSocket('vfx_thruster', propPivot, [0, 0, -0.18 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.deckY + 0.17 * S + L.containerTiers * L.contH, aftBayZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.deckY + 0.17 * S + L.containerTiers * L.contH, fwdBayZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([lowerHullMesh, upperHullMesh, mainDeck], { name: 'col_ship_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_ship_bridge', type: 'box', parentNode: chassisPivot,
        center: [0, L.bridgeBaseY + 1.32 * S, L.bridgeZ],
        halfExtents: [L.bridgeW * 0.52, 1.32 * S, L.bridgeD * 0.52], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            hullLength: Number(L.hullLen.toFixed(4)),
            beamWidth: Number(L.beamW.toFixed(4)),
            draftDepth: Number(L.draftY.toFixed(4))
        }
    });
}