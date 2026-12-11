// Asset: naval_destroyer_ship | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Modern stealth guided-missile destroyer with lofted tumblehome hull, glazed bridge,
// articulated 127mm deck turret, spinning radar array, twin propellers, and VLS/hangar bays.

export const meta = {
    id: 'naval_destroyer_ship',
    name: 'Stealth Guided-Missile Destroyer',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'openable_bay', 'naval_warship'],
    sceneTags: ['vehicle', 'ship', 'destroyer', 'warship', 'military', 'naval', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fleet_slate', options: ['fleet_slate', 'arctic_patrol', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.45 },
        hasMissileRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fleet Destroyer', values: { colorway: 'fleet_slate', accentColor: '', hullLength: 6.4, hasMissileRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Corvette Patrol', values: { colorway: 'arctic_patrol', accentColor: '', hullLength: 5.6, hasMissileRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Flagship Battle Ready', values: { colorway: 'fleet_slate', accentColor: '', hullLength: 7.3, hasMissileRack: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Stealth', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', hullLength: 6.85, hasMissileRack: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Escort Frigate Open', values: { colorway: 'arctic_patrol', accentColor: '#FF9E2C', hullLength: 6.4, hasMissileRack: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['naval_patrol_helicopter', 'amphibious_assault_hovercraft', 'coastal_radar_outpost', 'harbor_supply_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeLoftSurface, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fleet_slate', 'arctic_patrol', 'stealth_obsidian'], 'fleet_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.6, 7.4, 6.4);
    const hasMissileRack = options.hasMissileRack !== undefined ? Boolean(options.hasMissileRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasMissileRack, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fleet_slate: {
            hull: '#6E7C8C', lower: '#8C3338', deck: '#383F49', superTrim: '#4E5866',
            darkMetal: '#2B313B', steel: '#B8C4D0', brass: '#D4A24C', dome: '#E8EEF5', light: '#00E5FF'
        },
        arctic_patrol: {
            hull: '#B9C7D4', lower: '#A8383B', deck: '#444E5A', superTrim: '#6A7B8E',
            darkMetal: '#2F3640', steel: '#D0DCE6', brass: '#CFA049', dome: '#F4F8FC', light: '#FF9E2C'
        },
        stealth_obsidian: {
            hull: '#353C47', lower: '#5C262B', deck: '#232830', superTrim: '#2A303A',
            darkMetal: '#1B1F26', steel: '#8B96A4', brass: '#B88D44', dome: '#596370', light: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fleet_slate;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        width: 1.68 * S,
        halfW: 0.84 * S,
        keelY: 0.04 * S,
        waterlineY: 0.34 * S,
        deckY: 0.72 * S,
        forecastleY: 0.84 * S,
        heliDeckY: 0.64 * S,
        deckhouseTopY: 1.28 * S,
        bridgeFloorY: 1.28 * S,
        bridgeRoofY: 1.76 * S,
        mastTopY: 2.58 * S,
        rProp: 0.145 * S,
        rBarrel: 0.036 * S,
        rDome: 0.13 * S,
        rCapstan: 0.068 * S,
        turretZ: hullLength * 0.285 * S,
        vlsZ: hullLength * 0.175 * S,
        bridgeZ: hullLength * 0.035 * S,
        hangarRearZ: -hullLength * 0.23 * S,
        heliCenterZ: -hullLength * 0.37 * S
    });

    const matHull = makeMat('mat_ship_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.54, metalness: 0.20, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matLowerHull = makeMat('mat_ship_lower', 'secondary_trim', {
        color: pal.lower, roughness: 0.72, metalness: 0.06, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDeck = makeMat('mat_ship_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matSuperTrim = makeMat('mat_ship_super', 'primary_surface', {
        color: pal.superTrim, roughness: 0.50, metalness: 0.22, microKind: 'panel_lines'
    });
    const matDarkMetal = makeMat('mat_ship_dark', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.74, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_ship_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_ship_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matDome = makeMat('mat_ship_dome', 'primary_surface', {
        color: pal.dome, roughness: 0.38, metalness: 0.08
    });
    const matGlass = makeMat('mat_ship_glass', 'glass_clear', {
        color: '#7EC8E3', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_ship_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_ship_nav_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.3,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_ship_nav_green', 'emissive_core', {
        color: '#2CE88A', roughness: 0.14, metalness: 0.05,
        emissive: '#2CE88A', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#2CE88A', dayEmissiveIntensity: 0.3,
        nightEmissive: '#2CE88A', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matWarmBay = makeMat('mat_ship_warm_bay', 'emissive_core', {
        color: '#FFB85C', roughness: 0.18, metalness: 0.05,
        emissive: '#FFB85C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FFB85C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFB85C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalHullNum = makeCanvasDecal('decal_hull_number', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 26, 34, 0.18)';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F2F7FC';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DDG-88', w * 0.5, h * 0.53, w - 64);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.06, transparent: true });

    const decalHelipad = makeCanvasDecal('decal_helipad_h', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2C333D';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFBE3B';
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.setLineDash([28, 18]);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#F5F9FC';
        ctx.font = 'bold 230px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H', w * 0.5, h * 0.53, w * 0.55);
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.04, clipCircle: true, transparent: true });

    const decalRadarConsole = makeCanvasDecal('decal_bridge_radar', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B2A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        for (const r of [42, 84, 120]) {
            ctx.beginPath();
            ctx.arc(w * 0.32, h * 0.5, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.strokeStyle = '#2CE88A';
        ctx.beginPath();
        ctx.moveTo(w * 0.32, h * 0.5);
        ctx.lineTo(w * 0.32 + 95, h * 0.5 - 65);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('CIC NAV', w * 0.62, h * 0.32, w * 0.34);
        ctx.fillStyle = '#FFBE3B';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('HDG 042', w * 0.62, h * 0.56, w * 0.34);
        ctx.fillStyle = '#2CE88A';
        ctx.fillText('VLS RDY', w * 0.62, h * 0.76, w * 0.34);
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fleet_slate;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_ship_hull) matByName.mat_ship_hull.color.set(p.hull);
        if (matByName.mat_ship_lower) matByName.mat_ship_lower.color.set(p.lower);
        if (matByName.mat_ship_deck) matByName.mat_ship_deck.color.set(p.deck);
        if (matByName.mat_ship_super) matByName.mat_ship_super.color.set(p.superTrim);
        if (matByName.mat_ship_dark) matByName.mat_ship_dark.color.set(p.darkMetal);
        if (matByName.mat_ship_steel) matByName.mat_ship_steel.color.set(p.steel);
        if (matByName.mat_ship_brass) matByName.mat_ship_brass.color.set(p.brass);
        if (matByName.mat_ship_dome) matByName.mat_ship_dome.color.set(p.dome);
        if (matByName.mat_ship_light) {
            matByName.mat_ship_light.color.set(lx);
            setDayEmissive(matByName.mat_ship_light, lx, 0.35);
            setNightEmissive(matByName.mat_ship_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const hullSection = (beamHalf, keelY, chineY, deckY, tumbleIn = 0.08) => {
        const kW = Math.max(0.02 * S, beamHalf * 0.24);
        const cW = beamHalf;
        const dW = Math.max(0.03 * S, beamHalf * (1.0 - tumbleIn));
        return [
            [-kW, keelY], [kW, keelY],
            [cW, chineY], [dW, deckY],
            [0, deckY + 0.008 * S],
            [-dW, deckY], [-cW, chineY]
        ];
    };

    const hullPath = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.72],
        [0, 0, -L.halfL * 0.28],
        [0, 0, L.halfL * 0.22],
        [0, 0, L.halfL * 0.62],
        [0, 0, L.halfL * 0.88],
        [0, 0, L.halfL]
    ];
    const upperStations = [
        { t: 0.00, profile: hullSection(L.halfW * 0.72, L.waterlineY - 0.02 * S, L.waterlineY + 0.08 * S, L.heliDeckY, 0.04) },
        { t: 0.14, profile: hullSection(L.halfW * 0.88, L.waterlineY - 0.02 * S, L.waterlineY + 0.10 * S, L.heliDeckY + 0.02 * S, 0.06) },
        { t: 0.36, profile: hullSection(L.halfW * 1.00, L.waterlineY - 0.02 * S, L.waterlineY + 0.10 * S, L.deckY, 0.08) },
        { t: 0.61, profile: hullSection(L.halfW * 0.96, L.waterlineY - 0.02 * S, L.waterlineY + 0.10 * S, L.deckY + 0.03 * S, 0.08) },
        { t: 0.81, profile: hullSection(L.halfW * 0.66, L.waterlineY - 0.02 * S, L.waterlineY + 0.12 * S, L.forecastleY, -0.06) },
        { t: 0.94, profile: hullSection(L.halfW * 0.26, L.waterlineY - 0.01 * S, L.waterlineY + 0.16 * S, L.forecastleY + 0.06 * S, -0.10) },
        { t: 1.00, profile: hullSection(0.035 * S, L.waterlineY + 0.04 * S, L.waterlineY + 0.22 * S, L.forecastleY + 0.10 * S, 0.0) }
    ];
    const upperHullGeo = makeLoftSurface(hullPath, upperStations, {
        tubularSeg: 28, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const upperHullMesh = markNamedPart(makeMesh('destroyer_upper_hull', upperHullGeo, matHull));
    chassisPivot.add(upperHullMesh);
    upperHullGeo.dispose();

    const lowerStations = [
        { t: 0.00, profile: hullSection(L.halfW * 0.70, L.keelY + 0.14 * S, L.keelY + 0.22 * S, L.waterlineY + 0.012 * S, -0.04) },
        { t: 0.14, profile: hullSection(L.halfW * 0.86, L.keelY + 0.05 * S, L.keelY + 0.18 * S, L.waterlineY + 0.012 * S, -0.04) },
        { t: 0.36, profile: hullSection(L.halfW * 0.98, L.keelY, L.keelY + 0.16 * S, L.waterlineY + 0.012 * S, -0.03) },
        { t: 0.61, profile: hullSection(L.halfW * 0.94, L.keelY, L.keelY + 0.16 * S, L.waterlineY + 0.012 * S, -0.03) },
        { t: 0.81, profile: hullSection(L.halfW * 0.62, L.keelY + 0.02 * S, L.keelY + 0.18 * S, L.waterlineY + 0.012 * S, -0.02) },
        { t: 0.94, profile: hullSection(L.halfW * 0.24, L.keelY + 0.06 * S, L.keelY + 0.20 * S, L.waterlineY + 0.012 * S, 0.0) },
        { t: 1.00, profile: hullSection(0.035 * S, L.keelY + 0.14 * S, L.keelY + 0.24 * S, L.waterlineY + 0.012 * S, 0.0) }
    ];
    const lowerHullGeo = makeLoftSurface(hullPath, lowerStations, {
        tubularSeg: 24, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    chassisPivot.add(markNamedPart(makeMesh('destroyer_lower_hull', lowerHullGeo, matLowerHull)));
    lowerHullGeo.dispose();

    const sonarGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0.04 * S], [0.14 * S, 0.22 * S], [0.125 * S, 0.44 * S], [0.065 * S, 0.56 * S], [0, 0.60 * S]
    ], 12);
    sonarGeo.rotateX(Math.PI * 0.5);
    const sonarBulb = makeMesh('bow_sonar_bulb', sonarGeo, matLowerHull);
    sonarBulb.position.set(0, L.keelY + 0.14 * S, L.halfL * 0.80);
    chassisPivot.add(sonarBulb);
    sonarGeo.dispose();

    const mainDeck = makeMesh('deck_main_plate', makeRoundedBox(L.width * 0.86, 0.04 * S, L.length * 0.52, 0.012 * S, 2, 2.5), matDeck);
    mainDeck.position.set(0, L.deckY + 0.016 * S, L.halfL * 0.04);
    const foreDeck = makeMesh('deck_forecastle_plate', makeRoundedBox(L.width * 0.58, 0.04 * S, L.length * 0.24, 0.012 * S, 2, 2.5), matDeck);
    foreDeck.position.set(0, L.forecastleY - 0.01 * S, L.halfL * 0.56);
    const heliDeck = makeMesh('deck_helipad_plate', makeRoundedBox(L.width * 0.72, 0.045 * S, L.length * 0.25, 0.014 * S, 2, 2.5), matDeck);
    heliDeck.position.set(0, L.heliDeckY + 0.015 * S, L.heliCenterZ);
    chassisPivot.add(mainDeck, foreDeck, heliDeck);

    mountSurfaceDecal('helipad_mark_decal', heliDeck, decalHelipad, [L.width * 0.56, L.width * 0.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bulwark = makeMesh(`deck_bulwark_${tag}`, makeRoundedBox(0.055 * S, 0.11 * S, L.length * 0.44, 0.012 * S, 2, 2.4), matHull);
        bulwark.position.set(sgn * (L.halfW * 0.87), L.deckY + 0.06 * S, -L.halfL * 0.02);
        chassisPivot.add(bulwark);

        const flankPlate = makeMesh(`hull_number_plate_${tag}`, makeRoundedBox(0.03 * S, 0.22 * S, 0.54 * S, 0.008 * S, 1, 2.4), matHull);
        flankPlate.position.set(sgn * (L.halfW * 0.70), L.waterlineY + 0.26 * S, L.halfL * 0.54);
        flankPlate.rotation.y = sgn * -0.25;
        chassisPivot.add(flankPlate);
        mountSurfaceDecal(`hull_num_decal_${tag}`, flankPlate, decalHullNum, [0.46 * S, 0.18 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const anchor = makeMesh(`bow_anchor_${tag}`, makeRoundedBox(0.06 * S, 0.16 * S, 0.12 * S, 0.014 * S, 2, 2.4), matDarkMetal);
        anchor.position.set(sgn * (L.halfW * 0.42), L.waterlineY + 0.28 * S, L.halfL * 0.76);
        anchor.rotation.y = sgn * -0.38;
        chassisPivot.add(anchor);
    }

    const skegPts = [[-0.08 * S, 0], [0.46 * S, 0], [0.54 * S, 0.22 * S], [-0.04 * S, 0.22 * S]];
    const skegGeo = makeBeveledExtrude(skegPts, 0.09 * S, 0.012 * S, { axis: 'x' });
    const skeg = makeMesh('stern_keel_skeg', skegGeo, matLowerHull);
    skeg.position.set(0, L.keelY + 0.04 * S, -L.halfL * 0.76);
    chassisPivot.add(skeg);
    skegGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.keelY + 0.16 * S, -L.halfL * 0.88], {
        role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderPts = [[-0.14 * S, -0.14 * S], [0.06 * S, -0.12 * S], [0.08 * S, 0.12 * S], [-0.10 * S, 0.12 * S]];
    const rudderGeo = makeBeveledExtrude(rudderPts, 0.042 * S, 0.01 * S, { axis: 'x' });
    rudderPivot.add(makeMesh('stern_rudder_blade', rudderGeo, matLowerHull));
    rudderGeo.dispose();

    const propHubGeo = makeLatheProfile([[0, -0.05 * S], [0.036 * S, -0.04 * S], [0.042 * S, 0.03 * S], [0.018 * S, 0.07 * S], [0, 0.08 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    const propBladeGeo = makeRoundedBox(0.038 * S, L.rProp * 0.92, 0.016 * S, 0.005 * S, 1, 2.2);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * 0.30 * S;
        const py = L.keelY + 0.13 * S;
        const pz = -L.halfL * 0.80;
        makeStrutBetween(`prop_shaft_${tag}`, [px * 0.72, py + 0.09 * S, pz + 0.56 * S], [px, py, pz], 0.026 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`prop_vstrut_${tag}`, [px * 0.95, py + 0.18 * S, pz + 0.12 * S], [px, py, pz + 0.06 * S], 0.018 * S, matLowerHull, { embed: 0.025 * S, parent: chassisPivot });
        const pPivot = markNamedPart(mountPivotAtLocal(`propeller_${tag}_pivot`, chassisPivot, [px, py, pz], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        pPivot.add(makeMesh(`prop_hub_${tag}`, propHubGeo, matBrass));
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const blade = makeMesh(`prop_blade_${tag}_${b}`, propBladeGeo, matBrass);
            blade.position.set(Math.cos(ang) * L.rProp * 0.48, Math.sin(ang) * L.rProp * 0.48, 0);
            blade.rotation.z = ang + Math.PI * 0.5;
            blade.rotation.y = sgn * 0.42;
            pPivot.add(blade);
        }
        addSocket(`thruster_fx_${tag === 'l' ? '1' : '2'}`, chassisPivot, [px, py, pz - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    propHubGeo.dispose();
    propBladeGeo.dispose();

    const capstanGeo = makeLatheProfile([
        [0, 0], [L.rCapstan * 1.15, 0], [L.rCapstan * 0.85, 0.04 * S],
        [L.rCapstan * 0.85, 0.12 * S], [L.rCapstan * 1.1, 0.15 * S], [0, 0.16 * S]
    ], 12);
    const capstan = makeMesh('bow_anchor_capstan', capstanGeo, matDarkMetal);
    capstan.position.set(0, L.forecastleY, L.halfL * 0.78);
    chassisPivot.add(capstan);
    capstanGeo.dispose();

    const vlsBay = makeMesh('vls_missile_bay', makeRecessedPanel(0.56 * S, 0.12 * S, 0.56 * S, 0.05 * S, 0.075 * S, 0.01 * S, { upAxis: '+y' }), matDarkMetal);
    vlsBay.position.set(0, L.forecastleY + 0.02 * S, L.vlsZ);
    chassisPivot.add(vlsBay);
    const vlsCapGeo = makeRoundedBox(0.095 * S, 0.04 * S, 0.095 * S, 0.01 * S, 1, 2.2);
    for (let ix = 0; ix < 3; ix++) {
        for (let iz = 0; iz < 2; iz++) {
            const cell = makeMesh(`vls_cell_${ix}_${iz}`, vlsCapGeo, (ix + iz) % 2 === 0 ? matSteel : matLight, false);
            cell.position.set((ix - 1) * 0.135 * S, L.forecastleY + 0.048 * S, L.vlsZ + (iz - 0.5) * 0.155 * S);
            chassisPivot.add(cell);
        }
    }
    vlsCapGeo.dispose();

    const vlsHatchPivot = markNamedPart(mountPivotAtLocal('vls_hatch_pivot', chassisPivot, [0, L.forecastleY + 0.08 * S, L.vlsZ - 0.25 * S], {
        role: 'vls_hatch', axes: ['x'], limitsDeg: { x: [-78, 0] }, defaultOpenRatio: openAmount
    }));
    const vlsHatchOff = makeOffsetGroup(vlsHatchPivot, 'vls_hatch_offset', { rot: [-openAmount * 1.25, 0, 0] });
    const vlsHatch = makeMesh('vls_armor_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.036 * S, 0.52 * S, 0.01 * S, 2, 2.4)), matSuperTrim);
    vlsHatch.position.set(0, 0.018 * S, 0.25 * S);
    vlsHatchOff.add(vlsHatch);

    const barbetteGeo = makeLatheProfile([
        [0, 0], [0.25 * S, 0], [0.24 * S, 0.14 * S], [0.21 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const barbette = makeMesh('turret_barbette', barbetteGeo, matSuperTrim);
    barbette.position.set(0, L.forecastleY - 0.01 * S, L.turretZ);
    chassisPivot.add(barbette);
    barbetteGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.forecastleY + 0.16 * S, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-145, 145] }
    }));
    const cupolaGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.42 * S, 0.26 * S, 0.54 * S, 0.03 * S, 2, 2.2, 0.78)));
    const cupola = makeMesh('turret_stealth_cupola', cupolaGeo, matHull);
    cupola.position.set(0, 0.12 * S, -0.02 * S);
    const opticDome = makeMesh('turret_optic_pod', makeRoundedBox(0.10 * S, 0.08 * S, 0.12 * S, 0.02 * S, 2, 2.2), matDarkMetal);
    opticDome.position.set(0.14 * S, 0.26 * S, -0.06 * S);
    turretPivot.add(cupola, opticDome);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, 0.14 * S, 0.20 * S], {
        role: 'barrel_pitch', axes: ['x'], limitsDeg: { x: [-45, 8] }
    }));
    const mantlet = makeMesh('turret_mantlet', makeRoundedBox(0.16 * S, 0.14 * S, 0.14 * S, 0.02 * S, 2, 2.4), matDarkMetal);
    barrelPitchPivot.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.06 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.14 * S, 0] }
    }));
    const barrelLen = 0.78 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.45, 0], [L.rBarrel * 1.4, 0.14 * S],
        [L.rBarrel * 1.1, 0.18 * S], [L.rBarrel * 1.1, 0.34 * S],
        [L.rBarrel * 1.38, 0.38 * S], [L.rBarrel * 1.38, 0.48 * S],
        [L.rBarrel * 0.92, 0.52 * S], [L.rBarrel * 0.86, barrelLen - 0.06 * S],
        [L.rBarrel * 1.15, barrelLen - 0.04 * S], [L.rBarrel * 1.15, barrelLen], [0, barrelLen]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(makeMesh('main_gun_barrel', barrelGeo, matSteel));
    barrelGeo.dispose();
    addSocket('turret_muzzle', recoilPivot, [0, 0, barrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    const deckhouseLen = L.length * 0.34;
    const deckhouseW = L.width * 0.68;
    const deckhouseH = L.deckhouseTopY - L.deckY;
    const deckhouseZ = -L.halfL * 0.06;
    const deckhouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckhouseW, deckhouseH, deckhouseLen, 0.036 * S, 2, 2.3, 0.88));
    const deckhouse = markNamedPart(makeMesh('superstructure_deckhouse', deckhouseGeo, matHull));
    deckhouse.position.set(0, L.deckY + deckhouseH * 0.5 - 0.02 * S, deckhouseZ);
    chassisPivot.add(deckhouse);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`deckhouse_side_bay_${tag}`, makeRecessedPanel(0.06 * S, deckhouseH * 0.56, deckhouseLen * 0.58, 0.035 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matSuperTrim);
        sidePanel.position.set(sgn * (deckhouseW * 0.475), L.deckY + deckhouseH * 0.52, deckhouseZ);
        chassisPivot.add(sidePanel);

        const raftGeo = makeLatheProfile([[0, -0.09 * S], [0.055 * S, -0.07 * S], [0.055 * S, 0.07 * S], [0, 0.09 * S]], 10);
        raftGeo.rotateX(Math.PI * 0.5);
        for (const dz of [-0.28 * S, 0.24 * S]) {
            const raft = makeMesh(`liferaft_${tag}_${dz > 0 ? 'f' : 'r'}`, raftGeo, matDome);
            raft.position.set(sgn * (deckhouseW * 0.52), L.deckY + 0.14 * S, deckhouseZ + dz);
            chassisPivot.add(raft);
        }
        raftGeo.dispose();
    }

    const bridgeW = deckhouseW * 0.86;
    const bridgeD = L.length * 0.145;
    const bridgeH = L.bridgeRoofY - L.bridgeFloorY;
    const bridgeBase = makeMesh('bridge_floor_base', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, 0.16 * S, bridgeD, 0.024 * S, 2, 2.4, 0.94)), matSuperTrim);
    bridgeBase.position.set(0, L.bridgeFloorY + 0.06 * S, L.bridgeZ);
    const bridgeBackWall = makeMesh('bridge_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW * 0.90, bridgeH, 0.14 * S, 0.022 * S, 2, 2.4, 0.92)), matHull);
    bridgeBackWall.position.set(0, L.bridgeFloorY + bridgeH * 0.5, L.bridgeZ - bridgeD * 0.44);
    const bridgeRoof = makeMesh('bridge_stealth_roof', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW * 0.98, 0.10 * S, bridgeD * 1.08, 0.024 * S, 2, 2.4)), matSuperTrim);
    bridgeRoof.position.set(0, L.bridgeRoofY + 0.02 * S, L.bridgeZ + 0.03 * S);
    chassisPivot.add(bridgeBase, bridgeBackWall, bridgeRoof);

    const bBotY = L.bridgeFloorY + 0.12 * S;
    const bTopY = L.bridgeRoofY - 0.01 * S;
    const bFrontZ = L.bridgeZ + bridgeD * 0.44;
    const bMidZ = L.bridgeZ - bridgeD * 0.36;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bridge_pillar_front_${tag}`, [sgn * bridgeW * 0.42, bBotY, bFrontZ], [sgn * bridgeW * 0.38, bTopY, bFrontZ + 0.04 * S], 0.026 * S, matDarkMetal, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`bridge_pillar_mid_${tag}`, [sgn * bridgeW * 0.43, bBotY, L.bridgeZ], [sgn * bridgeW * 0.40, bTopY, L.bridgeZ], 0.024 * S, matDarkMetal, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`bridge_pillar_rear_${tag}`, [sgn * bridgeW * 0.43, bBotY, bMidZ], [sgn * bridgeW * 0.40, bTopY, bMidZ], 0.026 * S, matDarkMetal, { embed: 0.02 * S, parent: chassisPivot });

        const sideGlass = makeMesh(`bridge_glass_side_${tag}`, makeRoundedBox(0.016 * S, bridgeH * 0.68, bridgeD * 0.74, 0.004 * S, 1, 2.2), matGlass, false);
        sideGlass.userData.aoOccluder = false;
        sideGlass.position.set(sgn * bridgeW * 0.40, L.bridgeFloorY + bridgeH * 0.54, L.bridgeZ + 0.02 * S);
        chassisPivot.add(sideGlass);

        const wing = makeMesh(`bridge_wing_${tag}`, makeRoundedBox(0.24 * S, 0.06 * S, 0.28 * S, 0.012 * S, 2, 2.4), matHull);
        wing.position.set(sgn * (bridgeW * 0.56), L.bridgeFloorY + 0.16 * S, L.bridgeZ + 0.06 * S);
        const navLamp = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.05 * S, 0.055 * S, 0.055 * S, 0.014 * S, 1, 2.2), sgn > 0 ? matNavRed : matNavGreen, false);
        navLamp.position.set(sgn * (bridgeW * 0.66), L.bridgeFloorY + 0.22 * S, L.bridgeZ + 0.12 * S);
        chassisPivot.add(wing, navLamp);
    }
    makeStrutBetween('bridge_mullion_center', [0, bBotY, bFrontZ + 0.01 * S], [0, bTopY, bFrontZ + 0.05 * S], 0.022 * S, matDarkMetal, { embed: 0.02 * S, parent: chassisPivot });

    const frontGlass = makeMesh('bridge_glass_front', makeRoundedBox(bridgeW * 0.78, bridgeH * 0.68, 0.018 * S, 0.004 * S, 1, 2.2), matGlass, false);
    frontGlass.userData.aoOccluder = false;
    frontGlass.position.set(0, L.bridgeFloorY + bridgeH * 0.54, bFrontZ + 0.02 * S);
    frontGlass.rotation.x = 0.10;
    chassisPivot.add(frontGlass);

    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(bridgeW * 0.64, 0.18 * S, 0.18 * S, 0.016 * S, 2, 2.4), matDarkMetal);
    helmConsole.position.set(0, L.bridgeFloorY + 0.20 * S, bFrontZ - 0.16 * S);
    chassisPivot.add(helmConsole);
    mountSurfaceDecal('bridge_radar_screen', helmConsole, decalRadarConsole, [bridgeW * 0.54, 0.12 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const captainSeat = makeMesh('bridge_captain_seat', makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.02 * S, 2, 2.4), matDeck);
    captainSeat.position.set(0, L.bridgeFloorY + 0.22 * S, L.bridgeZ - 0.08 * S);
    chassisPivot.add(captainSeat);

    const aegisGeo = makeRoundedBox(0.24 * S, 0.20 * S, 0.032 * S, 0.01 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const panel = makeMesh(`aegis_array_${sgn > 0 ? 'l' : 'r'}`, aegisGeo, matDarkMetal);
        panel.position.set(sgn * (deckhouseW * 0.34), L.deckY + deckhouseH * 0.68, deckhouseZ + deckhouseLen * 0.49);
        panel.rotation.y = sgn * 0.38;
        panel.rotation.x = -0.14;
        chassisPivot.add(panel);
    }
    aegisGeo.dispose();

    const mastH = L.mastTopY - L.bridgeRoofY;
    const mastZ = L.bridgeZ - 0.20 * S;
    const mastTower = markNamedPart(makeMesh('stealth_mast_tower', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, mastH, 0.44 * S, 0.026 * S, 2, 2.3, 0.56)), matHull));
    mastTower.position.set(0, L.bridgeRoofY + mastH * 0.48, mastZ);
    chassisPivot.add(mastTower);

    const yardarm = makeMesh('mast_yardarm', makeRoundedBox(0.86 * S, 0.055 * S, 0.075 * S, 0.012 * S, 2, 2.4), matSteel);
    yardarm.position.set(0, L.bridgeRoofY + mastH * 0.68, mastZ);
    chassisPivot.add(yardarm);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`mast_rigging_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.38 * S, L.bridgeRoofY + mastH * 0.68, mastZ],
            [sgn * 0.16 * S, L.bridgeRoofY + 0.05 * S, mastZ + 0.04 * S],
            0.016 * S, matDarkMetal, { embed: 0.025 * S, parent: chassisPivot });
    }

    const satcomPed = makeMesh('satcom_pedestal_r', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.016 * S, 1, 2.4), matSuperTrim);
    satcomPed.position.set(-0.26 * S, L.bridgeRoofY + 0.10 * S, mastZ + 0.18 * S);
    const satcomGeo = makeLatheProfile([[0, -L.rDome], [L.rDome * 0.85, -L.rDome * 0.55], [L.rDome, 0], [L.rDome * 0.82, L.rDome * 0.6], [0, L.rDome]], 12);
    const satcomDome = makeMesh('satcom_radome_r', satcomGeo, matDome);
    satcomDome.position.set(-0.26 * S, L.bridgeRoofY + 0.25 * S, mastZ + 0.18 * S);
    chassisPivot.add(satcomPed, satcomDome);
    satcomGeo.dispose();

    makeStrutBetween('ew_whip_antenna_l', [0.34 * S, L.bridgeRoofY + 0.04 * S, mastZ - 0.10 * S], [0.44 * S, L.mastTopY + 0.18 * S, mastZ - 0.18 * S], [0.018 * S, 0.008 * S], matSteel, { embed: 0.025 * S, parent: chassisPivot });

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.mastTopY + 0.02 * S, mastZ], {
        role: 'radar_spinner', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 20, spinAxis: 'y' }
    }));
    const radarPedGeo = makeLatheProfile([[0, -0.04 * S], [0.07 * S, -0.04 * S], [0.06 * S, 0.08 * S], [0, 0.08 * S]], 10);
    radarPivot.add(makeMesh('radar_crown_hub', radarPedGeo, matDarkMetal));
    radarPedGeo.dispose();
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.11 * S, 0.095 * S, 0.018 * S, 2, 2.4)), matSteel);
    radarBar.position.set(0, 0.11 * S, 0);
    const radarBeacon = makeMesh('radar_top_beacon', makeRoundedBox(0.06 * S, 0.06 * S, 0.06 * S, 0.018 * S, 1, 2.2), matLight, false);
    radarBeacon.position.set(0, 0.19 * S, 0);
    radarPivot.add(radarBar, radarBeacon);

    for (const [fTag, fZ, fH] of [['fwd', deckhouseZ - 0.12 * S, 0.42 * S], ['aft', deckhouseZ - 0.68 * S, 0.36 * S]]) {
        const funnel = makeMesh(`exhaust_funnel_${fTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, fH, 0.34 * S, 0.026 * S, 2, 2.3, 0.78)), matSuperTrim);
        funnel.position.set(0, L.deckhouseTopY + fH * 0.45, fZ);
        funnel.rotation.x = -0.14;
        const grate = makeMesh(`funnel_grate_${fTag}`, makeRecessedPanel(0.26 * S, 0.06 * S, 0.22 * S, 0.024 * S, 0.036 * S, 0.006 * S, { upAxis: '+y' }), matDarkMetal);
        grate.position.set(0, L.deckhouseTopY + fH * 0.90, fZ - 0.03 * S);
        grate.rotation.x = -0.14;
        chassisPivot.add(funnel, grate);
    }

    if (hasMissileRack) {
        const ciwsBase = makeMesh('ciws_pedestal', makeRoundedBox(0.22 * S, 0.16 * S, 0.22 * S, 0.02 * S, 2, 2.4), matDarkMetal);
        ciwsBase.position.set(0, L.deckhouseTopY + 0.06 * S, L.bridgeZ + bridgeD * 0.70);
        const ciwsGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.16 * S], [0.065 * S, 0.24 * S], [0, 0.26 * S]], 12);
        const ciwsDome = makeMesh('ciws_radome', ciwsGeo, matDome);
        ciwsDome.position.set(0, L.deckhouseTopY + 0.14 * S, L.bridgeZ + bridgeD * 0.70);
        const ciwsGun = makeMesh('ciws_gatling_pod', makeRoundedBox(0.06 * S, 0.06 * S, 0.22 * S, 0.012 * S, 1, 2.2), matSteel);
        ciwsGun.position.set(0, L.deckhouseTopY + 0.22 * S, L.bridgeZ + bridgeD * 0.80);
        chassisPivot.add(ciwsBase, ciwsDome, ciwsGun);
        ciwsGeo.dispose();

        const tubeGeo = makeLatheProfile([[0, -0.22 * S], [0.042 * S, -0.22 * S], [0.042 * S, 0.22 * S], [0, 0.23 * S]], 10);
        tubeGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rackGrp = makeGroup(`missile_rack_${tag}`);
            rackGrp.position.set(sgn * (deckhouseW * 0.36), L.deckhouseTopY + 0.12 * S, deckhouseZ - 0.38 * S);
            rackGrp.rotation.y = sgn * 0.56;
            rackGrp.rotation.x = -0.34;
            const cradle = makeMesh(`missile_cradle_${tag}`, makeRoundedBox(0.24 * S, 0.10 * S, 0.22 * S, 0.014 * S, 1, 2.4), matDarkMetal);
            cradle.position.set(0, -0.06 * S, 0);
            rackGrp.add(cradle);
            for (const [ti, ox, oy] of [[0, -0.055 * S, 0], [1, 0.055 * S, 0], [2, -0.055 * S, 0.095 * S], [3, 0.055 * S, 0.095 * S]]) {
                const tube = makeMesh(`asm_tube_${tag}_${ti}`, tubeGeo, matSteel);
                tube.position.set(ox, oy, 0);
                rackGrp.add(tube);
            }
            chassisPivot.add(rackGrp);
        }
        tubeGeo.dispose();

        const rhibBoat = makeMesh('starboard_rhib_boat', makeRoundedBox(0.20 * S, 0.12 * S, 0.54 * S, 0.04 * S, 2, 2.4), matDarkMetal);
        rhibBoat.position.set(-deckhouseW * 0.60, L.deckY + 0.12 * S, deckhouseZ - 0.42 * S);
        chassisPivot.add(rhibBoat);
    }

    const hangarW = deckhouseW * 0.80;
    const hangarH = L.deckhouseTopY - L.heliDeckY - 0.04 * S;
    const hangarBay = makeMesh('aft_hangar_bay', makeRecessedPanel(hangarW, hangarH, 0.42 * S, 0.08 * S, 0.32 * S, 0.014 * S, { upAxis: '-z' }), matSuperTrim);
    hangarBay.position.set(0, L.heliDeckY + hangarH * 0.5 + 0.02 * S, L.hangarRearZ);
    chassisPivot.add(hangarBay);

    const hangarLamp = makeMesh('hangar_interior_light', makeRoundedBox(hangarW * 0.48, 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.2), matWarmBay, false);
    hangarLamp.position.set(0, L.heliDeckY + hangarH - 0.09 * S, L.hangarRearZ + 0.02 * S);
    chassisPivot.add(hangarLamp);

    const hangarDoorPivot = markNamedPart(mountPivotAtLocal('hangar_door_pivot', chassisPivot, [0, L.heliDeckY + hangarH - 0.04 * S, L.hangarRearZ - 0.20 * S], {
        role: 'hangar_door', axes: ['x'], limitsDeg: { x: [0, 82] }, defaultOpenRatio: openAmount
    }));
    const hangarDoorOff = makeOffsetGroup(hangarDoorPivot, 'hangar_door_offset', { rot: [openAmount * 1.32, 0, 0] });
    const hangarDoorH = hangarH * 0.80;
    const hangarDoor = makeMesh('hangar_armor_door', bakeConvexEdgeHighlight(makeRoundedBox(hangarW * 0.80, hangarDoorH, 0.045 * S, 0.012 * S, 2, 2.4)), matDarkMetal);
    hangarDoor.position.set(0, -hangarDoorH * 0.5, 0);
    hangarDoorOff.add(hangarDoor);

    const beaconGeo = makeRoundedBox(0.055 * S, 0.04 * S, 0.055 * S, 0.012 * S, 1, 2.2);
    for (const [bi, bx, bz] of [
        [0, L.width * 0.34, L.heliCenterZ + L.length * 0.10],
        [1, -L.width * 0.34, L.heliCenterZ + L.length * 0.10],
        [2, L.width * 0.31, L.heliCenterZ - L.length * 0.10],
        [3, -L.width * 0.31, L.heliCenterZ - L.length * 0.10]
    ]) {
        const bcn = makeMesh(`helipad_beacon_${bi}`, beaconGeo, matLight, false);
        bcn.position.set(bx, L.heliDeckY + 0.055 * S, bz);
        chassisPivot.add(bcn);
    }
    beaconGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.bridgeFloorY + 0.24 * S, L.bridgeZ - 0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('top_stack', chassisPivot, [0, L.heliDeckY + 0.05 * S, L.heliCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_destroyer_hull', type: 'box', parentNode: chassisPivot,
        center: [0, L.deckY * 0.54, 0], halfExtents: [L.halfW * 0.96, L.deckY * 0.50, L.halfL * 0.98], layer: 'vehicle'
    });
    addCollider({
        name: 'col_destroyer_bridge', type: 'box', parentNode: chassisPivot,
        center: [0, (L.deckY + L.bridgeRoofY) * 0.5, deckhouseZ],
        halfExtents: [deckhouseW * 0.50, (L.bridgeRoofY - L.deckY) * 0.50, deckhouseLen * 0.52], layer: 'vehicle'
    });
    addCollider({
        name: 'col_destroyer_mast', type: 'box', parentNode: chassisPivot,
        center: [0, (L.bridgeRoofY + L.mastTopY) * 0.5, mastZ],
        halfExtents: [0.38 * S, mastH * 0.50, 0.24 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            hullLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.width.toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4)),
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.length * 0.62).toFixed(4))
        }
    });
}