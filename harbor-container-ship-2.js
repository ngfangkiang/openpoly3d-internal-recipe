// Asset: harbor_container_ship | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Silhouette: Bulbous-bow container vessel with aft glazed wheelhouse, ISO cargo stack & port deck crane

export const meta = {
    id: 'harbor_container_ship',
    name: 'Harbor Container Ship',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_carrier', 'rotary_radar'],
    sceneTags: ['vehicle', 'ship', 'container_ship', 'harbor', 'port', 'maritime', 'cargo'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'maersk_cobalt', options: ['maersk_cobalt', 'crimson_freight', 'arctic_line'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 11.6, min: 9.6, max: 13.6, step: 1.0 },
        containerTiers: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasDeckCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harbor Line Feeder', values: { colorway: 'maersk_cobalt', accentColor: '', hullLength: 11.6, containerTiers: 3, hasDeckCrane: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Coastal Feeder', values: { colorway: 'arctic_line', accentColor: '', hullLength: 9.6, containerTiers: 1, hasDeckCrane: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Panamax Heavy Load', values: { colorway: 'crimson_freight', accentColor: '', hullLength: 13.6, containerTiers: 4, hasDeckCrane: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Berth Arrival', values: { colorway: 'maersk_cobalt', accentColor: '#FF9E2C', hullLength: 11.6, containerTiers: 2, hasDeckCrane: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gearless Express', values: { colorway: 'crimson_freight', accentColor: '#00E5FF', hullLength: 12.6, containerTiers: 3, hasDeckCrane: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['port_gantry_crane', 'harbor_tugboat', 'shipping_container_stack', 'harbor_lighthouse_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['maersk_cobalt', 'crimson_freight', 'arctic_line'], 'maersk_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 9.6, 13.6, 11.6);
    const containerTiers = clampInt(options.containerTiers, 1, 4, 3);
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
        maersk_cobalt: {
            hull: '#2B6CA3', lowerHull: '#9B342E', deck: '#47535E', superStruct: '#F0F4F8',
            funnel: '#2B6CA3', funnelBand: '#E59A2B', crane: '#E09224', light: '#FFBE55',
            containers: ['#C93B4B', '#2E7D6B', '#D97B29', '#325A8E', '#C89E32', '#526273'],
            lineLabel: 'OCEANIC LINE'
        },
        crimson_freight: {
            hull: '#A62D38', lowerHull: '#4D2326', deck: '#424952', superStruct: '#F4F1EA',
            funnel: '#A62D38', funnelBand: '#F0F4F8', crane: '#D4A24C', light: '#00E5FF',
            containers: ['#2B6CA3', '#D4A24C', '#3B8C5A', '#C95A2B', '#4B5563', '#8B3A5E'],
            lineLabel: 'CRIMSON CARGO'
        },
        arctic_line: {
            hull: '#384C61', lowerHull: '#B23A2E', deck: '#4E5B66', superStruct: '#EEF5FB',
            funnel: '#D97B29', funnelBand: '#252F3B', crane: '#3B8C5A', light: '#FF9E2C',
            containers: ['#D96B27', '#2F6FD6', '#3B8C5A', '#C93B4B', '#64748B', '#D4A24C'],
            lineLabel: 'NORDIC PORT'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.maersk_cobalt;
    const lightHex = resolveHex(accentColor, pal.light);

    const bayCount = hullLength >= 12.4 ? 3 : 2;
    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        width: 3.15 * S,
        halfW: 1.575 * S,
        waterlineY: 0.72 * S,
        deckY: 1.56 * S,
        forecastleY: 1.96 * S,
        bulwarkH: 0.24 * S,
        rBulb: 0.34 * S,
        rProp: 0.28 * S,
        rBollard: 0.065 * S,
        rMast: 0.07 * S,
        rRadome: 0.17 * S,
        superZ: -hullLength * 0.285 * S,
        superW: 2.66 * S,
        superD: 1.72 * S,
        superBaseY: 1.54 * S,
        tierH: 0.62 * S,
        bridgeW: 3.24 * S,
        bridgeD: 1.18 * S,
        wheelhouseH: 0.68 * S,
        cargoStartZ: -hullLength * 0.13 * S,
        cargoEndZ: hullLength * 0.31 * S,
        bayCount,
        containerTiers,
        colCount: 4,
        cW: 0.56 * S,
        cH: 0.54 * S,
        cGapX: 0.055 * S,
        cGapZ: 0.16 * S,
        craneX: 1.18 * S,
        craneZ: hullLength * 0.06 * S,
        cranePedH: 1.48 * S,
        craneBoomLen: 2.55 * S
    });

    const matHull = makeMat('mat_ship_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.12, hdrClearcoat: 0.35,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matLowerHull = makeMat('mat_ship_lower_hull', 'secondary_trim', {
        color: pal.lowerHull, roughness: 0.72, metalness: 0.06, weathering: 'subtle'
    });
    const matDeck = makeMat('mat_ship_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.78, metalness: 0.08, microKind: 'panel_lines'
    });
    const matSuper = makeMat('mat_ship_super', 'primary_surface', {
        color: pal.superStruct, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.25
    });
    const matDarkIron = makeMat('mat_ship_iron', 'metal_hardware', {
        color: '#343B44', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_ship_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFunnel = makeMat('mat_ship_funnel', 'primary_surface', {
        color: pal.funnel, roughness: 0.44, metalness: 0.12
    });
    const matFunnelBand = makeMat('mat_ship_funnel_band', 'cloth_accent', {
        color: pal.funnelBand, roughness: 0.46, metalness: 0.08
    });
    const matCrane = makeMat('mat_ship_crane', 'cloth_accent', {
        color: pal.crane, roughness: 0.40, metalness: 0.16
    });
    const matChrome = makeMat('mat_ship_chrome', 'metal_hardware', {
        color: '#CFD8E3', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matLifeboat = makeMat('mat_ship_lifeboat', 'cloth_accent', {
        color: '#F26419', roughness: 0.34, metalness: 0.06
    });
    const matGlass = makeMat('mat_ship_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matCabinGlow = makeMat('mat_ship_cabin_glow', 'emissive_core', {
        color: '#2B3642', roughness: 0.16, metalness: 0.10,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: '#3A4A5A', dayEmissiveIntensity: 0.08,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_ship_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.3,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_ship_nav_green', 'emissive_core', {
        color: '#22E588', roughness: 0.14, metalness: 0.05,
        emissive: '#22E588', emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: '#22E588', dayEmissiveIntensity: 0.3,
        nightEmissive: '#22E588', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matNavWhite = makeMat('mat_ship_nav_white', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.14, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const containerMats = pal.containers.map((hex, i) => makeMat(`mat_ship_box_${i}`, 'primary_surface', {
        color: hex, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines'
    }));

    const matHullDecal = makeCanvasDecal('decal_ship_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(16, h * 0.72, w - 32, 10);
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.lineLabel, w * 0.5, h * 0.42, w - 44);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });

    const matSternDecal = makeCanvasDecal('decal_ship_stern', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MV PACIFIC STAR', w * 0.5, h * 0.36, w - 36);
        ctx.font = '600 24px sans-serif';
        ctx.fillStyle = '#D4E4F2';
        ctx.fillText('PORT HARBOR · IMO 9042', w * 0.5, h * 0.72, w - 36);
    }, { width: 512, height: 128, roughness: 0.44, metalness: 0.08 });

    const matHelmDecal = makeCanvasDecal('decal_ship_helm', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B2A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.32, h * 0.5, h * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.32, h * 0.5);
        ctx.lineTo(w * 0.48, h * 0.28);
        ctx.stroke();
        ctx.fillStyle = '#22E588';
        ctx.fillRect(w * 0.60, h * 0.24, w * 0.30, 14);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.60, h * 0.46, w * 0.22, 14);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('HDG 042°', w * 0.60, h * 0.78, w * 0.34);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.22,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.1 : 0.45,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.maersk_cobalt;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_ship_hull) matByName.mat_ship_hull.color.set(p.hull);
        if (matByName.mat_ship_lower_hull) matByName.mat_ship_lower_hull.color.set(p.lowerHull);
        if (matByName.mat_ship_deck) matByName.mat_ship_deck.color.set(p.deck);
        if (matByName.mat_ship_super) matByName.mat_ship_super.color.set(p.superStruct);
        if (matByName.mat_ship_funnel) matByName.mat_ship_funnel.color.set(p.funnel);
        if (matByName.mat_ship_funnel_band) matByName.mat_ship_funnel_band.color.set(p.funnelBand);
        if (matByName.mat_ship_crane) matByName.mat_ship_crane.color.set(p.crane);
        p.containers.forEach((hex, i) => {
            if (matByName[`mat_ship_box_${i}`]) matByName[`mat_ship_box_${i}`].color.set(hex);
        });
        if (matByName.mat_ship_cabin_glow) {
            setDayEmissive(matByName.mat_ship_cabin_glow, '#3A4A5A', 0.08);
            setNightEmissive(matByName.mat_ship_cabin_glow, lx, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-6, 6] }
    }));

    const makeHullSection = (halfW, yBot, yTop, bottomRatio, chineRatio) => [
        [-halfW * bottomRatio, yBot],
        [-halfW * chineRatio, yBot + (yTop - yBot) * 0.24],
        [-halfW, yTop],
        [halfW, yTop],
        [halfW * chineRatio, yBot + (yTop - yBot) * 0.24],
        [halfW * bottomRatio, yBot]
    ];

    const zNorms = [-1.0, -0.84, -0.62, -0.25, 0.25, 0.56, 0.78, 0.94, 1.0];
    const hullPath = zNorms.map((zn) => [0, 0, zn * L.halfL]);
    const wFracs = [0.76, 0.90, 0.98, 1.0, 1.0, 0.94, 0.68, 0.26, 0.06];
    const botFracs = [0.46, 0.62, 0.78, 0.84, 0.84, 0.74, 0.44, 0.14, 0.03];
    const chineFracs = [0.68, 0.84, 0.95, 0.98, 0.98, 0.90, 0.60, 0.22, 0.05];
    const keelY = [0.38 * S, 0.12 * S, 0.02 * S, 0.0, 0.0, 0.02 * S, 0.08 * S, 0.26 * S, 0.56 * S];

    const lowerStations = zNorms.map((zn, i) => ({
        t: (zn + 1) * 0.5,
        profile: makeHullSection(
            L.halfW * wFracs[i] * 0.985,
            keelY[i],
            L.waterlineY + 0.03 * S,
            botFracs[i],
            chineFracs[i]
        )
    }));
    const lowerHullGeo = makeLoftSurface(hullPath, lowerStations, {
        tubularSeg: 22, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const lowerHullMesh = markNamedPart(makeMesh('ship_lower_hull', lowerHullGeo, matLowerHull));
    chassisPivot.add(lowerHullMesh);

    const upperStations = zNorms.map((zn, i) => {
        const bowFlare = zn > 0.55 ? 1.0 + (zn - 0.55) * 0.22 : 1.0;
        const topY = zn > 0.74 ? L.deckY + (zn - 0.74) * 1.15 * S : L.deckY;
        return {
            t: (zn + 1) * 0.5,
            profile: makeHullSection(
                L.halfW * wFracs[i] * bowFlare,
                L.waterlineY,
                topY,
                0.96,
                0.985
            )
        };
    });
    const upperHullGeo = makeLoftSurface(hullPath, upperStations, {
        tubularSeg: 22, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const upperHullMesh = markNamedPart(makeMesh('ship_upper_hull', upperHullGeo, matHull));
    chassisPivot.add(upperHullMesh);

    const bulbGeo = makeLatheProfile([
        [0, 0], [L.rBulb * 0.82, 0.06 * S], [L.rBulb, 0.34 * S],
        [L.rBulb * 0.92, 0.74 * S], [L.rBulb * 0.56, 1.02 * S], [0, 1.14 * S]
    ], 14);
    bulbGeo.rotateX(Math.PI * 0.5);
    const bulbMesh = makeMesh('ship_bulbous_bow', bulbGeo, matLowerHull);
    bulbMesh.position.set(0, 0.34 * S, L.halfL - 0.52 * S);
    chassisPivot.add(bulbMesh);

    const bootBelt = makeMesh('ship_waterline_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.008, 0.08 * S, L.length * 0.74, 0.015 * S, 1, 2.5)), matSuper);
    bootBelt.position.set(0, L.waterlineY + 0.02 * S, -0.18 * S);
    chassisPivot.add(bootBelt);

    const deckPlate = makeMesh('ship_main_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.93, 0.08 * S, L.length * 0.74, 0.02 * S, 1, 2.4)), matDeck);
    deckPlate.position.set(0, L.deckY + 0.02 * S, -0.22 * S);
    chassisPivot.add(deckPlate);

    const forecastlePts = [
        [-L.halfW * 0.88, -0.55 * S], [L.halfW * 0.88, -0.55 * S],
        [L.halfW * 0.62, 0.55 * S], [0, 1.25 * S], [-L.halfW * 0.62, 0.55 * S]
    ];
    const forecastleGeo = makeBeveledExtrude(forecastlePts, 0.36 * S, 0.03 * S, { axis: 'y', bevelSegments: 2 });
    const forecastle = markNamedPart(makeMesh('ship_forecastle_deck', forecastleGeo, matHull));
    forecastle.position.set(0, L.deckY + 0.16 * S, L.halfL - 1.32 * S);
    chassisPivot.add(forecastle);

    const breakwater = makeMesh('bow_breakwater', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.76, 0.34 * S, 0.12 * S, 0.02 * S, 1, 2.5)), matHull);
    breakwater.position.set(0, L.forecastleY + 0.12 * S, L.halfL - 1.72 * S);
    breakwater.rotation.x = -0.22;
    chassisPivot.add(breakwater);

    const windlassBase = makeMesh('bow_windlass_base', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.18 * S, 0.38 * S, 0.02 * S, 1, 2.4)), matDarkIron);
    windlassBase.position.set(0, L.forecastleY + 0.06 * S, L.halfL - 1.18 * S);
    chassisPivot.add(windlassBase);
    const drumGeo = makeLatheProfile([[0, -0.28 * S], [0.13 * S, -0.28 * S], [0.13 * S, 0.28 * S], [0, 0.28 * S]], 10);
    drumGeo.rotateZ(Math.PI * 0.5);
    const windlassDrum = makeMesh('bow_windlass_drum', drumGeo, matBrass);
    windlassDrum.position.set(0, L.forecastleY + 0.20 * S, L.halfL - 1.18 * S);
    chassisPivot.add(windlassDrum);

    const jackstaff = makeMesh('bow_jackstaff', makeLatheProfile([[0, 0], [0.045 * S, 0], [0.025 * S, 1.05 * S], [0, 1.08 * S]], 8), matSuper);
    jackstaff.position.set(0, L.forecastleY + 0.04 * S, L.halfL - 0.52 * S);
    const bowLight = makeMesh('bow_steaming_light', makeRoundedBox(0.09 * S, 0.10 * S, 0.09 * S, 0.02 * S, 1, 2.4), matNavWhite, false);
    bowLight.position.set(0, L.forecastleY + 1.08 * S, L.halfL - 0.52 * S);
    chassisPivot.add(jackstaff, bowLight);

    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.25, 0], [L.rBollard * 1.25, 0.04 * S],
        [L.rBollard, 0.06 * S], [L.rBollard, 0.17 * S],
        [L.rBollard * 1.35, 0.18 * S], [L.rBollard * 1.35, 0.22 * S], [0, 0.22 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bulwark = makeMesh(`hull_bulwark_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.bulwarkH, L.length * 0.66, 0.02 * S, 1, 2.4)), matHull);
        bulwark.position.set(sgn * (L.halfW - 0.07 * S), L.deckY + L.bulwarkH * 0.45, -0.32 * S);
        const rubRail = makeMesh(`hull_rubrail_${tag}`, makeRoundedBox(0.10 * S, 0.11 * S, L.length * 0.68, 0.025 * S, 1, 2.4), matDarkIron);
        rubRail.position.set(sgn * (L.halfW + 0.015 * S), L.deckY - 0.16 * S, -0.18 * S);
        const anchor = makeMesh(`bow_anchor_${tag}`, makeRoundedBox(0.08 * S, 0.34 * S, 0.24 * S, 0.02 * S, 1, 2.4), matDarkIron);
        anchor.position.set(sgn * (L.halfW * 0.54), L.deckY - 0.22 * S, L.halfL - 1.12 * S);
        anchor.rotation.y = sgn * 0.42;
        chassisPivot.add(bulwark, rubRail, anchor);

        for (const [bIdx, bZ] of [L.halfL - 1.48 * S, -L.halfL + 0.55 * S].entries()) {
            const bX = bIdx === 0 ? sgn * (L.halfW * 0.58) : sgn * (L.halfW * 0.72);
            const bY = bIdx === 0 ? L.forecastleY + 0.02 * S : L.deckY + 0.05 * S;
            const bol = makeMesh(`deck_bollard_${tag}_${bIdx}`, bollardGeo, matDarkIron);
            bol.position.set(bX, bY, bZ);
            chassisPivot.add(bol);
        }
    }
    bollardGeo.dispose();

    const skeg = makeMesh('stern_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.52 * S, 1.35 * S, 0.03 * S, 1, 2.4)), matLowerHull);
    skeg.position.set(0, 0.34 * S, -L.halfL + 1.52 * S);
    chassisPivot.add(skeg);

    const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', chassisPivot, [0, 0.36 * S, -L.halfL + 0.76 * S], {
        role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'z' }
    }));
    const propHubGeo = makeLatheProfile([[0, -0.14 * S], [0.095 * S, -0.10 * S], [0.11 * S, 0.08 * S], [0, 0.14 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    propPivot.add(makeMesh('propeller_hub', propHubGeo, matBrass));
    const bladeGeo = makeBeveledExtrude([
        [-0.035 * S, 0.05 * S], [0.035 * S, 0.05 * S],
        [0.085 * S, L.rProp * 0.82], [0.025 * S, L.rProp], [-0.065 * S, L.rProp * 0.78]
    ], 0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 });
    for (let i = 0; i < 4; i++) {
        const bladeHold = makeGroup(`prop_blade_hold_${i}`);
        bladeHold.rotation.z = (i * Math.PI) * 0.5;
        const blade = makeMesh(`propeller_blade_${i}`, bladeGeo, matBrass);
        blade.rotation.y = 0.36;
        bladeHold.add(blade);
        propPivot.add(bladeHold);
    }
    bladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, 0.38 * S, -L.halfL + 0.34 * S], {
        role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderBlade = makeMesh('stern_rudder_blade', makeBeveledExtrude([
        [0.08 * S, -0.30 * S], [-0.26 * S, -0.26 * S], [-0.28 * S, 0.28 * S], [0.08 * S, 0.32 * S]
    ], 0.07 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }), matLowerHull);
    rudderPivot.add(rudderBlade);

    const superGroup = makeGroup('superstructure_group');
    chassisPivot.add(superGroup);

    for (let t = 0; t < 3; t++) {
        const inset = t * 0.11 * S;
        const tierW = L.superW - inset * 2;
        const tierD = L.superD - inset * 1.4;
        const tierY = L.superBaseY + (t + 0.5) * L.tierH;
        const block = makeMesh(`super_deck_tier_${t}`, bakeConvexEdgeHighlight(makeRoundedBox(tierW, L.tierH + 0.02 * S, tierD, 0.04 * S, 2, 2.4)), matSuper);
        block.position.set(0, tierY, L.superZ - t * 0.05 * S);
        superGroup.add(block);

        const winFront = makeMesh(`cabin_win_front_${t}`, makeRecessedPanel(tierW * 0.72, 0.18 * S, 0.06 * S, 0.02 * S, 0.028 * S, 0.006 * S), matDarkIron);
        winFront.position.set(0, tierY + 0.04 * S, L.superZ - t * 0.05 * S + tierD * 0.5 + 0.008 * S);
        const winGlow = makeMesh(`cabin_glow_front_${t}`, makeRoundedBox(tierW * 0.66, 0.13 * S, 0.022 * S, 0.006 * S, 1, 2.4), matCabinGlow, false);
        winGlow.position.set(0, tierY + 0.04 * S, L.superZ - t * 0.05 * S + tierD * 0.5 + 0.022 * S);
        superGroup.add(winFront, winGlow);

        const winAft = makeMesh(`cabin_win_aft_${t}`, makeRoundedBox(tierW * 0.58, 0.14 * S, 0.026 * S, 0.006 * S, 1, 2.4), matCabinGlow, false);
        winAft.position.set(0, tierY + 0.04 * S, L.superZ - t * 0.05 * S - tierD * 0.5 - 0.012 * S);
        superGroup.add(winAft);
    }

    const bridgeBaseY = L.superBaseY + 3 * L.tierH;
    const bridgeZ = L.superZ + 0.06 * S;
    const bridgeFloor = makeMesh('bridge_wing_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, 0.22 * S, L.bridgeD, 0.04 * S, 2, 2.4)), matSuper);
    bridgeFloor.position.set(0, bridgeBaseY + 0.09 * S, bridgeZ);
    superGroup.add(bridgeFloor);

    const whW = L.superW * 0.86;
    const whD = L.bridgeD * 0.84;
    const whCoamingY = bridgeBaseY + 0.28 * S;
    const whRoofY = bridgeBaseY + 0.20 * S + L.wheelhouseH;

    const whCoaming = makeMesh('wheelhouse_coaming', bakeConvexEdgeHighlight(makeRoundedBox(whW, 0.22 * S, whD, 0.03 * S, 1, 2.4)), matSuper);
    whCoaming.position.set(0, whCoamingY, bridgeZ);
    const whBackWall = makeMesh('wheelhouse_back_wall', bakeConvexEdgeHighlight(makeRoundedBox(whW * 0.96, L.wheelhouseH - 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.4)), matSuper);
    whBackWall.position.set(0, bridgeBaseY + 0.20 * S + (L.wheelhouseH - 0.10 * S) * 0.5, bridgeZ - whD * 0.5 + 0.08 * S);
    const whRoof = markNamedPart(makeMesh('wheelhouse_roof', bakeConvexEdgeHighlight(makeRoundedBox(whW + 0.18 * S, 0.14 * S, whD + 0.24 * S, 0.035 * S, 2, 2.4)), matSuper));
    whRoof.position.set(0, whRoofY + 0.05 * S, bridgeZ + 0.04 * S);
    superGroup.add(whCoaming, whBackWall, whRoof);

    const pillarCoords = [
        [-whW * 0.47, bridgeZ + whD * 0.47],
        [-whW * 0.18, bridgeZ + whD * 0.48],
        [whW * 0.18, bridgeZ + whD * 0.48],
        [whW * 0.47, bridgeZ + whD * 0.47],
        [-whW * 0.47, bridgeZ - whD * 0.08],
        [whW * 0.47, bridgeZ - whD * 0.08]
    ];
    pillarCoords.forEach(([px, pz], idx) => {
        makeStrutBetween(
            `wheelhouse_pillar_${idx}`,
            [px, whCoamingY + 0.06 * S, pz],
            [px * 0.98, whRoofY + 0.02 * S, pz + (idx < 4 ? 0.04 * S : 0)],
            0.032 * S, matSuper, { embed: 0.03 * S, parent: superGroup }
        );
    });

    const glassH = L.wheelhouseH - 0.20 * S;
    const glassY = whCoamingY + 0.10 * S + glassH * 0.5;
    const frontGlass = makeMesh('wheelhouse_glass_front', makeRoundedBox(whW * 0.90, glassH, 0.028 * S, 0.006 * S, 1, 2.4), matGlass, false);
    frontGlass.position.set(0, glassY, bridgeZ + whD * 0.46);
    frontGlass.rotation.x = -0.08;
    frontGlass.userData.aoOccluder = false;
    superGroup.add(frontGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`wheelhouse_glass_${tag}`, makeRoundedBox(0.028 * S, glassH, whD * 0.78, 0.006 * S, 1, 2.4), matGlass, false);
        sideGlass.position.set(sgn * (whW * 0.46), glassY, bridgeZ + 0.04 * S);
        sideGlass.userData.aoOccluder = false;
        const wingRail = makeMesh(`bridge_wing_rail_${tag}`, makeRoundedBox(0.46 * S, 0.16 * S, L.bridgeD * 0.88, 0.02 * S, 1, 2.4), matSuper);
        wingRail.position.set(sgn * (L.bridgeW * 0.5 - 0.24 * S), bridgeBaseY + 0.26 * S, bridgeZ);
        const navLight = makeMesh(`bridge_nav_light_${tag}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.14 * S, 0.02 * S, 1, 2.4), sgn > 0 ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (L.bridgeW * 0.5 - 0.04 * S), bridgeBaseY + 0.36 * S, bridgeZ + L.bridgeD * 0.36);
        superGroup.add(sideGlass, wingRail, navLight);
    }

    const helmConsole = makeMesh('bridge_helm_console', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.28 * S, 0.28 * S, 0.025 * S, 1, 2.4)), matDarkIron);
    helmConsole.position.set(0, bridgeBaseY + 0.30 * S, bridgeZ + whD * 0.20);
    superGroup.add(helmConsole);
    mountSurfaceDecal('decal_bridge_helm', helmConsole, matHelmDecal, [0.58 * S, 0.20 * S], {
        face: '+y', surfaceOffset: 0.005 * S, parent: superGroup
    });

    const helmSeat = makeMesh('bridge_captain_seat', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.36 * S, 0.24 * S, 0.03 * S, 1, 2.4)), matDarkIron);
    helmSeat.position.set(0, bridgeBaseY + 0.34 * S, bridgeZ - 0.08 * S);
    superGroup.add(helmSeat);

    const funnelZ = L.superZ - L.superD * 0.44;
    const funnelBaseY = L.superBaseY + 2.4 * L.tierH;
    const funnelCasing = markNamedPart(makeMesh('ship_funnel_casing', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 1.38 * S, 0.92 * S, 0.08 * S, 2, 2.4, 0.82)), matFunnel));
    funnelCasing.position.set(0, funnelBaseY + 0.58 * S, funnelZ);
    funnelCasing.rotation.x = -0.10;
    const funnelStripe = makeMesh('ship_funnel_stripe', makeRoundedBox(0.76 * S, 0.24 * S, 0.90 * S, 0.06 * S, 1, 2.4), matFunnelBand);
    funnelStripe.position.set(0, funnelBaseY + 0.72 * S, funnelZ - 0.02 * S);
    funnelStripe.rotation.x = -0.10;
    const funnelCap = makeMesh('ship_funnel_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.14 * S, 0.84 * S, 0.05 * S, 1, 2.4)), matDarkIron);
    funnelCap.position.set(0, funnelBaseY + 1.24 * S, funnelZ - 0.07 * S);
    funnelCap.rotation.x = -0.10;
    superGroup.add(funnelCasing, funnelStripe, funnelCap);

    const exhaustPipeGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.32 * S], [0, 0.32 * S]], 10);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`funnel_exhaust_${sgn > 0 ? 'l' : 'r'}`, exhaustPipeGeo, matDarkIron);
        pipe.position.set(sgn * 0.16 * S, funnelBaseY + 1.26 * S, funnelZ - 0.08 * S);
        superGroup.add(pipe);
    }
    exhaustPipeGeo.dispose();

    const mastX = 0.24 * S;
    const mastZ = bridgeZ + 0.06 * S;
    const mastBaseY = whRoofY + 0.10 * S;
    const mastShaft = makeMesh('radar_mast_shaft', makeLatheProfile([[0, 0], [L.rMast * 1.25, 0], [L.rMast * 0.65, 1.48 * S], [0, 1.52 * S]], 10), matSuper);
    mastShaft.position.set(mastX, mastBaseY, mastZ);
    const yardarm = makeMesh('radar_mast_yardarm', makeRoundedBox(1.18 * S, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.4), matSuper);
    yardarm.position.set(mastX, mastBaseY + 0.92 * S, mastZ);
    const mastLight = makeMesh('mast_top_light', makeRoundedBox(0.10 * S, 0.11 * S, 0.10 * S, 0.02 * S, 1, 2.4), matNavWhite, false);
    mastLight.position.set(mastX, mastBaseY + 1.54 * S, mastZ);
    superGroup.add(mastShaft, yardarm, mastLight);

    const radomeGeo = makeLatheProfile([
        [0, 0], [L.rRadome * 0.65, 0.02 * S], [L.rRadome, 0.16 * S],
        [L.rRadome * 0.92, 0.28 * S], [0, 0.34 * S]
    ], 12);
    const radome = makeMesh('bridge_satcom_radome', radomeGeo, matSuper);
    radome.position.set(-0.56 * S, mastBaseY, bridgeZ - 0.08 * S);
    superGroup.add(radome);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [mastX, mastBaseY + 1.22 * S, mastZ + 0.08 * S], {
        role: 'radar_sweep', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarPed = makeMesh('radar_scanner_ped', makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.4), matSuper);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.085 * S, 0.11 * S, 0.02 * S, 1, 2.4)), matSuper);
    radarBar.position.set(0, 0.08 * S, 0);
    radarPivot.add(radarPed, radarBar);

    const lbX = -L.superW * 0.5 - 0.18 * S;
    const lbY = L.superBaseY + 1.15 * L.tierH;
    const lbZ = L.superZ - 0.12 * S;
    const lifeboatGeo = makeLatheProfile([
        [0, -0.52 * S], [0.16 * S, -0.34 * S], [0.20 * S, 0], [0.16 * S, 0.34 * S], [0, 0.52 * S]
    ], 10);
    lifeboatGeo.rotateX(Math.PI * 0.5);
    const lifeboat = markNamedPart(makeMesh('starboard_lifeboat', lifeboatGeo, matLifeboat));
    lifeboat.position.set(lbX, lbY, lbZ);
    superGroup.add(lifeboat);
    for (const dZ of [-0.28 * S, 0.28 * S]) {
        makeStrutBetween(`lifeboat_davit_${dZ > 0 ? 'f' : 'a'}`, [lbX + 0.24 * S, lbY - 0.16 * S, lbZ + dZ], [lbX, lbY + 0.14 * S, lbZ + dZ], 0.032 * S, matDarkIron, { embed: 0.03 * S, parent: superGroup });
    }

    const cargoGroup = makeGroup('cargo_containers_group');
    chassisPivot.add(cargoGroup);

    const totalCargoZ = L.cargoEndZ - L.cargoStartZ;
    const bayLen = (totalCargoZ - (L.bayCount - 1) * L.cGapZ) / L.bayCount;
    const hatchH = 0.14 * S;
    const gridW = L.colCount * L.cW + (L.colCount - 1) * L.cGapX;

    const cGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cW, L.cH, bayLen * 0.96, 0.022 * S, 1, 2.5));
    const capGeo = makeRoundedBox(L.cW * 0.94, 0.025 * S, bayLen * 0.90, 0.008 * S, 1, 2.4);

    for (let b = 0; b < L.bayCount; b++) {
        const bayZ = L.cargoStartZ + (b + 0.5) * bayLen + b * L.cGapZ;
        const hatch = makeMesh(`cargo_hatch_${b}`, bakeConvexEdgeHighlight(makeRoundedBox(gridW + 0.18 * S, hatchH, bayLen + 0.06 * S, 0.02 * S, 1, 2.4)), matDarkIron);
        hatch.position.set(0, L.deckY + hatchH * 0.5 + 0.02 * S, bayZ);
        cargoGroup.add(hatch);

        for (let col = 0; col < L.colCount; col++) {
            const cx = -gridW * 0.5 + (col + 0.5) * L.cW + col * L.cGapX;
            const colTiers = (b === L.bayCount - 1 && (col === 0 || col === L.colCount - 1) && L.containerTiers >= 3)
                ? L.containerTiers - 1
                : L.containerTiers;
            for (let tier = 0; tier < colTiers; tier++) {
                const cy = L.deckY + hatchH + 0.02 * S + (tier + 0.5) * (L.cH + 0.012 * S);
                const matIdx = (b * 5 + col * 3 + tier * 2) % containerMats.length;
                const box = makeMesh(`iso_container_${b}_${col}_${tier}`, cGeo, containerMats[matIdx]);
                box.position.set(cx, cy, bayZ);
                cargoGroup.add(box);
                if (tier === colTiers - 1) {
                    const topRib = makeMesh(`iso_container_cap_${b}_${col}`, capGeo, matDarkIron);
                    topRib.position.set(cx, cy + L.cH * 0.5 + 0.006 * S, bayZ);
                    cargoGroup.add(topRib);
                }
            }
        }
    }
    cGeo.dispose();
    capGeo.dispose();

    if (hasDeckCrane) {
        const cranePed = markNamedPart(makeMesh('deck_crane_pedestal', makeLatheProfile([
            [0, 0], [0.28 * S, 0], [0.24 * S, L.cranePedH], [0, L.cranePedH]
        ], 12), matCrane));
        cranePed.position.set(L.craneX, L.deckY + 0.02 * S, L.craneZ);
        chassisPivot.add(cranePed);

        const craneYawPivot = markNamedPart(mountPivotAtLocal('crane_yaw_pivot', chassisPivot, [L.craneX, L.deckY + L.cranePedH, L.craneZ], {
            role: 'turret_yaw', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));
        const craneHouse = makeMesh('deck_crane_house', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.72 * S, 0.68 * S, 0.05 * S, 2, 2.4)), matCrane);
        craneHouse.position.set(0, 0.36 * S, -0.06 * S);
        const craneCabGlass = makeMesh('deck_crane_cab_glass', makeRoundedBox(0.32 * S, 0.28 * S, 0.04 * S, 0.01 * S, 1, 2.4), matGlass, false);
        craneCabGlass.position.set(-0.08 * S, 0.44 * S, 0.28 * S);
        craneCabGlass.userData.aoOccluder = false;
        craneYawPivot.add(craneHouse, craneCabGlass);

        const craneBoomPivot = markNamedPart(mountPivotAtLocal('crane_boom_pivot', craneYawPivot, [0, 0.26 * S, 0.24 * S], {
            role: 'boom_pitch', axes: ['x'], limitsDeg: { x: [-48, 12] }
        }));
        const craneBoomHost = makeOffsetGroup(craneBoomPivot, 'crane_boom_offset', { rot: [-0.52, 0, 0] });
        const boomArm = markNamedPart(makeMesh('deck_crane_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, L.craneBoomLen, 0.03 * S, 1, 2.5)), matCrane));
        boomArm.position.set(0, 0, L.craneBoomLen * 0.5 - 0.08 * S);
        const boomTipSheave = makeMesh('deck_crane_sheave', makeRoundedBox(0.30 * S, 0.22 * S, 0.22 * S, 0.03 * S, 1, 2.4), matDarkIron);
        boomTipSheave.position.set(0, -0.04 * S, L.craneBoomLen - 0.08 * S);
        craneBoomHost.add(boomArm, boomTipSheave);

        buildTelescopingPiston(
            'crane_luff_piston',
            craneYawPivot, [0, 0.56 * S, 0.16 * S],
            craneBoomHost, [0, 0.10 * S, L.craneBoomLen * 0.44],
            [0.055 * S, 0.036 * S],
            { cylinder: matDarkIron, rod: matChrome },
            { maxStrokeRatio: 2.1 }
        );

        addSocket('claw_tip', craneBoomHost, [0, -0.18 * S, L.craneBoomLen - 0.08 * S], [0, 0, 0], {
            accepts: ['pickup', 'prop_small']
        });
    }

    mountSurfaceDecal('decal_hull_port', upperHullMesh, matHullDecal, [3.2 * S, 0.62 * S], {
        face: '+x', offsetUV: [0.35 * S, -0.04 * S], surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_hull_starboard', upperHullMesh, matHullDecal, [3.2 * S, 0.62 * S], {
        face: '-x', offsetUV: [-0.35 * S, -0.04 * S], surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_stern_name', upperHullMesh, matSternDecal, [1.55 * S, 0.36 * S], {
        face: '-z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    addSocket('driver_seat', chassisPivot, [0, bridgeBaseY + 0.36 * S, bridgeZ - 0.08 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('vfx_exhaust', chassisPivot, [0, funnelBaseY + 1.60 * S, funnelZ - 0.08 * S], [0, 0, 0], {
        accepts: ['vfx_trail']
    });

    addAutoCollider(upperHullMesh, { name: 'col_ship_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(superGroup, { name: 'col_ship_bridge', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(cargoGroup, { name: 'col_ship_cargo', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            envelopeLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.width.toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4))
        }
    });
}