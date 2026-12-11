// Asset: rts_patrol_gunboat | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Blueprint: Deep-V armored patrol hull, open-pillar 3-sided glazed wheelhouse, elevated autocannon turret, aft missile pod, radar arch, twin props & rudders

export const meta = {
    id: 'rts_patrol_gunboat',
    name: 'RTS Patrol Gunboat',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_weapon', 'naval_vessel'],
    sceneTags: ['rts', 'gunboat', 'naval', 'military', 'patrol_boat', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_slate', options: ['naval_slate', 'jungle_olive', 'arctic_patrol'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.2 },
        hasMissilePod: { type: 'boolean', group: 'structure', default: true },
        hasRadarArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Naval Patrol',
            values: { colorway: 'naval_slate', accentColor: '', hullLength: 6.4, hasMissilePod: true, hasRadarArch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Fast River Skiff',
            values: { colorway: 'jungle_olive', accentColor: '', hullLength: 5.6, hasMissilePod: false, hasRadarArch: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Missile Boat',
            values: { colorway: 'naval_slate', accentColor: '', hullLength: 7.4, hasMissilePod: true, hasRadarArch: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Arctic Night Recon',
            values: { colorway: 'arctic_patrol', accentColor: '#00E5FF', hullLength: 6.6, hasMissilePod: true, hasRadarArch: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Jungle Scout Gunboat',
            values: { colorway: 'jungle_olive', accentColor: '#FF9E2C', hullLength: 6.0, hasMissilePod: false, hasRadarArch: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_amphibious_apc', 'rts_naval_dockyard', 'rts_coastal_radar_tower', 'rts_hover_transport'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween, buildElevatedTurret,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_slate', 'jungle_olive', 'arctic_patrol'], 'naval_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.6, 7.4, 6.4);
    const hasMissilePod = options.hasMissilePod !== undefined ? Boolean(options.hasMissilePod) : true;
    const hasRadarArch = options.hasRadarArch !== undefined ? Boolean(options.hasRadarArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasMissilePod, hasRadarArch, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_slate: { hull: '#586776', deck: '#3E4752', lower: '#8C3B3B', trim: '#2B313A', metal: '#B4C0CC', accent: '#E69F2C', glow: '#00E5FF', code: 'PT-07' },
        jungle_olive: { hull: '#4B5E42', deck: '#394534', lower: '#5A3A28', trim: '#262C24', metal: '#A6B0A0', accent: '#D4A24C', glow: '#FF9E2C', code: 'RV-14' },
        arctic_patrol: { hull: '#D8E3EC', deck: '#566473', lower: '#B84A39', trim: '#28303B', metal: '#C6D2DE', accent: '#FF6B35', glow: '#00E5FF', code: 'AR-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const L = strictLayout({
        S,
        length: len,
        halfL,
        beam: 2.46 * S,
        halfBeam: 1.23 * S,
        keelY: 0.0,
        chineY: 0.36 * S,
        deckY: 0.92 * S,
        gunwaleY: 1.06 * S,
        cabinFrontZ: 0.52 * S,
        cabinRearZ: -1.24 * S,
        cabinW: 1.56 * S,
        cabinBaseH: 0.46 * S,
        cabinRoofY: 2.04 * S,
        turretZ: halfL * 0.50,
        aftDeckZ: -halfL * 0.64,
        transomZ: -halfL + 0.08 * S,
        rProp: 0.21 * S,
        propOffsetX: 0.44 * S,
        propY: 0.26 * S,
        rBollard: 0.06 * S,
        rBarrel: 0.042 * S,
        rDrum: 0.13 * S,
        hasMissilePod,
        hasRadarArch
    });

    const matHull = makeMat('mat_gunboat_hull', 'primary_surface', {
        color: pal.hull, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.36, metalness: 0.24,
        hdrMetalness: 0.45, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matLowerHull = makeMat('mat_gunboat_waterline', 'secondary_trim', {
        color: pal.lower, roughness: 0.54, metalness: 0.10, weathering: 'subtle'
    });
    const matDeck = makeMat('mat_gunboat_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.80, metalness: 0.08, microKind: 'knurled_grip'
    });
    const matTrim = makeMat('mat_gunboat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.06, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_gunboat_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_gunboat_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_gunboat_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matAccent = makeMat('mat_gunboat_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.44, metalness: 0.12
    });
    const matGlass = makeMat('mat_gunboat_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_gunboat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_gunboat_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.3,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_gunboat_nav_stbd', 'emissive_core', {
        color: '#2EE56B', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE56B', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#2EE56B', dayEmissiveIntensity: 0.3,
        nightEmissive: '#2EE56B', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const matBridgeDecal = makeCanvasDecal('mat_gunboat_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(24, h * 0.16, 44, h * 0.68);
        ctx.fillRect(80, h * 0.16, 18, h * 0.68);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 118, h * 0.52, w - 140);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.06, transparent: true });

    const matSonarScreen = makeCanvasDecal('mat_gunboat_sonar', (ctx, w, h) => {
        ctx.fillStyle = '#0A1A22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        const cx = w * 0.35;
        const cy = h * 0.5;
        for (const r of [42, 82, 112]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + 96, cy - 58);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx + 58, cy - 34, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('RADAR LOCK', w * 0.64, h * 0.34, w * 0.32);
        ctx.fillText('SPD 28 KT', w * 0.64, h * 0.54, w * 0.32);
        ctx.fillText('WPN RDY', w * 0.64, h * 0.74, w * 0.32);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_slate;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gunboat_hull) matByName.mat_gunboat_hull.color.set(p.hull);
        if (matByName.mat_gunboat_waterline) matByName.mat_gunboat_waterline.color.set(p.lower);
        if (matByName.mat_gunboat_deck) matByName.mat_gunboat_deck.color.set(p.deck);
        if (matByName.mat_gunboat_trim) matByName.mat_gunboat_trim.color.set(p.trim);
        if (matByName.mat_gunboat_metal) matByName.mat_gunboat_metal.color.set(p.metal);
        if (matByName.mat_gunboat_accent) matByName.mat_gunboat_accent.color.set(p.accent);
        if (matByName.mat_gunboat_glow) {
            matByName.mat_gunboat_glow.color.set(gx);
            setDayEmissive(matByName.mat_gunboat_glow, gx, 0.28);
            setNightEmissive(matByName.mat_gunboat_glow, gx, 1.55);
        }
        if (matByName.mat_gunboat_sonar) {
            setDayEmissive(matByName.mat_gunboat_sonar, gx, 0.45);
            setNightEmissive(matByName.mat_gunboat_sonar, gx, 1.25);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // Deep-V hull cross-section builder (8 symmetric vertices per station)
    const hullProfile = (wDeck, wChine, yKeel, yChine, yDeck) => [
        [0, yDeck],
        [wDeck, yDeck],
        [wChine, yChine],
        [wChine * 0.28, yKeel + 0.05 * S],
        [0, yKeel],
        [-wChine * 0.28, yKeel + 0.05 * S],
        [-wChine, yChine],
        [-wDeck, yDeck]
    ];

    const hullPts = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.55],
        [0, 0, 0.0],
        [0, 0, L.halfL * 0.42],
        [0, 0, L.halfL * 0.78],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.0, profile: hullProfile(L.halfBeam * 0.88, L.halfBeam * 0.80, 0.06 * S, 0.34 * S, L.deckY) },
        { t: 0.22, profile: hullProfile(L.halfBeam * 0.98, L.halfBeam * 0.90, 0.02 * S, 0.35 * S, L.deckY) },
        { t: 0.50, profile: hullProfile(L.halfBeam, L.halfBeam * 0.92, 0.0, 0.36 * S, L.deckY) },
        { t: 0.71, profile: hullProfile(L.halfBeam * 0.86, L.halfBeam * 0.74, 0.04 * S, 0.40 * S, L.deckY + 0.04 * S) },
        { t: 0.89, profile: hullProfile(L.halfBeam * 0.44, L.halfBeam * 0.30, 0.14 * S, 0.52 * S, L.deckY + 0.12 * S) },
        { t: 1.0, profile: hullProfile(0.08 * S, 0.05 * S, 0.30 * S, 0.64 * S, L.deckY + 0.18 * S) }
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPts, hullStations, {
        tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    }));
    const hullMesh = markNamedPart(makeMesh('gunboat_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Lower anti-fouling keel strake (stepped cleanly outboard/below chine)
    const keelStations = [
        { t: 0.0, profile: hullProfile(L.halfBeam * 0.815, L.halfBeam * 0.78, 0.05 * S, 0.33 * S, 0.39 * S) },
        { t: 0.22, profile: hullProfile(L.halfBeam * 0.915, L.halfBeam * 0.88, 0.01 * S, 0.34 * S, 0.40 * S) },
        { t: 0.50, profile: hullProfile(L.halfBeam * 0.935, L.halfBeam * 0.90, -0.006 * S, 0.35 * S, 0.41 * S) },
        { t: 0.71, profile: hullProfile(L.halfBeam * 0.755, L.halfBeam * 0.72, 0.03 * S, 0.39 * S, 0.45 * S) },
        { t: 0.89, profile: hullProfile(L.halfBeam * 0.315, L.halfBeam * 0.28, 0.13 * S, 0.50 * S, 0.56 * S) },
        { t: 1.0, profile: hullProfile(0.06 * S, 0.045 * S, 0.29 * S, 0.62 * S, 0.67 * S) }
    ];
    const keelGeo = makeLoftSurface(hullPts, keelStations, {
        tubularSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    chassisPivot.add(makeMesh('gunboat_waterline_keel', keelGeo, matLowerHull));
    keelGeo.dispose();

    // Main non-slip deck plate
    const deckPts2D = [
        [-L.halfBeam * 0.82, -L.halfL + 0.08 * S],
        [L.halfBeam * 0.82, -L.halfL + 0.08 * S],
        [L.halfBeam * 0.94, 0.0],
        [L.halfBeam * 0.78, L.halfL * 0.42],
        [L.halfBeam * 0.36, L.halfL * 0.78],
        [0, L.halfL - 0.12 * S],
        [-L.halfBeam * 0.36, L.halfL * 0.78],
        [-L.halfBeam * 0.78, L.halfL * 0.42],
        [-L.halfBeam * 0.94, 0.0]
    ];
    const deckGeo = makeBeveledExtrude(deckPts2D, 0.04 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.04 * S });
    const deckMesh = markNamedPart(makeMesh('gunboat_main_deck', deckGeo, matDeck));
    deckMesh.position.set(0, L.deckY + 0.016 * S, 0);
    chassisPivot.add(deckMesh);
    deckGeo.dispose();

    // Heavy rubber rub-rails & armored side gunwale bulwarks
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * L.halfBeam * 0.88, L.deckY - 0.02 * S, -L.halfL + 0.06 * S],
            [sgn * L.halfBeam * 0.99, L.deckY - 0.01 * S, -L.halfL * 0.48],
            [sgn * (L.halfBeam + 0.02 * S), L.deckY, 0.0],
            [sgn * L.halfBeam * 0.87, L.deckY + 0.04 * S, L.halfL * 0.42],
            [sgn * L.halfBeam * 0.46, L.deckY + 0.12 * S, L.halfL * 0.78],
            [sgn * 0.09 * S, L.deckY + 0.18 * S, L.halfL - 0.04 * S]
        ];
        const railGeo = makeTaperedTube(railPts, 0.052 * S, 18, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`rub_rail_${tag}`, railGeo, matTrim));
        railGeo.dispose();

        const bulwark = makeMesh(`gunwale_bulwark_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.18 * S, L.length * 0.62, 0.016 * S, 2, 2.5)), matHull);
        bulwark.position.set(sgn * (L.halfBeam * 0.88), L.deckY + 0.08 * S, -L.halfL * 0.14);
        chassisPivot.add(bulwark);

        // Foredeck guard rail stanchions
        const stZ0 = L.cabinFrontZ + 0.12 * S;
        const stZ1 = L.halfL * 0.72;
        const pA = [sgn * L.halfBeam * 0.84, L.deckY + 0.02 * S, stZ0];
        const pA2 = [sgn * L.halfBeam * 0.84, L.deckY + 0.34 * S, stZ0];
        const pB = [sgn * L.halfBeam * 0.44, L.deckY + 0.10 * S, stZ1];
        const pB2 = [sgn * L.halfBeam * 0.44, L.deckY + 0.40 * S, stZ1];
        makeStrutBetween(`rail_post_aft_${tag}`, pA, pA2, 0.02 * S, matMetal, { parent: chassisPivot });
        makeStrutBetween(`rail_post_fwd_${tag}`, pB, pB2, 0.02 * S, matMetal, { parent: chassisPivot });
        makeStrutBetween(`rail_bar_top_${tag}`, pA2, pB2, 0.018 * S, matMetal, { parent: chassisPivot });
    }

    // Bow bollard & cleats
    const bollardGeo = makeLatheProfile([[0, 0], [L.rBollard * 1.4, 0], [L.rBollard * 1.3, 0.04 * S], [L.rBollard, 0.05 * S], [L.rBollard, 0.20 * S], [L.rBollard * 1.35, 0.22 * S], [0, 0.24 * S]], 10);
    const bowBollard = makeMesh('bow_bollard', bollardGeo, matDarkMetal);
    bowBollard.position.set(0, L.deckY + 0.12 * S, L.halfL * 0.80);
    chassisPivot.add(bowBollard);
    bollardGeo.dispose();

    // Open-pillar 3-sided glazed armored wheelhouse (aoOccluder = false for clean interior visibility)
    const bridgeGroup = makeGroup('bridge_superstructure');
    chassisPivot.add(bridgeGroup);
    const cabinMidZ = (L.cabinFrontZ + L.cabinRearZ) * 0.5;
    const cabinLen = L.cabinFrontZ - L.cabinRearZ;

    const bridgeBase = markNamedPart(makeMesh('bridge_armored_base', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, L.cabinBaseH, cabinLen, 0.04 * S, 2, 2.4, 0.94)), matHull));
    bridgeBase.position.set(0, L.deckY + L.cabinBaseH * 0.5 - 0.02 * S, cabinMidZ);
    bridgeGroup.add(bridgeBase);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`bridge_vent_${tag}`, makeRecessedPanel(0.06 * S, 0.20 * S, 0.56 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkMetal);
        louver.position.set(sgn * (L.cabinW * 0.5 - 0.012 * S), L.deckY + L.cabinBaseH * 0.52, cabinMidZ - 0.16 * S);
        bridgeGroup.add(louver);

        mountSurfaceDecal(`bridge_livery_${tag}`, bridgeBase, matBridgeDecal, [0.58 * S, 0.26 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0.36 * S, 0.02 * S], parent: bridgeGroup
        });
    }

    const baseTopY = L.deckY + L.cabinBaseH - 0.02 * S;
    const roofBotY = L.cabinRoofY - 0.08 * S;
    const rHalfW = L.cabinW * 0.44;
    const bHalfW = L.cabinW * 0.47;

    // 4 angled corner mullions + aft armored bulkhead
    const pillarSpecs = [
        ['fl', [bHalfW, baseTopY, L.cabinFrontZ - 0.06 * S], [rHalfW, roofBotY, L.cabinFrontZ + 0.08 * S]],
        ['fr', [-bHalfW, baseTopY, L.cabinFrontZ - 0.06 * S], [-rHalfW, roofBotY, L.cabinFrontZ + 0.08 * S]],
        ['rl', [bHalfW, baseTopY, L.cabinRearZ + 0.06 * S], [rHalfW, roofBotY, L.cabinRearZ + 0.10 * S]],
        ['rr', [-bHalfW, baseTopY, L.cabinRearZ + 0.06 * S], [-rHalfW, roofBotY, L.cabinRearZ + 0.10 * S]]
    ];
    for (const [pTag, p0, p1] of pillarSpecs) {
        makeStrutBetween(`bridge_pillar_${pTag}`, p0, p1, 0.038 * S, matTrim, { embed: 0.03 * S, parent: bridgeGroup });
    }
    const bridgeAftWall = makeMesh('bridge_aft_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.92, roofBotY - baseTopY + 0.04 * S, 0.14 * S, 0.024 * S, 2, 2.5)), matHull);
    bridgeAftWall.position.set(0, (baseTopY + roofBotY) * 0.5, L.cabinRearZ + 0.08 * S);
    bridgeGroup.add(bridgeAftWall);

    // 3-sided armored bridge glazing (forward-raked windshield + port/starboard windows)
    const glassH = roofBotY - baseTopY + 0.02 * S;
    const frontGlass = makeMesh('bridge_windshield', makeRoundedBox(L.cabinW * 0.86, glassH, 0.024 * S, 0.008 * S, 1, 2.6), matGlass, false);
    frontGlass.position.set(0, (baseTopY + roofBotY) * 0.5, L.cabinFrontZ + 0.01 * S);
    frontGlass.rotation.x = 0.19;
    frontGlass.userData.aoOccluder = false;
    bridgeGroup.add(frontGlass);

    for (const sgn of [-1, 1]) {
        const sGlass = makeMesh(`bridge_window_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, glassH, cabinLen * 0.84, 0.008 * S, 1, 2.6), matGlass, false);
        sGlass.position.set(sgn * (L.cabinW * 0.455), (baseTopY + roofBotY) * 0.5, cabinMidZ + 0.04 * S);
        sGlass.rotation.z = sgn * 0.06;
        sGlass.userData.aoOccluder = false;
        bridgeGroup.add(sGlass);
    }

    // Armored bridge roof + overhanging brow visor
    const bridgeRoof = markNamedPart(makeMesh('bridge_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.96, 0.12 * S, cabinLen + 0.24 * S, 0.03 * S, 2, 2.4)), matHull));
    bridgeRoof.position.set(0, L.cabinRoofY, cabinMidZ + 0.06 * S);
    const roofRim = makeMesh('bridge_roof_trim', makeRoundedBox(L.cabinW * 0.98, 0.045 * S, cabinLen + 0.26 * S, 0.014 * S, 2, 2.6), matTrim);
    roofRim.position.set(0, L.cabinRoofY - 0.055 * S, cabinMidZ + 0.06 * S);
    bridgeGroup.add(bridgeRoof, roofRim);

    // Bridge interior (helm console, 512px sonar MFD, ship wheel, captain chair)
    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(L.cabinW * 0.78, 0.34 * S, 0.40 * S, 0.026 * S, 2, 2.4), matTrim);
    helmConsole.position.set(0, baseTopY + 0.10 * S, L.cabinFrontZ - 0.34 * S);
    helmConsole.userData.aoOccluder = false;
    bridgeGroup.add(helmConsole);
    mountSurfaceDecal('bridge_sonar_mfd', helmConsole, matSonarScreen, [0.46 * S, 0.22 * S], {
        face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0.18 * S, 0.02 * S], parent: bridgeGroup
    });

    const wheelGeo = new THREE.TorusGeometry(0.14 * S, 0.02 * S, 6, 14);
    const helmWheel = makeMesh('bridge_helm_wheel', wheelGeo, matMetal);
    helmWheel.position.set(-0.24 * S, baseTopY + 0.22 * S, L.cabinFrontZ - 0.56 * S);
    helmWheel.rotation.x = -0.35;
    helmWheel.userData.aoOccluder = false;
    bridgeGroup.add(helmWheel);
    wheelGeo.dispose();

    const helmSeat = makeMesh('bridge_captain_seat', makeRoundedBox(0.46 * S, 0.62 * S, 0.42 * S, 0.04 * S, 2, 2.4), matDarkMetal);
    helmSeat.position.set(-0.24 * S, baseTopY + 0.16 * S, cabinMidZ - 0.14 * S);
    helmSeat.userData.aoOccluder = false;
    bridgeGroup.add(helmSeat);

    // Aft bridge watertight door, twin exhaust funnels & macro asymmetric accents (starboard lifebuoy + port whip antenna)
    const aftDoor = makeMesh('bridge_aft_door', makeRecessedPanel(0.56 * S, 0.96 * S, 0.08 * S, 0.045 * S, 0.036 * S, 0.012 * S, { upAxis: '-z' }), matDarkMetal);
    aftDoor.position.set(0, L.deckY + 0.56 * S, L.cabinRearZ - 0.01 * S);
    bridgeGroup.add(aftDoor);

    const funnelGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.095 * S, 0.54 * S], [0.075 * S, 0.62 * S], [0, 0.62 * S]], 10);
    for (const sgn of [-1, 1]) {
        const funnel = makeMesh(`exhaust_funnel_${sgn > 0 ? 'l' : 'r'}`, funnelGeo, matDarkMetal);
        funnel.position.set(sgn * (L.cabinW * 0.36), L.deckY + 0.42 * S, L.cabinRearZ - 0.04 * S);
        funnel.rotation.x = -0.22;
        bridgeGroup.add(funnel);
    }
    funnelGeo.dispose();

    // Asymmetric focal #1: Starboard orange lifebuoy ring
    const buoyGeo = new THREE.TorusGeometry(0.20 * S, 0.058 * S, 8, 16);
    buoyGeo.rotateY(Math.PI * 0.5);
    const lifebuoy = makeMesh('starboard_lifebuoy', buoyGeo, matAccent);
    lifebuoy.position.set(-L.cabinW * 0.5 - 0.05 * S, L.deckY + 0.30 * S, cabinMidZ - 0.36 * S);
    bridgeGroup.add(lifebuoy);
    buoyGeo.dispose();

    // Asymmetric focal #2: Port whip comm antenna + mast base
    const antBase = makeMesh('port_antenna_base', makeRoundedBox(0.12 * S, 0.14 * S, 0.12 * S, 0.02 * S, 1, 2.5), matDarkMetal);
    antBase.position.set(L.cabinW * 0.42, L.cabinRoofY + 0.09 * S, L.cabinRearZ + 0.24 * S);
    const antPts = [
        [L.cabinW * 0.42, L.cabinRoofY + 0.12 * S, L.cabinRearZ + 0.24 * S],
        [L.cabinW * 0.46, L.cabinRoofY + 0.68 * S, L.cabinRearZ + 0.14 * S],
        [L.cabinW * 0.52, L.cabinRoofY + 1.18 * S, L.cabinRearZ - 0.04 * S]
    ];
    const antGeo = makeTaperedTube(antPts, [0.022 * S, 0.012 * S, 0.006 * S], 10, 6);
    bridgeGroup.add(antBase, makeMesh('port_comm_antenna', antGeo, matMetal));
    antGeo.dispose();

    // Foredeck elevated twin-autocannon turret (self-shot safe)
    const barbetteGeo = makeLatheProfile([[0, 0], [0.56 * S, 0], [0.54 * S, 0.12 * S], [0.48 * S, 0.16 * S], [0, 0.16 * S]], 16);
    const barbette = makeMesh('foredeck_turret_barbette', barbetteGeo, matDarkMetal);
    barbette.position.set(0, L.deckY - 0.02 * S, L.turretZ);
    chassisPivot.add(barbette);
    barbetteGeo.dispose();

    const turret = buildElevatedTurret(chassisPivot, {
        scale: S, baseY: L.deckY + 0.12 * S, turretZ: L.turretZ,
        driverSeatTopY: baseTopY + 0.42 * S, cockpitRoofY: L.cabinRoofY,
        driverSeatZ: cabinMidZ - 0.14 * S, barrelOffsetZ: 0.14 * S, recoilStroke: 0.14 * S
    }, { frame: matDarkMetal, trim: matTrim, armor: matHull });

    const receiverW = Math.min(0.42 * S, turret.cradleInnerHalfW * 1.85);
    const gunReceiver = markNamedPart(makeMesh('turret_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.28 * S, 0.64 * S, 0.032 * S, 2, 2.4)), matHull));
    gunReceiver.position.set(0, 0.02 * S, 0.06 * S);
    const gunOptic = makeMesh('turret_optic_pod', makeRoundedBox(0.14 * S, 0.12 * S, 0.20 * S, 0.018 * S, 1, 2.6), matDarkMetal);
    gunOptic.position.set(receiverW * 0.24, 0.20 * S, 0.10 * S);
    const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.09 * S, 0.07 * S, 0.024 * S, 0.008 * S, 1, 2.6), matGlow, false);
    opticLens.position.set(receiverW * 0.24, 0.20 * S, 0.205 * S);
    turret.barrelPitch.add(gunReceiver, gunOptic, opticLens);

    const drumGeo = makeLatheProfile([[0, 0], [L.rDrum, 0], [L.rDrum, 0.18 * S], [0, 0.18 * S]], 12);
    drumGeo.rotateZ(-Math.PI * 0.5);
    const ammoDrum = makeMesh('turret_ammo_drum', drumGeo, matDarkMetal);
    ammoDrum.position.set(receiverW * 0.5 - 0.02 * S, 0.0, -0.04 * S);
    turret.barrelPitch.add(ammoDrum);
    drumGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.35, 0], [L.rBarrel * 1.35, 0.26 * S],
        [L.rBarrel, 0.28 * S], [L.rBarrel * 0.88, 0.96 * S],
        [L.rBarrel * 1.28, 1.00 * S], [L.rBarrel * 1.28, 1.12 * S], [0, 1.12 * S]
    ], 10);
    barrelGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const barrel = markNamedPart(makeMesh(`autocannon_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelGeo, matMetal));
        barrel.position.set(sgn * 0.095 * S, 0.02 * S, 0.22 * S);
        turret.recoilPivot.add(barrel);
    }
    barrelGeo.dispose();

    // Aft engine inspection hatches (always present for top-down & back-3/4 detail)
    for (const sgn of [-1, 1]) {
        const hatch = makeMesh(`aft_engine_hatch_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.54 * S, 0.06 * S, 0.72 * S, 0.04 * S, 0.022 * S, 0.01 * S, { upAxis: '+y' }), matHull);
        hatch.position.set(sgn * 0.48 * S, L.deckY + 0.04 * S, L.aftDeckZ);
        chassisPivot.add(hatch);
    }

    // Structure knob #1: Aft 4-cell slant-launch anti-ship missile pod
    if (L.hasMissilePod) {
        const podGroup = makeGroup('aft_missile_pod');
        chassisPivot.add(podGroup);
        const podBase = makeMesh('missile_pod_pedestal', makeRoundedBox(0.96 * S, 0.24 * S, 0.68 * S, 0.026 * S, 2, 2.5), matDarkMetal);
        podBase.position.set(0, L.deckY + 0.14 * S, L.aftDeckZ);
        const podBox = markNamedPart(makeMesh('missile_pod_housing', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.52 * S, 0.96 * S, 0.036 * S, 2, 2.4)), matHull));
        podBox.position.set(0, L.deckY + 0.52 * S, L.aftDeckZ - 0.04 * S);
        podBox.rotation.x = -0.34;
        const podFace = makeMesh('missile_pod_cells', makeRecessedPanel(0.92 * S, 0.40 * S, 0.08 * S, 0.045 * S, 0.04 * S, 0.01 * S), matDarkMetal);
        podFace.position.set(0, 0, 0.46 * S);
        podBox.add(podFace);

        const noseGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.072 * S, 0.08 * S], [0.03 * S, 0.16 * S], [0, 0.19 * S]], 10);
        noseGeo.rotateX(Math.PI * 0.5);
        for (const ox of [-0.22 * S, 0.22 * S]) {
            for (const oy of [-0.09 * S, 0.09 * S]) {
                const warhead = makeMesh('missile_warhead', noseGeo, matAccent);
                warhead.position.set(ox, oy, 0.42 * S);
                podBox.add(warhead);
            }
        }
        noseGeo.dispose();

        const blastShield = makeMesh('missile_blast_shield', makeRoundedBox(1.04 * S, 0.34 * S, 0.06 * S, 0.014 * S, 1, 2.6), matTrim);
        blastShield.position.set(0, L.deckY + 0.22 * S, L.aftDeckZ - 0.62 * S);
        blastShield.rotation.x = 0.45;
        podGroup.add(podBase, podBox, blastShield);
    }

    // Structure knob #2: Overhead radar arch, spinning radar dish, nav lights & searchlight
    if (L.hasRadarArch) {
        const archZ = cabinMidZ - 0.12 * S;
        const archTopY = L.cabinRoofY + 0.68 * S;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `radar_arch_leg_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.cabinW * 0.42), L.cabinRoofY + 0.02 * S, archZ + 0.14 * S],
                [sgn * (L.cabinW * 0.28), archTopY, archZ - 0.12 * S],
                0.042 * S, matHull, { embed: 0.03 * S, parent: bridgeGroup }
            );
            const navLight = makeMesh(`nav_light_${sgn > 0 ? 'port' : 'stbd'}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.10 * S, 0.018 * S, 1, 2.5), sgn > 0 ? matNavPort : matNavStbd, false);
            navLight.position.set(sgn * (L.cabinW * 0.46), L.cabinRoofY + 0.09 * S, L.cabinFrontZ - 0.12 * S);
            bridgeGroup.add(navLight);
        }
        const archCrossbar = makeMesh('radar_arch_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.72, 0.09 * S, 0.24 * S, 0.024 * S, 2, 2.5)), matHull);
        archCrossbar.position.set(0, archTopY, archZ - 0.12 * S);
        bridgeGroup.add(archCrossbar);

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, archTopY + 0.09 * S, archZ - 0.12 * S], {
            role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        }));
        const radarPed = makeMesh('radar_pedestal', makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.024 * S, 1, 2.5), matDarkMetal);
        const radarBar = makeMesh('radar_array_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.94 * S, 0.11 * S, 0.14 * S, 0.026 * S, 2, 2.4)), matMetal);
        radarBar.position.set(0, 0.10 * S, 0);
        radarPivot.add(radarPed, radarBar);

        const searchHousing = makeMesh('searchlight_housing', makeRoundedBox(0.20 * S, 0.18 * S, 0.22 * S, 0.03 * S, 2, 2.5), matDarkMetal);
        searchHousing.position.set(0, L.cabinRoofY + 0.14 * S, L.cabinFrontZ + 0.04 * S);
        const searchLens = makeMesh('searchlight_lens', makeRoundedBox(0.14 * S, 0.12 * S, 0.03 * S, 0.012 * S, 1, 2.6), matGlow, false);
        searchLens.position.set(0, L.cabinRoofY + 0.14 * S, L.cabinFrontZ + 0.155 * S);
        bridgeGroup.add(searchHousing, searchLens);
    }

    // Transom twin shrouded marine propellers & articulated rudders
    const propHubGeo = makeLatheProfile([[0, -0.08 * S], [0.055 * S, -0.06 * S], [0.058 * S, 0.06 * S], [0.02 * S, 0.12 * S], [0, 0.13 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(0.06 * S, L.rProp * 0.86, 0.018 * S, 0.006 * S, 1, 2.4);
    const shroudGeo = new THREE.TorusGeometry(L.rProp + 0.03 * S, 0.028 * S, 6, 16);
    const rudderGeo = makeBeveledExtrude([[0, 0], [0.24 * S, 0.04 * S], [0.20 * S, 0.34 * S], [0, 0.36 * S]], 0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.02 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.propOffsetX;
        makeStrutBetween(`prop_shaft_${tag}`, [px, L.propY + 0.08 * S, L.transomZ + 0.24 * S], [px, L.propY, L.transomZ - 0.14 * S], 0.03 * S, matDarkMetal, { parent: chassisPivot });
        const shroud = makeMesh(`prop_shroud_${tag}`, shroudGeo, matDarkMetal);
        shroud.position.set(px, L.propY, L.transomZ - 0.14 * S);
        chassisPivot.add(shroud);

        const propPivot = markNamedPart(mountPivotAtLocal(`prop_${tag}_pivot`, chassisPivot, [px, L.propY, L.transomZ - 0.14 * S], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 240, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${tag}`, propHubGeo, matBrass));
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) / 2;
            const blade = makeMesh(`prop_blade_${tag}_${b}`, bladeGeo, matBrass);
            blade.position.set(Math.cos(ang) * L.rProp * 0.48, Math.sin(ang) * L.rProp * 0.48, 0);
            blade.rotation.z = ang + Math.PI * 0.5;
            blade.rotation.y = 0.38;
            propPivot.add(blade);
        }

        const rudderPivot = markNamedPart(mountPivotAtLocal(`rudder_${tag}_pivot`, chassisPivot, [px, L.propY + 0.16 * S, L.transomZ - 0.34 * S], {
            role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const rudderMesh = makeMesh(`rudder_blade_${tag}`, rudderGeo, matHull);
        rudderMesh.position.set(0, -0.30 * S, -0.18 * S);
        rudderMesh.rotation.y = Math.PI;
        rudderPivot.add(rudderMesh);
    }
    propHubGeo.dispose();
    bladeGeo.dispose();
    shroudGeo.dispose();
    rudderGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [-0.24 * S, baseTopY + 0.12 * S, cabinMidZ - 0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.02 * S, 1.38 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', chassisPivot, [L.propOffsetX, L.propY, L.transomZ - 0.38 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-L.propOffsetX, L.propY, L.transomZ - 0.38 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(hullMesh, { name: 'col_gunboat_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(bridgeGroup, { name: 'col_gunboat_bridge', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.turretZ - L.transomZ).toFixed(4)),
            hullLength: Number(L.length.toFixed(4)),
            beam: Number(L.beam.toFixed(4))
        }
    });
}