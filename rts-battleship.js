// Asset: rts_battleship | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Hero RTS Dreadnought Battleship — two-tone flared V-hull, planked teak deck,
// open-pillar 3-sided glazed bridge, twin funnels, spinning radar, fore/aft triple turrets, VLS bay & stern helipad.

export const meta = {
    id: 'rts_battleship',
    name: 'RTS Dreadnought Battleship',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotary_turret', 'openable_vls_bay'],
    sceneTags: ['rts', 'battleship', 'warship', 'naval', 'military', 'dreadnought', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fleet_steel', options: ['fleet_steel', 'arctic_dazzle', 'crimson_dreadnought'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.2, step: 0.2 },
        armamentFit: { type: 'select', group: 'structure', default: 'full_broadside', options: ['standard', 'full_broadside', 'vls_cruiser'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fleet Dreadnought', values: { colorway: 'fleet_steel', accentColor: '', hullLength: 6.4, armamentFit: 'full_broadside', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Frigate', values: { colorway: 'arctic_dazzle', accentColor: '', hullLength: 5.6, armamentFit: 'standard', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Broadside Open', values: { colorway: 'fleet_steel', accentColor: '#FF9E2C', hullLength: 7.2, armamentFit: 'full_broadside', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night VLS Cruiser', values: { colorway: 'crimson_dreadnought', accentColor: '#00E5FF', hullLength: 6.4, armamentFit: 'vls_cruiser', openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic VLS Flagship', values: { colorway: 'arctic_dazzle', accentColor: '#FF9E2C', hullLength: 6.8, armamentFit: 'vls_cruiser', openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_missile_destroyer', 'rts_naval_shipyard', 'rts_coastal_radar_tower', 'rts_amphibious_landing_craft'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        buildElevatedTurret, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fleet_steel', 'arctic_dazzle', 'crimson_dreadnought'], 'fleet_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.6, 7.2, 6.4);
    const armamentFit = pick(options.armamentFit, ['standard', 'full_broadside', 'vls_cruiser'], 'full_broadside');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, armamentFit, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fleet_steel: { hull: '#5E6B78', lowerHull: '#9E3834', armor: '#38414C', deck: '#9C6B3F', stripe: '#2F6FD6', brass: '#D4A24C', glow: '#00E5FF', pennant: 'BB-64' },
        arctic_dazzle: { hull: '#BAC8D4', lowerHull: '#8B3A36', armor: '#465362', deck: '#8C6A4A', stripe: '#2A4E7C', brass: '#CFA052', glow: '#5CE1E6', pennant: 'BB-19' },
        crimson_dreadnought: { hull: '#444B54', lowerHull: '#7E2424', armor: '#252930', deck: '#7A5434', stripe: '#C93B4B', brass: '#D4A24C', glow: '#FF9E2C', pennant: 'BB-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.fleet_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSecondary = armamentFit === 'full_broadside';
    const hasVls = armamentFit === 'full_broadside' || armamentFit === 'vls_cruiser';
    const isVlsCruiser = armamentFit === 'vls_cruiser';

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beamW: 1.72 * S,
        halfBeam: 0.86 * S,
        waterlineY: 0.30 * S,
        mainDeckY: 0.90 * S,
        forecastleY: 1.02 * S,
        citadelBaseY: 0.90 * S,
        citadelH: 0.54 * S,
        citadelZ: -0.05 * S,
        citadelW: 1.08 * S,
        citadelL: hullLength * 0.38 * S,
        bridgeBaseY: 1.44 * S,
        bridgeH: 0.44 * S,
        bridgeZ: 0.48 * S,
        bridgeW: 0.82 * S,
        bridgeL: 0.84 * S,
        mastBaseY: 1.88 * S,
        mastTopY: 2.84 * S,
        mastZ: 0.34 * S,
        fwdTurretZ: hullLength * 0.255 * S,
        aftTurretZ: -hullLength * 0.275 * S,
        vlsZ: hullLength * 0.375 * S,
        helipadZ: -hullLength * 0.415 * S,
        rBarbette: 0.34 * S,
        rBarrelBase: 0.044 * S,
        rBarrelTip: 0.028 * S,
        barrelLen: 0.92 * S,
        rFunnel: 0.16 * S,
        rProp: 0.14 * S,
        propZ: -hullLength * 0.44 * S,
        rudderZ: -hullLength * 0.475 * S,
        hasSecondary: hasSecondary ? 1 : 0,
        hasVls: hasVls ? 1 : 0,
        isVlsCruiser: isVlsCruiser ? 1 : 0
    });

    const matHull = makeMat('mat_ship_hull', 'primary_surface', { color: pal.hull, roughness: 0.46, metalness: 0.24, microKind: 'panel_lines' });
    const matLowerHull = makeMat('mat_ship_lower_hull', 'primary_surface', { color: pal.lowerHull, roughness: 0.62, metalness: 0.08, microKind: 'panel_lines' });
    const matArmor = makeMat('mat_ship_armor', 'secondary_trim', { color: pal.armor, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.68, microKind: 'panel_lines' });
    const matDeck = makeMat('mat_ship_deck', 'wood_natural', { color: pal.deck, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matStripe = makeMat('mat_ship_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.44, metalness: 0.12 });
    const matSteel = makeMat('mat_ship_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_ship_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_ship_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matBridgeGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.18, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_ship_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#00E676', roughness: 0.14, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.25, nightEmissive: '#00E676', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });

    const decalHelipad = makeCanvasDecal('decal_helipad_h', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx.fillStyle = '#363E48';
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#F2C94C'; ctx.lineWidth = w * 0.045;
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([w * 0.06, w * 0.04]);
        ctx.strokeStyle = '#EEF5FB'; ctx.lineWidth = w * 0.022;
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.68, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `900 ${Math.round(w * 0.42)}px sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('H', cx, cy + w * 0.02, w * 0.55);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.68 });

    const decalPennant = makeCanvasDecal('decal_hull_pennant', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.06, h * 0.18, w * 0.88, h * 0.14);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `900 ${Math.round(h * 0.48)}px sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(pal.pennant, w * 0.5, h * 0.66, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fleet_steel;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ship_hull) matByName.mat_ship_hull.color.set(p.hull);
        if (matByName.mat_ship_lower_hull) matByName.mat_ship_lower_hull.color.set(p.lowerHull);
        if (matByName.mat_ship_armor) matByName.mat_ship_armor.color.set(p.armor);
        if (matByName.mat_ship_deck) matByName.mat_ship_deck.color.set(p.deck);
        if (matByName.mat_ship_stripe) matByName.mat_ship_stripe.color.set(p.stripe);
        if (matByName.mat_ship_brass) matByName.mat_ship_brass.color.set(p.brass);
        if (matByName.mat_ship_beacon) {
            matByName.mat_ship_beacon.color.set(gx);
            setDayEmissive(matByName.mat_ship_beacon, gx, 0.35);
            setNightEmissive(matByName.mat_ship_beacon, gx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    const makeHullSection = (topHw, chineHw, deckY, chineY, keelY, keelHw) => [
        [topHw, deckY],
        [0, deckY + 0.014 * S],
        [-topHw, deckY],
        [-chineHw, chineY],
        [-keelHw, keelY],
        [0, keelY - 0.012 * S],
        [keelHw, keelY],
        [chineHw, chineY]
    ];

    const zStations = [
        -L.halfL,
        -L.halfL * 0.82,
        -L.halfL * 0.48,
        0,
        L.halfL * 0.44,
        L.halfL * 0.76,
        L.halfL * 0.92,
        L.halfL
    ];
    const hullPath = zStations.map(z => [0, 0, z]);

    const lowerProfiles = [
        makeHullSection(0.32 * S, 0.24 * S, L.waterlineY, 0.16 * S, 0.08 * S, 0.12 * S),
        makeHullSection(0.58 * S, 0.50 * S, L.waterlineY, 0.14 * S, 0.02 * S, 0.30 * S),
        makeHullSection(L.halfBeam * 0.94, L.halfBeam * 0.88, L.waterlineY, 0.12 * S, 0.015 * S, 0.56 * S),
        makeHullSection(L.halfBeam * 0.98, L.halfBeam * 0.92, L.waterlineY, 0.12 * S, 0.015 * S, 0.60 * S),
        makeHullSection(L.halfBeam * 0.88, L.halfBeam * 0.80, L.waterlineY, 0.12 * S, 0.015 * S, 0.48 * S),
        makeHullSection(0.42 * S, 0.32 * S, L.waterlineY, 0.13 * S, 0.02 * S, 0.16 * S),
        makeHullSection(0.14 * S, 0.09 * S, L.waterlineY, 0.14 * S, 0.05 * S, 0.045 * S),
        makeHullSection(0.032 * S, 0.026 * S, L.waterlineY, 0.18 * S, 0.10 * S, 0.018 * S)
    ];
    const lowerHullGeo = makeLoftSurface(hullPath, lowerProfiles.map((p, i) => ({ t: i / (lowerProfiles.length - 1), profile: p })), {
        tubularSeg: lodSeg(22, 12), closed: true, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    chassisPivot.add(markNamedPart(makeMesh('hull_lower_red', lowerHullGeo, matLowerHull)));
    lowerHullGeo.dispose();

    const upperProfiles = [
        makeHullSection(0.46 * S, 0.36 * S, L.mainDeckY, L.waterlineY + 0.24 * S, L.waterlineY - 0.015 * S, 0.31 * S),
        makeHullSection(0.68 * S, 0.62 * S, L.mainDeckY, L.waterlineY + 0.25 * S, L.waterlineY - 0.015 * S, 0.57 * S),
        makeHullSection(L.halfBeam, L.halfBeam * 0.97, L.mainDeckY, L.waterlineY + 0.26 * S, L.waterlineY - 0.015 * S, L.halfBeam * 0.92),
        makeHullSection(L.halfBeam * 1.02, L.halfBeam, L.mainDeckY, L.waterlineY + 0.26 * S, L.waterlineY - 0.015 * S, L.halfBeam * 0.96),
        makeHullSection(L.halfBeam * 0.94, L.halfBeam * 0.90, L.forecastleY, L.waterlineY + 0.28 * S, L.waterlineY - 0.015 * S, L.halfBeam * 0.86),
        makeHullSection(0.56 * S, 0.45 * S, L.forecastleY + 0.05 * S, L.waterlineY + 0.28 * S, L.waterlineY - 0.015 * S, 0.41 * S),
        makeHullSection(0.24 * S, 0.16 * S, L.forecastleY + 0.11 * S, L.waterlineY + 0.30 * S, L.waterlineY - 0.015 * S, 0.13 * S),
        makeHullSection(0.042 * S, 0.032 * S, L.forecastleY + 0.16 * S, L.waterlineY + 0.34 * S, L.waterlineY - 0.015 * S, 0.026 * S)
    ];
    const upperHullGeo = makeLoftSurface(hullPath, upperProfiles.map((p, i) => ({ t: i / (upperProfiles.length - 1), profile: p })), {
        tubularSeg: lodSeg(24, 12), closed: true, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const upperHullMesh = markNamedPart(makeMesh('hull_upper_steel', bakeConvexEdgeHighlight(upperHullGeo), matHull));
    chassisPivot.add(upperHullMesh);
    upperHullGeo.dispose();

    const deckPlank = makeMesh('main_teak_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.84, 0.04 * S, L.hullLen * 0.72, 0.014 * S, 2, 2.5)), matDeck);
    deckPlank.position.set(0, L.mainDeckY + 0.024 * S, -0.18 * S);
    const fwdDeckPlank = makeMesh('forecastle_teak_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.66, 0.042 * S, L.hullLen * 0.28, 0.014 * S, 2, 2.5, 0.78)), matDeck);
    fwdDeckPlank.position.set(0, L.forecastleY + 0.024 * S, L.halfL * 0.48);
    chassisPivot.add(deckPlank, fwdDeckPlank);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const belt = makeMesh(`armor_belt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.22 * S, L.hullLen * 0.56, 0.012 * S, 2, 2.5)), matArmor);
        belt.position.set(sgn * (L.halfBeam + 0.012 * S), L.waterlineY + 0.10 * S, -0.06 * S);
        const bulwark = makeMesh(`gunwale_bulwark_${tag}`, makeRoundedBox(0.055 * S, 0.11 * S, L.hullLen * 0.62, 0.012 * S, 2, 2.4), matHull);
        bulwark.position.set(sgn * (L.halfBeam * 0.88), L.mainDeckY + 0.07 * S, -0.16 * S);
        const anchorFluke = makeMesh(`bow_anchor_${tag}`, makeRoundedBox(0.048 * S, 0.22 * S, 0.14 * S, 0.012 * S, 1, 2.4), matArmor);
        anchorFluke.position.set(sgn * 0.48 * S, L.mainDeckY - 0.12 * S, L.halfL * 0.78);
        anchorFluke.rotation.y = sgn * 0.34;
        chassisPivot.add(belt, bulwark, anchorFluke);

        mountSurfaceDecal(`decal_pennant_${tag}`, upperHullMesh, decalPennant, [0.64 * S, 0.28 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, conformToSurface: 'auto',
            offsetUV: [sgn > 0 ? -L.halfL * 0.56 : L.halfL * 0.56, 0.08 * S], parent: chassisPivot
        });
    }

    const capstanGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.068 * S, 0.04 * S], [0.048 * S, 0.08 * S], [0.066 * S, 0.13 * S], [0, 0.14 * S]], 10);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`bow_capstan_${sgn > 0 ? 'l' : 'r'}`, capstanGeo, matBrass);
        cap.position.set(sgn * 0.22 * S, L.forecastleY + 0.04 * S, L.halfL * 0.76);
        chassisPivot.add(cap);
    }
    capstanGeo.dispose();

    const bowBreakwater = makeMesh('bow_breakwater', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.12 * S, 0.10 * S, 0.016 * S, 2, 2.5)), matArmor);
    bowBreakwater.position.set(0, L.forecastleY + 0.08 * S, L.halfL * 0.66);
    chassisPivot.add(bowBreakwater);

    const propHubGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.046 * S, 0.07 * S], [0.022 * S, 0.12 * S], [0, 0.13 * S]], 10);
    propHubGeo.rotateX(-Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(0.048 * S, L.rProp * 0.88, 0.016 * S, 0.006 * S, 1, 2.3);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * 0.34 * S, py = 0.16 * S;
        makeStrutBetween(`prop_shaft_${tag}`, [px, py + 0.04 * S, L.propZ + 0.56 * S], [px, py, L.propZ], 0.028 * S, matArmor, { parent: chassisPivot, embed: 0.025 * S });
        makeStrutBetween(`prop_strut_${tag}`, [px * 0.85, py + 0.18 * S, L.propZ + 0.12 * S], [px, py, L.propZ + 0.06 * S], 0.022 * S, matArmor, { parent: chassisPivot, embed: 0.02 * S });
        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${tag}_pivot`, chassisPivot, [px, py, L.propZ], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 160, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${tag}`, propHubGeo, matBrass));
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const blade = makeMesh(`prop_blade_${tag}_${b}`, bladeGeo, matBrass);
            blade.position.set(Math.sin(ang) * L.rProp * 0.52, Math.cos(ang) * L.rProp * 0.52, -0.02 * S);
            blade.rotation.z = -ang;
            blade.rotation.x = 0.34;
            propPivot.add(blade);
        }
    }
    propHubGeo.dispose();
    bladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, 0.18 * S, L.rudderZ], {
        role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.24 * S, 0.24 * S, 0.012 * S, 2, 2.4)), matLowerHull);
    rudderBlade.position.set(0, 0, -0.10 * S);
    rudderPivot.add(rudderBlade);

    const citadel = markNamedPart(makeMesh('superstructure_citadel', bakeConvexEdgeHighlight(makeRoundedBox(L.citadelW, L.citadelH, L.citadelL, 0.04 * S, 2, 2.4, 0.94)), matHull));
    citadel.position.set(0, L.citadelBaseY + L.citadelH * 0.5, L.citadelZ);
    const citadelRoof = makeMesh('citadel_deck_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.citadelW * 0.96, 0.06 * S, L.citadelL * 0.96, 0.016 * S, 2, 2.5)), matArmor);
    citadelRoof.position.set(0, L.citadelBaseY + L.citadelH + 0.025 * S, L.citadelZ);
    chassisPivot.add(citadel, citadelRoof);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`citadel_louver_${tag}`, makeRecessedPanel(0.06 * S, 0.24 * S, L.citadelL * 0.42, 0.022 * S, 0.03 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matArmor);
        louver.position.set(sgn * (L.citadelW * 0.5 - 0.006 * S), L.citadelBaseY + L.citadelH * 0.52, L.citadelZ - 0.10 * S);
        chassisPivot.add(louver);
    }

    const bridgeLower = makeMesh('bridge_lower_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH * 0.52, L.bridgeL, 0.03 * S, 2, 2.4, 0.95)), matHull);
    bridgeLower.position.set(0, L.bridgeBaseY + L.bridgeH * 0.26, L.bridgeZ);
    const bridgeRoof = markNamedPart(makeMesh('bridge_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 1.06, 0.075 * S, L.bridgeL * 1.06, 0.022 * S, 2, 2.5)), matArmor));
    bridgeRoof.position.set(0, L.bridgeBaseY + L.bridgeH + 0.032 * S, L.bridgeZ);
    const bridgeConsole = makeMesh('bridge_interior_console', makeRoundedBox(L.bridgeW * 0.58, 0.14 * S, 0.20 * S, 0.014 * S, 1, 2.4), matBridgeGlow, false);
    bridgeConsole.position.set(0, L.bridgeBaseY + L.bridgeH * 0.58, L.bridgeZ + L.bridgeL * 0.18);
    chassisPivot.add(bridgeLower, bridgeRoof, bridgeConsole);

    const glassY = L.bridgeBaseY + L.bridgeH * 0.76;
    const glassH = L.bridgeH * 0.46;
    for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
        const pillar = makeMesh(`bridge_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'a'}`, makeRoundedBox(0.055 * S, glassH + 0.05 * S, 0.055 * S, 0.01 * S, 1, 2.4), matArmor);
        pillar.position.set(sx * (L.bridgeW * 0.44), glassY, L.bridgeZ + sz * (L.bridgeL * 0.44));
        chassisPivot.add(pillar);
    }
    const winFront = makeMesh('bridge_glass_front', makeRoundedBox(L.bridgeW * 0.80, glassH, 0.024 * S, 0.006 * S, 1, 2.6), matGlass, false);
    winFront.position.set(0, glassY, L.bridgeZ + L.bridgeL * 0.45);
    winFront.userData.aoOccluder = false;
    chassisPivot.add(winFront);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const winSide = makeMesh(`bridge_glass_${tag}`, makeRoundedBox(0.024 * S, glassH, L.bridgeL * 0.78, 0.006 * S, 1, 2.6), matGlass, false);
        winSide.position.set(sgn * (L.bridgeW * 0.45), glassY, L.bridgeZ);
        winSide.userData.aoOccluder = false;
        const wing = makeMesh(`bridge_wing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.08 * S, 0.34 * S, 0.014 * S, 2, 2.4)), matHull);
        wing.position.set(sgn * (L.bridgeW * 0.5 + 0.14 * S), L.bridgeBaseY + L.bridgeH * 0.42, L.bridgeZ + 0.12 * S);
        const navLight = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.048 * S, 0.068 * S, 0.068 * S, 0.012 * S, 1, 2.6), sgn > 0 ? matNavPort : matNavStbd, false);
        navLight.position.set(sgn * (L.bridgeW * 0.5 + 0.29 * S), L.bridgeBaseY + L.bridgeH * 0.50, L.bridgeZ + 0.16 * S);
        chassisPivot.add(winSide, wing, navLight);
    }

    const funnelGeo = makeLatheProfile([
        [0, 0], [L.rFunnel * 1.12, 0], [L.rFunnel, 0.06 * S], [L.rFunnel * 0.90, 0.54 * S],
        [L.rFunnel * 0.96, 0.62 * S], [L.rFunnel * 0.72, 0.62 * S], [L.rFunnel * 0.68, 0.52 * S], [0, 0.52 * S]
    ], lodSeg(14, 10), [1.0, 1.0, 1.38]);
    const funnelCapGeo = makeLatheProfile([
        [0, 0], [L.rFunnel * 0.98, 0], [L.rFunnel * 0.94, 0.12 * S], [0, 0.12 * S]
    ], lodSeg(14, 10), [1.0, 1.0, 1.38]);
    const funnelZs = [L.citadelZ - 0.14 * S, L.citadelZ - 0.68 * S];
    for (const [idx, fz] of funnelZs.entries()) {
        const funnel = makeMesh(`smokestack_${idx + 1}`, funnelGeo, matHull);
        funnel.position.set(0, L.citadelBaseY + L.citadelH + 0.02 * S, fz);
        funnel.rotation.x = -0.10;
        const cap = makeMesh(`smokestack_cap_${idx + 1}`, funnelCapGeo, matArmor);
        cap.position.set(0, L.citadelBaseY + L.citadelH + 0.52 * S, fz - 0.05 * S);
        cap.rotation.x = -0.10;
        const band = makeMesh(`smokestack_stripe_${idx + 1}`, makeRoundedBox(L.rFunnel * 1.98, 0.09 * S, L.rFunnel * 2.72, 0.02 * S, 1, 2.4), matStripe);
        band.position.set(0, L.citadelBaseY + L.citadelH + 0.36 * S, fz - 0.03 * S);
        band.rotation.x = -0.10;
        chassisPivot.add(funnel, cap, band);
    }
    funnelGeo.dispose();
    funnelCapGeo.dispose();

    const mastTopPt = [0, L.mastTopY, L.mastZ];
    makeStrutBetween('mast_core_pole', [0, L.mastBaseY - 0.03 * S, L.mastZ], mastTopPt, [0.052 * S, 0.026 * S], matArmor, { parent: chassisPivot, embed: 0.025 * S });
    makeStrutBetween('mast_tripod_l', [0.22 * S, L.mastBaseY - 0.02 * S, L.mastZ - 0.24 * S], [0, L.mastTopY - 0.24 * S, L.mastZ], [0.028 * S, 0.018 * S], matArmor, { parent: chassisPivot, embed: 0.025 * S });
    makeStrutBetween('mast_tripod_r', [-0.22 * S, L.mastBaseY - 0.02 * S, L.mastZ - 0.24 * S], [0, L.mastTopY - 0.24 * S, L.mastZ], [0.028 * S, 0.018 * S], matArmor, { parent: chassisPivot, embed: 0.025 * S });
    makeStrutBetween('mast_yardarm', [-0.44 * S, L.mastTopY - 0.36 * S, L.mastZ], [0.44 * S, L.mastTopY - 0.36 * S, L.mastZ], 0.018 * S, matSteel, { parent: chassisPivot, embed: 0.015 * S });
    makeStrutBetween('rigging_stay_fwd', [0, L.mastTopY - 0.14 * S, L.mastZ], [0, L.forecastleY + 0.04 * S, L.halfL * 0.72], 0.008 * S, matArmor, { parent: chassisPivot, embed: 0.02 * S });
    makeStrutBetween('rigging_stay_aft', [0, L.mastTopY - 0.18 * S, L.mastZ], [0, L.citadelBaseY + L.citadelH + 0.04 * S, L.citadelZ - L.citadelL * 0.44], 0.008 * S, matArmor, { parent: chassisPivot, embed: 0.02 * S });

    const radarPlatform = makeMesh('mast_radar_platform', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.06 * S, 0.32 * S, 0.014 * S, 2, 2.5)), matArmor);
    radarPlatform.position.set(0, L.mastTopY - 0.04 * S, L.mastZ);
    const mastBeacon = makeMesh('mast_strobe_beacon', makeRoundedBox(0.065 * S, 0.085 * S, 0.065 * S, 0.022 * S, 2, 2.6), matBeacon, false);
    mastBeacon.position.set(0, L.mastTopY + 0.26 * S, L.mastZ);
    chassisPivot.add(radarPlatform, mastBeacon);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.mastTopY + 0.04 * S, L.mastZ], {
        role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 22, spinAxis: 'y' }
    }));
    const radarPed = makeMesh('radar_pedestal', makeRoundedBox(0.08 * S, 0.14 * S, 0.08 * S, 0.016 * S, 1, 2.4), matSteel);
    radarPed.position.set(0, 0.06 * S, 0);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.11 * S, 0.075 * S, 0.018 * S, 2, 2.4)), matSteel);
    radarBar.position.set(0, 0.13 * S, 0.03 * S);
    const radarGrid = makeMesh('radar_face_accent', makeRoundedBox(0.56 * S, 0.06 * S, 0.022 * S, 0.006 * S, 1, 2.6), matBeacon, false);
    radarGrid.position.set(0, 0.13 * S, 0.068 * S);
    radarPivot.add(radarPed, radarBar, radarGrid);

    const rangefinder = makeMesh('bridge_rangefinder_asym', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.12 * S, 0.14 * S, 0.02 * S, 2, 2.4)), matBrass);
    rangefinder.position.set(-0.22 * S, L.bridgeBaseY + L.bridgeH + 0.12 * S, L.bridgeZ + 0.16 * S);
    chassisPivot.add(rangefinder);

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrelBase * 1.18, 0], [L.rBarrelBase, 0.18 * S], [L.rBarrelBase * 0.86, 0.44 * S],
        [L.rBarrelTip * 1.18, L.barrelLen * 0.86], [L.rBarrelTip * 1.38, L.barrelLen * 0.92],
        [L.rBarrelTip * 1.38, L.barrelLen], [0, L.barrelLen]
    ], lodSeg(12, 8));
    barrelGeo.rotateX(Math.PI * 0.5);

    const barbetteGeo = makeLatheProfile([
        [0, 0], [L.rBarbette * 1.06, 0], [L.rBarbette, 0.04 * S], [L.rBarbette * 0.96, 0.24 * S], [0, 0.24 * S]
    ], lodSeg(18, 12));

    const fwdBarbette = makeMesh('barbette_fwd', barbetteGeo, matArmor);
    fwdBarbette.position.set(0, L.forecastleY - 0.02 * S, L.fwdTurretZ);
    chassisPivot.add(fwdBarbette);

    const fwdTurret = buildElevatedTurret(chassisPivot, {
        scale: S, baseY: L.forecastleY + 0.20 * S, turretZ: L.fwdTurretZ,
        frontDeckY: L.forecastleY + 0.12 * S, pivotName: 'turret_pivot',
        trunnionHeight: 0.14 * S, cradleHalfW: 0.24 * S, barrelOffsetZ: 0.16 * S, recoilStroke: 0.14 * S
    }, { frame: matArmor, trim: matSteel, armor: matHull });

    const fwdHouse = markNamedPart(makeMesh('turret_fwd_house', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.28 * S, 0.74 * S, 0.045 * S, 2, 2.4, 0.88)), matHull));
    fwdHouse.position.set(0, 0.14 * S, -0.06 * S);
    const fwdStripe = makeMesh('turret_fwd_stripe', makeRoundedBox(0.60 * S, 0.032 * S, 0.24 * S, 0.008 * S, 1, 2.5), matStripe);
    fwdStripe.position.set(0, 0.285 * S, -0.18 * S);
    const fwdEars = makeMesh('turret_fwd_optics', makeRoundedBox(0.84 * S, 0.08 * S, 0.10 * S, 0.016 * S, 1, 2.4), matArmor);
    fwdEars.position.set(0, 0.19 * S, -0.26 * S);
    fwdTurret.turretYaw.add(fwdHouse, fwdStripe, fwdEars);

    const fwdMantlet = makeMesh('turret_fwd_mantlet', makeRoundedBox(0.46 * S, 0.14 * S, 0.16 * S, 0.02 * S, 2, 2.4), matArmor);
    fwdTurret.recoilPivot.add(fwdMantlet);
    for (const [bIdx, bx] of [-0.14 * S, 0, 0.14 * S].entries()) {
        const bMesh = makeMesh(`barrel_fwd_${bIdx + 1}`, barrelGeo, matSteel);
        bMesh.position.set(bx, 0, 0.04 * S);
        fwdTurret.recoilPivot.add(bMesh);
    }

    const aftBarbette = makeMesh('barbette_aft', barbetteGeo, matArmor);
    aftBarbette.position.set(0, L.mainDeckY - 0.02 * S, L.aftTurretZ);
    chassisPivot.add(aftBarbette);

    const aftTurretPivot = markNamedPart(mountPivotAtLocal('turret_aft_pivot', chassisPivot, [0, L.mainDeckY + 0.20 * S, L.aftTurretZ], {
        role: 'turret_yaw', axes: ['y'], limitsDeg: { y: [-150, 150] }
    }));
    const aftAimOffset = makeOffsetGroup(aftTurretPivot, 'turret_aft_aim_offset', { rot: [0, Math.PI, 0] });
    const aftHouse = markNamedPart(makeMesh('turret_aft_house', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.27 * S, 0.72 * S, 0.045 * S, 2, 2.4, 0.88)), matHull));
    aftHouse.position.set(0, 0.14 * S, -0.06 * S);
    const aftStripe = makeMesh('turret_aft_stripe', makeRoundedBox(0.58 * S, 0.032 * S, 0.22 * S, 0.008 * S, 1, 2.5), matStripe);
    aftStripe.position.set(0, 0.28 * S, -0.18 * S);
    aftAimOffset.add(aftHouse, aftStripe);

    const aftBarrelPitch = markNamedPart(mountPivotAtLocal('barrel_aft_pitch_pivot', aftAimOffset, [0, 0.15 * S, 0.18 * S], {
        role: 'barrel_pitch', axes: ['x'], limitsDeg: { x: [-35, 6] }
    }));
    const aftRecoilPivot = markNamedPart(mountPivotAtLocal('recoil_aft_pivot', aftBarrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.14 * S, 0] }
    }));
    aftRecoilPivot.add(makeMesh('turret_aft_mantlet', makeRoundedBox(0.44 * S, 0.13 * S, 0.15 * S, 0.02 * S, 2, 2.4), matArmor));
    for (const [bIdx, bx] of [-0.14 * S, 0, 0.14 * S].entries()) {
        const bMesh = makeMesh(`barrel_aft_${bIdx + 1}`, barrelGeo, matSteel);
        bMesh.position.set(bx, 0, 0.04 * S);
        aftRecoilPivot.add(bMesh);
    }

    if (hasSecondary) {
        const secBarrelGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.016 * S, 0.34 * S], [0, 0.34 * S]], 8);
        secBarrelGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const [sIdx, sz] of [L.citadelZ + 0.52 * S, L.citadelZ - 0.52 * S].entries()) {
                const secBase = makeMesh(`sec_turret_${tag}_${sIdx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.26 * S, 0.024 * S, 2, 2.4)), matArmor);
                secBase.position.set(sgn * (L.halfBeam * 0.72), L.mainDeckY + 0.10 * S, sz);
                secBase.rotation.y = sgn * Math.PI * 0.46;
                for (const bOff of [-0.042 * S, 0.042 * S]) {
                    const sb = makeMesh(`sec_barrel_${tag}_${sIdx + 1}_${bOff > 0 ? 'a' : 'b'}`, secBarrelGeo, matSteel);
                    sb.position.set(bOff, 0.02 * S, 0.10 * S);
                    secBase.add(sb);
                }
                chassisPivot.add(secBase);
            }
        }
        secBarrelGeo.dispose();
    }

    if (hasVls) {
        const vlsW = isVlsCruiser ? 0.68 * S : 0.54 * S;
        const vlsL = isVlsCruiser ? 0.72 * S : 0.52 * S;
        const vlsBox = markNamedPart(makeMesh('vls_missile_bay', makeRecessedPanel(vlsW, 0.14 * S, vlsL, 0.045 * S, 0.09 * S, 0.012 * S, { upAxis: '+y' }), matArmor));
        vlsBox.position.set(0, L.forecastleY + 0.09 * S, L.vlsZ);
        chassisPivot.add(vlsBox);

        const noseGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.034 * S, 0.06 * S], [0, 0.11 * S]], 8);
        const cols = isVlsCruiser ? 3 : 2;
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < cols; c++) {
                const mx = ((c - (cols - 1) * 0.5) * 0.14) * S;
                const mz = L.vlsZ + ((r - 0.5) * 0.16) * S;
                const tip = makeMesh(`vls_missile_${r}_${c}`, noseGeo, matStripe);
                tip.position.set(mx, L.forecastleY + 0.08 * S + openAmount * 0.06 * S, mz);
                chassisPivot.add(tip);
            }
        }
        noseGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hatchPivot = markNamedPart(mountPivotAtLocal(`vls_hatch_${tag}_pivot`, chassisPivot, [sgn * (vlsW * 0.48), L.forecastleY + 0.165 * S, L.vlsZ], {
                role: 'vls_hatch', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-105, 0] : [0, 105] }
            }));
            const hatchOff = makeOffsetGroup(hatchPivot, `vls_hatch_${tag}_offset`, { rot: [0, 0, -sgn * openAmount * 1.55] });
            const hatchLeaf = makeMesh(`vls_hatch_leaf_${tag}`, makeRoundedBox(vlsW * 0.46, 0.032 * S, vlsL * 0.90, 0.008 * S, 1, 2.5), matHull);
            hatchLeaf.position.set(-sgn * (vlsW * 0.23), 0.014 * S, 0);
            hatchOff.add(hatchLeaf);
        }
    }

    const helipadDeck = markNamedPart(makeMesh('stern_helipad_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, 0.045 * S, 0.88 * S, 0.016 * S, 2, 2.5)), matArmor));
    helipadDeck.position.set(0, L.mainDeckY + 0.052 * S, L.helipadZ);
    chassisPivot.add(helipadDeck);
    mountSurfaceDecal('decal_stern_helipad', helipadDeck, decalHelipad, [0.76 * S, 0.76 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: chassisPivot
    });
    for (const [hx, hz] of [[0.38, 0.38], [-0.38, 0.38], [0.38, -0.38], [-0.38, -0.38]]) {
        const hLed = makeMesh(`helipad_led_${hx > 0 ? 'l' : 'r'}_${hz > 0 ? 'f' : 'a'}`, makeRoundedBox(0.04 * S, 0.022 * S, 0.04 * S, 0.008 * S, 1, 2.5), matBeacon, false);
        hLed.position.set(hx * S, L.mainDeckY + 0.08 * S, L.helipadZ + hz * S);
        chassisPivot.add(hLed);
    }

    const craneBase = makeMesh('stern_crane_pedestal_r', makeRoundedBox(0.14 * S, 0.28 * S, 0.14 * S, 0.018 * S, 1, 2.4), matBrass);
    craneBase.position.set(-0.56 * S, L.mainDeckY + 0.16 * S, L.citadelZ - L.citadelL * 0.44);
    chassisPivot.add(craneBase);
    const cranePivot = markNamedPart(mountPivotAtLocal('crane_boom_pivot', chassisPivot, [-0.56 * S, L.mainDeckY + 0.28 * S, L.citadelZ - L.citadelL * 0.44], {
        role: 'deck_crane', axes: ['x'], limitsDeg: { x: [-45, 10] }
    }));
    const craneOff = makeOffsetGroup(cranePivot, 'crane_boom_offset', { rot: [-0.28 - openAmount * 0.32, 0, 0] });
    makeStrutBetween('crane_boom_arm', [0, 0, 0], [0, 0.26 * S, -0.68 * S], [0.032 * S, 0.022 * S], matBrass, { parent: craneOff, embed: 0.02 * S });

    const boatMesh = makeMesh('port_launch_boat_l', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.48 * S, 0.04 * S, 2, 2.3)), matStripe);
    boatMesh.position.set(0.58 * S, L.citadelBaseY + L.citadelH + 0.10 * S, L.citadelZ - 0.32 * S);
    chassisPivot.add(boatMesh);

    barrelGeo.dispose();
    barbetteGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.bridgeBaseY + 0.14 * S, L.bridgeZ - 0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', fwdTurret.recoilPivot, [0, 0, L.barrelLen + 0.05 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('turret_aft_muzzle', aftRecoilPivot, [0, 0, L.barrelLen + 0.05 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('helipad_landing', chassisPivot, [0, L.mainDeckY + 0.08 * S, L.helipadZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_battleship_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_battleship_citadel', type: 'box', parentNode: chassisPivot,
        center: [0, L.citadelBaseY + L.citadelH + 0.28 * S, L.citadelZ + 0.14 * S],
        halfExtents: [L.citadelW * 0.52, 0.62 * S, L.citadelL * 0.52], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            envelopeLength: Number(L.hullLen.toFixed(4)),
            hullLength: Number(L.hullLen.toFixed(4)),
            beamWidth: Number(L.beamW.toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4))
        }
    });
}