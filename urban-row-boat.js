// Asset: urban_row_boat | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Urban park & canal rental wooden/fiberglass rowboat with articulated oars, hinged bow locker, stern rudder, optional folding bimini canopy, and bow navigation lantern.
export const meta = {
    id: 'urban_row_boat',
    name: 'Urban Row Boat',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_storage', 'articulated_oars'],
    sceneTags: ['boat', 'rowboat', 'urban', 'canal', 'park_lake', 'watercraft', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'park_classic', options: ['park_classic', 'canal_navy', 'harbor_mint'] },
        hullLength: { type: 'number', group: 'proportion', default: 3.6, min: 3.1, max: 4.2, step: 0.1 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        hasBowLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Park Rental Classic', values: { colorway: 'park_classic', hullLength: 3.6, hasCanopy: true, hasBowLantern: true, openAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Skiff', values: { colorway: 'harbor_mint', hullLength: 3.1, hasCanopy: false, hasBowLantern: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Canal Tourer', values: { colorway: 'canal_navy', hullLength: 4.2, hasCanopy: true, hasBowLantern: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Evening Lantern Cruise', values: { colorway: 'canal_navy', hullLength: 3.6, hasCanopy: false, hasBowLantern: true, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mint Canopy Cruiser', values: { colorway: 'harbor_mint', hullLength: 3.8, hasCanopy: true, hasBowLantern: false, openAmount: 0.7, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_canal_pier', 'park_boathouse_kiosk', 'city_life_ring_post', 'urban_pedal_swan_boat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeSubdividedSheet, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['park_classic', 'canal_navy', 'harbor_mint'], 'park_classic');
    const hullLength = clamp(options.hullLength, 3.1, 4.2, 3.6);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const hasBowLantern = options.hasBowLantern !== undefined ? Boolean(options.hasBowLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, hullLength, hasCanopy, hasBowLantern, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        park_classic: { hull: '#C93B4B', stripe: '#FFF6E5', wood: '#9C6B3F', darkWood: '#6E4726', canopy: '#2F6FD6', cushion: '#E2C285', brass: '#D4A24C', light: '#FF9E2C' },
        canal_navy: { hull: '#264673', stripe: '#E2C285', wood: '#8C5B32', darkWood: '#5A3A22', canopy: '#EEF5FB', cushion: '#C93B4B', brass: '#D4A24C', light: '#FF9E2C' },
        harbor_mint: { hull: '#3B8C7A', stripe: '#FFF6E5', wood: '#A6784B', darkWood: '#6E4726', canopy: '#F4A261', cushion: '#2E333B', brass: '#C2CDD8', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.park_classic;

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beam: 1.48 * S,
        halfBeam: 0.74 * S,
        keelY: 0.04 * S,
        floorY: 0.14 * S,
        gunwaleY: 0.56 * S,
        sillW: 0.075 * S,
        benchY: 0.37 * S,
        midBenchZ: 0.06 * S,
        sternBenchZ: -hullLength * 0.34 * S,
        bowBenchZ: hullLength * 0.25 * S,
        oarlockZ: -0.18 * S,
        oarLen: 2.15 * S,
        rOar: 0.022 * S,
        rFender: 0.058 * S,
        rBuoy: 0.20 * S,
        canopyTopY: 1.44 * S,
        canopyFrontZ: 0.28 * S,
        canopyRearZ: -hullLength * 0.36 * S,
        lockerZ: hullLength * 0.37 * S,
        hasCanopy,
        hasBowLantern
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', { color: pal.hull, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.55, weathering: 'subtle' });
    const matWood = makeMat('mat_boat_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matDarkWood = makeMat('mat_boat_darkwood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matRubber = makeMat('mat_boat_rubber', 'secondary_trim', { color: '#2E333B', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matBrass = makeMat('mat_boat_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_boat_chrome', 'metal_hardware', { color: '#C2CDD8', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matCanopy = makeMat('mat_boat_canopy', 'cloth_accent', { color: pal.canopy, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matCushion = makeMat('mat_boat_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matRope = makeMat('mat_boat_rope', 'secondary_trim', { color: '#D8C39E', roughness: 0.90, metalness: 0.01, microKind: 'woven_basket' });
    const matBuoyRed = makeMat('mat_boat_buoy_red', 'primary_surface', { color: '#D93B3B', roughness: 0.52, metalness: 0.04 });
    const matStripe = makeMat('mat_boat_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.44, metalness: 0.04 });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', { color: '#EEF5FB', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    const matLanternGlow = makeMat('mat_boat_lantern_glow', 'emissive_core', {
        color: pal.light, roughness: 0.14, metalness: 0.04,
        emissive: pal.light, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: pal.light, dayEmissiveIntensity: 0.25, nightEmissive: pal.light, nightEmissiveIntensity: 1.65, nightUseAccent: false
    });

    const decalSideMat = makeCanvasDecal('decal_boat_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(14, 24, w - 28, h - 48);
        ctx.strokeStyle = '#264673';
        ctx.lineWidth = 8;
        ctx.strokeRect(22, 32, w - 44, h - 64);
        ctx.fillStyle = '#264673';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CITY LAKE #04', w * 0.5, h * 0.43, w - 76);
        ctx.fillStyle = '#C93B4B';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('URBAN BOAT RENTAL', w * 0.5, h * 0.72, w - 84);
    }, { width: 512, height: 192, roughness: 0.46, metalness: 0.04 });

    const decalSternMat = makeCanvasDecal('decal_boat_stern', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2E333B';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO PARKS', w * 0.5, h * 0.40, w - 76);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('REG · 04-K', w * 0.5, h * 0.72, w - 76);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.park_classic;
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_stripe) matByName.mat_boat_stripe.color.set(p.stripe);
        if (matByName.mat_boat_wood) matByName.mat_boat_wood.color.set(p.wood);
        if (matByName.mat_boat_darkwood) matByName.mat_boat_darkwood.color.set(p.darkWood);
        if (matByName.mat_boat_canopy) matByName.mat_boat_canopy.color.set(p.canopy);
        if (matByName.mat_boat_cushion) matByName.mat_boat_cushion.color.set(p.cushion);
        if (matByName.mat_boat_brass) matByName.mat_boat_brass.color.set(p.brass);
        if (matByName.mat_boat_lantern_glow) {
            matByName.mat_boat_lantern_glow.color.set(p.light);
            setDayEmissive(matByName.mat_boat_lantern_glow, p.light, 0.25);
            setNightEmissive(matByName.mat_boat_lantern_glow, p.light, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Primary Open-Cockpit Hull Loft via makeFuselageCockpitSection (identical 10-vertex topology)
    const sSternCap = makeFuselageCockpitSection(L.halfBeam * 0.64, L.gunwaleY + 0.04 * S, L.gunwaleY + 0.04 * S, L.keelY + 0.08 * S, L.halfBeam * 0.50, { closed: true, crownY: L.gunwaleY + 0.045 * S, bellyWidthRatio: 0.68 });
    const sSternBulk = makeFuselageCockpitSection(L.halfBeam * 0.68, L.gunwaleY + 0.035 * S, L.gunwaleY + 0.035 * S, L.keelY + 0.06 * S, L.halfBeam * 0.56, { closed: true, crownY: L.gunwaleY + 0.04 * S, bellyWidthRatio: 0.68 });
    const sAftBay = makeFuselageCockpitSection(L.halfBeam * 0.72, L.gunwaleY + 0.03 * S, L.floorY + 0.01 * S, L.keelY + 0.045 * S, L.halfBeam * 0.72 - L.sillW, { sillWidth: L.sillW, bellyWidthRatio: 0.66 });
    const sAftMid = makeFuselageCockpitSection(L.halfBeam * 0.94, L.gunwaleY + 0.005 * S, L.floorY, L.keelY, L.halfBeam * 0.94 - L.sillW, { sillWidth: L.sillW, bellyWidthRatio: 0.64 });
    const sMid = makeFuselageCockpitSection(L.halfBeam, L.gunwaleY, L.floorY, L.keelY, L.halfBeam - L.sillW, { sillWidth: L.sillW, bellyWidthRatio: 0.62 });
    const sForeMid = makeFuselageCockpitSection(L.halfBeam * 0.88, L.gunwaleY + 0.035 * S, L.floorY + 0.01 * S, L.keelY + 0.015 * S, L.halfBeam * 0.88 - L.sillW, { sillWidth: L.sillW, bellyWidthRatio: 0.54 });
    const sForeBayEnd = makeFuselageCockpitSection(L.halfBeam * 0.64, L.gunwaleY + 0.075 * S, L.floorY + 0.03 * S, L.keelY + 0.045 * S, L.halfBeam * 0.64 - L.sillW, { sillWidth: L.sillW, bellyWidthRatio: 0.42 });
    const sForeDeck = makeFuselageCockpitSection(L.halfBeam * 0.58, L.gunwaleY + 0.085 * S, L.gunwaleY + 0.085 * S, L.keelY + 0.06 * S, L.halfBeam * 0.44, { closed: true, crownY: L.gunwaleY + 0.115 * S, bellyWidthRatio: 0.38 });
    const sBowStem = makeFuselageCockpitSection(0.11 * S, L.gunwaleY + 0.145 * S, L.gunwaleY + 0.145 * S, L.keelY + 0.16 * S, 0.06 * S, { closed: true, crownY: L.gunwaleY + 0.16 * S, bellyWidthRatio: 0.25 });
    const sBowTip = makeFuselageCockpitSection(0.018 * S, L.gunwaleY + 0.16 * S, L.gunwaleY + 0.16 * S, L.keelY + 0.24 * S, 0.01 * S, { closed: true, crownY: L.gunwaleY + 0.165 * S, bellyWidthRatio: 0.2 });

    const hullPts = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL + 0.08 * S],
        [0, 0, -L.halfL + 0.14 * S],
        [0, 0, -L.halfL * 0.46],
        [0, 0, 0],
        [0, 0, L.halfL * 0.40],
        [0, 0, L.halfL * 0.64],
        [0, 0, L.halfL * 0.70],
        [0, 0, L.halfL * 0.94],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: sSternCap },
        { t: 0.025, profile: sSternBulk },
        { t: 0.045, profile: sAftBay },
        { t: 0.27, profile: sAftMid },
        { t: 0.50, profile: sMid },
        { t: 0.70, profile: sForeMid },
        { t: 0.82, profile: sForeBayEnd },
        { t: 0.85, profile: sForeDeck },
        { t: 0.97, profile: sBowStem },
        { t: 1.00, profile: sBowTip }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, {
        tubularSeg: 28, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false
    });
    const hullMesh = markNamedPart(makeMesh('boat_hull_shell', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // External Keel Skeg
    const keelPts = [
        [0, L.keelY + 0.06 * S, -L.halfL + 0.06 * S],
        [0, L.keelY + 0.015 * S, -L.halfL * 0.48],
        [0, L.keelY + 0.005 * S, 0],
        [0, L.keelY + 0.02 * S, L.halfL * 0.55],
        [0, L.keelY + 0.16 * S, L.halfL * 0.93],
        [0, L.gunwaleY + 0.13 * S, L.halfL - 0.01 * S]
    ];
    const keelGeo = makeTaperedTube(keelPts, [0.032 * S, 0.036 * S, 0.038 * S, 0.034 * S, 0.028 * S, 0.022 * S], 20, 8, { profile: 'rect', aspect: 1.45, normalHint: [0, 1, 0] });
    chassisPivot.add(markNamedPart(makeMesh('boat_keel_skeg', keelGeo, matDarkWood)));
    keelGeo.dispose();

    // Port & Starboard Curved Gunwale Rub Rails + Sheer Accent Trim
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * L.halfBeam * 0.64, L.gunwaleY + 0.04 * S, -L.halfL + 0.02 * S],
            [sgn * L.halfBeam * 0.94, L.gunwaleY + 0.008 * S, -L.halfL * 0.46],
            [sgn * L.halfBeam, L.gunwaleY + 0.002 * S, 0],
            [sgn * L.halfBeam * 0.88, L.gunwaleY + 0.038 * S, L.halfL * 0.40],
            [sgn * L.halfBeam * 0.58, L.gunwaleY + 0.088 * S, L.halfL * 0.70],
            [sgn * 0.105 * S, L.gunwaleY + 0.148 * S, L.halfL * 0.94],
            [sgn * 0.014 * S, L.gunwaleY + 0.162 * S, L.halfL - 0.005 * S]
        ];
        const railGeo = makeTaperedTube(railPts, 0.034 * S, 22, 8, { profile: 'd_trim', normalHint: [sgn, 0.25, 0] });
        chassisPivot.add(markNamedPart(makeMesh(`gunwale_rail_${tag}`, railGeo, matWood)));
        railGeo.dispose();

        const rubPts = railPts.map(([x, y, z]) => [x + sgn * 0.018 * S, y - 0.024 * S, z]);
        const rubGeo = makeTaperedTube(rubPts, 0.018 * S, 20, 6, { profile: 'round' });
        chassisPivot.add(makeMesh(`rubber_rub_rail_${tag}`, rubGeo, matRubber));
        rubGeo.dispose();
    }

    // Bow Brass Bumper Plate & Mooring Cleat
    const bowCap = makeMesh('bow_brass_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.04 * S, 0.22 * S, 0.012 * S, 2, 2.4)), matBrass);
    bowCap.position.set(0, L.gunwaleY + 0.145 * S, L.halfL - 0.12 * S);
    bowCap.rotation.x = -0.18;
    const cleatBase = makeMesh('bow_cleat_base', makeRoundedBox(0.06 * S, 0.022 * S, 0.12 * S, 0.006 * S, 1, 2.5), matBrass);
    cleatBase.position.set(0, L.gunwaleY + 0.135 * S, L.halfL - 0.24 * S);
    const cleatHorn = makeMesh('bow_cleat_horn', makeRoundedBox(0.04 * S, 0.022 * S, 0.19 * S, 0.008 * S, 1, 2.5), matBrass);
    cleatHorn.position.set(0, L.gunwaleY + 0.162 * S, L.halfL - 0.24 * S);
    chassisPivot.add(bowCap, cleatBase, cleatHorn);

    // Stern Transom Pad, Drain Plug & Mooring Ring
    const transomPad = makeMesh('stern_transom_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 0.042 * S, 0.012 * S, 2, 2.5)), matDarkWood);
    transomPad.position.set(0, L.gunwaleY - 0.08 * S, -L.halfL - 0.008 * S);
    const sternRing = makeMesh('stern_mooring_ring', new THREE.TorusGeometry(0.036 * S, 0.008 * S, 6, 12), matBrass);
    sternRing.position.set(0.28 * S, L.gunwaleY - 0.08 * S, -L.halfL - 0.022 * S);
    const drainPlug = makeMesh('stern_drain_plug', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0, 0.024 * S]], 8), matBrass);
    drainPlug.rotation.x = -Math.PI * 0.5;
    drainPlug.position.set(0, L.keelY + 0.12 * S, -L.halfL - 0.006 * S);
    chassisPivot.add(transomPad, sternRing, drainPlug);

    // 2. Interior Duckboard Floor Slats & Hull Ribs (Top-Down Polish)
    const slatCount = 5;
    const slatLen = L.length * 0.68;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.022 * S, slatLen, 0.006 * S, 1, 2.4));
    for (let i = 0; i < slatCount; i++) {
        const xOff = (i - (slatCount - 1) * 0.5) * 0.135 * S;
        const slat = makeMesh(`floor_slat_${i}`, slatGeo, i % 2 === 0 ? matWood : matDarkWood);
        slat.position.set(xOff, L.floorY + 0.012 * S, -0.06 * S);
        chassisPivot.add(slat);
    }
    slatGeo.dispose();

    const ribZs = [-L.halfL * 0.56, -L.halfL * 0.18, L.halfL * 0.18, L.halfL * 0.46];
    for (let i = 0; i < ribZs.length; i++) {
        const rz = ribZs[i];
        const ribW = (i === 0 || i === 3) ? L.beam * 0.62 : L.beam * 0.78;
        const rib = makeMesh(`hull_rib_${i}`, makeRoundedBox(ribW, 0.028 * S, 0.042 * S, 0.006 * S, 1, 2.4), matDarkWood);
        rib.position.set(0, L.floorY + 0.004 * S, rz);
        chassisPivot.add(rib);
    }

    // 3. Thwart Benches (Midships Rower, Stern Passenger with Cushion, Bow Bench) + Knee Brackets
    const benchSpecs = [
        { name: 'bench_mid', z: L.midBenchZ, w: L.beam * 0.88, d: 0.30 * S, y: L.benchY },
        { name: 'bench_stern', z: L.sternBenchZ, w: L.beam * 0.70, d: 0.34 * S, y: L.benchY + 0.015 * S },
        { name: 'bench_bow', z: L.bowBenchZ, w: L.beam * 0.64, d: 0.28 * S, y: L.benchY + 0.03 * S }
    ];
    for (const b of benchSpecs) {
        const plank = markNamedPart(makeMesh(b.name, bakeConvexEdgeHighlight(makeRoundedBox(b.w, 0.042 * S, b.d, 0.010 * S, 2, 2.5)), matWood));
        plank.position.set(0, b.y, b.z);
        chassisPivot.add(plank);
        for (const sgn of [-1, 1]) {
            const knee = makeMesh(`${b.name}_knee_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.11 * S, 0.055 * S, 0.008 * S, 1, 2.4), matDarkWood);
            knee.position.set(sgn * (b.w * 0.45), b.y - 0.055 * S, b.z);
            chassisPivot.add(knee);
        }
    }

    const sternCushion = makeMesh('stern_seat_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.60, 0.065 * S, 0.30 * S, 0.024 * S, 2, 2.2)), matCushion);
    sternCushion.position.set(0, L.benchY + 0.062 * S, L.sternBenchZ);
    chassisPivot.add(sternCushion);

    // 4. Hinged Bow Storage Locker (locker_lid_pivot -> openAmount)
    const lockerBaseY = L.gunwaleY + 0.088 * S;
    const lockerCoaming = makeMesh('bow_locker_coaming', makeRecessedPanel(0.46 * S, 0.05 * S, 0.32 * S, 0.038 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }), matDarkWood);
    lockerCoaming.position.set(0, lockerBaseY, L.lockerZ);
    chassisPivot.add(lockerCoaming);

    const lockerLidPivot = markNamedPart(mountPivotAtLocal('locker_lid_pivot', chassisPivot, [0, lockerBaseY + 0.026 * S, L.lockerZ + 0.15 * S], {
        role: 'storage_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const lockerLidOffset = makeOffsetGroup(lockerLidPivot, 'locker_lid_offset', { rot: [-openAmount * 0.95, 0, 0] });
    const lidPanel = makeMesh('bow_locker_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.032 * S, 0.30 * S, 0.008 * S, 2, 2.4)), matWood);
    lidPanel.position.set(0, 0.016 * S, -0.15 * S);
    const lidLatch = makeMesh('bow_locker_latch', makeRoundedBox(0.065 * S, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.5), matBrass);
    lidLatch.position.set(0, 0.036 * S, -0.275 * S);
    lockerLidOffset.add(lidPanel, lidLatch);

    // 5. Brass Oarlocks & Articulated Wooden Oars (oar_l_pivot / oar_r_pivot)
    const bladePts = [[0, 0], [0.032 * S, 0.02 * S], [0.072 * S, 0.22 * S], [0.068 * S, 0.56 * S], [0.038 * S, 0.62 * S], [-0.038 * S, 0.62 * S], [-0.068 * S, 0.56 * S], [-0.072 * S, 0.22 * S], [-0.032 * S, 0.02 * S]];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.012 * S }));
    const collarGeo = makeLatheProfile([[0, 0], [L.rOar * 1.45, 0], [L.rOar * 1.55, 0.09 * S], [L.rOar * 1.45, 0.14 * S], [0, 0.14 * S]], 10);
    collarGeo.rotateZ(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lockX = sgn * (L.halfBeam * 0.98);
        const lockY = L.gunwaleY + 0.03 * S;
        const lockBase = makeMesh(`oarlock_base_${tag}`, makeRoundedBox(0.055 * S, 0.032 * S, 0.10 * S, 0.006 * S, 1, 2.4), matBrass);
        lockBase.position.set(lockX, lockY, L.oarlockZ);
        const lockU = makeMesh(`oarlock_u_${tag}`, new THREE.TorusGeometry(0.034 * S, 0.009 * S, 6, 12, Math.PI), matBrass);
        lockU.rotation.z = Math.PI;
        lockU.rotation.y = Math.PI * 0.5;
        lockU.position.set(lockX, lockY + 0.052 * S, L.oarlockZ);
        chassisPivot.add(lockBase, lockU);

        const oarPivot = markNamedPart(mountPivotAtLocal(`oar_${tag}_pivot`, chassisPivot, [lockX, lockY + 0.048 * S, L.oarlockZ], {
            role: 'oar_sweep', order: 'YXZ', axes: ['y', 'z'], limitsDeg: { y: [-45, 45], z: [-25, 35] }
        }));
        const yawAngle = sgn * (1.28 - openAmount * 0.92);
        const dipAngle = sgn * (-0.08 - openAmount * 0.18);
        const oarOffset = makeOffsetGroup(oarPivot, `oar_${tag}_offset`, { rot: [0, yawAngle, dipAngle] });

        const shaftPts = [[-sgn * 0.52 * S, 0, 0], [0, 0, 0], [sgn * 1.18 * S, 0, 0]];
        const shaftGeo = makeTaperedTube(shaftPts, [L.rOar * 0.85, L.rOar, L.rOar * 0.82], 12, 8);
        const shaft = makeMesh(`oar_shaft_${tag}`, shaftGeo, matWood);
        shaftGeo.dispose();

        const grip = makeMesh(`oar_grip_${tag}`, makeRoundedBox(0.20 * S, L.rOar * 1.8, L.rOar * 1.8, L.rOar * 0.7, 1, 2.4), matDarkWood);
        grip.position.set(-sgn * 0.44 * S, 0, 0);

        const collar = makeMesh(`oar_collar_${tag}`, collarGeo, matCushion);
        collar.position.set(-sgn * 0.07 * S, 0, 0);

        const blade = makeMesh(`oar_blade_${tag}`, bladeGeo, matWood);
        blade.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        blade.rotation.x = 0.22;
        blade.position.set(sgn * 1.10 * S, 0, 0);

        const stripe = makeMesh(`oar_stripe_${tag}`, makeRoundedBox(0.12 * S, 0.026 * S, 0.135 * S, 0.004 * S, 1, 2.5), matStripe);
        stripe.rotation.x = 0.22;
        stripe.position.set(sgn * 1.56 * S, 0, 0);

        oarOffset.add(shaft, grip, collar, blade, stripe);
    }
    bladeGeo.dispose();
    collarGeo.dispose();

    // 6. Hinged Stern Rudder & Curved Tiller (rudder_pivot)
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.gunwaleY - 0.12 * S, -L.halfL - 0.03 * S], {
        role: 'rudder_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, (openAmount - 0.35) * 0.32, 0] });
    for (const [idx, yOff] of [0.08 * S, -0.14 * S].entries()) {
        const pintle = makeMesh(`rudder_pintle_${idx}`, makeRoundedBox(0.036 * S, 0.028 * S, 0.06 * S, 0.006 * S, 1, 2.4), matBrass);
        pintle.position.set(0, yOff, -0.015 * S);
        rudderOffset.add(pintle);
    }
    const rudderBladePts = [[0, 0.14 * S], [-0.14 * S, 0.10 * S], [-0.24 * S, -0.26 * S], [-0.16 * S, -0.34 * S], [0, -0.32 * S]];
    const rudderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rudderBladePts, 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.012 * S }));
    rudderOffset.add(markNamedPart(makeMesh('rudder_blade', rudderGeo, matDarkWood)));
    rudderGeo.dispose();
    const tillerGeo = makeTaperedTube([[0, 0.15 * S, -0.02 * S], [0, 0.21 * S, 0.22 * S], [0, 0.22 * S, 0.52 * S]], [0.022 * S, 0.019 * S, 0.015 * S], 10, 8);
    rudderOffset.add(makeMesh('rudder_tiller', tillerGeo, matWood));
    tillerGeo.dispose();

    // 7. Urban Dock Fenders (Asymmetric: 2 on Port +X, 1 on Starboard -X) & Coiled Bow Mooring Rope
    const fenderGeo = makeLatheProfile([[0, -0.16 * S], [L.rFender * 0.72, -0.14 * S], [L.rFender, -0.09 * S], [L.rFender, 0.09 * S], [L.rFender * 0.72, 0.14 * S], [0, 0.16 * S]], 10);
    const fenderSpecs = [
        { tag: 'l0', sgn: 1, z: 0.56 * S, xScale: 0.86 },
        { tag: 'l1', sgn: 1, z: -0.68 * S, xScale: 0.90 },
        { tag: 'r0', sgn: -1, z: 0.34 * S, xScale: 0.92 }
    ];
    for (const f of fenderSpecs) {
        const fx = f.sgn * (L.halfBeam * f.xScale + L.rFender * 0.85);
        const fy = L.gunwaleY - 0.18 * S;
        const fender = makeMesh(`dock_fender_${f.tag}`, fenderGeo, matStripe);
        fender.position.set(fx, fy, f.z);
        chassisPivot.add(fender);
        makeStrutBetween(`fender_rope_${f.tag}`, [f.sgn * (L.halfBeam * f.xScale - 0.01 * S), L.gunwaleY + 0.015 * S, f.z], [fx, fy + 0.14 * S, f.z], 0.009 * S, matRope, { parent: chassisPivot });
    }
    fenderGeo.dispose();

    const coilPts = [];
    for (let i = 0; i <= 28; i++) {
        const t = i / 28;
        const ang = t * Math.PI * 5.2;
        const rad = (0.045 + t * 0.075) * S;
        coilPts.push([0.16 * S + Math.cos(ang) * rad, L.gunwaleY + 0.115 * S + t * 0.012 * S, L.halfL * 0.76 + Math.sin(ang) * rad]);
    }
    const ropeCoilGeo = makeTaperedTube(coilPts, 0.014 * S, 26, 6);
    chassisPivot.add(makeMesh('mooring_rope_coil', ropeCoilGeo, matRope));
    ropeCoilGeo.dispose();

    // 8. Optional Folding Urban Park Sun Canopy (hasCanopy)
    if (L.hasCanopy) {
        const bowZs = [L.canopyFrontZ, L.canopyRearZ];
        const bowHalfW = L.halfBeam * 0.86;
        for (const [idx, bz] of bowZs.entries()) {
            const archPts = [
                [-bowHalfW, L.gunwaleY + 0.015 * S, bz],
                [-bowHalfW * 0.94, L.canopyTopY - 0.12 * S, bz],
                [0, L.canopyTopY, bz],
                [bowHalfW * 0.94, L.canopyTopY - 0.12 * S, bz],
                [bowHalfW, L.gunwaleY + 0.015 * S, bz]
            ];
            const archGeo = makeTaperedTube(archPts, 0.016 * S, 18, 8);
            chassisPivot.add(markNamedPart(makeMesh(`canopy_bow_${idx}`, archGeo, matChrome)));
            archGeo.dispose();
            for (const sgn of [-1, 1]) {
                const foot = makeMesh(`canopy_foot_${idx}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.042 * S, 0.036 * S, 0.068 * S, 0.008 * S, 1, 2.4), matBrass);
                foot.position.set(sgn * bowHalfW, L.gunwaleY + 0.025 * S, bz);
                chassisPivot.add(foot);
            }
        }
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`canopy_stay_${sgn > 0 ? 'l' : 'r'}`, [sgn * bowHalfW * 0.92, L.canopyTopY - 0.15 * S, L.canopyRearZ], [sgn * L.halfBeam * 0.68, L.gunwaleY + 0.04 * S, -L.halfL + 0.10 * S], 0.011 * S, matChrome, { parent: chassisPivot });
        }
        const canopyLen = Math.abs(L.canopyFrontZ - L.canopyRearZ) + 0.14 * S;
        const canopyGeo = makeSubdividedSheet(bowHalfW * 2.02, canopyLen, 0.022 * S, {
            segX: 14, segY: 8, wrapCurvX: 0.58, pleatAmp: 0.008 * S, pleatCount: 6, centered: true
        });
        canopyGeo.rotateX(Math.PI * 0.5);
        const canopyMesh = markNamedPart(makeMesh('boat_sun_canopy', canopyGeo, matCanopy));
        canopyMesh.receiveShadow = false;
        canopyMesh.position.set(0, L.canopyTopY + 0.018 * S, (L.canopyFrontZ + L.canopyRearZ) * 0.5);
        chassisPivot.add(canopyMesh);
        canopyGeo.dispose();

        const ridgeBar = makeMesh('canopy_center_rib', makeRoundedBox(0.032 * S, 0.028 * S, canopyLen * 0.96, 0.008 * S, 1, 2.4), matChrome);
        ridgeBar.position.set(0, L.canopyTopY - 0.008 * S, (L.canopyFrontZ + L.canopyRearZ) * 0.5);
        chassisPivot.add(ridgeBar);
    }

    // 9. Optional Asymmetric Bow Park Lantern & Port Stern Lifebuoy (hasBowLantern)
    if (L.hasBowLantern) {
        const lanX = -0.18 * S;
        const lanBaseY = L.gunwaleY + 0.105 * S;
        const lanZ = L.halfL * 0.80;
        const postGeo = makeTaperedTube([[lanX, lanBaseY - 0.015 * S, lanZ], [lanX, lanBaseY + 0.34 * S, lanZ], [lanX + 0.04 * S, lanBaseY + 0.42 * S, lanZ + 0.08 * S]], 0.014 * S, 12, 8);
        chassisPivot.add(markNamedPart(makeMesh('bow_lantern_post', postGeo, matBrass)));
        postGeo.dispose();

        const lX = lanX + 0.04 * S;
        const lY = lanBaseY + 0.34 * S;
        const lZ = lanZ + 0.08 * S;
        const lCapGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.056 * S, 0.035 * S], [0.018 * S, 0.06 * S], [0, 0.065 * S]], 10);
        const lCap = makeMesh('bow_lantern_cap', lCapGeo, matBrass);
        lCap.position.set(lX, lY + 0.055 * S, lZ);
        const lBase = makeMesh('bow_lantern_base', makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.024 * S], [0, 0.024 * S]], 10), matBrass);
        lBase.position.set(lX, lY - 0.078 * S, lZ);
        const lGlobe = makeMesh('bow_lantern_globe', makeLatheProfile([[0, -0.055 * S], [0.048 * S, -0.045 * S], [0.056 * S, 0], [0.048 * S, 0.045 * S], [0, 0.055 * S]], 12), matGlass, false);
        lGlobe.position.set(lX, lY, lZ);
        const lBulb = makeMesh('bow_lantern_filament', makeLatheProfile([[0, -0.028 * S], [0.024 * S, -0.012 * S], [0.022 * S, 0.018 * S], [0, 0.032 * S]], 8), matLanternGlow, false);
        lBulb.position.set(lX, lY, lZ);
        chassisPivot.add(lCap, lBase, lGlobe, lBulb);
        lCapGeo.dispose();

        const sternLight = makeMesh('stern_marker_light', makeRoundedBox(0.058 * S, 0.045 * S, 0.034 * S, 0.010 * S, 1, 2.4), matLanternGlow, false);
        sternLight.position.set(-0.26 * S, L.gunwaleY - 0.06 * S, -L.halfL - 0.02 * S);
        chassisPivot.add(sternLight);

        const buoy = markNamedPart(makeMesh('stern_lifebuoy', new THREE.TorusGeometry(L.rBuoy, 0.046 * S, 8, 18), matBuoyRed));
        buoy.rotation.y = Math.PI * 0.5;
        buoy.rotation.z = 0.14;
        buoy.position.set(L.halfBeam * 0.72 + 0.05 * S, L.gunwaleY - 0.16 * S, -L.halfL * 0.68);
        chassisPivot.add(buoy);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5 + Math.PI * 0.25;
            const band = makeMesh(`lifebuoy_band_${i}`, makeRoundedBox(0.105 * S, 0.052 * S, 0.105 * S, 0.010 * S, 1, 2.4), matStripe);
            band.position.set(buoy.position.x, buoy.position.y + Math.sin(a) * L.rBuoy, buoy.position.z + Math.cos(a) * L.rBuoy);
            chassisPivot.add(band);
        }
    }

    // 10. 512px Urban Rental Decals on Hull Flanks & Transom
    mountSurfaceDecal('decal_hull_l', hullMesh, decalSideMat, [0.58 * S, 0.21 * S], { face: '+x', surfaceOffset: 0.006 * S, offsetUV: [0.06 * S, 0.02 * S], conformToSurface: 'auto', parent: chassisPivot });
    mountSurfaceDecal('decal_hull_r', hullMesh, decalSideMat, [0.58 * S, 0.21 * S], { face: '-x', surfaceOffset: 0.006 * S, offsetUV: [-0.06 * S, 0.02 * S], conformToSurface: 'auto', parent: chassisPivot });
    mountSurfaceDecal('decal_transom', hullMesh, decalSternMat, [0.46 * S, 0.17 * S], { face: '-z', surfaceOffset: 0.012 * S, offsetUV: [0, 0.05 * S], conformToSurface: 'auto', parent: chassisPivot });

    // 11. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.benchY + 0.03 * S, L.midBenchZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0, L.benchY + 0.095 * S, L.sternBenchZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.floorY + 0.04 * S, L.bowBenchZ - 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_boat_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (L.hasCanopy) {
        addCollider({
            name: 'col_boat_canopy', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
            center: [0, L.canopyTopY - 0.06 * S, (L.canopyFrontZ + L.canopyRearZ) * 0.5],
            halfExtents: [L.halfBeam * 0.88, 0.12 * S, Math.abs(L.canopyFrontZ - L.canopyRearZ) * 0.52]
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            envelopeLength: Number(L.length.toFixed(4)),
            cabinClearance: Number((L.hasCanopy ? L.canopyTopY - L.benchY : 0.95 * S).toFixed(4))
        }
    });
}